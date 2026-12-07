# Autoparts Integrator and Dataset Factory
## Case study — automotive operations, data engineering and computer vision

**Project author and creator:** Matías Maher  
**Phase closed on:** December 3, 2026  
**Technical basis:** the comprehensive audit dated November 28, 2026, and decisions documented throughout the project.  
**Status:** development and evaluation phase closed for documentation and professional communication. I do not plan to put this version into production.

---

## Overview

I conceived and built Autoparts Integrator and its Dataset Factory subsystem. I defined the problem, designed the process and made the technical and business decisions presented in this case study.

Autoparts Integrator grew out of a specific problem in vehicle dismantling: linking photographs of dismantled parts to the correct items in an inventory. The inputs combine images, an Excel catalog and operational knowledge that is not always recorded consistently. A single part may have multiple views, partially readable reference numbers, alternative names and commercial variants that are difficult to distinguish visually.

I addressed this problem through an ingestion workflow, quality checks, visual detection, catalog mappings, human review and output file generation. I developed Dataset Factory as the subsystem responsible for preparing, cleaning, organizing and evaluating the computer vision data and models used by Autoparts Integrator.

The experience showed that the challenge involves several distinct decisions: recognizing a visual family, matching it to an inventory row, verifying the part's identity and delivering a usable photograph in the correct place. Each requires its own evidence and controls.

Documented results include a materialized corpus of 12,539 observations across 161 classes, a retrospective model comparison with persisted outputs for 499 photographs, and a local V6 trial processing 218 image files from 12 vehicles and generating 12 Excel workbooks. Evaluation also revealed important limitations. The local trial wrote zero links to `UrlFotos`; an audit of 23 automatic proposals found 6 incorrect assignments and 17 with insufficient evidence to confirm the exact inventory row.

This closeout preserves both the progress and those limitations. Its professional value lies in the process I built, the connection between automotive knowledge and software, data quality and evidence-based decisions. I do not present the evaluated version as a fully validated production solution.

---

## 1. The business problem

### 1.1 A photograph and an inventory row describe different things

A catalog row may represent a specific part with an inventory number, a name, a reference number and vehicle information. A photograph shows an appearance under particular conditions. The relationship between these sources has to be established.

A model may recognize a steering wheel without determining which inventory unit it belongs to. It may identify a family shared by left- and right-hand variants that the catalog keeps separate. It may also receive a close-up of a label belonging to a part the operator knows, even though the isolated image does not reveal the part's shape.

My original goal with Autoparts Integrator was to assist this matching process. A useful business result had to be a traceable association between the photograph and the part's inventory row, delivered in a file compatible with the existing workflow.

### 1.2 Real-world conditions that influenced the design

I worked with photographs of dismantled parts showing physical dirt, wear, reflections, varying backgrounds, different orientations and close-ups of connectors or labels. This visual complexity adds to data problems such as repeated filenames, missing reference numbers and differences between vocabularies.

Physical dirt on a part can be a valid characteristic of the domain. Dirty data includes issues such as an incorrect label, a redundant transformation or lost provenance. Data cleaning had to distinguish these situations to avoid removing useful examples of the real environment.

I used my automotive knowledge to decide what labels meant, which variants needed to remain distinct and which questions could be answered visually. I translated that knowledge into explicit rules rather than leaving it entirely to the operator's interpretation.

### 1.3 Scope of the expected benefit

I wanted to reduce repetitive manual work and matching errors while retaining human involvement when evidence was insufficient. There is no independent baseline of time or costs preceding the project. Consequently, this case study does not claim a percentage of savings, staff reduction or measured financial return.

Commercial viability at scale remained unproven. The experience did identify technical requirements, data needs and maintenance effort relevant to any future continuation.

---

## 2. One system with two complementary responsibilities

**Autoparts Integrator** organizes the assisted cataloging workflow. It receives inputs, applies rules, calls the visual component, preserves decisions and prepares outputs.

**Dataset Factory** is its data and computer vision subsystem. It manages provenance, annotations, visual taxonomy, cleaning, data partitions and model evaluation.

The **operator** provides business context, confirms or corrects associations and resolves situations that cannot be decided with the available evidence. Those decisions can contribute material for evaluation or future datasets, provided annotation and provenance requirements are checked.

### Diagram 1. System map

