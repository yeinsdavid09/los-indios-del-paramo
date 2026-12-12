# Decisiones

Registro de decisiones técnicas. La más reciente va al final.

## D-001 · Astro 7 en lugar de Astro 6 (2026-12-09)
- **Contexto:** el PRD pide Astro 6, pero `create-astro` instala hoy Astro 7.4 como versión estable.
- **Decisión:** usar Astro 7. Content Layer, los loaders `glob`/`file`, Zod 4 y `astro:assets` funcionan igual para este caso.
- **Consecuencia:** consultar la documentación de Astro 7. Si un cliente exige Astro 6, fijar `astro@6` en `package.json`.

## D-002 · Imágenes en `src/` con `image()` (2026-12-09)
- **Contexto:** sección 6 del PRD. Se buscaba que las imágenes del cliente pasaran por `astro:assets`.
- **Decisión:** cada colección de `config.yml` define `media_folder: ../../assets/uploads`. En una colección de archivos, Sveltia toma esa ruta como relativa al archivo de contenido y guarda en el YAML `../../assets/uploads/<archivo>`. Desde `src/content/<colección>/`, esa ruta apunta a `src/assets/uploads/`, y `image()` la resuelve.
- **Verificado:** `npm run build` resuelve `hero.fondo` y genera tres variantes WebP.
- **Actualización (D-008):** con una carpeta por idioma el contenido baja un nivel, así que la ruta pasa a `../../../assets/uploads`.
- **Pendiente:** confirmar en el panel, ya en producción, que una imagen subida guarda exactamente esa ruta.
- **Respaldo:** `public/uploads` con `z.string()`, sin optimización.

## D-003 · Objetos estrictos en Zod (2026-12-09)
- **Contexto:** `config.yml` y `content.config.ts` se mantienen a mano. `z.object()` descarta en silencio los campos que no conoce.
- **Decisión:** usar `z.strictObject()` en todos los objetos. Si se agrega un campo en el panel y falta en el esquema, el build falla.
- **Verificado:** un campo extra en `hero` y un título de más de 60 caracteres hacen fallar el build con `InvalidContentEntryDataError`.

## D-004 · Validar también en el panel (2026-12-09)
- **Contexto:** si el build falla, Cloudflare mantiene publicada la versión anterior. El cliente guarda en el panel y no ve el cambio.
- **Decisión:** replicar las reglas de Zod en `config.yml` (`maxlength`, `pattern`, `min`, `required`) para que el error aparezca en el formulario antes de llegar al build.
- **Pendiente F1:** activar en Cloudflare la notificación de deploy fallido hacia el desarrollador.

## D-005 · Sveltia CMS con versión fija (2026-12-09)
- **Decisión:** `public/admin/index.html` carga `@sveltia/cms@5.6.8` desde unpkg, nunca `latest`. Las actualizaciones se hacen a propósito y se prueban.

## D-006 · Solo `motion` para animación en la v1 (2026-12-09)
- **Decisión:** usar `motion` y dejar fuera GSAP y Lenis hasta que una sección los necesite de verdad. Objetivo: Lighthouse móvil ≥ 95.

## D-007 · Login del panel: Sveltia CMS Additions (2026-12-09)
- **Contexto:** se buscaba que el cliente edite sin cuenta de GitHub. Additions (MIT, plan gratuito de Workers) es un Worker de Cloudflare registrado como GitHub App. Gestiona usuarios y roles (`admin`, `editor`, `viewer`) y le da al navegador un token temporal de GitHub limitado al repo y al rol.
- **Decisión:** usar `auth_type: additions` en todos los clientes, con un solo Worker propio y un *tenant* por cliente (`base_url: https://<worker>/t/<id>`). El cliente entra con usuario y contraseña.
- **Dónde vive el repo:** es independiente del login. Un cliente sin GitHub queda en una organización del desarrollador, y se le puede transferir el repo. Un cliente con GitHub lo tiene en su cuenta y debe instalar la GitHub App del tenant en ese repo.
- **Contras aceptadas:** con clientes sin GitHub, el desarrollador hospeda el repo y el login. Additions salió el 2026-11-23, así que es reciente. La versión 5.6.8 de Sveltia cumple el mínimo (v0.271.0).
- **Descartado por ahora:** login por correo, porque necesita Resend o Postmark o el plan pago de Cloudflare Email. El OAuth worker solo sirve con cuenta de GitHub.
- **Verificado:** con esta configuración, el panel muestra el formulario de usuario y contraseña y conserva el modo local.
- **Pasos:** `docs/DESPLIEGUE.md`.

