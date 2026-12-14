# Pendientes · Velas Devas

Actualizado el 24-11-2026. Lista única para retomar SEO, medición, campañas y la auditoría Agent Ready. Los pasos de cada cuenta están en `fase-5-medicion.md`.

## Dónde quedamos

| Trabajo | Estado |
|---|---|
| SEO, fases 0 a 4 (diagnóstico, propuesta, SEO en el sitio, velocidad) | Publicadas |
| Fase 5. Medición | Eventos de GA4 y aviso de cookies publicados. Faltan los pasos en las cuentas |
| Fase 6. Vista previa para el cliente | No iniciada |
| Agent Ready, etapas 1 y 2 (formularios protegidos, precios legibles por buscadores y asistentes, `/llms.txt`, panel con sesión que vence) | Publicadas el 23-11-2026 |
| Agent Ready, etapa 3 (cuentas externas) | Pendiente: puntos 5, 6 y 7 de la lista de Javier |
| Agent Ready, etapa 4 (preguntas frecuentes propias por categoría) | Pendiente: faltan las respuestas de Devas |

## 1. Lo que depende de Javier

En este orden. El primero es urgente.

- [ ] **1. Revisar la base de datos (Supabase).** El 23-11-2026 el panel `/admin` mostraba «fetch failed»; lo más probable es que el proyecto esté pausado por inactividad. Entrar a supabase.com, reactivarlo y recargar `/admin`, que ahora indica la causa. Mientras no responda, los contactos llegan por correo pero no se guardan, y **los datos de quienes descargan el PDF se pierden**.
- [ ] **2. Probar el formulario de contacto** con un envío real cuando la base responda, y ver que aparezca en `/admin` y en el correo. Con «Aceptar todas» en el aviso de cookies, comprobar además el evento `generate_lead` en la vista en tiempo real de GA4.
- [ ] **3. Revisar el aviso de cookies en un teléfono real**, en ventana privada. No está probado en Safari.
- [ ] **4. Marcar eventos clave en GA4:** `generate_lead` y `click_whatsapp`. Aparecen en la lista hasta 24 horas después del primer registro.
- [ ] **5. Search Console:** agregar el dominio `velasdevas.cl` con un registro TXT en el DNS de Wix, sin tocar los registros MX ni TXT existentes; enviar el sitemap; enlazar con GA4. (`fase-5-medicion.md`, punto 2)
- [ ] **6. Bing Webmaster Tools:** importar el sitio desde Search Console. Cinco minutos, después del paso 5. (`fase-5-medicion.md`, punto 8)
- [ ] **7. Google Business Profile:** crear o reclamar la ficha. Antes hay que saber si la bodega recibe público. La verificación tarda varios días. (`fase-5-medicion.md`, punto 4)
- [ ] **8. Google Ads:** crear la cuenta en modo experto y sin campaña automática; enlazar GA4 y Search Console; importar `generate_lead` como conversión. (`fase-5-medicion.md`, punto 3)
- [ ] **9. Consulta legal:** confirmar con un asesor qué exige la ley chilena de datos personales (Ley 21.719) para el aviso de cookies y la política de privacidad, que hoy es un texto base.

### Decisiones abiertas

- [ ] **Listas de precios en PDF:** ¿pueden aparecer en Google o se dejan fuera? Hoy se descargan solo tras dejar los datos en el formulario.
- [ ] **Bots de IA** (ChatGPT, Claude, Perplexity y otros): hoy pueden leer el sitio. Recomendación: dejarlo así, porque es lo que permite que recomienden a Devas.
- [ ] **Frase «al pie de cada página»** en la política de privacidad: la portada no tiene pie. Falta el visto bueno para corregirla.

## 2. Lo que falta pedirle a Devas

| Dato | Para qué |
|---|---|
| Confirmar el horario (el sitio dice lunes a viernes, 9:00 a 18:00) y si la bodega recibe público | Ficha de Google Business Profile |
| Confirmar teléfono fijo y dirección | Sitio y ficha de Google |
| Duración de un velón y de las velas flotantes | Preguntas frecuentes nuevas |
| Si se vende por caja y si se atienden pedidos chicos de bautizo | Preguntas frecuentes y página de bautizo |
| Medidas, precios o rango y plazo de pedido del cirio pascual | Página de cirio pascual |
| Lista de páginas del sitio antiguo de Wix | Redirecciones 301 |
| Testimonios reales | Hoy están desactivados por ser texto de ejemplo |
| Fotos reales de la fábrica, los productos y el despacho (5 a 10) | Ficha de Google Business Profile |

## 3. Lo que puede hacer Claude al retomar

| Tarea | Requisito | Urgencia |
|---|---|---|
| Página `/religiosas/cirio-pascual` | Datos y fotos de Devas; aprobar el diseño | **Publicar antes de febrero de 2027** |
| Preguntas frecuentes propias por categoría | Respuestas de Devas | Media |
| Redirecciones 301 | URLs antiguas (Wix o Search Console) | Media |
| Campañas de búsqueda: estructura, anuncios y palabras clave | Cuenta de Google Ads creada y conversión importada | Cuando esté la cuenta |
| Páginas de velas flotantes y de bautizo | Datos de Devas | Sin fecha |
| Fase 6: vista previa para el cliente | — | Sin fecha |
| Bajar la carga en móvil de 3 s a 2,5 s | Implica tocar animaciones o Google Analytics; decidir si vale la pena | Baja |

Al cambiar el contenido de una página hay que actualizar a mano su fecha en `app/sitemap.js`.

En pausa por decisión de Javier: velas de Adviento.

## 4. Revisiones periódicas

- **A los 30 y 90 días de activar Search Console:** exportar Rendimiento (consultas y páginas) y revisar posiciones.
- **Cada mes:** el tablero del punto 7 de `fase-5-medicion.md`.
- **Cada trimestre:** volver a exportar Keyword Planner y ejecutar `datos-fuente/kp_merge.py`.

## Qué esperar en los datos

Desde el 18-11-2026 el aviso de cookies funciona en modo estricto: GA4 solo mide con detalle a quienes eligen «Aceptar todas». Las visitas y conversiones en GA4 van a verse más bajas que antes de esa fecha, sin que haya bajado el tráfico real. Los pedidos y contactos llegan completos al panel `/admin` y al correo; ese es el número real de leads, siempre que la base de datos esté respondiendo.
