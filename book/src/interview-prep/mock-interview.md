# Mock Interview: Rapid-Fire Questions

> **On your resume:** everything above, in one place
>
> **Why it matters in interviews:** interviews move quickly between topics, so you need short, confident answers across your whole resume. **How often it comes up: very high.**

How to use this page: have someone read each question, or cover the answer and say yours out loud **in under 30 seconds**. Then compare. The answers here are short on purpose. Add your own example from your experience to make them yours.

## Fundamentals

**1. What's the difference between authentication and authorization?**
Authentication is who you are. Authorization is what you're allowed to do. Most serious web bugs are authorization failures.

**2. Encoding, hashing and encryption?**
Encoding is a reversible format change with no secret (Base64). Hashing is a one-way fingerprint. Encryption is reversible with a key.

**3. Symmetric vs asymmetric encryption?**
Symmetric uses one shared key and is fast (AES). Asymmetric uses a public/private pair and solves key exchange (RSA, elliptic curve). TLS uses asymmetric to agree on a key, then symmetric for the data.

**4. What happens when you type a URL?**
DNS lookup, TCP handshake, TLS handshake, HTTP request, server response, rendering. Security matters at each step.

**5. What's the CIA triad?**
Confidentiality, integrity, availability: the three properties security protects.

**6. Why salt passwords?**
A unique random salt per password stops precomputed (rainbow table) attacks and makes identical passwords hash differently.

## Web and API

**7. Explain IDOR/BOLA.**
The app returns or changes an object by ID without checking the caller owns it. Test with two accounts; fix with a server-side ownership check.

**8. How do you prevent SQL injection?**
Parameterized queries, least-privilege database accounts, and input validation as a second layer.

**9. Stored, reflected and DOM XSS?**
Stored: saved and shown to others. Reflected: echoed from the request. DOM: bug in client-side script. Fix with contextual output encoding and a strong CSP.

**10. What is SSRF and why is cloud metadata a target?**
The server fetches a URL the attacker controls. In the cloud, internal metadata endpoints can return credentials. Allow-list destinations and use IMDSv2.

**11. CSRF: how does it work and what stops it?**
The browser sends cookies automatically on a forged cross-site request. Stop it with anti-CSRF tokens and `SameSite` cookies.

**12. What's wrong with JWT `alg: none`?**
If the server accepts it, an attacker can forge any token with no signature. Servers must enforce an allowed algorithm list.

**13. OAuth: what does PKCE protect against?**
It stops a stolen authorization code from being redeemed by an attacker, because the redeemer must also know the original secret.

**14. What are the top API-specific risks?**
BOLA, broken authentication, broken function-level authorization, unrestricted resource consumption, and forgotten old API versions.

## Methodology and judgment

**15. A scanner says "critical." What do you do?**
Validate. Reproduce with a minimal safe proof, check for mitigations, then report what's confirmed and my confidence.

**16. How do you rate severity?**
CVSS for the technical baseline, then context: exposure, ease of exploitation, existing exploits, and business impact of the asset.

**17. You find a critical issue on day one of a test.**
Tell the client contact immediately through the agreed channel. Don't wait for the final report.

**18. What do you do if you accidentally access real customer data?**
Stop, don't copy it, tell the client contact right away, and document it.

**19. Black-box, gray-box, white-box?**
No knowledge, some knowledge (such as user credentials), or full access to code and design. Gray-box usually gives the best coverage per hour.

**20. A client disputes your severity rating.**
Walk through the exploit path and impact together, welcome context I may have missed, and change the rating only if the facts change.

## Research and reproduction

**21. How do you reproduce a CVE?**
Build the exact vulnerable version in a lab, find the smallest trigger, find the root cause (often by diffing the patch), prove the impact safely, and write it up so others can repeat it.

**22. What if you can't reproduce it?**
Check versions, configuration and preconditions, repeat the reporter's exact steps, and document the negative result.

**23. What's coordinated disclosure?**
Report privately to the vendor, give reasonable time to fix (about 90 days is common), then publish.

## Source code and tools

**24. How do you review unfamiliar code for security?**
Start from entry points, trace data from sources to dangerous sinks, and check the controls on the path, especially authorization on each handler.

**25. SAST vs DAST?**
SAST analyzes source without running it (early, many false positives). DAST attacks the running app from outside (reachable issues, limited coverage).

**26. What does a good nuclei template have?**
A specific request and tight matchers, with two independent signals so it doesn't fire on lookalike pages.

