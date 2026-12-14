const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://shahulhamd456.github.io/Kairaperfumes';
const TODAY = new Date().toISOString().split('T')[0];

const routes = [
  {
    loc: `${SITE_URL}/`,
    changefreq: 'daily',
    priority: '1.0',
    image: `${SITE_URL}/og-image.jpg`,
    caption: 'KAIRA Perfumes - 35% Pure Oil Luxury Perfumes & Haute Parfumerie Store in Puthanathani, Kerala',
  },
];

function buildSitemapXml() {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`;

  for (const r of routes) {
    xml += `  <url>
    <loc>${r.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
    <image:image>
      <image:loc>${r.image}</image:loc>
      <image:title>${r.caption}</image:title>
      <image:caption>${r.caption}</image:caption>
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
