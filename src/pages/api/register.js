import { createClient } from "@libsql/client";
import 'dotenv/config';
import { 
  hashPassword, 
  validatePassword, 
  validateUserData 
} from '../../lib/auth-utils.js';

const db = createClient({
  url: process.env.ECOMERS_DATABASE_URL,
  authToken: process.env.ECOMERS_AUTH_TOKEN
});


export async function POST({ request }) {
  try {
    if (request.method !== 'POST') {
      return new Response(
        JSON.stringify({ error: 'Método no permitido' }),
        { status: 405, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const formData = await request.formData();
    const userData = {
      nombre: formData.get('nombre'),
      apellido_paterno: formData.get('apellido_paterno'),
      apellido_materno: formData.get('apellido_materno') || null,
      correo: formData.get('correo'),
      contrasena: formData.get('contrasena'),
      telefono: formData.get('telefono') || null,
      numero_casa: formData.get('numero_casa'),
      calle: formData.get('calle'),
      codigo_postal: formData.get('codigo_postal'),
      ciudad: formData.get('ciudad'),
      provincia: formData.get('provincia'),
      pais: formData.get('pais') || 'Mexico'
    };

    const validationResult = validateUserData(userData);
    if (!validationResult.isValid) {
      return new Response(
        JSON.stringify({ 
          error: 'Datos inválidos',
          details: validationResult.errors 
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const passwordValidation = validatePassword(userData.contrasena);
    if (!passwordValidation.isValid) {
      return new Response(
        JSON.stringify({ 
          error: passwordValidation.message 
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { hash, salt } = hashPassword(userData.contrasena);
    const contrasenactasalted = `${hash}:${salt}`;

    const fechaCreacion = new Date().toISOString();

    const rol = 'usuario';

    try {
      await db.execute({
        sql: `INSERT INTO Usuario 
              (Nombre, Apellido_Paterno, Apellido_Materno, Correo, Contrasena, Rol, Telefono, Fecha_Creacion)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          userData.nombre.trim(),
          userData.apellido_paterno.trim(),
          userData.apellido_materno ? userData.apellido_materno.trim() : null,
          userData.correo.toLowerCase().trim(),
          contrasenactasalted,
          rol,
          userData.telefono ? userData.telefono.trim() : null,
          fechaCreacion
        ]
      });

      const createdUser = await db.execute({
        sql: `SELECT Id FROM Usuario WHERE LOWER(Correo) = LOWER(?) LIMIT 1`,
        args: [userData.correo.toLowerCase().trim()]
      });

      if (!createdUser.rows?.length) {
        throw new Error('No se pudo obtener el usuario creado');
      }

      const userId = createdUser.rows[0].Id;

      try {
        await db.execute({
          sql: `INSERT INTO Direccion
                (Id_Usuario, Numero_casa, Calle, Codigo_Postal, Ciudad, Provincia, Pais)
                VALUES (?, ?, ?, ?, ?, ?, ?)`,
          args: [
            userId,
            Number(userData.numero_casa),
            userData.calle.trim(),
            Number(userData.codigo_postal),
            userData.ciudad.trim(),
            userData.provincia.trim(),
            userData.pais ? userData.pais.trim() : 'Mexico'
          ]
        });
      } catch (addressError) {
        await db.execute({
          sql: `DELETE FROM Usuario WHERE Id = ?`,
          args: [userId]
        });
        throw addressError;
      }

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Usuario registrado exitosamente'
        }),
        { 
          status: 201, 
          headers: { 'Content-Type': 'application/json' } 
        }
      );

    } catch (dbError) {
      console.error('Database error:', dbError);

      if (dbError.message && dbError.message.includes('UNIQUE constraint failed')) {
        return new Response(
          JSON.stringify({ 
            error: 'Este correo ya está registrado' 
          }),
          { status: 409, headers: { 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ 
          error: 'Error al registrar usuario. Por favor, intenta más tarde' 
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

  } catch (error) {
    console.error('Register endpoint error:', error);
    
    return new Response(
      JSON.stringify({ 
        error: 'Error interno del servidor' 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
