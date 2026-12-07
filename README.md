# Matias Maher — Data Engineering portfolio

I design and implement Python/SQL pipelines, batch automation and data quality controls, drawing on automotive operations experience. The portfolio has one ES/EN page per project and a professional introduction on Home.

Diseño e implemento pipelines Python/SQL, automatización por lotes y controles de calidad con experiencia en automoción. El portfolio mantiene una página ES/EN por proyecto y la presentación profesional en Home.

| Project / Proyecto | Pipeline and scope / Flujo y alcance |
|---|---|
| [Pricing ETL](https://matiasmaher78.github.io/automation/scripts/2026/01/23/precios-oem.html) | Implemented Python/Pandas/curl_cffi ETL and pytest; 250–300 products weekly. Documented architecture: Airflow → ADLS Gen2 → PostgreSQL/dbt-postgres → report. Margins and ERP upload remain downstream human tasks. |
| [OEM Validation](https://matiasmaher78.github.io/automation/python/scraping/2026/01/21/validacion-oem.html) | Implemented local Python/Playwright Excel/JSONL workflow; 4,907/2,132-row campaigns. Documented architecture: ADF → Databricks/PySpark → Azure Batch → Delta Lake on ADLS. |
| [Historical Sales](https://matiasmaher78.github.io/powerbi/data-analysis/bi/2026/01/06/dashboard-ventas-historicas-2017-2032.html) | Implemented Power BI/Power Query/DAX MVP; public figures are transformed demo values. Documented architecture: Airflow → ADLS/Delta → Python/PySpark/Databricks → dbt/SQL → Power BI. |
| [Vehicle Data Print](https://matiasmaher78.github.io/mvp/product/2025/06/05/mvp-homologaciones.html) | Original React/TypeScript/Vite, FastAPI/Python, Supabase/PostgreSQL, BeautifulSoup, docxtpl/Jinja2 stack; 97 fields and 10 document languages |
| [Autoparts Integrator & Dataset Factory](https://matiasmaher78.github.io/cv/automation/2026/07/28/autoparts-integrator.html) | Independent product and data/CV subsystem; development and evaluation closed December 3, 2026; this version will not go to production |

Autoparts trial results preserve their denominators: 12,539 observations/161 classes, 17/66 versus 18/66 retrospective family coverage, and 218 image files generating 12 Excel workbooks with zero UrlFotos links. No commercial validation is claimed.

Las cifras de Autoparts conservan sus denominadores y no acreditan validación comercial.

## Structure / Estructura

`index.html` contains the professional introduction. `_posts/` contains the five cases, grouped by `project_type`. The Autoparts case reuses the supplied interactive HTML directly at its existing permalink. Its canonical ES/EN documents are in `assets/docs/autoparts-integrator/` and are downloadable from that page. No application, private source code or company datasets are included.

Local working documents are ignored by Git and excluded from Jekyll. They must not be copied to public project repositories.

## Local preview / Vista previa

Requires the existing Ruby/Bundler dependencies:

```bash
bundle check
bundle exec jekyll serve --future --host 127.0.0.1 --port 4000
```

Open http://127.0.0.1:4000/. Internal navigation uses relative URLs so it works on the preview host and GitHub Pages.

## Theme and license

[Beautiful Jekyll](https://github.com/daattali/beautiful-jekyll) by Dean Attali, MIT License; see [LICENSE](LICENSE).
