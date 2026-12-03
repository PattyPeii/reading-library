---
title: AI strategy and the AI organization
summary: "How enterprises move from isolated AI use cases to becoming AI organizations: the shift to systems of intelligence, aligning AI with business priorities, choosing and funding use cases, building defensible products on foundation models, the economics of AI-assisted development, and what leaders should do."
updated: 2026-12-03
takeaways:
  - "An AI organization works in **three layers**: technical departments, business units and employees."
  - "Keep experimental AI **out of systems of record**; build it into systems of engagement and separate services."
  - "Use the **Zone to Win** portfolio so quick efficiency wins don't crowd out transformation."
  - "Judge AI development by **total cost**: vibe coding is cheap upfront but expensive to run."
  - "Thin wrappers around model APIs are not a moat; defend with **data flywheels, distribution and domain UX**."
sources:
  - The AI Organization_.md
  - databricks-ai-governance-key-concepts.md
  - The New SDLC with Vibe Coding and Agentic Engineering.md
  - ai-engineering-foundation-models.md
---
## Overview [[1,2,3,4]]

> [!SUMMARY] Becoming an AI organization means moving from isolated use cases to AI across technical teams, business units and employees.

The move from traditional software development to artificial intelligence is the defining organizational shift of the modern era. Earlier digital transformations digitized enterprise processes into **systems of record** and extended them through **systems of engagement**. The current era adds **systems of intelligence**, which use deep learning, perception and cognitive reasoning to change how businesses operate, engage customers and innovate.

Drawing on technical leaders, case studies and enterprise transformations (including Microsoft, Accenture, Kroger, Jabil and QuarterSpot), the argument is that becoming an **AI organization** means going beyond isolated, tactical use cases. Successful organizations treat AI as a multi-stage journey across three concentric layers:

1. **Technical departments (core):** infuse existing applications with AI to improve engagement and productivity, and build native, omni-channel conversational interfaces ("omni-bots"), while keeping agile AI experimentation separate from rigid systems of record.
2. **Business units (middle ring):** align technology and business through multidisciplinary teams, using frameworks such as Geoffrey Moore's *Zone to Win* (incubation, transformation, performance, productivity) to prioritize horizontal processes (sales, marketing, HR, finance, IT, support) and proprietary vertical industry operations.
3. **Employees (outer ring):** upskill talent, encourage cross-functional collaboration, democratize AI tools, and build a culture grounded in data, ethics and human-centric use.

> [!NUMBERS]
> Early adopters show that AI returns are immediate and non-trivial: revenue forecast variance cut in half, customer support call volume down 30% while saving $100 million in capital expenditure, rare disease diagnosis shortened from years to days, and credit default rates sharply lowered while loan approvals rose.

Becoming an AI organization is also a governance question. AI programs can't be isolated IT initiatives: they have to be part of corporate strategic planning and enterprise risk management, and aligned with organizational priorities so they deliver measurable value. And as AI moves into software development itself, leaders have to judge AI tools by their total cost, not only by how fast developers work.

**Foundation models** (large language and multimodal models offered as services) have lowered the barrier to entry further: general-purpose models handle many tasks out of the box, so the strategic questions shift to which use cases to pursue, how much autonomy to give AI, and how to stay defensible when competitors can call the same models.

## From hand-coded rules to machine learning [[1]]

> [!SUMMARY] Deep learning and cloud compute let machines learn from data, but people decide whether an AI transformation succeeds.

Traditional software relies on explicit, step-by-step conditional statements (if-then-else). Early attempts to apply machine learning to complex tasks often failed: one example is a college project to build a tic-tac-toe-playing robotic arm with camera vision, which failed because of limited compute and feature recognition algorithms that weren't robust.

The breakthrough came with deep neural networks, such as Microsoft Research's 152-layer residual neural network in 2015, combined with elastic cloud compute. Machines could now teach themselves from data, reaching human parity in image recognition, speech transcription, translation and reading comprehension.

The resulting mission for technical leadership is to move from helping developers *program* computers to helping them *teach* computers, building tools that let others innovate ("making others cool"). Beyond frameworks and algorithm choice, though, the success of an AI transformation depends on people: visionaries, technical translators, empowered developers, and a culture of collaboration.

