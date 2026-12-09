---
title: AI-assisted software development
summary: "How AI changes the way software is built and what it is built with: coding agents, context and harness engineering, the AI-driven SDLC and the developer's new role, design skills that improve agents' web output, plus how to build AI features and conversational agents into applications."
updated: 2026-12-06
takeaways:
  - "**Agent = model + harness**: the harness around the model accounts for roughly 90% of agent performance."
  - "Implementation shrinks to minutes or hours, so the bottlenecks become **specification quality and verification**."
  - "Vibe coding is fine for prototypes; production software needs **agentic engineering** with tests, evals and review."
  - "**Context engineering** (rules files, skills, dynamic context) raises first-pass success and controls token spend."
  - "Agents write about **80%** of a feature fast; the last 20% still needs human judgment."
sources:
  - The New SDLC with Vibe Coding and Agentic Engineering.md
  - The AI Organization_.md
  - github-repos-ai-web-design.md
---
## From syntax to intent [[1]]

> [!SUMMARY] Coding is moving from writing syntax to expressing intent, and what separates vibe coding from agentic engineering is how output gets verified.

Software engineering is going through its biggest change since high-level programming languages. The core activity is moving from writing syntax (grammar, type annotations, curly braces) to expressing intent, with agentic systems turning that intent into verified software. The source is a May 2026 paper by Addy Osmani, Shubham Saboo and Sokratis Kartakis.

> [!NUMBERS]
> Adoption figures from early 2026:
>
> - **85%** of professional developers regularly use AI coding tools.
> - **51%** use them daily.
> - About **41%** of all new code is AI-generated.

The tooling has evolved quickly:

```flow
Autocomplete | ~2021
Inline suggestions | ~2022
Chat-based generation | ~2023
Coding agents | ~2024-25
Autonomous agents | ~2025-26
```

The shift has a cost. Casual **vibe coding**, where a developer prompts an AI, accepts the raw output and pastes error messages back without systematic oversight, creates hidden technical debt, high token costs and security risk. Dependable enterprise software needs **agentic engineering**, in which AI works inside a system of harness scaffolding, context engineering, automated evaluation and human architectural governance.

The main points:

1. **Agent = model + harness.** The frontier model accounts for roughly 10% of agent performance; the harness around it (prompts, rules, tools, sandboxes, orchestration logic, hooks, guardrails, observability) accounts for the other 90%.
2. **Context engineering is a technical and financial lever.** Prompting alone isn't enough. Structuring static and dynamic context, for example with agent skills, raises first-pass success and controls token spend.
3. **Developers work in two modes:** conductor (real-time, synchronous pairing in the IDE) and orchestrator (asynchronous delegation of goals to several agents).
4. **The 80% problem.** Agents quickly produce about 80% of a feature; the remaining 20% (edge cases, security, error handling, architectural fit) needs human judgment and automated verification.
5. **Economics shift.** Vibe coding has low upfront cost but high running cost; agentic engineering costs more upfront but much less over time.

## How AI agents work [[1]]

> [!SUMMARY] An agent is a self-correcting loop built from a model, tools, memory, orchestration and deployment.

A chatbot answers once and waits. An **AI agent** runs an autonomous, self-correcting loop: perceive the goal → plan steps → act through tools → observe results → iterate or stop.

```flow
Perceive the goal
Plan steps
Act through tools
Observe results
Iterate or stop
```

Every agent has five components:

- **Model:** the reasoning engine that weighs the context and decides the next step or tool call.
- **Tools:** APIs, code execution sandboxes, database queries, or connections to other agents.
- **Memory:** short-term session logs and long-term state that persists across interactions.
- **Orchestration:** the code that drives the loop, manages the context window, dispatches tool calls and checks stopping conditions.
- **Deployment:** production infrastructure for hosting, identity, scaling and observability.

## Vibe coding versus agentic engineering [[1]]

> [!SUMMARY] Vibe coding, structured AI-assisted coding and agentic engineering sit on a spectrum; risk falls as verification becomes systematic.

Andrej Karpathy coined *vibe coding* casually in February 2025 to describe letting developers "fully give in to the vibes" and leave the coding to AI. By 2026 the industry no longer treated vibe coding and disciplined engineering as a binary, but as points on a spectrum:

