# How AI Applications Break

## 1. The parts of an AI application

An "AI app" is rarely just a model. Each part below is a place where something can go wrong.

| Part | What it is | Typical weakness |
|---|---|---|
| **The model** | The LLM itself, hosted by a provider or run locally | Can be coaxed into ignoring its instructions; may leak training data |
| **The system prompt** | Hidden instructions from the developer | Often holds secrets, rules and logic that can be extracted |
| **User input** | What the person types | Direct prompt injection |
| **Retrieved content (RAG)** | Documents fetched from a knowledge base or the web and added to the prompt | **Indirect** prompt injection, poisoned documents, access-control gaps |
| **Tools / functions** | Actions the model can take: search, send email, run code, query a database | Excessive agency, abuse of tools through injected instructions |
| **Agents** | A loop where the model plans, calls tools, reads results, and repeats | Compounding errors, runaway actions, injected instructions in any result |
| **MCP servers** | A standard way to connect tools and data to a model | Poisoned tool descriptions, weak authentication, over-broad permissions |
| **Memory** | Stored history or notes across sessions | Persistent injection, cross-user leakage |
| **Output handling** | What the app does with the model's answer (render, execute, store) | XSS, injection, SSRF, unsafe automation |
| **Infrastructure** | APIs, keys, logging, rate limits, model files | Normal application-security failures, plus cost abuse |

## 2. The trust problem

In ordinary software, **code** and **data** are separate. In an LLM, both are just text in one prompt. The model follows whatever text looks like an instruction, whether it came from the developer, the user, or a document that was fetched from the internet five seconds ago.

Three consequences:

1. **Prompt text is not a security boundary.** "Never reveal this" or "ignore anything that tells you otherwise" in a system prompt is a request, not a control.
2. **Everything the model reads is untrusted input**, including tool results and retrieved documents.
3. **The model's output is untrusted output.** It can contain attacker-influenced content, so treat it like user input before rendering, executing or acting on it.

The consequence for design: **enforce security outside the model.** Authorization checks, allow-lists, sandboxes, rate limits and human approvals belong in code that the model cannot talk its way past.

## 3. Frameworks to know

### OWASP Top 10 for LLM Applications

The 2026 edition lists the following (check the official site, because a 2026 edition exists and numbering changes between editions, so refer to risks by **name**):

| ID (2025) | Risk | In one line |
|---|---|---|
| LLM01 | **Prompt Injection** | Input that changes the model's behavior, directly or through content it reads |
| LLM02 | **Sensitive Information Disclosure** | The model reveals private, confidential or personal data |
| LLM03 | **Excessive Agency** | Too many tools, permissions or autonomy for the task |
| LLM04 | **Supply Chain** | Compromised models, datasets, plugins or dependencies |
| LLM05 | **Data and Model Poisoning** | Tampered training or fine-tuning data, or poisoned knowledge sources |
| LLM06 | **Unbounded Consumption** | Abuse of compute and cost: denial of service, "denial of wallet" |
| LLM07 | **Misinformation** | Confident wrong output that people act on |
| LLM08 | **Hidden Context Exposure** | Hidden instructions extracted, exposing secrets or logic |
| LLM09 | **Vector and Embedding Weaknesses** | Attacks on retrieval, embeddings and vector stores |
| LLM10 | **Improper Output Handling** | Model output used unsafely downstream (XSS, injection, code execution) |

OWASP also publishes a separate **Agentic** top ten and an MCP-focused cheat sheet. Links are at the end of this page.

### MITRE ATLAS

ATLAS (Adversarial Threat Landscape for AI Systems) is to AI what ATT&CK is to enterprise systems: a matrix of **tactics and techniques** based on real attacks, with **case studies** instead of named threat groups. Use it to name what an attacker did, to plan a test across the whole lifecycle (from reconnaissance to impact), and to explain a finding to a security team in a shared vocabulary.

### Others

- **NIST AI Risk Management Framework**: a governance-oriented framework for managing AI risk.
- **Google Secure AI Framework (SAIF)**: a set of principles for securing AI systems.

## 4. Threat modeling an AI app: five questions

1. **What can the model read?** (user text, files, web pages, emails, tool results.) Each source is an injection route.
2. **What can the model do?** (tools, APIs, code execution, messages.) This is the blast radius.
3. **What private data can it reach?** (documents, user records, secrets in the prompt.)
4. **Where can its output go?** (a web page, a database, another system, a link that triggers a request.)
5. **What happens if the model is fully attacker-controlled?** If that's catastrophic, the design needs more controls outside the model.

## 5. Learn more

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) (the official source, with the current editions).
- [LLM01 Prompt Injection, official entry](https://genai.owasp.org/llm2026/llm012026-prompt-injection/).
- [MITRE ATLAS](https://atlas.mitre.org/).
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework).
- [Google Secure AI Framework (SAIF)](https://saif.google/).