```mermaid
flowchart TD
    B["Business: parts, variants and catalog"] --> I["Autoparts Integrator"]
    B --> D["Dataset Factory"]
    D -->|"Models, taxonomy and evaluation"| I
    I -->|"Proposals and uncertainty"| O["Operator"]
    O -->|"Confirmations and corrections"| I
    I -->|"Candidate evidence for review"| D
    I --> S["Excel output"]
```

*The diagram summarizes responsibilities. Returning evidence to Dataset Factory requires curation; it does not represent an implemented continuous learning loop.*

This separation allowed me to analyze a dataset issue, a detector failure and an incorrect business workflow decision independently. It also kept Dataset Factory connected to the process it was intended to support, rather than treating it as a separate product.

---

## 3. Architecture and operational workflow

### 3.1 Intended workflow

The starting point is a set of photographs and an inventory Excel workbook associated with a vehicle. The system validates the inputs, prepares the catalog context and organizes processing into a job: a traceable unit of work.

Quality checks assess image conditions. The CV component produces detections with a class, confidence score and location. A mapping layer translates visual classes into the vocabulary used by the catalog. Reconciliation checks whether those detections are compatible with candidate inventory rows.

Rules determine whether there is an automatic proposal or the case requires review. The decision must be persisted with its context and passed to the Excel writer. Complete delivery also requires the link to point to the correct photograph and be usable by the recipient of the file.

### Diagram 2. Operational workflow and trial boundary

```mermaid
flowchart TD
    A["Photos and inventory Excel"] --> B["Validation and quality checks"]
    B --> C["CV and catalog mappings"]
    C --> D{"Rule outcome"}
    D -->|"Unique candidate and AUTO conditions"| E["Automatic proposal"]
    D -->|"Uncertainty, absence or conflict"| F["Human review"]
    E --> G["Decision records and export"]
    F -->|"Recorded resolution"| G
    G --> H["Excel generated in the local trial"]
    H -.-> J["Correct links and effective delivery: unverified"]
```

*This summarizes the design and local trial. It does not represent a verified complete execution of all services. The trial's AUTO proposals were audited afterward, with a recommendation to hold them for review.*

### 3.2 Stack: tools, tasks and purpose

I organized the stack around the data flow. Each tool had a concrete role: reading inputs, validating images, recording decisions, running a model or preparing an output. The table distinguishes inspected implementations from verified executions; it does not imply that every tool was active together in the final trial.

| Task | Tools or formats | What they were used for | Documented scope |
|---|---|---|---|
| Coordinate processing | Python | Implement validations, transformations, rules and evaluation scripts. | Project code and local trial artifacts. |
| Expose user operations | FastAPI | Provide endpoints for jobs, photographs, candidates, review and export. | Inspected implementation; no certification of a currently active service. |
| Model and persist relationships | SQL and SQLite | Link vehicles, images, inventory rows, detections and decisions; preserve snapshots and transactions. | Inspected schemas and code. |
| Evolve the schema | Alembic | Version changes to tables and persistence structures through migrations. | Migrations present; no certification of the current state of a remote database. |
| Read and deliver inventory | OpenPyXL and XLSX | Read cells and headers, validate structure, and generate or enrich output workbooks. | Twelve Excel workbooks generated in the local trial; links pending. |
| Decode and prepare photographs | Pillow and NumPy | Read images, work with arrays and prepare detector inputs. | Preparation documented in local inference. |
| Check visual quality | OpenCV | Calculate signals such as blur and brightness to determine which images require review. | Implemented controls and reasons preserved in the trial. |
| Detect parts | YOLO | Train and evaluate models that propose visual families and object boxes. | Historical training artifacts and persisted V4/V6 predictions. |
| Separate training from inference | ONNX and ONNX Runtime | Preserve the exported model and run its predictions locally on CPU. | Identified weights and verified local executions. |
| Review proposals | React, TypeScript and Vite | Build the review interface: display photographs and candidates and send decisions to the backend. | Code present; no claim of production adoption. |
| Explore a manual workflow | Streamlit | Implement a historical interface for photograph matching and export. | Earlier workflow with differences from the later writer. |
| Integrate input folders | Google Drive and its API | Query folders, retrieve files and provide storage and publishing capabilities. | Components present; the final V6 trial used local inputs. |
| Explore reference reading | Windows.Media.Ocr | Read visible text on labels and record candidate reference numbers. | Separate trial; no general validation of exact assignment through OCR. |
| Verify content identity | SHA-256 and manifests | Check the bytes of images, models and inputs while preserving context and source paths. | Verification in artifacts; documented runtime gaps remain. |
| Review visual similarity | Perceptual hashing | Flag visually similar images for quality controls or review. | Similarity does not prove part identity or independently authorize exclusion. |
| Preserve and analyze results | CSV, JSONL and NumPy arrays | Store detections, scores, boxes and decisions for auditing without repeating inference. | Persisted outputs used in comparisons. |
| Preserve logic and decisions | Git, GitHub and Markdown | Version code and organize documentation, closeouts and the project explanation. | Audited local history; I preserved the project and its documentation on GitHub. |

