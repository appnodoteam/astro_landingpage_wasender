# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Qué es

Landing de **WhaCloud** (https://whacloud.com), producto de AppNodo: plataforma sobre la WhatsApp Cloud API oficial con chat multiagente y una API REST simple para integrar otros sistemas, con seguimiento, métricas y reportes. Nació de la plantilla "Sendit" de CloudCannon; el contenido demo (blog, login, signup, términos) ya se eliminó. Todo el texto está en español (`<html lang="es">`).

No inventes datos del producto (precios, límites, endpoints de la API, cifras). Marca de Meta: WhaCloud no es socio de Meta; "oficial" solo puede calificar a la API de Meta, nunca a WhaCloud, y el footer lleva el aviso de marcas (`data/footer.json` → `disclaimer`). El precio es por número de WhatsApp y vive en el bloque `pricing/calculator` de `src/content/pages/pricing.md` (`price_per_number`, tope `max`; pasado el tope se muestra el contacto con AppNodo); el marcado `SoftwareApplication` lo lee de ahí. El script de la calculadora está en `Layout.astro` (atributos `data-calc*`). Cobro: WhaCloud cobra por uso de la herramienta, nunca por mensaje; el consumo de WhatsApp lo paga cada cliente directo a Meta. Pagos en USD desde la mayoría de países: Visa/Mastercard (vía Recurrente) y PayPal; transferencia bancaria solo en Guatemala, mostrada con `data-geo="GT"` (el script de `Layout.astro` lee el país de `/cdn-cgi/trace` de Cloudflare; en local se prueba con `?pais=GT`). No hay prueba gratuita. Los datos de contacto y las páginas legales son los de appnodo.com (`data/site.json` → `publisher`).

## Comandos

```bash
npm install
npm run dev        # astro dev --host (expuesto en la red local)
npm run build      # build estático a dist/ (incluye sitemap.xml y robots.txt)
npm run preview
npm run prebuild:fetch-theme-color   # NO lo ejecuta `build` automáticamente; ver "Colores del tema"
npm run bookshop   # regenera los metadatos de componentes Bookshop para CloudCannon
```

No hay tests, linter ni formateador configurados. Astro es v2 (`astro ^2.4.5`): usar las APIs de Astro 2 (`getEntryBySlug`, `schema` en `defineCollection`, etc.).

## Arquitectura

**Las páginas son datos, no código.** Cada página en `src/content/pages/*.md` es solo frontmatter: un arreglo `content_blocks` donde cada elemento tiene un `_bookshop_name` y las props de ese componente. `src/pages/[...slug].astro` genera una ruta por página (`index` → `/`; las que tienen `hidden: true` se omiten) y la renderiza con `PageLayout.astro` → `src/shared/astro/page.jsx`.

**Resolución de componentes** (`src/shared/astro/page.jsx`): todos los `src/components/**/*.jsx` se importan por glob y se indexan por ruta, eliminando el último segmento si se repite: `components/home/hero/hero.jsx` → `home/hero`. Para agregar un bloque: crear `src/components/<sección>/<nombre>/<nombre>.jsx` (React, renderizado en servidor) junto con su `<nombre>.bookshop.yml` (spec/blueprint para el editor de CloudCannon) y referenciarlo como `_bookshop_name: <sección>/<nombre>` en el frontmatter de una página. Un `_bookshop_name` mal escrito rompe el build con un componente indefinido.

**Colección de contenido** (`src/content/config.ts`): solo `pages`. Cada página tiene `title` (se usa en el breadcrumb y como `<title>` "<title> | WhaCloud") y un objeto `seo` opcional; `seo.page_title` sobrescribe el `<title>` completo y `seo.no_index` la saca del sitemap y le quita el canonical.

**SEO**: `Layout.astro` genera title, description, canonical (con barra final), Open Graph/Twitter con URLs absolutas y un `@graph` JSON-LD (Organization de AppNodo por `@id`, WebSite, WebPage con BreadcrumbList y, en inicio/funciones/precios, `SoftwareApplication` con ofertas leídas de `pricing.md`). No se usa `FAQPage` (Google lo retiró). `src/pages/sitemap.xml.js`, `robots.txt.js` y `llms.txt.js` (resumen para buscadores generativos, lee el precio de `pricing.md`) son endpoints propios, sin dependencias. `featureList` del marcado sale de `site.json` y `sameAs` de las redes de `footer.json`.

**Analítica**: Matomo (sitio 20 en analytics.iimm.biz) se inyecta en `Layout.astro` solo en builds de producción (`import.meta.env.PROD`). El script en línea envía eventos `Contacto/WhatsApp`, `Contacto/Formulario` y `Registro/Ir al panel` para medir conversiones.

**Datos globales** en `data/*.json` (importados con `@data/*`): `site.json` (título, descripción e imagen SEO por defecto, `publisher` con los datos de AppNodo), `navigation.json`, `footer.json`, `theme.json`. El SEO de cada página sale del objeto `seo` de su frontmatter y, si falta, de `site.json`. La URL base canónica es `site` en `astro.config.mjs`.

**Estilos y JS**: SCSS en `src/styles/` (`theme.scss` importa los parciales de cada componente desde `styles/components/`). Solo Bootstrap (CSS y bundle JS con `defer`, para el menú móvil y el acordeón de FAQ) se carga desde `public/vendor/`. No se hidrata React en el cliente: la navegación es estática y el script en línea de `Layout.astro` maneja el menú fijo y el formulario de contacto (abre `wa.me` con el mensaje armado). Los íconos son SVG en línea (`src/components/icon.jsx`).

**Gotcha de Bookshop**: su plugin de Vite reescribe cada `.jsx` de `src/components` y falla ("Unexpected token") con subcomponentes JSX que reciben props como `size={28}`. Dentro de esos archivos llama a los ayudantes como función (`{Icon({ icon: "Check", size: 20 })}`) en vez de `<Icon … />`. Un componente sin props debe declararse `function X({})`.

**Colores del tema**: `fetch-theme-color.cjs` lee `data/theme.json` y reescribe en el mismo archivo las variables `$color-*` de `src/styles/_variables.scss`. CloudCannon lo ejecuta en `.cloudcannon/prebuild`; en local hay que correrlo a mano, y modifica un archivo versionado.

**Marca**: el logo y los colores son los de la app (repo `go_whacloud`, `web/src/components/Logo.tsx` y `web/src/index.css`). El logo es SVG en línea en `src/components/logo.jsx` (ícono con degradado + "Wha" y "Cloud"); el favicon es el `favicon.svg` de la app. Las capturas de `public/images/screens/app-*.webp` salen del modo mock de la app; la app sigue en desarrollo, así que los textos no se limitan a lo que ya muestra.

Alias de rutas (tsconfig): `@data/*`, `@components/*`, `@shared/*` (→ `src/shared/astro/*`), `@layouts/*`.

## CMS

El sitio se edita en CloudCannon con edición visual en vivo de Bookshop (`cloudcannon.config.yml`, `.cloudcannon/`, y `schemas/` como plantillas para páginas y posts nuevos). Al cambiar las props de un componente, actualizar también su `*.bookshop.yml`, y conservar el atributo `bookshop:live` de `PageLayout`.

## Git

Git Flow: ramas `feature/*` desde `develop`; se libera con ramas `release/v0.0.NN` que se fusionan en `master`. El sitio en producción se compila desde `master` (Cloudflare) con `npm run build`, sin correr el script de colores, así que `_variables.scss` y `data/theme.json` deben coincidir. El remoto también tiene una rama `main` (origin/HEAD) que quedó de la plantilla original.
