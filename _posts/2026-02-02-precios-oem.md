---
layout: post
title: "⚙️ Automotive OEM Pricing ETL: From Outsourced Task to Internal Service"
date: 2026-01-23 12:00:00 -0300
categories: [automation, scripts]
project_type: automation
image: "/assets/img/thumb.png"
tags: ["Python", "SQL", "Pandas", "curl_cffi", "PostgreSQL", "Apache Airflow", "dbt", "dbt-postgres", "Azure Data Lake Gen2", "pytest"]
subtitle: "I built a Python OEM pricing ETL: 250–300 products weekly. I document its SQL, PostgreSQL, Airflow, dbt and ADLS architecture."
share-description: "I built a Python OEM pricing ETL: 250–300 products weekly. I document its SQL, PostgreSQL, Airflow, dbt and ADLS architecture."
bilingual: true
title-es: "⚙️ ETL de precios OEM: de tarea externalizada a servicio interno"
header-summary: "Implemented workflow · Documented architecture"
header-summary-es: "Flujo implementado · Arquitectura documentada"
subtitle-es: "Construí el ETL OEM Python: 250–300 productos semanales. Documento su arquitectura SQL, PostgreSQL, Airflow, dbt y ADLS."
excerpt: "I built a Python OEM pricing ETL: 250–300 products weekly. I document its SQL, PostgreSQL, Airflow, dbt and ADLS architecture."
permalink: /automation/scripts/2026/01/23/precios-oem.html
---

{% include portfolio-language.html %}

<section id="content-en" lang="en" data-portfolio-lang="en" markdown="1">

I designed, implemented and maintained the original Python OEM pricing ETL, bringing outsourced weekly execution in-house. I owned requirements, extraction, data quality rules, recovery and operational documentation, and documented its architecture with SQL, PostgreSQL, Apache Airflow, dbt and Azure Data Lake Gen2.

<details class="technical-details" markdown="1">
<summary>Explore architecture, decisions and results</summary>

My Pricing batches processed **250–300 products per week**.

## Pipeline and technical decisions

I processed CSV/XLSX/XLS batches, preserved part IDs and OEM references, normalized queries and retrieved listings over HTTP with curl_cffi. I moved from browser automation to HTTP to reduce execution overhead. I parsed HTML with BeautifulSoup, filtered titles for relevance and applied P5/P95 percentiles before calculating the documented market-price range excluding VAT.



<figure class="architecture">
<img src="{{ '/assets/img/architecture/pricing-pipeline-en.svg' | relative_url }}" alt="Data pipeline" loading="lazy">
</figure>

`Units` means valid matching listings, not stock or sales. I retained unmatched products for review without assigning an automatic price. The commercial team calculated margins, obtained management approval and loaded prices into the ERP.

I added persistent TTL caching, controlled retries, an availability check, checkpoints, logs, a CLI and automated tests. I retained CSV output as a fallback for XLSX export failures. These decisions supported recovery of long batches and recurring delivery.

## Results and continuity

The original system processed **250–300 products per week in approximately five hours per batch**. I removed the execution dependency on a contractor whose unavailability could delay delivery by **one or two days**. I handed over the pipeline in **October 2026**, operational, documented and tested; the handover account records its continued use as a weekly internal service. These figures belong to the original Python system.

## Orchestration, storage and transformation

I documented the following responsibilities to separate acquisition, persistence, SQL transformation and delivery. The verified implementation and historical results belong to the original Python ETL; the SQL/cloud components describe the documented architecture.

| Component | Responsibility in the pipeline |
|---|---|
| Apache Airflow | Coordinate the weekly batch, extraction, loading, dbt models, checks and export; recover failed tasks. |
| Azure Data Lake Gen2 | Preserve inputs, responses, observations and reports versioned by batch. |
| Python loader and PostgreSQL | Load observations transactionally from ADLS; PostgreSQL executes SQL transformations. |
| dbt Core with `dbt-postgres` | Model staging and aggregates by OEM context, apply specified relevance and P5/P95 rules, and run uniqueness, relationship and range tests. |
| Python exporter | Generate XLSX/CSV from approved results for commercial review. |

In the documented architecture, stable batch keys and idempotent loading support recovery without duplicate results. Observations are aggregated by OEM context and mapped to input parts without multiplying counts. Airflow coordinates PostgreSQL loading, dbt models and tests, and export. Retained ADLS snapshots support reproduction of a run rather than treating current prices as historical observations.

**Stack:** Python · SQL · Pandas · curl_cffi · PostgreSQL · Apache Airflow · dbt · dbt-postgres · Azure Data Lake Gen2 · pytest. I retained BeautifulSoup for parsing and XLSX/CSV for delivery.

## Public evidence