## Systems of record, engagement and intelligence [[1]]

> [!SUMMARY] Systems of intelligence build on the data of systems of record and engagement; today's AI is narrow AI that matches people on specific tasks.

1. **Systems of record (SoR):** introduced about 30 years ago to digitize core operations such as ERP, CRM and payroll. Their focus is efficiency and operational stability.
2. **Systems of engagement (SoE):** emerged over the last decade (websites, mobile apps) to change customer interactions and make software the core point of business differentiation, as at Netflix, Uber, Airbnb and Amazon.
3. **Systems of intelligence (SoI):** grew out of the data produced by systems of record and engagement, using advanced algorithms to produce real-time insights, predictions and automated decisions.

```flow
Systems of record | ~30 years ago: efficiency
Systems of engagement | last decade: differentiation
Systems of intelligence | insights, predictions, decisions
```

The underlying difference between traditional programming and machine learning:

```flow
Traditional programming:
Data + program
Machine
Output

Machine learning:
Data + output
Machine
Program
```

### Benchmarks of narrow AI [[1]]

Today's state of the art is **narrow AI** (or weak AI), which reaches or surpasses human parity on specific tasks:

| Benchmark | Task | Progress |
| --- | --- | --- |
| ImageNet | Computer vision error rate | About 25% in 2010; 15.3% (AlexNet, 2012); 6.7% (GoogLeNet, 2014); 3.57% (Microsoft 152-layer residual network, 2015), beating the human baseline of 5.1% |
| Switchboard | Speech recognition error rate | Human baseline of 5.9% matched by Microsoft Research in 2016, surpassed in 2017 with 5.1% |
| SQuAD | Machine reading comprehension | Human parity on the Stanford Question Answering Dataset reached in January 2018 by Microsoft Research Asia |

### The AI capabilities framework [[1]]

| Category | Core capabilities | Representative business uses |
| --- | --- | --- |
| Perception | Vision, audio processing, speech recognition, natural language processing (NLP), knowledge extraction | Image classification, facial recognition, defect detection, automated audio transcription, natural text-to-speech, sentiment analysis, translation, building knowledge graphs from unstructured documents |
| Cognition | Regression, classification, recommendation, planning, optimization, pattern recognition | Predicting home values or sales, fraud detection, medical diagnosis, content and product personalization, autonomous vehicle pathing, hospital resource allocation, dynamic pricing |
| Learning | Supervised, unsupervised and reinforcement learning | Predicting customer churn from labeled past data, customer segmentation by clustering, autonomous control (HVAC, drones), optimizing complex processes without historical training data |

### The three layers of the journey [[1]]

- **Core: technical departments.** Modernize the existing software portfolio and build AI capabilities directly into developer practices.
- **Middle: business units.** Pair technical teams with functional units (sales, marketing, HR, finance) and vertical domains to re-engineer core processes.
- **Outer: employees.** Upskill back-office and front-line workers so they use AI in daily work.

## Aligning AI with the business [[2]]

> [!SUMMARY] Set policy centrally and execute in business units, with clear owners and continuous risk checks.

AI programs must align with organizational priorities to deliver measurable value. The framework supports centralized policy with distributed execution across business units:

| Dimension | Objective | Execution |
| --- | --- | --- |
| Accountability | Define clear decision authority and operational responsibility | Assign ownership across executive boards, AI ethics committees, data stewards and development teams |
| Operating structure | Keep business units agile | Enforce central governance policy while allowing distributed workspace development through Unity Catalog |
| Adaptability | Stay aligned with changing technology and markets | Review governance periodically and adjust based on performance metrics |
| Risk and compliance | Identify and reduce enterprise-wide exposure | Build continuous risk audits, incident management and policy compliance checks into daily work |

Formal oversight needs dedicated bodies, such as an **AI governance board** and an **AI ethics committee**. They provide cross-functional leadership, set clear escalation paths for ethical or compliance concerns, and make sure AI investments deliver strong ROI without exceeding the organization's risk appetite.

## Business transformation: AI in every process [[1]]

> [!SUMMARY] Sort AI projects into four zones, judge each by the right criteria, and apply AI across horizontal functions and vertical industries.

