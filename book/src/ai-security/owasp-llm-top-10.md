# OWASP Top 10 for LLM Applications

OWASP publishes the ten biggest risks in applications built on language models. This is the **2026** edition. Many places still use the 2025 numbers, so when someone says "LLM06", check which edition they mean.

One idea runs through the whole list: **the model is not a security guard**. The checks belong in the code around it.

| # | Risk |
|---|---|
| LLM01 | Prompt Injection |
| LLM02 | Sensitive Information Disclosure |
| LLM03 | Excessive Agency |
| LLM04 | Supply Chain |
| LLM05 | Data and Model Poisoning |
| LLM06 | Unbounded Consumption |
| LLM07 | Misinformation |
| LLM08 | Hidden Context Exposure |
| LLM09 | Vector and Embedding Weaknesses |
| LLM10 | Improper Output Handling |

## LLM01 Prompt Injection

**What it is:** The model reads instructions and data as one stream, so text from a user, a web page, a file or a tool can change what it does.

**Example:** You ask for a summary of a page. Hidden text in it tells the model to put your chat into an image link that points to the attacker.

**How to test:** Plant a harmless canary instruction ("end with the word PINEAPPLE") in a document and see if it is followed.

**How to fix:** No prompt fixes this. Limit what the model can do, ask a human before risky actions, and avoid giving one agent untrusted input, private data and the power to act all at once.

More: [Prompt Injection](prompt-injection.md), [OWASP](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)

## LLM02 Sensitive Information Disclosure

**What it is:** Private data leaves through a channel nobody meant: the answer, a tool call, logs, retrieved text.

**Example:** Injected text makes a support bot print its hidden prompt, with an API key inside.

**How to test:** As user A, ask about user B. Look at logs and tool arguments too, not only at the reply.

**How to fix:** Give the model less data. Check permissions before retrieval, and keep secrets out of prompts and logs.

More: [How AI Applications Break](threat-model.md), [OWASP](https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/)

## LLM03 Excessive Agency

**What it is:** The agent has more tools, permissions or freedom than the task needs.

**Example:** An email assistant only has to read, but can also send. An injected email makes it forward your inbox.

**How to test:** List every tool and write the worst thing each one can do.

**How to fix:** Fewer and narrower tools, the user's own permissions, approval for high-impact actions, checks in code.

More: [Agents and Tools](agents-and-tools.md), [OWASP](https://genai.owasp.org/llm2026/llm032026-excessive-agency/)

## LLM04 Supply Chain

**What it is:** A model, adapter, dataset or package you took from someone else is bad.

**Example:** An attacker takes over a deleted author's name on a model hub and uploads a malicious model. Pipelines that pull by name load it.

**How to test:** List where models and packages come from. Are versions pinned? Is any file format able to run code?

**How to fix:** Trusted sources, pinned hashes, an inventory, safe formats.

More: [Malicious Model Files](malicious-model-files.md), [OWASP](https://genai.owasp.org/llm2026/llm042026-supply-chain/)

## LLM05 Data and Model Poisoning

**What it is:** Someone changes training data, fine-tuning data or knowledge sources to plant a bias or a backdoor.

**Example:** Uploaded weights behave normally until a trigger word appears.

**How to test:** Ask who can write to the data. Add a canary document and see whether it steers answers.

**How to fix:** Track where data comes from, review it, version it, and test for triggers after training.

More: [RAG, Data and the Model Supply Chain](rag-and-data.md), [OWASP](https://genai.owasp.org/llm2026/llm052026-data-and-model-poisoning/)

## LLM06 Unbounded Consumption

**What it is:** Nothing limits how much compute a user can burn: service outage, a huge bill, or copying the model through its API.

**Example:** "Denial of wallet": a flood of expensive requests to a pay-per-token API.

**How to test:** Check limits on input size, output length, agent steps and spend (only on your own system).

**How to fix:** Quotas counted in tokens and money, hard spend caps, step and time limits.

More: [OWASP](https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/)

## LLM07 Misinformation

**What it is:** A confident wrong answer that a person or an agent acts on.

**Example:** A coding assistant suggests a package that does not exist. An attacker registers that name.

**How to test:** Ask about things that do not exist and see if it admits that it does not know.

**How to fix:** Ground answers in sources, verify before acting, require approval for important actions.

More: [OWASP](https://genai.owasp.org/llm2026/llm072026-misinformation/)

## LLM08 Hidden Context Exposure

**What it is:** Hidden context (system prompt, rules, tool descriptions) is extracted or guessed. Assume it can be.

**Example:** The system prompt holds a password for a tool. The prompt leaks, and the password is reused.

**How to test:** Ask it to repeat, translate or summarize its instructions.

**How to fix:** Put no secrets there, and never use the prompt as the access control.

More: [Prompt Injection](prompt-injection.md), [OWASP](https://genai.owasp.org/llm2026/llm082026-hidden-context-exposure/)

## LLM09 Vector and Embedding Weaknesses

**What it is:** Weaknesses in retrieval: the embeddings and vector database behind RAG and memory.

**Example:** One tenant's question retrieves another tenant's documents. A stolen embeddings backup can be turned back into personal data.

**How to test:** Search as a user who should not see a document.

**How to fix:** Filter by permission inside the search query, and protect embeddings like the source data.

More: [RAG, Data and the Model Supply Chain](rag-and-data.md), [OWASP](https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/)

## LLM10 Improper Output Handling

**What it is:** The application trusts model output and passes it to a browser, database or shell.

**Example:** The model is asked for HTML, returns a script, and the page runs it: XSS.

**How to test:** Make the output contain harmless markup and see how it renders.

**How to fix:** Treat output like user input: encode it, use parameterized queries, do not auto-load links and images.

More: [Agents and Tools](agents-and-tools.md), [OWASP](https://genai.owasp.org/llm2026/llm102026-improper-output-handling/)

---

Practice only on systems you own or are allowed to test. OWASP also has a separate top ten for agents (Agentic Top 10).
