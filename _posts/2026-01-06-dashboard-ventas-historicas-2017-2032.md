---
layout: post
title: "Historical Sales & Data Quality Dashboard"
date: 2026-01-06 12:00:00 -0300
categories: [powerbi, data-analysis, bi]
project_type: bi
tags: ["Python", "SQL", "PySpark", "Databricks", "Delta Lake", "Azure Data Lake Gen2", "Apache Airflow", "dbt", "Power BI", "DAX", "Power Query"]
image: "/assets/img/thumb.png"
permalink: /powerbi/data-analysis/bi/2026/01/06/dashboard-ventas-historicas-2017-2032.html
subtitle: "I built and presented a Power BI sales and quality MVP with Power Query and DAX, and documented its lakehouse architecture."
share-description: "I built and presented a Power BI sales and quality MVP with Power Query and DAX, and documented its lakehouse architecture."
bilingual: true
title-es: "Dashboard de ventas históricas y calidad de datos"
header-summary: "Implemented workflow · Documented architecture"
header-summary-es: "Flujo implementado · Arquitectura documentada"
subtitle-es: "Construí y presenté un MVP Power BI de ventas y calidad con Power Query y DAX, y documenté su arquitectura lakehouse."
excerpt: "I built and presented a Power BI sales and quality MVP with Power Query and DAX, and documented its lakehouse architecture."
---

{% include portfolio-language.html %}

<section id="content-en" lang="en" data-portfolio-lang="en" markdown="1">

I designed and built a Power BI historical sales and catalogue quality MVP with Power Query and DAX, and presented it to management. I connected data defects with commercially relevant part families and documented its analytical architecture with Python, SQL, PySpark, Databricks, Delta Lake, Azure Data Lake Gen2, Apache Airflow and dbt.

<details class="technical-details" markdown="1">
<summary>Explore architecture, decisions and results</summary>

I worked with ERP sales, intake and stock exports; no row count is documented for data actually ingested by this pipeline. Available inventory alone does not establish its processed volume.

> **Demo:** I transformed dates, monetary values and volumes for confidentiality. The 2017–2032 and 2028–2032 periods are transformed dates, not an employment timeline or a verified real reporting period. The figures below are demo values.

## Pipeline and technical decisions

I prepared sales, vehicle intake and current stock exports with Power Query. I checked types, null and duplicate keys, identifiers and cardinality. After attempting physical one-to-many relationships, I adopted disconnected dimensions and DAX measures using `TREATAS` because historical keys could not support reliable relationships. I retained date, phase and brand filters, together with commercial drill-down.



<figure class="architecture">
<img src="{{ '/assets/img/architecture/sales-pipeline-en.svg' | relative_url }}" alt="Data pipeline" loading="lazy">
</figure>

I defined the quality index as the average of price availability, Brand/Model/Engine completeness, `1 - Return Rate` and `1 - Generic Parts Rate`. I kept the technical donut separate: it also requires **Version**. The **intake ≤ sale** date check sits outside the index.

I retained all phases for quality and Consolidation/Optimization for the commercial view. I separated brands by revenue from part families by units. When selecting a brand, stock remains a global reference; it does not represent that brand's inventory.

## Results and scope

I identified generic descriptions, missing technical attributes and inconsistencies in vehicle and brand data. I related those defects to top-selling families to guide which records to review first. I presented the MVP to management as a proof of concept and retained its quality and sales definitions as the reference for the documented analytical architecture.

The demo shows a **99% HIGH** index, approximately **98.6%** strict completeness, **€755.7K/€748.4K**, and a drill-down example of **€70,242, 180 units and ~€390 average price**. I preserve these visual results as demo values; they are not real revenue or quality improvements caused by a cloud migration. The documented outcome is analytical visibility, without measured savings or sales growth.

## Analytical flow and responsibilities

I documented preparation and consumption responsibilities while preserving the dashboard's business logic. The verified implementation is the Power BI/Power Query/DAX MVP; the lakehouse components describe its documented architecture.

| Stage | Responsibility in the pipeline |
|---|---|
| Ingestion / Bronze | Preserve original exports in ADLS Gen2 and payloads in Delta Lake, with batch, file and source-row provenance. |
| Preparation / Silver | Run PySpark on Databricks to normalize types, deduplicate and separate issues; persist results and quarantine in Delta. |
| Modeling / Gold | Run dbt models and tests with `dbt-databricks` on Databricks SQL Warehouse; produce facts, dimensions and metrics in Delta tables. |
| Orchestration | Use Airflow to coordinate ingestion, Databricks Jobs, dbt, checks, approval and Power BI refresh. |
| Consumption | Connect Power BI Import to approved Gold and preserve interactive DAX semantics. |

The documented architecture separates sales, intake and stock-per-snapshot facts to avoid mixing grains. PySpark handles types, normalization and deduplication; dbt owns analytical SQL and tests. Airflow coordinates loads, jobs, checks and Power BI refresh. Batch/file/row provenance and reconciliation precede Gold promotion, while DAX retains the original filter and KPI semantics, including TREATAS.

**Stack:** Python · SQL · PySpark · Databricks · Delta Lake · Azure Data Lake Gen2 · Apache Airflow · dbt · Power BI · DAX · Power Query. Documented SQL execution: dbt-databricks on Databricks SQL Warehouse.

## Demo screenshots

![Data quality; demo dates and values]({{ '/assets/img/projects/ventas-historicas/01-data-quality-overview.png' | relative_url }})

