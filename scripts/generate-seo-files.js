#!/usr/bin/env node

/**
 * SEO Files Generator
 * Automatically generates robots.txt and sitemap.xml for better search engine indexing
 * Runs after Eleventy build completes
 */

const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://tonygb.com';
const OUTPUT_DIR = '_site';

// Define all routes for the site
const ROUTES = [
  { url: '/', changefreq: 'weekly', priority: 1.0, lang: 'en' },
  { url: '/es/', changefreq: 'weekly', priority: 0.95, lang: 'es' },
  { url: '/cv/', changefreq: 'monthly', priority: 0.9, lang: 'en' },
  { url: '/es/cv/', changefreq: 'monthly', priority: 0.9, lang: 'es' },
  { url: '/projects/', changefreq: 'monthly', priority: 0.8, lang: 'en' },
  { url: '/es/proyectos/', changefreq: 'monthly', priority: 0.8, lang: 'es' },
  { url: '/contact/', changefreq: 'monthly', priority: 0.7, lang: 'en' },
  { url: '/es/contacto/', changefreq: 'monthly', priority: 0.7, lang: 'es' },
];

// Language alternate mappings
const ALTERNATES = {
  '/': { es: '/es/', en: '/' },
  '/es/': { en: '/', es: '/es/' },
  '/cv/': { es: '/es/cv/', en: '/cv/' },
  '/es/cv/': { en: '/cv/', es: '/es/cv/' },
  '/projects/': { es: '/es/proyectos/', en: '/projects/' },
  '/es/proyectos/': { en: '/projects/', es: '/es/proyectos/' },
  '/contact/': { es: '/es/contacto/', en: '/contact/' },
  '/es/contacto/': { en: '/contact/', es: '/es/contacto/' },
};

/**
 * Generate robots.txt
 */
function generateRobotsTxt() {
  const timestamp = new Date().toISOString();
  const content = `# robots.txt for ${SITE_URL}
# Generated: ${timestamp}
# This file helps search engines crawl and index your site

# Allow all bots to crawl the entire site
User-agent: *
Allow: /
Allow: /assets/
Allow: /cv/
Allow: /projects/
Allow: /contact/
Allow: /es/

# Disallow sensitive paths
Disallow: /.git/
Disallow: /.github/
Disallow: /node_modules/
Disallow: /scripts/
Disallow: /.eleventy.js
Disallow: /package.json
Disallow: /package-lock.json
Disallow: /_site/

# Crawl delay settings for specific search engines
User-agent: Googlebot
Allow: /
Crawl-delay: 1
Request-rate: 30/1s

User-agent: Bingbot
Allow: /
Crawl-delay: 2
Request-rate: 20/1s

User-agent: DuckDuckBot
Allow: /
Crawl-delay: 1

User-agent: Slurp
Allow: /
Crawl-delay: 2

# Sitemap locations
Sitemap: ${SITE_URL}/sitemap.xml

# Last updated: ${new Date().toLocaleString()}
`;
  return content;
}

/**
 * Generate sitemap.xml
 */
function generateSitemapXml() {
  const timestamp = new Date().toISOString();
  
  let urls = ROUTES.map(route => {
    const alternates = ALTERNATES[route.url] || {};
    let altTags = '';
    
    if (alternates.en && alternates.en !== route.url) {
      altTags += `    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${alternates.en}" />\n`;
    }
    if (alternates.es && alternates.es !== route.url) {
      altTags += `    <xhtml:link rel="alternate" hreflang="es" href="${SITE_URL}${alternates.es}" />\n`;
    }
    
    return `  <url>
    <loc>${SITE_URL}${route.url}</loc>
    <lastmod>${timestamp.split('T')[0]}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
${altTags}  </url>`;
  }).join('\n');

  const content = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
<!-- Generated: ${timestamp} -->
<!-- Sitemap for ${SITE_URL} -->
${urls}
</urlset>`;
  
  return content;
}

/**
 * Write files to disk
 */
function writeFiles() {
  try {
    // Ensure output directory exists
    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    // Write robots.txt
    const robotsPath = path.join(OUTPUT_DIR, 'robots.txt');
    const robotsContent = generateRobotsTxt();
    fs.writeFileSync(robotsPath, robotsContent, 'utf8');
    console.log(`✓ Generated: ${robotsPath}`);

    // Write sitemap.xml
    const sitemapPath = path.join(OUTPUT_DIR, 'sitemap.xml');
    const sitemapContent = generateSitemapXml();
    fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
    console.log(`✓ Generated: ${sitemapPath}`);

    console.log('\n✓ SEO files generated successfully!');
  } catch (error) {
    console.error('✗ Error generating SEO files:', error.message);
    process.exit(1);
  }
}

// Run the generator
if (require.main === module) {
  writeFiles();
}

module.exports = { generateRobotsTxt, generateSitemapXml };