### The Zone to Win portfolio [[1]]

Geoffrey Moore's framework sorts AI projects into four operating zones:

| Zone | Purpose |
| --- | --- |
| Incubation | Evaluate moonshot opportunities; agile; exempt from short-term ROI |
| Transformation | Scale successful moonshots into material, market-facing revenue |
| Performance | Maximize existing core revenue streams using standard ROI metrics |
| Productivity | Optimize internal support functions to reduce operating cost |

Use cases are prioritized differently by zone:

- **Incubation and transformation (long-term strategic impact):** potential for market differentiation, total addressable market, use of unique proprietary assets, long-term capital sustainability, risk of market disruption, and potential network effects.
- **Performance and productivity (short-term execution and ROI):** direct implementation cost, estimated return on investment, payback period, non-material effects (customer loyalty, brand), technical and operational risk, and data readiness.

### Horizontal functions [[1]]

**Marketing and sales.** Capabilities include real-time brand sentiment tracking, customer micro-segmentation, dynamic campaign retargeting and lead scoring. Microsoft's Global Demand Center ingested millions of raw engagement signals, removed fake leads and scored opportunities with real-time machine learning; it cut non-workable leads by two-thirds and raised year-over-year lead-to-sale conversion by 108%. On the sales side, Microsoft's *Daily Recommender* analyzes account histories to give sellers real-time recommendations, call scripts and content, and predictive algorithms reduced revenue forecast variance from 3% to 1.5%.

**Finance.** Automated expense auditing, contract term mining, automated compliance checks and deep risk modeling.

**Human resources.** Optimized candidate sourcing, internal skill profiling and subject-matter-expert matching, retention risk prediction, and automated employee support, such as Microsoft's internal HR virtual agent.

**IT and security.** Operational telemetry is analyzed to predict datacenter hardware failures; Microsoft Security Risk Detection found one-third of all major Windows 7 bugs; and 6.5 trillion threat signals are processed daily.

**Customer care.** Virtual agents handle multi-turn technical troubleshooting. Microsoft's customer support virtual agent handles over 100,000 cases a day, improving customer satisfaction by 31% and reducing agent-to-agent case transfers threefold.

### Vertical industries [[1]]

