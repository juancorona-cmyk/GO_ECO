import { createClient } from "@libsql/client";
import "dotenv/config";
import { ensureProductVisibilitySchema } from "../../lib/product-visibility.js";

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN,
});

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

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

/** Genera un ID de invitado aleatorio */
function generateGuestId() {
  return "guest_" + crypto.randomUUID();
}

/**
 * Devuelve { userId, guestId, isGuest }
 * - Si hay sesión activa → userId del usuario, isGuest = false
 * - Si no → usa la cookie guestCartId (o la crea), isGuest = true
 */
function resolveIdentity(cookies) {
  const user = getUserFromSession(cookies);
  if (user?.userId) {
    return { userId: user.userId, guestId: null, isGuest: false };
  }

  const guestId = cookies.get("guestCartId")?.value || null;
  return { userId: null, guestId, isGuest: true };
}

/**
 * Si es invitado y no tenía cookie todavía, la añade a la respuesta.
 * Llama esto después de construir la Response final.
 */
function attachGuestCookie(response, guestId, isNewGuest) {
  if (!isNewGuest) return response;
  response.headers.append(
    "Set-Cookie",
    `guestCartId=${guestId}; Path=/; Max-Age=2592000; SameSite=Lax`
    // 30 días, sin HttpOnly para que el cliente también pueda leerlo si hace falta
  );
  return response;
}

// ─────────────────────────────────────────────────────────────────────────────
// Carrito: obtener o crear
// ─────────────────────────────────────────────────────────────────────────────

