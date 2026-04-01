/**
 * /api/admin/empresas
 *
 * CRUD exclusivo para SuperAdmin.
 * Auth: header  x-admin-key  debe coincidir con SUPER_ADMIN_KEY del entorno.
 *
 * GET    -> lista empresas + info de su usuario Admin
 * POST   -> crea Empresa + Usuario Admin con contraseña auto-generada, devuelve credenciales
 * PUT    -> actualiza datos de la empresa (body: { id, ...campos })
 * DELETE -> elimina empresa (cascade a sucursales; usuario permanece)
 */

import { createClient } from "@libsql/client";
import "dotenv/config";
import { hashPassword } from "../../../../lib/auth-utils.js";
import crypto from "crypto";

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL || import.meta.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN || import.meta.env.ECOMERS_AUTH_TOKEN,
});

// Clave que debe venir en el header x-admin-key
const SUPER_KEY = process.env.SUPER_ADMIN_KEY || "GOSUPER2026";

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function checkAuth(request, cookies) {
  // Acepta header x-admin-key
  const key = request.headers.get("x-admin-key");
  if (key === SUPER_KEY) return true;
  // Acepta cookie de sesión con rol superusuario
  try {
    const raw = cookies?.get("authSession")?.value;
    if (raw) {
      const session = JSON.parse(raw);
      return String(session?.rol || "").toLowerCase() === "superusuario";
    }
  } catch {}
  return false;
}

/** Genera contraseña segura: 3 mayúsculas + 4 números + 3 minúsculas + símbolo */
function generatePassword() {
  const upper  = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower  = "abcdefghjkmnpqrstuvwxyz";
  const digits = "23456789";
  const syms   = "@#$!%*?";

  const pick = (str, n) =>
    Array.from({ length: n }, () => str[crypto.randomInt(0, str.length)]).join("");

  const raw = pick(upper, 3) + pick(digits, 4) + pick(lower, 3) + pick(syms, 1);
  // Mezclar
  return raw.split("").sort(() => crypto.randomInt(0, 3) - 1).join("");
}

// Asegura que las tablas Empresa y UsuarioEmpresa existan
async function ensureSchema() {
  const stmts = [
    `CREATE TABLE IF NOT EXISTS Empresa (
      Id_Empresa    INTEGER PRIMARY KEY AUTOINCREMENT,
      Id_Usuario    INTEGER NOT NULL,
      Nombre_Empresa TEXT NOT NULL,
      RFC           TEXT,
      Descripcion   TEXT,
      Logo_URL      TEXT,
      Sitio_Web     TEXT,
      Estado        TEXT NOT NULL DEFAULT 'activo',
      Fecha_Creacion TEXT NOT NULL,
      FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id) ON DELETE CASCADE
    )`,
    `CREATE TABLE IF NOT EXISTS UsuarioEmpresa (
      Id_UsuarioEmpresa INTEGER PRIMARY KEY AUTOINCREMENT,
      Id_Usuario  INTEGER NOT NULL,
      Id_Empresa  INTEGER NOT NULL,
      Rol_Empresa TEXT NOT NULL DEFAULT 'Admin',
      Activo      INTEGER NOT NULL DEFAULT 1,
      Fecha_Asignacion TEXT NOT NULL,
      FOREIGN KEY (Id_Usuario)  REFERENCES Usuario(Id)          ON DELETE CASCADE,
      FOREIGN KEY (Id_Empresa)  REFERENCES Empresa(Id_Empresa)  ON DELETE CASCADE,
      UNIQUE (Id_Usuario, Id_Empresa)
    )`,
    `CREATE INDEX IF NOT EXISTS idx_empresa_usuario       ON Empresa        (Id_Usuario)`,
    `CREATE INDEX IF NOT EXISTS idx_usuarioempresa_emp    ON UsuarioEmpresa  (Id_Empresa)`,
    `CREATE INDEX IF NOT EXISTS idx_usuarioempresa_usr    ON UsuarioEmpresa  (Id_Usuario)`,
  ];

  for (const sql of stmts) {
    try { await db.execute({ sql, args: [] }); }
    catch (e) {
      const msg = String(e?.message || "").toLowerCase();
      if (!msg.includes("already exists") && !msg.includes("duplicate")) throw e;
    }
  }
}

