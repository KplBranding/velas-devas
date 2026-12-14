// Pedido mínimo mayorista. Única fuente del monto y de las categorías a las que
// aplica: la usan el cotizador, el aviso del catálogo, las preguntas frecuentes
// y /llms.txt.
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
  return {
    aplica,
    falta,
    cumple: falta === 0,
    avance: aplica ? Math.min(1, subtotalNeto / PEDIDO_MINIMO.neto) : 1,
  };
}
