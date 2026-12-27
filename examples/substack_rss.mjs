/**
 * Example: Extract clean Substack posts (with likes/comments/paywall flags) and RSS feeds.
 * Usage: APIFY_TOKEN=apify_api_xxx node examples/substack_rss.mjs
 */
const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Please set APIFY_TOKEN');

const res = await fetch(
  `https://api.apify.com/v2/acts/mitsuha-poi~substack-rss-newsletter-api/run-sync-get-dataset-items?token=${token}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sources: ['https://www.oneusefulthing.org', 'https://hnrss.org/frontpage'],
      maxItemsPerSource: 5,
      includeFullContent: true,
    }),
  },
);

const articles = await res.json();
for (const a of articles) {
  console.log(`- [${a.publication}] ${a.title} | likes=${a.likesCount ?? '-'} | paywalled=${a.isPaywalled} | ${a.url}`);
}
