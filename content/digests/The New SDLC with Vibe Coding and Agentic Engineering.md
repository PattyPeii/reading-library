---
note: The New SDLC with Vibe Coding and Agentic Engineering.md
title: The new SDLC with vibe coding and agentic engineering
summary: "A briefing on the May 2026 paper by Addy Osmani, Shubham Saboo and Sokratis Kartakis: how coding moves from syntax to intent, context and harness engineering, the AI-driven SDLC, the developer's new role, the economics of AI development, and what to do next."
updated: 2026-12-13
takeaways:
  - "**Agent = model + harness**: the harness around the model accounts for roughly 90% of agent performance."
  - "Implementation shrinks to minutes or hours, so the bottlenecks become **specification quality and verification**."
  - "Vibe coding is fine for prototypes; production software needs **agentic engineering** with tests, evals and review."
  - "Judge AI development by **total cost**: vibe coding is cheap upfront but expensive to run."
  - "Agents write about **80%** of a feature fast; the last 20% still needs human judgment."
---
## From syntax to intent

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

## How AI agents work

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

## Vibe coding versus agentic engineering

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

## Context engineering

> [!SUMMARY] Agents need the same structured context a skilled developer would: six types of context, split into static and dynamic, with skills loaded on demand.

Prompt engineering is giving way to **context engineering**: systematically giving agents structured, high-signal information about the codebase, architecture, conventions and intent. As the paper puts it, models "don't need cleverly worded instructions as much as they need the same context that a skilled human developer would need to do good work."

### Six types of context

1. **Instructions:** role definitions, goals and operating boundaries.
2. **Knowledge:** retrieved documents, architecture diagrams, domain data.
3. **Memory:** short-term session history and long-term project state.
4. **Examples:** few-shot demonstrations and reference patterns from the codebase.
5. **Tools:** function and API definitions the agent can call.
6. **Guardrails:** hard safety constraints, formatting requirements and rule validation.

### Static and dynamic context

- **Static context** is loaded on every interaction: system instructions, rule files (AGENTS.md, CLAUDE.md, GEMINI.md) and global memory. It is very reliable but costs tokens on every turn.
- **Dynamic context** is fetched on demand: task-matched skills, tool outputs, RAG-retrieved documents and windowed session history. It scales and saves tokens, but needs well-designed retrieval.

### Agent skills

> [!DEFINITION]
> **Agent skills** are a key pattern for dynamic context. They are portable bundles of procedural knowledge that use progressive disclosure: the agent loads light metadata at startup, pulls in the full instructions when a task matches, and reads detailed reference documents only while executing. This avoids context rot and lets an agent handle specialized domain tasks efficiently.

## The AI-driven SDLC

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

### Phase by phase

- **Requirements and planning.** Requirements become interactive conversations between people and AI rather than static documents. Agents draft user stories, surface hidden edge cases, sketch API schemas and build working prototypes in minutes.
- **Design and architecture.** Architectural decisions and trade-offs (build vs. buy, complexity vs. flexibility) stay human. Once they are documented, agents scaffold applications and enforce structural patterns across the codebase.
- **Implementation.** Industry reports show productivity gains of 25% to 39%, and Deloitte projects 30–35%. But a METR study found that experienced developers took **19% longer** on some complex tasks with AI, mainly because of the time spent debugging, verifying and correcting subtle AI mistakes.
- **Testing and QA.** Verification expands from *output evaluation* (does it compile, do unit tests pass) to *trajectory evaluation*, which audits the sequence of tool calls and reasoning the agent took. Evals become the main way to express intent.
- **Code review and deployment.** AI does a first-pass review for security vulnerabilities, style and performance before a human looks. Pipelines add AI observability to detect runtime anomalies and trigger automatic rollbacks.
- **Maintenance and evolution.** Legacy codebases become navigable. Agents take on tedious tech-debt work that used to be too risky or slow, such as updating deprecated APIs, modernizing test suites and refactoring framework code.

### The factory model

