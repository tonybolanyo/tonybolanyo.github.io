# Fix for GitHub Pages Deployment Issue

## Problem Summary

The website at https://tonybolanyo.github.io is showing the README.md content instead of the expected Eleventy-built site because the GitHub Actions deployment workflow on the `main` branch is failing due to outdated action versions.

## Root Cause Analysis

1. **Main Branch Structure**: The `main` branch contains a modern Eleventy-based website with proper source structure in `src/` directory
2. **Deployment Failure**: The GitHub Actions workflow uses outdated action versions that are now deprecated
3. **Fallback Behavior**: When deployment fails, GitHub Pages serves the repository files directly, showing README.md instead of the built site

## Specific Issues Found

The workflow in `main` branch's `.github/workflows/deploy.yml` uses:
- `actions/upload-pages-artifact@v2` (should be v3)
- `actions/configure-pages@v3` (should be v5)  
- `actions/deploy-pages@v2` (should be v4)

## Solution

Update the GitHub Actions workflow file on the `main` branch with the corrected versions shown in this PR.

## Files Changed

- `.github/workflows/deploy.yml` - Updated to use current action versions and proper Eleventy build process
- `package.json` - Added for Eleventy dependencies (reference for main branch)
- `.eleventy.js` - Added Eleventy configuration (reference for main branch)

## How to Apply the Fix

1. The corrected workflow in this PR should be applied to the `main` branch
2. The `main` branch already has the correct Eleventy source structure 
3. Once applied, the next push to `main` will properly build and deploy the Eleventy site

## Expected Result

After applying this fix:
- https://tonybolanyo.github.io will show the proper Eleventy-built website
- The site will display the index page with blog posts instead of README content
- Future updates to the `main` branch will automatically deploy correctly