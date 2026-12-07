---
layout: post
title: "🚗 Vehicle Data Print — Automotive Homologation MVP"
date: "2025-06-05 12:00:00 -0300"
categories: [mvp, product]
project_type: mvp
image: "/assets/img/thumb.png"
tags: [React, TypeScript, FastAPI, Python, Supabase, Automotive Homologation, Vehicle Technical Data, Document Automation, Web Scraping, Human-in-the-Loop, DOCX Generation, Multilingual Application, WLTP, NEDC, Full-Stack MVP]
share-description: "I independently built Vehicle Data Print: 97 fields and DOCX in 10 languages. Validated by three technicians; 40–50 to about 15 minutes per vehicle. Commercial use did not continue."
subtitle: "I independently built Vehicle Data Print: 97 fields and DOCX in 10 languages. Validated by three technicians; 40–50 to about 15 minutes per vehicle. Commercial use did not continue."
permalink: /mvp/product/2025/06/05/mvp-homologaciones.html
bilingual: true
title-es: "🚗 Vehicle Data Print — MVP de homologación automotriz"
subtitle-es: "Desarrollé Vehicle Data Print de forma independiente: 97 campos y DOCX en 10 idiomas. Validado por tres técnicos; de 40–50 a unos 15 minutos por vehículo. Sin continuidad comercial."
header-summary: "Independent product \u00b7 Validated with real users"
header-summary-es: "Producto independiente · Validado con usuarios reales"
excerpt: "I independently built Vehicle Data Print: 97 fields, DOCX in 10 languages and human review. Validated by three technicians; commercial use did not continue."
---

{% include portfolio-language.html %}


<section id="content-en" lang="en" data-portfolio-lang="en" markdown="1">

## English

I independently designed and developed Vehicle Data Print from my automotive homologation experience. I brought vehicle technical data consolidation and document generation into a workflow that technicians could review. I offered it to COC Europe; I did not build it as part of my employment there.

<!--more-->

### Pipeline and technical decisions

I accepted up to three URLs from public technical sources, validated inputs and extracted specifications concurrently with Python and BeautifulSoup. I transformed each source into a canonical schema of **97 structured fields** and resolved differences through field-level priorities, including specific fuel, emissions and towing-mass rules.

```text
Up to three public sources → concurrent extraction → canonical schema
→ merge rules → technician review and correction
→ language-specific template → DOCX + exported-data snapshot
```

I built the frontend with React, TypeScript and Vite and the backend with FastAPI/Python. I integrated Supabase for authentication, PostgreSQL, template storage and user-specific history. Each export saved a snapshot of the submitted data in PostgreSQL; the DOCX was delivered to the user.

I kept every field editable before export. I generated documents with `docxtpl` and Jinja2 using controlled templates and translations, without external translation or an LLM at runtime. I covered identification, dimensions, masses, engine, transmission, body, WLTP/NEDC/Euro emissions and specific hybrid and electric vehicle fields.

### Validation and historical results

I developed the product over approximately **four months**. The documentation records daily use by **three homologation technicians**, approximately **125 vehicles processed in one month**, and a reduction from **40–50 minutes to around 15 minutes per vehicle**, with timing checked across **five vehicles**. Technicians retained final review and I reduced repetitive transcription; I have no quantified error-rate measurement.

I generated DOCX documents in **10 languages**: English, German, Portuguese, Italian, French, Dutch, Swedish, Romanian, Polish and Czech. These are document languages, separate from the portfolio's ES/EN versions.

**Status:** independent product validated with real users; commercial use did not continue because no subscription agreement was reached. It is not currently in operational use. I retain the original stack and the validation-period results.

### Public evidence and original stack

The [sanitized repository](https://github.com/MatiasMaher78/vehicle-data-print-portfolio) simplifies scrapers, transformations and rules; it excludes private DOCX templates. The [demo](https://www.youtube.com/watch?v=9V5ZQLSo84M) shows the workflow with anonymized vehicle data according to the original description.

**React · TypeScript · Vite · FastAPI · Python · Supabase · PostgreSQL · BeautifulSoup · Concurrent Web Scraping · docxtpl · Jinja2 · DOCX Generation · JWT Authentication.**

</section>

<section id="content-es" lang="es" data-portfolio-lang="es" markdown="1">

## Español

Diseñé y desarrollé Vehicle Data Print de forma independiente a partir de mi experiencia en homologación automotriz. Consolidé datos técnicos de vehículos y generación documental en un flujo revisable por el técnico. Lo ofrecí a COC Europe; no fue un desarrollo realizado como parte de mi empleo allí.

### Pipeline y decisiones técnicas

Recibía hasta tres URLs de fuentes técnicas públicas, validaba las entradas y extraía especificaciones de forma concurrente con Python y BeautifulSoup. Transformaba cada fuente a un esquema de **97 campos estructurados** y resolvía diferencias mediante prioridades por campo, con reglas específicas para combustible, emisiones y masas remolcables.

```text
Hasta tres fuentes públicas → extracción concurrente → esquema canónico
→ reglas de combinación → revisión y corrección del técnico
→ plantilla por idioma → DOCX + snapshot de datos exportados
```

Construí la interfaz con React, TypeScript y Vite, y el backend con FastAPI/Python. Integré Supabase para autenticación, PostgreSQL, almacenamiento de plantillas y un historial por usuario. Cada exportación guardaba un snapshot de los datos enviados en PostgreSQL; el DOCX se entregaba al usuario.

Mantuve todos los campos editables antes de exportar. Generé los documentos con `docxtpl` y Jinja2 usando plantillas y traducciones controladas, sin traducción externa ni LLM en runtime. Cubrí identificación, dimensiones, masas, motor, transmisión, carrocería, emisiones WLTP/NEDC/Euro y campos específicos para híbridos y eléctricos.

### Validación y resultados históricos

Desarrollé el producto durante aproximadamente **cuatro meses**. La documentación registra uso diario por **tres técnicos de homologación**, unos **125 vehículos procesados en un mes** y una reducción de **40–50 minutos a unos 15 minutos por vehículo**, con tiempos contrastados en **cinco vehículos**. Los técnicos conservaron la revisión final y reduje la transcripción repetitiva; no dispongo de una tasa cuantificada de errores.

Generé DOCX en **10 idiomas**: inglés, alemán, portugués, italiano, francés, neerlandés, sueco, rumano, polaco y checo. Estos son idiomas de documentos, distintos de las versiones ES/EN del portfolio.

**Estado:** producto independiente validado con usuarios reales; no continuó comercialmente porque no se alcanzó un acuerdo sobre la suscripción. No está actualmente en uso operativo. Conservo el stack original y los resultados del período de validación.

### Evidencia pública y stack original

El [repositorio sanitizado](https://github.com/MatiasMaher78/vehicle-data-print-portfolio) simplifica scrapers, transformaciones y reglas; no incluye las plantillas DOCX privadas. La [demo](https://www.youtube.com/watch?v=9V5ZQLSo84M) muestra el flujo con datos de vehículo anonimizados según la descripción original.

**React · TypeScript · Vite · FastAPI · Python · Supabase · PostgreSQL · BeautifulSoup · Concurrent Web Scraping · docxtpl · Jinja2 · DOCX Generation · JWT Authentication.**

</section>
