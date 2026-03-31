import { createClient } from "@libsql/client";
import 'dotenv/config';

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN
});

async function crearCategorias() {
  try {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS Categoria (
        Id_Categoria INTEGER PRIMARY KEY AUTOINCREMENT,
        Nombre TEXT NOT NULL,
        Id_CategoriaPadre INTEGER,
        Descripcion TEXT,
        Imagen_URL TEXT,
        FOREIGN KEY (Id_CategoriaPadre) REFERENCES Categoria(Id_Categoria) ON DELETE CASCADE
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS ProductoCategoria (
        Id_Producto INTEGER NOT NULL,
        Id_Categoria INTEGER NOT NULL,
        PRIMARY KEY (Id_Producto, Id_Categoria),
        FOREIGN KEY (Id_Producto) REFERENCES Producto(Id_Producto) ON DELETE CASCADE,
        FOREIGN KEY (Id_Categoria) REFERENCES Categoria(Id_Categoria) ON DELETE CASCADE
      );
    `);

    console.log("Tablas Categoria y ProductoCategoria creadas correctamente ");
  } catch (err) {
    console.error("Error creando las tablas de categorías:", err);
  }
}

// Ejecutar la función
crearCategorias();