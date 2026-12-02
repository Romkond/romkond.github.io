# romkond.github.io

Personal site for **Roman Kondrashov**, published as a GitHub user site at [https://romkond.github.io/](https://romkond.github.io/).

Static HTML/CSS/JS. Crawling is blocked (`robots.txt` and a `noindex` meta tag) until a track is ready to be public. Portfolio pages have **no Contact section and no email / LinkedIn** (Upwork-safe).

## Tracks

| Path | Role |
|---|---|
| [`/technical-seo-engineer/`](https://romkond.github.io/technical-seo-engineer/) | Technical SEO Engineer (SEO + shipping / MCP); full cruise Selected tasks + GitHub Snapshot |)
| [`/technical-seo/`](https://romkond.github.io/technical-seo/) | Senior Technical SEO Specialist |
| [`/seo-lead/`](https://romkond.github.io/seo-lead/) | SEO Lead |
| [`/martech-ai-engineer/`](https://romkond.github.io/martech-ai-engineer/) | Senior MarTech & AI Engineer |
| `/` (`index.html`) | Stub only |

Shared assets: `css/styles.css`, `js/main.js`, `assets/`. Subfolder pages use root-relative `../` paths.

## Preview locally

From this folder:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8765/technical-seo-engineer/](http://127.0.0.1:8765/technical-seo-engineer/). Stop with `Ctrl+C`.

Port **8765** is intentional: on this machine **8080** is already taken by Apache.
