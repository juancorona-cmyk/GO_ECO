/**
 * POST /api/register-empresa
 *
 * Registra una empresa nueva junto con su representante legal (Usuario).
 * Crea en cascada:
 *   1. Usuario  (Rol = 'empresa')
 *   2. Empresa  (RFC, Razón Social, Nombre Comercial, Régimen Fiscal, Giro)
 *   3. Direccion (domicilio fiscal, ligada a Empresa via Id_Empresa)
 *   4. SucursalEmpresa (sucursal principal, ligada a Direccion y Empresa)
 *
 * Validaciones críticas:
 *   - RFC persona moral: 3 letras + 6 dígitos (YYMMDD) + 3 alfanumérico = 12 chars
 *   - Razón Social: no vacía, máx 200 caracteres
 *   - Régimen Fiscal: solo valores del catálogo SAT 2024
 *   - Correo: único en la BD
 *   - Contraseña: mínimo 8 chars, mayúsculas, minúsculas y números
 */

import { createClient } from "@libsql/client";
import "dotenv/config";
import { hashPassword, validatePassword, isValidEmail } from "../../lib/auth-utils.js";

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN,
});

// ── Catálogo SAT 2024 de Regímenes Fiscales para Personas Morales ────────────
const REGIMENES_VALIDOS = new Set([
  "601", // General de Ley Personas Morales
  "603", // Personas Morales con Fines no Lucrativos
  "607", // Régimen de Enajenación o Adquisición de Bienes
  "620", // Sociedades Cooperativas de Producción
  "621", // Incorporación Fiscal
  "622", // Actividades Agrícolas, Ganaderas, Silvícolas y Pesqueras
  "623", // Opcional para Grupos de Sociedades
  "624", // Coordinados
  "626", // Régimen Simplificado de Confianza (RESICO)
]);

/**
 * Valida RFC de persona moral (12 caracteres).
 *   Estructura: [A-ZÑ&]{3} + YYMMDD + [A-Z0-9]{3}
 * @returns {{ valid: boolean, error?: string }}
 */
function validateRFC(rfc) {
  if (!rfc) return { valid: false, error: "El RFC es requerido" };

  const clean = String(rfc).trim().toUpperCase().replace(/\s/g, "");

  if (clean.length !== 12) {
    return { valid: false, error: `RFC debe tener 12 caracteres para persona moral (tienes ${clean.length})` };
  }

  // Letras iniciales + fecha + homoclave
  const rfcRegex = /^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/;
  if (!rfcRegex.test(clean)) {
    return {
      valid: false,
      error: "RFC inválido — formato: 3 letras + fecha AAMMDD + 3 alfanuméricos (ej. ABC240101XY7)",
    };
  }

  // Validar porción de fecha (pos 3-8)
  const yy = parseInt(clean.slice(3, 5));
  const mm = parseInt(clean.slice(5, 7));
  const dd = parseInt(clean.slice(7, 9));

  if (mm < 1 || mm > 12) {
    return { valid: false, error: "RFC inválido — el mes en la fecha no es válido" };
  }
  const daysInMonth = [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (dd < 1 || dd > daysInMonth[mm]) {
    return { valid: false, error: "RFC inválido — el día en la fecha no es válido" };
  }

  // RFC genéricos del SAT no son válidos para empresa real
  const rfcsGenericos = ["XAXX010101000", "XEXX010101000"];
  if (rfcsGenericos.includes(clean)) {
    return { valid: false, error: "No puedes usar un RFC genérico para registrar una empresa" };
  }

  return { valid: true };
}

/**
 * Agrega columnas extra a Empresa si aún no existen.
 * Patrón seguro: ignora error "already exists".
 */
async function ensureEmpresaSchema() {
  const alteraciones = [
    "ALTER TABLE Empresa ADD COLUMN Nombre_Comercial TEXT",
    "ALTER TABLE Empresa ADD COLUMN Regimen_Fiscal TEXT",
    "ALTER TABLE Empresa ADD COLUMN Giro TEXT",
  ];
  for (const sql of alteraciones) {
    try {
      await db.execute({ sql, args: [] });
    } catch (e) {
      const msg = String(e?.message || "").toLowerCase();
      if (!msg.includes("duplicate") && !msg.includes("already exists")) throw e;
    }
  }
}

function json(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST({ request }) {
  return json(403, {
    error: "El registro de empresas desde el flujo publico esta deshabilitado. Contacta al superusuario.",
  });
}