**How the tools worked together on a task.** To evaluate a photograph, Python coordinated preparation with image and array libraries; ONNX Runtime ran the model; rules matched the output against the inventory; result files preserved the decision for inspection. OpenPyXL generated the Excel output. The existence of that output did not automatically establish exact identity or published links.

**How they worked together to build the dataset.** Manifests, hashes and visual review helped organize sources and detect redundancy. Documented annotations and partitions defined which observations were used to train or evaluate YOLO. Reports preserved exclusions and the limits of independence that were found.

### 3.3 Responsibility boundaries

I prioritized an Excel output and decided to avoid direct writes to ERP or CRM systems. This allowed work on copies, inspection of results and a separation between proposals and their application to the business system.

The audit found gaps between some assignment and export paths, as well as differences between writers for `Fotos` and `UrlFotos`. It also identified an insertion path where the processor left the image SHA null, although the trials preserved hashes in manifests. Therefore, traceability demonstrated in a trial cannot automatically be attributed to every product workflow.

These gaps are documented as the final state of this phase. Fixing them is outside the scope of this closeout.

---

## 4. Dataset Factory: building a usable visual dataset

### 4.1 Provenance and identity

I started with historical data and training artifacts. Interpreting them required linking files, content, labels, classes and origins.

An image's filename does not determine its content. Two folders may contain identically named files representing different photographs. Conversely, two different names may store exactly the same bytes. SHA-256 helped verify content identity, while paths and vehicles preserved context.

Repeated filenames posed a risk to ingestion, joins and traceability. In the evaluated inference setup, the detector received pixels transformed into tensors; the filename was not a visual feature learned during that execution.

### 4.2 Curation and annotations

I included reviews of sources, duplicates, redundant transformations, label formats and box geometry in the cleaning process. Exclusion reasons and representative images were preserved where appropriate.

Automatic similarity signals were used to support review. A similar-looking image was not treated as proof of an identical physical part. Different views of a part can provide useful information; rotations of the same frame do not necessarily add source diversity.

Some labels initially considered invalid were also found to use segmentation formats that had been interpreted with a bounding-box parser. This highlighted the importance of checking the data contract before attributing a problem to poor human annotation.

### 4.3 Data partitions and evaluation

TRAIN is used to fit the model. VAL informs development and selection decisions. TEST is reserved for evaluation under a defined protocol. That separation loses value if related images are distributed across sets in a way that makes it easier to recognize previously seen examples.

I checked content matches and documented relationships between observations. Group-based splitting aimed to keep known related images together. The absence of reliable vehicle provenance for part of the historical material prevented certification of absolute separation by vehicle or physical part.

A different question was also evaluated: whether V6's internal TEST set was independent of V4's historical training data. It was not. A dataset may be appropriate within one version yet unsuitable for comparing versions with different training histories.

### Diagram 3. Data and model lifecycle

```mermaid
flowchart TD
    A["Sources, images and labels"] --> B["Identity, inventory and provenance"]
    B --> C["Curation and annotation review"]
    C --> D["Groups and TRAIN / VAL / TEST partitions"]
    D --> E["Training and candidate selection"]
    E --> F["ONNX export and evaluation"]
    F --> G{"Documented decision"}
    G -->|"Retain candidate and limitations"| H["Versioned model, mapping and reports"]
    G -->|"Data issues identified"| C
```

*This is the subsystem's working cycle. Returning to curation represents a possible authorized iteration, not continuous retraining. Delivering an identified artifact does not mean promoting it to production.*