The [sanitized core on GitHub](https://github.com/MatiasMaher78/oem-pricing-portfolio) uses Books to Scrape. It retains extraction, parsing, percentiles, caching and fixture-based tests; it excludes real OEM input, relevance, `Units`, checkpoints, the availability check and CSV fallback from the private system.


### Original system screenshots

![ETL input; references and IDs altered]({{ '/assets/img/projects/precios-oem/input-precios-oem.png' | relative_url }})

![Structured output; references and IDs altered]({{ '/assets/img/projects/precios-oem/output-precios-oem.png' | relative_url }})


</details>

</section>

<section id="content-es" lang="es" data-portfolio-lang="es" markdown="1">

Diseñé, implementé y mantuve el ETL OEM original en Python, convirtiendo una ejecución semanal externalizada en un proceso interno. Me hice cargo de requisitos, extracción, reglas de calidad, recuperación y documentación operativa, y documenté su arquitectura con SQL, PostgreSQL, Apache Airflow, dbt y Azure Data Lake Gen2.

<details class="technical-details" markdown="1">
<summary>Ver arquitectura, decisiones y resultados</summary>

Mis lotes de Pricing procesaban **250–300 productos por semana**.

## Pipeline y decisiones técnicas

Procesaba lotes CSV/XLSX/XLS, conservaba los identificadores de pieza y OEM, normalizaba las consultas y recuperaba anuncios mediante HTTP con curl_cffi. Evolucioné desde automatización de navegador hacia HTTP para reducir la carga de ejecución. Parseaba HTML con BeautifulSoup, filtraba títulos por relevancia y aplicaba percentiles P5/P95 antes de calcular el rango de mercado sin IVA documentado.



<figure class="architecture">
<img src="{{ '/assets/img/architecture/pricing-pipeline-es.svg' | relative_url }}" alt="Pipeline de datos" loading="lazy">
</figure>

`Units` representa anuncios válidos con coincidencia, no stock ni ventas. Mantuve los productos sin coincidencia para revisión, sin asignarles un precio automático. El equipo comercial calculaba márgenes, obtenía la revisión de dirección y cargaba los precios al ERP.

Incorporé cache persistente con TTL, reintentos controlados, comprobación de disponibilidad, checkpoints, logs, CLI y pruebas automatizadas. Conservé una salida CSV como alternativa ante fallos de exportación XLSX. Estas decisiones permitían recuperar lotes largos y mantener una entrega recurrente.

## Resultados y continuidad

El sistema original procesaba **250–300 productos semanales en aproximadamente cinco horas por lote**. Sustituí la dependencia de un proveedor cuya falta de disponibilidad podía retrasar la entrega **uno o dos días**. Entregué el pipeline en **octubre de 2026**, operativo, documentado y con pruebas; el relato de entrega documenta su continuidad como servicio semanal interno. Las cifras corresponden al sistema Python original.

## Orquestación, almacenamiento y transformación

Documenté las siguientes responsabilidades para separar adquisición, persistencia, transformación SQL y entrega. La implementación verificada y los resultados históricos corresponden al ETL Python original; los componentes SQL/cloud describen la arquitectura documentada.

| Componente | Responsabilidad en el pipeline |
|---|---|
| Apache Airflow | Coordinar el lote semanal, extracción, carga, modelos dbt, controles y exportación; recuperar tareas fallidas. |
| Azure Data Lake Gen2 | Conservar entradas, respuestas, observaciones y reportes versionados por lote. |
| Loader Python y PostgreSQL | Cargar observaciones desde ADLS de forma transaccional; PostgreSQL ejecuta las transformaciones SQL. |
| dbt Core con `dbt-postgres` | Modelar staging y agregaciones por contexto OEM, aplicar reglas de relevancia y P5/P95 especificadas y ejecutar tests de unicidad, relaciones y rangos. |
| Exportador Python | Generar XLSX/CSV desde el resultado aprobado para revisión comercial. |

En la arquitectura documentada, las claves estables de lote y las cargas idempotentes permiten recuperar tareas sin duplicar resultados. Las observaciones se agregan por contexto OEM y se vinculan a las piezas sin multiplicar conteos. Airflow coordina carga PostgreSQL, modelos y tests dbt y exportación. Los snapshots conservados en ADLS permiten reproducir una ejecución sin tratar precios actuales como observaciones históricas.

**Stack:** Python · SQL · Pandas · curl_cffi · PostgreSQL · Apache Airflow · dbt · dbt-postgres · Azure Data Lake Gen2 · pytest. Conservé BeautifulSoup para parseo y XLSX/CSV para entrega.

## Evidencia pública

El [núcleo sanitizado en GitHub](https://github.com/MatiasMaher78/oem-pricing-portfolio) usa Books to Scrape. Conserva extracción, parseo, percentiles, cache y pruebas con fixtures; no incluye entrada OEM real, relevancia, `Units`, checkpoints, comprobación de disponibilidad ni fallback CSV del sistema privado.


### Capturas del sistema original

![Entrada del ETL; referencias e IDs alterados]({{ '/assets/img/projects/precios-oem/input-precios-oem.png' | relative_url }})

![Salida estructurada; referencias e IDs alterados]({{ '/assets/img/projects/precios-oem/output-precios-oem.png' | relative_url }})


</details>

</section>
