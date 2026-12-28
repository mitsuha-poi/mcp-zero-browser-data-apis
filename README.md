# Zero-Browser Data APIs & MCP Starter Kit

[![Apify Store](https://img.shields.io/badge/Apify_Store-5_Live_Actors-00A86B?style=flat-square)](https://apify.com/mitsuha-poi)
[![MCP Ready](https://img.shields.io/badge/MCP-Claude_%7C_Cursor_%7C_n8n-1D4ED8?style=flat-square)](https://mcp.apify.com)
[![Dev.to Article](https://img.shields.io/badge/Dev.to-Architecture_Writeup-0A0A0A?style=flat-square)](https://dev.to/mitsuha-poi/how-i-built-5-zero-browser-data-apis-mcp-tools-running-at-00001-00002run-1i3d)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate?style=flat-square)](LICENSE)

Ready-to-run **Model Context Protocol (MCP)**, **Node.js**, and **Python** examples for 5 ultra-fast, **zero-browser** data APIs on Apify Store.

Every tool runs purely on official public JSON endpoints, native DNS/TLS handshakes, and clean HTTP parsing — delivering **~$0.0001–$0.0002 platform cost per run**, clean LLM-ready JSON schemas, and **$0 charge on empty or failed runs**.

---

## Included Data APIs (All Live & MCP-Ready)

| # | Tool | What It Solves | Example | Apify Store |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Universal ATS & Career Site Jobs API** | Real-time open jobs across **9 public ATS platforms** (Greenhouse, Ashby, Lever, SmartRecruiters, Workable, Recruitee, BreezyHR, Personio, Pinpoint) with domain auto-detection, built-in **155 verified tech/AI/SaaS boards (25,000+ live roles)** & salary parsing | [`ats_jobs.mjs`](examples/ats_jobs.mjs) | [Try on Apify →](https://apify.com/mitsuha-poi/universal-ats-jobs-api) |
| **2** | **Website Contact, Tech Stack & Email Hygiene API** | Multi-page business emails, phones, 9 social networks, 55+ tech stack fingerprints & live DNS MX/SPF/DMARC deliverability in **one flat event** | [`enrich_domains.py`](examples/enrich_domains.py) | [Try on Apify →](https://apify.com/mitsuha-poi/website-contact-tech-enricher) |
| **3** | **Bulk URL Status, Broken Links, SSL & Sitemap Audit API** | Full HTTP redirect chains, 404 broken links, nested/gzipped sitemap expansion, native TLS certificate expiry days, DNS & SEO tags | [`audit_urls_ssl.mjs`](examples/audit_urls_ssl.mjs) | [Try on Apify →](https://apify.com/mitsuha-poi/url-status-ssl-sitemap-auditor) |
| **4** | **PDF & Web Page to Clean LLM Markdown & RAG Chunks** | Serverless PDF (arXiv, reports, manuals) & web docs conversion to token-efficient Markdown with overlapping RAG chunks | [`pdf_to_markdown.py`](examples/pdf_to_markdown.py) | [Try on Apify →](https://apify.com/mitsuha-poi/pdf-web-to-llm-markdown) |
| **5** | **Substack, RSS, Atom & Podcast Feed Intelligence API** | Clean full-text newsletter posts, Substack likes/comments/paywall flags, auto RSS/Atom discovery & podcast audio feeds | [`substack_rss.mjs`](examples/substack_rss.mjs) | [Try on Apify →](https://apify.com/mitsuha-poi/substack-rss-newsletter-api) |

---

## 1. Connect All 5 Tools to Claude Desktop / Cursor / Windsurf (MCP)

Copy [`mcp_config.json`](mcp_config.json) into your MCP client settings and replace `YOUR_APIFY_TOKEN` with your [Apify Personal API Token](https://console.apify.com/account/integrations):

```json
{
  "mcpServers": {
    "apify": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/sse?actors=mitsuha-poi/universal-ats-jobs-api,mitsuha-poi/website-contact-tech-enricher,mitsuha-poi/url-status-ssl-sitemap-auditor,mitsuha-poi/pdf-web-to-llm-markdown,mitsuha-poi/substack-rss-newsletter-api"
      ],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Example AI Agent Prompts
- *"Find remote ML engineer roles at Stripe, Anthropic, and OpenAI with salary ranges."*
- *"Enrich posthog.com and linear.app — return contact emails, tech stack, and check if they use Google Workspace or Microsoft 365."*
- *"Audit linear.app's sitemap for broken links, redirect chains, and SSL certificate expiry days."*
- *"Convert `https://arxiv.org/pdf/1706.03762` into 2,000-character RAG chunks."*
- *"Fetch the latest posts from One Useful Thing and Hacker News RSS about AI agents."*

---

## 2. Run the Node.js & Python Examples Locally

No third-party SDKs required — every example uses standard built-in HTTP libraries (`fetch` / `urllib`).

```bash
export APIFY_TOKEN="apify_api_..."

node examples/ats_jobs.mjs
python3 examples/enrich_domains.py
node examples/audit_urls_ssl.mjs
python3 examples/pdf_to_markdown.py
node examples/substack_rss.mjs
```

---

## 3. Use in n8n / Make / Zapier

All 5 Actors work natively with the official **Apify node** in n8n, Make, and Zapier — or via a single HTTP POST request to:

```text
https://api.apify.com/v2/acts/mitsuha-poi~<actor-name>/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN
```

## License

MIT
