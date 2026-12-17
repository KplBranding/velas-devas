'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useCotizacion } from '../context/CotizacionContext';

function IconoBolsa() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

const SUB_LINKS = [
  { href: '/', label: 'Inicio', exact: true },
  { href: '/banqueteria', label: 'Banquetería', group: 'catalogo' },
  { href: '/religiosas', label: 'Religiosas', group: 'catalogo' },
  { href: '/cirios-pascuales', label: 'Semana Santa' },
  { href: '/funerarias', label: 'Funerarias', group: 'catalogo' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { count, setAbierto } = useCotizacion();

  const isActive = (link) =>
    link.exact ? pathname === link.href : pathname.startsWith(link.href);

  // Cierra el menú al cambiar de ruta.
  useEffect(() => setOpen(false), [pathname]);

  // Con el menú abierto: bloquea el scroll del body y permite cerrar con Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-bg-base border-b border-border-default">
      {/* Fila única: logo grande + menú + CTA */}
      <div className="h-[112px] px-5 md:px-8 flex items-center justify-between gap-6">
        {/* Logo grande */}
        <Link
          href="/"
          className="flex items-center press shrink-0"
          aria-label="Velas Devas — inicio"
        >
          <Image
            src="/logos/devas-verde.png"
            alt="Velas Devas — expertos en velas"
            width={996}
            height={627}
            priority
            className="h-20 lg:h-24 w-auto object-contain"
          />
        </Link>

        {/* Menú en la misma línea (desktop) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {SUB_LINKS.map((link) => {
            const active = isActive(link);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-[13px] whitespace-nowrap pb-[3px] transition-colors ${
                  active
                    ? 'text-text-primary border-b-active border-gold'
                    : 'text-text-body hover:text-text-primary'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setAbierto(true)}
            className="relative whitespace-nowrap font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-[#F5F5EE] bg-graphite hover:bg-[#1F261F] px-4 py-2.5 rounded-[3px] press transition-colors inline-flex items-center gap-2"
          >
            <IconoBolsa />
            Mi pedido
            {count > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-gold text-[#F5F5EE] text-[10px] font-bold">
                {count}
              </span>
            )}
          </button>
        </nav>

        {/* Cotización + hamburguesa (mobile) */}
        <div className="lg:hidden flex items-center gap-0.5 shrink-0 -mr-2">
          <button
            type="button"
            onClick={() => setAbierto(true)}
            aria-label="Ver pedido"
            className="relative w-11 h-11 flex items-center justify-center text-text-primary press"
          >
            <IconoBolsa />
            {count > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] px-1 flex items-center justify-center rounded-full bg-gold text-[#F5F5EE] text-[9px] font-bold">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="w-11 h-11 flex flex-col items-center justify-center gap-[5px] press"
          >
          <span
            className={`block w-6 h-px bg-text-primary transition-transform duration-300 ${
              open ? 'translate-y-[6px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-px bg-text-primary transition-opacity duration-200 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-px bg-text-primary transition-transform duration-300 ${
              open ? '-translate-y-[6px] -rotate-45' : ''
            }`}
          />
          </button>
        </div>
      </div>

      {/* Menú desplegable (mobile) */}
      {open && (
        <>
          {/* Capa para cerrar tocando fuera (bajo la barra, deja la X accesible) */}
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="lg:hidden fixed inset-x-0 bottom-0 top-[112px] bg-black/20 cursor-default"
          />
          <nav
            id="menu-movil"
            className="relative lg:hidden flex flex-col px-5 border-t border-border-default bg-bg-base"
          >
            {SUB_LINKS.map((link, i) => {
              const active = isActive(link);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{ animationDelay: `${i * 35}ms` }}
                  className={`stagger font-sans text-[15px] min-h-[48px] flex items-center border-b border-border-default/60 last:border-0 ${
                    active ? 'text-gold' : 'text-text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </>
      )}
    </header>
  );
}
