---
note: The AI Organization_.md
title: "The AI Organization: bringing AI to every application, process and employee"
summary: "A briefing on The AI Organization: how enterprises move from systems of record and engagement to systems of intelligence, bring AI into every application and business process, and what three AI leaders' stories teach."
updated: 2026-12-13
takeaways:
  - "An AI organization works in **three layers**: technical departments, business units and employees."
  - "Keep experimental AI **out of systems of record**; build it into systems of engagement and separate services."
  - "Use the **Zone to Win** portfolio so quick efficiency wins don't crowd out transformation."
  - "Start conversational AI narrow, then grow into **omni-bots** that the organization owns across channels."
  - "Early results are large: support calls down 30%, rare disease diagnosis cut from years to days, forecast variance halved."
---
## Overview

> [!SUMMARY] Becoming an AI organization means moving from isolated use cases to AI across technical teams, business units and employees.

The move from traditional software development to artificial intelligence is the defining organizational shift of the modern era. Earlier digital transformations digitized enterprise processes into **systems of record** and extended them through **systems of engagement**. The current era adds **systems of intelligence**, which use deep learning, perception and cognitive reasoning to change how businesses operate, engage customers and innovate.

Drawing on technical leaders, case studies and enterprise transformations (including Microsoft, Accenture, Kroger, Jabil and QuarterSpot), the argument is that becoming an **AI organization** means going beyond isolated, tactical use cases. Successful organizations treat AI as a multi-stage journey across three concentric layers:

1. **Technical departments (core):** infuse existing applications with AI to improve engagement and productivity, and build native, omni-channel conversational interfaces ("omni-bots"), while keeping agile AI experimentation separate from rigid systems of record.
2. **Business units (middle ring):** align technology and business through multidisciplinary teams, using frameworks such as Geoffrey Moore's *Zone to Win* (incubation, transformation, performance, productivity) to prioritize horizontal processes (sales, marketing, HR, finance, IT, support) and proprietary vertical industry operations.
3. **Employees (outer ring):** upskill talent, encourage cross-functional collaboration, democratize AI tools, and build a culture grounded in data, ethics and human-centric use.

> [!NUMBERS]
> Early adopters show that AI returns are immediate and non-trivial: revenue forecast variance cut in half, customer support call volume down 30% while saving $100 million in capital expenditure, rare disease diagnosis shortened from years to days, and credit default rates sharply lowered while loan approvals rose.

## From hand-coded rules to machine learning

> [!SUMMARY] Deep learning and cloud compute let machines learn from data, but people decide whether an AI transformation succeeds.

Traditional software relies on explicit, step-by-step conditional statements (if-then-else). Early attempts to apply machine learning to complex tasks often failed: one example is a college project to build a tic-tac-toe-playing robotic arm with camera vision, which failed because of limited compute and feature recognition algorithms that weren't robust.

The breakthrough came with deep neural networks, such as Microsoft Research's 152-layer residual neural network in 2015, combined with elastic cloud compute. Machines could now teach themselves from data, reaching human parity in image recognition, speech transcription, translation and reading comprehension.

The resulting mission for technical leadership is to move from helping developers *program* computers to helping them *teach* computers, building tools that let others innovate ("making others cool"). Beyond frameworks and algorithm choice, though, the success of an AI transformation depends on people: visionaries, technical translators, empowered developers, and a culture of collaboration.

## AI hero: Julián and rare disease diagnosis

> [!SUMMARY] A domain expert used NLP, translation and likelihood models to cut rare disease diagnosis from years to days.

Julián shows that breakthrough AI can come from domain experts motivated by high-stakes problems, not only from technology vendors or PhD researchers.

Rare genetic diseases, such as Dravet syndrome (a catastrophic form of epilepsy affecting 1 in 20,000 to 40,000 births), often take years to diagnose, because no single physician can be expert in thousands of rare conditions. Manual genetic analysis is a search for a needle in a haystack: 23 chromosomes, 21,000 genes and 3 billion base pairs, with an average of 50,000 random mutations per person.

Genetic mutations can be thought of as typos in source code: introns (non-coding DNA) are like commented-out text, "compilation failures" cause natural abortions, and subtle shifts produce either positive traits (opposable thumbs) or pathologies.

His Foundation 29 built **Dx29**, which combines three models:

- **NLP** extracts symptoms from unstructured physician notes, using word embeddings trained on 27 million medical publications.
- **Neural translation** translates clinical notes into English in real time.
- **Likelihood classification** correlates the patient's symptoms with DNA sequencing data to produce a ranked list of candidate diseases and targeted diagnostic questions.

Tested in Spanish hospitals, Dx29 diagnosed 1,400 patients in its first year, cutting diagnosis time from years to days. Future work aims to map the whole human genome into mathematical vector spaces to discover and categorize rare diseases that have not yet been mapped.

## Systems of record, engagement and intelligence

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

### Benchmarks of narrow AI

Today's state of the art is **narrow AI** (or weak AI), which reaches or surpasses human parity on specific tasks:

| Benchmark | Task | Progress |
| --- | --- | --- |
| ImageNet | Computer vision error rate | About 25% in 2010; 15.3% (AlexNet, 2012); 6.7% (GoogLeNet, 2014); 3.57% (Microsoft 152-layer residual network, 2015), beating the human baseline of 5.1% |
| Switchboard | Speech recognition error rate | Human baseline of 5.9% matched by Microsoft Research in 2016, surpassed in 2017 with 5.1% |
| SQuAD | Machine reading comprehension | Human parity on the Stanford Question Answering Dataset reached in January 2018 by Microsoft Research Asia |

### The AI capabilities framework

| Category | Core capabilities | Representative business uses |
| --- | --- | --- |
| Perception | Vision, audio processing, speech recognition, natural language processing (NLP), knowledge extraction | Image classification, facial recognition, defect detection, automated audio transcription, natural text-to-speech, sentiment analysis, translation, building knowledge graphs from unstructured documents |
| Cognition | Regression, classification, recommendation, planning, optimization, pattern recognition | Predicting home values or sales, fraud detection, medical diagnosis, content and product personalization, autonomous vehicle pathing, hospital resource allocation, dynamic pricing |
| Learning | Supervised, unsupervised and reinforcement learning | Predicting customer churn from labeled past data, customer segmentation by clustering, autonomous control (HVAC, drones), optimizing complex processes without historical training data |

### The three layers of the journey

- **Core: technical departments.** Modernize the existing software portfolio and build AI capabilities directly into developer practices.
- **Middle: business units.** Pair technical teams with functional units (sales, marketing, HR, finance) and vertical domains to re-engineer core processes.
- **Outer: employees.** Upskill back-office and front-line workers so they use AI in daily work.

## AI hero: Kriti, commercial AI and AI for good

> [!SUMMARY] Conversational AI can serve both small-business productivity and hard-to-reach social needs.

Kriti built her own computer from spare parts at age 12 in Rajasthan, India, and completed a master's degree at the University of St Andrews. At Barclays and Sage she modernized legacy rules-based banking applications with AI-driven predictive logic. As VP of AI at Sage she created **Pegg** (2016), a conversational assistant inside messaging apps such as Slack and Messenger that automates receipt logging, invoice tracking and cash-flow projections for small businesses, whose owners spend 120 days a year on administration.

Her social-impact work includes:

- **rAInbow (South Africa):** an AI companion for victims of domestic abuse, where 1 in 3 women face violence and victims suffer an average of 35 episodes before contacting authorities. It offers safe, nonjudgmental, emotionally aware text dialogue to help people recognize early warning signs and find support. UNESCO recognized it as a top digital innovation.
- **Dr. Sneha (India):** built with the Population Foundation of India, a conversational agent giving young girls sex education and reproductive health information. It runs on low-cost phones and uses visual cues and video storytelling to work around low literacy, and delivered 1 million consultations in its launch month.

## The technical transformation: AI in every application

> [!SUMMARY] Put AI in every application, but in systems of engagement and services around core systems, never inside them.

The goal for technical departments is AI in every application: infuse existing applications with AI to improve engagement and productivity, and build conversational interfaces, while keeping experimental AI apart from rigid core systems.

### Keep AI out of the systems of record

> [!WARNING]
> Don't embed unproven or experimental AI models directly into rigid, monolithic systems of record such as COBOL core banking or heavy ERPs. Instead, expose those core systems through APIs and build AI features in agile systems of engagement or standalone microservices.

### Infusing AI into existing applications

**Engagement:**

- **Recommender systems** use collaborative filtering (similarities in user behavior) and content-based filtering (item attributes extracted with computer vision or NLP). They drive 75% of viewer activity on Netflix and 35% of purchases on Amazon.
- **Personalization** uses reinforcement learning to optimize interface layouts and push notifications dynamically, as on the Xbox home screen and in Windows 10 system notifications.
- **Natural interfaces and augmented reality** provide hands-free, multimodal input: Helpicto (voice and pictograms for communication with people with autism), Chevron (HoloLens AR for refinery maintenance) and Oslo University Hospital (HoloLens 3D surgical navigation).

**Productivity:**

- **Data entry and OCR:** automated invoice processing (for example Dinero in Denmark) and computer-vision object recognition for assessing damage in insurance claims.
- **Smart assist and autocompletion:** inline code completion (Visual Studio IntelliCode), email reply suggestions (Outlook, Gmail, LinkedIn) and automatic slide formatting (PowerPoint Design Ideas).
- **Cognitive search:** extracting metadata from unstructured assets (PDFs, images, raw audio) to build unified searchable indexes, such as Microsoft's public research portal for the JFK assassination files.

### Building conversational AI agents

