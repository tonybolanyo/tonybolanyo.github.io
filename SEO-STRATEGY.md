# SEO Strategy & Implementation Guide

## Overview
This document outlines the SEO optimization strategy implemented for `https://tonygb.com` and `https://tonygb.com/cancionero`.

## 1. Core SEO Improvements

### 1.1 Meta Tags Enhancement
- **Canonical URLs**: Each page includes `<link rel="canonical">` to prevent duplicate content issues
- **hreflang Alternates**: Proper language alternates for EN/ES versions
- **Keywords**: Relevant keywords targeting the audience (Software Architect, Web Developer, etc.)
- **Robots Directives**: `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`
- **Open Graph Tags**: Enhanced OG tags for social media sharing
- **Twitter Cards**: Optimized for Twitter/X sharing with large image format

### 1.2 Structured Data (JSON-LD)
Implements Schema.org Person microformat with:
- Professional role and job title
- Skills and expertise areas
- Professional links (LinkedIn, GitHub, etc.)
- Contact information
- Work organization details

### 1.3 robots.txt Optimization
Features:
- Allow all bots by default for public content
- Specific crawl-delay settings per search engine:
  - Googlebot: 1 second delay
  - Bingbot: 2 second delay
  - DuckDuckBot: 1 second delay
  - Slurp (Yahoo): 2 second delay
- Blocks sensitive files and directories
- Dual sitemap references

### 1.4 sitemap.xml Enhancement
- Comprehensive URL coverage with all pages
- Proper priority hierarchy:
  - Home page: 1.0
  - Spanish homepage: 0.95
  - CV pages: 0.9
  - Projects pages: 0.8
  - Contact page: 0.7
- Appropriate change frequencies:
  - Home: weekly
  - CV/Projects: monthly
  - Contact: monthly
- hreflang annotations for language alternates
- Last modification dates (when available)

### 1.5 Language & International SEO
- Proper `lang` attribute on HTML elements
- hreflang alternates for all pages
- Separate language versions: `/` (EN) and `/es/` (ES)
- Consistent URL structure for language alternates

## 2. Technical SEO Checklist

✅ **Mobile Responsiveness**
- Viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5">`

✅ **Core Web Vitals**
- Fast CSS delivery (inline theme script to prevent FOUC)
- Optimized image loading
- Efficient JavaScript execution

✅ **Page Titles**
- Unique, descriptive titles with keyword targeting
- Format: `{Page Title} - {Author Name}`

✅ **Meta Descriptions**
- 150-160 characters (optimal for SERP display)
- Unique per page
- Includes relevant keywords

✅ **URL Structure**
- Clean, descriptive URLs
- Proper language prefixes (`/es/` for Spanish)
- Consistent structure across site

✅ **Internal Linking**
- Navigational structure with proper links
- Related content links across pages

✅ **Security & Performance**
- HTTPS enforced via GitHub Pages
- Cross-site security considerations
- Static site generation for optimal performance

## 3. Automated SEO File Generation

### Purpose
The `scripts/generate-seo-files.js` script automatically creates/updates SEO files during the build process.

### How It Works
```bash
npm run build              # Runs Eleventy + generates SEO files
npm run build:production   # Production build + SEO files
npm run generate:seo       # Generate SEO files only
```

### Generated Files
1. **robots.txt** - Instructions for search engine crawlers
2. **sitemap.xml** - Complete URL inventory with metadata

### What Gets Generated
- Current date/time stamps
- All configured routes with priority and frequency
- Proper hreflang alternates for multilingual content
- Search engine-specific crawl rules

## 4. Content Optimization

### Keyword Strategy
Primary keywords:
- Software Architect
- Web Developer
- Tech Lead
- Angular/JavaScript/Python/Node
- Cloud Computing
- OTT Platforms
- Full-stack Development

### Title Tag Optimization
- English version: "Tony Bolaño - Software Architect & Developer"
- Spanish version: "Tony Bolaño - Arquitecto de Software y Desarrollador"

### Meta Description Strategy
- Highlights professional expertise
- Includes key technologies and specializations
- Optimized for click-through rate (CTR)

### Content Structure
- H1 tags for main title (auto from page title)
- H2 tags for major sections
- Proper heading hierarchy
- Alt text for images

## 5. Local SEO Enhancement

### Business Information (Schema.org)
- Professional name: Tony Bolaño
- Location: Alguazas, Región de Murcia, España
- Contact email: tony@tonygb.com
- Employment: Tech Lead at Tyris Software

### Social Signals
- LinkedIn profile linked and structured
- GitHub profile linked
- Spotify artist profile linked
- Twitter/X handle included

## 6. Monitoring & Maintenance

### Google Search Console
1. Verify site ownership
2. Submit sitemap.xml
3. Monitor indexing status
4. Track impressions and clicks
5. Monitor Core Web Vitals

### Bing Webmaster Tools
1. Verify site ownership
2. Submit sitemap.xml
3. Monitor crawl statistics

### Regular Maintenance
- Update sitemap when adding new pages
- Monitor search rankings for target keywords
- Check for crawl errors
- Verify hreflang implementation
- Test robots.txt compliance

## 7. Performance Metrics to Track

### SEO KPIs
- Organic search traffic
- Keyword rankings for target terms
- Click-through rate (CTR) in SERPs
- Impressions in search results
- Pages indexed
- Crawl errors and issues

### Technical Metrics
- Page load time (Core Web Vitals)
- Mobile usability
- Structured data validation
- Mobile-friendliness score

## 8. Future Improvements

### Phase 2 (When adding content)
- Blog section with target keywords
- FAQ schema markup
- More detailed project descriptions
- Case studies and technical articles
- Breadcrumb navigation schema

### Phase 3 (Advanced SEO)
- Internal linking strategy based on keyword clusters
- Content silos for topic organization
- E-E-A-T signals (Experience, Expertise, Authoritativeness, Trustworthiness)
- Link building strategy
- Citation building in industry directories

## 9. File Locations

Key SEO files:
- `robots.txt` - Root directory (auto-generated in `_site/`)
- `sitemap.xml` - Root directory (auto-generated in `_site/`)
- `src/robots.txt` - Source template (manual edits if needed)
- `src/sitemap.njk` - Source template
- `scripts/generate-seo-files.js` - Generation script
- `.eleventy.js` - Build configuration

## 10. Building & Deployment

### Local Build
```bash
npm install
npm run build
# SEO files generated automatically
```

### Deployment
- Changes pushed to GitHub
- GitHub Actions workflow triggers
- Eleventy builds the site
- SEO files generated
- Site deployed to GitHub Pages
- Automatically available at https://tonygb.com

### Verification
After deployment, verify:
1. robots.txt accessible at https://tonygb.com/robots.txt
2. sitemap.xml accessible at https://tonygb.com/sitemap.xml
3. All URLs in sitemap return HTTP 200
4. hreflang annotations working correctly
5. Structured data validates (schema.org)

## 11. Cancionero Repository Integration

For the cancionero subdomain (https://tonygb.com/cancionero):
1. Implement same SEO structure
2. Create dedicated robots.txt with canonical URLs
3. Generate sitemap specific to cancionero content
4. Implement cross-domain canonical tags if needed
5. Use hreflang between main site and cancionero

---

**Last Updated**: 2024
**Maintained by**: SEO Automation Script
**Next Review**: Quarterly or when adding significant new content