### 4.4 Materialized corpus results

| Item | Documented result |
|---|---:|
| Starting records | 13,467 |
| Active observations | 12,539 |
| Inactive records | 928 |
| Visual classes | 161 |
| TRAIN | 8,777 |
| VAL | 1,881 |
| TEST | 1,881 |

The 928 inactive records comprised 80 non-real artifacts and 848 redundant source transformations, using the process's categories. Materialization preserved integrity and geometry checks.

These numbers describe observations. They do not represent 12,539 distinct physical parts or establish exhaustive visual review of every class. The result was a more structured, auditable dataset, with semantic and provenance limitations still identified.

---

## 5. Decisions connecting business and software

I made the following decisions while building and evaluating the project. They form the core of this case study. Each distinguishes the problem, options, chosen approach, evidence and consequences. The alternatives describe paths considered or implicit in the design; not all were implemented or tested.

### 5.1 Use the catalog to provide context for proposals

**Problem.** A detection may refer to a family that is absent from the parts listed in the vehicle's workbook.

**Options.** Assign by the highest-confidence visual class or check detections against the input catalog.

**Chosen approach.** I decided to build catalog candidates and preserve the row involved in reconciliation. Ambiguity between multiple rows requires an additional resolution step.

**Evidence.** The audit found components for building candidates, preserving snapshots and reconciling detections with rows. It also found a case in which an instrument cluster photograph was interpreted as a climate-control panel and matched an existing control-panel row.

**Consequence.** Restricting the candidate universe to the catalog prevents some out-of-context proposals, but does not independently correct a wrong visual classification. The case separated logical compatibility from real identity.

### 5.2 Separate visual family from commercial identity

**Problem.** A visual family may group variants that the business must keep distinct, such as position, side or reference number.

**Options.** Require the image to resolve every catalog detail or introduce a visual taxonomy with explicit mappings to business categories.

**Chosen approach.** I decided to maintain a separate visual layer and preserve the commercial distinctions needed for final resolution.

**Evidence.** The frozen mapping defined 161 visual targets. Some groupings consolidated related names without merging their commercial codes into a single identity.

**Consequence.** It became possible to evaluate family recognition without claiming that the model already identified the exact unit. Questions requiring an OEM reference, context or human involvement remained visible.

### 5.3 Normalize human labels while preserving the original text

**Problem.** While reviewing photographs, I annotated parts using the names I remembered. Differences in spelling or terminology could unnecessarily block a comparison.

**Options.** Redo all labels, create new classes or translate annotations into the application's vocabulary.

**Chosen approach.** I decided to preserve the original text and document its mapping to the catalog. Only genuine ambiguities in meaning needed clarification.

**Evidence.** For specific photographs, I confirmed equivalences such as “heating controls” with the climate-control family and “instrument panel” with the complete instrument cluster. Approval of two clusters expanded the pilot from 14 to 16 comparable photographs without changing the hit numerators.

**Consequence.** Evaluation could proceed without requiring the operator to memorize technical names. Equivalences approved for a case did not become global mergers of distinct catalog entries.

### 5.4 Identify images by content and preserve their context

**Problem.** Files had repeated names, and some folders had moved.

**Options.** Rename everything, trust historical paths or combine hashes with context and manifests.

**Chosen approach.** I decided to verify content SHA-256, record paths and vehicles, and preserve originals during trials.

**Evidence.** The batch of 218 files contained 202 unique hashes. Another historical reconstruction located candidates for 109 photographs, but lacked the hash record from the time V4 originally ran.

**Consequence.** Verifiable current identity was distinguished from a reconstructed historical relationship. A current hash cannot retrospectively prove which bytes an old run consumed without a manifest.

### 5.5 Review before excluding and preserve useful diversity

**Problem.** Aggressive cleaning could remove valid views or mistake a transformed photograph for a new independent example.

**Options.** Delete based on automatic filters or use filters to propose cases for review.

**Chosen approach.** I decided to record candidates and human decisions, retain uncertain cases and distinguish exact duplicates, redundant transformations and different views.

**Evidence.** The data architecture record dated August 31 defined those criteria. A later instrument-cluster audit reviewed exclusions of rotations of the same frame; it did not establish loss of different physical parts in the inspected pairs.