## D-008 · Multi-idioma desde la v1: español principal e inglés secundario (2026-12-09)
- **Contexto:** casi todos los sitios van a necesitar un idioma principal y uno secundario, normalmente español e inglés. Antes estaba en el backlog.
- **Decisión:**
  - **Contenido:** un archivo por idioma, `src/content/<colección>/<idioma>/<archivo>.yaml`. En `config.yml` cada archivo usa `{{locale}}` en `file`. El esquema de Zod es el mismo para todos los idiomas y valida cada archivo por separado.
  - **Panel:** cada campo declara `i18n` de forma explícita. `true` se traduce (textos, `alt`). `duplicate` se edita solo en español y se copia al resto (precio, WhatsApp, imágenes, destacados).
  - **Rutas:** `src/pages/[...locale]/index.astro` genera `/` en español, sin prefijo, y `/en/` en inglés.
  - **Fuente única de idiomas en Astro:** `src/i18n/config.ts`. Se repite en `i18n.locales` de `config.yml`.
- **Cliente con un solo idioma:** quitar el idioma de `src/i18n/config.ts` y de `config.yml`, y borrar su carpeta de contenido.
- **Agregar un idioma:** sumarlo en esos dos lugares y crear su carpeta, copiando la del idioma principal.
- **`hreflang`:** se emite solo si `site` está definido en `astro.config.mjs`, para no publicar URLs de `localhost`.
- **Ojo:** en una colección de archivos, `i18n: true` va en la colección **y** en cada archivo. Si falta en el archivo, Sveltia no carga y muestra un error de configuración.
- **Pendiente:** confirmar en el panel que `duplicate` dentro de listas (`planes[].precio`) se copie bien entre idiomas.

## D-009 · Motion: `motion/mini` en scripts de Astro (2026-12-09)
- **Contexto:** `animate` de `motion` agrega unos 80 KB al script de la portada.
- **Decisión:** en `<script>` de Astro usar `animate` de `motion/mini`, que se apoya en las animaciones nativas del navegador (12 KB, unos 4 KB comprimido). Usar propiedades CSS estándar (`transform`, `opacity`), no atajos como `y`. El `animate` completo de `motion` queda para cuando se necesiten springs o animar valores que no son CSS.

## D-010 · shadcn con el preset Nova y Geist (2026-12-09)
- **Decisión:** `shadcn init -t astro -b radix -p nova`. Instala Geist vía `@fontsource-variable` y `cn` (paquete oficial de shadcn que reemplaza `clsx` + `tailwind-merge`).
- **Uso:** los componentes de shadcn se renderizan sin directiva `client:*` cuando no necesitan interacción, así no envían JS. Ejemplo: el botón de WhatsApp de la portada.
- **Ojo con `asChild`:** no funciona cuando el hijo viene de un `.astro`, porque React recibe HTML ya renderizado y no puede fusionar clases. Para enlaces con estilo de botón, usar `buttonVariants()` sobre el `<a>`.
- **Pendiente F2:** la tipografía y los tokens del cliente reemplazan a Geist y a la paleta neutral (skills `frontend-design` y `design-system`).

## D-011 · Lo compartido vive en el starter; las secciones son por cliente (2026-12-09)
- **Contexto:** el repo es una plantilla para cualquier negocio, no para un gimnasio.
- **Decisión:** el starter trae listo todo lo que se repite en cualquier sitio:
  - `layouts/Base.astro`: SEO (title, description, canonical, `hreflang`, Open Graph), JSON-LD, enlace para saltar al contenido.
  - `components/layout/Header.astro`: barra horizontal en desktop (`md` en adelante) y menú lateral en mobile.
  - `components/layout/Footer.astro`: descripción, contacto, horarios, redes y derechos.
  - `components/layout/WhatsAppFloat.astro` y `LanguageSwitcher.astro`.
  - Página `404.astro`, sitemap (`@astrojs/sitemap`) y textos fijos de interfaz en `src/i18n/ui.ts`.
  - El menú y los datos del negocio se editan en el panel: Información general → Datos del negocio y Menú.
