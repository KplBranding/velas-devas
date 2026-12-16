import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '../../../lib/og';
import { SEMANA_SANTA } from '../../../lib/cirios';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Cirios pascuales decorados — Velas Devas';

export default function Image() {
  return ogImage({
    eyebrow: `Semana Santa ${SEMANA_SANTA.anio}`,
    titulo: 'Cirios pascuales decorados',
    subtitulo: 'Decorados a mano en Santiago, por unidad o por mayor.',
  });
}
