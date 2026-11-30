---
layout: post
title: "🧠 Autoparts Integrator — Computer Vision Pipeline for Autoparts Cataloguing"
subtitle: "A YOLO-based detection and human-in-the-loop system that turns raw vehicle photos into structured, exportable parts data"
date: 2026-07-28 12:00:00 -0300
categories: [cv, automation]
project_type: cv
image: "/assets/img/thumb.png"
share-description: "Independent product in active development: a YOLO-based detection and human-in-the-loop system that turns raw vehicle photos into structured parts data, with a provenance-tracked dataset layer (Dataset Factory)."
tags: [Computer Vision, YOLO, Object Detection, ONNX, OCR, FastAPI, React, TypeScript, Streamlit, Human-in-the-Loop, Data Quality, Dataset Engineering, CVAT, Automotive, Python, SQLite]
comments: false
---

**Independent product · In active development · Locally tested end-to-end · No external users · Not commercially deployed**

Cataloguing used autoparts starts with a photo. Someone has to look at it, figure out what part it is, match it to the right vehicle, and get it into a system correctly enough to publish. **Autoparts Integrator** is an independent product I'm building for automotive dismantlers: businesses that dismantle vehicles and catalogue reusable parts. It automates the parts of that flow that can be automated safely, and routes the rest to a human — by design, not by accident.

**Status verified as of 28 November 2026:** the CV pipeline was tested end-to-end locally, from photos and a vehicle-specific parts inventory spreadsheet to output Excel generation. Dataset Factory completed this stage of dataset cleanup and V4/V6 evaluation. Selective Vision-Language Model (VLM) assistance remains a proposed next step.

<!--more-->

## The operational problem

In automotive parts operations, part identification from photos is repetitive, error-prone, and hard to scale consistently. Getting a part wrong — or worse, mixing up a left/right symmetric part — has a real cost: broken listings, wrong pricing, wasted stock movements.

The goal isn't to remove human judgment. It's to automate cases supported by sufficient evidence and concentrate manual effort exactly where it's needed.

## What is implemented

A photo intake and detection pipeline with a human review layer built into the core design, not bolted on:

1. **Intake** — a watcher monitors Google Drive for new vehicle photo folders and queues a job per vehicle. A normalized parts inventory Excel file supplies the eligible catalogue rows for that vehicle.
2. **Quality gate** — resolution, blur, brightness and perceptual-hash checks route unsuitable or similar images to review before operational detection; the photos are retained.
3. **Detection and business rules** — YOLO (ONNX, CPU inference) produces visual detections. Integrator reconciles them with eligible parts-catalog candidates using explicit mappings, confidence gates and ambiguity/laterality checks. Confidence does not resolve competing catalogue rows or prove the identity of the exact physical part.
4. **OCR validation (optional, off by default)** — for auto-assigned parts, a deterministic OCR step (OCR.space or self-hosted PaddleOCR) reads part labels. A rule-based scoring engine — regex brand matching, per-class thresholds, penalty rules for known false-positive patterns — decides READY / REVIEW / FAILED. No model does the reasoning here; it's an auditable, hand-tuned decision layer.
5. **Human-in-the-loop review** — a Streamlit tool lets an operator resolve the review queue and correct OCR candidates. Ambiguous cases and proposals without sufficient evidence for the exact parts-catalog record require review before acceptance.
6. **Export** — Integrator's Excel writer uses an ERP-compatible Excel import layout for the target automotive recycling business, generating files for operator review and subsequent import.

A FastAPI backend and a separate React + TypeScript frontend expose the same flow as a web application, alongside the internal Streamlit operator tool. The application runs in development and internal testing; it has no external users and is not commercially deployed.

Dataset Factory supports this pipeline as the subsystem for data governance, training-data preparation and model evaluation.

## Model status and V4/V6 evaluation

- **V4 ABCDE** remains the documented operational reference.
- **V6 R0, epoch 23** is the basis for further CV development. Its checkpoint was selected on VAL. The local end-to-end test used an isolated V6 adapter with real Integrator functions; V6 has not been promoted to production.

The November evaluation compared V4 and V6 at identified scopes:

| Evaluation | Scope | Reported visual-family coverage |
| --- | --- | --- |
| Historical R4 replay | 499 photos from 7 vehicles; in the reviewed Yaris/León subset, 66 of 84 photos were comparable | V4: 17/66; V6: 18/66 |
| Citroën C3, Seat Ibiza and Peugeot 2008 pilot | 30 human-confirmed photos, at a detection threshold of 0.25 | V4: 6/30; V6: 6/30 |

These are visual-family coverage results, not accuracy at the exact parts-catalog record level. Several pilot photos are different views of the same physical part. Results vary by vehicle, and model promotion requires an independent evaluation appropriate to the assignment decision.

## Evaluation and safety infrastructure

Implemented and covered by tests, but intentionally **not** connected to product decisions yet:

- an **independent evaluation harness** with a sealed holdout gate and a read-only metrics report;
- a **versioned `SAFE_AUTO` policy registry** — every policy is created as `DISABLED`, and promotion is blocked until acceptance criteria (minimum sample size, precision, tolerated false-auto rate) are formally defined. No runtime code consults it yet;
- **fail-closed evidence reducers** — a safety layer that can only rule candidates out, never invent new ones — built as a standalone primitive, not yet wired into the decision path;
- an isolated **shadow path for the new visual taxonomy**, disabled by default.

An October 2026 collection recorded 1,366 pytest test cases.

Still designed but not implemented: **W1-B** (separating CV visual identity from ERP business identity from the physical part instance) and **photo-reuse lineage** (bounded, non-transitive rules for photos shared across near-identical parts). Both remain prerequisites for completing the identity/lineage architecture and enabling the new `SAFE_AUTO` policies.

## Local end-to-end validation — November 2026

The documented run on **28 November 2026** (`v6_r0_epoch23_20261128_v1`) processed **218 photo files from 12 vehicles** and generated **12 Excel files with no inference or writer execution errors**. Photo identity was checked by vehicle, path and SHA-256. The run reused Integrator's preprocessing, quality checks, candidate reconciliation, assignment branch and Excel writer, with an isolated V6 adapter and a local persistence ledger. It validates the local flow through Excel generation; it does not establish a commercial deployment or validation by external users.

Execution success does not establish assignment correctness. The run produced **23 automatic proposals** and **195 photos pending review**. The subsequent audit found **6 of the 23 proposals incorrect**, **17 with insufficient evidence**, and **0 confirmed correct at the exact parts-catalog record level**. The 17 unresolved cases prevent a final precision estimate; they have not been established as incorrect. All 23 proposals are retained for review before acceptance.

Confirmed errors included an airbag ring proposed as an ignition lock, and a door photo and four wing/fender photos proposed as a bonnet. A matching visual family, a single eligible parts-catalog record or a high confidence score alone cannot establish the identity of the exact unit. Human review is a necessary control against silent assignment errors.

### Earlier pipeline stress test

An earlier stress test reported 1,671 real photos from a single vehicle, 0 processing errors and approximately 1.2s/image with CPU-only inference. This is a separate historical execution result, not a measurement of assignment accuracy or latency for the November V6 run.

## Dataset Factory — status (November 2026)

**Dataset Factory** is the data governance layer that turns the pipeline's legacy classes and historical annotations into a clean, provenance-tracked training dataset. This stage of cleanup and V4/V6 evaluation is complete:

- **V6 dataset:** **12,539 images and 161 visual classes**, partitioned into **8,777 TRAIN, 1,881 VAL and 1,881 TEST** images.
- **Governance:** consolidated taxonomy, annotations and bounding boxes, photo provenance, duplicate handling and splits grouped by instances.
- **Evaluation:** V4/V6 comparisons and class-focused audits are documented. V4 remains the operational reference; V6 R0, epoch 23, provides the development baseline.
- **Coverage and annotation limitations:** audits of complete instrument clusters and steering wheels identified a need for more diverse physical parts, vehicles and full-object views, with tighter object boxes where appropriate. The causes of the observed failures remain open.
- **Independence limitation:** **1,483 of the 1,881 V6 TEST images** overlap with historical V4 TRAIN. A comparison for model promotion requires independent examples and a human reference suited to visual-family recognition or exact-row assignment, as applicable.

That's the point this project is built to demonstrate: not a single trained detector, but the data and evaluation infrastructure to replace and improve that detector safely, repeatedly, over time.

## Proposed next step — selective VLM assistance

The hybrid architecture is **proposed and not implemented**. The CV module would direct the flow and request a VLM only for selected visual ambiguities, supplying traceable images, eligible candidates and a specific question. The proposed response contract allows a supplied candidate, `NONE_OF_THE_ABOVE` or `ABSTAIN`; Integrator would validate the response and retain decision authority. Insufficient evidence of the exact unit would still require human review or additional evidence.

The proposed initial evaluation is offline, in suggestion mode with human review, comparing CV alone and CV + VLM on the same cases with a prior human reference. Provider, model, local or remote hosting and activation policy remain undecided; cost and latency remain to be measured.

## Stack

**Python** · **YOLO (ONNX Runtime)** · **OCR (OCR.space / PaddleOCR)** · **FastAPI** · **React + TypeScript** · **Streamlit** · **SQLAlchemy + SQLite** · **Google Drive API** · **CVAT** · **pytest**

<!--
Agregar capturas cuando estén disponibles, siguiendo el mismo patrón que las otras páginas:

![Detection example](https://matiasmaher78.github.io/assets/img/projects/autoparts-integrator/01-deteccion.png)
![Review queue (HITL)](https://matiasmaher78.github.io/assets/img/projects/autoparts-integrator/02-review-queue.png)
![Excel export](https://matiasmaher78.github.io/assets/img/projects/autoparts-integrator/03-export.png)
-->