**Consequence.** Cleaning gained traceability. Fewer files after cleaning do not independently demonstrate lost diversity or guarantee a better model.

### 5.6 Check overlap before comparing models

**Problem.** V6's TEST set could contain images used during V4 development.

**Options.** Use it directly as a shared benchmark or check the models' historical exposure.

**Chosen approach.** I decided to inspect matches and restrict the scope of conclusions when independence was insufficient.

**Evidence.** Of V6's 1,881 TEST images, 1,483 exactly matched historical V4 TRAIN images, and a further 275 matched only V4 VAL images.

**Consequence.** That TEST set was ruled out as an independent benchmark between versions. Replays retained diagnostic value with explicit limitations. Leakage prevention became part of interpreting results.

### 5.7 Reuse predictions and audit before repeating inference

**Problem.** An unsatisfactory result could arise from output interpretation, mapping, thresholds or model behavior.

**Options.** Rerun inference and change parameters or inspect persisted results first.

**Chosen approach.** I decided to check the photograph-to-output link, class, confidence, box and retained rows while preserving the original protocol.

**Evidence.** The focused audit reproduced all 15 reported V6 detections from the 30-photo batch. For the 16 instrument-cluster and steering-wheel photographs examined, the best stored scores for expected classes were far below 0.25.

**Consequence.** A moderate threshold reduction did not adequately explain how those families could be recovered. Inspection reduced uncertainty without assigning an internal cause that the outputs could not establish.

### 5.8 Keep human review and abstention as valid outcomes

**Problem.** Model confidence and a single candidate row could produce an incorrect acceptance.

**Options.** Prioritize AUTO volume or hold cases when identity evidence was insufficient.

**Chosen approach.** I decided to audit proposals and retain review or abstention when the association could not be established.

**Evidence.** The audit of 23 AUTO proposals found 6 incorrect and 17 with insufficient evidence. Cross-family confusions included fenders proposed as hoods.

**Consequence.** The recommendation was to hold all 23 proposals. The score was not treated as a guarantee of commercial identity. Uncertainty became a workflow state that needed to be recorded.

### 5.9 Separate operational decisions from training annotations

**Problem.** Resolving a catalog row does not necessarily produce a valid box or a complete visual label.

**Options.** Reuse every human decision as a training label or require an additional annotation contract.

**Chosen approach.** I decided to distinguish business resolution from the ground truth required to train and evaluate a detector.

**Evidence.** The audit found a path where a positive annotation without a box could become an empty label during export. This was a code finding; new damage to a particular training run was not established.

**Consequence.** An operational correction remained candidate evidence for curation. The system was not described as automatically learning from each operator intervention.

### 5.10 Close the phase at the scope reached

**Problem.** Expanding diversity, reviewing labels and verifying assignments for many families demanded sustained effort that was difficult to maintain individually.

**Options.** Continue indefinitely, narrow the scope of a future version or close the work as documented development and evaluation.

**Chosen approach.** I decided to close this phase, preserve my work on GitHub and turn the experience into a technical and business case study.

**Evidence.** The audit established capabilities, results and gaps. I explicitly decided not to take this version into production and to prioritize documentation and professional content.

**Consequence.** Limitations stopped being an obligatory immediate task list. They remain documented as context for possible continuation, without a commitment to execute it.

---

## 6. Evaluation: what the trials actually showed

### 6.1 Four different questions

| Question | What needs to be verified |
|---|---|
| Did the model emit any detection? | An output, class and score under a defined threshold. |
| Did it include the photograph's primary family? | A human label and an approved class equivalence. |
| Does the photograph match the exact row? | Sufficient part identity, variant information and context. |
| Was delivery completed? | A persisted association, usable link and correct output cell. |

I used these distinctions to avoid treating the presence of detections as hits or family coverage as assignment precision.

### 6.2 Retrospective V4/V6 comparison

Outputs from both models were preserved for 499 photographs from 7 vehicles. Within that replay, human review of 84 photographs yielded 66 comparable cases and 18 exclusions under the analysis rules.

| Subset | Comparable photographs | V4 includes the primary family | V6 includes the primary family |
|---|---:|---:|---:|
| Vehicle A | 29 | 6/29 | 1/29 |
| Vehicle B | 37 | 11/37 | 17/37 |
| **Total** | **66** | **17/66 — 25.76%** | **18/66 — 27.27%** |

