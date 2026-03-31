export async function ensureProductVisibilitySchema(db) {
  const statements = [
    {
      sql: "ALTER TABLE Producto ADD COLUMN Activo INTEGER NOT NULL DEFAULT 1",
      tolerate: ["duplicate column", "already exists"],
    },
    {
      sql: `CREATE TABLE IF NOT EXISTS ProductoVisibilidadUsuario (
        Id_Producto INTEGER NOT NULL,
        Id_Usuario INTEGER NOT NULL,
        Visible INTEGER NOT NULL DEFAULT 1,
        Fecha_Actualizacion TEXT NOT NULL,
        PRIMARY KEY (Id_Producto, Id_Usuario),
        FOREIGN KEY (Id_Producto) REFERENCES Producto(Id_Producto) ON DELETE CASCADE,
        FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id) ON DELETE CASCADE
      )`,
      tolerate: [],
    },
    {
      sql: "CREATE INDEX IF NOT EXISTS idx_producto_activo ON Producto(Activo)",
      tolerate: [],
    },
    {
      sql: "CREATE INDEX IF NOT EXISTS idx_pvu_usuario_visible ON ProductoVisibilidadUsuario(Id_Usuario, Visible)",
      tolerate: [],
    },
    {
      sql: "CREATE INDEX IF NOT EXISTS idx_pvu_producto_visible ON ProductoVisibilidadUsuario(Id_Producto, Visible)",
      tolerate: [],
    },
  ];

  for (const stmt of statements) {
    try {
      await db.execute({ sql: stmt.sql, args: [] });
    } catch (error) {
      const msg = String(error?.message || "").toLowerCase();
      const tolerated = stmt.tolerate.some((token) => msg.includes(token));
      if (!tolerated) throw error;
    }
  }
}

export function getSessionUser(cookies) {
  try {
    const raw = cookies.get("authSession")?.value;
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getSessionUserId(cookies) {
  const session = getSessionUser(cookies);
  const userId = Number(session?.userId || 0);
  return Number.isFinite(userId) && userId > 0 ? userId : null;
}

export function isPrivileged(session) {
  const role = String(session?.rol || "").toLowerCase();
  return role === "admin" || role === "superusuario";
}
