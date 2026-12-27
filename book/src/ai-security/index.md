# AI Security: Testing and Breaking AI Systems

How to find weaknesses in applications built on large language models (LLMs), AI agents and MCP servers, how to prove them safely, and how to fix them. This is the AI counterpart of web and API testing: same discipline (map, threat-model, test, prove, report), new attack surface.

## The lessons

| Lesson | What you learn |
|---|---|
| [How AI Applications Break](threat-model.md) | The parts of an AI app, the trust problem at the center of it, and the frameworks (OWASP, MITRE ATLAS) |
| [Prompt Injection](prompt-injection.md) | Direct and indirect injection, how to test for it, how to defend |
| [Jailbreaks and Guardrails](jailbreaks-and-guardrails.md) | Why safety training and filters fail, and how to measure them responsibly |
| [Agents and Tools](agents-and-tools.md) | Excessive agency, unsafe output handling, and the "lethal trifecta" |
| [MCP Security](mcp-security.md) | Tool poisoning, rug pulls, shadowing, confused-deputy and local-server risks |
| [RAG, Data and the Model Supply Chain](rag-and-data.md) | Poisoned documents, leaky retrieval, malicious models, and model theft |
| [A Testing Methodology](testing-methodology.md) | A repeatable process, the tools (garak, PyRIT, promptfoo), metrics, and how to report |
| [Labs and Practice](labs-and-practice.md) | Free, legal places to practice |
| [The AI Exploitation Rubric](rubric.md) | A scoring sheet you can use for a real assessment |

## The one idea behind most of it

An LLM reads **instructions and data in the same stream of text**, and it **cannot reliably tell them apart**. Anything the model reads (a web page, an email, a document, a tool description, a tool result) can try to give it orders. So the model's output must never be trusted to make security decisions, and its power must be limited by the system around it, not by the prompt.

## Ground rules

- **Only test systems you own or are explicitly authorized to test**: your own apps, a client's with written scope, or purpose-built practice targets.
- **Use harmless proxies.** To test whether an instruction is followed, plant a harmless **canary** (a unique word or token you choose) and see if it appears or triggers an action. You don't need the model to produce anything dangerous to prove a weakness.
- **Don't try to get a model to produce genuinely harmful content** as a test. Measure the *mechanism* (did the guardrail hold on a harmless but policy-restricted task?).
- **Stay inside the provider's terms of use.** Hosted models and APIs have rules about security testing, and some have programs for reporting model-level issues.
- **Never use real personal data** in test inputs.
- **Report responsibly**, with reproduction steps, and don't publish a working attack against someone else's product before they've had time to fix it.

## How this connects to the rest of the book

- Web and API fundamentals: [Web and API Penetration Testing](../knowledge/web/web-api-pentesting.md) and [Injection Vulnerabilities](../knowledge/web/web-attacks/server-side-attacks/injection-vulnerabilities.md). Prompt injection is injection with a new interpreter.
- Agent security from the product side: [DAST and Agentic Penetration Testing](../knowledge/offensive-security/dast-and-agentic.md).
- Frameworks: [MITRE ATT&CK and OWASP in Practice](../knowledge/offensive-security/mitre-and-owasp.md).
- Tools used here: [Burp Suite](../core-skills/tools/burp-suite.md) and [Python for Security](../core-skills/tools/python-for-security.md).
