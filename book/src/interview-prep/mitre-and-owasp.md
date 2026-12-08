# MITRE ATT&CK and OWASP in Practice

> **On your resume:** "Application Security: Web/API Penetration Testing, Vulnerability Research, Source Code Analysis, MITRE, OWASP top ten".
>
> **Why it matters in interviews:** these are the **shared vocabulary** of the profession. Interviewers use them to check that you can speak the same language as a security team and map your work to recognized standards. Listing "MITRE" and "OWASP" on a resume guarantees at least one question on each. **How often it comes up: very high.**

## What the interviewer is really testing

Not whether you can recite the lists, but whether you **use** them: to plan a test, to describe a finding, to explain coverage to a client, and to improve detection.

## The knowledge you need

### OWASP: a family, not one list

| Resource | What it is | Use it for |
|---|---|---|
| **OWASP Top 10** | The ten most critical web application risks (the 2021 edition is widely cited; the list is revised every few years) | Awareness, reporting language, training |
| **OWASP API Security Top 10** | The same idea for APIs (2023 edition) | API testing and reporting |
| **Web Security Testing Guide (WSTG)** | A detailed testing methodology, by category, with test cases | Planning a test and checking coverage |
| **Application Security Verification Standard (ASVS)** | Requirements an application should meet, at three levels | Defining "what good looks like" for a client or a developer team |
| **Cheat Sheet Series** | Short, practical secure-coding guidance | The "how to fix it" in your reports |

**Key point:** the Top 10 is an *awareness* document, not a complete test plan. The WSTG is what you actually test against, and ASVS is what you measure a product against.

See [Web and API Penetration Testing](web-api-pentesting.md) for the full ten categories.

### MITRE ATT&CK

A knowledge base of **adversary behavior** observed in real attacks, organized as:

- **Tactics**: the attacker's goal at a stage (for example Initial Access, Privilege Escalation, Lateral Movement, Exfiltration).
- **Techniques and sub-techniques**: *how* the goal is achieved, each with an ID (like `T1059` for command and scripting interpreter) and notes on detection and mitigation.
- **Groups and software**: known actors and tools mapped to the techniques they use.

Names and numbering change between versions, so refer to the techniques by what they do and mention the ID when you're sure of it.

### How practitioners actually use ATT&CK

| Use | How |
|---|---|
| **Plan an engagement** | Pick relevant tactics and techniques for the client's threat model |
| **Report findings** | Tag each finding with the technique it represents, so the client's detection team knows what to monitor |
| **Measure detection coverage** | Mark which techniques the client's tooling detects and which it doesn't (the ATT&CK Navigator shows this as a heat map) |
| **Purple teaming** | The attacker simulates a technique, the defender checks whether it fired an alert, and they close the gap together |
| **Threat intelligence** | Map a real incident or group onto techniques to see what else to look for |

### OWASP vs ATT&CK, one sentence

**OWASP describes weaknesses in applications. ATT&CK describes what attackers do across an intrusion.** One finding can map to both: for example, an SSRF bug (OWASP A10) that reaches cloud credentials maps to credential-access behavior in ATT&CK.

### Mapping a finding: a worked example

> **Finding:** any logged-in user can read other users' invoices by changing the invoice ID.
> **OWASP Top 10:** A01 Broken Access Control. **OWASP API Top 10:** API1 Broken Object Level Authorization.
> **Impact in ATT&CK terms:** collection of sensitive data from an application.
> **Fix:** server-side ownership check. **Detection:** alert on one account requesting many sequential IDs.

## Say it like this

**"How do you use MITRE ATT&CK in your work?"**

> "I use it as a common language. When I plan an assessment I choose the techniques relevant to the client's threat model. When I report a finding, I map it to the technique so their detection team knows what behavior to look for. And in purple-team style work I use it to check whether a technique was actually detected, so the output is better coverage, not just a list of issues."

**"What's the difference between the OWASP Top 10 and the WSTG?"**

> "The Top 10 is an awareness list of the most critical risks. The Web Security Testing Guide is the detailed methodology with concrete test cases, so it's what I actually plan coverage against. ASVS is a third piece: the standard you can measure an application against."

## Likely follow-ups

- **"Name the ATT&CK tactics."** Reconnaissance, Resource Development, Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Lateral Movement, Collection, Command and Control, Exfiltration, Impact.
- **"What's the difference between a tactic and a technique?"** The tactic is the *why* (the goal). The technique is the *how*.
- **"Is the OWASP Top 10 enough for a test?"** No. It's a starting point. Business logic and design flaws need their own coverage.
- **"How do you report a finding that fits several categories?"** Pick the root-cause category as the primary, and list the others as secondary references.
- **"What are the limits of ATT&CK?"** It describes known behavior and says nothing about how likely or serious an attack is for *your* environment, so it needs threat modeling around it.

## Traps to avoid

- **Reciting the list as a memory test.** Pick two items and show you've used them.
- **Using "OWASP" for everything.** Know which resource you mean.
- **Treating coverage as completeness.** A heat map shows what's mapped, not what's safe.

## Practice

1. For three of your own findings or lab results, write the mapping: OWASP category, ATT&CK technique, fix, detection.
2. Open the ATT&CK Navigator and shade five techniques your lab setup would detect.
3. Explain the difference between Top 10, WSTG and ASVS in 30 seconds.
