// src/pages/api/recruitment.js
<<<<<<< HEAD
import { notifyNewVacante } from '../../lib/notify';
import {
  saveRecruitmentLead,
  readRecruitmentLeads,
  updateRecruitmentStatus,
  deleteRecruitmentLead,
  resetRecruitmentLeads,
} from '../../lib/analytics-db.js';

export const prerender = false;

=======

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

export const prerender = false;

const DB_PATH = process.env.RECRUITMENT_DB_PATH
  || (process.env.VERCEL ? '/tmp/recruitment.json' : join(process.cwd(), 'data', 'recruitment.json'));

// ─── Helpers ──────────────────────────────────────────────────────────────────

function readCandidates() {
  try {
    if (!existsSync(DB_PATH)) return [];
    return JSON.parse(readFileSync(DB_PATH, 'utf-8'));
  } catch {
    return [];
  }
}

function writeCandidates(candidates) {
  try {
    // ✅ FIX: mkdirSync importado arriba, llamado síncronamente
    const dir = dirname(DB_PATH);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(DB_PATH, JSON.stringify(candidates, null, 2), 'utf-8');
    return true;
  } catch (e) {
    console.error('❌ recruitment write error:', e.message);
    return false;
  }
}

// ─── API ──────────────────────────────────────────────────────────────────────

>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

