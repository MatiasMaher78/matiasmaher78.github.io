---
layout: post
title: Automotive OEM Validation Automation
date: 2026-01-21 12:00:00 -0300
categories:
- automation
- python
- scraping
project_type: automation
image: /assets/img/thumb.png
tags:
- Python
- Pandas
- Playwright
- OpenPyXL
- Excel Automation
- Browser Automation
- JSONL Logging
- CLI
- Batch Processing
subtitle: I built OEM reference screening with Python, Pandas, Playwright and OpenPyXL, with Excel output, JSONL logging and resumable batches.
share-description: I built OEM reference screening with Python, Pandas, Playwright and OpenPyXL, with Excel output, JSONL logging and resumable batches.
bilingual: true
title-es: Automotive OEM Validation Automation
header-summary: Automation / Scripts
header-summary-es: Automatización / Scripts
subtitle-es: Construí la verificación de referencias OEM con Python, Pandas, Playwright y OpenPyXL, con salida Excel, registro JSONL y lotes recuperables.
excerpt: I built OEM reference screening with Python, Pandas, Playwright and OpenPyXL, with Excel output, JSONL logging and resumable batches.
permalink: /automation/python/scraping/2026/01/21/validacion-oem.html
stack-key: validation
---

{% include portfolio-language.html %}

<section id="content-en" lang="en" data-portfolio-lang="en" markdown="1">

I designed, implemented and operated an OEM reference screening workflow. I separated controlled browser acquisition from data processing, preserved traceable results and retained human review when evidence was insufficient.



<figure class="architecture"><img src="{{ '/assets/img/architecture/validation-original-en.svg' | relative_url }}" alt="Workflow I built"><figcaption>Workflow I built</figcaption></figure>
<details class="technical-details" markdown="1">
<summary>Explore architecture, decisions and results</summary>

I processed manufacturer-segmented campaigns, with documented batches of **4,907 and 2,132 rows**; I do not attribute complete inventory coverage to those runs.

## Pipeline and technical decisions

I read Excel inventories with Pandas and evaluated original and aftermarket references separately. I built queries from the part description and OEM reference; Playwright navigated results through scrolling and pagination, deduplicated links and produced a count for each query. I wrote results with OpenPyXL and logged each row in JSONL alongside an aggregate run summary.

I reused the browser, context and page, adding per-run in-memory caching, timeouts, delays between rows and a configurable stopping threshold. I added autosave and JSONL-based recovery to resume interrupted batches. I segmented campaigns by manufacturer to keep long executions manageable.

I treat result presence as a screening signal; it does not establish mechanical or semantic compatibility. Zero-result cases require review. Inputs that could not be queried and failures must remain distinct from completed searches with no matches.

## Results and operational scope

I ran documented campaigns of **4,907 and 2,132 rows**. The second recorded **2,109 queries**, **549 cache hits**, **1,560 cache misses**, **43 references skipped for unsupported characters**, **zero recorded errors and zero recorded timeouts**, and approximately **4 h 51 min**, corresponding to the summary's **8.21 s per row**.

Cache hits are not OEM matches; rows, references and queries are different units. Manual work was estimated at about five minutes per reference, a different unit from automated time per row; I do not derive a speedup from those values. I supported campaign continuity through autosave, recovery and row-level logs.

## Technical responsibilities

| Technology / capability | My responsibility |
|---|---|
| Python | I coordinated input adapters, the acquisition worker and output preparation. |
| Pandas | I read and prepare the local Excel data while preserving reference codes as text. |
| Playwright | I ran controlled catalog searches, scrolling, pagination and unique-link counting. |
| OpenPyXL | I wrote review columns, partial saves and final XLSX workbooks. |
| Excel Automation | I connected spreadsheet input, validation, autosave and review-ready output. |
| Browser Automation | I reused browser resources and control pagination, timeouts and request pacing. |
| JSONL Logging | I recorded row-level states, counts, timing and errors for traceability and recovery. |
| CLI | I exposed local batch, start, autosave, resume and connection parameters. |
| Batch Processing | I segmented inventory rows into controlled campaigns with recoverable progress. |

**Stack:** Python · Pandas · Playwright · OpenPyXL · Excel Automation · Browser Automation · JSONL Logging · CLI · Batch Processing.

## Public evidence