| Dimension | Vibe coding | Structured AI-assisted coding | Agentic engineering |
| --- | --- | --- | --- |
| Intent | Casual natural-language prompts | Detailed prompts with examples and constraints | Formal specs, architecture docs, memory files |
| Verification | "Does it seem to work?", manual spot checks | Manual testing, targeted spot checks | Automated test suites, CI/CD gates, LM judges |
| Codebase understanding | Minimal; the developer may not read the code | Selective review of critical paths | Architectural review; AI handles implementation |
| Error handling | Pasting errors back to the AI | Developer finds the root cause, AI fixes it | Agent self-diagnoses within set bounds |
| Appropriate scope | Prototypes, scripts, hackathons | Features in established codebases | Production systems, enterprise development |
| Risk | High (acceptable for disposable code) | Moderate (human checkpoints) | Low (systematic verification at every stage) |

> "The differentiator is not whether you use AI — it's how outputs get verified."

> "Telling a CTO that your team is vibe coding their payment processing system will, and should, raise alarm bells. Telling that same CTO that your team practices agentic engineering, with AI handling implementation under human-designed constraints while test coverage ensures correctness, is a fundamentally different conversation."

## Context engineering [[1]]

> [!SUMMARY] Agents need the same structured context a skilled developer would: six types of context, split into static and dynamic, with skills loaded on demand.

Prompt engineering is giving way to **context engineering**: systematically giving agents structured, high-signal information about the codebase, architecture, conventions and intent. As the paper puts it, models "don't need cleverly worded instructions as much as they need the same context that a skilled human developer would need to do good work."

### Six types of context [[1]]

1. **Instructions:** role definitions, goals and operating boundaries.
2. **Knowledge:** retrieved documents, architecture diagrams, domain data.
3. **Memory:** short-term session history and long-term project state.
4. **Examples:** few-shot demonstrations and reference patterns from the codebase.
5. **Tools:** function and API definitions the agent can call.
6. **Guardrails:** hard safety constraints, formatting requirements and rule validation.

### Static and dynamic context [[1]]

- **Static context** is loaded on every interaction: system instructions, rule files (AGENTS.md, CLAUDE.md, GEMINI.md) and global memory. It is very reliable but costs tokens on every turn.
- **Dynamic context** is fetched on demand: task-matched skills, tool outputs, RAG-retrieved documents and windowed session history. It scales and saves tokens, but needs well-designed retrieval.

### Agent skills [[1,3]]

> [!DEFINITION]
> **Agent skills** are a key pattern for dynamic context. They are portable bundles of procedural knowledge that use progressive disclosure: the agent loads light metadata at startup, pulls in the full instructions when a task matches, and reads detailed reference documents only while executing. This avoids context rot and lets an agent handle specialized domain tasks efficiently.

Design is a clear example: open-source design skills give coding agents a designer's knowledge so they produce better-looking web pages (see "Design skills for better web output" below).

## The AI-driven SDLC [[1]]

> [!SUMMARY] Implementation shrinks from weeks to minutes or hours, so specification quality and verification become the human bottlenecks.

Agile and DevOps shortened release cycles to weeks. The AI-driven SDLC compresses implementation from weeks to minutes or hours, so the human bottlenecks become **specification quality** and **verification capability**.

```flow
Traditional:
Requirements | 2-3 days
Design | 1-2 days
Implementation | 1-3 weeks
Testing | 3-5 days
Review | 2-3 days
Maintenance

AI-driven:
Requirements & specs
Architecture & design
AI implementation | minutes or hours
Output & trajectory evals
Review
Maintenance
```

### Phase by phase [[1]]

