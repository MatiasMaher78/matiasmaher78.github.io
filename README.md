# Matias Maher — Data Engineering portfolio

[English](README.md) · [Español](README.es.md) · [Portfolio](https://matiasmaher78.github.io/) · [GitHub](https://github.com/MatiasMaher78)

Data Engineer | ETL, Data Integration, Data Quality & Automation | Python · SQL | Automotive domain · Computer Vision Dataset Engineering

I design and build data pipelines and business-process automation, drawing on my automotive operations experience. I own requirements, architecture, implementation, testing and technical handovers. I am based in Argentina and seeking remote Data Engineering opportunities. [Contact me](mailto:mahermatias@gmail.com).

## Projects

| Project | What I built and its scope |
|---|---|
| [Automotive OEM Pricing ETL](https://matiasmaher78.github.io/automation/scripts/2026/01/23/precios-oem.html) | I built a Python/Pandas pricing ETL with curl_cffi, BeautifulSoup, P5/P95 filtering, caching and recoverable XLSX/CSV output; 250–300 products weekly in about five hours per batch. Commercial margins and ERP upload remain human tasks. |
| [Automotive OEM Validation Automation](https://matiasmaher78.github.io/automation/python/scraping/2026/01/21/validacion-oem.html) | I built local Python/Pandas/Playwright/OpenPyXL reference screening with Excel/browser automation, JSONL logging, CLI and resumable batches. Campaigns: 4,907 and 2,132 rows; search results support human review. |
| [Historical Sales & Data Quality Dashboard](https://matiasmaher78.github.io/powerbi/data-analysis/bi/2026/01/06/dashboard-ventas-historicas-2017-2032.html) | I built and presented a Power BI MVP using ERP Excel exports, Power Query, DAX and disconnected dimensions with TREATAS. Public dates and financial values remain transformed demo data. |
| [Vehicle Data Print — Automotive Homologation MVP](https://matiasmaher78.github.io/mvp/product/2025/06/05/mvp-homologaciones.html) | I independently built the review/export workflow: 97 fields and ten document languages. Real-user validation completed; commercial use did not continue. |
| [Autoparts Integrator & Dataset Factory](https://matiasmaher78.github.io/cv/automation/2026/07/28/autoparts-integrator.html) | I independently built assisted photo-to-inventory matching, with Dataset Factory as its data and Computer Vision subsystem. I used CVAT for annotation. I closed development and evaluation on December 3, 2026 and decided not to put this version into production. My source repository is private. |

## Stack and public demos

I distinguish the enterprise system from the dependencies needed to run its public demo. I used the following stacks; each case explains the responsibilities of its tools.

- **Automotive OEM Pricing ETL:** Python · Pandas · curl_cffi · BeautifulSoup · HTTP Web Scraping · ETL · pytest · CLI · XLSX/CSV.
- **Automotive OEM Validation Automation:** Python · Pandas · Playwright · OpenPyXL · Excel Automation · Browser Automation · JSONL Logging · CLI · Batch Processing.
- **Historical Sales & Data Quality Dashboard:** Power BI · DAX · Power Query · Excel · Dimensional Modeling · Data Quality.

[Pricing demo](https://github.com/MatiasMaher78/oem-pricing-portfolio) · [OEM Validation demo](https://github.com/MatiasMaher78/oem-validation-portfolio) · [Vehicle Data Print](https://github.com/MatiasMaher78/vehicle-data-print-portfolio)

## Autoparts results

I materialized 12,539 observations across 161 classes. From the 499-photo replay, I reviewed 84, retained 66 comparable cases and excluded 18. Retrospective family coverage was 17/66 versus 18/66. A separate local trial processed 218 image files and generated 12 Excel workbooks with zero `UrlFotos` links. These are separate evaluation scopes, without commercial validation.

## Local preview

I use Jekyll with Ruby/Bundler:

```bash
bundle check
bundle exec jekyll serve --future --host 127.0.0.1 --port 4000
```

http://127.0.0.1:4000/

## Theme and license

I use [Beautiful Jekyll](https://github.com/daattali/beautiful-jekyll) by Dean Attali under the MIT License. See [LICENSE](LICENSE).