- **Start narrow.** Begin with chatbots that have an explicit user scope, and don't over-promise. Focus on decision flows, conditional data entry and exploratory search.
- **Grow into omni-bots.** Bring specialized chatbots together under one enterprise dispatcher hub, such as Unilever's internal **Una** bot for HR and operations, or Telefónica's customer-facing **Aura**.
- **Move to deep-learning dialogue.** Go from static intent matching to continuous multi-turn dialogue models trained on real customer service conversations, as deployed at scale by HP, Macy's and Microsoft Support.
- **Add knowledge and personality.** Ingest static FAQs with tools such as Azure QnA Maker and use persona modeling (such as Project Personality Chat) for natural, on-brand chitchat.
- **Deploy omni-channel.** Keep bot logic separate from third-party channels (Alexa, Slack, WhatsApp) so the organization keeps full ownership of customer data, interface branding and underlying services. Examples are BMW's offline in-car conversational assistant and Telefónica's Movistar Home.

## AI hero: Athina and business-first AI at Accenture

> [!SUMMARY] A flat, learning-focused culture and business translators turned thousands of proofs of concept into measurable results.

As Global Head of AI at Accenture, managing 20,000 professionals, Athina applies the academic principle that "teaching is learning". She flattened traditional consulting hierarchies so data scientists and analysts present directly to executives, and encourages university lecturing, part-time sabbaticals and movement between disciplines. Her data science group reached 38% female representation, with a goal of 50%. She positions consultants and technical leads as **translators** who connect algorithms to business metrics.

Under her leadership Accenture built more than 10,000 proofs of concept, leading to more than 1,000 production implementations:

- **Growth:** a North American telecom carrier used AI to route 500,000 daily customer calls to the best digital channels, deflecting 30% of manual calls, cutting annual capital expenditure by $100 million and raising sales conversion by 300%. A European beverage company's AI-driven trade and pricing optimization raised net revenue through retail channels by 4.8% and direct-to-consumer sales by 10%.
- **Internal operations:** Accenture's own sales engine scores 45,000 active opportunities and predicts deal success with 97% accuracy. A global financial institution's financial crime detection saved $230 million, cut false-positive alerts by 60%, and flagged vulnerable customers (for example through illness or job loss) for specialized care.
- **Industry:** a global oil and gas operator deployed more than 100 production AI models; optimizing liquefied natural gas (LNG) production and trading unlocked $100 million a year, and cut-to-well analytics reduced cost estimation variance by 30%.

## Business transformation: AI in every process

> [!SUMMARY] Sort AI projects into four zones, judge each by the right criteria, and apply AI across horizontal functions and vertical industries.

### The Zone to Win portfolio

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

### Horizontal functions

**Marketing and sales.** Capabilities include real-time brand sentiment tracking, customer micro-segmentation, dynamic campaign retargeting and lead scoring. Microsoft's Global Demand Center ingested millions of raw engagement signals, removed fake leads and scored opportunities with real-time machine learning; it cut non-workable leads by two-thirds and raised year-over-year lead-to-sale conversion by 108%. On the sales side, Microsoft's *Daily Recommender* analyzes account histories to give sellers real-time recommendations, call scripts and content, and predictive algorithms reduced revenue forecast variance from 3% to 1.5%.

**Finance.** Automated expense auditing, contract term mining, automated compliance checks and deep risk modeling.

**Human resources.** Optimized candidate sourcing, internal skill profiling and subject-matter-expert matching, retention risk prediction, and automated employee support, such as Microsoft's internal HR virtual agent.

**IT and security.** Operational telemetry is analyzed to predict datacenter hardware failures; Microsoft Security Risk Detection found one-third of all major Windows 7 bugs; and 6.5 trillion threat signals are processed daily.

**Customer care.** Virtual agents handle multi-turn technical troubleshooting. Microsoft's customer support virtual agent handles over 100,000 cases a day, improving customer satisfaction by 31% and reducing agent-to-agent case transfers threefold.

### Vertical industries

| Industry | Key AI applications and results |
| --- | --- |
| Manufacturing | Smart factories, IoT telemetry, predictive maintenance, digital twins, generative product design, automated optical inspection (for example Jabil's PCB assembly quality control) |
| Financial services | Just-in-time credit assessment, default prediction, automated compliance, algorithmic trade execution (for example QuarterSpot: default rates down more than 50%, loan approvals up more than 15%, costs down 83%) |
| Retail | Personalization, dynamic pricing, smart digital shelving, automated in-store video analytics (for example Kroger EDGE digital shelf displays, automated restocking and spill detection) |
| Public sector | Robotic process automation (RPA), cognitive search over public records, tax fraud detection, public fleet management and demand forecasting |

## Recommendations for leaders

> [!SUMMARY] Build multidisciplinary teams, keep AI out of core systems, balance the portfolio, and invest in data and culture.

1. **Set up multidisciplinary AI task forces.** Combine engineers, data scientists and business leaders in one team, judged on shared business outcomes rather than algorithm metrics alone.
2. **Standardize the modernization strategy.** Keep AI decoupled from core systems of record. Add prebuilt AI services to systems of engagement, and build proprietary omni-channel conversational interfaces for long-term differentiation.
3. **Balance the innovation portfolio.** Use *agile value modeling* to spread AI investment across all four zones, so that low-margin efficiency projects (productivity zone) don't crowd out defensive or offensive transformation (incubation and transformation zones).
4. **Invest in data and cultural readiness.** Upskill staff through data-driven education, adopt a transparent responsible-AI framework, and run technical teams as capability hubs that empower every employee.
