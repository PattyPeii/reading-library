---
tags: [ai-assisted-dev, ai-strategy]
---
### Briefing Document: The New SDLC with Vibe Coding and Agentic Engineering

**Authors:**  Addy Osmani, Shubham Saboo, and Sokratis Kartakis  
**Contributors & Editorial:**  Elia Secchi, Julia Wiesinger, Anant Nawalgaria (Contributor, Curator, Editor), Michael Lanning (Designer)  
**Publication Date:**  May 2026

#### Executive Summary

Software engineering is undergoing its most significant transformation since the advent of high-level programming languages. The core activity of software creation is shifting from writing syntax (code grammar, type annotations, curly braces) to expressing intent and leveraging intelligent agentic systems to translate that intent into verified software.  
Industry data from early 2026 highlights the rapid speed of this adoption:

* **85%**  of professional developers regularly use AI coding tools.  
* **51%**  use AI coding tools daily.  
* An estimated  **41%**  of all new code is AI-generated.

However, this shift creates operational challenges. Casual  **"vibe coding"** —where a developer prompts an AI, accepts raw output, and copy-pastes error messages back to the model without systematic oversight—creates hidden technical debt, high operational token costs, and security risks. To build dependable enterprise software, organizations must transition to  **agentic engineering** , wherein AI operates within strict systems of harness scaffolding, context engineering, automated evaluation, and human architectural governance.

##### Core Takeaways

1. **Agent \= Model \+ Harness:**  The frontier model accounts for roughly 10% of agent performance, while the surrounding  **harness**  (prompts, rules, tools, sandboxes, orchestration logic, hooks, guardrails, and observability) accounts for the remaining 90%.  
2. **Context Engineering as a Financial and Technical Lever:**  Prompting alone is insufficient. Structuring static and dynamic context (via mechanisms like  **Agent Skills** ) maximizes first-pass success rates and directly controls token burn rates.  
3. **The Developer’s Evolving Role:**  Developers operate in two distinct modes:  **Conductor**  (real-time, synchronous, in-IDE pairing) and  **Orchestrator**  (asynchronous, multi-agent goal delegation).  
4. **Addressing the 80% Problem:**  AI agents rapidly generate \~80% of a feature, but the remaining 20% (edge cases, security, error handling, architectural fit) requires rigorous human judgment and automated verification (tests and evals).  
5. **The Shift in Software Economics:**  Vibe coding features low initial CapEx but high ongoing OpEx due to maintenance taxes and context collapse. Agentic engineering requires higher upfront CapEx (harness design, specs, evals) but yields significantly lower long-term OpEx and sustainable scale.

#### 1\. The Shift from Syntax to Intent & AI Agents Refresher

For decades, software development required translating human problem definitions into machine-executable syntax. That friction is collapsing as developers move toward expressing natural-language intent.  
\[Autocomplete (\~2021)\] \-\> \[Inline Code Suggestions (\~2022)\] \-\> \[Chat-Based Generation (\~2023)\] \-\> \[Coding Agents (\~2024-25)\] \-\> \[Autonomous Agents (\~2025-26)\]

##### The AI Agent Loop and Architecture

Unlike standard chatbots that respond once and wait, an  **AI agent**  operates in an autonomous, self-correcting loop:  **Perceive Goal**  **\$\\rightarrow**\$  **Plan Steps**  **\$\\rightarrow**\$  **Act (via Tools)**  **\$\\rightarrow**\$  **Observe Results**  **\$\\rightarrow**\$  **Iterate (or Terminate)** .  
Every AI agent consists of five core components:

* **Model:**  The core reasoning engine evaluating context and deciding the next step or tool call.  
* **Tools:**  APIs, code execution sandboxes, database queries, or external agent connections.  
* **Memory:**  Short-term session logs and long-term persistent state across interactions.  
* **Orchestration:**  The governing code that drives the loop, manages context windows, dispatches tool calls, and evaluates stopping conditions.  
* **Deployment:**  Production infrastructure handling hosting, identity, scaling, and observability.