In the **factory model**, the developer's output is not code but the system that builds software: "The developer's output is not code — it's the factory that produces code." The developer defines specifications, designs guardrails and reviews and approves the final output. On the agent factory floor, planning and coding agents produce software inside continuous test, verification and failure-feedback loops.

## Harness engineering

> [!SUMMARY] The harness around the model, not the model itself, decides most of an agent's performance.

A raw model is only an engine; it can't build a product without the machinery around it. "The model is the engine. The harness is the car, the road, and the traffic laws."

> [!NUMBERS]
> Public benchmarks show the harness dominates performance:
>
> - On **Terminal Bench 2.0**, changing only the harness, with no model change, moved a coding agent from outside the top 30 into the **top 5**.
> - A LangChain study raised an agent's benchmark score by **13.7 points** purely by refining the system prompt, tools and harness middleware around a fixed model.

Harness components surround the model: instructions and rules (AGENTS.md), tools and MCP servers, sandboxes and runtimes, orchestration and sub-agents, guardrails and hooks, and observability and tracing. "Most agent failures, examined honestly, are configuration failures."

### The harness across the SDLC

1. **Requirements and architecture: configuring the harness.** Engineers write rule files (AGENTS.md), set architectural constraints and declare which API tools are allowed.
2. **Implementation: running the harness.** The model acts inside sandboxed runtimes, calling tools within continuous boundaries.
3. **Testing and QA: the feedback loop.** The harness captures test and build failures from the sandbox and feeds the errors back into the agent loop for self-correction.
4. **Review, deployment and maintenance: observing the harness.** Deterministic hooks enforce security checks (for example blocking hardcoded secrets before commit), and dashboards track token spend, latency and agent drift.

## The developer's changing role

> [!SUMMARY] Developers switch between conductor and orchestrator modes, and their judgment matters most in the last 20% of each feature.

### Conductor and orchestrator

Developers move fluidly between two modes:

| Dimension | Conductor mode | Orchestrator mode |
| --- | --- | --- |
| Interaction | Real-time, synchronous pairing in the editor | Asynchronous, high-level delegation |
| Scope and control | Single file or function; keystroke-level control | Multi-file features, repo-wide migrations; goal-level control |
| Feedback | Immediate, inline | Delayed, via PR or output review |
| Typical tools | Copilot, Gemini Code Assist, Cursor, Windsurf | Jules, Claude Code, Copilot agent mode, background agents |
| Best for | Exploratory coding, prototyping, learning APIs | Feature implementation, bug fixes, test generation |

### The 80% problem

> [!WARNING]
> Agents can write about 80% of a feature fast. The last 20% (edge cases, failure modes, complex business logic, architectural fit) needs deep human expertise. Because AI mistakes often look syntactically correct, developers must not accept output blindly and should focus their judgment where context matters most. "Generation is solved. Verification, judgment, and direction are the new craft."

## Coding agents in practice

> [!SUMMARY] Developers meet agents in the editor, the terminal and the background; agents built as products need production frameworks and open protocols.

### Where developers meet agents

1. **In the editor:** inline completion, inline chat and local file edits (Cursor, Copilot, Windsurf, JetBrains AI).
2. **In the terminal:** command-line agents that make multi-file edits, run local tests and execute shell commands (Claude Code, Antigravity CLI, Codex CLI, Open Code, Cline).
3. **In the background:** autonomous cloud agents in sandboxes that resolve GitHub issues or deliver whole pull requests asynchronously (Google Jules, Copilot agent mode).

### Building production agents

When the product itself is an agent (for example a customer refund agent or a compliance monitor), developers move from scripts to production frameworks. **Google's Agents CLI** (`uvx google-agents-cli setup`) lets command-line coding agents scaffold, evaluate, deploy and observe agents through the **Agent Development Kit (ADK)** and **Agent Engine**. Multi-agent systems are coordinated with shared session state, the **Model Context Protocol (MCP)** for tool integration, and the **Agent2Agent (A2A)** protocol for delegating tasks between agents.

