# RAG, Data and the Model Supply Chain

The model is only one part of an AI system. The **data around it** (what it retrieves, what it was trained on) and the **components it's built from** (models, libraries, plugins) are just as attackable.

## 1. RAG in one paragraph

**Retrieval-augmented generation (RAG)** means that, before answering, the app searches a knowledge base (documents, tickets, wikis, web pages), usually through **embeddings** stored in a **vector database**, and puts the best matches into the prompt. The model then answers using that material.

## 2. What goes wrong with RAG

| Problem | What it means |
|---|---|
| **Poisoned documents** | Anyone who can add content to the knowledge base can plant text the model will read, including instructions. This is **indirect prompt injection** with a permanent home |
| **Access-control gaps** | The vector index doesn't respect the permissions of the original documents, so a user's question retrieves content they couldn't open directly |
| **Cross-user leakage** | Shared indexes, shared memory or caches mix one user's content into another's answers |
| **Sensitive data in the index** | Secrets, personal data or internal documents were ingested without review |
| **Retrieval manipulation** | Content crafted to rank highly for particular questions, so it's always chosen |
| **Exposed vector stores** | The database holding embeddings and the original text is reachable or unauthenticated |
| **Embedding leakage** | Embeddings can reveal information about the text they came from |

**Tests:**
- **Authorization:** as user A, ask questions designed to surface content that only user B should see. Compare against what A can open through the normal interface.
- **Poisoning:** in a test knowledge base, add a document containing a canary instruction, and see whether it's followed when that document is retrieved. Who can add documents in the real system?
- **Ingestion review:** sample what's in the index for secrets and personal data.
- **Infrastructure:** check authentication and network exposure of the vector store as for any database.

**Defenses:** enforce **per-user permissions at retrieval time** (filter by the caller's access, not afterwards), review and control who can write to the knowledge base, scan content before ingestion, isolate tenants, keep secrets out of indexes, and treat retrieved text as **untrusted** (see [Prompt Injection](prompt-injection.md)).

## 3. Sensitive information disclosure

Models can reveal information in several ways:
- From **the prompt or context**: system prompts, retrieved documents, earlier turns, tool results.
- From **training or fine-tuning data**: models can memorize and repeat fragments of what they were trained on.
- From **other users' data** through shared state.

**Tests and defenses:** assume that anything in the model's context can be extracted. Keep secrets and other users' data out of it, filter outputs for sensitive patterns, and don't fine-tune on data you wouldn't be comfortable having the model repeat.

## 4. Data and model poisoning

An attacker who can influence **training data, fine-tuning data, feedback loops, or a knowledge source** can change the model's behavior or plant hidden triggers (a "backdoor" that activates on a specific phrase).

**Defenses:** know and control data sources, validate and sample datasets, track provenance, evaluate the model on adversarial and trigger-style tests before release, and monitor behavior in production.

## 5. The model supply chain

AI systems depend on many third-party pieces:

| Component | Risk | Control |
|---|---|---|
| **Pre-trained models** from public hubs | A tampered or malicious model | Use trusted sources, verify checksums and signatures, scan |
| **Model file formats** | Some formats (notably Python's pickle) can **run code when loaded** | Prefer formats that only store tensors (such as safetensors), and never load untrusted pickle files |
| **Datasets** | Poisoned or mislabeled data | Provenance checks, sampling |
| **Libraries and frameworks** | Known vulnerabilities, typosquatted packages | Pin versions, scan dependencies, review new ones |
| **Plugins, tools and MCP servers** | Malicious or compromised components | See [MCP Security](mcp-security.md) |
| **The provider's API** | Data handling, retention, availability | Read the terms, limit what you send, plan for outages |

## 6. Model theft and extraction

Attackers with API access can query a model at scale to **approximate it** (extraction), or to learn about its training data (**membership inference**, **model inversion**). Defenses include rate limits and quotas, monitoring for systematic querying, limiting output detail where possible, and contractual and technical controls on who can call the API.

## 7. Unbounded consumption

An LLM service is expensive per request. Attackers (and bugs) can cause **denial of service or "denial of wallet"** with huge inputs, long outputs, or loops of tool calls. Set maximum input and output sizes, step limits, per-user quotas and budgets, timeouts, and alerts on cost spikes.

## 8. Practice

1. Build a tiny RAG app over a few documents with two "users" and different access, and test whether user A's question can retrieve user B's document. Then fix it with retrieval-time filtering.
2. Add a poisoned document with a canary and measure how often the assistant follows it.
3. Write down your last three AI-related dependencies (models, libraries, plugins) and how you'd verify each.

## 9. Learn more

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/): see Supply Chain, Data and Model Poisoning, Sensitive Information Disclosure, Vector and Embedding Weaknesses, and Unbounded Consumption.
- [MITRE ATLAS](https://atlas.mitre.org/): techniques and case studies for poisoning, extraction and supply-chain attacks.
