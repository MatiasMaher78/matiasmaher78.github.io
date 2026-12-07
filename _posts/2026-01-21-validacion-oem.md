---
layout: post
title: "🔎 Automotive OEM Validation Automation"
date: 2026-01-21 12:00:00 -0300
categories: [automation, python, scraping]
project_type: automation
image: "/assets/img/thumb.png"
tags: ["Python", "SQL", "Pandas", "Playwright", "OpenPyXL", "PySpark", "Apache Spark", "Azure Databricks", "Delta Lake", "Azure Data Factory", "Azure Batch", "ADLS Gen2", "Excel Automation", "Browser Automation", "JSONL Logging", "CLI", "Batch Processing"]
subtitle: "I built Python/Playwright OEM screening with Excel output and JSONL recovery, and documented its distributed data architecture."
share-description: "I built Python/Playwright OEM screening with Excel output and JSONL recovery, and documented its distributed data architecture."
bilingual: true
title-es: "🔎 Automatización de validación OEM"
header-summary: "Implemented workflow · Documented architecture"
header-summary-es: "Flujo implementado · Arquitectura documentada"
subtitle-es: "Construí el cribado OEM Python/Playwright con salida Excel y recuperación JSONL, y documenté su arquitectura distribuida de datos."
excerpt: "I built Python/Playwright OEM screening with Excel output and JSONL recovery, and documented its distributed data architecture."
permalink: /automation/python/scraping/2026/01/21/validacion-oem.html
---

{% include portfolio-language.html %}

<section id="content-en" lang="en" data-portfolio-lang="en" markdown="1">

I designed, implemented and operated an OEM reference screening workflow. I separated controlled browser acquisition from data processing, preserved traceable results and retained human review when evidence was insufficient.

<details class="technical-details" markdown="1">
<summary>Explore architecture, decisions and results</summary>

I processed manufacturer-segmented campaigns, with documented batches of **4,907 and 2,132 rows**; I do not attribute complete inventory coverage to those runs.

## Pipeline and technical decisions

I read Excel inventories with Pandas and evaluated original and aftermarket references separately. I built queries from the part description and OEM reference; Playwright navigated results through scrolling and pagination, deduplicated links and produced a count for each query. I wrote results with OpenPyXL and logged each row in JSONL alongside an aggregate run summary.

<figure class="architecture">
<img src="{{ '/assets/img/architecture/validation-pipeline-en.svg' | relative_url }}" alt="Enterprise architecture" loading="lazy">
<figcaption>Enterprise architecture</figcaption>
</figure>

I reused the browser, context and page, adding per-run in-memory caching, timeouts, delays between rows and a configurable stopping threshold. I added autosave and JSONL-based recovery to resume interrupted batches. I segmented campaigns by manufacturer to keep long executions manageable.

I treat result presence as a screening signal; it does not establish mechanical or semantic compatibility. Zero-result cases require review. Unqueryable inputs and failures must remain distinct from completed searches with no matches.

## Results and operational scope

The documentation records runs of **4,907 and 2,132 rows**. The second recorded **2,109 queries**, **549 cache hits**, **1,560 cache misses**, **43 references skipped for unsupported characters**, **zero recorded errors and zero recorded timeouts**, and approximately **4 h 51 min**, corresponding to the summary's **8.21 s per row**.

Cache hits are not OEM matches; rows, references and queries are different units. Manual work was estimated at about five minutes per reference, a different unit from automated time per row; I do not derive a speedup from those values. I supported campaign continuity through autosave, recovery and row-level logs.

## Controlled acquisition and distributed processing

I documented the responsibilities of the implemented local automation and the distributed architecture within the same campaign workflow:

