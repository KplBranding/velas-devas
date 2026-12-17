'use client';

import { useEffect, useState } from 'react';
import { useCotizacion } from '../context/CotizacionContext';
import { clp } from '../lib/utils';
import { EVENTO_DIAMETRO } from './BotonVerMedidas';

// Tabla de medidas y precios con "Agregar al pedido" en cada fila. Se ve un
// diámetro a la vez (en celular la lista completa sería muy larga), pero todas
// las filas están en el HTML para que los buscadores las lean.
// Usa el mismo pedido y el mismo id de línea que ConfiguradorVelones.
export default function TablaPedidoCirios({ productos, colores }) {
  const { agregar } = useCotizacion();
  const [diametro, setDiametro] = useState(productos[0].id);
  const [color, setColor] = useState(colores[0].nombre);

  // "Ver medidas y precios" (cirio de altar) llega con el diámetro ya elegido.
  useEffect(() => {
    const elegir = (e) =>
      productos.some((p) => p.id === e.detail) && setDiametro(e.detail);
    window.addEventListener(EVENTO_DIAMETRO, elegir);
    return () => window.removeEventListener(EVENTO_DIAMETRO, elegir);
  }, [productos]);

  const etiqueta = (p) => String(p.diametro_cm).replace('.', ',');

  const agregarFila = (p, a) =>
    agregar({
      id: `${p.id}__${a.alto}__${color}`,
      productId: p.id,
      nombre: p.nombre,
      medida: a.alto,
      medidaLabel: 'Alto (cm)',
      sku: a.sku || null,
      neto: a.neto,
      color,
      cantidad: 1,
    });

  const chip = (activo) =>
    `inline-flex items-center gap-2 min-h-[44px] font-sans text-[13px] leading-none rounded-full px-4 border press transition-colors duration-[var(--dur-base)] tabular-nums ${
      activo
        ? 'border-text-primary bg-text-primary text-bg-base'
        : 'border-border-default text-text-body hover:border-text-muted'
    }`;

  return (
    <div className="cursor-native">
      <div role="group" aria-labelledby="cirios-color">
        <p id="cirios-color" className="type-eyebrow mb-3">Color del cirio</p>
        <div className="flex flex-wrap gap-2">
          {colores.map((c) => (
            <button
              key={c.nombre}
              type="button"
              aria-pressed={c.nombre === color}
              onClick={() => setColor(c.nombre)}
              className={chip(c.nombre === color)}
            >
              <span
                aria-hidden
                className="w-4 h-4 rounded-full border border-border-default"
                style={{ background: c.hex }}
              />
              {c.nombre}
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-labelledby="cirios-diametro" className="mt-6">
        <p id="cirios-diametro" className="type-eyebrow mb-3">Diámetro, en cm</p>
        <div className="flex flex-wrap gap-2">
          {productos.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === diametro}
              onClick={() => setDiametro(p.id)}
              className={chip(p.id === diametro)}
            >
              Ø {etiqueta(p)}
            </button>
          ))}
        </div>
      </div>

      <table className="mt-7 w-full border-collapse tabular-nums">
        <caption className="sr-only">
          Cirios decorados: medida, precio neto por unidad y SKU
        </caption>
        <thead>
          <tr className="border-b border-text-primary text-left">
            <th scope="col" className="type-eyebrow pb-3">Medida</th>
            <th scope="col" className="type-eyebrow pb-3 text-right">Precio + IVA</th>
            <th scope="col" className="pb-3"><span className="sr-only">Agregar</span></th>
          </tr>
        </thead>
        {productos.map((p) => (
          <tbody key={p.id} hidden={p.id !== diametro}>
            {p.alturas.map((a) => (
              <tr key={a.alto} className="border-b border-border-default">
                <th scope="row" className="py-3 pr-2 text-left font-normal">
                  <span className="block font-sans text-[15px] text-text-primary whitespace-nowrap">
                    Ø {etiqueta(p)} × {a.alto} cm
                  </span>
                  <span className="type-label">SKU {a.sku}</span>
                </th>
                <td className="py-3 text-right font-display text-[18px] text-text-primary">
                  {clp(a.neto)}
                </td>
                <td className="py-3 pl-3 sm:pl-6 text-right w-px">
                  <button
                    type="button"
                    onClick={() => agregarFila(p, a)}
                    aria-label={`Agregar al pedido: Ø ${etiqueta(p)} × ${a.alto} cm`}
                    className="min-h-[44px] whitespace-nowrap font-sans text-[12px] font-bold text-bg-base bg-graphite hover:bg-[#1F261F] rounded-[4px] px-3 sm:px-5 press transition-colors"
                  >
                    Agregar al pedido
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