- **Requirements and planning.** Requirements become interactive conversations between people and AI rather than static documents. Agents draft user stories, surface hidden edge cases, sketch API schemas and build working prototypes in minutes.
- **Design and architecture.** Architectural decisions and trade-offs (build vs. buy, complexity vs. flexibility) stay human. Once they are documented, agents scaffold applications and enforce structural patterns across the codebase.
- **Implementation.** Industry reports show productivity gains of 25% to 39%, and Deloitte projects 30–35%. But a METR study found that experienced developers took **19% longer** on some complex tasks with AI, mainly because of the time spent debugging, verifying and correcting subtle AI mistakes.
- **Testing and QA.** Verification expands from *output evaluation* (does it compile, do unit tests pass) to *trajectory evaluation*, which audits the sequence of tool calls and reasoning the agent took. Evals become the main way to express intent.
- **Code review and deployment.** AI does a first-pass review for security vulnerabilities, style and performance before a human looks. Pipelines add AI observability to detect runtime anomalies and trigger automatic rollbacks.
- **Maintenance and evolution.** Legacy codebases become navigable. Agents take on tedious tech-debt work that used to be too risky or slow, such as updating deprecated APIs, modernizing test suites and refactoring framework code.

### The factory model [[1]]

In the **factory model**, the developer's output is not code but the system that builds software: "The developer's output is not code — it's the factory that produces code." The developer defines specifications, designs guardrails and reviews and approves the final output. On the agent factory floor, planning and coding agents produce software inside continuous test, verification and failure-feedback loops.

## Harness engineering [[1]]

> [!SUMMARY] The harness around the model, not the model itself, decides most of an agent's performance.

A raw model is only an engine; it can't build a product without the machinery around it. "The model is the engine. The harness is the car, the road, and the traffic laws."

> [!NUMBERS]
> Public benchmarks show the harness dominates performance:
>
> - On **Terminal Bench 2.0**, changing only the harness, with no model change, moved a coding agent from outside the top 30 into the **top 5**.
> - A LangChain study raised an agent's benchmark score by **13.7 points** purely by refining the system prompt, tools and harness middleware around a fixed model.

Harness components surround the model: instructions and rules (AGENTS.md), tools and MCP servers, sandboxes and runtimes, orchestration and sub-agents, guardrails and hooks, and observability and tracing. "Most agent failures, examined honestly, are configuration failures."

### The harness across the SDLC [[1]]

1. **Requirements and architecture: configuring the harness.** Engineers write rule files (AGENTS.md), set architectural constraints and declare which API tools are allowed.
2. **Implementation: running the harness.** The model acts inside sandboxed runtimes, calling tools within continuous boundaries.
3. **Testing and QA: the feedback loop.** The harness captures test and build failures from the sandbox and feeds the errors back into the agent loop for self-correction.
4. **Review, deployment and maintenance: observing the harness.** Deterministic hooks enforce security checks (for example blocking hardcoded secrets before commit), and dashboards track token spend, latency and agent drift.

## The developer's changing role [[1]]

> [!SUMMARY] Developers switch between conductor and orchestrator modes, and their judgment matters most in the last 20% of each feature.

### Conductor and orchestrator [[1]]

Developers move fluidly between two modes:

| Dimension | Conductor mode | Orchestrator mode |
| --- | --- | --- |
| Interaction | Real-time, synchronous pairing in the editor | Asynchronous, high-level delegation |
| Scope and control | Single file or function; keystroke-level control | Multi-file features, repo-wide migrations; goal-level control |
| Feedback | Immediate, inline | Delayed, via PR or output review |
| Typical tools | Copilot, Gemini Code Assist, Cursor, Windsurf | Jules, Claude Code, Copilot agent mode, background agents |
| Best for | Exploratory coding, prototyping, learning APIs | Feature implementation, bug fixes, test generation |

### The 80% problem [[1]]

> [!WARNING]
> Agents can write about 80% of a feature fast. The last 20% (edge cases, failure modes, complex business logic, architectural fit) needs deep human expertise. Because AI mistakes often look syntactically correct, developers must not accept output blindly and should focus their judgment where context matters most. "Generation is solved. Verification, judgment, and direction are the new craft."

## Coding agents in practice [[1]]

> [!SUMMARY] Developers meet agents in the editor, the terminal and the background; agents built as products need production frameworks and open protocols.

### Where developers meet agents [[1]]

1. **In the editor:** inline completion, inline chat and local file edits (Cursor, Copilot, Windsurf, JetBrains AI).
2. **In the terminal:** command-line agents that make multi-file edits, run local tests and execute shell commands (Claude Code, Antigravity CLI, Codex CLI, Open Code, Cline).
3. **In the background:** autonomous cloud agents in sandboxes that resolve GitHub issues or deliver whole pull requests asynchronously (Google Jules, Copilot agent mode).

