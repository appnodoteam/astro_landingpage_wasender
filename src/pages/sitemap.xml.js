import { getCollection } from "astro:content";

// Sitemap propio (sin dependencia): todas las páginas visibles e indexables.
export async function get({ site }) {
  const pages = await getCollection(
    "pages",
    ({ data }) => !data.hidden && !data.seo?.no_index
  );
  const urls = pages
    .map((page) => {
      const slug = page.slug.replace(/index$/, "");
      const path = slug ? `/${slug}/` : "/";
      return `  <url><loc>${new URL(path, site).toString()}</loc></url>`;
    })
    .sort()
    .join("\n");
  return {
    body: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
  };
}
