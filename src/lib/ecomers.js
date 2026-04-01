import { createClient } from "@libsql/client";
import 'dotenv/config';

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN
});

const sqlStatements = [
`PRAGMA foreign_keys = ON;`,

`CREATE TABLE IF NOT EXISTS Usuario (
    Id INTEGER PRIMARY KEY AUTOINCREMENT,
    Nombre TEXT NOT NULL,
    Apellido_Paterno TEXT NOT NULL,
    Apellido_Materno TEXT,
    Correo TEXT NOT NULL UNIQUE,
    Contrasena TEXT NOT NULL, 
    Rol TEXT NOT NULL,
    Telefono TEXT,
    Fecha_Creacion TEXT NOT NULL 
);`,

`CREATE TABLE IF NOT EXISTS Direccion (
    Id_Direccion INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_Usuario INTEGER NOT NULL,
    Numero_casa INTEGER NOT NULL,
    Calle TEXT NOT NULL,
    Codigo_Postal INTEGER NOT NULL,
    Ciudad TEXT NOT NULL,
    Provincia TEXT NOT NULL,
    Pais TEXT NOT NULL DEFAULT 'Mexico',
    Nombre_Direccion TEXT,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id) ON DELETE CASCADE
);`,

`CREATE TABLE IF NOT EXISTS Producto (
    Id_Producto INTEGER PRIMARY KEY AUTOINCREMENT,
    Sku_Codigo TEXT NOT NULL UNIQUE,
    Nombre TEXT NOT NULL,
    Descripcion TEXT,
    Peso REAL,
    Dimension TEXT,
    Fecha_Creacion TEXT NOT NULL,
    Precio REAL NOT NULL,
    Imagen TEXT,
    Activo INTEGER NOT NULL DEFAULT 1
);`,

`CREATE TABLE IF NOT EXISTS ProductoVisibilidadUsuario (
    Id_Producto INTEGER NOT NULL,
    Id_Usuario INTEGER NOT NULL,
    Visible INTEGER NOT NULL DEFAULT 1,
    Fecha_Actualizacion TEXT NOT NULL,
    PRIMARY KEY (Id_Producto, Id_Usuario),
    FOREIGN KEY (Id_Producto) REFERENCES Producto(Id_Producto) ON DELETE CASCADE,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id) ON DELETE CASCADE
);`,

`CREATE INDEX IF NOT EXISTS idx_producto_activo ON Producto(Activo);`,

// Migration: add Pais column if it does not exist yet (safe no-op on new DBs)
`ALTER TABLE Direccion ADD COLUMN Pais TEXT NOT NULL DEFAULT 'Mexico';`,
`CREATE INDEX IF NOT EXISTS idx_pvu_usuario_visible ON ProductoVisibilidadUsuario(Id_Usuario, Visible);`,
`CREATE INDEX IF NOT EXISTS idx_pvu_producto_visible ON ProductoVisibilidadUsuario(Id_Producto, Visible);`,

`CREATE TABLE IF NOT EXISTS Pedido (
    Id_Pedido INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_Usuario INTEGER NOT NULL,
    Id_Direccion INTEGER NOT NULL,
    Numero_Pedido INTEGER NOT NULL UNIQUE,
    Fecha_pedido TEXT NOT NULL,
    Estado TEXT NOT NULL,
    Costo_Envio REAL NOT NULL,
    Total REAL NOT NULL,
    Fecha_Entrega_estima TEXT,
    Notas_Cliente TEXT,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id),
    FOREIGN KEY (Id_Direccion) REFERENCES Direccion(Id_Direccion)
);`,

`CREATE TABLE IF NOT EXISTS Tarjeta (
    ID_Tarjeta INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_Usuario INTEGER NOT NULL,
    Numero_Tarjeta TEXT NOT NULL, 
    Fecha_Vencimiento TEXT NOT NULL, 
    Token_Pago TEXT,
    Tipo_Tarjeta TEXT NOT NULL,
    Nombre_Titular TEXT NOT NULL,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id) ON DELETE CASCADE
);`,

`CREATE TABLE IF NOT EXISTS Carrito (
    Id_Carrito INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_Usuario INTEGER NOT NULL,
    Fecha_Creacion TEXT NOT NULL,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id) ON DELETE CASCADE
);`,

`CREATE TABLE IF NOT EXISTS Pago (
    Id_Pago INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_Pedido INTEGER NOT NULL,
    Metodo_Pago TEXT NOT NULL,
    Estado_Pago TEXT NOT NULL,
    Monto REAL NOT NULL,
    Codigo_Transaccion INTEGER,
    Fecha_Pago TEXT NOT NULL,
    FOREIGN KEY (Id_Pedido) REFERENCES Pedido(Id_Pedido) ON DELETE CASCADE
);`,

`CREATE TABLE IF NOT EXISTS Envio (
    Id_Envio INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_pedido INTEGER NOT NULL,
    Numero_Guia TEXT NOT NULL,
    Estado_envio TEXT NOT NULL,
    Fecha_Envio TEXT,
    Fecha_Entrega TEXT,
    FOREIGN KEY (Id_pedido) REFERENCES Pedido(Id_Pedido) ON DELETE CASCADE
);`,

`CREATE TABLE IF NOT EXISTS Inventario (
    Id_Inventario INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_Producto INTEGER NOT NULL,
    Cantidad INTEGER NOT NULL,
    Stock_minimo INTEGER NOT NULL,
    Ubicacion TEXT,
    FOREIGN KEY (Id_Producto) REFERENCES Producto(Id_Producto) ON DELETE CASCADE
);`,

`CREATE TABLE IF NOT EXISTS DetallePedido (
    Id_Detalle INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_Pedido INTEGER NOT NULL,
    Id_Producto INTEGER NOT NULL,
    Cantidad INTEGER NOT NULL,
    Precio_Unitario REAL NOT NULL,
    FOREIGN KEY (Id_Pedido) REFERENCES Pedido(Id_Pedido) ON DELETE CASCADE,
    FOREIGN KEY (Id_Producto) REFERENCES Producto(Id_Producto)
);`,

`CREATE TABLE IF NOT EXISTS ItemCarrito (
    id_Item_Carrito INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_Carrito INTEGER NOT NULL,
    Id_Producto INTEGER NOT NULL,
    Cantidad INTEGER NOT NULL,
    Precio_Unitario REAL NOT NULL,
    Fecha TEXT NOT NULL,
    FOREIGN KEY (Id_Carrito) REFERENCES Carrito(Id_Carrito) ON DELETE CASCADE,
    FOREIGN KEY (Id_Producto) REFERENCES Producto(Id_Producto)
);`,

`CREATE TABLE IF NOT EXISTS PasswordResetCode (
    Id_Reset INTEGER PRIMARY KEY AUTOINCREMENT,
    Id_Usuario INTEGER NOT NULL,
    Correo TEXT NOT NULL,
    CodigoHash TEXT NOT NULL,
    Expira_En TEXT NOT NULL,
    Usado INTEGER NOT NULL DEFAULT 0,
    Intentos INTEGER NOT NULL DEFAULT 0,
    Fecha_Creacion TEXT NOT NULL,
    FOREIGN KEY (Id_Usuario) REFERENCES Usuario(Id) ON DELETE CASCADE
);`
];

// Migrations that may fail silently if the column already exists
const migrationStatements = [
  `ALTER TABLE Direccion ADD COLUMN Pais TEXT NOT NULL DEFAULT 'Mexico';`,
  `ALTER TABLE Direccion ADD COLUMN Nombre_Direccion TEXT;`
];

async function initDB() {

  for (const sql of sqlStatements) {
    await db.execute(sql);
  }

  for (const sql of migrationStatements) {
    try {
      await db.execute(sql);
    } catch {
      // column already exists — safe to ignore
    }
  }

  console.log("Base de datos y tablas creadas correctamente!");
}

initDB().catch(err => console.error("Error inicializando la DB:", err));