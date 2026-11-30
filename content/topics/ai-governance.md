---
title: AI governance, risk and responsible AI
summary: "How to govern AI responsibly across its lifecycle, using the Databricks AI Governance Framework's oversight, risk, compliance, ethics and security pillars, with responsible AI practice, trade-offs and failure cases from production ML."
updated: 2026-11-29
takeaways:
  - "Governance belongs in **corporate strategy**, not IT alone: set up an AI governance board and an ethics committee."
  - "Manage risk as a **six-step lifecycle** that ends in incident response with model suspension and audit trails."
  - "Match human oversight to the stakes: **human-in-the-loop** for high-stakes decisions, full automation only for low-stakes ones."
  - "Mitigate bias **before, during and after** training, and keep decisions explainable and traceable."
  - "Secure all **10 components** of an AI system, from raw data to model serving and the platform."
sources:
  - databricks-ai-governance-key-concepts.md
  - designing-ml-systems.md
---
## Overview [[1,2]]

> [!SUMMARY] Govern AI across its whole lifecycle with five pillars: organization, legal compliance, ethics, data and AIOps, and security.

AI and generative AI are changing enterprise operations across new and established industries, and they bring new operational, regulatory and ethical complexity. The **Databricks AI Governance Framework (DAGF)** is a structured method for governing AI programs responsibly across their whole lifecycle. It rests on transparency, accountability, fairness and security, and aims to connect business strategy with technical execution.

The framework has five pillars:

1. **AI organizations:** strategic business alignment, oversight structures, formal policies, technical standards and continuous risk management.
2. **Legal and regulatory compliance:** global mandates, privacy regulation, allocation of legal liability, and contractual protection.
3. **Ethics, transparency and interpretability:** fairness, human-centric design, explainability and bias mitigation.
4. **Data, AIOps and infrastructure:** scalable MLOps, data provenance, pipeline reliability and platform resilience.
5. **AI security:** threat modeling, data protection and security controls mapped to the Databricks AI Security Framework (DASF).

By aligning people, processes, technology and data across these pillars, organizations can innovate faster while protecting their reputation, keeping up with changing regulation, and building stakeholder trust.

Responsible AI is also an engineering discipline. In production, unlike in research, fairness and interpretability are mandatory, and systems inherit biases from data collection, sampling, human labeling and historical inequities. The cases and trade-offs later on this page show what happens when this is ignored.

## Oversight and policies [[1]]

> [!SUMMARY] Make governance part of corporate strategy, with dedicated oversight bodies, formal policies and measurable benchmarks.

AI governance can't be an isolated IT initiative. It has to be part of corporate strategic planning and enterprise risk management, with centralized policy and distributed execution across business units.

Formal oversight needs dedicated bodies, such as an **AI governance board** and an **AI ethics committee**. They provide cross-functional leadership, set clear escalation paths for ethical or compliance concerns, and make sure AI investments deliver strong ROI without exceeding the organization's risk appetite.

Organizations need formal AI policies: acceptable use, model governance, data ethics, risk management and third-party vendor management. Technical standards should also set measurable benchmarks across the model lifecycle:

- **Traditional ML:** precision, recall and F1 score.
- **GenAI and NLP:** perplexity, BLEU (Bilingual Evaluation Understudy) and BERTScore, together with internal evaluation frameworks (such as an Eval Gauntlet) and systematic red-team stress tests.

## The risk management lifecycle [[1]]

> [!SUMMARY] Manage AI risk as a continuous six-step cycle, from identification to incident management.

AI risk is managed in six phases:

```flow
Identification
Assessment & prioritization
Mitigation
Monitoring & evaluation
Audit
Incident management
```

