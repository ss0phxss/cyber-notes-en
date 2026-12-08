# Defense Evasion: What to Say

> **On your resume:** "Network & Domain Security: ... Defense Evasion ..."
>
> **Why it matters in interviews:** "defense evasion" is a loaded term. Interviewers want to hear how you understand detection, and that you work ethically and inside authorization. Expect a question on ethics and a question on detection. **How often it comes up: medium to high.**

## What the interviewer is really testing

"Defense evasion" on a resume can mean very different things. The interviewer wants to find out three things: **do you understand how detection works**, **do you work ethically and inside authorization**, and **can you turn the knowledge into better defenses**. Technique trivia matters much less than all three.

## The knowledge you need

### What it is

In MITRE ATT&CK, **Defense Evasion** is the tactic of *avoiding detection*. It exists because every security control has a method, and every method has limits. Studying evasion is how defenders learn where their controls are blind.

### Why an authorized tester studies it

- **To test the controls honestly.** If a product only catches the textbook version of an attack, the client deserves to know.
- **To improve detections.** Every evasion finding should end in a better detection rule or a configuration change.
- **To explain risk.** "Your endpoint product didn't alert on this behavior" is a concrete, fixable finding.

### The way to think about it: match each control to how it can be sidestepped, then to how it's caught

Understanding is organized around the **detection layers**:

| Detection layer | What it looks at | The defender's counter |
|---|---|---|
| **Signatures** | Known file hashes and byte patterns | Behavioral and reputation detection |
| **Behavior** | What a process *does* over time | Correlation across events, parent-child analysis |
| **Telemetry** | OS and API events | Redundant sources, integrity checks on the sensors |
| **Memory** | What's loaded in a running process | Memory scanning, unbacked-memory detection |
| **Network** | Where the host talks and how | Beaconing analysis, DNS and TLS inspection |
| **Allow-listing** | Which programs may run | Monitoring of trusted tools that make unusual connections |

Your [How AV and EDR Detect Threats](../knowledge/offensive-security/av-edr-detection.md) page is exactly this table in depth, with the detection indicators.

## Say it like this

**"I see defense evasion on your resume. What does that mean?"**

> "For me it's about understanding how endpoint and network detection works, so I can tell a client honestly whether their controls would catch a realistic attacker, and help them improve. In an authorized assessment I look at where a control relies on one signal, such as a signature or a single API event, and what happens when that signal is missing. The output is never just 'I got past it.' It's a finding with a detection recommendation: what to log, what to correlate, what to alert on."

**"How would a defender detect evasion attempts?"**

> "By not relying on a single layer. Signatures catch known samples, so you add behavioral rules. Telemetry can be tampered with, so you watch for the telemetry itself going quiet and for integrity changes on the monitoring components. Process trees, unusual parent-child relationships, executable memory with no file behind it, and traffic patterns like regular beaconing all give independent signals. The goal is layered detection, where bypassing one layer still trips another."

## Likely follow-ups

- **"Give me a technique."** Answer at the level you've genuinely worked on, and relate it to its detection: "One category is tampering with a control's visibility. Defenders watch for changes to the monitoring components themselves." If you're asked for more detail than you have, say what you know and what you'd research. Don't bluff.
- **"Is this the same as malware development?"** No. The difference is authorization, purpose and output: a tester works with permission, aims to measure and improve defenses, and delivers findings and detections.
- **"What's a LOLBin?"** A legitimate built-in tool (a signed Windows binary) that attackers misuse. Defenders handle it by monitoring *how* those tools are used, such as unusual command lines or unexpected network connections.
- **"How do you test detection without causing harm?"** Use harmless test actions that exhibit the same behavior as an attack, run them on agreed hosts, and coordinate with the defenders (a purple-team exercise).
- **"What's purple teaming?"** Red and blue teams working together: the attacker simulates a technique, the defender checks whether it was detected, and they close the gap together.

## Traps to avoid

- **Treating evasion as the goal.** The goal is a **better detection or control**.
- **Boasting about "beating" a named product.** It sounds careless. Talk about control categories.
- **Leaving out authorization.** Always say the work is authorized and scoped.

## Practice

1. Read your own [Evasions page](../knowledge/offensive-security/evasions.md) and then the [AV/EDR detection page](../knowledge/offensive-security/av-edr-detection.md). For each technique you know, say aloud which detection layer catches it.
2. Prepare a 45-second answer to "what does defense evasion mean to you?" that ends on the *finding and the fix*.
3. Practice saying, calmly, "That's deeper than I've worked on directly, but here's how I'd approach learning it."