- **Por cliente:** hero, secciones de `components/sections/`, páginas, tokens del tema, `site` y `siteConfig` (`schemaType`, moneda, región).
- **Contenido de relleno:** el starter usa lorem ipsum y "Marca Ejemplo". `Planes.astro` queda como sección de ejemplo del patrón.

## D-012 · Menú lateral con `<dialog>` nativo, no con el Sheet de shadcn (2026-12-09)
- **Contexto:** el Sheet de shadcn es una isla de React. Hidratarla carga el runtime de React en todas las páginas solo para abrir un menú.
- **Decisión:** usar `<dialog>` con `showModal()`. El navegador ya da foco atrapado, cierre con Escape y la capa superior. Unas líneas de JS agregan el cierre al tocar un enlace o el fondo y el estado de `aria-expanded`. La animación usa `@starting-style` y se desactiva con `prefers-reduced-motion`.
- **Verificado:** abre y cierra con el botón, Escape y los enlaces; devuelve el foco al botón; bloquea el scroll; al tocar un enlace baja a la sección respetando la altura del header.

## D-013 · Tema con tokens de shadcn, claro por defecto (2026-12-09)
- **Decisión:** los componentes compartidos solo usan tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`), nunca colores fijos. Para cambiar la identidad del cliente se cambian las variables en `src/styles/global.css`. El hero es la única excepción: su texto es blanco sobre una capa oscura, porque va encima de una foto.
- **Excepción documentada:** el botón flotante usa el verde de WhatsApp (`#25d366`) con un ícono verde oscuro para cumplir el contraste.

## D-014 · YAML: entrecomillar valores con ` #` (2026-12-09)
- **Contexto:** en YAML, ` #` empieza un comentario. `direccion: Calle 10 # 20-30` se leía como "Calle 10".
- **Decisión:** el contenido escrito a mano entrecomilla esos valores. Sveltia ya los entrecomilla al guardar desde el panel.

## D-015 · Marca "Los Indios del Páramo", con la cartelera completa visible (2026-12-10)
- **Contexto:** el Instagram del grupo se llama "Los Indios del Páramo", pero los organizadores lo invitan como "María Mandarine y Los Indios del Páramo".
- **Decisión:** la marca (logo, título del sitio, dominio, SEO) es "Los Indios del Páramo", más corta y fácil de recordar. El nombre completo aparece en el hero, la historia y los créditos.
- **Pendiente:** confirmarlo con el grupo.

## D-016 · Anybody con eje de ancho (`wdth`) y Literata por la API de Fonts de Astro (2026-12-10)
- **Contexto:** DESIGN.md pide un titular que se ensancha de `wdth` 50 a 62 al cargar. Con solo `weights: ['100 900']`, el proveedor de Google sirve únicamente el eje de peso (24 KB) y `wdth` no hace nada, aunque `font-stretch` esté declarado.
- **Decisión:** en `astro.config.mjs`, la familia Anybody lleva `options: { experimental: { variableAxis: { wdth: [['50', '150']] } } }` y `stretch: '50% 150%'`. El archivo pasa a 57 KB y se aloja en el propio sitio.
- **Verificado:** en el navegador, la misma línea mide 277 px a `wdth` 50, 349 px a 62 y 872 px a 150. No hizo falta un respaldo.
- **Cuerpo:** Literata 400–700, normal y cursiva (la cursiva se usa en la frase del hero).
- **Pendiente:** `@fontsource-variable/geist` sigue en `package.json` (ya no se importa). Quitarlo con `npm uninstall`.

## D-017 · Del frío al calor con tokens re-escopados, no con colores fijos (2026-12-10)
- **Decisión:** `:root` define la paleta de DESIGN.md en oklch y mapea los tokens de shadcn (fondo niebla, texto páramo, `primary` mandarina). Dos clases re-escopan los mismos tokens: `.theme-cold` (fondo páramo, texto niebla) para el hero, el header y el footer, y `.theme-warm` (fondo mandarina, texto páramo, `primary` páramo) para La rueda y Contacto. Así los componentes de shadcn siguen usando solo tokens (D-013).
- **Orden de secciones:** el que pidió el cliente (hero, quiénes somos, lo que suena, integrantes, trayectoria, aliados, la rueda, escúchanos, ficha, contacto). El calor aparece dos veces: La rueda y el cierre en Contacto. Escúchanos y la ficha quedan en niebla entre ambas.
- **Botón secundario:** el contorno de 2 px usa `!` (`border-foreground!`) porque `cn` no resuelve conflictos de clases de Tailwind y `outline` trae su propio borde.
- **Menú:** con seis enlaces, la barra horizontal empieza en `xl` (1280 px) y por debajo se usa el menú lateral.
- **Se quitó** el bloque `.dark`: el sitio es de un solo tema.

