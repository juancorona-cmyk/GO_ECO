import { createClient } from "@libsql/client";
import 'dotenv/config';
import { ensureProductVisibilitySchema, getSessionUser, getSessionUserId, isPrivileged } from "../../../lib/product-visibility.js";

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL || import.meta.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN || import.meta.env.ECOMERS_AUTH_TOKEN,
});

export async function GET({ cookies, url }) {
  try {
    await ensureProductVisibilitySchema(db);

    const session = getSessionUser(cookies);
    const sessionUserId = getSessionUserId(cookies);
    const canSeeInactive = isPrivileged(session) && url.searchParams.get("includeInactive") === "1";

    const rol = String(session?.rol || "").toLowerCase();
    const esSuperAdmin = rol === "superusuario";

    let empresaId = null;
    if (sessionUserId && !esSuperAdmin) {
      const empresaRes = await db.execute({
        sql: `SELECT Id_Empresa FROM UsuarioEmpresa WHERE Id_Usuario = ? AND Activo = 1 LIMIT 1`,
        args: [sessionUserId],
      });
      if (empresaRes.rows.length) {
        empresaId = Number(empresaRes.rows[0].Id_Empresa);
      }
    }

    const result = await db.execute({
      sql: `
      SELECT
        p.Id_Producto,
        p.Nombre,
        p.Descripcion,
        p.Precio,
        p.StockDisponible,
        COALESCE(p.Activo, 1) AS Activo,
        p.Fecha_Creacion,
        p.Id_Empresa,
        p.Division,
        p.Unidad_Venta,
        p.Especificaciones,
        (
          SELECT ip.Url
          FROM Imagen_Producto ip
          WHERE ip.Id_Producto = p.Id_Producto
          ORDER BY ip.Id_Imagen
          LIMIT 1
        ) AS ImagenUrl,
        (
          SELECT GROUP_CONCAT(img.Url, '\n')
          FROM (
            SELECT ip.Url
            FROM Imagen_Producto ip
            WHERE ip.Id_Producto = p.Id_Producto
            ORDER BY ip.Id_Imagen
          ) img
        ) AS ImagenesUrls,
        (
          SELECT c.Nombre
          FROM Categoria c
          JOIN ProductoCategoria pc ON pc.Id_Categoria = c.Id_Categoria
          WHERE pc.Id_Producto = p.Id_Producto
          LIMIT 1
        ) AS CategoriaNombre,
        (
          SELECT c.Id_Categoria
          FROM Categoria c
          JOIN ProductoCategoria pc ON pc.Id_Categoria = c.Id_Categoria
          WHERE pc.Id_Producto = p.Id_Producto
          LIMIT 1
        ) AS CategoriaId
      FROM Producto p
      WHERE (? = 1 OR COALESCE(p.Activo, 1) = 1)
        AND (
          ? = 0 OR NOT EXISTS (
            SELECT 1
            FROM ProductoVisibilidadUsuario pvu
            WHERE pvu.Id_Producto = p.Id_Producto
              AND pvu.Id_Usuario = ?
              AND pvu.Visible = 0
          )
        )
        AND (? = 0 OR p.Id_Empresa = ?)
      ORDER BY p.Fecha_Creacion DESC
      `,
      args: [
        canSeeInactive ? 1 : 0,
        sessionUserId ? 1 : 0,
        sessionUserId || 0,
        empresaId ? 1 : 0,
        empresaId || 0,
      ],
    });

    // Traer variantes de todos los productos en batch
    const productoIds = result.rows.map((r) => Number(r.Id_Producto));
    let variantesMap = {};
    if (productoIds.length > 0) {
      const placeholders = productoIds.map(() => "?").join(",");
      const variantesResult = await db.execute({
        sql: `SELECT Id_Producto, Descripcion, Precio, Stock
              FROM ProductoVariante
              WHERE Id_Producto IN (${placeholders})
              ORDER BY Id_Variante ASC`,
        args: productoIds,
      });
      for (const v of variantesResult.rows) {
        const pid = Number(v.Id_Producto);
        if (!variantesMap[pid]) variantesMap[pid] = [];
        variantesMap[pid].push({
          descripcion: String(v.Descripcion ?? ""),
          precio: v.Precio != null ? Number(v.Precio) : null,
          stock: v.Stock != null ? Number(v.Stock) : null,
        });
      }
    }

    const productos = result.rows.map((row) => {
      const imagenes = String(row.ImagenesUrls || "")
        .split("\n")
        .map((url) => String(url || "").trim())
        .filter(Boolean);

      const pid = Number(row.Id_Producto);
      return {
        id: pid,
        nombre: row.Nombre,
        descripcion: row.Descripcion,
        precio: row.Precio,
        stock: row.StockDisponible,
        activo: Number(row.Activo || 0) === 1,
        fechaCreacion: row.Fecha_Creacion,
        empresaId: row.Id_Empresa ?? null,
        imagen: imagenes[0] || row.ImagenUrl || null,
        imagenes,
        categoria: row.CategoriaNombre ?? null,
        categoriaId: row.CategoriaId ?? null,
        // ── NUEVOS ──
        division: row.Division ? String(row.Division) : null,
        unidadVenta: row.Unidad_Venta ? String(row.Unidad_Venta) : null,
        especificaciones: row.Especificaciones ? String(row.Especificaciones) : null,
        variantes: variantesMap[pid] ?? [],
      };
    });

    return new Response(
      JSON.stringify({ success: true, productos }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('[GET /api/productos] Error:', error);
    return new Response(
      JSON.stringify({ success: false, error: 'Error al obtener productos' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}