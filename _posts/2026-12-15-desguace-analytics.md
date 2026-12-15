---
layout: post
title: desguace-analytics
date: 2026-12-15 12:00:00 -0300
categories:
- data-engineering
- elt
project_type: automation
image: /assets/img/thumb.png
tags:
- Python
- DuckDB
- dbt
- pytest
- Airflow 3
- Docker Compose
- GitHub Actions
subtitle: I built a local, zero-cost ELT pipeline on Argentina's open vehicle-deregistration data that tells a licensed dismantler which parts are worth dismantling, how much stock sits idle and which cars are worth buying.
share-description: I built a local, zero-cost ELT pipeline on Argentina's open vehicle-deregistration data that tells a licensed dismantler which parts are worth dismantling, how much stock sits idle and which cars are worth buying.
bilingual: true
title-es: desguace-analytics
header-summary: Data Engineering / ELT
header-summary-es: Ingeniería de datos / ELT
subtitle-es: Construí un pipeline ELT local y gratuito sobre datos abiertos de bajas de autos en Argentina que le dice a un desarmadero habilitado qué piezas conviene desmontar, cuánto stock está parado y qué autos conviene comprar.
excerpt: I built a local, zero-cost ELT pipeline on Argentina's open vehicle-deregistration data that tells a licensed dismantler which parts are worth dismantling, how much stock sits idle and which cars are worth buying.
permalink: /data-engineering/elt/2026/12/15/desguace-analytics.html
stack-key: desguace
---

{% include portfolio-language.html %}

<section id="content-en" lang="en" data-portfolio-lang="en" markdown="1">

A vehicle dismantler makes money on a few parts and loses it on many. I built a local ELT pipeline (Python → Parquet → DuckDB + dbt) on official DNRPA deregistration data that answers the owner's business questions and checks the dismantling law automatically.

**Key finding (real data, snapshot as of Dec 9, 2026):** from November 2025 to September 2026, **53.6%** of Argentina's car deregistrations went through legal parts recovery. Source: DNRPA, [datos.jus.gob.ar](https://datos.jus.gob.ar/dataset/bajas-de-autos).

Market data is real (DNRPA). The dismantler's operation (parts, stock, margins) is simulated on real vehicles, with assumptions documented in the repo.

![% of deregistrations with parts recovery by province]({{ '/assets/img/projects/desguace-analytics/recupero_por_provincia_neutral_en.png' | relative_url }})

## Design decisions

- **The law as tests:** the rules of Ley 25.761 and Decreto 536/2025 run as data tests and ingestion contracts.
- **Idempotent per period:** reprocessing a month replaces its partition, never appends to it, so it does not duplicate rows.
- **Optional Airflow without duplicated logic:** each DAG task calls `pipeline.py --step`, and `python pipeline.py` still runs everything with one command.

**Stack:** Python · DuckDB · dbt · pytest · Airflow 3 · Docker Compose · GitHub Actions.

The [repository on GitHub](https://github.com/MatiasMaher78/desguace-analytics) has the code, the tests and the documented assumptions.

</section>

<section id="content-es" lang="es" data-portfolio-lang="es" markdown="1">

Un desarmadero gana plata con pocas piezas y la pierde con muchas. Construí un pipeline ELT local (Python → Parquet → DuckDB + dbt) sobre datos oficiales de bajas de la DNRPA que responde las preguntas de negocio del dueño y controla automáticamente la ley de desarmaderos.

**Dato clave (real, corte del 9-dic-2026):** entre noviembre de 2025 y septiembre de 2026, el **53,6%** de las bajas de autos del país se hicieron con recuperación de piezas. Fuente: DNRPA, [datos.jus.gob.ar](https://datos.jus.gob.ar/dataset/bajas-de-autos).

El dato de mercado es real (DNRPA). La operación del desarmadero (piezas, stock, márgenes) es simulada sobre vehículos reales, con supuestos documentados en el repo.

![% de bajas con recuperación de piezas por provincia]({{ '/assets/img/projects/desguace-analytics/recupero_por_provincia_neutral_es.png' | relative_url }})

## Decisiones de diseño

- **La ley como tests:** las reglas de la Ley 25.761 y del Decreto 536/2025 corren como tests de datos y contratos de ingesta.
- **Idempotencia por período:** reprocesar un mes reemplaza su partición, nunca la agrega, así que no duplica filas.
- **Airflow opcional sin duplicar lógica:** cada tarea del DAG llama a `pipeline.py --step`, y `python pipeline.py` sigue corriendo todo con un solo comando.

**Stack:** Python · DuckDB · dbt · pytest · Airflow 3 · Docker Compose · GitHub Actions.

El [repositorio en GitHub](https://github.com/MatiasMaher78/desguace-analytics) tiene el código, los tests y los supuestos documentados.

</section>
