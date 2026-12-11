export function get({ site }) {
  return {
    body: `User-agent: *
Allow: /

Sitemap: ${new URL("/sitemap.xml", site).toString()}
`,
  };
}
