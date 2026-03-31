import { createClient } from "@libsql/client";
import 'dotenv/config';
import { ensureProductVisibilitySchema } from "../../../lib/product-visibility.js";

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN
});

export async function POST({ request, cookies }) {
  try {
    await ensureProductVisibilitySchema(db);
    const authSession = cookies.get('authSession')?.value;
    if (!authSession) {
      return new Response(
        JSON.stringify({ success: false, error: 'No autenticado' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const user = JSON.parse(authSession);
    const rol = String(user?.rol || "").toLowerCase();
    const userId = user?.userId;

    const esSuperAdmin = rol === "superusuario";
    const tieneAcceso = ["admin", "superusuario", "vendedor"].includes(rol);

    if (!tieneAcceso) {
      return new Response(
        JSON.stringify({ success: false, error: 'Acceso denegado.' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }

    let empresaId = null;
    const empresaRes = await db.execute({
      sql: `SELECT Id_Empresa FROM UsuarioEmpresa WHERE Id_Usuario = ? AND Activo = 1 LIMIT 1`,
      args: [userId],
    });
    if (empresaRes.rows.length) {
      empresaId = Number(empresaRes.rows[0].Id_Empresa);
    }

    if (!empresaId && !esSuperAdmin) {
      return new Response(
        JSON.stringify({ success: false, error: 'No tienes empresa asignada. Contacta al administrador.' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const formData = await request.formData();

    if (esSuperAdmin) {
      const empresaIdForm = formData.get('empresaId');
      if (empresaIdForm && !isNaN(parseInt(empresaIdForm))) {
        empresaId = parseInt(empresaIdForm);
      }
    }

    const nombre          = formData.get('nombre');
    const descripcion     = formData.get('descripcion') || '';
    const precio          = parseFloat(formData.get('precio'));
    const stockDisponible = parseInt(formData.get('stockDisponible')) || 0;
    const categoriaId     = parseInt(formData.get('categoriaId'));
    const activo          = Number(formData.get('activo') ?? 1) === 0 ? 0 : 1;
    const pesoRaw         = formData.get('peso');
    const peso            = pesoRaw != null && pesoRaw !== '' && !isNaN(parseFloat(pesoRaw))
                            ? parseFloat(pesoRaw) : null;
    const imagenesUrls    = formData.getAll('imagenes');

    // ── NUEVOS CAMPOS ──
    const division      = formData.get('division') ? String(formData.get('division')).trim() : null;
    const unidadVenta   = formData.get('unidadVenta') ? String(formData.get('unidadVenta')).trim() : null;
    const especRaw      = formData.get('especificaciones');
    const especificaciones = especRaw ? String(especRaw).trim() : null;
    const variantesRaw  = formData.get('variantes');
    let variantes = [];
    if (variantesRaw) {
      try { variantes = JSON.parse(variantesRaw); } catch { variantes = []; }
    }

    const errores = [];
    if (!nombre)                            errores.push('Nombre del producto');
    if (!precio || isNaN(precio))           errores.push('Precio válido');
    if (imagenesUrls.length === 0)          errores.push('Al menos una URL de imagen');
    if (!categoriaId || isNaN(categoriaId)) errores.push('Categoría válida');

    if (errores.length > 0) {
      return new Response(
        JSON.stringify({ success: false, error: `Campos requeridos faltantes: ${errores.join(', ')}` }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const fechaCreacion = new Date().toISOString();
    let productoId;

    // ── Insertar Producto con nuevos campos ──
    try {
      await db.execute({
        sql: `INSERT INTO Producto
                (Nombre, Descripcion, Fecha_Creacion, Precio, StockDisponible,
                 Activo, Peso, Id_Empresa, Division, Unidad_Venta, Especificaciones)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [nombre, descripcion, fechaCreacion, precio, stockDisponible,
               activo, peso, empresaId, division, unidadVenta, especificaciones]
      });

      const resultado = await db.execute({
        sql: `SELECT Id_Producto FROM Producto WHERE Nombre = ? AND Fecha_Creacion = ? LIMIT 1`,
        args: [nombre, fechaCreacion]
      });

      if (!resultado.rows.length) throw new Error('No se pudo obtener el ID del producto');
      productoId = resultado.rows[0].Id_Producto;

    } catch (dbError) {
      console.error('Error insertando producto:', dbError);
      return new Response(
        JSON.stringify({ success: false, error: 'Error al crear el producto en la BD' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // ── Insertar imágenes ──
    try {
      for (let i = 0; i < imagenesUrls.length; i++) {
        await db.execute({
          sql: `INSERT INTO Imagen_Producto (Id_Producto, Url) VALUES (?, ?)`,
          args: [productoId, imagenesUrls[i]]
        });
      }
    } catch (dbError) {
      console.error('Error insertando imágenes:', dbError);
      return new Response(
        JSON.stringify({ success: false, error: 'Error al guardar las URLs de las imágenes', details: dbError.message }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // ── Insertar categoría ──
    try {
      await db.execute({
        sql: `INSERT INTO ProductoCategoria (Id_Producto, Id_Categoria) VALUES (?, ?)`,
        args: [productoId, categoriaId]
      });
    } catch (dbError) {
      console.error('Error insertando categoría:', dbError);
      return new Response(
        JSON.stringify({ success: false, error: 'Error al asignar la categoría al producto' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // ── Insertar variantes ──
    if (Array.isArray(variantes) && variantes.length > 0) {
      try {
        for (const v of variantes) {
          const vDesc  = String(v?.descripcion || "").trim();
          const vPrecio = v?.precio != null && !isNaN(Number(v.precio)) ? Number(v.precio) : null;
          const vStock  = v?.stock  != null && !isNaN(Number(v.stock))  ? Number(v.stock)  : null;
          if (!vDesc) continue;
          await db.execute({
            sql: `INSERT INTO ProductoVariante (Id_Producto, Descripcion, Precio, Stock) VALUES (?, ?, ?, ?)`,
            args: [productoId, vDesc, vPrecio, vStock]
          });
        }
      } catch (dbError) {
        console.error('Error insertando variantes:', dbError);
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Producto creado exitosamente',
        productoId,
        empresaId,
        producto: {
          nombre,
          precio,
          stockDisponible,
          activo: activo === 1,
          division,
          unidadVenta,
          variantes,
          imagenes: imagenesUrls.map((url, i) => ({ url, orden: i }))
        }
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error en POST /api/productos/crear:', error);
    return new Response(
      JSON.stringify({ success: false, error: 'Error del servidor' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}