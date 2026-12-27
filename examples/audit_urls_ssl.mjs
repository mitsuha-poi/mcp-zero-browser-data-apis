/**
 * Example: Audit URLs & sitemaps for broken links, redirect chains, SSL cert expiry, DNS & SEO tags.
 * Usage: APIFY_TOKEN=apify_api_xxx node examples/audit_urls_ssl.mjs
 */
const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Please set APIFY_TOKEN');

const res = await fetch(
  `https://api.apify.com/v2/acts/mitsuha-poi~url-status-ssl-sitemap-auditor/run-sync-get-dataset-items?token=${token}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      urls: ['http://stripe.com', 'https://linear.app'],
      sitemaps: ['https://linear.app'],
      maxUrlsPerSitemap: 5,
      checkSsl: true,
      checkDns: true,
      checkSeoTags: true,
    }),
  },
);

const items = await res.json();
for (const r of items) {
  console.log(`[${r.statusCode}] ${r.url} -> ${r.finalUrl} | redir=${r.redirectCount} | sslDays=${r.sslDaysRemaining} | issues=${r.issues.join(', ') || 'none'}`);
}
