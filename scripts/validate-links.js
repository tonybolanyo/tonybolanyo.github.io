#!/usr/bin/env node

/**
 * Link Validator Script
 * Checks for broken internal links in the generated site
 */

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const SITE_DIR = path.join(__dirname, '../_site');
const BASE_URL = 'https://tonygb.com';

class LinkValidator {
  constructor() {
    this.errors = [];
    this.warnings = [];
    this.checkedPages = new Set();
    this.existingPaths = new Set();
  }

  // Scan the _site directory to find all existing paths
  scanExistingPaths(dir = SITE_DIR, basePath = '') {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const urlPath = path.join(basePath, entry.name).replace(/\\/g, '/');
      
      if (entry.isDirectory()) {
        // Add directory path
        this.existingPaths.add(`/${urlPath}/`);
        this.scanExistingPaths(fullPath, urlPath);
      } else if (entry.isFile()) {
        if (entry.name === 'index.html') {
          // index.html maps to directory path
          this.existingPaths.add(basePath === '' ? '/' : `/${basePath}/`);
        } else if (entry.name.endsWith('.html')) {
          // Regular HTML file
          const fileName = entry.name.replace('.html', '');
          this.existingPaths.add(`/${urlPath}`);
          this.existingPaths.add(`/${path.join(basePath, fileName)}/`);
        } else {
          // Other files (CSS, JS, images, etc.)
          this.existingPaths.add(`/${urlPath}`);
        }
      }
    }
  }

  // Extract and validate links from an HTML file
  validateLinksInFile(filePath, urlPath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    // Find all links
    const links = document.querySelectorAll('a[href]');
    
    for (const link of links) {
      const href = link.getAttribute('href');
      this.validateLink(href, urlPath, filePath);
    }
  }

  // Validate a single link
  validateLink(href, sourcePage, sourceFile) {
    // Skip external links, mailto, tel, and hash-only links
    if (!href || 
        href.startsWith('http://') || 
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('#')) {
      return;
    }

    // Clean the href (remove hash fragments)
    const cleanHref = href.split('#')[0];
    if (!cleanHref) return; // Hash-only link
    
    // Normalize the path
    let targetPath = cleanHref;
    if (!targetPath.startsWith('/')) {
      // Relative link - convert to absolute
      targetPath = path.posix.join(path.posix.dirname(sourcePage), targetPath);
    }
    
    // Ensure trailing slash for directory paths
    if (!targetPath.includes('.') && !targetPath.endsWith('/')) {
      targetPath += '/';
    }

    // Check if the target exists
    if (!this.existingPaths.has(targetPath)) {
      this.errors.push({
        type: 'broken-link',
        source: sourcePage,
        sourceFile: sourceFile,
        target: targetPath,
        href: href,
        message: `Broken link: "${href}" points to non-existent "${targetPath}"`
      });
    }
  }

  // Main validation function
  async validate() {
    console.log('🔍 Starting link validation...');
    
    // First, scan for all existing paths
    console.log('📂 Scanning site structure...');
    this.scanExistingPaths();
    console.log(`   Found ${this.existingPaths.size} existing paths`);
    
    // Then validate links in all HTML files
    console.log('🔗 Validating links...');
    this.validateHTMLFiles();
    
    // Report results
    this.reportResults();
    
    return this.errors.length === 0;
  }

  // Recursively validate all HTML files
  validateHTMLFiles(dir = SITE_DIR, basePath = '') {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const urlPath = path.join(basePath, entry.name).replace(/\\/g, '/');
      
      if (entry.isDirectory()) {
        this.validateHTMLFiles(fullPath, urlPath);
      } else if (entry.name.endsWith('.html')) {
        const pageUrl = entry.name === 'index.html' 
          ? (basePath === '' ? '/' : `/${basePath}/`)
          : `/${urlPath}`;
        
        this.validateLinksInFile(fullPath, pageUrl);
        this.checkedPages.add(pageUrl);
      }
    }
  }

  // Report validation results
  reportResults() {
    console.log(`\n📊 Validation Results:`);
    console.log(`   Checked ${this.checkedPages.size} pages`);
    console.log(`   Found ${this.errors.length} errors`);
    console.log(`   Found ${this.warnings.length} warnings`);
    
    if (this.errors.length > 0) {
      console.log('\n❌ ERRORS:');
      for (const error of this.errors) {
        console.log(`   ${error.source}: ${error.message}`);
      }
    }
    
    if (this.warnings.length > 0) {
      console.log('\n⚠️  WARNINGS:');
      for (const warning of this.warnings) {
        console.log(`   ${warning.source}: ${warning.message}`);
      }
    }
    
    if (this.errors.length === 0 && this.warnings.length === 0) {
      console.log('\n✅ All links are valid!');
    }
  }
}

// Run the validator
async function main() {
  try {
    const validator = new LinkValidator();
    const isValid = await validator.validate();
    
    if (!isValid) {
      console.log('\n💥 Link validation failed!');
      process.exit(1);
    }
    
    console.log('\n🎉 Link validation passed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during validation:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = LinkValidator;