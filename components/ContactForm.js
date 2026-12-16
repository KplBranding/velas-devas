'use client';

import { useRef, useState } from 'react';
import { EMPRESA } from '../lib/categorias';
import { track } from '../lib/analytics';
import { CAMPO_TRAMPA } from '../lib/campoTrampa';

const MSG_VACIO = 'Cuéntanos qué es lo que quieres antes de enviar el correo.';

const CAMPO =
  'w-full bg-transparent border border-border-default rounded-[4px] px-3 py-2.5 font-sans text-[13px] font-light text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors';
const ETIQUETA = 'block type-label mb-1.5 text-text-body';

// Dos variantes del mismo formulario (mismo envío, misma ruta /api/contacto):
//   contacto    → la de /contacto: empresa, rubro y mensaje obligatorio.
//   cotizacion  → páginas de destino: institución, comuna y medida/cantidad
//                 (obligatoria); el mensaje es opcional y el rubro viene fijo.
// `asunto` encabeza el mensaje que recibe el equipo, para saber qué se cotiza.
export default function ContactForm({
  variante = 'contacto',
  rubro = 'Banquetería',
  leadType = 'formulario_contacto',
  asunto = '',
}) {
  const cotizacion = variante === 'cotizacion';
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    email: '',
    rubro,
    telefono: '',
    comuna: '',
    medida: '',
    mensaje: '',
    [CAMPO_TRAMPA]: '',
  });
  const mensajeRef = useRef(null);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Envío confiable al backend: guarda el lead (panel /admin) y —si el correo
  // está configurado— notifica al equipo. Ya NO depende del cliente de correo
  // del visitante (el mailto anterior fallaba si no tenía app de correo).
  const handleSubmit = async (e) => {
    e.preventDefault();
    // El mensaje es obligatorio: no permitir enviar en blanco (ni solo espacios).
    // En cotización lo obligatorio es medida/cantidad (validado por el navegador).
    if (!cotizacion && !form.mensaje.trim()) {
      const el = mensajeRef.current;
      if (el) {
        el.setCustomValidity(MSG_VACIO);
        el.reportValidity();
      }
      return;
    }
    setEnviando(true);
    setError(false);
    track('enviar_formulario', { rubro: form.rubro });
    // Comuna y medida viajan dentro del mensaje: así llegan al correo y al panel
    // /admin sin cambiar la base de datos.
    const { comuna, medida, ...datos } = form;
    if (cotizacion) {
      datos.mensaje = [
        asunto,
        `Comuna o ciudad: ${comuna.trim()}`,
        `Medida y cantidad: ${medida.trim()}`,
        form.mensaje.trim() && `\n${form.mensaje.trim()}`,
      ]
        .filter(Boolean)
        .join('\n');
    }
    try {
      const r = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });
      if (!r.ok) throw new Error();
      // Conversión: solo cuando el envío se confirmó (enviar_formulario se
      // dispara al intentar; generate_lead, al lograrlo).
      // rubro va sin tildes ni mayúsculas (banqueteria, religiosas, funerarias,
      // otro) para que GA4 y Google Ads lo agrupen sin variantes.
      const rubroGa = form.rubro.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
      track('generate_lead', { lead_type: leadType, rubro: rubroGa });
      setEnviado(true);
    } catch {
      setError(true);
    }
    setEnviando(false);
  };

  if (enviado) {
    return (
      <div className="border border-border-default rounded-[4px] p-8">
        <p className="type-eyebrow">Solicitud lista</p>
        <h3 className="type-section text-[28px] mt-2 mb-3">Gracias por escribirnos</h3>
        <p className="type-body">
          Recibimos tu solicitud y te responderemos a la brevedad. Si prefieres,
          escríbenos por WhatsApp al{' '}
          <a
            href={`https://wa.me/${EMPRESA.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold"
          >
            {EMPRESA.whatsappTexto}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setEnviado(false)}
          className="btn-secondary mt-6"
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={ETIQUETA} htmlFor="nombre">
          Nombre completo
        </label>
        <input
          id="nombre"
          type="text"
          required
          maxLength={120}
          value={form.nombre}
          onChange={update('nombre')}
          className={CAMPO}
          placeholder="Tu nombre"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={ETIQUETA} htmlFor="empresa">
            {cotizacion ? 'Institución' : 'Empresa'}
          </label>
          <input
            id="empresa"
            type="text"
            maxLength={160}
            value={form.empresa}
            onChange={update('empresa')}
            className={CAMPO}
            placeholder={
              cotizacion ? 'Parroquia, colegio, comunidad o tienda' : 'Nombre de tu empresa'
            }
          />
        </div>
        {cotizacion ? (
          <div>
            <label className={ETIQUETA} htmlFor="comuna">
              Comuna o ciudad
            </label>
            <input
              id="comuna"
              type="text"
              required
              maxLength={120}
              value={form.comuna}
              onChange={update('comuna')}
              className={CAMPO}
              placeholder="Ej.: Providencia"
            />
          </div>
        ) : (
        <div>
          <label className={ETIQUETA} htmlFor="rubro">
            Rubro
          </label>
          <select
            id="rubro"
            value={form.rubro}
            onChange={update('rubro')}
            className={`${CAMPO} cursor-pointer`}
          >
            <option>Banquetería</option>
            <option>Religiosas</option>
            <option>Funerarias</option>
            <option>Otro</option>
          </select>
        </div>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={ETIQUETA} htmlFor="email">
            Correo
          </label>
          <input
            id="email"
            type="email"
            required
            maxLength={254}
            value={form.email}
            onChange={update('email')}
            className={CAMPO}
            placeholder="tucorreo@empresa.cl"
          />
        </div>
        <div>
          <label className={ETIQUETA} htmlFor="telefono">
            Teléfono
          </label>
          <input
            id="telefono"
            type="tel"
            maxLength={40}
            value={form.telefono}
            onChange={update('telefono')}
            className={CAMPO}
            placeholder="+56 9 ..."
          />
        </div>
      </div>

      {cotizacion && (
        <div>
          <label className={ETIQUETA} htmlFor="medida">
            Medida y cantidad aproximada
          </label>
          <input
            id="medida"
            type="text"
            required
            maxLength={300}
            value={form.medida}
            onChange={update('medida')}
            className={CAMPO}
            placeholder="Ej.: 1 cirio de Ø 8 × 80 cm y 50 de Ø 3,8 × 20 cm"
          />
        </div>
      )}

      <div>
        <label className={ETIQUETA} htmlFor="mensaje">
          {cotizacion ? 'Mensaje (opcional)' : 'Mensaje / cantidad estimada'}
        </label>
        <textarea
          id="mensaje"
          ref={mensajeRef}
          required={!cotizacion}
          maxLength={cotizacion ? 3400 : 4000}
          rows={4}
          value={form.mensaje}
          onChange={(e) => {
            update('mensaje')(e);
            e.currentTarget.setCustomValidity('');
          }}
          onInvalid={(e) => e.currentTarget.setCustomValidity(MSG_VACIO)}
          className={`${CAMPO} resize-none`}
          placeholder={
            cotizacion
              ? 'Color, fecha en que lo necesitas u otro detalle'
              : 'Cuéntanos qué formatos y cantidades necesitas'
          }
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="submit"
          disabled={enviando}
          className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {enviando ? 'Enviando…' : cotizacion ? 'Pedir cotización' : 'Enviar solicitud'}
        </button>
        {error && (
          <p className="text-[12.5px] text-red-500">
            No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos a{' '}
            <a href="mailto:contacto@velasdevas.cl" className="underline">
              contacto@velasdevas.cl
            </a>
            .
          </p>
        )}
      </div>

      {/* Campo trampa anti-bots: fuera de pantalla y fuera del orden de
         tabulación (va al final para no alterar el espaciado). Las personas no lo ven; el servidor rechaza si llega relleno. */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor={CAMPO_TRAMPA}>No completar este campo</label>
        <input
          id={CAMPO_TRAMPA}
          name={CAMPO_TRAMPA}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form[CAMPO_TRAMPA]}
          onChange={update(CAMPO_TRAMPA)}
        />
      </div>
    </form>
  );
}
