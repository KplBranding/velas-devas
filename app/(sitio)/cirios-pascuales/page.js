import Image from 'next/image';
import AnimatedText from '../../../components/AnimatedText';
import BotonVerMedidas from '../../../components/BotonVerMedidas';
import BotonWhatsApp from '../../../components/BotonWhatsApp';
import ContactForm from '../../../components/ContactForm';
import DescargarCatalogo from '../../../components/DescargarCatalogo';
import FAQ from '../../../components/FAQ';
import JsonLd from '../../../components/JsonLd';
import TablaPedidoCirios from '../../../components/TablaPedidoCirios';
import { CATEGORIAS, EMPRESA } from '../../../lib/categorias';
import {
  SEMANA_SANTA,
  WA_CIRIOS,
  WA_ALTAR,
  COLORES_CIRIO,
  FOTO_PRINCIPAL,
  FOTO_DETALLE,
  FOTOS_MOTIVOS,
  SIMBOLOS,
  PUBLICOS,
  RAZONES,
  FAQS_CIRIOS,
} from '../../../lib/cirios';
import { buildMeta, breadcrumbLd, faqLd, catalogoLd } from '../../../lib/seo';
import { clp } from '../../../lib/utils';
import productos from '../../../data/productos.json';

const NOMBRE = 'Cirios pascuales decorados';
const PATH = '/cirios-pascuales';

export const metadata = buildMeta({
  title: `${NOMBRE} | Semana Santa ${SEMANA_SANTA.anio}`,
  description:
    'Cirios pascuales decorados a mano en Santiago. Marfil o amarillo pascual. Por unidad o por mayor para parroquias y colegios. Cotiza por WhatsApp.',
  path: PATH,
});

// Mismos productos, precios y SKU que "Velones y cirios decorados" de /religiosas.
const CIRIOS = productos
  .filter((p) => p.segmento === 'decorados' && p.diametro_cm != null)
  .sort((a, b) => a.diametro_cm - b.diametro_cm);
// Formato grande para el altar (Ø 10): su precio sale de la misma tabla.
const ALTAR = CIRIOS.find((p) => p.diametro_cm === 10);
const DESDE_ALTAR = Math.min(...ALTAR.alturas.map((a) => a.neto));
const DESDE = Math.min(...CIRIOS.flatMap((p) => p.alturas.map((a) => a.neto)));

// Fondo exacto de las fotos de catálogo: la portada lo continúa y la foto se
// funde con la página en vez de verse como un recuadro.
const FONDO_FOTO = '#F1EDEE';

const TITULO_SECCION = 'type-section text-[clamp(28px,4vw,44px)]';

