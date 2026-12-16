// Leyenda única de colores disponibles (se muestra una sola vez, sobre la grilla),
// con los tonos reales. Por defecto, blanco nieve y marfil; una categoría puede
// definir los suyos en `colores` (lib/categorias.js), como Religiosas.
const COLORES = [
  { nombre: 'Blanco nieve', hex: '#F0EEE8' },
  { nombre: 'Marfil', hex: '#EDE4CB' },
];

export default function LeyendaColores({ colores = COLORES, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
      <span className="type-label">Colores disponibles</span>
      {colores.map((c) => (
        <span key={c.nombre} className="flex items-center gap-2">
          <span
            aria-hidden
            className="w-4 h-4 rounded-full border border-border-default"
            style={{ background: c.hex }}
          />
          <span className="text-[13px] text-text-body leading-none">{c.nombre}</span>
        </span>
      ))}
    </div>
  );
}
