import Stripe from "stripe";
import { createClient } from "@libsql/client";
import "dotenv/config";
import { ensureProductVisibilitySchema } from "../../../lib/product-visibility.js";
import { generarEtiquetaEnvia } from "../../../lib/envia-shipping.js";
import { generarGuiaPaquetexpress } from "../../../lib/paquetexpress-shipping.js";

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
  } catch {
    return null;
  }
}

function toMoney(value) {
  return Number(Number(value || 0).toFixed(2));
}

function maskCardNumber(cardNumber) {
  const clean = String(cardNumber || "").replace(/\D/g, "");
  const last4 = clean.slice(-4) || "----";
  return `**** **** **** ${last4}`;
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
          SELECT 1
          FROM ProductoVisibilidadUsuario pvu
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
    const precio = Number(row.Precio_Unitario || 0);
    return {
      itemId: Number(row.id_Item_Carrito),
      productoId: Number(row.Id_Producto),
      cantidad,
      precioUnitario: toMoney(precio),
      subtotal: toMoney(cantidad * precio),
      stockDisponible: row.StockDisponible == null ? null : Number(row.StockDisponible),
    };
  });
}

async function findUserCard(userId, cardId) {
  const result = await db.execute({
    sql: `
      SELECT ID_Tarjeta, Numero_Tarjeta, Token_Pago, Tipo_Tarjeta, Tipo_Financiamiento, Nombre_Titular, Fecha_Vencimiento
      FROM Tarjeta
      WHERE ID_Tarjeta = ? AND Id_Usuario = ?
      LIMIT 1
    `,
    args: [cardId, userId],
  });

  if (!result.rows.length) return null;
  const row = result.rows[0];
  return {
    id: Number(row.ID_Tarjeta),
    numero: String(row.Numero_Tarjeta || ""),
    token: String(row.Token_Pago || ""),
    tipo: String(row.Tipo_Tarjeta || "tarjeta").toLowerCase(),
    tipoFinanciamiento: String(row.Tipo_Financiamiento || "no_definido").toLowerCase(),
    titular: String(row.Nombre_Titular || ""),
    vencimiento: String(row.Fecha_Vencimiento || ""),
  };
}