The criterion was at least one detection of the primary family with a score ≥0.25. Other detections could exist in the same photograph. These values therefore represent retrospective family coverage, not object precision, recall or mAP, nor exact-row assignment accuracy.

The aggregate difference was one photograph. Results varied by vehicle and family. They do not support general V6 superiority or a final selection based on a universal advantage.

### 6.3 Local trial with an inventory catalog

The pending-image batch exercised Integrator components with V6 through an isolated adapter and verified local inputs.

| Measure | Result |
|---|---:|
| Image files processed | 218 |
| Unique content hashes under SHA-256 | 202 |
| Vehicles | 12 |
| Catalog rows | 25 |
| Photographs with detections before operational filters | 94 |
| Photographs with operational detections | 33 |
| AUTO proposals | 23 |
| Pending review in the original result | 195 |
| Excel workbooks generated | 12 |
| Links written to `UrlFotos` | 0 |

No execution errors were recorded in that run. The 195 pending cases were distributed among no operational detection, low confidence, no catalog match and blur, similarity or brightness filters.

The subsequent audit of the 23 proposals retained this result:

| Exact-assignment status | Count |
|---|---:|
| Confirmed incorrect | 6 |
| Insufficient evidence | 17 |
| Verified correct at the exact-row level | 0 |

The 17 unresolved cases are not counted as confirmed errors. They cannot be counted as correct either. The conclusion was to hold the proposals for review. The original ledger and its audit serve different purposes; the recommendation is not a new execution of the workflow.

### 6.4 Cleaning and predictive performance

My initial expectation was that better-organized data would produce a better model. Evaluation showed that structural data quality and visual performance need separate checks.

For instrument clusters, all 138 boxes across TRAIN, VAL and TEST covered the whole image. The reviewed sample contained front-facing crops and presentations with limited rear-view or detail diversity. For steering wheels, the 39 TRAIN photographs came from six multi-view source series; some reviewed close-ups did not unambiguously reveal the family without context.

These findings identify limitations in presentation, diversity and spatial supervision. They do not establish any one of them as the sole cause of failures. They also do not guarantee that adding a particular number of images would resolve the problem.

I learned to keep hypotheses open and separate three questions: whether files and labels have valid structure, whether they represent the problem well, and whether the model learns useful behavior on new examples.

---

## 7. Engineering and operational lessons

**Taxonomy is part of product design.** Deciding what counts as a family and how it relates to inventory affects annotations, evaluation and assignment rules. A mapping can be technically consistent yet insufficient to identify an exact part.

**Provenance determines what can be claimed.** A photograph, a label and model weights need context that allows their use to be reconstructed. Hashes verify bytes; they do not independently reconstruct vehicles, physical parts or unknown historical exposure.

**The unit of evaluation matters.** Ten views of one part are not ten independent parts. A readable label may identify a unit without helping evaluate recognition of its shape.

**Image quality depends on purpose.** An image that is unhelpful for family classification may provide a reference number. A view of a dirty part may be a necessary example of the target environment. Filters must match the intended use and preserve their reasons and limitations.

**The denominator is part of the result.** Excluding a photograph for insufficient ground truth, no shared class or an unresolved variant changes what is being measured. Exclusions must be documented before percentages are interpreted.

**Human review needs a contract.** Confirming a family, selecting a row and drawing a box are different tasks. The interface must make clear what is being validated so the decision can be reused correctly.

**Execution success and business success differ.** Generating twelve workbooks without exceptions validates part of the mechanics. Final usefulness also depends on correct associations and links.

**Scope must fit resources.** Building a representative dataset for many families requires ongoing capture, provenance management, annotation, review and evaluation. The project helped me understand that maintenance cost and make a closeout decision compatible with my individual work.

---

## 8. My work and how to use this case study

I conceived and built this project from my knowledge of the automotive sector. I defined the architecture, developed the workflow and made the technical and business decisions: which data to retain, how to relate images to inventory, what to validate and when to keep a case under review.

My work integrated backend services, APIs, SQL persistence, interfaces and computer vision with data preparation and evaluation. I reviewed parts, normalized labels, selected cases and analyzed results to adjust the scope. I used the tools in the stack to implement those decisions and document their consequences.

