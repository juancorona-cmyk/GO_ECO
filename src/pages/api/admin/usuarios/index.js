import { createClient } from "@libsql/client";
import "dotenv/config";
import { hashPassword } from "../../../../lib/auth-utils.js";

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

export async function GET({ cookies }) {
  const user = getPrivilegedUser(cookies);
  if (!user) return json({ success: false, error: "Acceso denegado" }, 403);

  try {
    const result = await db.execute(`
      SELECT
        u.Id,
        u.Nombre,
        u.Apellido_Paterno,
        u.Apellido_Materno,
        u.Correo,
        u.Rol,
        u.Telefono,
        u.Fecha_Creacion,
        (
          SELECT d.Numero_casa
          FROM Direccion d
          WHERE d.Id_Usuario = u.Id
          ORDER BY d.Id_Direccion DESC
          LIMIT 1
        ) AS NumeroCasa,
        (
          SELECT d.Calle
          FROM Direccion d
          WHERE d.Id_Usuario = u.Id
          ORDER BY d.Id_Direccion DESC
          LIMIT 1
        ) AS Calle,
        (
          SELECT d.Codigo_Postal
          FROM Direccion d
          WHERE d.Id_Usuario = u.Id
          ORDER BY d.Id_Direccion DESC
          LIMIT 1
        ) AS CodigoPostal,
        (
          SELECT d.Ciudad
          FROM Direccion d
          WHERE d.Id_Usuario = u.Id
          ORDER BY d.Id_Direccion DESC
          LIMIT 1
        ) AS Ciudad,
        (
          SELECT d.Provincia
          FROM Direccion d
          WHERE d.Id_Usuario = u.Id
          ORDER BY d.Id_Direccion DESC
          LIMIT 1
        ) AS Provincia,
        (
          SELECT d.Pais
          FROM Direccion d
          WHERE d.Id_Usuario = u.Id
          ORDER BY d.Id_Direccion DESC
          LIMIT 1
        ) AS Pais
      FROM Usuario u
      ORDER BY u.Fecha_Creacion DESC, u.Id DESC
    `);

    const usuarios = result.rows.map((row) => ({
      id: row.Id,
      nombre: row.Nombre,
      apellidoPaterno: row.Apellido_Paterno,
      apellidoMaterno: row.Apellido_Materno,
      correo: row.Correo,
      rol: row.Rol,
      telefono: row.Telefono,
      fechaCreacion: row.Fecha_Creacion,
      numeroCasa: row.NumeroCasa,
      calle: row.Calle,
      codigoPostal: row.CodigoPostal,
      ciudad: row.Ciudad,
      provincia: row.Provincia,
      pais: row.Pais || 'Mexico',
    }));

    return json({ success: true, usuarios });
  } catch (error) {
    console.error("[GET /api/admin/usuarios] Error:", error);
    return json({ success: false, error: "Error obteniendo usuarios" }, 500);
  }
}

export async function POST({ request, cookies }) {
  const user = getPrivilegedUser(cookies);
  if (!user) return json({ success: false, error: "Acceso denegado" }, 403);

  try {
    const body = await request.json().catch(() => ({}));
    const nombre = String(body?.nombre || "").trim();
    const apellidoPaterno = String(body?.apellidoPaterno || "").trim();
    const apellidoMaterno = String(body?.apellidoMaterno || "").trim();
    const correo = String(body?.correo || "").trim().toLowerCase();
    const rol = String(body?.rol || "usuario").trim().toLowerCase();
    const telefono = String(body?.telefono || "").trim();
    const contrasena = String(body?.contrasena || "");
    const numeroCasa = Number(body?.numeroCasa);
    const calle = String(body?.calle || "").trim();
    const codigoPostal = Number(body?.codigoPostal);
    const ciudad = String(body?.ciudad || "").trim();
    const provincia = String(body?.provincia || "").trim();
    const pais = String(body?.pais || "Mexico").trim();

    const rolesValidos = ["usuario", "admin", "superusuario"];

    if (!nombre || !apellidoPaterno || !correo || !contrasena) {
      return json({ success: false, error: "Nombre, apellido paterno, correo y contrasena son obligatorios" }, 400);
    }

    if (!rolesValidos.includes(rol)) {
      return json({ success: false, error: "Rol invalido" }, 400);
    }

    if (!Number.isFinite(numeroCasa) || numeroCasa <= 0 || !calle || !Number.isFinite(codigoPostal) || codigoPostal <= 0 || !ciudad || !provincia || !pais) {
      return json({ success: false, error: "Direccion incompleta o invalida" }, 400);
    }

    const existing = await db.execute({
      sql: "SELECT Id FROM Usuario WHERE LOWER(Correo) = LOWER(?) LIMIT 1",
      args: [correo],
    });

    if (existing.rows.length) {
      return json({ success: false, error: "El correo ya existe" }, 409);
    }

    const { hash, salt } = hashPassword(contrasena);
    const contrasenaHash = `${hash}:${salt}`;

    await db.execute({
      sql: `INSERT INTO Usuario
            (Nombre, Apellido_Paterno, Apellido_Materno, Correo, Contrasena, Rol, Telefono, Fecha_Creacion)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        nombre,
        apellidoPaterno,
        apellidoMaterno || null,
        correo,
        contrasenaHash,
        rol,
        telefono || null,
        new Date().toISOString(),
      ],
    });

    const created = await db.execute({
      sql: "SELECT Id FROM Usuario WHERE LOWER(Correo) = LOWER(?) LIMIT 1",
      args: [correo],
    });

    if (!created.rows.length) {
      return json({ success: false, error: "No se pudo recuperar usuario creado" }, 500);
    }

    const userId = created.rows[0].Id;

    try {
      await db.execute({
        sql: `INSERT INTO Direccion
              (Id_Usuario, Numero_casa, Calle, Codigo_Postal, Ciudad, Provincia, Pais)
              VALUES (?, ?, ?, ?, ?, ?, ?)`,
        args: [userId, numeroCasa, calle, codigoPostal, ciudad, provincia, pais],
      });
    } catch (addressError) {
      await db.execute({ sql: "DELETE FROM Usuario WHERE Id = ?", args: [userId] });
      throw addressError;
    }

    return json({ success: true, message: "Usuario creado" }, 201);
  } catch (error) {
    console.error("[POST /api/admin/usuarios] Error:", error);
    return json({ success: false, error: "Error creando usuario" }, 500);
  }
}