async function getOrCreateCartId({ userId, guestId }) {
  if (userId) {
    // Carrito asociado a usuario registrado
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

  // Carrito de invitado (columna Guest_Id en tabla Carrito)
  const cart = await db.execute({
    sql: `SELECT Id_Carrito FROM Carrito WHERE Guest_Id = ? LIMIT 1`,
    args: [guestId],
  });
  if (cart.rows.length) return Number(cart.rows[0].Id_Carrito);

  const now = new Date().toISOString();
  await db.execute({
    sql: `INSERT INTO Carrito (Guest_Id, Fecha_Creacion) VALUES (?, ?)`,
    args: [guestId, now],
  });
  const created = await db.execute({
    sql: `SELECT Id_Carrito FROM Carrito WHERE Guest_Id = ? ORDER BY Id_Carrito DESC LIMIT 1`,
    args: [guestId],
  });
  return Number(created.rows[0].Id_Carrito);
}

// ─────────────────────────────────────────────────────────────────────────────
// GET — obtener carrito
// ─────────────────────────────────────────────────────────────────────────────

export async function GET({ cookies }) {
  try {
    await ensureProductVisibilitySchema(db);

    let { userId, guestId, isGuest } = resolveIdentity(cookies);
    let isNewGuest = false;

    // Invitado sin cookie aún → crear ID y devolver carrito vacío inmediatamente
    if (isGuest && !guestId) {
      guestId = generateGuestId();
      isNewGuest = true;
      const res = jsonResponse(200, {
        success: true,
        cartId: null,
        items: [],
        summary: { totalItems: 0, total: 0 },
      });
      return attachGuestCookie(res, guestId, isNewGuest);
    }

    const cartId = await getOrCreateCartId({ userId, guestId });

    // Para invitados no filtramos por visibilidad de usuario (no hay userId)
    const sql = userId
      ? `
        SELECT
          ic.id_Item_Carrito,
          ic.Id_Producto,
          ic.Cantidad,
          ic.Precio_Unitario,
          p.Nombre,
          p.Descripcion,
          p.StockDisponible,
          (
            SELECT ip.Url
            FROM Imagen_Producto ip
            WHERE ip.Id_Producto = p.Id_Producto
            ORDER BY ip.Id_Imagen ASC
            LIMIT 1
          ) AS ImagenUrl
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
      `
      : `
        SELECT
          ic.id_Item_Carrito,
          ic.Id_Producto,
          ic.Cantidad,
          ic.Precio_Unitario,
          p.Nombre,
          p.Descripcion,
          p.StockDisponible,
          (
            SELECT ip.Url
            FROM Imagen_Producto ip
            WHERE ip.Id_Producto = p.Id_Producto
            ORDER BY ip.Id_Imagen ASC
            LIMIT 1
          ) AS ImagenUrl
        FROM ItemCarrito ic
        JOIN Producto p ON p.Id_Producto = ic.Id_Producto
        WHERE ic.Id_Carrito = ?
          AND COALESCE(p.Activo, 1) = 1
        ORDER BY ic.id_Item_Carrito DESC
      `;

    const result = await db.execute({
      sql,
      args: userId ? [cartId, userId] : [cartId],
    });

    const items = result.rows.map((row) => {
      const cantidad = Number(row.Cantidad || 0);
      const precio = Number(row.Precio_Unitario || 0);
      return {
        itemId: Number(row.id_Item_Carrito),
        productoId: Number(row.Id_Producto),
        nombre: String(row.Nombre || ""),
        descripcion: String(row.Descripcion || ""),
        stockDisponible: row.StockDisponible == null ? null : Number(row.StockDisponible),
        imagen: row.ImagenUrl ? String(row.ImagenUrl) : null,
        cantidad,
        precioUnitario: precio,
        subtotal: Number((cantidad * precio).toFixed(2)),
      };
    });

    const totalItems = items.reduce((acc, i) => acc + i.cantidad, 0);
    const total = Number(items.reduce((acc, i) => acc + i.subtotal, 0).toFixed(2));

    const res = jsonResponse(200, {
      success: true,
      cartId,
      items,
      summary: { totalItems, total },
    });
    return attachGuestCookie(res, guestId, isNewGuest);
  } catch (error) {
    console.error("[GET /api/carrito] Error:", error);
    return jsonResponse(500, { success: false, error: "Error obteniendo carrito" });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// POST — añadir producto
// ─────────────────────────────────────────────────────────────────────────────

export async function POST({ request, cookies }) {
  try {
    await ensureProductVisibilitySchema(db);

    let { userId, guestId, isGuest } = resolveIdentity(cookies);
    let isNewGuest = false;

    if (isGuest && !guestId) {
      guestId = generateGuestId();
      isNewGuest = true;
    }

    const { productoId, cantidad } = await request.json();
    const productIdNum = Number(productoId);
    const qtyNum = Number(cantidad ?? 1);

    if (!Number.isFinite(productIdNum) || productIdNum <= 0) {
      return jsonResponse(400, { success: false, error: "productoId inválido" });
    }
    if (!Number.isFinite(qtyNum) || qtyNum <= 0) {
      return jsonResponse(400, { success: false, error: "cantidad inválida" });
    }

    // Verificar producto (filtro de visibilidad solo para usuarios registrados)
    const productSql = userId
      ? `
        SELECT Id_Producto, Precio, StockDisponible
        FROM Producto p
        WHERE p.Id_Producto = ?
          AND COALESCE(p.Activo, 1) = 1
          AND NOT EXISTS (
            SELECT 1 FROM ProductoVisibilidadUsuario pvu
            WHERE pvu.Id_Producto = p.Id_Producto
              AND pvu.Id_Usuario = ?
              AND pvu.Visible = 0
          )
        LIMIT 1
      `
      : `
        SELECT Id_Producto, Precio, StockDisponible
        FROM Producto p
        WHERE p.Id_Producto = ?
          AND COALESCE(p.Activo, 1) = 1
        LIMIT 1
      `;

    const product = await db.execute({
      sql: productSql,
      args: userId ? [productIdNum, userId] : [productIdNum],
    });

    if (!product.rows.length) {
      return jsonResponse(404, { success: false, error: "Producto no encontrado" });
    }

    const price = Number(product.rows[0].Precio || 0);
    const stockDisponible = product.rows[0].StockDisponible == null
      ? null
      : Number(product.rows[0].StockDisponible);

    const cartId = await getOrCreateCartId({ userId, guestId });

    const existing = await db.execute({
      sql: `SELECT id_Item_Carrito, Cantidad FROM ItemCarrito WHERE Id_Carrito = ? AND Id_Producto = ? LIMIT 1`,
      args: [cartId, productIdNum],
    });

    if (existing.rows.length) {
      const currentQty = Number(existing.rows[0].Cantidad || 0);
      const newQty = currentQty + qtyNum;

      if (stockDisponible != null && newQty > stockDisponible) {
        return jsonResponse(400, {
          success: false,
          error: `Stock insuficiente. Disponible: ${stockDisponible}`,
        });
      }

      await db.execute({
        sql: `UPDATE ItemCarrito SET Cantidad = ?, Precio_Unitario = ?, Fecha = ? WHERE id_Item_Carrito = ?`,
        args: [newQty, price, new Date().toISOString(), existing.rows[0].id_Item_Carrito],
      });
    } else {
      if (stockDisponible != null && qtyNum > stockDisponible) {
        return jsonResponse(400, {
          success: false,
          error: `Stock insuficiente. Disponible: ${stockDisponible}`,
        });
      }

      await db.execute({
        sql: `INSERT INTO ItemCarrito (Id_Carrito, Id_Producto, Cantidad, Precio_Unitario, Fecha) VALUES (?, ?, ?, ?, ?)`,
        args: [cartId, productIdNum, qtyNum, price, new Date().toISOString()],
      });
    }

    const res = jsonResponse(200, { success: true, message: "Producto agregado al carrito" });
    return attachGuestCookie(res, guestId, isNewGuest);
  } catch (error) {
    console.error("[POST /api/carrito] Error:", error);
    return jsonResponse(500, { success: false, error: "Error agregando producto al carrito" });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// PUT — actualizar cantidad
// ─────────────────────────────────────────────────────────────────────────────

export async function PUT({ request, cookies }) {
  try {
    await ensureProductVisibilitySchema(db);

    const { userId, guestId, isGuest } = resolveIdentity(cookies);

    // Sin identidad conocida no hay carrito que actualizar
    if (isGuest && !guestId) {
      return jsonResponse(400, { success: false, error: "Carrito no encontrado" });
    }

    const { itemId, cantidad } = await request.json();
    const itemIdNum = Number(itemId);
    const qtyNum = Number(cantidad);

    if (!Number.isFinite(itemIdNum) || itemIdNum <= 0) {
      return jsonResponse(400, { success: false, error: "itemId inválido" });
    }
    if (!Number.isFinite(qtyNum) || qtyNum <= 0) {
      return jsonResponse(400, { success: false, error: "cantidad inválida" });
    }

    const cartId = await getOrCreateCartId({ userId, guestId });

    const itemSql = userId
      ? `
        SELECT ic.id_Item_Carrito, ic.Id_Producto, p.StockDisponible, p.Precio
        FROM ItemCarrito ic
        JOIN Producto p ON p.Id_Producto = ic.Id_Producto
        WHERE ic.id_Item_Carrito = ? AND ic.Id_Carrito = ?
          AND COALESCE(p.Activo, 1) = 1
          AND NOT EXISTS (
            SELECT 1 FROM ProductoVisibilidadUsuario pvu
            WHERE pvu.Id_Producto = p.Id_Producto
              AND pvu.Id_Usuario = ?
              AND pvu.Visible = 0
          )
        LIMIT 1
      `
      : `
        SELECT ic.id_Item_Carrito, ic.Id_Producto, p.StockDisponible, p.Precio
        FROM ItemCarrito ic
        JOIN Producto p ON p.Id_Producto = ic.Id_Producto
        WHERE ic.id_Item_Carrito = ? AND ic.Id_Carrito = ?
          AND COALESCE(p.Activo, 1) = 1
        LIMIT 1
      `;

    const item = await db.execute({
      sql: itemSql,
      args: userId ? [itemIdNum, cartId, userId] : [itemIdNum, cartId],
    });

    if (!item.rows.length) {
      return jsonResponse(404, { success: false, error: "Item del carrito no encontrado" });
    }

    const stockDisponible = item.rows[0].StockDisponible == null
      ? null
      : Number(item.rows[0].StockDisponible);

    if (stockDisponible != null && qtyNum > stockDisponible) {
      return jsonResponse(400, {
        success: false,
        error: `Stock insuficiente. Disponible: ${stockDisponible}`,
      });
    }

    await db.execute({
      sql: `UPDATE ItemCarrito SET Cantidad = ?, Precio_Unitario = ?, Fecha = ? WHERE id_Item_Carrito = ?`,
      args: [qtyNum, Number(item.rows[0].Precio || 0), new Date().toISOString(), itemIdNum],
    });

    return jsonResponse(200, { success: true, message: "Cantidad actualizada" });
  } catch (error) {
    console.error("[PUT /api/carrito] Error:", error);
    return jsonResponse(500, { success: false, error: "Error actualizando carrito" });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// DELETE — eliminar item o vaciar carrito
// ─────────────────────────────────────────────────────────────────────────────

export async function DELETE({ request, cookies }) {
  try {
    const { userId, guestId, isGuest } = resolveIdentity(cookies);

    if (isGuest && !guestId) {
      return jsonResponse(400, { success: false, error: "Carrito no encontrado" });
    }

    const body = await request.json().catch(() => ({}));
    const itemIdNum = Number(body.itemId);
    const clearAll = Boolean(body.clearAll);

    const cartId = await getOrCreateCartId({ userId, guestId });

    if (clearAll) {
      await db.execute({
        sql: `DELETE FROM ItemCarrito WHERE Id_Carrito = ?`,
        args: [cartId],
      });
      return jsonResponse(200, { success: true, message: "Carrito vaciado" });
    }

    if (!Number.isFinite(itemIdNum) || itemIdNum <= 0) {
      return jsonResponse(400, { success: false, error: "itemId inválido" });
    }

    await db.execute({
      sql: `DELETE FROM ItemCarrito WHERE id_Item_Carrito = ? AND Id_Carrito = ?`,
      args: [itemIdNum, cartId],
    });

    return jsonResponse(200, { success: true, message: "Producto eliminado del carrito" });
  } catch (error) {
    console.error("[DELETE /api/carrito] Error:", error);
    return jsonResponse(500, { success: false, error: "Error eliminando item del carrito" });
  }
}