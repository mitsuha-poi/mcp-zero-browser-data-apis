"""
Example: Convert a PDF paper or web docs page into clean LLM Markdown & overlapping RAG chunks.
Usage: APIFY_TOKEN=apify_api_xxx python3 examples/pdf_to_markdown.py
"""
import json
import os
import urllib.request

token = os.environ.get("APIFY_TOKEN")
if not token:
    raise SystemExit("Please set APIFY_TOKEN")

url = f"https://api.apify.com/v2/acts/mitsuha-poi~pdf-web-to-llm-markdown/run-sync-get-dataset-items?token={token}"
payload = json.dumps({
    "urls": ["https://arxiv.org/pdf/1706.03762", "https://docs.apify.com/platform/actors"],
    "includePageMarkers": True,
    "enableRagChunking": True,
    "chunkSizeChars": 2000,
    "chunkOverlapChars": 200,
}).encode("utf-8")

req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
with urllib.request.urlopen(req, timeout=90) as resp:
    docs = json.loads(resp.read().decode("utf-8"))

for d in docs:
    print(f"- [{d['sourceType']}] {d['title']} | pages={d['pageCount']} | words={d['wordCount']} | estTokens={d['estimatedTokens']} | chunks={d['chunkCount']}")
