// Contenido de /cirios-pascuales (página de destino de la campaña de Semana
// Santa). Al preparar el año siguiente: actualizar SEMANA_SANTA, el título y la
// descripción SEO de la página, y las fotos que muestran el año en el cirio.
import { FAQS } from './contenido';
import { DESPACHO_TEXTO } from './pedidoMinimo';
import { EMPRESA } from './categorias';

export const SEMANA_SANTA = {
  anio: '2027',
  fechas: 'del 21 al 28 de marzo',
  limite: '12 de marzo',
};

const waLink = (mensaje) =>
  `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const WA_CIRIOS = waLink(
  `Hola, quiero cotizar cirios pascuales decorados para Semana Santa ${SEMANA_SANTA.anio}`
);
export const WA_ALTAR = waLink(
  `Hola, quiero cotizar un cirio pascual grande decorado para el altar, Semana Santa ${SEMANA_SANTA.anio}`
);

// Tonos del cirio. Los dos primeros usan los mismos valores que LeyendaColores.
export const COLORES_CIRIO = [
  { nombre: 'Blanco nieve', hex: '#F0EEE8', nota: 'El más claro de los tres.' },
  { nombre: 'Marfil', hex: '#EDE4CB', nota: 'Un blanco más cálido, levemente crema.' },
  { nombre: 'Amarillo pascual', hex: '#F0D83A', nota: 'Un tono más dorado, propio de la Pascua.' },
];

const DIR = '/images/catalogo/religiosos-decorados';
export const FOTO_PRINCIPAL = `${DIR}/01.jpg`;
export const FOTO_DETALLE = `${DIR}/01-detalle.jpg`;
export const FOTOS_MOTIVOS = [
  { src: `${DIR}/02.jpg`, alt: 'Cirios blancos decorados con cruz dorada, paloma y cáliz' },
  { src: `${DIR}/03.jpg`, alt: 'Cirios decorados con cáliz, cruz dorada y paloma' },
  { src: `${DIR}/04.jpg`, alt: 'Cirios pequeños decorados con cáliz, paloma y cruz' },
  { src: `${DIR}/06.jpg`, alt: 'Cirios delgados decorados con paloma y cáliz' },
];

export const SIMBOLOS = [
  { t: 'La Cruz', d: 'En el centro del cirio, en rojo y dorado.' },
  { t: 'Alfa y Omega', d: 'La primera y la última letra del alfabeto griego: Cristo, principio y fin.' },
  { t: `El año ${SEMANA_SANTA.anio}`, d: 'Un número en cada ángulo de la cruz. Por eso el cirio se renueva cada Pascua.' },
];

export const PUBLICOS = [
  { t: 'Parroquias e iglesias', d: 'El cirio del altar y los cirios para la comunidad, en un mismo pedido.' },
  { t: 'Colegios católicos', d: 'Para la capilla, las salas y las celebraciones de Semana Santa.' },
  { t: 'Congregaciones y comunidades', d: 'Desde un solo cirio para el oratorio hasta uno para cada casa.' },
  { t: 'Santerías y tiendas religiosas', d: 'Compra directo al fabricante, con el precio neto a la vista.' },
];

export const RAZONES = [
  { t: 'Fabricantes directos en Santiago', d: 'Hablas con quienes hacen el cirio, sin intermediarios.' },
  { t: 'Decorados a mano', d: 'Cada cruz, letra y número se aplica pieza por pieza.' },
  { t: 'Por unidad o por mayor', d: 'Puedes pedir un solo cirio o abastecer a toda tu comunidad.' },
  { t: `Despacho gratis desde ${DESPACHO_TEXTO} neto`, d: 'Dentro del anillo Américo Vespucio.' },
  { t: 'Envío a regiones por Starken', d: 'Con el envío por pagar.' },
];

// Despacho y colores son las mismas respuestas de /religiosas.
const faq = (id) => FAQS.find((f) => f.id === id);
export const FAQS_CIRIOS = [
  {
    q: '¿Hay un pedido mínimo?',
    a: 'No. En la línea religiosa vendemos por unidad: puedes pedir un solo cirio pascual o la cantidad que necesite tu comunidad.',
  },
  {
    q: '¿Cuánto demora la entrega?',
    a: `Los productos en stock salen en pocos días. En los pedidos a medida coordinamos el plazo al cotizar. Para Semana Santa ${SEMANA_SANTA.anio} recibimos pedidos hasta el ${SEMANA_SANTA.limite}.`,
  },
  faq('despacho'),
  faq('colores'),
];
