---
title: Production ML systems and MLOps
summary: "How to build, deploy and run machine learning in production, based on Chip Huyen's book: data engineering, training data, features, model development and evaluation, deployment, monitoring, infrastructure and teams, plus the Databricks view of AIOps maturity and platform enablers."
updated: 2026-11-29
takeaways:
  - "The algorithm is a **small part** of a production ML system; data, features and infrastructure decide most of the result."
  - "**Better features beat better models**, and data leakage silently inflates offline scores."
  - "Accuracy misleads under class imbalance; **evaluate by slice** to catch hidden failures."
  - "Production data **drifts**: monitor, add observability, and roll out updates with canaries, A/B tests or bandits."
  - "Cloud can reach **about 50% of the cost of revenue** at scale; mature workloads may be worth repatriating."
sources:
  - designing-ml-systems.md
  - databricks-ai-governance-key-concepts.md
---
## Why systems, not just algorithms [[1]]

> [!SUMMARY] In production the algorithm is a small part of a larger system; data, infrastructure and monitoring matter more.

Deploying and scaling ML models in production involves far more than model design and algorithm choice. Chip Huyen's *Designing Machine Learning Systems* covers the principles, architecture, data engineering, evaluation, infrastructure and ethics needed to run ML in practice. Its main ideas:

- **Focus on the system, not the algorithm.** Research chases state-of-the-art accuracy on static benchmarks. In production, the algorithm is a small part of a system that also includes infrastructure, data pipelines, feature engineering, deployment, monitoring, user experience and business requirements.
- **Software 2.0.** Traditional software combines inputs with human-written rules to produce outputs. ML reverses this: it takes inputs and outputs and learns the rules.
- **Production priorities differ from research.** Production must balance conflicting stakeholder goals, favor low-latency inference over training throughput, and cope with data that keeps shifting.
- **Data is the main lever.** Data quality, feature engineering and pipeline design improve production performance more than hyperparameter tuning or model complexity.
- **Infrastructure has real economics.** Production ML needs layered infrastructure, and choices such as public cloud versus repatriation matter when infrastructure costs can reach about 50% of the cost of revenue.
- **Systems degrade without care.** Distribution shifts erode performance, so monitoring, automated CI/CD evaluation, slice-based evaluation and responsible AI practices are mandatory.

Practitioners have praised the book widely. Josh Wills (WeaveGrid, formerly director of data engineering at Slack) called it "the very best book you can read about how to build, deploy, and scale machine learning models at a company for maximum impact"; Shreya Shankar called it "the book I wish I had read when I started as an ML engineer"; Laurence Moroney (Google) called it essential for anyone serious about ML in production; Goku Mohandas (Made With ML) called it "a must-read to navigate the ephemeral landscape of tooling and platform options"; and Jacopo Tagliabue (Coveo, NYU) described it as "both your map and your compass", especially for teams working at "reasonable scale".

## Core concepts [[1]]

> [!SUMMARY] ML learns rules from data, and production adds conflicting stakeholders, latency limits and shifting data that research can ignore.

### MLOps and ML systems design [[1]]

The "Ops" in MLOps comes from DevOps. Operationalizing a system means bringing it into production: deployment, monitoring and ongoing maintenance. **ML systems design** takes a holistic view of MLOps, making sure every component (infrastructure, data, features, algorithms, evaluation, deployment, monitoring, user interface and business requirements) works together to meet business goals.

### Machine learning versus traditional software [[1]]

| Software model | Inputs | Output | Mechanism |
| --- | --- | --- | --- |
| Traditional software | Inputs + handcrafted rules | Outputs | Explicit logic (for example static lookup tables) |
| Machine learning (Software 2.0) | Inputs + historical outputs | Learned patterns | Statistical discovery of rules across many dimensions |

```flow
Traditional software:
Inputs + patterns
Traditional software
Outputs

Machine learning:
Inputs + outputs
Machine learning
Patterns
```

What is hard for people (raising numbers to the power of 10) is easy for ordinary programs. What is intuitive for people, such as spotting a cat in a photo or estimating rent from complex spatial and physical features, needs ML to pick up subtle patterns.

