import Stripe from "stripe";
import { createClient } from "@libsql/client";
import "dotenv/config";

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY || import.meta.env.STRIPE_SECRET_KEY
);

const db = createClient({
  url:       process.env.ECOMERS_DATABASE_URL || import.meta.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN   || import.meta.env.ECOMERS_AUTH_TOKEN,
});

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function getSessionUser(cookies) {
  try {
    const raw = cookies.get("authSession")?.value;
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

async function getOrCreateStripeCustomer(userId, correo) {
  const row = await db.execute({
    sql:  `SELECT Stripe_Customer_Id FROM Usuario WHERE Id = ? LIMIT 1`,
    args: [userId],
  });
  const existing = row.rows[0]?.Stripe_Customer_Id;
  if (existing) return String(existing);

  const customer = await stripe.customers.create({
    email: correo || undefined,
    metadata: { userId: String(userId) },
  });
  await db.execute({
    sql:  `UPDATE Usuario SET Stripe_Customer_Id = ? WHERE Id = ?`,
    args: [customer.id, userId],
  });
  return customer.id;
}

/* ── GET /api/tarjetas ─────────────────────────────────────────────────────── */
export async function GET({ cookies }) {
  try {
    const user = getSessionUser(cookies);
    if (!user?.userId) return json({ success: false, error: "No autenticado" }, 401);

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
        WHERE Id_Usuario = ?
        ORDER BY Es_Predeterminada DESC, ID_Tarjeta DESC
      `,
      args: [user.userId],
    });

    const tarjetas = result.rows.map((row) => ({
      id:                row.ID_Tarjeta,
      titular:           row.Nombre_Titular,
      // Solo los últimos 4 — nunca el número real
      numero:            `**** **** **** ${row.Ultimos4 || "----"}`,
      vencimiento:       `${String(row.Mes_Expiracion || "").padStart(2,"0")}/${row.Anio_Expiracion || ""}`,
      marca:             row.Marca,
      tipoFinanciamiento:row.Tipo_Financiamiento || "no_definido",
      default:           Number(row.Es_Predeterminada || 0) === 1,
    }));

    return json({ success: true, tarjetas });
  } catch (error) {
    console.error("Error in GET /api/tarjetas:", error);
    return json({ success: false, error: "Error obteniendo tarjetas" }, 500);
  }
}

/* ── POST /api/tarjetas ────────────────────────────────────────────────────── */
export async function POST({ cookies, request }) {
  try {
    const user = getSessionUser(cookies);
    if (!user?.userId) return json({ success: false, error: "No autenticado" }, 401);

    const body = await request.json().catch(() => ({}));
    const paymentMethodId    = String(body?.paymentMethodId || "").trim();
    const tipoFinanciamiento = String(body?.tipoFinanciamiento || "no_definido").toLowerCase();

    if (!paymentMethodId.startsWith("pm_")) {
      return json({ success: false, error: "paymentMethodId inválido. Usa Stripe Elements." }, 400);
    }

    const correo           = user.correo ?? user.email ?? "";
    const stripeCustomerId = await getOrCreateStripeCustomer(user.userId, correo);

    // Adjuntar PaymentMethod al Customer
    let pm;
    try {
      pm = await stripe.paymentMethods.attach(paymentMethodId, { customer: stripeCustomerId });
    } catch (stripeErr) {
      if (stripeErr?.code === "payment_method_already_attached") {
        pm = await stripe.paymentMethods.retrieve(paymentMethodId);
      } else {
        throw stripeErr;
      }
    }

    const card           = pm.card;
    const ultimos4       = card.last4;
    const marca          = card.brand;
    const mesExpiracion  = card.exp_month;
    const anioExpiracion = card.exp_year;
    const titular        = pm.billing_details?.name || String(body?.titular || "").trim() || "Titular";

    // Verificar duplicado
    const dup = await db.execute({
      sql:  `SELECT ID_Tarjeta FROM Tarjeta WHERE Id_Usuario = ? AND Ultimos4 = ? AND Marca = ? AND Anio_Expiracion = ? LIMIT 1`,
      args: [user.userId, ultimos4, marca, anioExpiracion],
    });
    if (dup.rows.length) {
      return json({ success: false, error: "Ya tienes esta tarjeta guardada" }, 409);
    }

    // Primera tarjeta → predeterminada automáticamente
    const countRes = await db.execute({
      sql:  `SELECT COUNT(*) AS total FROM Tarjeta WHERE Id_Usuario = ?`,
      args: [user.userId],
    });
    const isDefault = Number(countRes.rows[0]?.total || 0) === 0 ? 1 : 0;

    await db.execute({
      sql: `
        INSERT INTO Tarjeta (
          Id_Usuario, Stripe_Payment_Method_Id, Ultimos4, Marca,
          Mes_Expiracion, Anio_Expiracion, Nombre_Titular,
          Tipo_Financiamiento, Es_Predeterminada
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      args: [
        user.userId,
        pm.id,            // pm_xxx — nunca el número real
        ultimos4,
        marca,
        mesExpiracion,
        anioExpiracion,
        titular,
        tipoFinanciamiento,
        isDefault,
      ],
    });

    return json({
      success: true,
      message: "Tarjeta guardada",
      tarjeta: { marca, ultimos4, mesExpiracion, anioExpiracion },
    }, 201);

  } catch (error) {
    console.error("Error in POST /api/tarjetas:", error);
    return json({ success: false, error: "Error guardando tarjeta" }, 500);
  }
}