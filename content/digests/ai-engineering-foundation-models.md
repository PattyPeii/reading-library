---
note: ai-engineering-foundation-models.md
title: "AI engineering: building applications on foundation models"
summary: "A briefing on Chip Huyen's AI Engineering (O'Reilly, 2024): what AI engineering is, why it is growing, where foundation models are used, product strategy and the last mile, then architectures, scaling laws, post-training, sampling, structured outputs, hallucinations and evaluation."
updated: 2026-12-13
takeaways:
  - "**AI engineering** adapts existing foundation models (prompting, RAG, agents, finetuning) instead of training models from scratch."
  - "Thin wrappers around model APIs are not a moat; defend with **data flywheels, distribution and domain UX**."
  - "A demo is easy; the **last mile** from 80% to 95%+ quality took LinkedIn four extra months after one month of prototyping."
  - "Generation is probabilistic: design for **inconsistency and hallucinations** with low temperature, grammar constraints, grounding and validation."
  - "**Evaluation** is one of the hardest problems; build automated, domain-specific eval pipelines early."
---
## What AI engineering is

> [!SUMMARY] AI engineering builds production applications by adapting general-purpose foundation models, which lowers the barrier to entry but brings new problems of cost, non-determinism and evaluation.

**Foundation models**, meaning large language models (LLMs) and large multimodal models (LMMs), have turned AI from an esoteric, research-heavy discipline into a mainstream software development tool. This page follows Chip Huyen's *AI Engineering* (O'Reilly Media, 2024).

> [!DEFINITION]
> **AI engineering** is the process of building scalable, production-ready applications on top of readily available foundation models.

Traditional ML engineering centers on training proprietary models from scratch, often on tabular data. AI engineering instead adapts existing general-purpose models through prompt engineering, **context construction** (retrieval-augmented generation and agents), parameter-efficient finetuning and output optimization.

Foundation models make AI applications much easier to start, but enterprise deployment raises hard problems: high latency and compute cost, non-deterministic behavior (hallucinations and inconsistency), complex evaluation, and strict data privacy demands.

### How it differs from ML and full-stack engineering

| Dimension | Traditional ML engineering | AI engineering | Full-stack engineering |
| --- | --- | --- | --- |
| Core focus | Model architecture design, feature engineering, training from scratch | Model adaptation (prompting, RAG, finetuning), evaluation, context management | User interfaces, system architecture, database design, API connections |
| Data types | Structured or tabular data, curated domain labels | Unstructured data (text, images, code, audio), raw web corpora | Relational and non-relational application databases, logs, payload states |
| Task bounds | Close-ended (binary classification, regression) | Open-ended (free-form generation, agentic reasoning) | Explicit business logic, deterministic state machines |
| Main bottlenecks | Labeling cost, algorithm selection, feature selection | Inference latency, compute cost, output non-determinism, complex evaluation | System throughput, database concurrency, UI responsiveness |

### The three layers of the stack

1. **Application development:** prompt engineering, context construction (RAG and agent frameworks), user interfaces (chat, extensions, embedded UI), and qualitative and quantitative system-level evaluation.
2. **Model development:** model selection, **parameter-efficient finetuning (PEFT)**, dataset curation and synthesis, and inference optimization (quantization, distillation, pruning).
3. **Infrastructure:** GPU and TPU allocation, cluster management, model serving engines, caching, monitoring and observability.

### Market drivers

Three forces are driving the rapid growth of applications built on foundation models:

1. **General-purpose capabilities.** One model handles translation, coding, reasoning and summarization out of the box, which reduces the need for task-specific architectures.
2. **Surging capital investment.** Corporate spending and venture capital in AI have surged.
3. **Model-as-a-Service (MaaS).** APIs from commercial labs (OpenAI, Anthropic, Google) separate infrastructure management from application logic, so developers with little ML background can build intelligent tools with plain-language prompts or light code wrappers.