### Research versus production [[1]]

| Dimension | Research | Production |
| --- | --- | --- |
| Main goal | State-of-the-art benchmark performance | Meeting varied, complex business requirements |
| Stakeholders | Single objective (academic, leaderboard) | Several stakeholders with conflicting priorities |
| Compute priority | High throughput, fast batch training | Fast inference, low latency |
| Data | Static, curated datasets | Constantly shifting, uncurated streams |
| Fairness and interpretability | Secondary or out of scope | Mandatory |

Consider a restaurant recommendation app that takes a 10% service fee. ML engineers want more complex models and more data to maximize the chance of a click or order. Sales wants to promote expensive restaurants for higher commission. Product managers and business leaders care about retention, lifetime value and business metrics. Infrastructure engineers want low latency, low cost and high reliability.

### Scaling and multiple objectives [[1]]

ML systems grow in two directions:

1. **Complexity:** from simple models (logistic regression fitting in a 1 GB RAM AWS free-tier instance) to large deep learning models (a 100-million-parameter network needing 16 GB RAM for inference).
2. **Traffic:** from a baseline of about 10,000 daily requests to daily volumes fluctuating between 1 million and 10 million.

When a system has competing targets, such as content quality and user engagement, their losses can be combined into one objective:

$$\text{Loss} = \alpha \cdot \text{quality\_loss} + \beta \cdot \text{engagement\_loss}$$

The weights $\alpha$ and $\beta$ can be tuned by grid search, or set more rigorously with **Pareto optimization**, which optimizes several criteria at once without arbitrarily sacrificing one.

## Data engineering [[1]]

> [!SUMMARY] Choose data sources, data models and architectures deliberately; broker-based designs decouple services and stream features track the present.

### Data sources [[1]]

- **First-party data:** collected by the organization about its own users and customers.
- **Second-party data:** collected by another company about its users and obtained through a commercial agreement.
- **Third-party data:** gathered by specialized companies from public sources or from people who aren't their direct customers. Mobile tracking historically relied on device identifiers such as Apple's IDFA (Identifier for Advertisers) and Android's AAID (Android Advertising ID) to build activity histories.

### Data models [[1]]

- **Relational model:** data in tables (relations) with primary and foreign keys. Normalization reduces redundancy but requires expensive joins to combine records. SQL is the standard query language; relational theory forbids duplicate rows, but SQL databases allow them in practice.
- **Document model:** stores unstructured or semi-structured documents, with no strict schema defined upfront.
- **Graph model:** represents multi-hop relationships as nodes and edges. Graph databases can traverse any number of hops, which is impractical with SQL joins or document queries. For example:

```
[Person: Zhenzhong Xu] --born_in--> [City: Palo Alto] --within--> [State: California] --within--> [Country: USA]
[Person: Chris Re]     --coworker--> [Person: Zhenzhong Xu]
[Person: Chloe He]     --lives_in--> [City: Stanford] --within--> [State: California]
```

### Structured and unstructured data [[1]]

- **Structured data** follows a schema enforced when data is written (schema on write). It is easy to aggregate automatically, but schema changes after the fact can cause bugs: for example, missing ages defaulting to 0, so the model sees transactions made by 0-year-olds.
- **Unstructured data** has its schema assumed when it is read (schema on read). It holds varied payloads such as text, logs, images and audio without rigid constraints.

### Request-driven and broker-based architectures [[1]]

- **Request-driven (synchronous):** services call each other directly. If a downstream service fails or slows down, upstream calls back up, retry until they time out, or bring down the whole application.
- **Broker-based (asynchronous):** services publish data and predictions to a message broker or real-time transport such as Apache Kafka, and other services consume them independently. This decouples service health and makes the system fault tolerant.

In a ride-sharing example, ride management, driver management and price optimization either call each other point to point, or all exchange data through one central in-memory broker.

### Batch and stream processing [[1]]

- **Batch (static) features** are computed periodically over fixed historical windows, such as a user's average daily ride count.
- **Stream (dynamic) features** are computed continuously over sliding windows, such as the number of available drivers nearby in the last minute, or the median price of the last 10 rides.

