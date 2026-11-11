# Google Analytics Setup Guide for tonygb.com

## 📊 Overview
This guide covers complete Google Analytics 4 (GA4) setup for your portfolio site at **https://tonygb.com**, including integration with Google Search Console and event tracking.

---

## 🚀 Step 1: Create Google Analytics Account

### If you don't have Google Analytics yet:

1. Go to **https://analytics.google.com**
2. Click **"Start measuring"** (blue button)
3. Create a new account with:
   - Account name: `tonygb.com Portfolio`
   - Property name: `tonygb.com`
   - Reporting timezone: Your timezone
   - Currency: USD (or your preference)
4. Accept the terms and create

### If you already have GA4:
- Just note your **Measurement ID** (looks like: `G-XXXXXXXXXX`)

---

## 📍 Step 2: Get Your Measurement ID

1. In Google Analytics, go to **Admin** (gear icon, bottom-left)
2. In the left column, click **Property** > **Data Streams**
3. Click your website stream
4. Find your **Measurement ID** (starts with `G-`)
5. **Copy this ID** - you'll need it next

Example: `G-XXXXXXXXXX`

---

## 🔧 Step 3: Add GA4 Tracking to Your Site

### Option A: Update Environment Variables (Recommended)

1. Go to your repository settings on GitHub
2. Navigate to **Settings** > **Secrets and variables** > **Actions**
3. Click **New repository secret**
4. Add:
   - Name: `GOOGLE_ANALYTICS_ID`
   - Value: `G-XXXXXXXXXX` (your Measurement ID)
5. Click **Add secret**

### Option B: Direct Implementation

If you prefer direct implementation, the tracking code is already integrated in:
- **File**: `src/_includes/layouts/base.njk`
- **Line**: Around line 65-75

The code uses the `GOOGLE_ANALYTICS_ID` environment variable if available, otherwise it can be hardcoded.

### Update package.json (if using env variable):

```json
{
  "scripts": {
    "build": "GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX eleventy && node scripts/generate-seo-files.js"
  }
}
```

---

## 🔗 Step 4: Connect to Google Search Console

This is crucial for better data insights:

1. In Google Analytics, go to **Admin** > **Data Streams**
2. Click your website stream
3. Scroll down to **Google Search Console link**
4. Click **Link and connect**
5. Select your **https://tonygb.com** property
6. Confirm the connection

**Result**: GA4 will now receive data from Google Search Console (impressions, clicks, avg position)

---

## ✅ Step 5: Verify Tracking is Working

### Real-time Check (Immediate):

1. In Google Analytics, go to **Reports** > **Real-time**
2. Open your website in a new tab: https://tonygb.com
3. You should see **1 active user** in Real-time after 2-3 seconds
4. Click around the site for 30 seconds
5. Check different pages appear in the report

**Success**: If you see activity, tracking is working! ✓

### Wait 24 Hours:

Google Analytics needs ~24 hours to collect initial data.

---

## 🎯 Step 6: Create Custom Events (Optional but Recommended)

### Events to Track:

1. **CV Download**
2. **Contact Form Submission**
3. **Project Click**
4. **Email Click**
5. **External Link Click**

### Implementation Example:

Add to your JavaScript (for each event):

```javascript
// Track CV download
document.querySelectorAll('a[href*="cv"]').forEach(link => {
  link.addEventListener('click', () => {
    gtag('event', 'cv_download', {
      'event_category': 'engagement',
      'event_label': 'cv_file'
    });
  });
});

// Track contact form submission
document.getElementById('contact-form')?.addEventListener('submit', () => {
  gtag('event', 'contact_form_submit', {
    'event_category': 'conversion',
    'event_label': 'contact_form'
  });
});

// Track external links
document.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.addEventListener('click', () => {
    gtag('event', 'external_link_click', {
      'event_category': 'outbound',
      'event_label': link.href
    });
  });
});
```

---

## 📈 Step 7: Set Up Key Metrics & Dashboard

### Important Metrics to Monitor:

1. **Users**: Total unique visitors
2. **Sessions**: Visits to your site
3. **Session Duration**: Average time spent
4. **Bounce Rate**: % of single-page sessions
5. **Conversion Rate**: CV downloads, contact submissions
6. **Top Pages**: Most visited pages
7. **Top Traffic Sources**: Where visitors come from
8. **Devices**: Desktop vs Mobile vs Tablet

### Create a Custom Dashboard:

1. In Google Analytics, go to **Dashboards**
2. Click **Create** > **New dashboard**
3. Name it: `Monthly Performance Overview`
4. Add cards for:
   - Users (last 30 days)
   - Sessions by source
   - Top pages by views
   - Bounce rate by page
   - Device category breakdown
   - Geographic distribution