| Competency | Concrete example |
|---|---|
| Translating business knowledge into requirements | Separating family, variant and catalog row. |
| ETL and contracts | Validating photographs and Excel, normalizing inputs and controlling outputs. |
| Data quality | SHA-based identity, duplicate review and preservation of different views. |
| Dataset engineering | Annotations, geometry, materialization, splits and provenance. |
| CV evaluation | Paired comparisons, approved ground truth and generalization limits. |
| Error analysis | Auditing raw outputs and AUTO proposals. |
| Process design | Abstention, human review and separation between proposal and delivery. |
| Technical management | Decision records, reusable evidence and scope closeout. |

### Topics for future content

This document supports independent content pieces without repeating the assessment:

- **Business-oriented architecture:** why the detector occupies only one part of the photograph-to-inventory workflow.
- **Data engineering for images:** repeated filenames, hashes, context and provenance.
- **Dataset curation:** the difference between another view and another version of the same frame.
- **Honest evaluation:** why an internal TEST set can be invalid for a comparison between versions.
- **Business rules:** what a closed catalog protects against and what still depends on detection.
- **Human review:** how to turn uncertainty into a traceable workflow state.
- **Decision-making:** why closing a phase with explicit limits is part of engineering work.

For a website, the case can be summarized through the problem, architecture, decisions, results and lessons. On LinkedIn, each post can focus on one decision and its evidence. This document does not draft those posts.

Numbers must retain the scope stated here. In particular, “23 AUTO” means generated proposals, “17/66 and 18/66” means retrospective family coverage, and “12 Excel workbooks” means files produced by the trial. I do not claim measured savings, 97–99% precision, general V6 superiority or a complete production operation.

This presentation uses aggregate results and family-level examples. It includes no private photographs, credentials, infrastructure paths or names of user organizations. Stack names identify technical tools without implying a commercial relationship, sponsorship or development involvement by their providers.

---

## 9. Phase closeout

I am closing this phase of development, cleaning and evaluation of an assisted cataloging system with a documented data and computer vision subsystem. The closeout preserves the reasoning and makes it available for study, a portfolio and professional communication.

I decided not to put this version into production. I preserved the project and its documentation on GitHub and stopped maintaining them on my laptop. For this closeout I reused the existing assessment, without repeating a remote-repository versus local-file comparison or checking every historical artifact again.

The work produced contracts, rules, materialized and evaluated data, identified models, local trials and evidence-backed decisions. Limitations remain in the independence of some evaluation data, recognition of certain families, cases without verified exact identity and continuity gaps toward complete delivery.

No new training runs or production tests are required to complete this closeout. Any continuation would have its own scope and evaluation criteria.

My central lesson is that automating an operational process requires defining what success means at every stage. My business knowledge helped me formulate those questions; data engineering helped me organize the evidence; evaluation showed how far the models could go and where information was still missing.

---

## Appendix A. Scope of this synthesis

This case brings together results and decisions documented during project development and evaluation. Its technical evidence cutoff is November 28, 2026. Writing the closeout involved no new inference, training or service tests.

It distinguishes implemented components, verified local executions and validation limits. Results preserve their populations and denominators. This presentation version omits links to internal documentation, vehicle identifiers and references to user organizations.

## Appendix B. Short glossary

| Term | Meaning in the project |
|---|---|
| Inventory catalog | List of parts represented in the input Excel workbook. |
| Visual family | Category to be recognized in the image. |
| Mapping | Explicit correspondence between vocabularies or codes. |
| Ground truth or GT | Human reference used to evaluate a defined question. |
| Bounding box | Box delimiting the annotated or detected object. |
| SHA-256 | File-content fingerprint used to verify byte identity. |
| Perceptual hash | Visual similarity signal; it does not prove physical identity. |
| Data leakage | Information overlap that compromises the interpretation of an evaluation. |
| Split | Division of data into training, validation and test sets. |
| Replay | Reprocessing or analysis of historical inputs under a documented protocol. |
| ONNX | Model interchange format used for inference. |
| AUTO | A rule's automatic decision or proposal, distinct from its verified correctness. |
| HITL | Human involvement in reviewing and resolving workflow cases. |
| OEM | Manufacturer reference whose reading and relationship to the part require verification. |

**End of case study.**
