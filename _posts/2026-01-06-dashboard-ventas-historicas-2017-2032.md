---
layout: post
title: Historical Sales & Data Quality Dashboard
date: 2026-01-06 12:00:00 -0300
categories:
- powerbi
- data-analysis
- bi
project_type: bi
tags:
- Power BI
- DAX
- Power Query
- Excel
- Dimensional Modeling
- Data Quality
image: /assets/img/thumb.png
permalink: /powerbi/data-analysis/bi/2026/01/06/dashboard-ventas-historicas-2017-2032.html
subtitle: I built and presented a Power BI sales and data-quality MVP with Power Query, DAX and disconnected dimensions using TREATAS.
share-description: I built and presented a Power BI sales and data-quality MVP with Power Query, DAX and disconnected dimensions using TREATAS.
bilingual: true
title-es: Historical Sales & Data Quality Dashboard
header-summary: BI / Analytics
header-summary-es: BI / Analítica
subtitle-es: Construí y presenté un MVP Power BI de ventas y calidad de datos con Power Query, DAX y dimensiones desconectadas mediante TREATAS.
excerpt: I built and presented a Power BI sales and data-quality MVP with Power Query, DAX and disconnected dimensions using TREATAS.
stack-key: sales
---

{% include portfolio-language.html %}

<section id="content-en" lang="en" data-portfolio-lang="en" markdown="1">

I designed and built a Power BI historical sales and catalog quality MVP with Power Query and DAX, and presented it to management. I connected data defects with commercially relevant part families and documented the Power BI model and its quality rules.



<figure class="architecture"><img src="{{ '/assets/img/architecture/sales-original-en.svg' | relative_url }}" alt="Workflow I built"><figcaption>Workflow I built</figcaption></figure>
<details class="technical-details" markdown="1">
<summary>Explore architecture, decisions and results</summary>

I integrated ERP exports of sales, vehicle intake and stock.

> **Demo:** I transformed dates, monetary values and volumes for confidentiality. The 2017–2032 and 2028–2032 periods are transformed dates, not an employment timeline or a verified real reporting period. The figures below are demo values.

## Pipeline and technical decisions

I prepared sales, vehicle intake and current stock exports with Power Query. I checked types, null and duplicate keys, identifiers and cardinality. After attempting physical one-to-many relationships, I adopted disconnected dimensions and DAX measures using `TREATAS` because historical keys could not support reliable relationships. I retained date, phase and brand filters, together with commercial drill-down.



I defined the quality index as the average of price availability, Brand/Model/Engine completeness, `1 - Return Rate` and `1 - Generic Parts Rate`. I kept the technical donut separate: it also requires **Version**. The **intake ≤ sale** date check sits outside the index.

I retained all phases for quality and Consolidation/Optimization for the commercial view. I ranked brands by revenue and part families by units. When selecting a brand, stock remains a global reference; it does not represent that brand's inventory.

## Results and scope

I identified generic descriptions, missing technical attributes and inconsistencies in vehicle and brand data. I related those defects to top-selling families to guide which records to review first. I presented the MVP to management as a proof of concept and documented its sales and quality definitions.

The demo shows a **99% HIGH** index, approximately **98.6%** strict completeness, **€755,742 in Net Revenue (Demo)**, and a Toyota-filtered example of **€70,242, 180 units and ~€390 average price**. I preserve these visual results as demo values; they are not real business revenue or evidence of measured quality improvements. The documented outcome is analytical visibility, without measured savings or sales growth.

**Stack:** Power BI · DAX · Power Query · Excel · Dimensional Modeling · Data Quality.

## Demo screenshots

![Data quality; demo dates and values]({{ '/assets/img/projects/ventas-historicas/01-data-quality-overview.png' | relative_url }})

![Sales; demo dates and values]({{ '/assets/img/projects/ventas-historicas/02-sales-overview.png' | relative_url }})

![Toyota drill-down; global stock and demo values]({{ '/assets/img/projects/ventas-historicas/03-toyota-drilldown.png' | relative_url }})


</details>

</section>

<section id="content-es" lang="es" data-portfolio-lang="es" markdown="1">

Diseñé y construí un MVP Power BI de ventas históricas y calidad de catálogo con Power Query y DAX, y lo presenté a dirección. Relacioné defectos de datos con familias de relevancia comercial y documenté el modelo Power BI y sus reglas de calidad.



<figure class="architecture"><img src="{{ '/assets/img/architecture/sales-original-es.svg' | relative_url }}" alt="Flujo que construí"><figcaption>Flujo que construí</figcaption></figure>
<details class="technical-details" markdown="1">
<summary>Ver arquitectura, decisiones y resultados</summary>

Integré exportaciones del ERP de ventas, entradas de vehículos y stock.

> **Demo:** transformé fechas, importes y volúmenes por confidencialidad. Los períodos 2017–2032 y 2028–2032 son fechas transformadas, no una cronología laboral ni un período real acreditado. Las cifras siguientes son valores demo.

## Pipeline y decisiones técnicas

Preparé exportaciones de ventas, entradas de vehículos y stock actual con Power Query. Revisé tipos, claves nulas y duplicadas, identificadores y cardinalidad. Tras intentar relaciones físicas uno a muchos, adopté dimensiones desconectadas y medidas DAX con `TREATAS` porque las claves históricas no sostenían relaciones confiables. Mantuve filtros por fecha, fase y marca, además del drill-down comercial.



Definí el índice de calidad como promedio de disponibilidad de precio, completitud Brand/Model/Engine, `1 - Return Rate` y `1 - Generic Parts Rate`. Separé el donut técnico, que exige además **Version**, y el control **entrada ≤ venta**, que queda fuera del índice.

Conservé todas las fases para calidad y las fases Consolidation/Optimization para la vista comercial. Ordené las marcas por ingresos y las familias de piezas por unidades. Al seleccionar una marca, el stock permanece como referencia global; no representa el inventario de esa marca.

## Resultados y alcance

Identifiqué descripciones genéricas, atributos técnicos ausentes e inconsistencias en datos de vehículos y marcas. Crucé esos defectos con las familias más vendidas para orientar qué registros revisar primero. Presenté el MVP a dirección como prueba de concepto y documenté sus definiciones de calidad y ventas.

La demo muestra un índice **99% HIGH**, completitud estricta de aproximadamente **98,6%**, **€755.742 de Net Revenue (Demo)** y un ejemplo con filtro Toyota de **€70.242, 180 unidades y ~€390 de precio medio**. Conservo esos resultados visuales como demo; no son ingresos empresariales reales ni acreditan mejoras de calidad medidas. El alcance documentado es analítico, sin ahorro o aumento de ventas medidos.

**Stack:** Power BI · DAX · Power Query · Excel · Dimensional Modeling · Data Quality.

## Capturas de la demo

![Calidad de datos; fechas y valores demo]({{ '/assets/img/projects/ventas-historicas/01-data-quality-overview.png' | relative_url }})

![Ventas; fechas y valores demo]({{ '/assets/img/projects/ventas-historicas/02-sales-overview.png' | relative_url }})

![Drill-down Toyota; stock global y valores demo]({{ '/assets/img/projects/ventas-historicas/03-toyota-drilldown.png' | relative_url }})


</details>

</section>
