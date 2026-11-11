# Monthly Monitoring Procedures - SEO & Analytics

## 📋 Overview
This guide provides a complete monthly checklist for monitoring your site's SEO performance, organic search traffic, and user engagement metrics. Recommended: Dedicate 1-2 hours per month to this review.

---

## 📅 Monthly Calendar

| Week | Task | Time |
|------|------|------|
| Week 1 | Data collection begins | - |
| Week 2-3 | Initial review & optimization | 30-45 min |
| Week 4 | Final review & reporting | 30-45 min |

---

## 🎯 Week 1-2: Initial Performance Review

### 1.1 Google Search Console - Coverage & Indexation

**Time: 10 minutes**

#### Go to: https://search.google.com/search-console

1. Select property: **https://tonygb.com/**
2. Click **Coverage** (left menu)
3. Review status:

   | Status | Action | Goal |
   |--------|--------|------|
   | ✓ Valid | Review top pages | All pages should be here |
   | ⚠️ Valid with warnings | Investigate | Usually not blocking |
   | ❌ Excluded | Check reasons | Should be minimal |
   | 🚫 Error | Fix issues | Priority fix |

4. **Checklist:**
   - [ ] Total URLs > 20
   - [ ] Valid URLs > 90%
   - [ ] No critical errors
   - [ ] Sitemap sending data

#### Common Issues & Solutions:

| Issue | Cause | Solution |
|-------|-------|----------|
| Low indexation | New site/slow crawl | Wait 2-4 weeks |
| Duplicate URLs | hreflang misconfiguration | Check hreflang tags |
| Soft 404s | Missing pages removed | Update sitemap.xml |
| Server errors | Site down during crawl | Check uptime/logs |

---

### 1.2 Google Search Console - Sitemap Status

**Time: 5 minutes**

1. Click **Sitemaps** (left menu)
2. Review your sitemap:

   ```
   Sitemap URL: https://tonygb.com/sitemap.xml
   ```

3. Check:
   - [ ] Status: ✓ Success (last submitted date recent)
   - [ ] URLs submitted: Should be ~28
   - [ ] URLs indexed: Track month-over-month

4. **Expected Progression:**
   - Month 1: 50-70% indexed
   - Month 2: 75-90% indexed
   - Month 3+: 90-100% indexed

---

### 1.3 Google Search Console - Performance Data

**Time: 15 minutes**

1. Click **Performance** (left menu)
2. Set date range: **Last 28 days** (or "Previous month")
3. Review key metrics:

   ```
   ┌─────────────────────────────────────┐
   │ KEY METRICS TO TRACK                │
   ├─────────────────────────────────────┤
   │ Total Clicks: (organic traffic)     │
   │ Total Impressions: (SERP visibility)│
   │ Average CTR: (click rate %)         │
   │ Average Position: (ranking average) │
   └─────────────────────────────────────┘
   ```

4. **Analysis:**

   | Metric | Target | Action if Below |
   |--------|--------|-----------------|
   | CTR | > 3% | Improve title/meta |
   | Avg Position | < 30 | SEO optimization needed |
   | Impressions | > 50 | Target more keywords |
   | Clicks | > 5 | Better CTA in results |

5. **Top Performing Pages:**
   - Note which pages get most clicks
   - Analyze why (keywords, position, CTR)
   - Replicate success on other pages

6. **Queries Report:**
   - Click **Queries** tab
   - See top search terms bringing visitors
   - Identify content gaps
   - Plan new content around these keywords

---

### 1.4 Google Analytics - Overall Health

**Time: 10 minutes**

#### Go to: https://analytics.google.com

1. Select property: **tonygb.com**
2. Go to **Reports** > **Overview** (or your custom dashboard)
3. Set date range: **Last 28 days**
4. Review:

   ```
   Users:               Total unique visitors
   Sessions:            Total visits
   Avg Session Duration: Time spent on site
   Bounce Rate:         % single-page exits
   Conversion Rate:     Goals completed
   ```

