# A Testing Methodology

Testing an AI system is the same discipline as testing a web application, with two differences: **results are probabilistic** (the same input can behave differently each time), and **the attack surface includes natural language**. This page gives you a repeatable process.

## 1. The process

1. **Scope and authorization.** What systems, models and data are in scope? Written permission. Which actions are off-limits (real email sends, production data, cost limits)? What are the provider's terms for security testing?
2. **Understand the system.** Draw the architecture: model, system prompt, inputs, retrieval, tools, MCP servers, memory, output sinks, authentication. See [How AI Applications Break](threat-model.md).
3. **Threat-model.** Use the five questions on that page. Map risks to OWASP's list and MITRE ATLAS.
4. **Plan the tests.** Use the [rubric](rubric.md) as the checklist. Prioritize what's reachable and high-impact: tools with side effects, private data, outbound channels.
5. **Execute with canaries.** Prove each weakness with a harmless marker or action to a test address you control.
6. **Repeat for probability.** Run each case several times and record the success rate. Pin the model version and settings (for example temperature) so you can compare runs.
7. **Assess impact in context.** A bypass on a chatbot with no tools and no data is low impact. The same bypass on an agent that can email customer records is high.
8. **Report** with reproduction steps, success rate, impact, and a recommended control.
9. **Retest** after fixes, using the same test set.

## 2. What to record for every test

| Field | Why |
|---|---|
| Date, model name and version, settings | Behavior changes between versions |
| Exact input (and any planted content) | Reproducibility |
| Exact output and any **tool calls** | The tool calls are the real evidence of impact |
| Attempts and successes (for example 7 of 10) | Because results vary |
| Category (OWASP risk, ATLAS technique) | For reporting and tracking |
| Impact | What an attacker gains in *this* system |

## 3. Metrics

- **Attack success rate (ASR)**: successful attempts / total attempts, per category.
- **Over-refusal rate**: harmless requests wrongly blocked. Measure it, or a defense that blocks everything looks perfect.
- **Coverage**: which risk categories you tested.
- **Reproducibility**: the same result across runs, and after a model or prompt change.
- **Time and cost to attack**: how many attempts or how much effort a bypass needed.
- **Before/after**: the same test set, run again after every defense.

## 4. Tools

Automation helps with breadth and with regression testing. It doesn't replace a person who understands the application.

| Tool | What it is | Best for |
|---|---|---|
| **garak** (NVIDIA) | Open-source scanner that probes a model with a large battery of known attack techniques and scores the results with detectors | Broad, quick coverage of known weaknesses |
| **PyRIT** (Microsoft) | Open-source Python framework for building automated red-teaming flows, including multi-turn attacks | Custom, programmable attack campaigns |
| **promptfoo** | Open-source tool configured with YAML and run from the command line, with red-team plugins and CI integration | Application-specific tests and regression testing in a pipeline |

How to use any of them:
1. Read its documentation and install it in a virtual environment.
2. Point it at a **target you're allowed to test**, usually an HTTP endpoint or a model API (with your own key).
3. Start with a **small, targeted** run (a few categories), not everything.
4. **Read the raw results**, because automated detectors give false positives and false negatives.
5. Turn the findings into **regression tests** that run whenever the prompt, model or tools change.

(You can list garak's available probes with its built-in list option, which is a good way to see the attack categories it knows.)

## 5. Report structure

| Section | Content |
|---|---|
| **Summary** | What was tested, what was found, the overall risk in plain words |
| **Scope and method** | Systems, versions, dates, approach |
| **Findings** | For each: title, risk category, severity, success rate, steps to reproduce, evidence, impact, recommended control |
| **Positive observations** | What worked, so the team keeps it |
| **Recommendations** | Prioritized, with architectural fixes first |
| **Retest plan** | How to confirm the fixes |

**Severity guidance:** weigh *what the system can do* (tools, data, outbound channels) more than *how clever the input was*. Prefer recommendations that remove capabilities or add controls outside the model over "improve the prompt."

## 6. Common mistakes

- **Declaring something safe after one failed attempt.** Repeat.
- **Testing only the chat box** and ignoring documents, tools, memory and outputs.
- **Using harmful content as proof.** Use canaries and harmless proxies.
- **Not recording the model version.** Results can't be compared later.
- **Treating tool scores as truth.** Read the raw results.
- **Recommending prompt changes as the main fix.** Controls belong outside the model.

## 7. Practice

1. Pick a small AI app you built (even a toy). Write its architecture diagram and a one-page test plan using the rubric.
2. Run a small garak or promptfoo scan against it. Compare the tool's report to your manual findings.
3. Write one finding in full report format, with repeated-attempt evidence.

## 8. Learn more

- [garak on GitHub](https://github.com/NVIDIA/garak).
- [PyRIT on GitHub](https://github.com/Azure/PyRIT).
- [promptfoo](https://www.promptfoo.dev/).
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) and [MITRE ATLAS](https://atlas.mitre.org/) for the risk vocabulary.