## D-018 · Logo y favicon provisionales, dibujados en SVG (2026-12-10)
- **Contexto:** el grupo no tiene logo (PRODUCT.md).
- **Decisión:** `src/assets/brand/logo.svg` (frailejón + nombre) y `public/favicon.svg` (frailejón mandarina sobre páramo). El texto del logo es texto vivo con la pila `Anybody, Arial Narrow`; como se carga con `<img>`, no usa la fuente de la página y se verá con una condensada del sistema.
- **Pendiente:** reemplazarlo por el logo que apruebe el grupo, o convertir el texto a trazos.

## D-019 · Modelo de contenido de la portada y secciones fijas (2026-12-10)
- **Decisión:** `pages/home` pasa a tener `hero`, `quienes`, `sonido`, `integrantes`, `trayectoria`, `aliados`, `rueda`, `escuchanos`, `ficha` y `contacto` (se eliminó `planes`). Son objetos fijos: el cliente edita contenido, no orden. Las listas (integrantes, hitos, aliados, instrumentos, fotos, formatos) se agregan y quitan desde el panel.
- **Fotos opcionales:** integrantes y aliados aceptan foto o logo con su descripción obligatoria si existe (`refine`, igual que los coaches de The Warriors). Sin foto se muestra un monograma; sin logo, el nombre en texto.
- **Redes:** `redes[].etiqueta` (opcional) permite mostrar `@usuario`, porque hay dos cuentas de Instagram. `horarios` queda vacío para un grupo musical.
- **Teléfono y correo:** el teléfono de contratación es el mismo número de WhatsApp (+573163741060), así hay un solo dato que corregir.
- **Pie de página:** perdió el `id="contacto"`, que ahora es la sección Contacto.
- **Monograma de los marcadores:** "Integrante A" muestra la "A", no la inicial común "I".

## D-020 · Trayectoria: solo hechos de PRODUCT.md, fechas inciertas como "2026" (2026-12-10)
- **Decisión:** la línea de tiempo usa únicamente lo registrado en PRODUCT.md. Donde no se conoce el día o el mes se muestra solo el año (las dos convocatorias ganadas, la invitación a Brasil). Los hitos de convocatoria ganada (FICC, Territorios Culturales, Somos Tunja) llevan el punto mandarina.
- **No se incluyó:** el Ministerio de Cultura y los viajes al exterior (sin confirmar), ni la presentación inspirada en *Guardianas de la Cumbre* (sin fecha). El sencillo "Zinga" vive en Escúchanos.
- **Pendiente:** confirmar con el grupo fechas, el evento de Brasil y qué convocatorias contar.

## D-021: Timeline entries are month + year, event name only, trophy for wins
- **Decision:** `trayectoria.hitos[].fecha` is `YYYY-MM` (validated in Zod and the CMS), rendered per locale as "Octubre de 2026" and sorted newest first by the site. `titulo` is the event's name as it is called (max 100); a win is shown with a mandarina trophy, not written into the title.
- **Why:** the client found mixed date precision (day, month, year only) and titles mixing event and result hard to scan.
- **Note:** months for entries that only had a year (Territorios Culturales, Somos Tunja, Brasil, Festival de la canción con mensaje) are provisional until the client confirms them.

## D-022: Partner logos in original colors
- **Decision:** partner logos render at one shared height (56px, 80px from md) in their own colors, not in monochrome. Logos live in `src/assets/uploads/logo-*.png` so the CMS media library sees them.
- **Why:** in grayscale the yellow (Juventud Divergente) and pastel (Consejo Municipal de Juventud) logos lost almost all contrast on Niebla.
- **Sources:** Alcaldía de Tunja, Gobernación de Boyacá and Juan de Castellanos come from their official websites; FIC, Consejo Municipal de Juventud, Plataforma Juvenil Tunja and Juventud Divergente were cropped from event flyers in `docs/referencias/` and are low resolution until the client gets the originals. Secretaría de la Mujer has no logo yet and shows its name.