Stream engines such as Apache Flink, KSQL and Spark Streaming process unbounded data arriving at varying speeds. Flink's maintainers see batch processing as a special, bounded case of stream processing.

## Training data [[1]]

> [!SUMMARY] Training data is never finished: sample so rare classes survive, label efficiently, and don't trust accuracy under class imbalance.

### Data and bias [[1]]

Real production data is infinite and non-stationary, so curating training data is an ongoing, iterative process rather than a one-off step. Systems inherit biases from collection, spatial or temporal sampling, human labeling, and historical inequities.

### Sampling [[1]]

- **Simple random sampling** gives every instance equal probability. Its weakness is rare classes: if a critical class makes up 0.01% of the population, a 1% random sample will probably miss it entirely, and the model learns that the event doesn't exist.
- **Stratified sampling** splits the population into non-overlapping subgroups (strata), usually by target class, and samples each one separately, so rare classes are guaranteed to appear.

### Labeling and transfer learning [[1]]

- **Hand labeling** is expensive, slow and limited by domain expertise. General text comments can be labeled by cheap crowd workers trained in minutes; specialized data such as chest X-rays needs certified radiologists, whose time is scarce and costly.
- **Natural labels** come from the system's own feedback, such as ad clicks, or the actual trip duration compared with the estimated arrival time.
- **Transfer learning** starts from weights trained on large public datasets (ImageNet for vision, BERT or GPT-3 for language). It greatly reduces the amount of hand-labeled data needed and lowers the barrier to new ML applications.

### Class imbalance [[1]]

Imbalance is the norm in production:

| Domain | How rare the target is | Context |
| --- | --- | --- |
| Credit card fraud | 6.8¢ per $100 of card spending (2018) | Catching costly malicious spend |
| Customer churn | A minority of active subscribers | Early retention |
| Resume screening | About 98% of candidates eliminated at the first stage | High-volume applicant filtering |
| Disease screening | Very low share of positive cases | Critical early diagnosis |

> [!WARNING]
> Overall accuracy is misleading under imbalance. If 90% of samples are negative, a model that always predicts negative scores 90% accuracy while catching no positives at all.

### Augmentation and adversarial perturbation [[1]]

> [!NUMBERS]
> Transformations such as flipping and cropping images or substituting synonyms in text expand small training sets cheaply. Neural networks are also very sensitive to deliberate noise: Su et al. showed that changing **a single pixel** was enough to misclassify **67.97%** of Kaggle CIFAR-10 test images and **16.04%** of ImageNet test images.

## Feature engineering [[1]]

> [!SUMMARY] Better features beat better models; scale with training statistics only and guard against leakage.

### Features matter more than models [[1]]

Across industrial ML, better features improve performance more than architecture changes or hyperparameter tuning. The 2014 paper *Practical Lessons from Predicting Clicks on Ads at Facebook* confirmed that finding and building the right features gives the single biggest gain in applied ML.

### Handcrafted and learned features [[1]]

Deep learning learns features automatically for some unstructured data, but handcrafted features are still essential for tabular data and classical text work. A classical NLP pipeline:

```flow
Original text
Stopword removal
Lemmatization
Contraction expansion
Punctuation removal
Lowercasing
Tokenization
N-gram vector
```

**N-grams** split text into contiguous sequences of $n$ words or characters, and the vector counts how often each vocabulary n-gram occurs. For example, "I like food" over a 7-item vocabulary becomes the vector 1, 1, 0, 1, 1, 0, 1.

### Scaling [[1]]

Features with very different ranges, such as age (20–40) and annual income (10,000–150,000), confuse an unscaled model: it treats raw magnitudes the same way, so income dominates training regardless of how useful it really is. Normalize or scale features using statistics from **the training split only**.

### Positional embeddings [[1]]

Transformer models such as Hugging Face's BERT add positional embeddings to word embeddings. Position vectors have the same dimension as word vectors, so simple addition gives the model information about word order.

