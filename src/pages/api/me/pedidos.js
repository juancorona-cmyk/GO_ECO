import { createClient } from "@libsql/client";
import "dotenv/config";

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL || import.meta.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN || import.meta.env.ECOMERS_AUTH_TOKEN,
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
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function isOrderCancelable(estadoPedido, estadoPago) {
  const pedido = String(estadoPedido || "").toLowerCase();
  const pago = String(estadoPago || "").toLowerCase();

  const blockedPedidoStates = new Set(["cancelado", "enviado", "entregado"]);
  const blockedPagoStates = new Set(["reembolsado", "reembolso_completo"]);

  if (blockedPedidoStates.has(pedido)) return false;
  if (blockedPagoStates.has(pago)) return false;
  return true;
}

async function ensurePaymentSchema() {
  const statements = [
    "ALTER TABLE Pago ADD COLUMN Marca_Tarjeta TEXT",
    "ALTER TABLE Pago ADD COLUMN Tipo_Financiamiento TEXT",
    "ALTER TABLE Pago ADD COLUMN Ultimos4 TEXT",
  ];

  for (const sql of statements) {
    try {
      await db.execute({ sql, args: [] });
    } catch (error) {
      const message = String(error?.message || "").toLowerCase();
      if (!message.includes("duplicate column") && !message.includes("already exists")) {
        throw error;
      }
    }
  }
}

export async function GET({ cookies }) {
  const sessionUser = getSessionUser(cookies);
  if (!sessionUser?.userId) {
    return json({ success: false, error: "No autenticado" }, 401);
  }

  try {
    await ensurePaymentSchema();

    const result = await db.execute({
      sql: `
        SELECT
          p.Id_Pedido,
          p.Numero_Pedido,
          p.Fecha_pedido,
          p.Estado,
          p.Total,
          p.Costo_Envio,

          d.Numero_casa,
          d.Calle,
          d.Codigo_Postal,
          d.Ciudad,
          d.Provincia,

          pg.Metodo_Pago,
          pg.Estado_Pago,
          pg.Monto,
          pg.Fecha_Pago,
          pg.Marca_Tarjeta,
          pg.Tipo_Financiamiento,
          pg.Ultimos4,

          COALESCE((
            SELECT SUM(dp.Cantidad)
            FROM DetallePedido dp
            WHERE dp.Id_Pedido = p.Id_Pedido
          ), 0) AS Cantidad_Total,

          COALESCE((
            SELECT GROUP_CONCAT(pr.Nombre || ' x' || dp.Cantidad, ' | ')
            FROM DetallePedido dp
            JOIN Producto pr ON pr.Id_Producto = dp.Id_Producto
            WHERE dp.Id_Pedido = p.Id_Pedido
          ), '') AS Resumen_Items

        FROM Pedido p
        LEFT JOIN Direccion d ON d.Id_Direccion = p.Id_Direccion
        LEFT JOIN Pago pg ON pg.Id_Pedido = p.Id_Pedido
        WHERE p.Id_Usuario = ?
        ORDER BY p.Fecha_pedido DESC, p.Id_Pedido DESC
      `,
      args: [sessionUser.userId],
    });

    const pedidos = result.rows.map((row) => {
      const direccion = [
        row.Calle ? `Calle ${row.Calle}` : "",
        row.Numero_casa != null ? `No. ${row.Numero_casa}` : "",
        row.Ciudad ? String(row.Ciudad) : "",
        row.Provincia ? String(row.Provincia) : "",
        row.Codigo_Postal != null ? `CP ${row.Codigo_Postal}` : "",
      ]
        .filter(Boolean)
        .join(", ");

      return {
        idPedido: Number(row.Id_Pedido),
        numeroPedido: Number(row.Numero_Pedido || 0),
        fechaPedido: row.Fecha_pedido,
        estadoPedido: String(row.Estado || "").toLowerCase(),
        puedeCancelar: isOrderCancelable(row.Estado, row.Estado_Pago),

        direccion: {
          completa: direccion || "Sin direccion",
        },

        pago: {
          metodo: String(row.Metodo_Pago || "").toLowerCase(),
          estado: String(row.Estado_Pago || "").toLowerCase(),
          monto: Number(row.Monto || row.Total || 0),
          fechaPago: row.Fecha_Pago || null,
          marcaTarjeta: String(row.Marca_Tarjeta || "").toLowerCase(),
          tipoFinanciamiento: String(row.Tipo_Financiamiento || "no_definido").toLowerCase(),
          ultimos4: String(row.Ultimos4 || ""),
        },

        cantidadTotal: Number(row.Cantidad_Total || 0),
        resumenItems: String(row.Resumen_Items || ""),
        totalPedido: Number(row.Total || 0),
        costoEnvio: Number(row.Costo_Envio || 0),
      };
    });

    return json({ success: true, pedidos });
  } catch (error) {
    console.error("[GET /api/me/pedidos] Error:", error);
    return json({ success: false, error: "Error obteniendo pedidos" }, 500);
  }
}
