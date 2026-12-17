import HomeCategorias from '../components/HomeCategorias';
import FranjaSemanaSanta from '../components/FranjaSemanaSanta';
import { buildMeta } from '../lib/seo';

// Metadata propia del Home (no hereda el default del layout). OG image = la
// tarjeta de marca de app/opengraph-image.js.
export const metadata = buildMeta({
  title: 'Fábrica de velas por mayor en Chile',
  description:
    'Fabricantes mayoristas de velas desde 1992. Velas, velones y cirios en blanco y marfil para banquetería, iglesias y funerarias. Despacho a todo Chile.',
  path: '/',
});

export default function Home() {
  // En escritorio, franja + portada suman exactamente el alto de la pantalla.
  return (
    <div className="md:h-[100svh] md:flex md:flex-col">
      <FranjaSemanaSanta />
      <HomeCategorias />
    </div>
  );
}
