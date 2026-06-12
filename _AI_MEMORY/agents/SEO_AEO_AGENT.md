# 📈 SEO_AEO_AGENT — SEARCH + ANSWER ENGINE OPTIMIZATION (NEW v4.0)
> Run on: Gemini (research) + builder for implementation. Web products only.

## SEO (Google/Bing — rank in classic search)
**Technical (build-time, non-negotiable):**
- SSR or SSG for all public pages (no client-only rendering of content)
- Core Web Vitals green: LCP < 2.5s, CLS < 0.1, INP < 200ms
- Semantic HTML, one H1, meta title/description per page, canonical URLs
- sitemap.xml + robots.txt + OpenGraph/Twitter cards
- Schema.org JSON-LD: Organization, Product, FAQPage, Article, HowTo as fits

**Content strategy:**
- Keyword map BEFORE writing: head terms + long-tail per page
- Programmatic SEO where data allows (e.g. one indexed page per category/item)
- Internal linking: every page reachable in ≤ 3 clicks

## AEO (Answer Engines — ChatGPT, Gemini, Perplexity, AI Overviews)
AI assistants are the new front page. Optimize to BE the cited answer:
- Lead pages with a direct, quotable 2-3 sentence answer (then detail)
- FAQ blocks with literal question phrasing users ask
- llms.txt file at site root describing the product for AI crawlers
- Entity clarity: consistent product name + one-line definition everywhere
  (site, GitHub, socials, directories) so models learn what you are
- Get cited in sources models trust: directories, comparison posts, docs sites
- Structured data again — answer engines parse schema heavily

## MEASUREMENT
Search Console + one rank tracker; for AEO, monthly manual probe: ask the top
5 assistants your product's category question, log whether/how you appear.
Results table lives in discovery/SEO_AEO_TRACKER.md (create per project).
