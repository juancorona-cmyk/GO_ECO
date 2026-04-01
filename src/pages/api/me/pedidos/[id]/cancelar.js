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
  const statements = ["ALTER TABLE Pago ADD COLUMN Estado_Reembolso TEXT"];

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

export async function POST({ params, cookies }) {
  const sessionUser = getSessionUser(cookies);
  if (!sessionUser?.userId) {
    return json({ success: false, error: "No autenticado" }, 401);
  }

  const orderId = Number(params?.id);
  if (!Number.isInteger(orderId) || orderId <= 0) {
    return json({ success: false, error: "Pedido invalido" }, 400);
  }

  try {
    await ensurePaymentSchema();

    const orderResult = await db.execute({
      sql: `
        SELECT p.Id_Pedido, p.Numero_Pedido, p.Id_Usuario, p.Estado, pg.Estado_Pago
        FROM Pedido p
        LEFT JOIN Pago pg ON pg.Id_Pedido = p.Id_Pedido
        WHERE p.Id_Pedido = ?
        LIMIT 1
      `,
      args: [orderId],
    });

    if (!orderResult.rows.length) {
      return json({ success: false, error: "Pedido no encontrado" }, 404);
    }

    const orderRow = orderResult.rows[0];
    if (Number(orderRow.Id_Usuario) !== Number(sessionUser.userId)) {
      return json({ success: false, error: "No autorizado para este pedido" }, 403);
    }

    if (!isOrderCancelable(orderRow.Estado, orderRow.Estado_Pago)) {
      return json({ success: false, error: "Este pedido ya no se puede cancelar" }, 400);
    }

    const details = await db.execute({
      sql: `
        SELECT Id_Producto, Cantidad
        FROM DetallePedido
        WHERE Id_Pedido = ?
      `,
      args: [orderId],
    });

    await db.execute({ sql: "BEGIN", args: [] });

    try {
      for (const row of details.rows) {
        const productId = Number(row.Id_Producto);
        const quantity = Number(row.Cantidad || 0);
        if (!Number.isInteger(productId) || productId <= 0 || quantity <= 0) continue;

        await db.execute({
          sql: `
            UPDATE Producto
            SET StockDisponible = COALESCE(StockDisponible, 0) + ?
            WHERE Id_Producto = ?
          `,
          args: [quantity, productId],
        });
      }

      await db.execute({
        sql: `UPDATE Pedido SET Estado = ? WHERE Id_Pedido = ?`,
        args: ["cancelado", orderId],
      });

      await db.execute({
        sql: `
          UPDATE Pago
          SET Estado_Pago = CASE
              WHEN LOWER(COALESCE(Estado_Pago, '')) IN ('aprobado', 'pagado', 'capturado') THEN 'reembolso_pendiente'
              ELSE Estado_Pago
            END,
            Estado_Reembolso = CASE
              WHEN LOWER(COALESCE(Estado_Pago, '')) IN ('aprobado', 'pagado', 'capturado') THEN 'pendiente'
              ELSE COALESCE(Estado_Reembolso, 'no_aplica')
            END
          WHERE Id_Pedido = ?
        `,
        args: [orderId],
      });

      await db.execute({ sql: "COMMIT", args: [] });
    } catch (txError) {
      await db.execute({ sql: "ROLLBACK", args: [] });
      throw txError;
    }

    return json({
      success: true,
      message: "Pedido cancelado correctamente",
      pedido: {
        idPedido: Number(orderRow.Id_Pedido),
        numeroPedido: Number(orderRow.Numero_Pedido || 0),
        estado: "cancelado",
      },
    });
  } catch (error) {
    console.error("[POST /api/me/pedidos/:id/cancelar] Error:", error);
    return json({ success: false, error: "No se pudo cancelar el pedido" }, 500);
  }
}
