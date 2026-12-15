// Pedido mínimo mayorista y despacho. Única fuente de los montos y de las
// categorías a las que aplican: la usan el cotizador, el aviso del catálogo,
// las preguntas frecuentes y /llms.txt.
//
// Regla: si el pedido incluye al menos un producto de Banquetería o Funerarias,
// el neto de todo el pedido debe alcanzar el mínimo para poder enviarse.
// Religiosas queda libre (se piden cirios pascuales por unidad).
import { clp } from './utils';

export const PEDIDO_MINIMO = {
  neto: 100000,
  categorias: ['banqueteria', 'funerarias'],
};

export const MINIMO_TEXTO = clp(PEDIDO_MINIMO.neto);

// Despacho: gratis dentro del anillo Américo Vespucio (Santiago) desde este
// neto, en las tres categorías. Bajo el monto, o en el resto de la Región
// Metropolitana, tiene un costo a evaluar. A regiones se envía por Starken, por
// pagar. El sitio no decide según la comuna (el anillo corta varias): la pide en
// el pedido y Devas lo confirma.
export const DESPACHO = { gratisDesdeNeto: 150000 };

export const DESPACHO_TEXTO = clp(DESPACHO.gratisDesdeNeto);
export const DESPACHO_ZONA = 'dentro del anillo Américo Vespucio';

// La categoría sale del prefijo del id del producto (ban-, fun-, rel-), así
// funciona también con pedidos guardados en el navegador antes de esta regla.
const PREFIJOS = { ban: 'banqueteria', fun: 'funerarias', rel: 'religiosas' };

export function categoriaDeProducto(productId) {
  return PREFIJOS[String(productId || '').split('-')[0]] || null;
}

export function aplicaMinimo(slugCategoria) {
  return PEDIDO_MINIMO.categorias.includes(slugCategoria);
}

// Estado del pedido frente al mínimo.
export function estadoMinimo(items, subtotalNeto) {
  const aplica = items.some((it) => aplicaMinimo(categoriaDeProducto(it.productId)));
  const falta = aplica ? Math.max(0, PEDIDO_MINIMO.neto - subtotalNeto) : 0;
  const faltaDespacho = Math.max(0, DESPACHO.gratisDesdeNeto - subtotalNeto);
  return {
    aplica,
    falta,
    cumple: falta === 0,
    faltaDespacho,
    despachoGratis: faltaDespacho === 0,
    // La barra del cotizador llega hasta el monto del despacho gratis; la marca
    // del mínimo queda en `marcaMinimo` (fracción de la barra).
    avance: Math.min(1, subtotalNeto / DESPACHO.gratisDesdeNeto),
    marcaMinimo: PEDIDO_MINIMO.neto / DESPACHO.gratisDesdeNeto,
  };
}