### Building production agents [[1]]

When the product itself is an agent (for example a customer refund agent or a compliance monitor), developers move from scripts to production frameworks. **Google's Agents CLI** (`uvx google-agents-cli setup`) lets command-line coding agents scaffold, evaluate, deploy and observe agents through the **Agent Development Kit (ADK)** and **Agent Engine**. Multi-agent systems are coordinated with shared session state, the **Model Context Protocol (MCP)** for tool integration, and the **Agent2Agent (A2A)** protocol for delegating tasks between agents.

> [!EXAMPLE]
> In an early-2026 Anthropic engineering experiment, a team of autonomous agents coordinating over multi-agent protocols built a working **C compiler in Rust in two weeks**, with human engineers acting only as architectural arbiters.

## Design skills for better web output [[3]]

> [!SUMMARY] Coding agents write good code but generic-looking pages; installing design skills gives them a designer's knowledge instead of hours of prompting.

AI coding agents are now very good at writing code, but their web pages often look generic, the look sometimes called **"AI slop"**. Rather than spending hours asking an agent like Claude Code to make a page prettier, the suggestion is to give it professional design knowledge up front through open-source skills and templates. These cover professional UI, animation, 3D experiences, type systems and microinteractions.

> [!NUMBERS]
> Ten popular repositories for this purpose have more than **651,000** GitHub stars combined.

### UI design and taste [[3]]

