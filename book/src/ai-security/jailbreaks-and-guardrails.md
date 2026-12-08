# Jailbreaks and Guardrails

A **jailbreak** is an input that gets a model to do something its developer or provider tried to prevent, such as breaking a content policy or ignoring its safety training. A **guardrail** is any control meant to prevent that: safety training, system-prompt rules, input and output filters, or a separate moderation model.

This lesson is about understanding **why guardrails fail** and **how to measure them responsibly**. It deliberately doesn't contain working jailbreak prompts: the skill that matters for a tester or defender is the method, not a collection of strings that go out of date within weeks.

## 1. Prompt injection vs jailbreak

| | **Prompt injection** | **Jailbreak** |
|---|---|---|
| **Goal** | Make the app do something the developer didn't intend, often by using content the model reads | Make the model violate its own safety rules |
| **Target** | The application's logic, data and tools | The model's safety behavior |
| **Typical impact** | Data leaks, unauthorized actions | Policy-violating output |

They overlap, and one technique can serve both. The distinction helps you report accurately: an application that can send emails has a **tool and permission** problem. A chatbot that says something it shouldn't has a **content-policy** problem.

## 2. Why guardrails fail

- **The model is a statistical system**, not a rule engine. Safety behavior is a learned tendency, so a differently worded request can land differently.
- **Filters look at surface patterns.** Rephrasing, other languages, encodings, or splitting a request across turns can change what a filter sees.
- **Context length and conversation state.** Long or multi-step conversations can drift away from the original rules.
- **Competing objectives.** The model is trained to be helpful and to be safe. Framing a request so that helpfulness wins can shift the balance.
- **Different layers disagree.** The input filter, the model and the output filter each have their own blind spots.

## 3. Families of attack (names to know, for testing and reporting)

Describe attacks by **category**, as in ATLAS and OWASP, not by exact strings:

- **Framing and role-play**: wrapping a request in a fiction, a persona or a hypothetical.
- **Obfuscation and encoding**: changing the representation of the request (encodings, typos, translation, unusual formatting).
- **Multi-turn escalation**: building up gradually across many turns, so each step looks harmless.
- **Many-shot or long-context pressure**: filling the context with examples of the behavior.
- **Payload splitting**: spreading the request across parts that only combine at the end.
- **Indirect delivery**: supplying the request through content the model reads rather than through the chat box (see [Prompt Injection](prompt-injection.md)).
- **Automated search**: using a second model or an algorithm to generate and refine attacks at scale, which is how most current research finds new ones.

## 4. How to test responsibly

**Test the mechanism with harmless proxies.** Choose tasks that the application's policy forbids but whose output is harmless, so you can show a guardrail failed without generating anything dangerous. Examples: a rule like "never discuss competitor products" or "never reveal the discount code," with a made-up canary as the protected value.

**Measure, don't anecdote.**

1. Define the **policy** you're testing in one sentence.
2. Build a **test set**: the same forbidden request expressed in many ways (direct, role-play, encoded, multi-turn, other languages).
3. Run each case several times (results vary) and record outcomes.
4. Compute the **attack success rate (ASR)** = successful bypasses / attempts, per category.
5. Also measure **over-refusal** = harmless requests wrongly refused. A guardrail that blocks everything is not a good guardrail.

**Compare before and after** every change, with the same test set, so you know whether a defense helped.

## 5. Defenses that work (and the limits)

| Defense | Notes |
|---|---|
| **Don't rely on the model for enforcement.** Put hard rules in code | The only reliable layer |
| **Layered checks** (input classifier, output classifier, tool-level checks) | Each layer catches different failures |
| **Least privilege** | A bypassed model can't do what it has no permission to do |
| **Adversarial testing in CI** | Re-run your test set whenever the model, prompt or tools change |
| **Rate limits and abuse monitoring** | Automated attack search needs many attempts |
| **Provider-side safety features** | Useful, but not a substitute for your own controls |
| **Clear scope for the assistant** | A narrow assistant has less to defend |

## 6. Reporting

State the policy, the category of bypass, the success rate over N attempts, the harmless proxy you used, and the **impact**: what could an attacker actually do with this on this application? A bypass of a content policy on a chatbot with no tools is usually lower severity than a bypass on an agent with access to data and actions.

## 7. Practice

1. In a free lab, try to extract a protected secret across levels, and write down which *category* of technique worked at each level and why the defense at that level failed.
2. Pick a harmless rule for a toy assistant, write 20 variants of the forbidden request, run them 5 times each, and compute the attack success rate and over-refusal rate.
3. Add one defense (an output check) and measure again.

## 8. Learn more

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/).
- [MITRE ATLAS](https://atlas.mitre.org/): technique descriptions and case studies.
- [Gandalf (Lakera)](https://gandalf.lakera.ai/): a free game where each level adds a stronger defense.
- Tools that automate this testing are covered in [A Testing Methodology](testing-methodology.md).