// ── GET ─────────────────────────────────────────────────────────────────────
export async function GET({ request, cookies }) {
  if (!checkAuth(request, cookies)) return json({ success: false, error: "Acceso denegado" }, 403);

  await ensureSchema();

  try {
    const result = await db.execute(`
      SELECT
        e.Id_Empresa,
        e.Nombre_Empresa,
        e.RFC,
        e.Descripcion,
        e.Logo_URL,
        e.Sitio_Web,
        e.Estado,
        e.Fecha_Creacion,
        u.Id         AS Usuario_Id,
        u.Nombre     AS Usuario_Nombre,
        u.Apellido_Paterno AS Usuario_Apellido,
        u.Correo     AS Usuario_Correo,
        u.Telefono   AS Usuario_Telefono,
        u.Rol        AS Usuario_Rol
      FROM Empresa e
      JOIN Usuario u ON u.Id = e.Id_Usuario
      ORDER BY e.Fecha_Creacion DESC
    `);

    return json({ success: true, empresas: result.rows });
  } catch (e) {
    console.error("[GET /api/admin/empresas]", e);
    return json({ success: false, error: "Error al obtener empresas" }, 500);
  }
}

// ── POST (crear empresa + admin user) ────────────────────────────────────────
export async function POST({ request, cookies }) {
  if (!checkAuth(request, cookies)) return json({ success: false, error: "Acceso denegado" }, 403);

  await ensureSchema();

  let body;
  try { body = await request.json(); }
  catch { return json({ success: false, error: "JSON inválido" }, 400); }

  const {
    nombre_empresa, rfc, descripcion, logo_url, sitio_web,
    admin_nombre, admin_apellido, admin_apellido_materno, admin_correo, admin_telefono,
  } = body;

  // Validaciones básicas
  if (!nombre_empresa?.trim())  return json({ success: false, error: "Nombre de empresa requerido" }, 400);
  if (!admin_nombre?.trim())    return json({ success: false, error: "Nombre del administrador requerido" }, 400);
  if (!admin_apellido?.trim())  return json({ success: false, error: "Apellido del administrador requerido" }, 400);
  if (!admin_correo?.trim())    return json({ success: false, error: "Correo del administrador requerido" }, 400);

  const correoNorm = admin_correo.trim().toLowerCase();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(correoNorm)) return json({ success: false, error: "Correo no válido" }, 400);

  // Verificar correo único
  try {
    const exists = await db.execute({
      sql: "SELECT Id FROM Usuario WHERE LOWER(Correo) = ?",
      args: [correoNorm],
    });
    if (exists.rows.length > 0) return json({ success: false, error: "Ya existe un usuario con ese correo" }, 409);
  } catch (e) {
    return json({ success: false, error: "Error al verificar correo" }, 500);
  }

  const plainPassword = generatePassword();
  const { hash, salt } = hashPassword(plainPassword);
  const hashedPassword = `${hash}:${salt}`;
  const now = new Date().toISOString();

  try {
    // 1. Crear Usuario Admin
    const userResult = await db.execute({
      sql: `INSERT INTO Usuario (Nombre, Apellido_Paterno, Apellido_Materno, Correo, Contrasena, Rol, Telefono, Fecha_Creacion)
            VALUES (?, ?, ?, ?, ?, 'Admin', ?, ?)`,
      args: [
        admin_nombre.trim(),
        admin_apellido.trim(),
        admin_apellido_materno?.trim() || null,
        correoNorm,
        hashedPassword,
        admin_telefono?.trim() || null,
        now,
      ],
    });

    const userId = Number(userResult.lastInsertRowid);

    // 2. Crear Empresa
    const empresaResult = await db.execute({
      sql: `INSERT INTO Empresa (Id_Usuario, Nombre_Empresa, RFC, Descripcion, Logo_URL, Sitio_Web, Estado, Fecha_Creacion)
            VALUES (?, ?, ?, ?, ?, ?, 'activo', ?)`,
      args: [
        userId,
        nombre_empresa.trim(),
        rfc?.trim() || null,
        descripcion?.trim() || null,
        logo_url?.trim() || null,
        sitio_web?.trim() || null,
        now,
      ],
    });

    const empresaId = Number(empresaResult.lastInsertRowid);

    // 3. Vincular en UsuarioEmpresa
    await db.execute({
      sql: `INSERT INTO UsuarioEmpresa (Id_Usuario, Id_Empresa, Rol_Empresa, Activo, Fecha_Asignacion)
            VALUES (?, ?, 'Admin', 1, ?)`,
      args: [userId, empresaId, now],
    });

    return json({
      success: true,
      message: "Empresa y administrador creados correctamente",
      empresa: { id: empresaId, nombre: nombre_empresa.trim() },
      credenciales: {
        correo: correoNorm,
        password: plainPassword,
        rol: "Admin",
      },
    }, 201);

  } catch (e) {
    console.error("[POST /api/admin/empresas]", e);
    return json({ success: false, error: "Error al crear empresa: " + (e?.message || e) }, 500);
  }
}

