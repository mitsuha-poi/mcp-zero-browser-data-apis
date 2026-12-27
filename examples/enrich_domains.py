"""
Example: Enrich company domains with contacts, 55+ tech stack signatures, and live DNS MX/SPF/DMARC hygiene.
Usage: APIFY_TOKEN=apify_api_xxx python3 examples/enrich_domains.py
"""
import json
import os
import urllib.request

token = os.environ.get("APIFY_TOKEN")
if not token:
    raise SystemExit("Please set APIFY_TOKEN")

url = f"https://api.apify.com/v2/acts/mitsuha-poi~website-contact-tech-enricher/run-sync-get-dataset-items?token={token}"
payload = json.dumps({
    "websites": ["stripe.com", "linear.app", "posthog.com"],
    "maxPagesPerDomain": 4,
    "checkDnsHygiene": True,
    "detectTechStack": True,
}).encode("utf-8")

req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
with urllib.request.urlopen(req, timeout=60) as resp:
    items = json.loads(resp.read().decode("utf-8"))

for it in items:
    print(f"- {it['domain']} | emails={it.get('emails')} | provider={it.get('emailProvider')} | tech={it.get('technologies')}")
