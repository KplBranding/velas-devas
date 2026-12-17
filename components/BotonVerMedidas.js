'use client';

// Lleva a la tabla de medidas con un diámetro ya elegido: el enlace baja a
// #medidas y el aviso lo recibe TablaPedidoCirios.
export const EVENTO_DIAMETRO = 'cirios:diametro';

export default function BotonVerMedidas({ productoId, className, children }) {
  return (
    <a
      href="#medidas"
      className={className}
      onClick={() =>
        window.dispatchEvent(new CustomEvent(EVENTO_DIAMETRO, { detail: productoId }))
      }
    >
      {children}
    </a>
  );
}
