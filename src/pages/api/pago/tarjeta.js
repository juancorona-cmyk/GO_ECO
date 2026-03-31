import Stripe from "stripe";
import { createClient } from "@libsql/client";
import "dotenv/config";
import { ensureProductVisibilitySchema } from "../../../lib/product-visibility.js";

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY || import.meta.env.STRIPE_SECRET_KEY
);

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL || import.meta.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN || import.meta.env.ECOMERS_AUTH_TOKEN,
});

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function getUserFromSession(cookies) {
  try {
    const authSession = cookies.get("authSession")?.value;
    if (!authSession) return null;
    return JSON.parse(authSession);
  } catch { return null; }
}

function toMoney(value) {
  return Number(Number(value || 0).toFixed(2));
}

async function getOrCreateCartId(userId) {
  const cart = await db.execute({
    sql: `SELECT Id_Carrito FROM Carrito WHERE Id_Usuario = ? LIMIT 1`,
    args: [userId],
  });
  if (cart.rows.length) return Number(cart.rows[0].Id_Carrito);

  const now = new Date().toISOString();
  await db.execute({
    sql: `INSERT INTO Carrito (Id_Usuario, Fecha_Creacion) VALUES (?, ?)`,
    args: [userId, now],
  });
  const created = await db.execute({
    sql: `SELECT Id_Carrito FROM Carrito WHERE Id_Usuario = ? ORDER BY Id_Carrito DESC LIMIT 1`,
    args: [userId],
  });
  return Number(created.rows[0].Id_Carrito);
}

async function getCartItems(cartId, userId) {
  const result = await db.execute({
    sql: `
      SELECT
        ic.id_Item_Carrito,
        ic.Id_Producto,
        ic.Cantidad,
        ic.Precio_Unitario,
        p.StockDisponible
      FROM ItemCarrito ic
      JOIN Producto p ON p.Id_Producto = ic.Id_Producto
      WHERE ic.Id_Carrito = ?
        AND COALESCE(p.Activo, 1) = 1
        AND NOT EXISTS (
          SELECT 1 FROM ProductoVisibilidadUsuario pvu
          WHERE pvu.Id_Producto = p.Id_Producto
            AND pvu.Id_Usuario = ?
            AND pvu.Visible = 0
        )
      ORDER BY ic.id_Item_Carrito DESC
    `,
    args: [cartId, userId],
  });

  return result.rows.map((row) => {
    const cantidad = Number(row.Cantidad || 0);
    const precio   = Number(row.Precio_Unitario || 0);
    return {
      itemId:           Number(row.id_Item_Carrito),
      productoId:       Number(row.Id_Producto),
      cantidad,
      precioUnitario:   toMoney(precio),
      subtotal:         toMoney(cantidad * precio),
      stockDisponible:  row.StockDisponible == null ? null : Number(row.StockDisponible),
    };
  });
}

async function findUserDefaultAddress(userId) {
  const result = await db.execute({
    sql: `SELECT Id_Direccion FROM Direccion WHERE Id_Usuario = ? ORDER BY Id_Direccion DESC LIMIT 1`,
    args: [userId],
  });
  if (!result.rows.length) return null;
  return Number(result.rows[0].Id_Direccion);
}

// ── Ahora usa la tabla migrada (sin número completo ni CVV) ──────────────────
async function findUserCard(userId, cardId) {
  const result = await db.execute({
    sql: `
      SELECT
        ID_Tarjeta,
        Stripe_Payment_Method_Id,
        Ultimos4,
        Marca,
        Mes_Expiracion,
        Anio_Expiracion,
        Nombre_Titular,
        Tipo_Financiamiento,
        Es_Predeterminada
      FROM Tarjeta
      WHERE ID_Tarjeta = ? AND Id_Usuario = ?
      LIMIT 1
    `,
    args: [cardId, userId],
  });

  if (!result.rows.length) return null;
  const row = result.rows[0];
  return {
    id:                   Number(row.ID_Tarjeta),
    stripePaymentMethodId: String(row.Stripe_Payment_Method_Id || ""),
    ultimos4:             String(row.Ultimos4 || "----"),
    marca:                String(row.Marca || "desconocida").toLowerCase(),
    mesExpiracion:        Number(row.Mes_Expiracion || 0),
    anioExpiracion:       Number(row.Anio_Expiracion || 0),
    titular:              String(row.Nombre_Titular || ""),
    tipoFinanciamiento:   String(row.Tipo_Financiamiento || "no_definido").toLowerCase(),
    esPredeterminada:     Boolean(row.Es_Predeterminada),
  };
}

async function getStripeCustomerId(userId) {
  try {
    const result = await db.execute({
      sql: `SELECT Stripe_Customer_Id FROM Usuario WHERE Id = ? LIMIT 1`,
      args: [userId],
    });
    return result.rows[0]?.Stripe_Customer_Id
      ? String(result.rows[0].Stripe_Customer_Id)
      : null;
  } catch { return null; }
}

