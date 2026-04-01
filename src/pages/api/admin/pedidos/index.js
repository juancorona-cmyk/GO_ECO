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

function getPrivilegedUser(cookies) {
  try {
    const authSession = cookies.get("authSession")?.value;
    if (!authSession) return null;
    const user = JSON.parse(authSession);
    const role = String(user?.rol || "").toLowerCase();
    if (role === "admin" || role === "superusuario") return user;
    return null;
  } catch {
    return null;
  }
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
      if (!message.includes("duplicate column") && !message.includes("already exists")) {
        throw error;
      }
    }
  }
}

export async function GET({ cookies }) {
  const user = getPrivilegedUser(cookies);
  if (!user) return json({ success: false, error: "Acceso denegado" }, 403);

  try {
    await ensurePaymentSchema();

    const rol = String(user?.rol || "").toLowerCase();
    const esSuperAdmin = rol === "superusuario";
    const userId = user?.userId;

    // ── Buscar empresa del usuario si no es superusuario ──
    let empresaId = null;
    if (!esSuperAdmin && userId) {
      const empresaRes = await db.execute({
        sql: `SELECT Id_Empresa FROM UsuarioEmpresa WHERE Id_Usuario = ? AND Activo = 1 LIMIT 1`,
        args: [userId],
      });
      if (empresaRes.rows.length) {
        empresaId = Number(empresaRes.rows[0].Id_Empresa);
      }
    }

    // Si tiene empresa → solo pedidos que contengan productos de esa empresa
    // Si es superusuario → todos los pedidos
    const result = await db.execute({
      sql: `
        SELECT
          p.Id_Pedido,
          p.Numero_Pedido,
          p.Fecha_pedido,
          p.Estado,
          p.Costo_Envio,
          p.Total,
          p.Notas_Cliente,

          u.Id AS UsuarioId,
          u.Nombre,
          u.Apellido_Paterno,
          u.Apellido_Materno,
          u.Correo,
          u.Telefono,

          d.Numero_casa,
          d.Calle,
          d.Codigo_Postal,
          d.Ciudad,
          d.Provincia,

          pg.Id_Pago,
          pg.Metodo_Pago,
          pg.Estado_Pago,
          pg.Monto,
          pg.Codigo_Transaccion,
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
              AND (? = 0 OR pr.Id_Empresa = ?)
          ), '') AS Resumen_Items

        FROM Pedido p
        JOIN Usuario u ON u.Id = p.Id_Usuario
        LEFT JOIN Direccion d ON d.Id_Direccion = p.Id_Direccion
        LEFT JOIN Pago pg ON pg.Id_Pedido = p.Id_Pedido
        WHERE (
          ? = 0
          OR EXISTS (
            SELECT 1
            FROM DetallePedido dp
            JOIN Producto pr ON pr.Id_Producto = dp.Id_Producto
            WHERE dp.Id_Pedido = p.Id_Pedido
              AND pr.Id_Empresa = ?
          )
        )
        ORDER BY p.Fecha_pedido DESC, p.Id_Pedido DESC
      `,
      args: [
        empresaId ? 1 : 0, empresaId || 0,  // para Resumen_Items
        empresaId ? 1 : 0, empresaId || 0,  // para el WHERE EXISTS
      ],
    });

    const pedidos = result.rows.map((row) => {
      const nombreCompleto = [
        String(row.Nombre || "").trim(),
        String(row.Apellido_Paterno || "").trim(),
        String(row.Apellido_Materno || "").trim(),
      ]
        .filter(Boolean)
        .join(" ");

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
        notasCliente: row.Notas_Cliente || "",

        usuario: {
          id: Number(row.UsuarioId),
          nombreCompleto,
          correo: String(row.Correo || ""),
          telefono: String(row.Telefono || ""),
        },

        direccion: {
          calle: row.Calle || "",
          numeroCasa: row.Numero_casa,
          ciudad: row.Ciudad || "",
          provincia: row.Provincia || "",
          codigoPostal: row.Codigo_Postal,
          completa: direccion || "Sin direccion",
        },

        pago: {
          idPago: row.Id_Pago == null ? null : Number(row.Id_Pago),
          metodo: String(row.Metodo_Pago || "").toLowerCase(),
          estado: String(row.Estado_Pago || "").toLowerCase(),
          monto: Number(row.Monto || row.Total || 0),
          codigoTransaccion:
            row.Codigo_Transaccion == null ? null : Number(row.Codigo_Transaccion),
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
    console.error("[GET /api/admin/pedidos] Error:", error);
    return json({ success: false, error: "Error obteniendo pedidos" }, 500);
  }
}