1. **Identification:** catalog risks across strategic, financial, operational, legal, reputational and ethical dimensions.
2. **Assessment and prioritization:** group and rank risks by likelihood and impact, using dashboards and heatmaps to direct resources.
3. **Mitigation:** apply layered countermeasures, including policy updates, automated technical controls (such as fallback mechanisms), human oversight and workforce upskilling.
4. **Continuous monitoring and evaluation:** track model outputs, performance degradation and data shifts in real time with streaming telemetry and alerts.
5. **Internal assessment and audit:** audit periodically against recognized frameworks, such as the U.S. GAO AI Accountability Framework, European Data Protection Board (EDPB) guidance, or UK Information Commissioner's Office (ICO) standards.
6. **Incident management:** keep structured incident response, including automatic model suspension, detailed audit trails and coordinated cross-functional remediation.

## Legal and regulatory compliance [[1]]

> [!SUMMARY] Map every obligation to each jurisdiction, and cover AI-specific issues in contracts and open-source licenses.

Governments are passing AI-specific laws and enforcing data protection rules, so enterprises need a compliance framework that can adapt.

### Regulatory landscape [[1]]

Organizations must assess their obligations in every jurisdiction where they operate:

- **AI-specific legislation**, such as the EU AI Act, requires risk-based classification, transparency, safety controls and bias prevention.
- **Privacy and data protection laws**, such as GDPR, CCPA and regional Data Protection Acts, govern data handling, user consent and purpose limitation.
- **Data residency rules**, such as CSL and BDSG, govern where data is physically stored and how it crosses borders.
- **Industry regulations**, such as HIPAA in healthcare or ECOA and FHA in financial services, impose strict privacy and anti-discrimination requirements.

A central **regulatory compliance matrix** that maps obligations to jurisdictions should guide system design, data residency and operating procedures.

### Contracts and intellectual property [[1]]

Contracts for AI products and services must cover AI-specific issues: data ownership, permitted data uses, IP rights in model artifacts and generated outputs, performance standards, vendor audit rights and indemnification. For open-source models, check the license terms for model weights, training code and fine-tuning datasets to make sure commercial use is lawful.

## Ethics, transparency and interpretability [[1]]

> [!SUMMARY] Match human oversight to the stakes, make decisions explainable, and mitigate bias at every stage.

This pillar turns ethical principles into operating practice so that AI systems stay fair, accountable, human-centric and transparent.

### Principles and human oversight [[1]]

Ethical AI governance rests on five principles: accountability, fairness, human centricity, inclusivity and cultural sensitivity. A key design decision is how much human involvement an automated decision needs:

| Model | What it means | Typical use |
| --- | --- | --- |
| Human-in-the-loop (HITL) | A person reviews and explicitly authorizes before a high-stakes decision is executed | Medical diagnosis, hiring, credit underwriting |
| Human-on-the-loop (HOTL) | A person supervises continuously and can override in real time | Algorithmic trading |
| Human-out-of-the-loop (HOOTL) | Fully automated, backed by automatic audit logging | Low-stakes cases such as content recommendation |

### Transparency and bias mitigation [[1]]

Transparency has four dimensions:

- **Interpretability:** the model's logic is intuitive.
- **Explainability:** the reason behind each decision is clear.
- **Traceability:** lineage and design choices are documented.
- **Strategic disclosability:** transparency is balanced against IP and security risk.

To prevent discriminatory outcomes, bias is mitigated at every stage:

```flow
Pre-processing | resample, re-weight
In-processing | adversarial debiasing
Post-processing & serving | counterfactual tests, SHAP
```

- **Pre-processing:** adjust data distributions before training, by resampling under-represented groups or re-weighting samples.
- **In-processing:** use adversarial debiasing during training so outputs stay independent of protected attributes.
- **Post-processing and serving:** apply compensating controls, counterfactual testing and local explanation tools such as SHAP (SHapley Additive exPlanations) at inference time.

## Responsible AI in practice [[2]]

> [!SUMMARY] Privacy, compression and fairness trade off against each other, and real failures show the cost of bias, secrecy and opt-out defaults.

### Responsible AI trade-offs [[2]]