export default function CiriosPascualesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd(NOMBRE, PATH)} />
      <JsonLd data={faqLd(FAQS_CIRIOS)} />
      <JsonLd
        data={catalogoLd({ slug: PATH.slice(1), nombre: NOMBRE, h1: NOMBRE }, CIRIOS)}
      />

      {/* ── Portada ── */}
      <section className="relative overflow-hidden" style={{ background: FONDO_FOTO }}>
        <div className="max-w-6xl mx-auto md:px-8 md:grid md:grid-cols-2 md:min-h-[680px] md:content-center">
          <div className="relative z-10 px-5 md:px-0 pt-10 md:pt-14 md:pr-8">
            <AnimatedText
              as="h1"
              animation="maskReveal"
              className="type-hero text-[clamp(36px,4.6vw,58px)] !leading-[1.16]"
            >
              Cirios pascuales decorados para Semana Santa {SEMANA_SANTA.anio}
            </AnimatedText>
            <p className="type-body text-[16px] mt-5 max-w-md">
              Fabricantes en Santiago. Decorados a mano, en marfil o amarillo
              pascual. Venta por unidad y por mayor para parroquias, colegios y
              comunidades.
            </p>
            <p className="font-display italic text-[18px] text-text-primary mt-4">
              Con la Cruz, Alfa y Omega y el año {SEMANA_SANTA.anio}.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 text-center">
              <BotonWhatsApp href={WA_CIRIOS} className="btn-primary !py-[15px]">
                Cotizar por WhatsApp
              </BotonWhatsApp>
              <a href="#cotizar" className="btn-secondary !py-[15px]">
                Pedir cotización
              </a>
            </div>
          </div>

          <figure className="relative mt-6 md:mt-0 md:absolute md:inset-y-0 md:right-0 md:w-1/2">
            <div className="relative aspect-[1495/1431] md:aspect-auto md:h-full">
              <Image
                src={FOTO_PRINCIPAL}
                alt="Dos cirios pascuales amarillos decorados con cruz roja y dorada, Alfa y Omega, año y cordero"
                fill
                priority
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-contain object-right"
              />
            </div>
            <figcaption className="px-5 md:px-0 md:absolute md:bottom-4 md:right-8 type-label">
              Foto de la edición 2026. Los de esta temporada llevan el año{' '}
              {SEMANA_SANTA.anio}.
            </figcaption>
          </figure>

          <div className="relative z-10 px-5 md:px-0 pt-8 pb-10 md:pb-14 md:pr-8 md:col-start-1">
            <ul className="grid grid-cols-4 gap-2 md:gap-3 max-w-md">
              {FOTOS_MOTIVOS.map((f) => (
                <li key={f.src} className="relative aspect-square overflow-hidden rounded-[4px] border border-border-default">
                  <Image
                    src={f.src}
                    alt={f.alt}
                    fill
                    sizes="(max-width: 767px) 25vw, 110px"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
            <p className="type-label text-[12px] mt-3">
              También los decoramos con cruz, paloma o cáliz.
            </p>
          </div>
        </div>
      </section>

      {/* ── Aviso de fecha ── */}
      <section aria-label="Fechas de Semana Santa" className="bg-graphite text-blanco-calido">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-7 md:py-8 flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 md:gap-10">
          <p className="font-sans text-[15px] text-[#EDEFE6] md:whitespace-nowrap">
            Semana Santa {SEMANA_SANTA.anio}: {SEMANA_SANTA.fechas}.
          </p>
          <p className="font-display text-[21px] lg:text-[23px] leading-snug">
            Encarga con tiempo: pedidos para Semana Santa hasta el{' '}
            <strong className="font-normal italic text-crema-verde whitespace-nowrap">
              {SEMANA_SANTA.limite}
            </strong>
            .
          </p>
        </div>
      </section>

      {/* ── Medidas y precios ── */}
      <section id="medidas" className="bg-bg-base scroll-mt-[112px]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 grid md:grid-cols-[1fr_1.35fr] gap-10 md:gap-20 items-start">
          <div className="md:sticky md:top-[160px]">
            <h2 className={TITULO_SECCION}>
              Desde {clp(DESDE)} + IVA por unidad
            </h2>
            <p className="type-body text-[15px] mt-5 max-w-sm">
              Elige el color y el diámetro, y agrega las medidas que necesitas.
              La cantidad la ajustas en tu pedido.
            </p>
            <p className="type-body text-[15px] mt-5 pt-5 border-t border-border-default max-w-sm">
              ¿Necesitas otra medida? Hacemos cirios a pedido:{' '}
              <a href="#cotizar" className="text-text-primary font-bold underline underline-offset-4 hover:text-accent-mid transition-colors">
                cotiza alto, diámetro y cantidad
              </a>
              .
            </p>
            <DescargarCatalogo
              className="mt-6"
              pdf={CATEGORIAS.religiosas.pdf}
              categoria="religiosas"
            />
          </div>
          <TablaPedidoCirios productos={CIRIOS} colores={COLORES_CIRIO} />
        </div>
      </section>

      {/* ── Decoración tradicional ── */}
      <section className="relative bg-graphite text-blanco-calido grain">
        <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 grid md:grid-cols-[1fr_0.8fr_1.3fr] gap-12 md:gap-14 items-center">
          <Emblema anio={SEMANA_SANTA.anio} />
          <div className="relative aspect-[610/785] w-full max-w-[300px] mx-auto overflow-hidden rounded-[4px] order-last md:order-none">
            <Image
              src={FOTO_DETALLE}
              alt="Detalle de la decoración: cruz con el año, Alfa, Omega y cordero sobre cirios amarillos"
              fill
              sizes="300px"
              className="object-cover"
            />
            <p className="absolute inset-x-0 bottom-0 px-3 py-2 bg-graphite/85 font-sans text-[11px] text-[#EDEFE6]">
              Edición 2026
            </p>
          </div>
          <div>
            <h2 className={`${TITULO_SECCION} !text-blanco-calido`}>
              Decoración tradicional
            </h2>
            <dl className="mt-7">
              {SIMBOLOS.map((s) => (
                <div key={s.t} className="py-4 border-t border-border-dark">
                  <dt className="font-display text-[20px] text-crema-verde">{s.t}</dt>
                  <dd className="font-sans text-[15px] leading-[1.7] text-[#EDEFE6] mt-1">
                    {s.d}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── Colores ── */}
      <section className="bg-bg-base pt-16 md:pt-24">
        <div className="max-w-6xl mx-auto px-5 md:px-8 pb-10 md:pb-12 md:flex md:items-end md:justify-between md:gap-16">
          <h2 className={`${TITULO_SECCION} max-w-md`}>Dos tonos de cirio</h2>
          <p className="type-body text-[15px] mt-4 md:mt-0 max-w-md">
            El rojo, el dorado y los demás colores van en la decoración, no en
            la cera.{' '}
            <strong className="text-text-primary">Mismo precio en ambos colores.</strong>
          </p>
        </div>
        <ul className="grid md:grid-cols-2">
          {COLORES_CIRIO.map((c) => (
            <li
              key={c.nombre}
              className="flex flex-col justify-end min-h-[128px] md:min-h-[260px] px-5 md:px-8 py-6 text-text-primary"
              style={{ background: c.hex }}
            >
              <p className="font-display text-[26px] md:text-[30px] leading-tight">{c.nombre}</p>
              <p className="font-sans text-[14px] mt-1">{c.nota}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Cirio para el altar ── */}
      <section id="altar" className="scroll-mt-[112px] relative bg-graphite text-blanco-calido md:min-h-[640px] md:flex md:items-center overflow-hidden">
        <div className="relative aspect-[4/5] md:aspect-auto md:absolute md:inset-0">
          <Image
            src="/images/fotos_web/religiosa_pausa.jpg"
            alt="Cirio pascual grande decorado, encendido sobre su candelabro junto al altar de una iglesia"
            fill
            sizes="(max-width: 767px) 180vw, 100vw"
            className="object-cover object-[17%_50%] md:object-[0%_40%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(40,48,40,0) 32%, rgba(40,48,40,0.82) 58%, rgba(40,48,40,0.94) 100%)',
            }}
          />
        </div>
        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-20">
          <div className="md:ml-auto md:w-[46%]">
            <h2 className={`${TITULO_SECCION} !text-blanco-calido`}>
              Cirio pascual para el altar
            </h2>
            <p className="font-display italic text-[clamp(20px,2.4vw,26px)] leading-snug text-crema-verde mt-5">
              Ø 8 a 10 cm, de 60 a 100 cm de alto
            </p>
            <p className="font-sans text-[17px] text-blanco-calido mt-3">
              <strong>Desde {clp(DESDE_ALTAR)} + IVA</strong> en Ø {ALTAR.diametro_cm} cm
            </p>
            <p className="font-sans text-[15px] leading-[1.8] text-[#EDEFE6] mt-4">
              El cirio grande que se enciende en la Vigilia Pascual, con la
              misma decoración: Cruz, Alfa y Omega y el año {SEMANA_SANTA.anio}.
              Si ya tienes candelabro, dinos su diámetro y lo consideramos en la
              cotización.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 text-center">
              <BotonWhatsApp href={WA_ALTAR} className="btn-light">
                Cotizar cirio de altar
              </BotonWhatsApp>
              <BotonVerMedidas
                productoId={ALTAR.id}
                className="btn-light !bg-transparent !text-blanco-calido border border-blanco-calido/60 hover:border-blanco-calido !py-[12px]"
              >
                Ver medidas y precios
              </BotonVerMedidas>
            </div>
            <p className="font-sans text-[11px] text-[#EDEFE6]/80 mt-6">
              Foto de la edición 2026.
            </p>
          </div>
        </div>
      </section>

      {/* ── Para quién ── */}
      <section className="bg-bg-hero">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24">
          <h2 className={`${TITULO_SECCION} max-w-xl`}>
            Para quienes preparan la Semana Santa
          </h2>
          <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {PUBLICOS.map((p) => (
              <li
                key={p.t}
                data-reveal-up
                className="bg-bg-base rounded-[6px] p-6 lg:min-h-[230px] flex flex-col lg:justify-between gap-3"
              >
                <h3 className="font-display text-[22px] leading-tight text-text-primary">{p.t}</h3>
                <p className="type-body text-[14px]">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Por qué Velas Devas ── */}
      <section className="bg-bg-base">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 grid md:grid-cols-[1fr_1.6fr] gap-8 md:gap-20">
          <h2 className={TITULO_SECCION}>Por qué Velas Devas</h2>
          <ul className="border-b border-border-default">
            {RAZONES.map((r) => (
              <li
                key={r.t}
                data-reveal-up
                className="py-5 border-t border-border-default sm:grid sm:grid-cols-[1.2fr_1fr] sm:gap-8 sm:items-baseline"
              >
                <p className="font-display text-[20px] md:text-[22px] leading-snug text-text-primary">{r.t}</p>
                <p className="type-body text-[14px] mt-1 sm:mt-0">{r.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Cotización ── */}
      <section id="cotizar" className="bg-bg-hero scroll-mt-[112px]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 grid md:grid-cols-[1fr_1.35fr] md:grid-rows-[auto_1fr] gap-x-20 gap-y-8 items-start">
          <div>
            <h2 className={TITULO_SECCION}>Pide tu cotización</h2>
            <p className="type-body text-[15px] mt-5 max-w-sm">
              Cuéntanos qué medida y cuántos cirios necesitas. Para Semana
              Santa recibimos pedidos hasta el {SEMANA_SANTA.limite}.
            </p>
          </div>
          <div className="md:row-span-2 cursor-native bg-bg-base rounded-[6px] p-5 sm:p-8">
            <ContactForm
              variante="cotizacion"
              rubro="Religiosas"
              leadType="cotizacion"
              asunto={`Cotización de cirios pascuales, Semana Santa ${SEMANA_SANTA.anio} (página ${PATH})`}
            />
          </div>
          <div className="font-sans text-[15px] text-text-body">
            <p>Si prefieres, escríbenos o llámanos:</p>
            <ul className="mt-3">
              {[
                { href: WA_CIRIOS, t: `WhatsApp ${EMPRESA.whatsappTexto}`, externo: true },
                { href: `tel:${EMPRESA.telefonoLink}`, t: `Teléfono ${EMPRESA.telefono}` },
                { href: `mailto:${EMPRESA.email}`, t: EMPRESA.email },
              ].map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    {...(c.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-block py-2 text-text-primary underline underline-offset-4 decoration-border-default hover:decoration-current transition-colors"
                  >
                    {c.t}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FAQ faqs={FAQS_CIRIOS} />
    </>
  );
}

// La decoración del cirio llevada a tipografía: Alfa arriba, Omega abajo y una
// cifra del año en cada ángulo de la cruz, en el mismo orden que en la pieza.
function Emblema({ anio }) {
  const cifra = 'font-display text-[44px] leading-none text-blanco-calido';
  const [a, b, c, d] = anio;
  return (
    <div
      role="img"
      aria-label={`Alfa, cruz con el año ${anio} y Omega`}
      className="flex flex-col items-center gap-5"
    >
      <span className="font-display text-[68px] leading-none text-crema-verde">Α</span>
      <span className="relative grid grid-cols-2 w-[168px] h-[210px]">
        <span className="absolute left-1/2 top-0 h-full w-[14px] -translate-x-1/2 bg-crema-verde" />
        <span className="absolute top-[34%] left-0 w-full h-[14px] -translate-y-1/2 bg-crema-verde" />
        <span className={`${cifra} absolute left-5 top-[8px]`}>{a}</span>
        <span className={`${cifra} absolute right-5 top-[8px]`}>{b}</span>
        <span className={`${cifra} absolute left-5 top-[92px]`}>{c}</span>
        <span className={`${cifra} absolute right-5 top-[92px]`}>{d}</span>
      </span>
      <span className="font-display text-[68px] leading-none text-crema-verde">Ω</span>
    </div>
  );
}
