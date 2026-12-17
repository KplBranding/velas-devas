import Link from 'next/link';
import { SEMANA_SANTA } from '../lib/cirios';

// Franja de temporada sobre la portada del inicio. La fecha sale de
// lib/cirios.js. Al terminar la campaña, quitarla de app/page.js.
export default function FranjaSemanaSanta() {
  return (
    <aside
      aria-label={`Semana Santa ${SEMANA_SANTA.anio}`}
      className="shrink-0 bg-crema-verde text-text-primary"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-4 md:py-3 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-8 text-center">
        <p className="font-sans text-[14px] md:text-[15px] leading-snug">
          <span className="font-display text-[21px] md:text-[20px] block lg:inline whitespace-nowrap">
            Semana Santa {SEMANA_SANTA.anio}
          </span>
          <span aria-hidden className="hidden lg:inline"> · </span>
          <span className="block md:inline mt-1 md:mt-0">Cirios pascuales decorados</span>
          <span aria-hidden className="hidden md:inline"> · </span>
          <span className="block md:inline font-bold">
            Pedidos hasta el {SEMANA_SANTA.limite}
          </span>
        </p>
        <Link
          href="/cirios-pascuales"
          className="btn-primary w-full max-w-[340px] md:w-auto !py-[14px] md:!py-[10px] whitespace-nowrap"
        >
          Ver cirios pascuales
        </Link>
      </div>
    </aside>
  );
}
