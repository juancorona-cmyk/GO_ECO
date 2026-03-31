import { createClient } from "@libsql/client";
import 'dotenv/config';

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN
});

export async function POST({ request, cookies }) {
  try {
    const authSession = cookies.get('authSession')?.value;
    if (!authSession) {
      return new Response(
        JSON.stringify({ success: false, error: 'No autenticado' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const user = JSON.parse(authSession);
    if (!["admin", "superusuario"].includes(String(user?.rol || "").toLowerCase())) {
      return new Response(
        JSON.stringify({ success: false, error: 'Acceso denegado. Solo administradores pueden crear categorias' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { nombre, descripcion, imagenUrl } = await request.json();

    if (!nombre || !nombre.trim()) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'El nombre de la categoría es requerido'
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const descripcionLimpia = typeof descripcion === 'string' ? descripcion.trim() : '';
    const imagenUrlLimpia = typeof imagenUrl === 'string' ? imagenUrl.trim() : '';

    const existing = await db.execute({
      sql: `SELECT Id_Categoria FROM Categoria WHERE Nombre = ?`,
      args: [nombre.trim()]
    });

    if (existing.rows.length > 0) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'La categoría ya existe'
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    await db.execute({
      sql: `INSERT INTO Categoria (Nombre, Descripcion, Imagen_URL) VALUES (?, ?, ?)`,
      args: [nombre.trim(), descripcionLimpia || null, imagenUrlLimpia || null]
    });

    const result = await db.execute({
      sql: `SELECT Id_Categoria, Nombre, Descripcion, Imagen_URL FROM Categoria WHERE Nombre = ?`,
      args: [nombre.trim()]
    });

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Categoría creada exitosamente',
        categoria: result.rows[0]
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error creando categoría:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Error al crear la categoría'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}