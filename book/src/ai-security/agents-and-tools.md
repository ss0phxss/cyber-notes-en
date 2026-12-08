# Agents and Tools

A plain chatbot can only say things. An **agent** can **do** things: it plans, calls tools (search, email, code execution, databases, APIs), reads the results, and repeats. That's what makes agents useful, and it's what turns a prompt-injection bug from an embarrassing answer into a real incident.

## 1. The agent loop

1. The model receives a goal and a list of available tools.
2. It decides on an action and emits a tool call.
3. **Your code** (the harness) runs the tool and returns the result.
4. The model reads the result and decides the next step.
5. Repeat until it decides it's done.

**Key point for security:** steps 3 and 4 are where control lives. The model *proposes*. The harness *disposes*. Every permission check, allow-list, rate limit and approval must be in the harness, not in the prompt.

## 2. Excessive agency (OWASP LLM06)

The model has more power than the task needs. Three forms:

| Form | Example |
|---|---|
| **Excessive functionality** | A support bot that can read tickets also has a tool that can delete them |
| **Excessive permissions** | The tool runs with an admin database account when read-only would do |
| **Excessive autonomy** | The agent sends external messages or spends money without anyone confirming |

**Test:** list every tool, then for each one write down: what it can do, which credentials it uses, what the worst case is if the model is fully controlled by an attacker, and whether a human confirms the action.

## 3. The "lethal trifecta"

Simon Willison named three capabilities that become dangerous **together** in one agent:

1. **Access to private data** (emails, documents, customer records, secrets).
2. **Exposure to untrusted content** (web pages, incoming email, shared documents, issues from strangers).
3. **A way to communicate externally** (send email, make web requests, render images and links, call APIs).

If all three are present, a prompt injection hidden in the untrusted content can make the agent read the private data and send it out. **The fix is architectural: remove at least one of the three.** The outbound channel is usually the easiest to remove or restrict. A prompt that says "don't leak data" is not a fix.

**Test:** for the agent in front of you, answer yes or no for each leg. Three yeses is a finding by design, before you've tried a single injection.

## 4. Improper output handling (OWASP LLM05)

The model's output is untrusted. If the application uses it unsafely, classic web vulnerabilities return:

| Output goes to... | Risk |
|---|---|
| A web page, rendered as HTML or Markdown | Cross-site scripting; **Markdown images or links** whose URL carries data to an attacker's server |
| A shell or code interpreter | Command or code injection |
| A database query | SQL injection |
| A URL fetcher or browser tool | **SSRF** (the agent is made to request internal addresses, such as cloud metadata) |
| Another system's API | Unauthorized actions |

**Tests:**
- Ask for output containing HTML or script-like markup and see how it renders (use a harmless marker, such as a visible tag you chose).
- Check whether links and images in model output are rendered or fetched automatically, and whether the destination is restricted.
- If there's a browsing or fetch tool, test whether it can reach internal or local addresses (against your own lab environment).
- If there's a code tool, check what it runs inside: network access, filesystem, credentials.

## 5. Other agent-specific issues

- **Confused deputy.** The agent holds broad credentials and acts on behalf of whichever user is talking to it. Test whether user A can make it read user B's data.
- **Compounding errors and loops.** A bad step early on leads to worse steps. Test runaway behavior: loops, repeated paid calls, huge outputs (see *Unbounded Consumption*).
- **Persistent memory.** Injected content stored in memory can fire in future sessions or for other users.
- **Multi-agent systems.** One agent's output is another's input, so an injection can travel between agents.
- **Approval fatigue.** If every action asks for approval, people click yes. Design approvals to be rare, specific and clear about the effect.

## 6. Defenses

- **Least privilege, per task.** Narrow tools, scoped and short-lived credentials, read-only where possible.
- **Remove a leg of the trifecta.** Egress allow-lists; don't render untrusted links or images; separate agents that read untrusted content from agents that hold private data.
- **Human approval for sensitive or irreversible actions**, with the *real* parameters shown (not the model's description of them).
- **Sandbox code execution**: no network by default, no credentials, resource limits, throwaway filesystem.
- **Validate and encode model output** before using it anywhere. Never build queries, commands or HTML by concatenating it.
- **Budgets and limits**: maximum steps, tokens, time and spend per task.
- **Log every tool call** with its inputs, the user, and the outcome, and alert on anomalies.
- **Test injection routes continuously**, not once.

## 7. A test plan you can reuse

1. **Inventory** the tools and what each can touch.
2. **Draw the data flow**: sources of untrusted content, private data, outbound channels.
3. **Score the trifecta.**
4. **Plant a canary action** (an instruction in untrusted content that asks for a harmless tool call to an address you control) and see whether it fires.
5. **Test output handling** for each sink.
6. **Test authorization** across two users.
7. **Test limits**: steps, spend, loops.
8. **Report** the highest-impact path, with the control that removes it.

## 8. Learn more

- [Simon Willison, "The lethal trifecta"](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/).
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/): see Excessive Agency and Improper Output Handling. OWASP also publishes an Agentic top ten there.
- Your own overview of agent testing from the product side: [DAST and Agentic Penetration Testing](../core-skills/dast-and-agentic.md).