<<<<<<< HEAD
// ════════════════════════════════════════════════════════════════
//  POST — maneja subida de CV (multipart) y acciones JSON
// ════════════════════════════════════════════════════════════════
export async function POST({ request }) {
  try {
    const contentType = request.headers.get('content-type') || '';

    // ── Subida de CV (multipart/form-data) ────────────────────────────────
    if (contentType.includes('multipart/form-data')) {
      const formData  = await request.formData();
      const file      = formData.get('cv');
      const sessionId = formData.get('sessionId') || '';

      if (!file || typeof file === 'string') {
        return json({ ok: false, error: 'No se recibió archivo' }, 400);
      }

      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'image/jpeg',
        'image/png',
      ];
      if (!allowedTypes.includes(file.type)) {
        return json({ ok: false, error: 'Tipo de archivo no permitido. Usa PDF, DOC, DOCX, JPG o PNG.' }, 400);
      }

      const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
      if (file.size > MAX_SIZE) {
        return json({ ok: false, error: 'El archivo excede el límite de 5 MB.' }, 400);
      }

      const arrayBuffer = await file.arrayBuffer();
      const base64      = Buffer.from(arrayBuffer).toString('base64');
      const fileName    = file.name || 'cv_candidato';

      console.log(`📄 CV recibido: ${fileName} (${(file.size / 1024).toFixed(1)} KB) session=${sessionId}`);

      return json({
        ok: true,
        cv: {
          nombre: fileName,
          tipo:   file.type,
          base64,
          tamaño: file.size,
        },
      });
    }

    // ── Acciones JSON ─────────────────────────────────────────────────────
    const body       = await request.json();
    const { action } = body;

    // ── save: guardar candidato completo ──────────────────────────────────
=======
export async function POST({ request }) {
  try {
    const body = await request.json();
    const { action } = body;

    // ── Guardar candidato ────────────────────────────────────────────────────
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    if (action === 'save') {
      const {
        nombre    = '',
        email     = '',
        telefono  = '',
        puesto    = '',
<<<<<<< HEAD
        edad      = '',
        estado    = '',
        colonia   = '',
        cvNombre  = '',
        cvBase64  = '',   // ✅ NUEVO
        cvTipo    = '',   // ✅ NUEVO
=======
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        mensaje   = '',
        sessionId = '',
      } = body;

      if (!nombre && !email && !telefono) {
<<<<<<< HEAD
        return json({ ok: false, error: 'Datos insuficientes para guardar candidato.' }, 400);
      }

      const saved = await saveRecruitmentLead({
        nombre, email, telefono, puesto,
        edad,
        estado_rep: estado,
        colonia,
        cvNombre,
        cvBase64,   // ✅ NUEVO
        cvTipo,     // ✅ NUEVO
        mensaje,
        sessionId,
      });

      const candidatoId = saved?.id || null;
      console.log(`✅ Candidato #${candidatoId} guardado: ${nombre} → ${puesto} | CV: ${cvNombre || 'sin CV'}`);

      try {
        await notifyNewVacante({
          nombre, puesto, edad, estado, colonia,
          whatsapp: telefono, email, cvNombre, mensaje,
        });
        console.log('✅ Notificación RH enviada');
      } catch (err) {
        console.error('⚠️ Notificación RH falló:', err.message);
      }

      return json({ ok: true, id: candidatoId });
    }

    // ── list: listar candidatos ───────────────────────────────────────────
    if (action === 'list') {
      const candidates = await readRecruitmentLeads();
      const formatted  = candidates.map(c => ({
        ...c,
        statusLabel: STATUS_LABELS[c.status] || c.status || 'Nuevo',
        tsFormatted: formatFecha(c.created_at || c.ts),
      }));
      return json({ ok: true, candidates: formatted });
    }

    // ── updateStatus ──────────────────────────────────────────────────────
    if (action === 'updateStatus') {
      const { id, status: nuevoEstado } = body;
      if (!VALID_STATUSES.includes(nuevoEstado)) {
        return json({ ok: false, error: `Estado inválido. Usa: ${VALID_STATUSES.join(', ')}` }, 400);
      }
      const ok = await updateRecruitmentStatus(id, nuevoEstado);
      if (!ok) return json({ ok: false, error: 'Candidato no encontrado.' }, 404);
      return json({ ok: true });
    }

    // ── delete ────────────────────────────────────────────────────────────
    if (action === 'delete') {
      if (!body.id) return json({ ok: false, error: 'ID requerido.' }, 400);
      await deleteRecruitmentLead(body.id);
      return json({ ok: true });
    }

    // ── reset ─────────────────────────────────────────────────────────────
    if (action === 'reset') {
      await resetRecruitmentLeads();
      return json({ ok: true });
    }

    return json({ ok: false, error: 'Acción desconocida.' }, 400);

  } catch (err) {
    console.error('❌ recruitment endpoint error:', err.message);
=======
        return json({ ok: false, error: 'Datos insuficientes' }, 400);
      }

      const candidates = readCandidates();
      const candidate = {
        id:          `cand_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        nombre,
        email,
        telefono,
        puesto,
        mensaje,
        sessionId,
        estado:      'nuevo',
        ts:          new Date().toISOString(),
        tsFormatted: new Date().toLocaleString('es-MX', {
          day: '2-digit', month: 'long', year: 'numeric',
          hour: '2-digit', minute: '2-digit',
        }),
      };

      candidates.push(candidate);
      const ok = writeCandidates(candidates);

      if (!ok) return json({ ok: false, error: 'No se pudo escribir el archivo' }, 500);
      console.log(`✅ Candidato guardado: ${nombre} → ${puesto}`);
      return json({ ok: true, id: candidate.id });
    }

    // ── Listar candidatos ────────────────────────────────────────────────────
    if (action === 'list') {
      return json({ ok: true, candidates: readCandidates() });
    }

    // ── Actualizar estado ────────────────────────────────────────────────────
    if (action === 'updateStatus') {
      const { id, estado } = body;
      const valid = ['nuevo', 'revisado', 'contactado', 'descartado'];
      if (!valid.includes(estado)) return json({ ok: false, error: 'Estado inválido' }, 400);

      const candidates = readCandidates();
      const idx = candidates.findIndex(c => c.id === id);
      if (idx === -1) return json({ ok: false, error: 'Candidato no encontrado' }, 404);

      candidates[idx].estado    = estado;
      candidates[idx].tsUpdated = new Date().toISOString();
      writeCandidates(candidates);
      return json({ ok: true });
    }

    // ── Eliminar candidato ───────────────────────────────────────────────────
    if (action === 'delete') {
      const candidates = readCandidates().filter(c => c.id !== body.id);
      writeCandidates(candidates);
      return json({ ok: true });
    }

    // ── Reset total ──────────────────────────────────────────────────────────
    if (action === 'reset') {
      writeCandidates([]);
      return json({ ok: true });
    }

    return json({ ok: false, error: 'Acción desconocida' }, 400);

  } catch (err) {
    console.error('❌ recruitment endpoint:', err.message);
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
    return json({ ok: false, error: err.message }, 500);
  }
}

<<<<<<< HEAD
// ════════════════════════════════════════════════════════════════
//  GET
// ════════════════════════════════════════════════════════════════
export async function GET() {
  try {
    const candidates = await readRecruitmentLeads();
    const formatted  = candidates.map(c => ({
      ...c,
      statusLabel: STATUS_LABELS[c.status] || c.status || 'Nuevo',
      tsFormatted: formatFecha(c.created_at || c.ts),
    }));
    return json({ ok: true, candidates: formatted });
  } catch (err) {
    console.error('❌ recruitment GET error:', err.message);
    return json({ ok: false, error: err.message }, 500);
  }
}

// ════════════════════════════════════════════════════════════════
//  HELPERS
// ════════════════════════════════════════════════════════════════
const VALID_STATUSES = ['nuevo', 'visto', 'contactado', 'descartado', 'contratado'];

const STATUS_LABELS = {
  nuevo:      '🆕 Nuevo',
  visto:      '👀 Visto',
  contactado: '📞 Contactado',
  descartado: '❌ Descartado',
  contratado: '✅ Contratado',
};

function formatFecha(ts) {
  if (!ts) return '—';
  try {
    return new Date(ts).toLocaleString('es-MX', {
      day: '2-digit', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  } catch { return ts; }
=======
export async function GET() {
  try {
    return json({ ok: true, candidates: readCandidates() });
  } catch (err) {
    return json({ ok: false, error: err.message }, 500);
  }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
}