# romkond.github.io

Personal site for **Roman Kondrashov**: a one-page CV and portfolio, published as a GitHub user site at [https://romkond.github.io/](https://romkond.github.io/).

The page is static HTML/CSS/JS (`index.html`, `css/`, `js/`, `assets/`). Crawling is blocked (`robots.txt` and a `noindex` meta tag) until the content is ready to be public.

## Page structure

| Section | Anchor | Purpose |
|---|---|---|
| **Hero** | `#top` | Name, title (Senior MarTech & AI Engineer), one-line positioning, location / work authorization, links to email, LinkedIn, GitHub. Snapshot stats for H1 2026. |
| **Work** | `#work` | The portfolio. Selected 2026 work, not a dump of every ticket. |
| **Experience** | `#experience` | Career timeline (Aspose / Boatize → Onely → Bookmate → earlier SEO). |
| **Stack** | `#stack` | How the work is done: systems, agents/engineering, marketing domain, plus a few proof points. |
| **About** | `#about` | Pivot narrative (SEO → MarTech / agents), languages, education. |
| **Contact** | `#contact` | Email, LinkedIn, GitHub. |

## Work subsections

Work is the main block. It splits into three subsections:

1. **Projects** (`#projects`) — high-level surfaces from H1 2026 (sites, ticketing, agents, one ads analysis). Each card is 1–2 sentences plus tags. Project tags can jump into the matching task filter.
2. **Selected tasks** (`#tasks`) — concrete pieces of work, grouped by *type* (Measurement, Agents / MCP, CMS workflows, Paid media, Integration), not by product name. Each row expands to Context / Problem / What I did / Outcome.
3. **GitHub** (`#github`) — orientation only. Most of the stack is private; this site is the public record.

Nav: Work, Experience, Stack, About, Contact. Theme toggle (light/dark) sits in the header.