![Sales; demo dates and values]({{ '/assets/img/projects/ventas-historicas/02-sales-overview.png' | relative_url }})

![Toyota drill-down; global stock and demo values]({{ '/assets/img/projects/ventas-historicas/03-toyota-drilldown.png' | relative_url }})


</details>

</section>

<section id="content-es" lang="es" data-portfolio-lang="es" markdown="1">

Diseñé y construí un MVP Power BI de ventas históricas y calidad de catálogo con Power Query y DAX, y lo presenté a dirección. Relacioné defectos de datos con familias de relevancia comercial y documenté su arquitectura analítica con Python, SQL, PySpark, Databricks, Delta Lake, Azure Data Lake Gen2, Apache Airflow y dbt.

<details class="technical-details" markdown="1">
<summary>Ver arquitectura, decisiones y resultados</summary>

Trabajé con exports ERP de ventas, entradas y stock; no hay un conteo documentado de filas efectivamente ingeridas por este pipeline. El inventario disponible no representa por sí solo su volumen procesado.

> **Demo:** transformé fechas, importes y volúmenes por confidencialidad. Los períodos 2017–2032 y 2028–2032 son fechas transformadas, no una cronología laboral ni un período real acreditado. Las cifras siguientes son valores demo.

## Pipeline y decisiones técnicas

Preparé exports de ventas, entradas de vehículos y stock actual con Power Query. Revisé tipos, claves nulas y duplicadas, identificadores y cardinalidad. Tras intentar relaciones físicas uno a muchos, adopté dimensiones desconectadas y medidas DAX con `TREATAS` porque las claves históricas no sostenían relaciones fiables. Mantuve filtros por fecha, fase y marca, además del drill-down comercial.



<figure class="architecture">
<img src="{{ '/assets/img/architecture/sales-pipeline-es.svg' | relative_url }}" alt="Pipeline de datos" loading="lazy">
</figure>

Definí el índice de calidad como promedio de disponibilidad de precio, completitud Brand/Model/Engine, `1 - Return Rate` y `1 - Generic Parts Rate`. Separé el donut técnico, que exige además **Version**, y el control **entrada ≤ venta**, que queda fuera del índice.

Conservé todas las fases para calidad y las fases Consolidation/Optimization para la vista comercial. Separé marcas por ingreso de familias por unidades. Al seleccionar una marca, el stock permanece como referencia global; no representa el inventario de esa marca.

## Resultados y alcance

Identifiqué descripciones genéricas, atributos técnicos ausentes e inconsistencias en datos de vehículos y marcas. Crucé esos defectos con las familias más vendidas para orientar qué registros revisar primero. Presenté el MVP a dirección como prueba de concepto y conservé sus definiciones de calidad y ventas como referencia para la arquitectura analítica documentada.

La demo muestra un índice **99% HIGH**, completitud estricta de aproximadamente **98,6%**, importes **€755,7K/€748,4K** y un ejemplo de drill-down de **€70.242, 180 unidades y ~€390 de precio medio**. Conservo esos resultados visuales como demo; no son ingresos reales ni mejoras de calidad atribuibles a una migración cloud. El alcance documentado es analítico, sin ahorro o aumento de ventas medidos.

## Flujo analítico y responsabilidades

Documenté las responsabilidades de preparación y consumo manteniendo la lógica de negocio del dashboard. La implementación verificada es el MVP Power BI/Power Query/DAX; los componentes lakehouse describen su arquitectura documentada.

| Etapa | Responsabilidad en el pipeline |
|---|---|
| Ingesta / Bronze | Conservar exports originales en ADLS Gen2 y payloads en Delta Lake, con lote, archivo y fila de origen. |
| Preparación / Silver | Ejecutar PySpark en Databricks para normalizar tipos, deduplicar y separar incidencias; persistir resultados y cuarentena en Delta. |
| Modelado / Gold | Ejecutar modelos y tests dbt con `dbt-databricks` sobre Databricks SQL Warehouse; producir hechos, dimensiones y métricas en tablas Delta. |
| Orquestación | Usar Airflow para coordinar ingesta, Jobs Databricks, dbt, controles, aprobación y refresh de Power BI. |
| Consumo | Conectar Power BI Import a Gold aprobada y conservar la semántica interactiva DAX. |

La arquitectura documentada separa hechos de ventas, entradas y stock por snapshot para evitar mezclar granularidades. PySpark se ocupa de tipos, normalización y deduplicación; dbt concentra el SQL analítico y los tests. Airflow coordina cargas, jobs, controles y actualización Power BI. La procedencia por lote/archivo/fila y la conciliación preceden a la promoción Gold; DAX conserva los filtros y KPI originales, incluido TREATAS.

**Stack:** Python · SQL · PySpark · Databricks · Delta Lake · Azure Data Lake Gen2 · Apache Airflow · dbt · Power BI · DAX · Power Query. Ejecución SQL documentada: dbt-databricks sobre Databricks SQL Warehouse.

## Capturas de la demo

![Calidad de datos; fechas y valores demo]({{ '/assets/img/projects/ventas-historicas/01-data-quality-overview.png' | relative_url }})

![Ventas; fechas y valores demo]({{ '/assets/img/projects/ventas-historicas/02-sales-overview.png' | relative_url }})

![Drill-down Toyota; stock global y valores demo]({{ '/assets/img/projects/ventas-historicas/03-toyota-drilldown.png' | relative_url }})


</details>

</section>