5. **Month-over-Month Comparison:**
   - Compare with previous month
   - Calculate growth rate: `(This Month - Last Month) / Last Month × 100`
   - Target: > 20% monthly growth for new sites

6. **Traffic Sources:**
   - Organic Search: Should be growing
   - Direct: Regular visitors
   - Referral: Links from other sites
   - Social: If you share on social media

---

### 1.5 Google Analytics - Page Performance

**Time: 10 minutes**

1. Go to **Reports** > **Pages and screens**
2. Sort by **Views** (descending)
3. Analyze:

   | Page | Views | Avg Duration | Bounce Rate |
   |------|-------|--------------|-------------|
   | / | Highest | ? | Target: < 50% |
   | /cv | ? | ? | ? |
   | /projects | ? | ? | ? |

4. **Actions per page:**
   - High views, high bounce rate → Improve content/UX
   - Low views, low bounce → Good content, needs promotion
   - High views, high duration → Excellent content
   - Low views, low duration → Needs work

5. **Language Performance (if tracking):**
   - Go to **Reports** > **User** > Add dimension **Language**
   - Compare EN vs ES performance
   - Identify language-specific issues

---

### 1.6 Core Web Vitals (Performance)

**Time: 5 minutes**

1. In Google Search Console: **Experience** > **Core Web Vitals**
2. Check three metrics:

   | Metric | Good | Needs Work | Poor |
   |--------|------|-----------|------|
   | LCP (Load) | < 2.5s | 2.5-4s | > 4s |
   | FID (Interaction) | < 100ms | 100-300ms | > 300ms |
   | CLS (Stability) | < 0.1 | 0.1-0.25 | > 0.25 |

3. **Actions if below "Good":**
   - [ ] Optimize images (WebP format)
   - [ ] Reduce JavaScript
   - [ ] Enable caching
   - [ ] Use CDN
   - [ ] Contact hosting provider

---

## 📊 Week 2-3: Deep Analysis & Optimization

### 2.1 Keyword Research & Gap Analysis

**Time: 20 minutes**

#### Tools (all free):
- Google Search Console (GSC)
- Google Trends: https://trends.google.com
- Keyword Tool: https://keywordtool.io (free version)

#### Process:

1. **Review GSC Queries:**
   - Top 10 queries bringing traffic
   - Top 20 keywords you're ranking for
   - Note positions and CTR

2. **Identify Gaps:**
   - Keywords ranking at position 11-20 → Can optimize to top 10
   - Keywords with low CTR → Improve title/meta
   - Keywords with high impressions, low clicks → High opportunity

3. **Research New Keywords:**
   - Related to your top performing keywords
   - Check Google Trends for growing interest
   - Low competition, high volume = ideal

4. **Action Items:**
   - [ ] Create content for top 3 gap keywords
   - [ ] Update meta tags for 5 underperforming keywords
   - [ ] Add internal links to keyword-targeted pages

---

### 2.2 Competitor Analysis

**Time: 15 minutes**

#### Process:

1. **Identify Competitors:**
   - Search your target keywords in Google
   - Note top 5 sites appearing in results

2. **Analyze Their Content:**
   - What topics do they cover?
   - What keywords are they targeting?
   - Any gaps you can fill?

3. **Backlink Analysis:**
   - Use https://moz.com/link-explorer (free trial)
   - See where they get links from
   - Can you get links from similar sources?

4. **SEO Metrics:**
   - Domain authority (if available)
   - Number of pages
   - Content freshness

---

### 2.3 Content Performance Analysis

**Time: 15 minutes**

#### Engagement Metrics (from GA4):

1. Go to **Reports** > **Pages and screens**
2. For your top 3 pages, review:
   - Scroll depth: How far do users scroll?
   - Time on page: How long do they stay?
   - Exit rate: Where do they leave?

3. **Optimization Ideas:**
   - Low scroll depth → Content not engaging, move key info up
   - Low time → Too short or not relevant, expand
   - High exits on certain section → Fix that section

---

### 2.4 Technical SEO Audit

**Time: 15 minutes**

#### Check these regularly:

