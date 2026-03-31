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

export async function GET({ cookies }) {
  try {
    const sessionUser = getSessionUser(cookies);
    if (!sessionUser?.userId) {
      return json({ success: false, error: "No autenticado" }, 401);
    }

    const result = await db.execute({
      sql: `SELECT Id, Nombre, Correo, Rol, Telefono
            FROM Usuario
            WHERE Id = ?
            LIMIT 1`,
      args: [sessionUser.userId],
    });

    if (!result.rows.length) {
      return json({ success: false, error: "Usuario no encontrado" }, 404);
    }

    const row = result.rows[0];
    const addressResult = await db.execute({
      sql: `SELECT Numero_casa, Calle, Codigo_Postal, Ciudad, Provincia
            FROM Direccion
            WHERE Id_Usuario = ?
            ORDER BY Id_Direccion DESC
            LIMIT 1`,
      args: [sessionUser.userId],
    });

    const addressRow = addressResult.rows[0] || null;
    const direccionPartes = [
      addressRow?.Calle ? `Calle ${addressRow.Calle}` : "",
      addressRow?.Numero_casa != null ? `#${addressRow.Numero_casa}` : "",
      addressRow?.Ciudad ? String(addressRow.Ciudad) : "",
      addressRow?.Provincia ? String(addressRow.Provincia) : "",
      addressRow?.Codigo_Postal != null ? `CP ${addressRow.Codigo_Postal}` : "",
    ].filter(Boolean);

    return json({
      success: true,
      user: {
        id: row.Id,
        nombre: row.Nombre,
        correo: row.Correo,
        rol: row.Rol,
        telefono: row.Telefono || "",
        direccion: {
          numeroCasa: addressRow?.Numero_casa ?? "",
          calle: addressRow?.Calle || "",
          codigoPostal: addressRow?.Codigo_Postal ?? "",
          ciudad: addressRow?.Ciudad || "",
          provincia: addressRow?.Provincia || "",
          completa: direccionPartes.join(", ") || "Sin direccion registrada",
        },
      },
    });
  } catch (error) {
    console.error("Error in GET /api/me:", error);
    return json({ success: false, error: "Error obteniendo datos del usuario" }, 500);
  }
}

export async function PUT({ cookies, request }) {
  try {
    const sessionUser = getSessionUser(cookies);
    if (!sessionUser?.userId) {
      return json({ success: false, error: "No autenticado" }, 401);
    }

    const body = await request.json().catch(() => ({}));
    const correo = String(body?.correo || "").trim().toLowerCase();
    const telefono = String(body?.telefono || "").trim();
    const numeroCasaRaw = String(body?.numeroCasa || "").trim();
    const calle = String(body?.calle || "").trim();
    const codigoPostalRaw = String(body?.codigoPostal || "").trim();
    const ciudad = String(body?.ciudad || "").trim();
    const provincia = String(body?.provincia || "").trim();
    const hasAddressData =
      numeroCasaRaw !== "" ||
      calle !== "" ||
      codigoPostalRaw !== "" ||
      ciudad !== "" ||
      provincia !== "";

    if (!correo) {
      return json({ success: false, error: "El correo es obligatorio" }, 400);
    }

    let numeroCasa = null;
    let codigoPostal = null;

    if (hasAddressData) {
      numeroCasa = Number(numeroCasaRaw);
      codigoPostal = Number(codigoPostalRaw);

      if (
        !Number.isFinite(numeroCasa) ||
        numeroCasa <= 0 ||
        !calle ||
        !Number.isFinite(codigoPostal) ||
        codigoPostal <= 0 ||
        !ciudad ||
        !provincia
      ) {
        return json({ success: false, error: "Direccion incompleta o invalida" }, 400);
      }
    }

    const existing = await db.execute({
      sql: `SELECT Id FROM Usuario WHERE LOWER(Correo) = LOWER(?) AND Id != ? LIMIT 1`,
      args: [correo, sessionUser.userId],
    });

    if (existing.rows.length) {
      return json({ success: false, error: "Este correo ya esta en uso" }, 409);
    }

    await db.execute({
      sql: `UPDATE Usuario
            SET Correo = ?, Telefono = ?
            WHERE Id = ?`,
      args: [correo, telefono || null, sessionUser.userId],
    });

    if (hasAddressData) {
      const direccion = await db.execute({
        sql: "SELECT Id_Direccion FROM Direccion WHERE Id_Usuario = ? ORDER BY Id_Direccion DESC LIMIT 1",
        args: [sessionUser.userId],
      });

      if (direccion.rows.length) {
        await db.execute({
          sql: `UPDATE Direccion
                SET Numero_casa = ?, Calle = ?, Codigo_Postal = ?, Ciudad = ?, Provincia = ?
                WHERE Id_Direccion = ?`,
          args: [numeroCasa, calle, codigoPostal, ciudad, provincia, direccion.rows[0].Id_Direccion],
        });
      } else {
        await db.execute({
          sql: `INSERT INTO Direccion
                (Id_Usuario, Numero_casa, Calle, Codigo_Postal, Ciudad, Provincia)
                VALUES (?, ?, ?, ?, ?, ?)`,
          args: [sessionUser.userId, numeroCasa, calle, codigoPostal, ciudad, provincia],
        });
      }
    }

    const direccionCompleta = hasAddressData
      ? [`Calle ${calle}`, `#${numeroCasa}`, ciudad, provincia, `CP ${codigoPostal}`].filter(Boolean).join(", ")
      : sessionUser?.direccion?.completa || "Sin direccion registrada";

    const updatedSession = {
      ...sessionUser,
      correo,
      telefono,
      direccion: hasAddressData
        ? {
            numeroCasa,
            calle,
            codigoPostal,
            ciudad,
            provincia,
            completa: direccionCompleta,
          }
        : sessionUser?.direccion,
      timestamp: Date.now(),
    };

    cookies.set("authSession", JSON.stringify(updatedSession), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return json({ success: true, message: "Perfil actualizado" });
  } catch (error) {
    console.error("Error in PUT /api/me:", error);
    return json({ success: false, error: "Error actualizando perfil" }, 500);
  }
}