async function ensurePaymentSchema() {
  const statements = [
    "ALTER TABLE Pago ADD COLUMN ID_Tarjeta INTEGER",
    "ALTER TABLE Pago ADD COLUMN Marca_Tarjeta TEXT",
    "ALTER TABLE Pago ADD COLUMN Tipo_Financiamiento TEXT",
    "ALTER TABLE Pago ADD COLUMN Ultimos4 TEXT",
  ];
  for (const sql of statements) {
    try {
      await db.execute({ sql, args: [] });
    } catch (error) {
      const msg = String(error?.message || "").toLowerCase();
      if (!msg.includes("duplicate column") && !msg.includes("already exists")) throw error;
    }
  }
}

async function getNextOrderNumber() {
  const result = await db.execute({
    sql: `SELECT MAX(Numero_Pedido) AS maxNumero FROM Pedido`,
    args: [],
  });
  return Number(result.rows[0]?.maxNumero || 0) + 1;
}

// ── Handler principal ────────────────────────────────────────────────────────
export async function POST({ request, cookies }) {
  try {
    await ensureProductVisibilitySchema(db);
    const user = getUserFromSession(cookies);
    if (!user?.userId) return jsonResponse(401, { success: false, error: "No autenticado" });

    const body                    = await request.json().catch(() => ({}));
    const cardId                  = Number(body?.cardId);
    const envioData               = body?.envio || null;
    const direccionIdFromCheckout = body?.direccionId ? Number(body.direccionId) : null;
    const notasCliente            = typeof body?.notas === "string" ? body.notas.slice(0, 500) : "";

    if (!Number.isFinite(cardId) || cardId <= 0) {
      return jsonResponse(400, { success: false, error: "Tarjeta inválida" });
    }

    const costoEnvio      = envioData ? Number(Number(envioData.costo || 0).toFixed(2)) : 0;
    const carrierLabel    = envioData?.carrierLabel    || "";
    const deliveryEstimate= envioData?.deliveryEstimate|| "";
    const deliveryDate    = envioData?.deliveryDate    || null;

    const cartId = await getOrCreateCartId(user.userId);
    const items  = await getCartItems(cartId, user.userId);

    if (!items.length)
      return jsonResponse(400, { success: false, error: "Tu carrito está vacío" });

    const outOfStock = items.find(
      (i) => i.stockDisponible != null && i.cantidad > i.stockDisponible
    );
    if (outOfStock)
      return jsonResponse(400, { success: false, error: "Stock insuficiente para un producto del carrito" });

    const addressId = direccionIdFromCheckout || await findUserDefaultAddress(user.userId);
    if (!addressId)
      return jsonResponse(400, { success: false, error: "Agrega una dirección en tu cuenta antes de pagar" });

    const card = await findUserCard(user.userId, cardId);
    if (!card)
      return jsonResponse(404, { success: false, error: "Tarjeta no encontrada" });

    // ── Validación: ya NO revisamos número completo, solo el pm_xxx ──────────
    if (!card.stripePaymentMethodId || !card.stripePaymentMethodId.startsWith("pm_")) {
      return jsonResponse(400, {
        success: false,
        error: "Tarjeta no configurada correctamente. Por favor elimínala y agrégala de nuevo.",
      });
    }

    const stripeCustomerId = await getStripeCustomerId(user.userId);
    if (!stripeCustomerId) {
      return jsonResponse(400, {
        success: false,
        error: "No tienes una cuenta de cobro configurada. Vuelve a guardar tu tarjeta.",
      });
    }

    const subtotalProductos = toMoney(items.reduce((s, i) => s + i.subtotal, 0));
    const total             = toMoney(subtotalProductos + costoEnvio);
    const orderNumber       = await getNextOrderNumber();

    await ensurePaymentSchema();

    const amountInCents = Math.round(total * 100);
    let paymentIntent;
    try {
      paymentIntent = await stripe.paymentIntents.create({
        amount:         amountInCents,
        currency:       "mxn",
        customer:       stripeCustomerId,
        payment_method: card.stripePaymentMethodId, // ← pm_xxx, no número de tarjeta
        confirm:        false,
        off_session:    false,
        description:    `Pedido #${orderNumber}`,
        metadata: {
          orderNumber:  String(orderNumber),
          userId:       String(user.userId),
          ultimos4:     card.ultimos4,
          marca:        card.marca,
        },
      });
    } catch (stripeError) {
      console.error("[Stripe] Error creando PaymentIntent:", stripeError);
      return jsonResponse(402, {
        success:    false,
        error:      "Error al preparar el pago. Intenta de nuevo.",
        stripeCode: stripeError.code,
      });
    }

    return jsonResponse(200, {
      success:          true,
      requiresAction:   paymentIntent.status === "requires_action" || paymentIntent.status === "requires_confirmation",
      clientSecret:     paymentIntent.client_secret,
      paymentIntentId:  paymentIntent.id,
      orderNumber,
      subtotalProductos,
      costoEnvio,
      total,
      carrierLabel,
      deliveryEstimate,
      deliveryDate,
      addressId,
      cardId,
      // Datos seguros para mostrar en UI (sin número completo)
      cardInfo: {
        ultimos4:         card.ultimos4,
        marca:            card.marca,
        titular:          card.titular,
        tipoFinanciamiento: card.tipoFinanciamiento,
      },
      envioData,
      notas: notasCliente,
    });

  } catch (error) {
    console.error("[POST /api/pago/tarjeta] Error:", error);
    return jsonResponse(500, { success: false, error: "No se pudo procesar el pago con tarjeta" });
  }
}