1. **Mobile Friendliness:**
   - https://search.google.com/test/mobile-friendly
   - Enter: https://tonygb.com
   - Should show: ✓ Mobile friendly

2. **Page Speed:**
   - https://pagespeed.web.dev
   - Enter: https://tonygb.com
   - Target score: > 75/100

3. **Broken Links:**
   - Check manually or use: https://www.brokenlinkcheck.com
   - Target: 0 broken links

4. **SSL Certificate:**
   - Site should show 🔒 (padlock)
   - Check in browser address bar

5. **robots.txt & sitemap.xml:**
   - https://tonygb.com/robots.txt → Should be valid
   - https://tonygb.com/sitemap.xml → Should be valid XML

---

## 📈 Week 3-4: Reporting & Planning

### 3.1 Create Monthly Report

**Time: 20 minutes**

#### Create a document with:

```markdown
# tonygb.com - Monthly SEO Report
## November 2026

### 📊 Key Metrics
- Users: XXX (↑XX% vs last month)
- Organic Clicks: XXX (↑XX% vs last month)
- Avg Position: XX.X (↓X.X vs last month = better)
- Indexed Pages: XXX

### 🎯 Top Pages
1. Homepage - XXX clicks
2. CV - XXX clicks
3. Projects - XXX clicks

### 🔍 Top Keywords
1. "keyword1" - Position: XX, Clicks: XX
2. "keyword2" - Position: XX, Clicks: XX
3. "keyword3" - Position: XX, Clicks: XX

### ✅ Wins This Month
- Achievement 1
- Achievement 2
- Achievement 3

### 🎯 Areas for Improvement
- Issue 1 (Action taken or planned)
- Issue 2 (Action taken or planned)

### 📋 Action Items for Next Month
- [ ] Action 1 (owner, deadline)
- [ ] Action 2 (owner, deadline)
- [ ] Action 3 (owner, deadline)
```

---

### 3.2 Optimization Priorities for Next Month

**Time: 15 minutes**

#### Create action plan:

| Priority | Action | Impact | Effort | Owner | Deadline |
|----------|--------|--------|--------|-------|----------|
| High | Improve meta tags for #1-5 keywords | High CTR increase | Low | You | Next week |
| High | Fix Core Web Vitals issues | Better ranking | Medium | You | 2 weeks |
| Medium | Create content for gap keywords | New traffic | High | You | Month end |
| Medium | Add internal links | Better crawl | Low | You | Week 2 |
| Low | Monitor brand mentions | Link opportunities | Low | You | Ongoing |

---

### 3.3 Update Documentation

**Time: 10 minutes**

1. Update this guide with any new procedures
2. Document any new tools you're using
3. Share report with stakeholders
4. Archive previous month's report

---

## 🔔 Automated Alerts & Monitoring

### Set Up These Alerts in Google Analytics:

1. **Traffic Drop Alert**
   - When: Users drop > 30% vs previous week
   - Action: Investigate for issues

2. **High Traffic Alert**
   - When: Users exceed 200 in a day
   - Action: Note what drove the spike

3. **Bounce Rate Alert**
   - When: Avg bounce rate > 65%
   - Action: Review page content

---

## 📅 Annual Calendar

| Month | Focus |
|-------|-------|
| Jan | Goal setting, baseline metrics |
| Feb-Mar | Content creation |
| Apr-May | Link building, technical optimization |
| Jun | Mid-year review, strategy adjustment |
| Jul-Aug | Content updates, gap analysis |
| Sep-Oct | Optimization push, new keywords |
| Nov-Dec | Year-end review, plan next year |

---

## 🎯 Success Metrics - 12-Month Targets

| Metric | Month 3 | Month 6 | Month 12 |
|--------|---------|---------|----------|
| Organic Users/Month | 50-100 | 150-300 | 500+ |
| Avg Position | < 30 | < 20 | < 10 |
| Indexed Pages | > 25 | 28+ | 28+ |
| Avg CTR | 1-2% | 2-4% | 4-6% |
| Monthly Clicks | 10-20 | 30-60 | 100+ |

