import { probarBase } from '../../../lib/supabase';
import { ipDe, limitePorIp, respuestaLimite } from '../../../lib/antiabuso';

// Estado de la base de datos. Vercel la llama una vez al día (vercel.json →
// crons) para que el proyecto gratuito de Supabase no se pause por inactividad.
// No reactiva un proyecto que ya está pausado: eso se hace en supabase.com.
//
// Es pública a propósito: solo responde si la base contesta, sin datos ni
// detalles del error (la causa se ve en /admin).
export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!limitePorIp('estado:' + ipDe(request), 10, 60 * 1000)) return respuestaLimite();
  const { ok } = await probarBase();
  return Response.json(
    { ok },
    { status: ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } }
  );
}
