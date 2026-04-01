import 'dotenv/config';

function parseBoolean(value, defaultValue = false) {
  if (typeof value === 'boolean') return value;
  if (typeof value !== 'string') return defaultValue;
  return value.toLowerCase() === 'true';
}

export async function sendPasswordResetCode({ to, code, name = '' }) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = parseBoolean(process.env.SMTP_SECURE, false);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || user;

  if (!host || !port || !user || !pass || !from) {
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  let nodemailer;
  try {
    const module = await import('nodemailer');
    nodemailer = module.default || module;
  } catch (error) {
    console.error('[mail] nodemailer no esta instalado:', error);
    return { sent: false, reason: 'NODEMAILER_NOT_AVAILABLE' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass }
  });

  const safeName = name ? String(name).trim() : '';
  const greeting = safeName ? `Hola ${safeName},` : 'Hola,';

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111">
      <h2 style="margin:0 0 12px;">Recuperacion de contrasena</h2>
      <p>${greeting}</p>
      <p>Recibimos una solicitud para restablecer tu contrasena en Grupo Ortiz.</p>
      <p>Tu codigo de verificacion es:</p>
      <p style="font-size:28px;font-weight:700;letter-spacing:6px;margin:10px 0 16px;">${code}</p>
      <p>Este codigo expira en 15 minutos.</p>
      <p>Si no solicitaste este cambio, ignora este correo.</p>
    </div>
  `;

  const text = [
    'Recuperacion de contrasena - Grupo Ortiz',
    '',
    greeting,
    'Recibimos una solicitud para restablecer tu contrasena.',
    `Codigo de verificacion: ${code}`,
    'Este codigo expira en 15 minutos.',
    'Si no solicitaste este cambio, ignora este correo.'
  ].join('\n');

  try {
    await transporter.sendMail({
      from,
      to,
      subject: 'Codigo de recuperacion de contrasena',
      text,
      html
    });
  } catch (error) {
    console.error('[mail] Error enviando correo SMTP:', error);
    return {
      sent: false,
      reason: 'SMTP_SEND_FAILED',
      detail: error?.message || 'Error SMTP desconocido'
    };
  }

  return { sent: true };
}