---

## 🔔 Step 8: Set Up Alerts

### Create Email Alerts:

1. In Google Analytics, go to **Admin** > **Notifications**
2. Click **Create notification**
3. Set up alerts for:

**Alert 1: High Traffic Spike**
- Condition: Users goes above 100 in a day
- Alert me: Daily
- Email to: your email

**Alert 2: Low Traffic Warning**
- Condition: Users goes below 20 in a day
- Alert me: When triggered
- Email to: your email

**Alert 3: High Bounce Rate**
- Condition: Bounce rate goes above 60%
- Alert me: Daily
- Email to: your email

---

## 📊 Step 9: Link to Search Console Data

### In Google Search Console:

1. Go to **https://search.google.com/search-console**
2. Select your property
3. Go to **Linked accounts** (left menu)
4. Link to your Google Analytics property
5. This enables **performance insights** based on actual search data

### View Search Console Data in GA4:

1. In Google Analytics, go to **Reports** > **Acquisition** > **Google Search Console**
2. You'll see:
   - Queries bringing traffic
   - Click-through rates
   - Average positions

---

## 🌐 Step 10: Multilingual Tracking (EN/ES)

### Track Language Preferences:

Add to `base.njk`:

```javascript
gtag('set', {
  'language': document.documentElement.lang || 'en'
});
```

### View Language-Based Reports:

1. In Google Analytics, go to **Reports** > **User**
2. Add dimension: **Language**
3. See how many visitors from EN vs ES versions

---

## 🛠️ Troubleshooting Analytics

### Problem: "No data after 24 hours"

**Solutions:**
1. Check Measurement ID is correct
2. Clear browser cache and cookies
3. Visit site in incognito/private window
4. Wait another 24 hours (GA can be slow initially)
5. Check in Real-time while visiting the site

### Problem: "Search Console data not showing in GA4"

**Solutions:**
1. Verify Search Console link is active
2. Wait 24-48 hours for data sync
3. Ensure both properties are verified
4. Check no filters are hiding data

### Problem: "Different visitor counts vs GSC"

**Normal**: GA4 and GSC count differently
- GA4: Only tracked sessions
- GSC: All search impressions and clicks
- Both numbers are correct for their purpose

---

## 📋 Implementation Checklist

- [ ] Google Analytics 4 account created
- [ ] Measurement ID obtained (`G-XXXXXXXXXX`)
- [ ] Measurement ID added to GitHub Secrets
- [ ] Tracking code in base.njk (already done)
- [ ] Site deployed with tracking code
- [ ] Real-time check performed (1 active user visible)
- [ ] Google Search Console linked to GA4
- [ ] Custom events configured (optional)
- [ ] Custom dashboard created
- [ ] Alert notifications set up
- [ ] Email alerts configured
- [ ] Language tracking enabled
- [ ] 24 hours passed for initial data collection

---

## 🔑 Important IDs & URLs

| Item | Value |
|------|-------|
| Google Analytics | https://analytics.google.com |
| Measurement ID | G-XXXXXXXXXX |
| Property | https://tonygb.com |
| GSC Link | https://search.google.com/search-console |
| Real-time Report | Analytics > Reports > Real-time |
| Custom Dashboard | Analytics > Dashboards > Monthly Performance |

---

## ⏱️ Timeline

| Step | Time Required | Deadline |
|------|---------------|----------|
| Account creation | 5 min | Day 1 |
| Add Measurement ID | 5 min | Day 1 |
| Connect Search Console | 5 min | Day 1 |
| Deploy tracking code | 5 min | Day 1 |
| Real-time verification | 2 min | Day 1 |
| Initial data review | 5 min | Day 2 |
| Dashboard creation | 10 min | Day 2 |
| Alerts setup | 10 min | Day 2 |
| Custom events (optional) | 20 min | Day 3 |
| Full data collection | 24 hours | Day 2 |
| Start monitoring | - | Week 2 |

---

## 📚 Additional Resources

- **GA4 Setup**: https://support.google.com/analytics/answer/9304153
- **GSC Connection**: https://support.google.com/analytics/answer/9212670
- **Event Tracking**: https://support.google.com/analytics/answer/9321638
- **Goals & Conversions**: https://support.google.com/analytics/answer/12966437

---

## 🎯 Next Steps

1. Create GA4 account today
2. Get Measurement ID
3. Add to GitHub Secrets or base.njk
4. Deploy new build
5. Verify with real-time check
6. Wait 24 hours for data
7. Create dashboard and alerts
8. Begin monitoring (see Monthly Monitoring Procedures guide)

---

**Date Created:** 11/11/2026  
**Version:** 1.0  
**Status:** Ready for Production
