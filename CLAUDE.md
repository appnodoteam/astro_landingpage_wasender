# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Qué es

Landing de marketing de **WhaCloud** (API para enviar mensajes de WhatsApp, https://whacloud.com), construida sobre la plantilla "Sendit" de CloudCannon para Astro. Los textos del sitio están en español (`<html lang="es">`); todavía queda bastante contenido de demostración en inglés de la plantilla original (posts del blog, algunos blueprints de componentes).

## Comandos

```bash
npm install
npm run dev        # astro dev --host (expuesto en la red local)
npm run build      # build estático a dist/
npm run preview
npm run prebuild:fetch-theme-color   # NO lo ejecuta `build` automáticamente; ver "Colores del tema"
npm run bookshop   # regenera los metadatos de componentes Bookshop para CloudCannon
```

No hay tests, linter ni formateador configurados. Astro es v2 (`astro ^2.4.5`): usar las APIs de Astro 2 (`getEntryBySlug`, `schema` en `defineCollection`, etc.).

## Arquitectura

**Las páginas son datos, no código.** Cada página en `src/content/pages/*.md` es solo frontmatter: un arreglo `content_blocks` donde cada elemento tiene un `_bookshop_name` y las props de ese componente. `src/pages/[...slug].astro` genera una ruta por página (`index` → `/`; las que tienen `hidden: true` se omiten) y la renderiza con `PageLayout.astro` → `src/shared/astro/page.jsx`.

**Resolución de componentes** (`src/shared/astro/page.jsx`): todos los `src/components/**/*.jsx` se importan por glob y se indexan por ruta, eliminando el último segmento si se repite: `components/home/hero/hero.jsx` → `home/hero`. Para agregar un bloque: crear `src/components/<sección>/<nombre>/<nombre>.jsx` (React, renderizado en servidor) junto con su `<nombre>.bookshop.yml` (spec/blueprint para el editor de CloudCannon) y referenciarlo como `_bookshop_name: <sección>/<nombre>` en el frontmatter de una página. Un `_bookshop_name` mal escrito rompe el build con un componente indefinido.

**Colecciones de contenido** (`src/content/config.ts`): `pages` es la unión de un esquema de página normal (requiere `content_blocks`) y `paginated_collection` (p. ej. `blog.md`, que aporta `page_size` y título a `src/pages/blog/[...page].astro` y `tags/[tag]/[...page].astro`). Los posts del `blog` están en `src/content/blog/`. `src/pages/feed.xml.js` genera el RSS.

**Datos globales** en `data/*.json` (importados con `@data/*`): `site.json` (título del sitio, descripción/imagen SEO por defecto, usados en `Layout.astro`), `navigation.json`, `footer.json`, `company.json`, `theme.json`. El SEO de cada página sale del objeto `seo` de su frontmatter y, si falta, de `site.json`. La URL base canónica es `site` en `astro.config.mjs`.

**Estilos y JS**: SCSS en `src/styles/` (`theme.scss` importa los parciales de cada componente desde `styles/components/`). Bootstrap, Phosphor Icons, jQuery, CountUp y Magnific Popup se cargan como archivos estáticos desde `public/vendor/` en `Layout.astro`, junto con `public/js/script.js`; no vienen de npm.

**Colores del tema**: `fetch-theme-color.cjs` lee `data/theme.json` y reescribe en el mismo archivo las variables `$color-*` de `src/styles/_variables.scss`. CloudCannon lo ejecuta en `.cloudcannon/prebuild`; en local hay que correrlo a mano, y modifica un archivo versionado.

Alias de rutas (tsconfig): `@data/*`, `@components/*`, `@shared/*` (→ `src/shared/astro/*`), `@layouts/*`.

## CMS

El sitio se edita en CloudCannon con edición visual en vivo de Bookshop (`cloudcannon.config.yml`, `.cloudcannon/`, y `schemas/` como plantillas para páginas y posts nuevos). Al cambiar las props de un componente, actualizar también su `*.bookshop.yml`, y conservar el atributo `bookshop:live` de `PageLayout`.

## Git

Git Flow: se trabaja en `develop` y se libera con ramas `release/v0.0.NN` que se fusionan en `master`. El remoto también tiene una rama `main` (origin/HEAD) que quedó de la plantilla original.
