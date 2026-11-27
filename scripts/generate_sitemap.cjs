const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://kairaperfumes.com';
const TODAY = new Date().toISOString().split('T')[0];

const products = [
  { title: 'Oud Roses', path: '#oud-roses', category: 'Floral & Rose', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/oud_roses.webp', caption: 'KAIRA Oud Roses 35% Pure Perfume Oil' },
  { title: 'Ahmed Al Maghribi - Marj', path: '#marj', category: 'Warm & Oriental', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/marj.webp', caption: 'KAIRA Ahmed Al Maghribi Marj 35% Pure Perfume Oil' },
  { title: 'Armaf - Club De Nuit Intense Man', path: '#club-de-nuit-intense-man', category: 'Woody & Leather', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/club_de_nuit_intense_man.webp', caption: 'KAIRA Club De Nuit Intense Man 35% Pure Perfume Oil' },
  { title: 'Royal Mirage', path: '#royal-mirage', category: 'Floral & Rose', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/royal_mirage.webp', caption: 'KAIRA Royal Mirage 35% Pure Perfume Oil' },
  { title: 'Armani Code Absolu', path: '#armani-code-absolu', category: 'Warm & Oriental', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/armani_code_absolu.webp', caption: 'KAIRA Armani Code Absolu 35% Pure Perfume Oil' },
  { title: 'One Million', path: '#one-million', category: 'Warm & Oriental', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/one_million.webp', caption: 'KAIRA One Million 35% Pure Perfume Oil' },
  { title: 'Gucci Flora', path: '#gucci-flora', category: 'Floral & Rose', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/gucci_flora.webp', caption: 'KAIRA Gucci Flora 35% Pure Perfume Oil' },
  { title: 'Lattafa Khamrah', path: '#lattafa-khamrah', category: 'Sweet & Gourmand', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/lattafa_khamrah.webp', caption: 'KAIRA Lattafa Khamrah 35% Pure Perfume Oil' },
  { title: 'Al Majed Oud Noir', path: '#al-majed-oud-noir', category: 'Woody & Leather', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/al_majed_oud_noir.webp', caption: 'KAIRA Al Majed Oud Noir 35% Pure Perfume Oil' },
  { title: 'Armani Stronger With You Absolutely', path: '#stronger-with-you-absolutely', category: 'Sweet & Gourmand', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/stronger_with_you_absolutely.webp', caption: 'KAIRA Stronger With You Absolutely 35% Pure Perfume Oil' },
  { title: 'Gissah Akoya', path: '#gissah-akoya', category: 'Sweet & Gourmand', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/gissah_akoya.webp', caption: 'KAIRA Gissah Akoya 35% Pure Perfume Oil' },
  { title: 'Bleu de Chanel', path: '#bleu-de-chanel', category: 'Fresh & Aromatic', price: '599', changefreq: 'weekly', priority: '0.9', image: 'https://kairaperfumes.com/assets/bleu_de_chanel.webp', caption: 'KAIRA Bleu de Chanel 35% Pure Perfume Oil' }
];

const staticRoutes = [
  {
    loc: `${DOMAIN}/`,
    changefreq: 'daily',
    priority: '1.0',
    image: `${DOMAIN}/og-image.jpg`,
    caption: 'KAIRA Perfumes - 35% Pure Oil Luxury Perfumes & Arabian Bakhoor'
  },
  {
    loc: `${DOMAIN}/#all-products`,
    changefreq: 'daily',
    priority: '0.9',
    image: `${DOMAIN}/og-image.jpg`,
    caption: 'KAIRA Perfumes - All Fragrances & Haute Parfumerie Collection'
  },
  {
    loc: `${DOMAIN}/#nature-remembers`,
    changefreq: 'weekly',
    priority: '0.8',
    image: `${DOMAIN}/og-image.jpg`,
    caption: 'KAIRA Perfumes - Fragrance Notes Breakdown & Olfactory Pyramid'
  },
  {
    loc: `${DOMAIN}/#stories-in-scent`,
    changefreq: 'weekly',
    priority: '0.8',
    image: `${DOMAIN}/og-image.jpg`,
    caption: 'KAIRA Perfumes - Fragrance Guides, Stories & Scent Journal'
  },
  {
    loc: `${DOMAIN}/#founder-story`,
    changefreq: 'monthly',
    priority: '0.7',
    image: `${DOMAIN}/og-image.jpg`,
    caption: 'Meet Sirajudheen - Founder & Master Perfumer at KAIRA Perfumes'
  },
  {
    loc: `${DOMAIN}/#boutique-map`,
    changefreq: 'monthly',
    priority: '0.8',
    image: `${DOMAIN}/og-image.jpg`,
    caption: 'KAIRA Perfumes Boutique Store Location - Puthanathani, Kerala'
  }
];

function buildSitemapXml() {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`;

  // Static core routes
  for (const r of staticRoutes) {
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

  // Product routes
  for (const p of products) {
    xml += `  <url>
    <loc>${DOMAIN}/${p.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
    <image:image>
      <image:loc>${p.image}</image:loc>
      <image:title>${p.caption}</image:title>
      <image:caption>${p.caption}</image:caption>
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
  console.log(`✓ sitemap.xml generated successfully at ${dest} with ${staticRoutes.length + products.length} URLs!`);
}

main();

