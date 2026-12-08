# Labs and Practice

Free, legal places to practice attacking and defending AI systems. All of the targets below are **designed to be attacked**. Don't try these techniques on products you aren't authorized to test.

## 1. Browser-based challenges (no setup)

| Lab | What you practice |
|---|---|
| [Gandalf (Lakera)](https://gandalf.lakera.ai/) | Extracting a secret from an AI across levels that add stronger defenses each time. Great for seeing *why* each defense fails |
| [Prompt Airlines (Wiz)](https://promptairlines.com/) | Persuading an airline assistant to do something it shouldn't, in a realistic business scenario |
| [PortSwigger Web Security Academy: LLM attacks](https://portswigger.net/web-security/llm-attacks) | Interactive labs on LLM-enabled web apps: excessive agency, indirect injection, insecure output handling. From the makers of Burp, so you can use [Burp Suite](../core-skills/tools/burp-suite.md) alongside |

## 2. Run-it-yourself labs

| Lab | What you practice |
|---|---|
| [OWASP AI Vulnerabilities Playground](https://owasp.org/projects/ai-vulnerabilities-playground) | A collection of labs covering a range of AI vulnerabilities, from an OWASP project |
| [Damn Vulnerable LLM Agent](https://github.com/WithSecureLabs/damn-vulnerable-llm-agent) | An intentionally vulnerable agent to attack |

(Check each project's page for current setup instructions and requirements, as they change.)

## 3. Build your own target (the best way to learn)

1. **A summarizer.** A script that fetches a web page and asks an LLM API to summarize it. Host a page with a planted canary and measure how often it's followed. Then add defenses and measure again. (Prompt injection.)
2. **A tiny agent.** Give a model two tools: one that reads a private file and one that "sends a message" by appending to a local file. Test whether a planted instruction can make it combine them. Then remove the message tool or add approval. (Lethal trifecta.)
3. **A toy MCP server** with a canary in its tool description, as in [MCP Security](mcp-security.md).
4. **A mini RAG app** with two users and access rules, to test retrieval-time authorization. (See [RAG, Data and the Model Supply Chain](rag-and-data.md).)
5. **A guardrail test set**: a harmless rule, 20 ways to ask around it, five runs each, with attack success rate and over-refusal. (See [Jailbreaks and Guardrails](jailbreaks-and-guardrails.md).)

You can run open models locally for these exercises, so there's no cost per request and no data leaving your machine.

## 4. A learning plan

| Week | Focus |
|---|---|
| 1 | [How AI Applications Break](threat-model.md), then Gandalf to feel the problem |
| 2 | [Prompt Injection](prompt-injection.md), with the summarizer project |
| 3 | [Agents and Tools](agents-and-tools.md), with the tiny agent project |
| 4 | [MCP Security](mcp-security.md), with the canary server |
| 5 | [RAG, Data and the Model Supply Chain](rag-and-data.md) and the PortSwigger LLM labs |
| 6 | [A Testing Methodology](testing-methodology.md): run a scanner on your own app and write a report using the [rubric](rubric.md) |

## 5. Keep up

This field changes quickly. OWASP's lists, the MCP specification and MITRE ATLAS all publish new editions, and new attack research appears every month. Check the official pages linked in each lesson, and re-test your own applications whenever the model, the prompt or the tools change.
