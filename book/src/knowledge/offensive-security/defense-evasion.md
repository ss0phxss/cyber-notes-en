# Defense Evasion

## The essentials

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

Your [How AV and EDR Detect Threats](av-edr-detection.md) page is exactly this table in depth, with the detection indicators.

## Check yourself

- **Is this the same as malware development?** No. The difference is authorization, purpose and output: a tester works with permission, aims to measure and improve defenses, and delivers findings and detections.
- **What's a LOLBin?** A legitimate built-in tool (a signed Windows binary) that attackers misuse. Defenders handle it by monitoring *how* those tools are used, such as unusual command lines or unexpected network connections.
- **How do you test detection without causing harm?** Use harmless test actions that exhibit the same behavior as an attack, run them on agreed hosts, and coordinate with the defenders (a purple-team exercise).
- **What's purple teaming?** Red and blue teams working together: the attacker simulates a technique, the defender checks whether it was detected, and they close the gap together.

## Common mistakes

- **Treating evasion as the goal.** The goal is a **better detection or control**.
- **Focusing on "beating" a named product.** Think in control categories.
- **Leaving out authorization.** The work has to be authorized and scoped.

## Practice

1. Read the [Evasions page](evasions.md) and then the [AV/EDR detection page](av-edr-detection.md). For each technique you know, say aloud which detection layer catches it.
2. Prepare a 45-second answer to "what does defense evasion mean to you?" that ends on the *finding and the fix*.
