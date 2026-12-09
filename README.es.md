# Matias Maher — Portfolio de Data Engineering

[English](README.md) · [Español](README.es.md) · [Portfolio](https://matiasmaher78.github.io/) · [GitHub](https://github.com/MatiasMaher78)

Data Engineer | ETL, integración, calidad de datos y automatización | Python · SQL | Sector automotriz · Ingeniería de datasets de Computer Vision

Diseño y construyo pipelines de datos y automatización de procesos con experiencia en el sector automotriz. Me hago cargo de requisitos, arquitectura, implementación, pruebas y entrega técnica. Estoy en Argentina y busco oportunidades remotas de Data Engineering. [Contacto](mailto:mahermatias@gmail.com).

## Proyectos

| Proyecto | Lo que construí y su alcance |
|---|---|
| [Automotive OEM Pricing ETL](https://matiasmaher78.github.io/automation/scripts/2026/01/23/precios-oem.html) | Construí un ETL Python/Pandas con curl_cffi, BeautifulSoup, filtrado P5/P95, caché y salidas XLSX/CSV recuperables: 250–300 productos semanales en unas cinco horas por lote. Los márgenes y la carga ERP corresponden al proceso humano posterior. |
| [Automotive OEM Validation Automation](https://matiasmaher78.github.io/automation/python/scraping/2026/01/21/validacion-oem.html) | Construí un flujo de verificación local de referencias con Python/Pandas/Playwright/OpenPyXL, automatización Excel/navegador, JSONL, CLI y lotes recuperables. Campañas: 4.907 y 2.132 filas; los resultados orientan revisión humana. |
| [Historical Sales & Data Quality Dashboard](https://matiasmaher78.github.io/powerbi/data-analysis/bi/2026/01/06/dashboard-ventas-historicas-2017-2032.html) | Construí y presenté un MVP Power BI con exportaciones Excel del ERP, Power Query, DAX y dimensiones desconectadas mediante TREATAS. Las fechas e importes públicos siguen siendo datos demo transformados. |
| [Vehicle Data Print — Automotive Homologation MVP](https://matiasmaher78.github.io/mvp/product/2025/06/05/mvp-homologaciones.html) | Construí de forma independiente el flujo de revisión/exportación: 97 campos y diez idiomas documentales. La validación con usuarios terminó y no continuó comercialmente. |
| [Autoparts Integrator & Dataset Factory](https://matiasmaher78.github.io/cv/automation/2026/07/28/autoparts-integrator.html) | Construí de forma independiente la asociación de fotos con inventario, con Dataset Factory como subsistema de datos y Computer Vision. Utilicé CVAT para anotación. Cerré desarrollo y evaluación el 3 de diciembre de 2026 y decidí no llevar esta versión a producción. El repositorio de código es privado. |

## Stack y demos públicas

Distingo el sistema empresarial de las dependencias necesarias para ejecutar su demo pública. Utilicé los siguientes stacks; cada caso explica la responsabilidad de sus herramientas.

- **Automotive OEM Pricing ETL:** Python · Pandas · curl_cffi · BeautifulSoup · HTTP Web Scraping · ETL · pytest · CLI · XLSX/CSV.
- **Automotive OEM Validation Automation:** Python · Pandas · Playwright · OpenPyXL · Excel Automation · Browser Automation · JSONL Logging · CLI · Batch Processing.
- **Historical Sales & Data Quality Dashboard:** Power BI · DAX · Power Query · Excel · Dimensional Modeling · Data Quality.

[Pricing demo](https://github.com/MatiasMaher78/oem-pricing-portfolio) · [OEM Validation demo](https://github.com/MatiasMaher78/oem-validation-portfolio) · [Vehicle Data Print](https://github.com/MatiasMaher78/vehicle-data-print-portfolio)

## Resultados de Autoparts

Materialicé 12.539 observaciones en 161 clases. Del replay de 499 fotos revisé 84: conservé 66 comparables y excluí 18. La cobertura retrospectiva de familia fue 17/66 frente a 18/66. Un ensayo local separado procesó 218 archivos fotográficos y generó 12 Excel con cero enlaces `UrlFotos`. Son alcances de evaluación distintos, sin validación comercial.

## Vista previa local

Utilizo Jekyll con Ruby/Bundler:

```bash
bundle check
bundle exec jekyll serve --future --host 127.0.0.1 --port 4000
```

http://127.0.0.1:4000/

## Tema y licencia

Utilizo [Beautiful Jekyll](https://github.com/daattali/beautiful-jekyll) de Dean Attali con licencia MIT. Consulta [LICENSE](LICENSE).
