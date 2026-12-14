const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://www.kairaperfumes.in';
const TODAY = new Date().toISOString().split('T')[0];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const routes = [
  {
    loc: `${SITE_URL}/`,
    changefreq: 'daily',
    priority: '1.0',
    image: `${SITE_URL}/og-image.jpg`,
    caption: 'KAIRA Perfumes - 35% Pure Oil Luxury Perfumes and Haute Parfumerie Store in Puthanathani, Kerala',
  },
];

function buildSitemapXml() {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`;

  for (const r of routes) {
    const safeCaption = escapeXml(r.caption);
    xml += `  <url>
    <loc>${escapeXml(r.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
    <image:image>
      <image:loc>${escapeXml(r.image)}</image:loc>
      <image:title>${safeCaption}</image:title>
      <image:caption>${safeCaption}</image:caption>
    </image:image>
  </url>
`;
  }

  xml += `</urlset>\n`;
  return xml;
}

function main() {
  const dest = path.join(__dirname, '..', 'public', 'sitemap.xml');
  const xml = buildSitemapXml();
  fs.writeFileSync(dest, xml, 'utf8');
  console.log(`✓ sitemap.xml generated successfully at ${dest} with ${routes.length} canonical URL!`);
}

main();
