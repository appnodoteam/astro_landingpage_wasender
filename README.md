# WhaCloud · landing

Sitio de [whacloud.com](https://whacloud.com): API de WhatsApp Cloud oficial con chat
multiagente, un producto de [AppNodo](https://appnodo.com). Hecho con Astro y editable en
CloudCannon con Bookshop.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # genera dist/
```

- Contenido de cada página: `src/content/pages/*.md` (bloques `content_blocks`).
- Datos globales (SEO por defecto, navegación, footer, colores): `data/*.json`.
- Datos estructurados, Open Graph y canonical: `src/layouts/Layout.astro`.
- `public/_redirects` y `public/_headers` aplican en Cloudflare Pages / Netlify.