## D-023: Hero shows the full billing name only
- **Decision:** the hero title is "María Mandarine y Los Indios del Páramo" and the separate billing line (`hero.cartelera`) is removed from schema, CMS and component. The title is broken into fixed lines of up to 11 characters so the width animation never re-wraps it. Updates D-015: the full name is now `settings.nombre` (browser tab, footer, SEO); only the header logo uses the new optional `settings.nombre_corto`, "Los Indios del Páramo".
- **Why:** the client asked for the full name; showing it twice in the hero was redundant.
- **Also:** "Escúchanos" embeds Spotify's player for `spotify_url` (lazy-loaded iframe). Background autoplay was ruled out: browsers block audio with sound until the visitor interacts, and the audio file is not available outside the streaming platforms.

## D-024 · Convenciones fijas de todos los sitios del desarrollador (2026-12-10)
- **Contexto:** son pedidos que se repiten en cada proyecto nuevo. Quedan en el template para no tener que volver a pedirlos.
- **Decisión:**
  - **Derechos reservados centrados en mobile:** la barra inferior del footer va centrada (`text-center`) en mobile y dividida izquierda/derecha desde `sm`. En mobile lleva espacio inferior extra, y en tablet espacio a la derecha, para que los dos botones flotantes (WhatsApp y música) no la tapen.
  - **Crédito del desarrollador** en el footer de todos los sitios: "Desarrollado por @yeinsdavidllano" / "Developed by @yeinsdavidllano", con enlace a `https://instagram.com/yeinsdavidllano` (sin la @). Está en `siteConfig.credit` (`src/config/site.ts`) y en `developedBy` (`src/i18n/ui.ts`). No se edita desde el panel.
  - **Banderas en el selector de idioma:** España para `es` y Estados Unidos para `en`, junto al código. Son SVG en línea (`components/layout/Flag.astro`), no emojis, porque Windows no muestra las banderas emoji. Cada idioma se asocia a su bandera en `localeFlags` de `src/i18n/config.ts`. Para agregar un idioma, primero hay que dibujar su bandera en `Flag.astro`.
  - **Iconos en "Síguenos":** cada red social lleva un icono de línea al lado del nombre (`components/layout/SocialIcon.astro`), con el mismo estilo de los demás iconos del sitio (Lucide: trazo de 2 px, color del texto). No se usan los logos oficiales rellenos ni sus colores de marca, porque desentonan con el resto. Lucide ya no trae iconos de marcas, así que los trazos están copiados en el componente: Instagram, Facebook, YouTube y LinkedIn de versiones anteriores de Lucide (licencia ISC), X de Tabler Icons (MIT) y TikTok dibujado en el mismo estilo. Para sumar una red, hay que agregarla en `socialNetworks` (`content.config.ts`), en el `select` de `config.yml` y en `SocialIcon.astro`.
- **Origen:** es la D-015 del template, renumerada porque ese número ya existía aquí. Reemplaza las banderas PNG anteriores.
- **Propio de este sitio:** `SocialIcon.astro` conserva su versión y su prop `red`, que ya cumplía la regla.

## D-025 · Movimiento, iconos, accesibilidad y SEO estándar en todos los sitios (2026-12-11)
- **Contexto:** muchos visitantes no reconocen que algo es clicable si no se mueve, y se pierden al explorar. En celular no existe el hover, así que los efectos al pasar el mouse no alcanzan.
- **Decisión sobre movimiento:**
  - Las secciones aparecen al hacer scroll: se agrega `data-reveal` a cada bloque o tarjeta, y los hermanos entran escalonados. Lo que está arriba de todo usa la clase `motion-enter`.
  - Los botones de WhatsApp usan `CtaLink.astro`: icono, texto y flecha. Con `data-attention` un brillo recorre el botón y la flecha se mueve cada vez que entra en pantalla. Se usa en un solo botón destacado por grupo, para que no compitan.
  - La portada termina con un enlace "Ver más" animado hacia la sección siguiente (`nextHref`).
  - Las pistas se repiten 3 veces y paran antes de 5 segundos. WCAG 2.2.2 (nivel A) exige un control de pausa para lo que se mueve más tiempo, así que no deben ser infinitas.
  - Son animaciones CSS (`styles/motion.css`) activadas por `scripts/motion.ts`. `motion/mini` queda para animaciones a medida de cada cliente (complementa D-009).
  - El contenido nunca se oculta en el HTML, solo desde el script. Sin JavaScript, para los bots y con movimiento reducido, se ve todo.