> [!NUMBERS]
> - Goldman Sachs estimates AI investment will reach **$100 billion** in the US and **$200 billion** globally by 2025.
> - FactSet data shows **1 in 3** S&P 500 companies mentioned AI in Q2 2023 earnings calls; those companies saw a **4.6%** average stock price increase, against **2.4%** for the others.

## From language models to foundation models

> [!SUMMARY] Self-supervised learning on web-scale text, tokenization and multimodal training turned early statistical language models into today's foundation models.

```flow
Language models | 1950s
Self-supervised LLMs | 2018+
Multimodal foundation models
AI engineering ecosystem
```

- **Language models to LLMs.** Early language models used statistical methods (Claude Shannon, 1951) to compute word probabilities. Modern LLMs use **self-supervised learning**: they infer labels directly from raw text, for example by predicting the next token, so no manual annotation is needed. This made it possible to train on web-scale datasets of trillions of tokens.
- **Tokenization.** The basic unit is the **token**, a fraction of a word in English. Models map text to a fixed vocabulary (Mixtral 8x7B has 32,000 tokens; GPT-4 has 100,256). Tokenization balances vocabulary size, semantic representation and efficiency across languages.
- **Model types.** **Masked language models** (such as BERT) fill in missing tokens using context on both sides, which suits classification and code debugging. **Autoregressive language models** predict the next token from the preceding context and are the standard for open-ended generation.
- **Multimodal models.** LMMs add vision, audio and video, either by learning joint embeddings (OpenAI's CLIP, trained on 400 million image-text pairs) or by conditioning next-token prediction on multimodal inputs (GPT-4V, Gemini, Flamingo, LLaVA).

## Use cases and rollout

> [!SUMMARY] Foundation models already power eight families of applications, and enterprises widen AI autonomy in stages.

### Eight application categories

Analysis of top open-source projects and enterprise deployments points to eight main application categories:

| Category | What it covers | Examples and figures |
| --- | --- | --- |
| Software development | The most adopted use case: code completion, text-to-SQL, UI-to-code, automated documentation | GitHub Copilot, DB-GPT, screenshot-to-code, AgentGPT. McKinsey: AI doubles developer productivity for documentation and speeds code generation and refactoring by 25–50% |
| Creative image and video | Marketing media, social photos, design mockups | Midjourney, Adobe Firefly, Runway, Sora. Midjourney reached $200M in annual recurring revenue within 18 months without traditional venture capital |
| Writing and communication | Drafts, email replies, performance reviews, SEO, copywriting, docs | An MIT study (Noy & Zhang, 2023): professionals using ChatGPT finished writing tasks 40% faster with 18% higher quality |
| Education | Personalized curricula, tailored explanations, debate partners, automated grading | Khan Academy, Duolingo |
| Conversational bots | Customer support, virtual companions, medical intake guides, smart game NPCs | Convai, Inworld |
| Information aggregation | Summarizing long texts, legal disclosures, internal communications ("talk to your docs") | |
| Data organization and extraction | **Intelligent data processing (IDP)**: structured JSON or database entries from PDFs, receipts, invoices, contracts | IDP is projected to reach $12.81 billion by 2030 (32.9% CAGR) |
| Workflow automation and agents | Multi-step execution: calling tools and APIs, browsing the web, running shell commands | |

### Rolling out autonomy: crawl, walk, run

To limit deployment risk, enterprises increase AI autonomy in stages, for example with Microsoft's **Crawl-Walk-Run** framework:

```flow
Crawl | human-in-the-loop co-pilot; a person approves every output before it goes out
Walk | AI runs workflows in internal settings (knowledge bases, ticket triage)
Run | AI handles customers directly or triggers production actions
```

## Product strategy and operating realities

> [!SUMMARY] Value depends on picking use cases by risk exposure, building moats beyond the model, budgeting for the last mile and managing outside risks.

### Choosing use cases and building moats

Organizations weigh AI initiatives by their strategic risk exposure:

- **Business continuity.** Industries highly exposed to automation (document processing, translation, tax preparation) must adopt AI to avoid becoming obsolete. Gartner found that 7% of executives adopted generative AI purely for business continuity.
- **Margin and efficiency.** AI in customer support, sales lead generation and competitive intelligence directly improves unit economics.
- **Competitive moats.** Pure software wrappers around commercial model APIs are at high risk whenever base models gain new capabilities.

> [!WARNING]
> A thin wrapper around someone else's model is not defensible. Sustainable moats come from **proprietary data flywheels** (capturing unique workflow inputs and user interaction data to keep improving models), **distribution** (deep integration into existing enterprise channels) and **domain UX** (a better interface for complex domain-specific tasks).

### The last mile

A working demo on a foundation model is easy; a production-ready application is not.

> [!EXAMPLE]
> LinkedIn reported that building 80% of an application's required capability took one month. Handling edge cases, eliminating hallucinations and reaching 95%+ compliance took four more months.

```flow
Prototype | 0% to 80% performance, about 1 month
Production | 80% to 95%+ performance, 4+ months: hallucinations, edge cases, latency
```

### Risks of building on external models

Products built on foundation models depend on fast-moving outside factors:

- **API dependence and margin compression.** Third-party providers can change prices, impose rate limits or deprecate models without warning.
- **Legal and regulatory shifts.** Europe's GDPR, US Executive Orders on AI and evolving copyright and IP law create risk around training on proprietary web-scraped content.
- **Data depletion.** Researchers project that high-quality, human-written public internet text will run out between 2026 and 2028.

## Architecture and scale

> [!SUMMARY] Transformers dominate because they parallelize well, but their quadratic cost, the slow decode phase and data-hungry scaling laws shape what models cost to train and run.

### The transformer

The **transformer** (Vaswani et al., 2017) remains the backbone of foundation models because, unlike recurrent neural networks (RNNs), it processes a sequence in parallel.

```flow
Input tokens
Embedding + positional encoding
Multi-head attention blocks
MLP / feedforward layers
Softmax output (unembedding)
```

**Attention** lets the model weight the connections between all tokens in a sequence. Learned linear projections turn the input into query, key and value vectors; scaled dot-product attention combines them, scaled by the dimension of the key vectors. **Multi-head attention** splits this into several sub-spaces (heads), so the model attends to information from different representation positions at once.

Inference runs in two phases:

- **Prefill** computes keys and values for all prompt tokens in parallel. It is compute-bound and highly parallelizable.
- **Decode** generates tokens one at a time, each depending on the previous ones. It is memory-bandwidth bound and the usual source of latency.

### Alternatives to the transformer

Transformers scale quadratically in memory and compute with context length, so non-transformer architectures have emerged for long contexts:

- **State space models (SSMs)** such as S4, H3 and Mamba (Gu & Dao, 2023) are linear-time sequence models that use selective state spaces to handle long sequences efficiently.
- **Hybrid models** such as Jamba (Lieber et al., 2024) interleave transformer blocks with Mamba blocks and mixture-of-experts layers to fit a 256K context window within GPU memory limits.

### Mixture of experts

A dense model activates every parameter for every token. A **mixture-of-experts (MoE)** model routes each token to a few specialized subnetworks ("experts").

> [!EXAMPLE]
> Mixtral 8x7B has 46.7 billion parameters across 8 experts, but only 2 experts are active per token. It runs with the speed and inference cost of a 12.9-billion-parameter dense model while keeping the capacity of a much larger network.

### Scaling laws and compute

Training footprint is described by three numbers: **parameters** (model capacity), **dataset size** (training tokens) and **compute budget** (floating-point operations, FLOPs).

The **Chinchilla scaling law** (Hoffmann et al., DeepMind, 2022) showed that earlier models such as GPT-3 175B were undertrained on data for their size. For a fixed compute budget, parameters and tokens should grow in equal proportion: double the parameters, double the data.

> [!NUMBERS]
> - Chinchilla rule: optimal training tokens ≈ **20 × parameter count**.
> - A 7-billion-parameter model needs about **140 billion** tokens; a 70-billion-parameter model about **1.4 trillion**.
> - An NVIDIA H100 NVL GPU delivers up to **60 TeraFLOP/s** at FP32, and much more at FP16/BF16.
> - Training GPT-3 (175B parameters on 300B tokens) on 256 H100 GPUs at 70% utilization costs roughly **$4.14 million** over **256 days** at $2 per GPU-hour.

### Non-English languages cost more

English dominates web crawls such as Common Crawl, so models underperform on low-resource languages, and their text also splits into more tokens.

| Language | Share of Common Crawl | Share of world population | Tokens needed vs. English |
| --- | --- | --- | --- |
| English | 45.88% | ~18.15% | 1.0x (baseline) |
| Russian | 5.97% | ~3.2% | ~1.2x |
| Chinese | 4.87% | ~14.0% | ~1.5x |
| Hindi | < 0.1% | ~7.5% | ~4.5x |
| Burmese | < 0.01% | ~0.7% | ~10x (10x cost and latency) |

> [!WARNING]
> Commercial APIs charge per token, so poorly tokenized languages pay much more and wait longer for the same content.

## Post-training and alignment

> [!SUMMARY] Pre-training produces a completion engine; supervised finetuning makes it conversational and preference finetuning aligns it with human judgment.

```flow
Pre-training on raw web text | self-supervised: base completion model
Supervised finetuning on demonstration data | conversational model
Preference finetuning on comparison data | RLHF or DPO: aligned assistant
```

**Supervised finetuning (SFT)** trains the base model on curated (prompt, high-quality response) pairs, so it follows instructions and answers conversationally instead of just completing sentences.

SFT alone may not stop harmful, biased or incorrect output, so **preference finetuning** aligns the model further:

- **Reinforcement learning from human feedback (RLHF):**
  1. Collect pairwise human preferences: (prompt, winning response, losing response).
  2. Train a separate **reward model** that gives a scalar quality score to a prompt and response; its loss maximizes the score gap between winning and losing responses.
  3. Update the foundation model with Proximal Policy Optimization (PPO) to produce outputs that maximize the reward.
- **Direct preference optimization (DPO)** skips the separate reward model. It optimizes the model directly on preference pairs using an implicit reward formulation, which makes training much simpler.

## Sampling and output control

> [!SUMMARY] How the next token is picked, how much compute is spent at inference, and how structure is enforced decide much of an application's quality and reliability.

### Sampling strategies

The model's final layer produces a raw score (**logit**) for every token in the vocabulary. A softmax, adjusted by **temperature**, turns logits into probabilities, and a sampling strategy picks the next token.

```flow
Logits
Adjust by temperature
Filter by top-k / top-p
Softmax
Select next token
```

- **Greedy sampling** always takes the most likely token: deterministic and predictable, but repetitive and rigid.
- **Temperature** rescales logits before the softmax. Lower temperature sharpens the distribution so likely tokens dominate; higher temperature flattens it so less likely tokens get picked more often, which adds creativity.
- **Top-k sampling** limits the choice to the k most likely tokens, cutting long-tail noise.
- **Top-p (nucleus) sampling** picks from the smallest set of tokens whose cumulative probability exceeds a threshold p, so the candidate pool grows or shrinks with the model's confidence.

### Spending compute at inference

Applications can trade extra inference compute for better output (**test-time compute**):

- **Best-of-N sampling** generates several independent candidates, scores them with a trained verifier, a reward model or average log-probabilities, and returns the best.
- **Parallel generation with early rejection** runs several generations at once and returns the first that passes validation, such as running code or parsing a structure.
- **Self-consistency** generates several reasoning paths (for math or logic) and picks the answer by majority vote.

```flow
User query
Model generates N candidates
Verifier or majority vote
Best output
```

### Structured outputs

Many applications need JSON, YAML, SQL or regex rather than free text. The options, from least to most reliable:

1. **Prompting:** tell the model to follow a schema. Prone to occasional syntax errors.
2. **Post-processing:** defensive scripts that fix common errors, such as closing unclosed quotes or stripping Markdown wrappers.
3. **Constrained sampling (logit masking):** a formal grammar (BNF schema) restricts sampling; at each step, tokens that would break the grammar are masked out, so the syntax is always valid.
4. **Targeted finetuning:** finetune on schema-compliant data, or add structural output classifier heads, to guarantee the format.

## Inconsistency and hallucinations

> [!SUMMARY] Because generation is probabilistic, the same input can give different answers and the model can invent facts; both need explicit mitigation.

**Inconsistency.** Small prompt changes (trailing whitespace, capitalization) or hardware floating-point differences can shift the probability distribution and change the output a lot. Mitigations: use a low or zero temperature, fix random seeds, cache frequent prompt-response pairs, and standardize prompt templates.

> [!DEFINITION]
> A **hallucination** is generated content that is ungrounded, factually wrong, or contradicts the input context.

Two root causes:

- **Self-delusion (snowballing):** the model treats its own earlier wrong tokens as facts in its context and compounds the error as it generates.
- **Knowledge mismatch:** during SFT, models learn from labeler-written answers containing facts the pre-trained model doesn't know, which teaches them to invent details.

Mitigations: ground inputs with **retrieval-augmented generation (RAG)**, restrict the scope of answers, add verification steps, and instruct the model to say "I don't know" when the context is missing.

## Evaluation

> [!SUMMARY] Open-ended output has no single right answer, so evaluation combines language-modeling metrics, functional checks, AI judges and comparative rankings, each with limits.

Evaluation is widely seen as one of the hardest problems in AI engineering. Classical ML can use ground-truth metrics such as accuracy, F1 or mean squared error. Open-ended generation is harder:

- Reference answers are never exhaustive; one prompt can have thousands of equally valid responses.
- Human evaluation is expensive, slow and subjective.
- Public benchmarks saturate quickly and suffer **data contamination**, where test data ends up, by accident or on purpose, in pre-training corpora.

### Four families of methods

| Method | What it measures | Examples |
| --- | --- | --- |
| Language-modeling metrics | How well the model predicts text (intrinsic) | Cross-entropy, perplexity |
| Exact and functional evaluation | Whether output works or matches a reference | Unit tests, embedding similarity |
| AI as a judge | Quality against a rubric, scored by a strong LLM | Pointwise and pairwise scoring |
| Comparative ranking | Relative strength from head-to-head comparisons | Elo ratings, LMSYS Chatbot Arena |

**Language-modeling metrics.** **Cross-entropy** measures the gap between predicted token probabilities and the actual tokens. **Perplexity** is the exponentiated cross-entropy: the model's "surprise" at a sequence. Lower perplexity means better prediction of the evaluation text.

**Functional and exact evaluation.** For code, SQL and math, **functional correctness** runs the output against unit tests instead of comparing text. **Embedding similarity** compares the cosine similarity of the embeddings of generated and reference text.

**AI as a judge.** A strong LLM (such as GPT-4) scores another model's responses against a structured rubric. **Pointwise** evaluation rates one response on an absolute scale (say 1 to 5) for relevance, accuracy, tone and safety; **pairwise** evaluation picks the better of two responses to the same prompt.

> [!WARNING]
> AI judges have systematic biases: **position bias** (favoring the first response), **verbosity bias** (favoring longer answers) and **self-enhancement bias** (favoring outputs from their own model family).

**Comparative ranking.** Systems such as **LMSYS Chatbot Arena** use crowdsourced blind pairwise comparisons, by humans or AI, to keep a live global ranking of models with the Elo rating system originally designed for chess.

## Lessons for technical leaders

> [!SUMMARY] Invest early in evaluation, design around non-determinism, manage compute deliberately and avoid locking into one model.

1. **Prioritize application-level evaluation.** Automated, domain-specific evaluation pipelines set up early allow fast iteration without regressions.
2. **Design for non-determinism.** Use low temperatures for structured tasks, enforce grammar constraints for structured outputs, and validate high-risk operations.
3. **Optimize compute across the lifecycle.** Spend test-time compute (best-of-N, verifiers) on high-value requests, and cut baseline inference cost with quantization and caching.
4. **Decouple infrastructure from model choice.** Make it easy to swap model endpoints as performance, API prices and open-source alternatives change.