The [sanitized repository](https://github.com/MatiasMaher78/oem-validation-portfolio) documents row processing, counts, autosave and JSONL recovery. I describe outcomes by their functional meaning without automatically equating legacy `OK`/`EMPTY` labels with technical validity. The public code does not supply private logs from historical campaigns.


</details>

</section>

<section id="content-es" lang="es" data-portfolio-lang="es" markdown="1">

Diseñé, implementé y operé un flujo de verificación de referencias OEM. Separé la adquisición controlada con navegador del procesamiento de datos, conservé resultados trazables y mantuve revisión humana cuando faltaba evidencia suficiente.



<figure class="architecture"><img src="{{ '/assets/img/architecture/validation-original-es.svg' | relative_url }}" alt="Flujo que construí"><figcaption>Flujo que construí</figcaption></figure>
<details class="technical-details" markdown="1">
<summary>Ver arquitectura, decisiones y resultados</summary>

Procesé campañas por fabricante, con lotes documentados de **4.907 y 2.132 filas**; no atribuyo a esas ejecuciones cobertura del inventario completo.

## Pipeline y decisiones técnicas

Leía inventarios Excel con Pandas y evaluaba por separado referencias originales y aftermarket. Construía consultas con descripción de pieza y OEM; Playwright recorría resultados mediante scroll y paginación, deduplicaba enlaces y obtenía un conteo para cada consulta. Escribía resultados con OpenPyXL y registraba la ejecución por fila en JSONL, junto con un resumen agregado.

Reutilicé navegador, contexto y página; incorporé caché en memoria por ejecución, timeouts, demoras entre filas y un umbral configurable de parada. Añadí autosave y recuperación desde JSONL para continuar un lote interrumpido. Separé las campañas por fabricante para mantener control sobre las ejecuciones largas.

Interpreto la presencia de resultados como señal para la verificación de referencias; no demuestra compatibilidad mecánica o semántica. Los casos sin resultados requieren revisión. Las entradas no consultables y los fallos deben distinguirse de una búsqueda completada sin coincidencias.

## Resultados y alcance operativo

Ejecuté campañas documentadas de **4.907 y 2.132 filas**. En la segunda registré **2.109 consultas**, **549 aciertos de caché**, **1.560 fallos de caché**, **43 referencias omitidas por caracteres no admitidos**, **cero errores y cero timeouts registrados**, y una duración aproximada de **4 h 51 min**, equivalente al resumen de **8,21 s por fila**.

Los aciertos de caché no son coincidencias OEM; filas, referencias y consultas son unidades distintas. El proceso manual se estimaba en unos cinco minutos por referencia, una unidad distinta al tiempo automático por fila; no calculo una aceleración con esos valores. Mantuve la continuidad de las campañas mediante autosave, recuperación y registro por fila.

## Responsabilidades técnicas

| Tecnología / capacidad | Mi responsabilidad |
|---|---|
| Python | Coordiné los adaptadores de entrada, el worker de adquisición y la preparación de salidas. |
| Pandas | Leí y preparé el Excel local conservando las referencias como texto. |
| Playwright | Ejecuté búsquedas controladas, scroll, paginación y conteo de enlaces únicos. |
| OpenPyXL | Escribí columnas de revisión, guardados parciales y libros XLSX finales. |
| Excel Automation | Conecté entrada de hojas de cálculo, validación, autosave y salida para revisión. |
| Browser Automation | Reutilicé el navegador y controlé paginación, timeouts y ritmo de solicitudes. |
| JSONL Logging | Registré estados, conteos, tiempos y errores por fila para trazabilidad y recuperación. |
| CLI | Expuse parámetros locales de lote, inicio, autosave, resume y conexión. |
| Batch Processing | Segmenté filas en campañas controladas con recuperación del progreso. |

**Stack:** Python · Pandas · Playwright · OpenPyXL · Excel Automation · Browser Automation · JSONL Logging · CLI · Batch Processing.

## Evidencia pública

El [repositorio sanitizado](https://github.com/MatiasMaher78/oem-validation-portfolio) documenta procesamiento por filas, conteos, autosave y recuperación JSONL. Describo los resultados por su significado funcional, sin equiparar automáticamente las etiquetas legadas `OK`/`EMPTY` con validez técnica. El código público no aporta los logs privados de las campañas históricas.


</details>

</section>
