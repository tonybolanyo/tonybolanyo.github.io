#!/usr/bin/env node

/**
 * SEO Files Generator & Sitemap Validator
 * Generates robots.txt and validates Eleventy-generated sitemap.xml and sitemap_index.xml.
 * Preserves Eleventy's dynamic sitemap.xml (from src/sitemap.njk) instead of overwriting it.
 */

const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://tonygb.com';
const OUTPUT_DIR = '_site';

// Fallback routes (only used if Eleventy did not generate _site/sitemap.xml)
const ROUTES = [
  { url: '/', changefreq: 'weekly', priority: '1.0', lang: 'en' },
  { url: '/es/', changefreq: 'weekly', priority: '0.95', lang: 'es' },
  { url: '/cv/', changefreq: 'monthly', priority: '0.9', lang: 'en' },
  { url: '/es/cv/', changefreq: 'monthly', priority: '0.9', lang: 'es' },
  { url: '/projects/', changefreq: 'monthly', priority: '0.8', lang: 'en' },
  { url: '/es/proyectos/', changefreq: 'monthly', priority: '0.8', lang: 'es' },
  { url: '/contact/', changefreq: 'monthly', priority: '0.7', lang: 'en' },
  { url: '/es/contacto/', changefreq: 'monthly', priority: '0.7', lang: 'es' },
];

const ALTERNATES = {
  '/': { en: '/', es: '/es/' },
  '/es/': { en: '/', es: '/es/' },
  '/cv/': { en: '/cv/', es: '/es/cv/' },
  '/es/cv/': { en: '/cv/', es: '/es/cv/' },
  '/projects/': { en: '/projects/', es: '/es/proyectos/' },
  '/es/proyectos/': { en: '/projects/', es: '/es/proyectos/' },
  '/contact/': { en: '/contact/', es: '/es/contacto/' },
  '/es/contacto/': { en: '/contact/', es: '/es/contacto/' },
};

/**
 * Generate robots.txt
 */
function generateRobotsTxt() {
  const timestamp = new Date().toISOString();
  return `# robots.txt for ${SITE_URL}
# Generated: ${timestamp}

# Allow all bots to crawl the entire site (including /cancionero/)
User-agent: *
Allow: /

# Disallow repository / build paths
Disallow: /.git/
Disallow: /.github/
Disallow: /node_modules/
Disallow: /scripts/
Disallow: /.eleventy.js
Disallow: /package.json
Disallow: /package-lock.json
Disallow: /_site/

# Crawl-delay for bots that respect it
User-agent: Bingbot
Allow: /
Crawl-delay: 2

User-agent: Slurp
Allow: /
Crawl-delay: 2

# Sitemap index (references main site and /cancionero/ sitemaps)
Sitemap: ${SITE_URL}/sitemap_index.xml
`;
}

/**
 * Fallback sitemap.xml generator (used only if Eleventy didn't already build _site/sitemap.xml)
 */
function generateSitemapXml() {
  const lastmod = new Date().toISOString().split('T')[0];

  const urls = ROUTES.map((route) => {
    const alternates = ALTERNATES[route.url] || {};
    let altTags = '';

    if (alternates.en) {
      altTags += `    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${alternates.en}" />\n`;
    }
    if (alternates.es) {
      altTags += `    <xhtml:link rel="alternate" hreflang="es" href="${SITE_URL}${alternates.es}" />\n`;
    }
    if (alternates.en) {
      altTags += `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${alternates.en}" />\n`;
    }

    return `  <url>
    <loc>${SITE_URL}${route.url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
${altTags}  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

/**
 * Validate generated sitemap_index.xml and sitemap.xml
 */
function validateSitemaps() {
  const indexPath = path.join(OUTPUT_DIR, 'sitemap_index.xml');
  const sitemapPath = path.join(OUTPUT_DIR, 'sitemap.xml');

  if (!fs.existsSync(indexPath)) {
    throw new Error(`Missing ${indexPath}`);
  }
  if (!fs.existsSync(sitemapPath)) {
    throw new Error(`Missing ${sitemapPath}`);
  }

  const indexXml = fs.readFileSync(indexPath, 'utf8').trim();
  if (!indexXml.startsWith('<?xml version="1.0"') || !indexXml.includes('<sitemapindex')) {
    throw new Error('sitemap_index.xml is missing XML declaration or <sitemapindex> root');
  }
  const expectedIndexLocs = [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/cancionero/sitemap.xml`];
  for (const loc of expectedIndexLocs) {
    if (!indexXml.includes(`<loc>${loc}</loc>`)) {
      throw new Error(`sitemap_index.xml is missing expected <loc>${loc}</loc>`);
    }
  }

  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8').trim();
  if (!sitemapXml.startsWith('<?xml version="1.0"') || !sitemapXml.includes('<urlset')) {
    throw new Error('sitemap.xml is missing XML declaration or <urlset> root');
  }

  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locMatches.length === 0) {
    throw new Error('sitemap.xml contains 0 URLs');
  }
  const uniqueLocs = new Set(locMatches);
  if (uniqueLocs.size !== locMatches.length) {
    throw new Error('sitemap.xml contains duplicate <loc> entries');
  }
  for (const loc of locMatches) {
    if (!loc.startsWith(`${SITE_URL}/`)) {
      throw new Error(`Invalid sitemap URL domain/prefix: ${loc}`);
    }
    const relPath = loc.slice(SITE_URL.length);
    const expectedFile = relPath === '/'
      ? path.join(OUTPUT_DIR, 'index.html')
      : path.join(OUTPUT_DIR, relPath.replace(/^\/|\/$/g, ''), 'index.html');
    if (!fs.existsSync(expectedFile)) {
      throw new Error(`Sitemap URL ${loc} has no corresponding HTML file at ${expectedFile}`);
    }
  }

  console.log(`✓ Validated sitemap_index.xml (references ${expectedIndexLocs.length} sitemaps)`);
  console.log(`✓ Validated sitemap.xml (${locMatches.length} unique URLs, all resolving to HTML files)`);
}

/**
 * Write / verify SEO files on disk
 */
function writeFiles() {
  try {
    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    // Write robots.txt
    const robotsPath = path.join(OUTPUT_DIR, 'robots.txt');
    fs.writeFileSync(robotsPath, generateRobotsTxt(), 'utf8');
    console.log(`✓ Generated: ${robotsPath}`);

    // Preserve Eleventy's dynamic sitemap.xml if it was already built
    const sitemapPath = path.join(OUTPUT_DIR, 'sitemap.xml');
    if (fs.existsSync(sitemapPath)) {
      console.log(`✓ Preserved Eleventy-generated: ${sitemapPath}`);
    } else {
      fs.writeFileSync(sitemapPath, generateSitemapXml(), 'utf8');
      console.log(`✓ Generated fallback: ${sitemapPath}`);
    }

    if (fs.existsSync(path.join(OUTPUT_DIR, 'sitemap_index.xml'))) {
      validateSitemaps();
    }

    console.log('\n✓ SEO files processed and validated successfully!');
  } catch (error) {
    console.error('✗ Error generating/validating SEO files:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  writeFiles();
}

module.exports = { generateRobotsTxt, generateSitemapXml, validateSitemaps };