| Technology / capability | Responsibility |
|---|---|
| Python | Coordinate input adapters, the acquisition worker and output preparation. |
| SQL | Query and reconcile Delta tables on Databricks using batch-level counts and statuses. |
| Pandas | Read and prepare the local Excel data while preserving reference codes as text. |
| Playwright | Run controlled catalogue searches, scrolling, pagination and unique-link counting. |
| OpenPyXL | Write review columns, partial saves and final XLSX workbooks. |
| PySpark | Express normalization, deduplication and joins as Python DataFrame transformations. |
| Apache Spark | Provide the distributed execution engine used by PySpark. |
| Azure Databricks | Run the preparation and reconciliation workloads against the stored data. |
| Delta Lake | Persist observations and evaluations as versioned transactional tables. |
| Azure Data Factory | Coordinate campaign parameters, notebooks, the acquisition worker and checks. |
| Azure Batch | Host the Python/Playwright worker invoked through an ADF Custom Activity. |
| ADLS Gen2 | Store inputs, observations, manifests, Delta tables and exports. |
| Excel Automation | Connect spreadsheet input, validation, autosave and review-ready output. |
| Browser Automation | Reuse browser resources and control pagination, timeouts and request pacing. |
| JSONL Logging | Record row-level states, counts, timing and errors for traceability and recovery. |
| CLI | Expose local batch, start, autosave, resume and connection parameters. |
| Batch Processing | Segment inventory rows into controlled campaigns with recoverable progress. |

The documented distributed flow preserves the mapping between each query and its source rows. PySpark, the Python API for Apache Spark, handles normalization and left joins; query status, count and human decision remain separate. ADF coordinates notebooks and the Azure Batch worker, keeping browser requests outside Spark executors. Delta Lake on ADLS Gen2 stores observations and evaluations.

**Stack:** Python · SQL · Pandas · Playwright · OpenPyXL · PySpark · Apache Spark · Azure Databricks · Delta Lake · Azure Data Factory · Azure Batch · ADLS Gen2 · Excel Automation · Browser Automation · JSONL Logging · CLI · Batch Processing.

The verified implementation is the local Python, Pandas, Playwright and OpenPyXL workflow, with Excel/browser automation, JSONL logging, CLI operation and batch processing. SQL, PySpark, Apache Spark, Azure Databricks, Delta Lake, Azure Data Factory, Azure Batch and ADLS Gen2 describe the documented architecture; the public demo does not include or deploy those components.

## Public evidence

