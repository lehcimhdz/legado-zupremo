# Changelog

Todos los cambios notables de este proyecto se documentan aquí.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versionado [SemVer](https://semver.org/lang/es/).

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