**27. How do you evaluate a scanner?**
Against known ground truth, such as intentionally vulnerable apps: compute recall and precision, by category, and measure the triage cost of false positives.

**28. What are the risks of an AI pentest agent?**
Hallucinated findings, scope violations, and prompt injection. Require evidence, enforce scope in code, and treat everything it reads as untrusted.

## Network, AD and systems

**29. Explain Kerberos.**
Authenticate to the KDC for a TGT, use it to request a service ticket for a service's SPN, present that ticket to the service. The service decides access.

**30. What's Kerberoasting and the fix?**
Any user can request a service ticket and crack its service-account password offline. Use long random passwords or gMSAs, AES, and monitor ticket requests.

**31. Why disable LLMNR and NBT-NS?**
When DNS fails, Windows asks the local network, and any host can answer, which lets an attacker capture authentication attempts.

**32. SMB signing: why does it matter?**
It prevents relaying captured authentication to other servers.

**33. What's DNS tunneling and how do you spot it?**
Data hidden in DNS queries. Look for long, high-entropy subdomains and unusual query volumes.

**34. Why is Modbus insecure?**
No authentication or encryption, so anything that can reach it can read and write values. Protect it with segmentation and monitoring.

**35. Why are embedded devices hard to secure?**
Limited resources, rare updates, default credentials, exposed debug interfaces, and availability that can't be sacrificed.

## Memory and reversing

**36. Explain a stack buffer overflow.**
Input overruns a buffer and corrupts adjacent stack data, possibly the saved return address, changing where execution goes.

**37. What do canaries, NX and ASLR each do?**
Canary: detects return-address overwrites. NX: data can't be executed. ASLR: randomizes addresses. Each has limits, so they work as layers.

**38. How do you start reversing a binary?**
Triage (type, protections, strings, imports), find the input-handling functions in Ghidra, then confirm in GDB with real input.

**39. What causes use-after-free?**
Memory is freed but a pointer to it is still used, so it may operate on reallocated, attacker-influenced data.

## You and your work

**40. Tell me about yourself.**
Use your 60-second answer from [Your Story](your-story.md).

**41. What are you most proud of?**
One finding or one piece of research, told in STAR format, ending on the impact.

**42. How do you handle confidential experience?**
I talk about methods and categories of work, never specifics I can't share, and I say so plainly.

**43. What did you learn from writing publicly?**
Writing forces precision, and every claim in an article has to survive a reader checking it.

**44. What do you do when you don't know something?**
Say so, say how I'd find out, and then find out. A fast, honest "I don't know yet" beats a confident wrong answer.

## Leadership, frameworks and escalation

**45. What does a technical lead do on a research team?**
Sets direction and priorities, keeps the work rigorous through review, unblocks and grows teammates, communicates results up and out, and owns the outcome. See [Technical Leadership](technical-leadership.md).

**46. How do you use MITRE ATT&CK in practice?**
As a shared language: plan around relevant techniques, tag findings with them, and check which techniques the client's detections actually cover.

**47. OWASP Top 10 vs the Web Security Testing Guide?**
The Top 10 is an awareness list. The WSTG is the detailed test methodology, and ASVS is the standard to measure an application against.

**48. What do all injection vulnerabilities have in common?**
Untrusted data reaches an interpreter mixed with instructions. The fix is the same idea everywhere: keep data and code separate.

**49. How do you approach privilege escalation?**
Enumerate first (identity, privileges, what runs as higher privilege, what I can modify, stored secrets), pick the least risky path, prove it, and note the fix.

**50. What's the first thing you do in network reconnaissance?**
Confirm scope, then go passive to active and tune timing so I don't disrupt the environment.

**51. How do you research an unfamiliar protocol?**
Read the specification, capture real traffic, build a model of states and fields, then ask: authentication, encryption, integrity, replay, input validation, error handling.

**52. Tell me about your education and certifications.**
Pick the one that taught you most, say what it covered, one thing you solved, and how you use it. See [Education and Certifications](education-and-certifications.md).

## Questions *you* should ask them

- "What does a typical engagement or research project look like here from start to finish?"
- "How do you validate findings before they reach a customer or a product?"
- "How is research turned into product improvements, and how do you measure that?"
- "What would success look like in the first six months?"
- "How does the team stay current and share what it learns?"

## After you've drilled the list

1. Mark every question where you hesitated.
2. Re-read the matching lesson, then answer again out loud.
3. Repeat until every answer comes out in under 30 seconds without notes.