The [sanitized repository](https://github.com/MatiasMaher78/oem-validation-portfolio) documents row processing, counts, autosave and JSONL recovery. I describe outcomes by their functional meaning without automatically equating legacy `OK`/`EMPTY` labels with technical validity. The public code does not supply private logs from historical campaigns.


</details>

</section>

<section id="content-es" lang="es" data-portfolio-lang="es" markdown="1">

Diseñé, implementé y operé un flujo de cribado de referencias OEM. Separé la adquisición controlada con navegador del procesamiento de datos, conservé resultados trazables y mantuve revisión humana cuando faltaba evidencia suficiente.

<details class="technical-details" markdown="1">
<summary>Ver arquitectura, decisiones y resultados</summary>

Procesé campañas por fabricante, con lotes documentados de **4.907 y 2.132 filas**; no atribuyo a esas ejecuciones cobertura del inventario completo.

## Pipeline y decisiones técnicas

Leía inventarios Excel con Pandas y evaluaba por separado referencias originales y aftermarket. Construía consultas con descripción de pieza y OEM; Playwright recorría resultados mediante scroll y paginación, deduplicaba enlaces y obtenía un conteo para cada consulta. Escribía resultados con OpenPyXL y registraba la ejecución por fila en JSONL, junto con un resumen agregado.

<figure class="architecture">
<img src="{{ '/assets/img/architecture/validation-pipeline-es.svg' | relative_url }}" alt="Arquitectura empresarial" loading="lazy">
<figcaption>Arquitectura empresarial</figcaption>
</figure>

Reutilicé navegador, contexto y página; incorporé cache en memoria por ejecución, timeouts, demoras entre filas y un umbral configurable de parada. Añadí autosave y recuperación desde JSONL para continuar un lote interrumpido. Separé las campañas por fabricante para mantener control sobre las ejecuciones largas.

Interpreto la presencia de resultados como señal de cribado; no demuestra compatibilidad mecánica o semántica. Los casos sin resultados requieren revisión. Las entradas no consultables y los fallos deben distinguirse de una búsqueda completada sin coincidencias.

## Resultados y alcance operativo

La documentación registra ejecuciones de **4.907 y 2.132 filas**. En la segunda registré **2.109 consultas**, **549 cache hits**, **1.560 cache misses**, **43 referencias omitidas por caracteres no admitidos**, **cero errores y cero timeouts registrados**, y una duración aproximada de **4 h 51 min**, equivalente al resumen de **8,21 s por fila**.

Cache hits no son coincidencias OEM; filas, referencias y consultas son unidades distintas. El proceso manual se estimaba en unos cinco minutos por referencia, una unidad distinta al tiempo automático por fila; no calculo una aceleración con esos valores. Mantuve la continuidad de las campañas mediante autosave, recuperación y registro por fila.

## Adquisición controlada y procesamiento distribuido

Documenté las responsabilidades de la automatización local implementada y de la arquitectura distribuida dentro del mismo flujo de campaña:

| Tecnología / capacidad | Responsabilidad |
|---|---|
| Python | Coordinar los adaptadores de entrada, el worker de adquisición y la preparación de salidas. |
| SQL | Consultar y conciliar tablas Delta en Databricks con conteos y estados por lote. |
| Pandas | Leer y preparar el Excel local conservando las referencias como texto. |
| Playwright | Ejecutar búsquedas controladas, scroll, paginación y conteo de enlaces únicos. |
| OpenPyXL | Escribir columnas de revisión, guardados parciales y libros XLSX finales. |
| PySpark | Expresar normalización, deduplicación y joins mediante DataFrames en Python. |
| Apache Spark | Aportar el motor de ejecución distribuida utilizado por PySpark. |
| Azure Databricks | Ejecutar la preparación y conciliación sobre los datos almacenados. |
| Delta Lake | Persistir observaciones y evaluaciones como tablas transaccionales versionadas. |
| Azure Data Factory | Coordinar parámetros de campaña, notebooks, worker de adquisición y controles. |
| Azure Batch | Alojar el worker Python/Playwright invocado por Custom Activity de ADF. |
| ADLS Gen2 | Almacenar entradas, observaciones, manifiestos, tablas Delta y exportaciones. |
| Excel Automation | Conectar entrada de hojas de cálculo, validación, autosave y salida para revisión. |
| Browser Automation | Reutilizar el navegador y controlar paginación, timeouts y ritmo de solicitudes. |
| JSONL Logging | Registrar estados, conteos, tiempos y errores por fila para trazabilidad y recuperación. |
| CLI | Exponer parámetros locales de lote, inicio, autosave, resume y conexión. |
| Batch Processing | Segmentar filas en campañas controladas con recuperación del progreso. |

El flujo distribuido documentado conserva el mapa entre cada consulta y sus filas de origen. PySpark, la API Python de Apache Spark, se ocupa de normalización y left joins; estado de consulta, conteo y decisión humana permanecen separados. ADF coordina notebooks y el worker Azure Batch, manteniendo las solicitudes del navegador fuera de los executors Spark. Delta Lake sobre ADLS Gen2 almacena observaciones y evaluaciones.

**Stack:** Python · SQL · Pandas · Playwright · OpenPyXL · PySpark · Apache Spark · Azure Databricks · Delta Lake · Azure Data Factory · Azure Batch · ADLS Gen2 · Excel Automation · Browser Automation · JSONL Logging · CLI · Batch Processing.

La implementación verificada es el flujo local Python, Pandas, Playwright y OpenPyXL, con automatización de Excel/navegador, registro JSONL, CLI y procesamiento por lotes. SQL, PySpark, Apache Spark, Azure Databricks, Delta Lake, Azure Data Factory, Azure Batch y ADLS Gen2 describen la arquitectura documentada; la demo pública no incluye ni despliega esos componentes.

## Evidencia pública

El [repositorio sanitizado](https://github.com/MatiasMaher78/oem-validation-portfolio) documenta procesamiento por filas, conteos, autosave y recuperación JSONL. Describo los resultados por su significado funcional, sin equiparar automáticamente las etiquetas legadas `OK`/`EMPTY` con validez técnica. El código público no aporta los logs privados de las campañas históricas.


</details>

</section>