- **Decisión sobre iconos:** títulos de sección con `SectionHeading.astro` y su icono, e iconos de Lucide en listas, enlaces y botones. Son decorativos (`aria-hidden`) y acompañan al texto, no lo reemplazan.
- **Decisión sobre SEO e IA:**
  - `robots.txt` abierto a buscadores y bots de IA. No bloquea `/admin/`: esa página ya tiene `noindex`, y un bot necesita poder leerla para verlo.
  - JSON-LD con el negocio, el sitio y las ofertas. Cada sección nueva agrega sus datos con `structuredData` de `Base.astro` (por ejemplo, `FAQPage`).
  - `hreflang` incluye `x-default`. Las páginas `noindex` no llevan canonical ni hreflang.
  - `llms.txt` generado desde el CMS. Es una propuesta sin adopción confirmada por los grandes buscadores: cuesta poco, pero lo que más pesa es el HTML estático y los datos estructurados.
  - El build avisa si falta `site`, porque sin ese dato no hay canonical, hreflang, imagen para compartir ni sitemap.
- **Origen:** es la D-016 del template, renumerada.
- **Propio de este sitio:**
  - El nombre del hero y las cuerdas conservan su animación; no llevan `data-reveal` ni `motion-enter`. La frase del hero tampoco: en celular es el elemento LCP y el fundido lo retrasaba; solo entran los botones.
  - El reproductor de Spotify se carga al acercarse a su sección o al tocar el botón flotante, no al abrir la página: pesaba en el rendimiento y dejaba cookies de terceros. Esto también corrige que el botón no sonara desde la portada (el iframe de Spotify es `lazy`).
  - `SectionHeading.astro` usa `type-headline` y esquinas de 2 px, según DESIGN.md.
  - Los logos de aliados con enlace llevan una flecha pequeña, para que se note que se pueden tocar.
  - JSON-LD: `MusicRecording` (el sencillo) y `Person` por cada integrante confirmado. Los marcadores "Integrante A" a "Integrante E" se excluyen. La trayectoria no se publica como `Event` porque algunos meses son provisionales (D-021). No hay planes ni preguntas frecuentes, así que no hay `OfferCatalog` ni `FAQPage`.
  - `llms.txt` suma la historia, el sencillo y los formatos.
- **Reemplaza** la regla de DESIGN.md que prohibía las apariciones por sección.

## D-026 · `wrangler.jsonc` propio: sitio estático, sin adaptador (2026-12-11)
- **Contexto:** sin configuración en el repo, `wrangler deploy` la genera en cada deploy e instala la última versión de `@astrojs/cloudflare`. Una versión nueva dejó de aceptar `wrangler.jsonc` y el deploy falló sin cambios nuestros en esa parte.
- **Decisión:** `wrangler.jsonc` declara solo archivos estáticos (`assets.directory: ./dist`) y la página 404. El `name` debe coincidir con el Worker de Cloudflare.
- **Verificado:** `wrangler deploy --dry-run` desde un clon limpio compila y lee `dist` sin instalar el adaptador.

## D-027 · Contenido real desde el brochure del grupo (2026-12-11)
- **Fuente:** el brochure del grupo en Gamma, enlazado como dossier en la ficha. Reemplaza los integrantes, formatos, rider y número de músicos provisionales, y el correo inventado (se quitó hasta tener uno real).
- **Contradicción del rider:** el texto del brochure pide 7 voces y mínimo 3 monitores; su imagen, 6 y 2. Se usó el texto, que coincide con los 7 artistas, y se completó con el resto de la imagen (sillas, prueba de sonido, PA).
- **Fechas:** `hitos[].fecha` acepta también `YYYY` y `YYYY-YYYY`, porque el brochure no da el mes de varios hitos. No se inventan meses (amplía D-021).
- **Repertorio:** `ficha.repertorio` (opcional) muestra un ejemplo de presentación.
- **Por confirmar con el grupo:** si María José Cruz Lancheros es María Mandarine (se dedujo del rol); si Yeison Pedroza y Andrés Corzo se alternan (comparten una línea en el brochure, que dice 7 artistas pero nombra 8); y la fecha del concurso de Samacá.