- **Privacy versus accuracy:** differential privacy adds noise to protect identities, but hurts accuracy disproportionately on under-represented groups.
- **Compactness versus fairness:** compression (pruning, quantization) changes network capacity and can introduce uneven performance across demographic slices.

### When things go wrong: two case studies [[2]]

**Ofqual A-level grading.** When exams were disrupted in the UK, Ofqual used an algorithm to predict students' A-level grades, and it failed publicly for three reasons:

- *Bias against low-resource schools:* historical school results were weighted heavily. Students at smaller private schools benefited from teacher-assessed grades, while students at large state schools were marked down.
- *Double disadvantage:* the model ignored demographic inequality and inconsistencies in teacher assessment across disadvantaged groups protected under the **2010 Equality Act**.
- *Lack of transparency:* the objective function and model design were kept from teachers, students and the public until results day, so no one could give feedback in time.

> [!WARNING]
> **Strava global heatmap.** Strava published a global heatmap of anonymized user activity. Because privacy defaulted to **opt-out**, users had to change a setting to stop being tracked. The aggregated GPS routes of soldiers exercising on base revealed the outlines, internal layouts and supply routes of secret military bases.

## AI security (DASF) [[1]]

> [!SUMMARY] DASF sets threats and controls for each of the 10 components of an AI system, from raw data to the platform.

The fifth pillar brings in the Databricks AI Security Framework (DASF), which sets security controls across the 10 standard components of an end-to-end AI system:

| Component | Main threats | Controls |
| --- | --- | --- |
| 1. Raw data and preparation | Data poisoning, unauthorized access, manipulation | Egress controls, encryption at rest and in transit, fine-grained access control lists |
| 2. Datasets and feature store | Tampering, unvalidated sources, label corruption | Verify provenance, cryptographic hashing, label integrity checks |
| 3. Catalog governance | Untraceable assets, unauthorized schema changes | Central metadata tracking and lineage through Unity Catalog |
| 4. ML algorithms | Hyperparameter theft, experiment manipulation | Record experiment metadata securely in MLflow; keep hyperparameters confidential |
| 5. Evaluation | Tampered benchmark datasets, evaluation bias | Isolated evaluation environments; representative stress-test datasets |
| 6. ML models | Model theft, weight modification, inversion attacks | Cryptographic model verification, anti-inversion defenses, RBAC |
| 7. Model management | Tampering with lifecycle state, unauthorized deployment | Multi-party promotion approval; automated CI/CD security scans |
| 8. Model serving (input) | Prompt injection, malicious payloads | Input sanitization, rate limiting, MLflow AI Gateway security routes |
| 9. Model serving (output) | Data exfiltration, sensitive data disclosure | Output filtering, PII masking, guardrail checks on responses |
| 10. Platform and MLOps | Supply chain attacks, unpatched vulnerabilities | Automated patching, zero-trust networking, comprehensive audit logs |

## Mapping pillars to platform features [[1]]

> [!SUMMARY] Each governance pillar maps to concrete Databricks capabilities.

Putting the framework into practice means linking business guidelines to platform capabilities:

| Pillar | Databricks capabilities |
| --- | --- |
| I. AI organizations | Unity Catalog RBAC, enterprise BI dashboards, AI/BI Genie conversational analytics |
| II. Legal and compliance | Delta Sharing, Databricks Clean Rooms for privacy-safe data collaboration, audit logging |
| III. Ethics and transparency | Lakehouse Monitoring with SHAP explainability, MLflow Agent Evaluation, feedback loops |
| IV. Data and AIOps | Delta Lake ACID transactions, MLflow Model Registry, Databricks Workflows, Photon engine |
| V. AI security | DASF control mapping, MLflow AI Gateway credential management, egress controls, end-to-end audit trails |

Taken together, strategy, legal compliance, ethical safeguards, MLOps engineering and platform security give enterprises a practical blueprint for scaling AI responsibly while keeping safety, compliance and public trust.