### Data leakage [[1]]

Leakage happens when information about the target leaks into training features, inflating offline performance.

- **Group leakage:** strongly correlated examples end up in both train and test sets, such as CT scans of the same patient taken a week apart, or video frames milliseconds apart. Performance is badly overestimated.
- **Temporal leakage:** future information is used to predict the past. Split data by time rather than at random.

## Model development and evaluation [[1]]

> [!SUMMARY] Combine uncorrelated models, calibrate probabilities, and evaluate by slice, because global metrics can hide failures.

### Ensembles [[1]]

Ensembles combine several base models to reduce variance, improve stability and beat individual models. They work best when the base models are **uncorrelated**, such as a transformer, a recurrent neural network and a gradient-boosted tree.

1. **Bagging (bootstrap aggregating):** draw samples with replacement from the training set, train a model on each, and combine predictions by majority vote (classification) or averaging (regression). This reduces variance and controls overfitting.
2. **Boosting:** train models one after another, each focusing on the examples the previous ones got wrong, to reduce bias.
3. **Stacking:** train different base models and use a meta-model to learn how best to combine their predictions.

### Distributed training [[1]]

**Data parallelism** splits training data across nodes, runs forward and backward passes in parallel, and accumulates gradients across workers. With synchronous stochastic gradient descent (SGD), every node waits for the slowest one at each step, so training speed is limited by the slowest worker: the **straggler problem**.

### Hyperparameter tuning [[1]]

"Soft" AutoML automates hyperparameter search over settings such as learning rate, batch size, number of layers and hidden units, dropout probability, optimizer parameters ($\beta_1$, $\beta_2$ in Adam), and numerical precision (32-bit, 16-bit or 8-bit quantization).

### Calibration and confidence [[1]]

A **calibrated** model's probabilities match observed rates: if it predicts a 10% chance of an ad click, the ad should be clicked in exactly 10% of cases. On a calibration plot (reliability curve), perfect calibration is the line where predicted probability equals the observed fraction of positives. **Platt scaling** fixes miscalibrated output with a logistic regression adjustment (available as `sklearn.calibration.CalibratedClassifierCV`).

**Confidence thresholds** keep low-confidence wrong predictions from eroding trust, as when a smartwatch logs fast walking as running, or an automated policing system flags innocent people. Predictions below a useful confidence level can be discarded, sent to human review, or used to ask the user for more context.

### Slice-based evaluation and Simpson's paradox [[1]]

Coarse global metrics, such as overall accuracy or macro F1, can hide poor performance on important subgroups or minorities. Under **Simpson's paradox**, model A can look better than model B overall while model B is better in every individual slice.

> [!EXAMPLE]
> The classic case is UC Berkeley's 1973 graduate admissions. Overall, men were admitted at a much higher rate, suggesting gender bias. Broken down by department, women had higher admission rates in four of six departments; the aggregate hid differences in how many applied to each department and how selective each one was.

## Deployment and serving [[1]]

> [!SUMMARY] Companies run many models; choose batch or online prediction, compress models for latency, and watch cloud costs at scale.

### Many models, not one [[1]]

It's a myth that companies deploy only one or two main models. Real applications rely on hundreds or thousands of specialized, interdependent models. A ride-sharing app such as Uber runs separate local models for demand, driver availability, ETA, dynamic pricing, fraud and churn across hundreds of regions, adding up to thousands of production models. According to Algorithmia (2021), **41% of companies** with over 25,000 employees run **more than 100 models** in production.

### Batch and online prediction [[1]]

| Dimension | Batch prediction (asynchronous) | Online prediction (synchronous) |
| --- | --- | --- |
| Frequency | Periodic, for example every 4 hours | Real time, as requests arrive |
| Typical use | Large precomputed offline recommendations | Immediate, event-driven inference such as fraud |
| Optimized for | Maximum throughput | Minimum per-request latency (milliseconds) |
| Hybrid example | DoorDash or UberEats restaurant recommendations | Real-time item recommendations when a menu is opened |

### Model compression [[1]]

Latency-sensitive or resource-limited deployments need smaller models:

1. **Quantization** lowers numeric precision from 32-bit floating point (FP32) to 16-bit (FP16) or 8-bit integers (INT8), halving memory or more with little accuracy loss. A 100-million-parameter model needs 400 MB at FP32 and 200 MB at FP16.
2. **Pruning** finds redundant weights and sets them to zero (making the network sparse) or removes whole nodes. It can remove over **90% of non-zero parameters**, cutting storage and speeding inference without hurting accuracy.

### Cloud, edge and compilation [[1]]

- **Cloud:** inference runs on central public or private server clusters.
- **Edge:** inference runs on the client device (phones, browsers, smartwatches, cars, microcontrollers, FPGAs, ASICs). This cuts network latency and works offline, but needs aggressive compression.

Compilers optimize the computation graph by **operator fusion**. *Vertical fusion* merges sequential operations, such as 1x1 convolution, bias add and ReLU, into one kernel to avoid round trips to memory. *Horizontal fusion* merges parallel paths that share the same input.

### Cloud costs and repatriation [[1]]

Public cloud speeds up early development but becomes a heavy cost at scale:

- Andreessen Horowitz (a16z) found that cloud infrastructure is about **50% of the cost of revenue** for public software companies.
- a16z estimates that about **$100 billion of market capitalization** is lost across the top 50 public software companies because cloud costs compress margins compared with self-managed infrastructure.
- **Repatriation**, moving mature, high-volume workloads back to owned data centers, can save a lot: **Dropbox saved $75 million** over the two years before its IPO by overhauling its infrastructure.

According to Synergy Research Group and a16z, in 2020 enterprise cloud spending grew 35% year over year while on-premises data center spending fell 6%. The suggested outcome is a hybrid: public cloud for agile development, data centers for core compute.

## Monitoring and continuous adaptation [[1]]

> [!SUMMARY] Production data drifts away from training data, so monitor, add observability and roll out updates in stages.

### Distribution shifts [[1]]

A distribution shift happens when production data (the target distribution) moves away from training data (the source distribution), and accuracy declines over time.

- **Covariate shift:** the input distribution $P(X)$ changes while $P(Y|X)$ stays the same.
- **Concept drift:** the relationship $P(Y|X)$ changes while $P(X)$ stays the same.
- **Label schema change:** the set of labels changes. In regression, the output range changes (a credit score range moving from 300–850 to 250–900). In classification, new classes appear (a new medical diagnosis) or a coarse class is split (NEGATIVE split into SAD and ANGRY).

### Monitoring and observability [[1]]

Availability is measured as uptime under service level agreements or objectives (SLAs, SLOs), for example median API latency under 200 ms and 99th-percentile latency under 2 s. **Monitoring** tracks external outputs such as error counts, CPU load and average latency, and tells you *when* something degrades. **Observability** records internal state, pipelines and intermediate representations, so engineers can work out *why* it failed.

### Testing in production [[1]]

Model updates are validated in stages, from backtesting to canary release, A/B testing and multi-armed bandits:

```flow
Backtesting | recent history
Canary release | e.g. 2% of traffic
A/B testing | random split, p ≤ 0.05
Multi-armed bandits | shift to the winner
```

- **Backtesting** evaluates a candidate model on recent historical slices. Pair it with static benchmark sets to make sure the data pipeline itself is sound.
- **Canary release** rolls the new model out to a small subset of users (for example 2% of traffic) before full deployment.
- **A/B testing** splits traffic randomly between two models and checks significance with a two-sample hypothesis test ($p \le 0.05$). The split must be truly random to avoid selection bias, such as desktop users all going to one model and mobile users to the other.
- **Multi-armed bandits** shift traffic toward the better-performing model during the test, reducing the cost of serving the weaker variant.

## Infrastructure [[1]]

> [!SUMMARY] ML infrastructure has four layers, from storage and compute up to the development environment, with model and feature stores in the platform layer.

### Four layers [[1]]