// ── PUT (actualizar empresa) ──────────────────────────────────────────────────
export async function PUT({ request, cookies }) {
  if (!checkAuth(request, cookies)) return json({ success: false, error: "Acceso denegado" }, 403);

  let body;
  try { body = await request.json(); }
  catch { return json({ success: false, error: "JSON inválido" }, 400); }

  const { id, nombre_empresa, rfc, descripcion, logo_url, sitio_web, estado } = body;

  if (!id) return json({ success: false, error: "ID de empresa requerido" }, 400);
  if (!nombre_empresa?.trim()) return json({ success: false, error: "Nombre de empresa requerido" }, 400);

  const estadosValidos = ["activo", "inactivo", "suspendido"];
  if (estado && !estadosValidos.includes(estado)) {
    return json({ success: false, error: "Estado no válido" }, 400);
  }

  try {
    await db.execute({
      sql: `UPDATE Empresa
            SET Nombre_Empresa = ?, RFC = ?, Descripcion = ?, Logo_URL = ?, Sitio_Web = ?, Estado = ?
            WHERE Id_Empresa = ?`,
      args: [
        nombre_empresa.trim(),
        rfc?.trim() || null,
        descripcion?.trim() || null,
        logo_url?.trim() || null,
        sitio_web?.trim() || null,
        estado || "activo",
        id,
      ],
    });

    return json({ success: true, message: "Empresa actualizada" });
  } catch (e) {
    console.error("[PUT /api/admin/empresas]", e);
    return json({ success: false, error: "Error al actualizar empresa" }, 500);
  }
}

// ── DELETE (eliminar empresa) ─────────────────────────────────────────────────
export async function DELETE({ request, cookies }) {
  if (!checkAuth(request, cookies)) return json({ success: false, error: "Acceso denegado" }, 403);

  let body;
  try { body = await request.json(); }
  catch { return json({ success: false, error: "JSON inválido" }, 400); }

  const { id } = body;
  if (!id) return json({ success: false, error: "ID de empresa requerido" }, 400);

  try {
    // Verificar que existe
    const check = await db.execute({
      sql: "SELECT Id_Empresa FROM Empresa WHERE Id_Empresa = ?",
      args: [id],
    });
    if (check.rows.length === 0) return json({ success: false, error: "Empresa no encontrada" }, 404);

    await db.execute({ sql: "PRAGMA foreign_keys = ON", args: [] });
    await db.execute({ sql: "DELETE FROM Empresa WHERE Id_Empresa = ?", args: [id] });

    return json({ success: true, message: "Empresa eliminada" });
  } catch (e) {
    console.error("[DELETE /api/admin/empresas]", e);
    return json({ success: false, error: "Error al eliminar empresa" }, 500);
  }
}
