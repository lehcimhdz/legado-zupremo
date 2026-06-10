# Legado Zupremo

[![CI](https://github.com/lehcimhdz/legado-zupremo/actions/workflows/ci.yml/badge.svg)](https://github.com/lehcimhdz/legado-zupremo/actions/workflows/ci.yml)
[![Netlify Status](https://api.netlify.com/api/v1/badges/REPLACE_WITH_SITE_ID/deploy-status)](https://app.netlify.com/sites/REPLACE_WITH_SITE_SLUG/deploys)

Landing/promo del grupo **Legado Zupremo** — norteño desde Tultitlán, Estado de México, desde 1999.

> Vite + React 19 + TypeScript + Tailwind CSS, desplegada en Netlify.

**Secciones:** Hero con stats strip · La banda (timeline) · Repertorio · Videos (lite-YouTube facade) · Eventos · Booking (formulario + canales directos) · Footer. Nav sticky con scroll-spy y mobile drawer. Botón flotante de WhatsApp.

---

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:5173
```

### Scripts

| Comando                 | Hace                                                    |
| ----------------------- | ------------------------------------------------------- |
| `npm run dev`           | Servidor de desarrollo con HMR.                         |
| `npm run build`         | `tsc -b` + `vite build` → `dist/`.                      |
| `npm run preview`       | Sirve el build de `dist/` localmente.                   |
| `npm run lint`          | ESLint (flat config).                                   |
| `npm run lint:fix`      | ESLint con `--fix`.                                     |
| `npm run typecheck`     | `tsc --noEmit` sobre todos los proyectos referenciados. |
| `npm run format`        | Prettier en todo el repo.                               |
| `npm run format:check`  | Verifica formato sin escribir (lo usa CI).              |
| `npm test`              | Vitest en modo `run`.                                   |
| `npm run test:watch`    | Vitest en modo watch.                                   |
| `npm run test:coverage` | Vitest con cobertura v8.                                |

---

## Estructura

```
src/
├── App.tsx                 # ensambla las secciones
├── main.tsx
├── index.css               # Tailwind + tema base
├── components/             # Hero, Bio, VideosSection, VideoCard, …
├── data/
│   ├── band.ts             # información canónica del grupo
│   ├── videos.ts           # videos del canal de YouTube
│   └── events.ts           # próximas fechas (vacío hoy)
├── lib/
│   ├── seo.ts              # JSON-LD MusicGroup
│   └── mailto.ts           # builder del enlace de booking
└── __tests__/              # Vitest + RTL
```

---

## Configuración por entorno

Las URLs, el correo de booking y el número de WhatsApp pueden sobreescribirse con variables `VITE_*` (definidas en `.env`, en Netlify, o como variables de CI):

| Variable               | Default                                  | Para qué                                                                                        |
| ---------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`        | `https://legadozupremo.netlify.app`      | Canonical URL y JSON-LD.                                                                        |
| `VITE_FACEBOOK_URL`    | `https://www.facebook.com/legadozupremo` | Enlace del SocialBar y schema.                                                                  |
| `VITE_YOUTUBE_URL`     | `https://www.youtube.com/@LegadoZupremo` | CTA del Hero, footer, schema.                                                                   |
| `VITE_BOOKING_EMAIL`   | `contacto@legadozupremo.mx`              | Destinatario del formulario.                                                                    |
| `VITE_WHATSAPP_NUMBER` | _(sin valor)_                            | Número con código país, solo dígitos. Habilita el FAB y los CTAs de WhatsApp en Booking/Footer. |

---

## Imágenes pendientes

El sitio funciona hoy sin fotos reales (gradiente + grano en Hero, timeline en Bio). Para subirlo otro escalón en cuanto haya fotos:

- **Hero**: para usar una foto detrás del título, coloca `public/hero.jpg` (idealmente 1920×1080, WebP) y agrega un `<img>` `aria-hidden="true"` `loading="eager"` dentro del `<section id="inicio">` antes del contenido, posicionado `absolute inset-0 -z-20 h-full w-full object-cover opacity-40`.
- **Open Graph**: `public/og-image.png` debe ser 1200×630. Hoy no está incluido; agrégalo para que las previews en redes funcionen.
- **Favicon**: `public/favicon.svg` viene del scaffold; reemplázalo cuando haya logo definitivo.
- **Galería de eventos** (futuro): no hay sección hoy. Si quieres una, lo más limpio es una nueva `<GallerySection>` con grid de WebP de eventos pasados.

---

## Agregar nuevos videos

1. Abre `src/data/videos.ts`.
2. Añade un objeto al array `videos`:
   ```ts
   {
     id: 'XXXXXXXXXXX',      // 11 chars del ?v= del URL de YouTube
     title: 'Mi nuevo video',
     durationLabel: '3:45',
     views: 100,
     uploadedLabel: 'hace 2 semanas',
     notes: 'opcional',
   }
   ```
3. Los thumbnails se generan automáticamente (`https://i.ytimg.com/vi/<id>/hqdefault.jpg`).
4. `npm test` valida que cada card use el thumbnail correcto y abra el `watch?v=…`.

---

## Agregar próximas fechas

1. Edita `src/data/events.ts` y agrega objetos `BandEvent` al array `events`.
2. La sección **Eventos** automáticamente cambia del placeholder "sin fechas" al listado completo.

---

## CI

Workflow en `.github/workflows/ci.yml`. Corre en push/PR a `main`:
`format:check → lint → typecheck → test → build`.

---

## Despliegue (Netlify)

El sitio está pensado para Netlify. La configuración de build está en `netlify.toml`.

### Primer despliegue

1. **Crea el sitio en Netlify** (UI o CLI):
   ```bash
   npx netlify-cli init     # solo la primera vez, te guía
   ```
2. **Conecta el repo** `lehcimhdz/legado-zupremo` (build command y publish dir los lee de `netlify.toml`).
3. Si vas a desplegar manualmente:
   ```bash
   npm run build
   npx netlify-cli deploy --prod --dir=dist
   ```
4. **Actualiza los badges** de README:
   - Reemplaza `REPLACE_WITH_SITE_ID` y `REPLACE_WITH_SITE_SLUG` con los reales que devuelve Netlify.

### Variables de entorno en Netlify

Setea en _Site settings → Environment variables_ las que necesites. Mínimo recomendado para producción:

```
VITE_SITE_URL          = https://legadozupremo.mx
VITE_BOOKING_EMAIL     = booking@legadozupremo.mx
VITE_WHATSAPP_NUMBER   = 521XXXXXXXXXX   # solo dígitos, con código país
```

Sin `VITE_WHATSAPP_NUMBER` el botón flotante y el CTA de WhatsApp en Booking/Footer no se renderizan (evita enlaces muertos).

---

## Licencia

ISC. Ver [`LICENSE`](./LICENSE).
