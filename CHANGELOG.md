# Changelog

Todos los cambios notables de este proyecto se documentan aquí.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versionado [SemVer](https://semver.org/lang/es/).

## [0.2.0] — 2026-06-09

Pase de profesionalización UI/UX. Mantiene el carácter norteño pero con ejecución más cuidada: tipografía con identidad, navegación de verdad, secciones con ritmo visual, microdetalles.

### Added

- **`Nav`** sticky. Transparente en el tope, sólida con `backdrop-blur` al scrollear. Scroll-spy vía IntersectionObserver marca la sección visible con `aria-current` y resalte `brass-300`. Mobile: hamburger → drawer full-screen. Skip-to-content link visible al focus.
- **`Repertorio`** — nueva sección entre Bio y Videos con 4 cards (Norteño clásico, Huapango, Popurrís, Sesiones en vivo) que explican lo que la banda toca en vivo.
- **`WhatsAppFab`** — botón flotante bottom-right que aparece después de scrollear 320px y abre `wa.me/<numero>` con mensaje en español prerellenado. Se renderiza solo si `VITE_WHATSAPP_NUMBER` está definida.
- **Stats strip en Hero** — `25+ años`, `Tultitlán EdoMex`, `Norteño + Huapango`, conteo de videos. Datos derivados de `band.ts` y `videos.ts`, así no quedan stale.
- **Timeline en Bio** — reemplaza el placeholder con iniciales por una línea de tiempo vertical (1999, 2000s, 2010s, 2024).
- **Lite YouTube facade** — `VideoCard` ahora reproduce in-place (autoplay) en lugar de abrir pestaña. El thumbnail sigue siendo el primer paint; el iframe se inyecta al primer click. Conserva un enlace secundario "Ver en YouTube".
- **Booking refinado** — split en dos columnas: aside de canales directos (WhatsApp, click-to-copy del correo, YouTube) + formulario con success state al submit.
- **Footer en 3 columnas** (marca, navegación rápida, contacto) con la línea "Hecho con orgullo en Tultitlán".
- **Helpers `whatsappUrl()`** y `VITE_WHATSAPP_NUMBER` env var en `data/band.ts`.

### Changed

- **Display font:** `Cinzel` → **Bebas Neue**. Un solo peso, payload más ligero, sensación de cartel norteño real en lugar de "romano clásico".
- **Paleta extendida:** nuevo `brass-300` (#e4c477) para highlights y texto sobre fondos muy oscuros; `cantina-500` intermedio; nueva escala `ember` (#b85c1f base) para acentos cálidos.
- **Hero:** título mucho más grande (`clamp(3.5rem, 12vw, 9rem)`), eyebrow flanqueado por dos rules, scroll-cue animado con `prefers-reduced-motion` fallback.
- **Tests:** suite crece a 22 tests / 7 archivos. Polyfill de `IntersectionObserver` y `matchMedia` en `src/test/setup.ts` para que `framer-motion` y `Nav` corran bajo jsdom.

### Decisions

- **Tipografía sobre decoración.** El swap a Bebas Neue es el cambio individual que más sube la sensación de "banda real". Antes de agregar fotos/audio/galería, la jerarquía tipográfica era el cuello de botella.
- **Sin photo placeholders.** Los `div` con iniciales que había en Bio se veían a wireframe; la timeline los reemplaza sin requerir foto real. Mismo principio en Hero: degradado + grano antes que silueta inventada.
- **Lite-YouTube como facade.** El compromiso anterior (abrir en pestaña nueva) protegía Lighthouse pero rompía la UX. La facade conserva ambos: cero JS de YouTube en el first paint, reproducción in-place al primer click.
- **Floating WhatsApp condicional.** En vez de hardcodear un número falso, el FAB solo aparece cuando `VITE_WHATSAPP_NUMBER` está set. Evita un enlace muerto en producción.
- **`brass-300` (#e4c477) sobre fondos muy oscuros** mejora contraste WCAG sin perder identidad. Se sigue usando `brass` (#c89b3c) para fills/CTAs.

## [0.1.0] — 2026-06-09

Primer corte. Scaffolding completo + landing funcional con datos reales del canal.

### Added

- Scaffolding Vite + React + TypeScript con scripts `dev`/`build`/`preview`/`lint`/`typecheck`/`format`/`test`.
- Tailwind 3.4 con paleta norteña (`brass`, `cantina`, `leather`, `bone`, `ink`) y fuentes `Cinzel` + `Inter` vía Google Fonts.
- ESLint flat config + Prettier 3 + plugin de Tailwind.
- Vitest + Testing Library + jsdom con setup compartido en `src/test/setup.ts`.
- Componentes: `Hero`, `Bio`, `VideosSection`, `VideoCard`, `EventsPlaceholder`, `Booking`, `SocialBar`, `Footer`, más íconos custom (`YoutubeIcon`, `FacebookIcon`).
- Datos canónicos del grupo en `src/data/band.ts` y `src/data/videos.ts` (los cuatro videos actualmente publicados en `@LegadoZupremo`).
- SEO completo: title, description, Open Graph `music.musician`, Twitter `summary_large_image` y JSON-LD `MusicGroup` inline en `index.html`. `src/lib/seo.ts` reexpone el schema para tests.
- `robots.txt` permisivo + `sitemap.xml` apuntando a la raíz.
- Booking por `mailto:` con builder testable en `src/lib/mailto.ts`.
- Workflow de GitHub Actions: `format:check → lint → typecheck → test → build` sobre Node 20.
- `netlify.toml` con cache headers, security headers básicos y fallback SPA.

### Decisions

- **React 19 + Vite 8 en lugar de React 18 + Vite 5** que sugería el spec: la plantilla actual de `create-vite` ya entrega esas versiones y son estables (ene-2026). El stack no cambia su carácter (sigue siendo Vite + React + TS).
- **4 videos publicados, no 5.** El canal `@LegadoZupremo` hoy expone únicamente 4 videos (`pX5O7cPvAfg`, `zbxy-lYjNm4`, `EQY0n1_qJr8`, `KeUdby0kF9Q`). El spec describía un quinto como placeholder; lo omitimos hasta que exista realmente.
- **IDs reales, no `TODO`.** Los IDs se extrajeron del HTML público del canal (parsing de `ytInitialData`) en lugar de quedarse como `TODO`, así la sección de videos funciona desde el primer commit.
- **`lucide-react@1` ya no exporta brand icons** (Youtube, Facebook, etc.). Para no degradar la UI agregamos `src/components/icons.tsx` con SVGs propios para esas dos marcas; el resto sigue desde lucide.
- **Sin embed inline de YouTube.** Cada `VideoCard` abre el watch URL en una pestaña nueva — evita cargar el iframe del player en el primer paint (penaliza Lighthouse).
- **`framer-motion` opt-out por `prefers-reduced-motion`** en lugar de desactivarlo globalmente, vía `useReducedMotion()`.
- **Booking sin backend.** Form controlado en cliente que arma un `mailto:` con asunto y cuerpo prellenado. Es lo que pidió el spec y mantiene el sitio 100% estático.
- **`VITE_*` overrides** para URL del sitio, redes sociales y correo de booking, así el contenido sensible no queda hardcodeado y se puede cambiar desde Netlify sin tocar código.
