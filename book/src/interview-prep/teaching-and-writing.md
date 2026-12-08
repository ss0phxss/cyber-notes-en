# Teaching and Your Publications

> **On your resume:** "Instructor-Volunteer: mentored high-school students in cybersecurity and computer science, including training sessions and hackathons", "Teaching Assistant: assisted students in Computer Science, Mathematics, and Medicine Studies", and "Publications & Technical Writing: Digital Whisper (issues 171, 174), Global Security (March 2025, p. 68), Medium"
>
> **Why it matters in interviews:** anything you wrote is fair game for deep questions, and teaching shows communication skill. Interviewers treat both as evidence of real understanding. **How often it comes up: high.**

## What the interviewer is really testing

Mentoring and publishing are **evidence** that you understand things well enough to explain them, and that you take initiative outside your job. Interviewers use them to test **depth**: if you wrote about it, expect a hard follow-up.

## The knowledge you need

### Your public work, ready for a 30-second pitch each

| Piece | What it's about | Be ready to explain |
|---|---|---|
| **Digital Whisper, issue 171** | How the TCL scripting language embedded in networking equipment can be abused to attack the network | What TCL is and why it's inside network devices, the trust problem it creates, and the defense |
| **Digital Whisper, issue 174** | Memory protection with stack canaries (the "Two Birds, One Stone" article) | How a canary works, what it protects against, and what it doesn't |
| **Global Security, March 2025, p. 68** | *[fill in: the topic of your article]* | *[fill in]* |
| **Medium** | Your articles on LDAP injection, LAPS enumeration, Modbus, ARP, EtterCap, SOCKS and SSH forwarding, OAuth, HTA and more | One sentence for each, plus the single most interesting thing you learned |

For each piece, write down the answers to these five questions, then say them out loud:

1. **What problem or question started it?**
2. **What's the core idea, in two sentences?**
3. **What did you test or build to be sure?**
4. **What surprised you?**
5. **What's the defense or practical takeaway?**

Keep your own articles open ([OAuthWHAT](../my-writings/digital-whisper/oauthewhat.md), [Deep into TCL](../my-writings/digital-whisper/deep-into-tcl.md), [Two Birds, One Stone](../my-writings/digital-whisper/two-birds-one-stone.md), and the [Medium articles](../my-writings/medium/index.md)) and make sure you can explain every claim in them. If you read it back and find something you can no longer defend, fix it before the interview.

### Explaining hard things simply (the interview version)

Practice **three levels** for any topic: one sentence for a child, one paragraph for a smart non-expert, and the real technical version.

| Topic | One-sentence version | The deeper hook |
|---|---|---|
| **SQL injection** | "A website sends your typing to its database, and an attacker types commands instead of a name." | Data and code got mixed. Parameterized queries keep them apart. |
| **Hashing vs encryption** | "Encryption can be undone with the key. Hashing is a one-way fingerprint." | Passwords should be stored with a slow, salted hash, not encrypted. |
| **HTTPS** | "It's a sealed envelope between you and the website, with a stamp proving who the sender is." | Key exchange plus certificates. |
| **Phishing** | "Tricking a person instead of breaking a computer." | Technical controls plus awareness and MFA. |
| **A firewall** | "A guard at the door with a list of who may come in." | Stateful inspection, rules, and where it sits. |

### What mentoring shows

- You can **adapt your explanation** to your audience, a core skill for client reports and team work.
- You can **structure learning**: where do beginners get stuck, in what order should topics come?
- You have **patience and communication skills**, which matter in client-facing roles.
- Running or supporting **hackathons** shows you can design a challenge and give feedback.
- Your **teaching-assistant role** (Computer Science, Mathematics and Medicine Studies) shows you've explained very different subjects to different audiences, which is the same skill as writing for a client versus an engineer.

## Say it like this

**"Tell me about your mentoring."**

> "I mentor high-school students in cybersecurity and computer science, with training sessions and hackathons. The hard part isn't the content, it's finding the right entry point for each student: connecting a concept to something they already understand, then letting them break it themselves in a lab. It also sharpens my own fundamentals, because I can't explain something to a beginner unless I really understand it. [your example: one moment a student got it]"

**"Tell me about an article you wrote."**

> Pick the strongest. Use the five questions above. End on what the reader can *do* with it (a defense, a test, a habit).

**"Explain [topic] to me as if I'm not technical."**

> Give the one-sentence version first, wait to see whether they want more, then go one level deeper. Don't dump everything.

## Likely follow-ups

- **"What's the most common mistake beginners make?"** Memorizing payloads without understanding why they work, so they can't adapt when the target is different. Teach the mechanism first.
- **"What would you teach first in a security course?"** How the web and networks work, then the idea of trust boundaries, then hands-on labs, then tooling.
- **"How do you handle someone who disagrees with you?"** Ask for their reasoning, look for evidence together, and update if they're right. Say the same for a client who disputes a finding.
- **"Why do you write publicly?"** Writing forces precision, and teaching others is the fastest way to find the gaps in your own understanding.
- **"Can I read something you wrote?"** Have one article ready that you're proud of, that's recent and correct.

## Traps to avoid

- **Not remembering your own article.** Re-read each before the interview.
- **Jargon with a non-technical audience.** Watch for words they haven't used.
- **Underselling it.** Publishing in established security magazines and Digital Whisper is real, public evidence of expertise. Say so plainly.

## Practice

1. Choose your three best articles and write the five answers for each. Say them out loud.
2. Pick five topics from the table, explain each at three levels, and time yourself.
3. Ask a friend who isn't technical to explain back what you told them. Where they get lost is where your explanation needs work.