| Layer | Examples | Abstraction for data scientists |
| --- | --- | --- |
| 4. Development environment | IDE, Git, Jupyter notebooks, CI/CD | Least abstract |
| 3. ML platform | Model store, feature store, SageMaker | |
| 2. Resource management | Schedulers and orchestrators, Slurm, Kubernetes | |
| 1. Storage and compute | AWS EC2 and S3, GCP, Snowflake data lake | Most abstract |

### Schedulers and orchestrators [[1]]

- **Schedulers** work at the job level: they decide *when* jobs run and *what* resources they use. They work with directed acyclic graphs (DAGs), priority queues and user quotas, and reclaim idle compute (Slurm, Google Borg).
- **Orchestrators** work at the infrastructure level: they decide *where* resources come from, managing instances, clusters, container replication and autoscaling (Kubernetes, EKS, GKE, HashiCorp Nomad).

### Model store and feature store [[1]]

A **model store** centralizes model management by recording:

- the model definition (architecture, parameters, loss function);
- weights and binaries;
- feature dependencies;
- training hyperparameters;
- training data metrics and lineage;
- evaluation results across standard slices;
- runtime environment configuration;
- model cards describing domain context, intended use and fairness limits.

A **feature store** solves three problems: feature management, feature computation, and keeping features consistent between offline training and online serving.

## Enterprise AIOps [[2]]

> [!SUMMARY] Databricks frames AIOps maturity in four dimensions and supports it with Unity Catalog, Delta Lake, MLflow and Workflows.

In the Databricks AI Governance Framework, data, AIOps and infrastructure form the engineering foundation for building, deploying and maintaining AI systems at enterprise scale.

### Four dimensions of AI maturity [[2]]

1. **Data operations and integrity:** governance of data sourcing, cleaning, feature engineering, classification and lineage.
2. **Model architecture and oversight:** iterative design, training, evaluation, explainability testing and validation against business objectives.
3. **AI lifecycle and AIOps:** automated experiment tracking, model versioning, CI/CD and drift monitoring.
4. **Infrastructure and platform resilience:** scalable compute, multi-cloud flexibility and secure platform operations.

### Platform enablers [[2]]

The Databricks Data Intelligence Platform supports this pillar with:

- **Unity Catalog:** central governance of data and AI assets, with fine-grained role-based access control (RBAC), classification tags, metadata and end-to-end lineage.
- **Delta Lake:** data integrity through ACID transactions, schema enforcement, time travel and fast processing.
- **MLflow:** a standard ML lifecycle, with experiment tracking, a central Model Registry, and MLflow Tracing for observing GenAI agents.
- **Databricks Workflows:** automation of data ingestion, compliance reviews, model retraining and pipeline orchestration.
- **Infrastructure:** the Photon vectorized query engine for fast analytics, Auto Loader for raw data ingestion, and Online Tables for real-time feature serving.

## Users and teams [[1]]

> [!SUMMARY] Keep predictions consistent, offer several outputs, fail smoothly, and involve domain experts throughout.

### Designing the user experience [[1]]

1. **Consistency versus accuracy.** ML predictions are probabilistic and can change. Recomputing freely can confuse users: Booking.com, with about 200 lodging filters, set strict rules to keep filter options stable during a search session instead of changing them with every small context update.
2. **Multiple outputs with a human in the loop.** When predictions are mostly but not always right, such as an LLM generating React code, non-technical users can't fix syntax errors. Showing several rendered previews side by side lets them pick the best one visually.
3. **Failing smoothly.** If the main model is too slow on a hard query, fall back to fast heuristic rules, a backup model or cached predictions once latency exceeds a set threshold.

### Team structure [[1]]

Subject matter experts, such as doctors, lawyers or insurance underwriters, should take part throughout the lifecycle: problem framing, feature engineering, error analysis and UI design. Rather than splitting work into isolated functional silos, companies such as Stitch Fix favor **full-stack, end-to-end data scientists**. Chip Huyen, Eugene Yan and Eric Colson list their core skills as: version control, SQL and NoSQL, Python, pandas and Dask, data structures, probability and statistics, ML algorithms, parallel computing, REST API integration, Kubernetes and Airflow, and unit and integration testing.