| Industry | Key AI applications and results |
| --- | --- |
| Manufacturing | Smart factories, IoT telemetry, predictive maintenance, digital twins, generative product design, automated optical inspection (for example Jabil's PCB assembly quality control) |
| Financial services | Just-in-time credit assessment, default prediction, automated compliance, algorithmic trade execution (for example QuarterSpot: default rates down more than 50%, loan approvals up more than 15%, costs down 83%) |
| Retail | Personalization, dynamic pricing, smart digital shelving, automated in-store video analytics (for example Kroger EDGE digital shelf displays, automated restocking and spill detection) |
| Public sector | Robotic process automation (RPA), cognitive search over public records, tax fraud detection, public fleet management and demand forecasting |

## Building products on foundation models [[4]]

> [!SUMMARY] Foundation models make AI products cheap to start, so value depends on picking the right use cases, rolling out autonomy gradually and building moats beyond the model.

### Market drivers [[4]]

Three forces are driving the rapid growth of applications built on foundation models:

1. **General-purpose capabilities.** One model handles translation, coding, reasoning and summarization out of the box, which reduces the need for task-specific architectures.
2. **Surging capital investment.** Corporate spending and venture capital in AI have surged.
3. **Model-as-a-Service (MaaS).** APIs from commercial labs (OpenAI, Anthropic, Google) separate infrastructure management from application logic, so developers with little ML background can build intelligent tools with plain-language prompts or light code wrappers.

> [!NUMBERS]
> - Goldman Sachs estimates AI investment will reach **$100 billion** in the US and **$200 billion** globally by 2025.
> - FactSet data shows **1 in 3** S&P 500 companies mentioned AI in Q2 2023 earnings calls; those companies saw a **4.6%** average stock price increase, against **2.4%** for the others.

### Where foundation models are used [[4]]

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

### Rolling out autonomy: crawl, walk, run [[4]]

To limit deployment risk, enterprises increase AI autonomy in stages, for example with Microsoft's **Crawl-Walk-Run** framework:

```flow
Crawl | human-in-the-loop co-pilot; a person approves every output before it goes out
Walk | AI runs workflows in internal settings (knowledge bases, ticket triage)
Run | AI handles customers directly or triggers production actions
```

### Choosing use cases and building moats [[4]]

Organizations weigh AI initiatives by their strategic risk exposure:

- **Business continuity.** Industries highly exposed to automation (document processing, translation, tax preparation) must adopt AI to avoid becoming obsolete. Gartner found that 7% of executives adopted generative AI purely for business continuity.
- **Margin and efficiency.** AI in customer support, sales lead generation and competitive intelligence directly improves unit economics.
- **Competitive moats.** Pure software wrappers around commercial model APIs are at high risk whenever base models gain new capabilities.

> [!WARNING]
> A thin wrapper around someone else's model is not defensible. Sustainable moats come from **proprietary data flywheels** (capturing unique workflow inputs and user interaction data to keep improving models), **distribution** (deep integration into existing enterprise channels) and **domain UX** (a better interface for complex domain-specific tasks).

### Risks of building on external models [[4]]

Products built on foundation models depend on fast-moving outside factors:

- **API dependence and margin compression.** Third-party providers can change prices, impose rate limits or deprecate models without warning.
- **Legal and regulatory shifts.** Europe's GDPR, US Executive Orders on AI and evolving copyright and IP law create risk around training on proprietary web-scraped content.
- **Data depletion.** Researchers project that high-quality, human-written public internet text will run out between 2026 and 2028.

## The economics of AI development [[3]]

> [!SUMMARY] Vibe coding is cheap to start and expensive to run; agentic engineering is the reverse.

> [!WARNING]
> Judging AI tools only by developer speed misses the total cost. Leaders have to manage the balance between **capital expenditure (CapEx)** and **operational expenditure (OpEx)**, much of it driven by token consumption.

| Workflow | Upfront investment (CapEx) | Ongoing costs (OpEx) | Outcome |
| --- | --- | --- | --- |
| Vibe coding | Low: basic AI subscriptions, no setup | High: token burn, maintenance, security fixes | Unstructured prompt loops cause context collapse; the maintenance tax grows non-linearly |
| Agentic engineering | High: harness design, specs, evals, rules | Low: pre-tested code, predictable token use | Upfront harness work maximizes first-pass success; sustainable scale |

Vibe coding starts cheap and its costs compound quickly; agentic engineering costs more at the start but keeps the marginal cost per feature flat and low.

Two financial levers stand out:

- **Context engineering.** Keeping static context small and using targeted dynamic context avoids wasting thousands of input tokens per interaction. "In the token economy, context engineering is not just a technical skill—it is a financial strategy."
- **Model routing.** Sending every small edit to a top frontier model isn't financially sustainable. Good harnesses send complex planning to frontier models and routine test generation, code review and linting to smaller, faster, cheaper models.

## People behind AI: three profiles [[1]]

> [!SUMMARY] Three leaders show AI impact coming from domain experts, social-impact builders and business-first translators.

### Julián: rare disease diagnosis [[1]]

Julián shows that breakthrough AI can come from domain experts motivated by high-stakes problems, not only from technology vendors or PhD researchers.

Rare genetic diseases, such as Dravet syndrome (a catastrophic form of epilepsy affecting 1 in 20,000 to 40,000 births), often take years to diagnose, because no single physician can be expert in thousands of rare conditions. Manual genetic analysis is a search for a needle in a haystack: 23 chromosomes, 21,000 genes and 3 billion base pairs, with an average of 50,000 random mutations per person.

Genetic mutations can be thought of as typos in source code: introns (non-coding DNA) are like commented-out text, "compilation failures" cause natural abortions, and subtle shifts produce either positive traits (opposable thumbs) or pathologies.

His Foundation 29 built **Dx29**, which combines three models:

- **NLP** extracts symptoms from unstructured physician notes, using word embeddings trained on 27 million medical publications.
- **Neural translation** translates clinical notes into English in real time.
- **Likelihood classification** correlates the patient's symptoms with DNA sequencing data to produce a ranked list of candidate diseases and targeted diagnostic questions.

Tested in Spanish hospitals, Dx29 diagnosed 1,400 patients in its first year, cutting diagnosis time from years to days. Future work aims to map the whole human genome into mathematical vector spaces to discover and categorize rare diseases that have not yet been mapped.

### Kriti: commercial AI and AI for good [[1]]

Kriti built her own computer from spare parts at age 12 in Rajasthan, India, and completed a master's degree at the University of St Andrews. At Barclays and Sage she modernized legacy rules-based banking applications with AI-driven predictive logic. As VP of AI at Sage she created **Pegg** (2016), a conversational assistant inside messaging apps such as Slack and Messenger that automates receipt logging, invoice tracking and cash-flow projections for small businesses, whose owners spend 120 days a year on administration.

Her social-impact work includes:

- **rAInbow (South Africa):** an AI companion for victims of domestic abuse, where 1 in 3 women face violence and victims suffer an average of 35 episodes before contacting authorities. It offers safe, nonjudgmental, emotionally aware text dialogue to help people recognize early warning signs and find support. UNESCO recognized it as a top digital innovation.
- **Dr. Sneha (India):** built with the Population Foundation of India, a conversational agent giving young girls sex education and reproductive health information. It runs on low-cost phones and uses visual cues and video storytelling to work around low literacy, and delivered 1 million consultations in its launch month.

### Athina: business-first AI at Accenture [[1]]

As Global Head of AI at Accenture, managing 20,000 professionals, Athina applies the academic principle that "teaching is learning". She flattened traditional consulting hierarchies so data scientists and analysts present directly to executives, and encourages university lecturing, part-time sabbaticals and movement between disciplines. Her data science group reached 38% female representation, with a goal of 50%. She positions consultants and technical leads as **translators** who connect algorithms to business metrics.

Under her leadership Accenture built more than 10,000 proofs of concept, leading to more than 1,000 production implementations:

- **Growth:** a North American telecom carrier used AI to route 500,000 daily customer calls to the best digital channels, deflecting 30% of manual calls, cutting annual capital expenditure by $100 million and raising sales conversion by 300%. A European beverage company's AI-driven trade and pricing optimization raised net revenue through retail channels by 4.8% and direct-to-consumer sales by 10%.
- **Internal operations:** Accenture's own sales engine scores 45,000 active opportunities and predicts deal success with 97% accuracy. A global financial institution's financial crime detection saved $230 million, cut false-positive alerts by 60%, and flagged vulnerable customers (for example through illness or job loss) for specialized care.
- **Industry:** a global oil and gas operator deployed more than 100 production AI models; optimizing liquefied natural gas (LNG) production and trading unlocked $100 million a year, and cut-to-well analytics reduced cost estimation variance by 30%.

## Recommendations for leaders [[1,3]]

> [!SUMMARY] Build multidisciplinary teams, keep AI out of core systems, balance the portfolio, and invest in data, culture and production foundations.

### Building the AI organization [[1]]

1. **Set up multidisciplinary AI task forces.** Combine engineers, data scientists and business leaders in one team, judged on shared business outcomes rather than algorithm metrics alone.
2. **Standardize the modernization strategy.** Keep AI decoupled from core systems of record. Add prebuilt AI services to systems of engagement, and build proprietary omni-channel conversational interfaces for long-term differentiation.
3. **Balance the innovation portfolio.** Use *agile value modeling* to spread AI investment across all four zones, so that low-margin efficiency projects (productivity zone) don't crowd out defensive or offensive transformation (incubation and transformation zones).
4. **Invest in data and cultural readiness.** Upskill staff through data-driven education, adopt a transparent responsible-AI framework, and run technical teams as capability hubs that empower every employee.

### Preparing the organization for AI-assisted development [[3]]

1. **Invest in production foundations.** Build testing, observability, security sandboxing and eval pipelines before scaling AI development.
2. **Standardize on open protocols.** Adopt MCP for tool access and A2A for agent delegation to avoid vendor lock-in.
3. **Prepare for hybrid workflows.** Redesign code review, on-call rotations and team structures with AI agents as active participants.
4. **Hire for architectural judgment.** Value task decomposition, rigorous specification, system design and code evaluation over raw coding speed.