| Repository | What it does | Stars |
| --- | --- | --- |
| [Hallmark](https://github.com/Nutlope/hallmark) | Design skill from Together AI for Claude Code, Codex, Cursor and OpenCode. 50 themes and the `/hallmark redesign` and `/hallmark audit` commands give pages a distinctive identity | 67.1K |
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Searchable design intelligence library: 194 design rules, 80 UI styles, color palettes, font pairings and cross-platform UX/UI guidance | 159.1K |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Teaches agents art direction: uses real reference images, composes layouts, polishes small details and checks the result in a real browser | 125.8K |
| [Jakub's Skills](https://github.com/jakubkrehel/skills) | 16 agent skills from the author of interfaces.dev that refine spacing, shadows, fonts, color, accessibility and microinteractions | 13.6K |
| [Google Stitch Skills](https://github.com/google-labs-code/stitch-skills) | Official Google Labs skills for generating UI and web pages and extracting design systems; works with the Stitch MCP server and a Stitch API key | 16.6K |

### Motion, slides and diagrams [[3]]

| Repository | What it does | Stars |
| --- | --- | --- |
| [Scroll World](https://github.com/oso95/scroll-world) | Turns a plain landing page into a 3D experience where the camera flies seamlessly through each scene as you scroll | 11.6K |
| [Frontend Slides](https://github.com/zarazhangrui/frontend-slides) | Builds presentations as a single HTML file with no framework, or converts PowerPoint files into animated web presentations | 33.8K |
| [Diagram Design](https://github.com/cathrynlavery/diagram-design) | Editorial-style diagrams as a single HTML + SVG file, 54 diagram types, brand-themable; an alternative to stock Mermaid charts | 79.4K |
| [Archify](https://github.com/tt-a1i/archify) | Turns code architecture, ideas or business processes into 10 kinds of interactive diagram, with an architecture diagnosis summary and a 1080p narrated video | 103.5K |

### Starting from an existing site [[3]]

**AI Website Cloner** ([repository](https://github.com/JCodesMore/ai-website-cloner-template), 40.7K stars) is a Next.js project template: the agent takes a target site's URL, analyzes its structure, design and interactions, and rebuilds it as your own project. It works best as a starting template.

## Building AI into applications [[2]]

> [!SUMMARY] Put AI in every application, but in systems of engagement and services around core systems, never inside them.

Coding agents change how software is written; the other half of the technical transformation is what the software does. The goal for technical departments is AI in every application: infuse existing applications with AI to improve engagement and productivity, and build conversational interfaces, while keeping experimental AI apart from rigid core systems.

### Keep AI out of the systems of record [[2]]

> [!WARNING]
> Don't embed unproven or experimental AI models directly into rigid, monolithic systems of record such as COBOL core banking or heavy ERPs. Instead, expose those core systems through APIs and build AI features in agile systems of engagement or standalone microservices.

### Infusing AI into existing applications [[2]]

**Engagement:**

- **Recommender systems** use collaborative filtering (similarities in user behavior) and content-based filtering (item attributes extracted with computer vision or NLP). They drive 75% of viewer activity on Netflix and 35% of purchases on Amazon.
- **Personalization** uses reinforcement learning to optimize interface layouts and push notifications dynamically, as on the Xbox home screen and in Windows 10 system notifications.
- **Natural interfaces and augmented reality** provide hands-free, multimodal input: Helpicto (voice and pictograms for communication with people with autism), Chevron (HoloLens AR for refinery maintenance) and Oslo University Hospital (HoloLens 3D surgical navigation).

**Productivity:**

- **Data entry and OCR:** automated invoice processing (for example Dinero in Denmark) and computer-vision object recognition for assessing damage in insurance claims.
- **Smart assist and autocompletion:** inline code completion (Visual Studio IntelliCode), email reply suggestions (Outlook, Gmail, LinkedIn) and automatic slide formatting (PowerPoint Design Ideas).
- **Cognitive search:** extracting metadata from unstructured assets (PDFs, images, raw audio) to build unified searchable indexes, such as Microsoft's public research portal for the JFK assassination files.

### Building conversational AI agents [[2]]

- **Start narrow.** Begin with chatbots that have an explicit user scope, and don't over-promise. Focus on decision flows, conditional data entry and exploratory search.
- **Grow into omni-bots.** Bring specialized chatbots together under one enterprise dispatcher hub, such as Unilever's internal **Una** bot for HR and operations, or Telefónica's customer-facing **Aura**.
- **Move to deep-learning dialogue.** Go from static intent matching to continuous multi-turn dialogue models trained on real customer service conversations, as deployed at scale by HP, Macy's and Microsoft Support.
- **Add knowledge and personality.** Ingest static FAQs with tools such as Azure QnA Maker and use persona modeling (such as Project Personality Chat) for natural, on-brand chitchat.
- **Deploy omni-channel.** Keep bot logic separate from third-party channels (Alexa, Slack, WhatsApp) so the organization keeps full ownership of customer data, interface branding and underlying services. Examples are BMW's offline in-car conversational assistant and Telefónica's Movistar Home.

## Recommendations [[1]]

> [!SUMMARY] Keep rules files and evals, audit what agents produce, and treat context as versioned code.

### For individual developers [[1]]

1. **Keep a rules file.** Write an AGENTS.md that sets out stack rules, conventions and constraints, and add a rule whenever an agent repeats a mistake.
2. **Use agent skills.** Install CLI skill sets (such as agents-cli) to standardize build, eval and deployment workflows.
3. **Write tests and evals first.** Define tests and evaluation criteria before generating code, so the agent knows the intent.
4. **Audit generated code.** Check AI output carefully for hallucinated package dependencies, subtle logic errors and security holes.
5. **Protect core skills.** Keep practicing system design, hard debugging and code verification so your judgment stays sharp.

### For engineering leaders [[1]]

1. **Treat context as code.** Version, review and assign owners to AGENTS.md, system prompts and skill sets.
2. **Gate shipping on evals, not demos.** Require eval suites that measure task success, tool-use quality and trajectory compliance before shipping agents.
3. **Adapt code review.** Train reviewers to spot typical AI failure patterns, such as poor error handling and security anti-patterns.
4. **Keep prototype and production apart.** Allow vibe coding for exploration, but enforce agentic engineering standards for production code.
5. **Build shared harness infrastructure.** Maintain central system prompts, MCP tool servers and test harnesses across the organization.

"AI amplifies your engineering culture": organizations with strong testing, clear architectural standards and healthy code review get far more value from AI-assisted development than those without. And: "Structure scales, vibes don't." Vibe coding is fine for exploration, prototypes and personal projects, but for software that organizations depend on, agentic engineering is not optional.
