---
layout: post
title: Automotive OEM Pricing ETL
date: 2026-01-23 12:00:00 -0300
categories:
- automation
- scripts
project_type: automation
image: /assets/img/thumb.png
tags:
- Python
- Pandas
- curl_cffi
- BeautifulSoup
- HTTP Web Scraping
- ETL
- pytest
- CLI
- XLSX/CSV
subtitle: I built a Python OEM pricing ETL with HTTP extraction, quality filters, caching and recoverable batches that deliver XLSX/CSV for commercial review.
share-description: I built a Python OEM pricing ETL with HTTP extraction, quality filters, caching and recoverable batches that deliver XLSX/CSV for commercial review.
bilingual: true
title-es: Automotive OEM Pricing ETL
header-summary: Automation / Scripts
header-summary-es: Automatización / Scripts
subtitle-es: Construí un ETL de precios OEM en Python con extracción HTTP, filtros de calidad, caché y lotes recuperables que entregan XLSX/CSV para revisión comercial.
excerpt: I built a Python OEM pricing ETL with HTTP extraction, quality filters, caching and recoverable batches that deliver XLSX/CSV for commercial review.
permalink: /automation/scripts/2026/01/23/precios-oem.html
stack-key: pricing
---

{% include portfolio-language.html %}

<section id="content-en" lang="en" data-portfolio-lang="en" markdown="1">

I designed, implemented and maintained the original Python OEM pricing ETL, bringing outsourced weekly execution in-house. I owned requirements, extraction, data quality rules, recovery and operational documentation.



<figure class="architecture"><img src="{{ '/assets/img/architecture/pricing-original-en.svg' | relative_url }}" alt="Workflow I built"><figcaption>Workflow I built</figcaption></figure>
<details class="technical-details" markdown="1">
<summary>Explore architecture, decisions and results</summary>

The pricing batches I ran processed **250–300 products per week**.

## Pipeline and technical decisions

I processed CSV/XLSX/XLS batches, preserved part IDs and OEM references, normalized queries and retrieved listings over HTTP with curl_cffi. I moved from browser automation to HTTP to reduce execution overhead. I parsed HTML with BeautifulSoup, filtered titles for relevance and applied P5/P95 percentiles before calculating the documented market-price range excluding VAT.



`Units` means valid matching listings, not stock or sales. I retained unmatched products for review without assigning an automatic price. The commercial team calculated margins, obtained management approval and loaded prices into the ERP.

I added persistent TTL caching, controlled retries, an availability check, checkpoints, logs, a CLI and automated tests. I retained CSV output as a fallback for XLSX export failures. These decisions supported recovery of long batches and recurring delivery.

## Results and continuity

The original system processed **250–300 products per week in approximately five hours per batch**. I removed the execution dependency on a contractor whose unavailability could delay delivery by **one or two days**. I handed over the pipeline in **October 2026**, operational, documented and tested; I confirmed in my handover documentation that it remained in weekly use as an internal service. These figures belong to the original Python system.

**Stack:** Python · Pandas · curl_cffi · BeautifulSoup · HTTP Web Scraping · ETL · pytest · CLI · XLSX/CSV.

## Public evidence

The [sanitized core on GitHub](https://github.com/MatiasMaher78/oem-pricing-portfolio) uses Books to Scrape. It retains extraction, parsing, percentiles, caching and fixture-based tests; it excludes real OEM input, relevance, `Units`, checkpoints, the availability check and CSV fallback from the private system.


### Original system screenshots

![ETL input; references and IDs altered]({{ '/assets/img/projects/precios-oem/input-precios-oem.png' | relative_url }})

![Structured output; references and IDs altered]({{ '/assets/img/projects/precios-oem/output-precios-oem.png' | relative_url }})


</details>

</section>

<section id="content-es" lang="es" data-portfolio-lang="es" markdown="1">

Diseñé, implementé y mantuve el ETL OEM original en Python, convirtiendo una ejecución semanal externalizada en un proceso interno. Me hice cargo de requisitos, extracción, reglas de calidad, recuperación y documentación operativa.



<figure class="architecture"><img src="{{ '/assets/img/architecture/pricing-original-es.svg' | relative_url }}" alt="Flujo que construí"><figcaption>Flujo que construí</figcaption></figure>
<details class="technical-details" markdown="1">
<summary>Ver arquitectura, decisiones y resultados</summary>

Los lotes de precios que procesaba incluían **250–300 productos por semana**.

## Pipeline y decisiones técnicas

Procesaba lotes CSV/XLSX/XLS, conservaba los identificadores de pieza y OEM, normalizaba las consultas y recuperaba anuncios mediante HTTP con curl_cffi. Migré de la automatización con navegador a peticiones HTTP para reducir la carga de ejecución. Parseaba HTML con BeautifulSoup, filtraba títulos por relevancia y aplicaba percentiles P5/P95 antes de calcular el rango de precios de mercado, sin IVA.



`Units` representa anuncios válidos con coincidencia, no stock ni ventas. Mantuve los productos sin coincidencia para revisión, sin asignarles un precio automático. El equipo comercial calculaba márgenes, obtenía la revisión de dirección y cargaba los precios al ERP.

Incorporé caché persistente con TTL, reintentos controlados, comprobación de disponibilidad, checkpoints, logs, CLI y pruebas automatizadas. Conservé una salida CSV como alternativa ante fallos de exportación XLSX. Estas decisiones permitían recuperar lotes largos y mantener una entrega recurrente.

## Resultados y continuidad

El sistema original procesaba **250–300 productos semanales en aproximadamente cinco horas por lote**. Sustituí la dependencia de un proveedor cuya falta de disponibilidad podía retrasar la entrega **uno o dos días**. Entregué el pipeline en **octubre de 2026**, operativo, documentado y con pruebas; dejé constancia de su continuidad semanal en la documentación de traspaso. Las cifras corresponden al sistema Python original.

**Stack:** Python · Pandas · curl_cffi · BeautifulSoup · HTTP Web Scraping · ETL · pytest · CLI · XLSX/CSV.

## Evidencia pública

El [núcleo sanitizado en GitHub](https://github.com/MatiasMaher78/oem-pricing-portfolio) usa Books to Scrape. Conserva extracción, parseo, percentiles, caché y pruebas con fixtures; no incluye entrada OEM real, relevancia, `Units`, checkpoints, comprobación de disponibilidad ni fallback CSV del sistema privado.


### Capturas del sistema original

![Entrada del ETL; referencias e IDs alterados]({{ '/assets/img/projects/precios-oem/input-precios-oem.png' | relative_url }})

![Salida estructurada; referencias e IDs alterados]({{ '/assets/img/projects/precios-oem/output-precios-oem.png' | relative_url }})


</details>

</section>