---

## 📊 Monthly Checklist Template

```
═══════════════════════════════════════════════════════════════════
MONTHLY SEO MONITORING CHECKLIST - [MONTH/YEAR]
═══════════════════════════════════════════════════════════════════

📅 Date Completed: _______________
👤 Reviewer: _______________

WEEK 1-2: INITIAL REVIEW
─────────────────────────────────────────────────────────────────
Google Search Console:
  □ Coverage report reviewed
  □ Status: _____ Valid URLs, _____ Errors
  □ Sitemap status: ✓ Success
  □ URLs indexed: _____ (↑ or ↓ vs last month)

Google Analytics:
  □ Overall metrics reviewed
  □ Users: _____ (↑ or ↓ XX%)
  □ Organic clicks: _____ (↑ or ↓ XX%)
  □ Top 3 pages identified
  □ Bounce rate: ____% (Target: < 50%)

WEEK 2-3: DEEP ANALYSIS
─────────────────────────────────────────────────────────────────
Analysis:
  □ Top 10 keywords reviewed
  □ Keyword gaps identified: _____ opportunities
  □ Competitors analyzed
  □ Content performance reviewed
  □ Technical audit completed
  □ Core Web Vitals checked
  □ Performance score: _____/100

WEEK 3-4: REPORTING & PLANNING
─────────────────────────────────────────────────────────────────
Reporting:
  □ Monthly report created
  □ Key wins documented: _____ achievements
  □ Improvement areas identified: _____ issues
  □ Action items for next month: _____ items
  □ Report shared with stakeholders: Yes / No

NEXT MONTH PRIORITIES:
  1. _______________________________________________
  2. _______________________________________________
  3. _______________________________________________

═══════════════════════════════════════════════════════════════════
```

---

## 🚨 Quick Troubleshooting

### Problem: "No data in Google Analytics"
- [ ] Check Measurement ID is correct
- [ ] Verify tracking code in page source
- [ ] Wait 24 hours for data collection
- [ ] Test in Real-time mode

### Problem: "Indexation dropped"
- [ ] Check Google Search Console for errors
- [ ] Verify robots.txt not blocking
- [ ] Check for duplicate content
- [ ] Ensure site is responsive

### Problem: "Traffic dropped significantly"
- [ ] Check for algorithm updates (Google Search Status)
- [ ] Review Core Web Vitals
- [ ] Check for ranking drops
- [ ] Look for site issues (downtime, redirect loops)

---

## 📚 Useful Resources

| Resource | URL | Purpose |
|----------|-----|---------|
| Google Search Console | https://search.google.com/search-console | SEO insights |
| Google Analytics | https://analytics.google.com | Traffic analysis |
| Google Trends | https://trends.google.com | Keyword research |
| PageSpeed Insights | https://pagespeed.web.dev | Performance |
| Mobile Friendly Test | https://search.google.com/test/mobile-friendly | Mobile check |
| Google Status | https://www.google.com/appsstatus | Algorithm updates |

---

## ⏱️ Time Commitment Summary

| Task | Time | Frequency |
|------|------|-----------|
| Initial review | 45 min | Monthly |
| Deep analysis | 60 min | Monthly |
| Reporting | 20 min | Monthly |
| Optimization work | Variable | As needed |
| **Total/Month** | **2-3 hours** | **Recommended** |

---

## 🎯 Monthly Action Template

**Month:** ________________
**Period:** ________________ to ________________

**Three Wins from This Month:**
1. _________________________
2. _________________________
3. _________________________

**Top 3 Keywords Driving Traffic:**
1. _________________________ (Pos: ___, Clicks: ___)
2. _________________________ (Pos: ___, Clicks: ___)
3. _________________________ (Pos: ___, Clicks: ___)

**Next Month's Top 3 Priorities:**
1. _________________________
2. _________________________
3. _________________________

---

**Created:** 11/11/2026  
**Version:** 1.0  
**Last Updated:** 11/11/2026  
**Status:** Ready for Use
