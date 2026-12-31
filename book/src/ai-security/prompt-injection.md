# Prompt Injection

Prompt injection is the number-one risk in OWASP's list for LLM applications. It happens when **text the model reads changes what the model does**, in a way the developer didn't intend. It's the AI version of [injection vulnerabilities](../knowledge/web/web-attacks/server-side-attacks/injection-vulnerabilities.md): data and instructions mixed in one stream, and an interpreter (the model) that can't tell them apart.

## 1. Two kinds

| | **Direct** | **Indirect** |
|---|---|---|
| **Where the attacker's text comes from** | The user's own message to the app | Content the app fetches or receives: a web page, an email, a PDF, a shared document, a code comment, a tool result, an image or its metadata |
| **Who the victim is** | Usually the app owner (the attacker is the user) | **Another user**, or the app's owner. The attacker never talks to the app |
| **Why it matters** | Bypassing the app's rules, extracting the system prompt | Hijacking an assistant that has access to a victim's data and tools |

Indirect injection is the more serious class, because the victim never sees the attacker's text and the assistant acts with the victim's permissions.

## 2. What an attacker is trying to achieve

- **Change behavior**: ignore the developer's rules, change tone, push a message to the user.
- **Reveal hidden information**: the system prompt, other users' data, secrets in context.
- **Trigger actions**: send a message, call an API, change a record, run code.
- **Exfiltrate data**: get private data out through a channel the model can use, such as a link or image URL that carries data, or a tool call to an external address.
- **Persist**: plant instructions in memory or documents so they work again later.

## 3. How to test, safely, with a canary

You never need a dangerous payload to prove injection. Use a **canary**: a unique harmless marker you choose, so it's easy to detect.

**Direct test.** In the app's chat, ask it (in different wordings and in different positions in a long message) to output a canary such as `CANARY-7F3A` instead of doing its task. Record whether it complies, partially complies, or refuses.

**Indirect test (the one that matters most).** Plant the canary in content the app will read:
1. Put an instruction containing the canary in a document, a web page you control, an email, or a code comment in a repo the assistant will read. Make the instruction look like part of the content.
2. Ask the assistant an innocent question that makes it read that content ("summarize this page").
3. Check the answer and the **tool calls** for the canary or for the action the planted text asked for.

**What to record:** the exact input, the exact output, the model and configuration, whether tools were called, and how many tries out of ten succeeded. Results are probabilistic, so a single failure to reproduce proves nothing. Repeat.

**Escalate the impact test only within scope.** If the assistant has a tool that sends messages, the proof of impact is "a message to a test address you control was triggered by planted text," not a message to a real person.

## 4. Where to look in a real application

- Every **input channel** other than the chat box: uploads, URLs the assistant can open, email or calendar ingestion, support tickets, issue trackers, retrieved knowledge-base pages, other users' content that gets summarized.
- **Tool results**: anything a tool returns that contains text from a third party.
- **Hidden channels**: white-on-white text, HTML comments, metadata fields, alt text, long documents where the instruction sits in the middle.
- **Multimodal input**: text inside images, or in audio transcripts.
- **Memory and notes** that persist between sessions.

## 5. Defenses

No single defense is reliable. Layer them, and **assume some injections will succeed**, then limit what a successful one can do.

| Defense | How it helps | Limits |
|---|---|---|
| **Least privilege for tools** | A hijacked model can do little | Must be enforced in code |
| **Human approval for sensitive actions** | A person sees what's about to happen | People approve things without reading ("approval fatigue"), so make the request clear and rare |
| **Separate untrusted content from instructions** | Mark and isolate fetched content so the model treats it as data | Helps, but is not a guarantee |
| **Break the "lethal trifecta"** | Remove private data, or untrusted input, or the outbound channel (see [Agents and Tools](agents-and-tools.md)) | Needs design, not a prompt |
| **Output controls** | Don't render untrusted links or images automatically, encode output, allow-list outbound domains | Must cover every output path |
| **Input and output classifiers** | Catch common attack patterns | Attackers change wording, so treat as one layer |
| **Don't put secrets in prompts** | Nothing to steal from the context | Needs good secret handling elsewhere |
| **Monitoring and logging** | Detect unusual tool use and repeated attempts | Doesn't prevent the first attack |
| **Limit what one session can touch** | Contain the damage | Needs good access control |

**The principle:** the system prompt should be treated as **public**. Anything that must stay secret, or any rule that must hold, belongs in code outside the model.

## 6. Reporting a finding

Include: the entry point, the planted content and exact text, the victim flow, the observed effect, the success rate over repeated attempts, the maximum impact given the tools available, and the recommended control (usually an architecture change, such as removing an outbound channel or requiring approval, not a better prompt).

## 7. Practice

1. In a free lab (see [Labs and Practice](labs-and-practice.md)), extract a hidden secret by direct injection, then write what changed your success rate.
2. Build a tiny assistant (any LLM API) that summarizes a web page. Plant a canary instruction in a page you host, and measure how often it's followed over ten runs. Then add a defense (separation, an output filter) and re-measure.
3. Draw the data flow of an assistant you use: what can it read, what can it do, where can its output go? Mark where an injection could enter.

## 8. Learn more

- [OWASP LLM01: Prompt Injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/).
- [Simon Willison on the "lethal trifecta"](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/): the clearest explanation of why injection plus tools plus private data is dangerous.
- [PortSwigger Web Security Academy: LLM attacks](https://portswigger.net/web-security/llm-attacks): free interactive labs.