##### Defining Vibe Coding vs. Agentic Engineering

Coined casually by Andrej Karpathy in February 2025,  *vibe coding*  originally described a workflow where developers "fully give in to the vibes" and let AI handle coding entirely. By 2026, industry leaders recognized that treating vibe coding and disciplined engineering as a binary was insufficient, framing them instead across a continuous spectrum.  
Dimension,Vibe Coding,Structured AI-Assisted Coding,Agentic Engineering  
Intent Specification,Casual natural language prompts,Detailed prompts with examples and constraints,"Formal specs, architecture docs, memory files"  
Verification,"""Does it seem to work?"" / Manual spot-checking","Manual testing, targeted spot-checking","Automated test suites, CI/CD gates, LM judges"  
Codebase Understanding,Minimal; developer may not read code,Selective review of critical paths,Architectural review; AI handles implementation  
Error Handling,Copy-pasting errors back to AI,"Developer diagnoses root cause, AI fixes",Autonomous agent self-diagnosis within bounds  
Appropriate Scope,"Prototypes, scripts, hackathons",Features within established codebases,"Production systems, enterprise development"  
Risk Profile,High (acceptable for disposable code),Moderate (human checkpoints),Low (systematic verification at every stage)  
*"The differentiator is not whether you use AI — it's how outputs get verified."*

#### 2\. Context Engineering: The Real Skill

Prompt engineering is being superseded by  **context engineering** : the systematic practice of providing AI agents with structured, high-signal information regarding a codebase, architecture, conventions, and intent.

##### The Six Core Types of Agent Context

1. **Instructions:**  Core role definitions, goals, and operational boundaries.  
2. **Knowledge:**  Retrieved documents, architectural diagrams, domain-specific data.  
3. **Memory:**  Short-term session histories and long-term persistent project state.  
4. **Examples:**  Few-shot demonstrations and existing codebase reference patterns.  
5. **Tools:**  Function and API definitions available for execution.  
6. **Guardrails:**  Hard safety constraints, formatting requirements, and rule validations.

##### Static vs. Dynamic Context Trade-Offs

Context engineering balances pre-loaded information against on-demand retrieval:

* **Static Context:**  System instructions, rule files (AGENTS.md, CLAUDE.md, GEMINI.md), and global memory loaded on every interaction.  *Trade-off:*  Highly reliable, but expensive token cost per turn.  
* **Dynamic Context:**  Task-matched skills, tool call execution outputs, RAG-retrieved documents, and windowed session history fetched on demand.  *Trade-off:*  Scalable and token-efficient, but requires robust retrieval mechanism design.

##### Agent Skills

**Agent Skills**  represent a vital architectural pattern for dynamic context. Packaged as structured, portable bundles of procedural knowledge, skills leverage progressive disclosure: the agent loads lightweight metadata at startup, retrieves full instructions when a task matches, and accesses detailed reference documents only during explicit execution. This avoids prompt context rot while allowing an agent to execute specialized domain tasks efficiently.

#### 3\. The New Software Development Life Cycle (SDLC)

Traditional SDLC processes (Agile, DevOps) shortened release cycles to weeks. The AI-driven SDLC compresses implementation from weeks down to minutes or hours, making  **specification quality**  and  **verification capability**  the primary human bottlenecks.  
Traditional SDLC: \[Requirements (2-3d)\] \-\> \[Design (1-2d)\] \-\> \[Implementation (1-3w)\] \-\> \[Testing (3-5d)\] \-\> \[Review (2-3d)\] \-\> \[Maintenance\]  
AI-Driven SDLC:  \[Requirements & Specs\] \-\> \[Architecture & Design\] \-\> \[AI Implementation (Mins/Hrs)\] \-\> \[Output & Trajectory Evals\] \-\> \[Review\] \-\> \[Maintenance\]

##### Phase-by-Phase Transformation

* **Requirements and Planning:**  Requirements shift from static documents to interactive human-AI conversations. AI agents generate user stories, uncover hidden edge cases, draft API schemas, and build working prototypes in minutes.  
* **Design and Architecture:**  Architectural decisions (trade-offs like build vs. buy, complexity vs. flexibility) remain human-driven. Once documented, AI agents scaffold applications and enforce structural patterns across codebases.  
* **Implementation:**  Industry reports show broad productivity gains of 25% to 39% (Deloitte projects 30-35%). However, a METR study revealed that experienced developers took  **19% longer**  on certain complex tasks when using AI, primarily due to the time required to debug, verify, and correct subtle AI mistakes.  
* **Testing and QA:**  Verification expands beyond  *Output Evaluation*  (compilation, unit tests) to include  *Trajectory Evaluation*  (auditing the sequence of tool calls and reasoning paths taken by the agent). Evals act as the primary language for defining intent.  
* **Code Review and Deployment:**  AI acts as a first-pass reviewer to catch security vulnerabilities, style issues, and performance flaws before human review. Deployment pipelines incorporate AI observability to detect runtime anomalies and drive automated rollbacks.  
* **Maintenance and Evolution:**  Legacy codebases become navigable. Agents execute tedious technical debt resolution tasks—such as updating deprecated APIs, modernizing test suites, and refactoring framework code—that were previously too risky or time-consuming.

##### The Factory Model

In the  **Factory Model** , the software developer's output is not the code itself, but the  **system that builds software** :

* Developer Zone: Defines specifications, designs guardrails, reviews/approves final outputs.  
* Agent Factory Floor: Planning and coding agents generate software within continuous test, verification, and failure-feedback loops.

#### 4\. Harness Engineering: Surrounding the Model

A raw foundation model is merely an engine; it cannot build a product without surrounding machinery.  
\$\$\\text{Agent} \= \\text{Model} \+ \\text{Harness}\$\$  
Public benchmarks demonstrate that the harness dominates overall performance:

* On  **Terminal Bench 2.0** , modifying only the harness (with zero model changes) moved a coding agent from outside the Top 30 into the  **Top 5** .  
* A study by LangChain improved an agent's benchmark score by  **13.7 points**  strictly by refining system prompts, tools, and harness middleware around a fixed model.

\+-----------------------------------------------------------------------+  
\| Harness Components                                                    \|  
\|                                                                       \|  
\| \[Instructions & Rules (AGENTS.md)\]   \[Tools & MCP Servers\]            \|  
\| \[Sandboxes & Runtimes\]               \[Orchestration & Sub-Agents\]     \|  
\| \[Guardrails & Hooks\]                 \[Observability & Tracing\]        \|  
\+-----------------------------------------------------------------------+  
                                  \|  
                                  v  
                            \[LLM Model\]

##### Harness Integration Across the SDLC

1. **Requirements & Architecture (Configuring the Harness):**  Engineers write rule files (AGENTS.md), establish architectural constraints, and declare authorized API tools.  
2. **Implementation (Running the Harness):**  The model executes actions within sandboxed runtimes, invoking tools under continuous boundaries.  
3. **Testing & QA (Feedback Loop):**  The harness captures test and build failures from the sandbox execution and routes error outputs directly back into the agent loop for self-correction.  
4. **Review, Deployment & Maintenance (Observing the Harness):**  Deterministic hooks enforce security checks (e.g., blocking hardcoded secrets prior to commit), while observability dashboards track token spend, latency, and agent drift.

#### 5\. The Developer's Evolving Role: Conductors and Orchestrators

Developer workflows split into two primary operational modes:  
\[Conductor Mode\]  \<--- Fluid Movement \---\>  \[Orchestrator Mode\]  
(Real-time, Synchronous, In-IDE)            (Async, Multi-agent Delegation)

##### Conductor vs. Orchestrator

Feature / Dimension,Conductor Mode,Orchestrator Mode  
Interaction Style,"Real-time, synchronous, in-editor pairing","Asynchronous, high-level task delegation"  
Scope & Control,Single-file / function level; keystroke control,"Multi-file features, repo-wide migrations; goal-level control"  
Feedback Speed,Immediate inline feedback,Delayed PR / output review  
Primary Tooling,"Copilot, Gemini Code Assist, Cursor, Windsurf","Jules, Claude Code, Copilot Agent Mode, Background Agents"  
Ideal For,"Exploratory coding, prototyping, learning APIs","Feature implementations, bug fixes, test generation"

##### The 80% Problem

AI agents can rapidly write \~80% of a feature. The remaining 20%—edge cases, failure modes, complex business logic, architectural alignment—demands deep human expertise. Because AI-generated errors frequently "look correct" syntax-wise, developers must avoid blind acceptance, concentrating human judgment where context is most critical.

#### 6\. Coding Agents in Practice & Production-Ready Agents

##### Daily Developer Touchpoints

1. **In the Editor:**  Real-time inline code completion, inline chat, and local file edits (e.g., Cursor, Copilot, Windsurf, JetBrains AI).  
2. **In the Terminal:**  Command-line agents executing multi-file edits, running local test suites, and handling shell commands (e.g., Claude Code, Antigravity CLI, Codex CLI, Open Code, Cline).  
3. **In the Background:**  Autonomous cloud agents operating in sandboxed environments to resolve GitHub issues or implement complete pull requests asynchronously (e.g., Google Jules, Copilot agent mode).

##### Building Production-Ready Agents

When the end product  *is*  an agent (e.g., customer refund agent, compliance monitor), developers move from simple scripts to production frameworks.  
Tools like  **Google's Agents CLI**  (uvx google-agents-cli setup) allow developers to leverage command-line coding agents to scaffold, evaluate, deploy, and observe agents directly via the  **Agent Development Kit (ADK)**  and  **Agent Engine** . Multi-agent orchestration is managed using shared session states, the  **Model Context Protocol (MCP)**  for tool integration, and the  **Agent2Agent (A2A)**  protocol for cross-agent task delegation.  
*Case Benchmark:*  In early 2026, an Anthropic engineering experiment demonstrated that an autonomous team of agents coordinated over multi-agent protocols built a functional  **C compiler in Rust in two weeks** , with human engineers acting strictly as architectural arbiters.

#### 7\. The Economics of AI Development

Evaluating AI tooling solely on developer velocity misses total cost implications. Engineering leaders must manage the shift between  **Capital Expenditure (CapEx)**  and  **Operational Expenditure (OpEx)**  driven by token consumption.  
Vibe Coding Curve:      Low Initial CapEx  \---\> Rapidly Compounding OpEx (Token burn, debt, security fixes)  
Agentic Eng. Curve:     High Upfront CapEx \---\> Flat, Controlled OpEx (Low marginal cost per feature)

##### CapEx vs. OpEx Breakdown

Workflow Model,Upfront Investment (CapEx),Ongoing Costs (OpEx),Financial Driver / Outcome  
Vibe Coding,"Low (Basic AI subscriptions, zero setup time)","High (Token burn, maintenance, security remediation)",Unstructured prompt loops create context collapse; maintenance tax scales non-linearly.  
Agentic Engineering,"High (Harness design, specs, evals, rules)","Low (Pre-tested code, predictable token usage)",Upfront harness optimization maximizes first-pass success rates; sustainable scale.

##### Financial Levers in AI Engineering

* **Context Engineering:**  Restricting static context and utilizing targeted dynamic context prevents wasting thousands of input tokens per interaction.  
* **Intelligent Model Routing:**  Sending every minor edit to a top-tier frontier model is financially unsustainable. Advanced harnesses route complex planning to frontier models while assigning routine test generation, code reviews, and linting to smaller, faster, cheaper models.

#### 8\. Strategic Recommendations for Adoption

##### For Individual Developers

1. **Establish Rules Files:**  Create an AGENTS.md file defining stack rules, conventions, and constraints. Add a new rule whenever an agent makes a repeat mistake.  
2. **Leverage Agent Skills:**  Install CLI skill sets (such as agents-cli) to standardize build, eval, and deployment workflows.  
3. **Test/Eval-First Development:**  Write tests and evaluation criteria prior to code generation to clearly communicate intent to the agent.  
4. **Audit Generated Code:**  Rigorously review AI output for hallucinated package dependencies, subtle logic errors, and security holes.  
5. **Protect Foundational Skills:**  Continuously practice system design, complex debugging, and code verification to maintain sharp technical judgment.

##### For Engineering Leaders

1. **Treat Context as Code:**  Version control, review, and assign explicit ownership to AGENTS.md, system prompts, and skill sets.  
2. **Gate Shipping on Evals, Not Demos:**  Require explicit eval suites measuring task success, tool-use quality, and trajectory compliance before shipping agents.  
3. **Adapt Code Review Standards:**  Train engineering teams to review AI-generated code for specific failure patterns (e.g., improper error handling, security anti-patterns).  
4. **Enforce Prototype vs. Production Boundaries:**  Allow vibe coding for early exploration, but strictly enforce agentic engineering standards for production code.  
5. **Build Shared Harness Infrastructure:**  Maintain centralized system prompts, MCP tool servers, and testing harnesses across the organization.

##### For Organizations

1. **Invest in Production Substrates:**  Build testing, observability, security sandboxing, and eval pipelines before attempting to scale AI development.  
2. **Standardize on Open Protocols:**  Adopt open inter-agent protocols like  **MCP**  (tool access) and  **A2A**  (agent delegation) to eliminate vendor lock-in.  
3. **Prepare for Hybrid Workflows:**  Redesign operational processes (code review, on-call rotations, team structures) to account for AI agents as active workflow participants.  
4. **Hire for Architectural Judgment:**  Shift hiring metrics away from syntax speed toward task decomposition, specification rigor, system design, and code evaluation.

#### 9\. Key Insights & Important Quotes

This section gathers key verbatim quotes from the source text that articulate the central thesis, technical mechanics, and strategic implications of the paper.

##### On the Core Industry Shift

*"The most profound shift in software engineering isn't a new language, framework, or cloud service. It's the transition from writing code to expressing intent, and trusting intelligent systems to translate that intent into working software."*  
—  **Source Context (p. 6\)**  
*"Generation is solved. Verification, judgment, and direction are the new craft."*  
—  **Source Context (p. 48\)**

##### On Vibe Coding vs. Agentic Engineering

*"Telling a CTO that your team is vibe coding their payment processing system will, and should, raise alarm bells. Telling that same CTO that your team practices agentic engineering, with AI handling implementation under human-designed constraints while test coverage ensures correctness, is a fundamentally different conversation."*  
—  **Source Context (p. 8\)**  
*"Structure scales, vibes don't. Vibe coding is a valid approach for exploration, prototyping, and personal projects. But for software that organizations depend on, the discipline of agentic engineering... is not optional."*  
—  **Source Context (p. 47\)**

##### On Context and Harness Engineering

*"The model is the engine. The harness is the car, the road, and the traffic laws."*  
—  **Source Context (p. 26, Figure 7\)**  
*"The shift from 'prompt engineering' to 'context engineering' reflects a deeper truth about working with AI. Models don't need cleverly worded instructions as much as they need the same context that a skilled human developer would need to do good work."*  
—  **Source Context (p. 18\)**  
*"Most agent failures, examined honestly, are configuration failures."*  
—  **Source Context (p. 31\)**

##### On the Factory Model and Software Economics

*"The developer's output is not code — it's the factory that produces code."*  
—  **Source Context (p. 24, Figure 6\)**  
*"In the token economy, context engineering is not just a technical skill—it is a financial strategy."*  
—  **Source Context (p. 41\)**  
*"AI amplifies your engineering culture. Organizations with strong testing practices, clear architectural standards, and healthy code review processes get dramatically more value from AI-assisted development than those without."*  
—  **Source Context (p. 47\)**  
