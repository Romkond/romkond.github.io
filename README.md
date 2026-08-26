# romkond.github.io

Personal site for **Roman Kondrashov**: a one-page CV and portfolio, published as a GitHub user site at [https://romkond.github.io/](https://romkond.github.io/).

The page is static HTML/CSS/JS (`index.html`, `css/`, `js/`, `assets/`). Crawling is blocked (`robots.txt` and a `noindex` meta tag) until the content is ready to be public.

There is **no Contact section and no email / LinkedIn** on the page. The live URL is meant to be used on Upwork, which does not allow linking to pages that list personal contact details. Hero buttons are numbered in-page anchors only (`#work`, `#experience`, `#stack`, `#about`).

## Page structure

| Section | Anchor | Purpose |
|---|---|---|
| **Hero** | `#top` | Name, title (Senior MarTech & AI Engineer), tagline, SEO-to-agents line, location / work authorization. CTAs: 01 View work, 02 Experience, 03 Stack, 04 About. Snapshot stats for H1 2026. |
| **Work** | `#work` | The portfolio. Selected 2026 work, not a dump of every ticket. |
| **Experience** | `#experience` | Career timeline (Aspose / Boatize → Onely → Bookmate → earlier SEO). |
| **Stack** | `#stack` | How the work is done: systems, agents/engineering, marketing domain, plus a few proof points. |
| **About** | `#about` | Positioning pitch (AI automation + SEO/analytics background), then 2026 proof and guardrails; work authorization, languages, education. |

## Work subsections

Work is the main block. It splits into three subsections:

1. **Projects** (`#projects`) — high-level surfaces from H1 2026 (sites, ticketing, agents, one ads analysis). Each card is 1–2 sentences plus tags. Project tags can jump into the matching task filter.
2. **Selected tasks** (`#tasks`) — concrete pieces of work, grouped by *type* (Measurement, Agents / MCP, CMS workflows, Paid media, Integration), not by product name. The collapsed row is the task title only. Expand for the product/date line, then Context / Problem / What I did / Outcome.
3. **GitHub Snapshot** (`#github`) — static snapshot of the logged-in `rokonv` profile (avatar, status, achievements, boatize org hovercard, contribution heatmap and August 2026 activity). **Go to the profile** links to [github.com/rokonv](https://github.com/rokonv). No link to github.com/Romkond. On small screens the heatmap scrolls inside the snapshot so the page itself does not.

Nav: Work, Experience, Stack, About. Theme toggle (light/dark) sits in the header. No Contact item — see Upwork note above.

## Preview locally

From this folder (not a parent directory — CSS/JS are relative):

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8765/](http://127.0.0.1:8765/). Stop with `Ctrl+C`.

Port **8765** is intentional: on this machine **8080** is already taken by Apache (`httpd`), so `http://127.0.0.1:8080/` shows Apache’s stub instead of this site.


