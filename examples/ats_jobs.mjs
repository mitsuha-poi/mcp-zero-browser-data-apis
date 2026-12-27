/**
 * Example: Fetch live remote AI/ML engineering jobs across Greenhouse, Ashby, and company domains.
 * Usage: APIFY_TOKEN=apify_api_xxx node examples/ats_jobs.mjs
 */
const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Please set APIFY_TOKEN');

const res = await fetch(
  `https://api.apify.com/v2/acts/mitsuha-poi~universal-ats-jobs-api/run-sync-get-dataset-items?token=${token}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      companies: ['greenhouse:anthropic', 'ashby:openai', 'stripe.com', 'workable:huggingface'],
      query: 'engineer, ml, ai',
      remoteOnly: true,
      maxJobs: 20,
    }),
  },
);

const jobs = await res.json();
console.log(`Fetched ${jobs.length} live remote roles:`);
for (const j of jobs.slice(0, 5)) {
  console.log(`- [${j.company}] ${j.title} (${j.location}) | ${j.salaryText || 'N/A'} | ${j.applyUrl}`);
}
