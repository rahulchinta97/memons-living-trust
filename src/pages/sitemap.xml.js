import { communities } from '../data/communities.js';

// Generated from communities.js — adding a community adds its URLs here too.
export function GET({ site }) {
  const staticPaths = ['', 'communities', 'availability', 'contact', 'apply'];
  const communityPaths = communities.flatMap((c) => [
    `communities/${c.slug}`,
    `communities/${c.slug}/units`,
  ]);

  const urls = [...staticPaths, ...communityPaths].map((p) => {
    const loc = new URL(p, site).href;
    const priority = p === '' ? '1.0' : p === 'availability' ? '0.9' : '0.7';
    return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