async function findUserAddressDetails(addressId) {
  const result = await db.execute({
    sql: `SELECT Calle, Numero_casa, Codigo_Postal, Ciudad, Provincia
          FROM Direccion WHERE Id_Direccion = ? LIMIT 1`,
    args: [addressId],
  });
  if (!result.rows.length) return null;
  const row = result.rows[0];
  return {
    calle: `${row.Calle} ${row.Numero_casa}`,
    ciudad: String(row.Ciudad || ""),
    estado: String(row.Provincia || ""),
    cp: String(row.Codigo_Postal || ""),
  };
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
      const message = String(error?.message || "").toLowerCase();
      if (!message.includes("duplicate column") && !message.includes("already exists")) throw error;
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

export async function POST({ request, cookies }) {
  try {
    const user = getUserFromSession(cookies);
    if (!user?.userId) return jsonResponse(401, { success: false, error: "No autenticado" });

    const body = await request.json().catch(() => ({}));
    const { paymentIntentId, orderNumber, addressId, cardId, envioData, notas } = body;

    if (!paymentIntentId || !orderNumber || !addressId || !cardId) {
      return jsonResponse(400, { success: false, error: "Faltan datos para confirmar el pedido" });
    }

    // Verificar el PaymentIntent en Stripe
    let paymentIntent;
    try {
      paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    } catch (err) {
      console.error("[Stripe] Error retrieving PaymentIntent:", err);
      return jsonResponse(500, { success: false, error: "Error verificando el pago" });
    }

    if (paymentIntent.status !== "succeeded") {
      return jsonResponse(400, {
        success: false,
        error: `El pago no está confirmado (estado: ${paymentIntent.status})`,
      });
    }

    // Obtener el carrito y los items
    const cartId = await getOrCreateCartId(user.userId);
    const items = await getCartItems(cartId, user.userId);
    if (!items.length) {
      return jsonResponse(400, { success: false, error: "El carrito está vacío" });
    }

    // Obtener la tarjeta
    const card = await findUserCard(user.userId, cardId);
    if (!card) {
      return jsonResponse(404, { success: false, error: "Tarjeta no encontrada" });
    }

    const costoEnvio = envioData ? Number(Number(envioData.costo || 0).toFixed(2)) : 0;
    const carrierLabel = envioData?.carrierLabel || "";
    const deliveryEstimate = envioData?.deliveryEstimate || "";
    const deliveryDate = envioData?.deliveryDate || null;
    const subtotalProductos = toMoney(items.reduce((sum, item) => sum + item.subtotal, 0));
    const total = toMoney(subtotalProductos + costoEnvio);
    const now = new Date().toISOString();

    await ensurePaymentSchema();

    // ── PASO 1: Insertar el Pedido para obtener su ID ──
    await db.execute({
      sql: `
        INSERT INTO Pedido (
          Id_Usuario, Id_Direccion, Numero_Pedido, Fecha_pedido,
          Estado, Costo_Envio, Total, Fecha_Entrega_estima, Notas_Cliente
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      args: [
        user.userId, addressId, orderNumber, now, "pagado",
        costoEnvio, total, deliveryDate,
        notas || (carrierLabel ? `Envío: ${carrierLabel} — ${deliveryEstimate}` : "Pago con tarjeta"),
      ],
    });

    const orderResult = await db.execute({
      sql: `SELECT Id_Pedido FROM Pedido WHERE Numero_Pedido = ? LIMIT 1`,
      args: [orderNumber],
    });
    if (!orderResult.rows.length) {
      return jsonResponse(500, { success: false, error: "No se pudo recuperar el pedido creado" });
    }

    const orderId = Number(orderResult.rows[0].Id_Pedido);

    try {
      // ── PASO 2: Batch atómico para detalles, stock, pago y limpiar carrito ──
      // db.batch() con mode "write" garantiza atomicidad sin usar BEGIN/COMMIT manual
      const batchStatements = [];

      for (const item of items) {
        batchStatements.push({
          sql: `INSERT INTO DetallePedido (Id_Pedido, Id_Producto, Cantidad, Precio_Unitario) VALUES (?, ?, ?, ?)`,
          args: [orderId, item.productoId, item.cantidad, item.precioUnitario],
        });
        batchStatements.push({
          sql: `
            UPDATE Producto
            SET StockDisponible = CASE
              WHEN StockDisponible IS NULL THEN NULL
              ELSE MAX(StockDisponible - ?, 0)
            END
            WHERE Id_Producto = ?
          `,
          args: [item.cantidad, item.productoId],
        });
      }

      batchStatements.push({
        sql: `
          INSERT INTO Pago (
            Id_Pedido, Metodo_Pago, Estado_Pago, Monto,
            Codigo_Transaccion, Fecha_Pago, ID_Tarjeta,
            Marca_Tarjeta, Tipo_Financiamiento, Ultimos4
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        args: [
          orderId, "tarjeta", "aprobado", total,
          paymentIntentId, now, card.id,
          card.tipo, card.tipoFinanciamiento,
          String(card.numero || ""),
        ],
      });

      batchStatements.push({
        sql: `DELETE FROM ItemCarrito WHERE Id_Carrito = ?`,
        args: [cartId],
      });

      await db.batch(batchStatements, "write");

      // ── PASO 3: Generar etiqueta (fuera del batch, no interrumpe el éxito) ──
      let tracking = null;
      try {
        const carrier = envioData?.carrier || null;
        const service = envioData?.service || null;
        if (carrier && service) {
          const addrDetails = await findUserAddressDetails(addressId);
          if (addrDetails) {
            let etiqueta;
            if (carrier === "paquetexpress") {
              etiqueta = await generarGuiaPaquetexpress(addrDetails, items, service);
            } else {
              etiqueta = await generarEtiquetaEnvia(addrDetails, items, carrier, service);
            }
            const guia = etiqueta.success ? etiqueta.data.trackingNumber : "PENDIENTE";
            const estadoEnvio = etiqueta.success ? "creado" : "pendiente";
            if (etiqueta.success) tracking = etiqueta.data;
            await db.execute({
              sql: `INSERT INTO Envio (Id_pedido, Numero_Guia, Estado_envio, Fecha_Envio) VALUES (?, ?, ?, ?)`,
              args: [orderId, guia, estadoEnvio, now],
            });
          }
        } else {
          await db.execute({
            sql: `INSERT INTO Envio (Id_pedido, Numero_Guia, Estado_envio, Fecha_Envio) VALUES (?, ?, ?, ?)`,
            args: [orderId, "PENDIENTE", "pendiente", now],
          });
        }
      } catch (labelErr) {
        console.error("[POST /api/pago/confirmar] Error generando etiqueta (no crítico):", labelErr);
        // No afecta la respuesta
      }

      return jsonResponse(200, {
        success: true,
        message: "Pedido confirmado",
        order: {
          id: orderId,
          numero: orderNumber,
          total,
          subtotalProductos,
          costoEnvio,
          carrier: carrierLabel,
          deliveryEstimate,
          tracking: tracking
            ? { numero: tracking.trackingNumber, url: tracking.trackUrl, labelUrl: tracking.labelUrl }
            : null,
        },
        payment: {
          metodo: "tarjeta",
          estado: "aprobado",
          codigoTransaccion: paymentIntentId,
          tarjeta: {
            id: card.id,
            titular: card.titular,
            numeroEnmascarado: maskCardNumber(card.numero),
            tipo: card.tipo,
            tipoFinanciamiento: card.tipoFinanciamiento,
          },
        },
      });
    } catch (batchError) {
      console.error("[POST /api/pago/confirmar] Error en batch (detalles/pago):", batchError);
      // El Pedido ya fue insertado pero los detalles fallaron — marcar como error
      await db.execute({
        sql: `UPDATE Pedido SET Estado = 'error_batch' WHERE Id_Pedido = ?`,
        args: [orderId],
      }).catch(e => console.error("Error marcando pedido como error_batch:", e));
      throw batchError;
    }
  } catch (error) {
    console.error("[POST /api/pago/confirmar] Error general:", error);
    const errorMessage = error?.message || "No se pudo confirmar el pedido";
    return jsonResponse(500, { success: false, error: errorMessage });
  }
}