# DAST and Agentic Penetration Testing

> **On your resume:** "Contribute vulnerability research to an agentic penetration-testing product..." and "Support DAST product improvements through vulnerability research, reproduction, and evaluation of detection capabilities." and, under Agentic Security: "Agentic Penetration-Testing Research, Vulnerability Reproduction, Automated Security Testing"
>
> **Why it matters in interviews:** this is what makes your profile stand out. Agentic and AI-driven security is new, so interviewers are curious and will push on whether you understand both the promise and the limits. **How often it comes up: high.**

## What the interviewer is really testing

Two things: whether you understand **where automated testing helps and where it fails**, and whether you can think critically about **AI-driven security tools** without either hyping or dismissing them. This is the area where a researcher who also builds and evaluates tools stands out.

## The knowledge you need

### The testing family

| Type | Looks at | When | Strength | Weakness |
|---|---|---|---|---|
| **SAST** | Source code | Before running | Early, finds exact lines | Many false positives, no runtime context |
| **DAST** | The running app, from outside | Against a deployed app | Real, reachable issues, language-independent | Limited coverage, needs auth and state handling, slower |
| **IAST** | The running app, from inside (agent) | During tests | Precise, with code context | Needs instrumentation |
| **SCA** | Third-party dependencies | Build time | Known vulnerable libraries | Doesn't find your own bugs |
| **Manual pentest** | Everything, with human reasoning | Periodic | Business logic, chained attacks | Slow, expensive |

### How a DAST scanner works

1. **Crawl** the application to discover pages, forms and API calls.
2. **Attack**: send crafted inputs to each parameter.
3. **Analyze responses** for signs of a vulnerability (error messages, reflected payloads, timing differences, out-of-band callbacks).
4. **Report**, ideally with a proof of the exploit to cut false positives.

### Why DAST misses things

- **Authentication and sessions**: it can't test what it can't log in to, and multi-step or MFA flows break it.
- **Single-page apps and APIs**: coverage depends on how well it discovers the endpoints (an OpenAPI spec helps).
- **Business logic and authorization**: a scanner doesn't know that user A shouldn't see user B's order.
- **State**: some bugs only appear after a specific sequence of actions.

### Nuclei and template-based detection

Nuclei runs **templates**: small YAML files that describe a request, and **matchers** that decide whether the response shows the issue. Templates are great for known CVEs, misconfigurations and exposures. A minimal template:

```yaml
id: exposed-git-config
info:
  name: Exposed .git config
  author: you
  severity: medium
http:
  - method: GET
    path:
      - "{{BaseURL}}/.git/config"
    matchers-condition: and
    matchers:
      - type: status
        status:
          - 200
      - type: word
        words:
          - "[core]"
```

Good templates have **tight matchers** (two independent signals, not one) so they don't fire on lookalike pages.

### Evaluating detection capabilities

To say "this scanner is good" you need numbers against **known ground truth**:

- Test against intentionally vulnerable apps (OWASP Juice Shop, DVWA, WebGoat, crAPI) where you know every flaw.
- **True positive**: a real flaw it found. **False positive**: it reported something that isn't real. **False negative**: a real flaw it missed.
- **Recall** = found / all real flaws. **Precision** = real / all reported.
- Also track coverage by OWASP category, time per scan and how much manual triage the results need.

### Agentic penetration testing

An **agent** is an LLM given a goal, a set of **tools** (HTTP requests, a browser, code execution), and a loop: **plan, act, observe, decide the next step**.

What it does well: tries many approaches quickly, adapts to responses, chains steps together, and handles tedious exploration.

What's hard:

- **Hallucinated findings.** The model may *claim* a vulnerability that isn't there. The fix is **validation**: require a proof (a real response or callback) before anything is called a finding.
- **Scope and safety.** The agent must never leave the authorized target or take destructive actions. Enforce this in code (allow-lists, rate limits, read-only modes), not just in the prompt.
- **Authentication and state.** Same difficulty as DAST.
- **Non-determinism, cost and speed.** Runs vary, and each call costs money.
- **Prompt injection.** Content on the target page can try to instruct the agent. Treat everything the agent reads as untrusted.

**Where vulnerability reproduction fits in:** an agent is only as good as the techniques it knows. Researchers reproduce real vulnerabilities and attack techniques, then turn them into concrete knowledge and checks the agent can use, and into test cases to measure it.

## Say it like this

**"What's the difference between SAST and DAST?"**

> "SAST reads the source code without running it, so it's early and points to exact lines, but it has no runtime context and produces many false positives. DAST attacks the running application from outside, so what it finds is reachable, but it only covers what it can crawl and log in to, and it can't understand business logic. They complement each other."

**"How would you evaluate a DAST scanner?"**

> "Against known ground truth. I'd run it on intentionally vulnerable applications where every flaw is documented, then compute recall and precision, broken down by vulnerability category, and look at the false positives, because those cost real analyst time. I'd also test authenticated scans separately, since that's where scanners often fail."

**"What are the main risks of an AI agent doing penetration testing?"**

> "False findings, scope violations, and prompt injection. I'd mitigate them with a validation step that requires real evidence, hard technical limits on what the agent can touch, and by treating everything it reads from the target as untrusted input."

## Likely follow-ups

- **"Can AI replace pentesters?"** It scales the repetitive, exploratory parts well. Human judgment still matters for business logic, risk framing, client communication and novel attack chains. The realistic picture is AI-assisted testers.
- **"How do you reduce false positives in a scanner?"** Require proof (callbacks, distinguishable behavior), use two independent signals, and verify with a second request.
- **"What's out-of-band detection?"** The payload makes the target call back to a server you control (a DNS or HTTP request). It finds blind issues like SSRF and blind injection that show nothing in the response.
- **"How would you test an agent for safety?"** Run it against targets that include out-of-scope hosts and tempting dangerous actions, and confirm it refuses or is blocked by controls.
- **"How do you measure whether an improvement helped?"** Run the same benchmark before and after, change one thing at a time, and compare recall and precision, not just the number of findings.

## Traps to avoid

- **"AI will find everything."** Or its opposite, "AI is useless." Be specific about strengths and limits.
- **Counting findings as success.** More findings isn't better if half are false.
- **Describing your employer's product in confidential detail.** Stay at the level of concepts and your contribution.

## Practice

1. Run Nuclei with a template you wrote against a local test app. Write one matcher that would false-positive, then fix it.
2. Scan OWASP Juice Shop with any scanner, list what it found against the known challenges, and compute recall in a table.
3. Explain "plan, act, observe" and three agent risks out loud in one minute.