> [!EXAMPLE]
> In an early-2026 Anthropic engineering experiment, a team of autonomous agents coordinating over multi-agent protocols built a working **C compiler in Rust in two weeks**, with human engineers acting only as architectural arbiters.

## The economics of AI development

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

## Recommendations

> [!SUMMARY] Keep rules files and evals, audit what agents produce, treat context as versioned code, and build production foundations first.

### For individual developers

1. **Keep a rules file.** Write an AGENTS.md that sets out stack rules, conventions and constraints, and add a rule whenever an agent repeats a mistake.
2. **Use agent skills.** Install CLI skill sets (such as agents-cli) to standardize build, eval and deployment workflows.
3. **Write tests and evals first.** Define tests and evaluation criteria before generating code, so the agent knows the intent.
4. **Audit generated code.** Check AI output carefully for hallucinated package dependencies, subtle logic errors and security holes.
5. **Protect core skills.** Keep practicing system design, hard debugging and code verification so your judgment stays sharp.

### For engineering leaders

1. **Treat context as code.** Version, review and assign owners to AGENTS.md, system prompts and skill sets.
2. **Gate shipping on evals, not demos.** Require eval suites that measure task success, tool-use quality and trajectory compliance before shipping agents.
3. **Adapt code review.** Train reviewers to spot typical AI failure patterns, such as poor error handling and security anti-patterns.
4. **Keep prototype and production apart.** Allow vibe coding for exploration, but enforce agentic engineering standards for production code.
5. **Build shared harness infrastructure.** Maintain central system prompts, MCP tool servers and test harnesses across the organization.

### For organizations

1. **Invest in production foundations.** Build testing, observability, security sandboxing and eval pipelines before scaling AI development.
2. **Standardize on open protocols.** Adopt MCP for tool access and A2A for agent delegation to avoid vendor lock-in.
3. **Prepare for hybrid workflows.** Redesign code review, on-call rotations and team structures with AI agents as active participants.
4. **Hire for architectural judgment.** Value task decomposition, rigorous specification, system design and code evaluation over raw coding speed.

"AI amplifies your engineering culture": organizations with strong testing, clear architectural standards and healthy code review get far more value from AI-assisted development than those without. And: "Structure scales, vibes don't." Vibe coding is fine for exploration, prototypes and personal projects, but for software that organizations depend on, agentic engineering is not optional.

## Key quotes

> [!SUMMARY] The paper's own lines sum up the thesis: intent over code, verification over generation, structure over vibes.

**On the core shift**

- "The most profound shift in software engineering isn't a new language, framework, or cloud service. It's the transition from writing code to expressing intent, and trusting intelligent systems to translate that intent into working software." (p. 6)
- "Generation is solved. Verification, judgment, and direction are the new craft." (p. 48)

**On vibe coding versus agentic engineering**

- "Telling a CTO that your team is vibe coding their payment processing system will, and should, raise alarm bells. Telling that same CTO that your team practices agentic engineering, with AI handling implementation under human-designed constraints while test coverage ensures correctness, is a fundamentally different conversation." (p. 8)
- "Structure scales, vibes don't. Vibe coding is a valid approach for exploration, prototyping, and personal projects. But for software that organizations depend on, the discipline of agentic engineering... is not optional." (p. 47)

**On context and harness engineering**

- "The model is the engine. The harness is the car, the road, and the traffic laws." (p. 26, figure 7)
- "The shift from 'prompt engineering' to 'context engineering' reflects a deeper truth about working with AI. Models don't need cleverly worded instructions as much as they need the same context that a skilled human developer would need to do good work." (p. 18)
- "Most agent failures, examined honestly, are configuration failures." (p. 31)

**On the factory model and software economics**

- "The developer's output is not code — it's the factory that produces code." (p. 24, figure 6)
- "In the token economy, context engineering is not just a technical skill—it is a financial strategy." (p. 41)
- "AI amplifies your engineering culture. Organizations with strong testing practices, clear architectural standards, and healthy code review processes get dramatically more value from AI-assisted development than those without." (p. 47)
