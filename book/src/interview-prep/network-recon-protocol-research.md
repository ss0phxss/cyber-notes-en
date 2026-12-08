# Network Reconnaissance and Protocol Research

> **On your resume:** "Network & Domain Security: ... Network Reconnaissance, ... Protocol Research", and "Researched vulnerabilities and attack vectors across Windows, Linux, embedded systems, and network protocols."
>
> **Why it matters in interviews:** reconnaissance shows **discipline** (you map before you attack), and protocol research shows **depth** (you go below the tool and read how things really work). Protocol research is rare on resumes, so it's something interviewers will want to explore. **How often it comes up: high.**

## What the interviewer is really testing

For recon: do you **stay in scope, move from passive to active, and read results correctly**? For protocol research: can you describe a **repeatable method** for understanding an unfamiliar protocol and finding where it breaks?

## The knowledge you need

### Network reconnaissance, step by step

| Step | Goal | Examples |
|---|---|---|
| **Passive** | Learn without touching the target | DNS records, certificate transparency logs, search engines, public code and documents |
| **Host discovery** | Find what's alive | Ping sweeps, ARP on a local network |
| **Port scanning** | Find what's listening | TCP SYN or connect scans, UDP scans |
| **Service and version detection** | Identify what runs on each port | Banners, protocol handshakes, Nmap's `-sV` |
| **Enumeration** | Pull detail from each service | Shares, users, directory info, DNS records |
| **Analysis** | Decide what to test next | Match versions and configurations to weaknesses |

**Always:** confirm scope first, choose timing and rate for the environment, and keep notes of exactly what you ran.

### Reading scan results

- **Open**: a service answered. **Closed**: the host answered that nothing's listening. **Filtered**: no answer, usually a firewall.
- A **UDP** port that doesn't respond isn't necessarily closed, so UDP scanning needs care.
- Different tools and timings give different results. Verify important findings a second way.

### Protocol research: a repeatable method

1. **Read the specification** (RFCs, vendor documents), and note what is optional, ambiguous or "should" instead of "must".
2. **Capture real traffic** with a packet analyzer (Wireshark, `tcpdump`) from a working setup, and compare it with the specification.
3. **Build a model**: states, messages, fields, lengths, and who trusts whom.
4. **Ask the security questions:**
   - Is there **authentication**? Is it **encrypted**? Is there **integrity** protection?
   - Can messages be **replayed** or **reordered**?
   - Are **lengths and types validated** (the source of parsing bugs)?
   - What happens with **unexpected, malformed or oversized** input?
   - What does the protocol reveal to an unauthenticated observer?
5. **Test in a lab** against your own implementations or devices, with fuzzing for parsing weaknesses.
6. **Document** the weakness, its conditions, the impact, and the mitigation.

### Typical findings in protocol research

- **No authentication or encryption** by design (for example older industrial protocols like Modbus).
- **Trusting fields from the network** (a length field used to size a buffer).
- **Replayable messages** and weak session handling.
- **Downgrade** to a weaker mode when negotiation isn't protected.
- **Information leaks** in error messages or banners.

Your own articles are examples to bring up: [Modbus](../my-writings/medium/what-the-modbus.md), [ARP](../my-writings/medium/arp-protocol.md), [SOCKS and SSH forwarding](../my-writings/medium/socks-proxy-ssh-forwarding-part-2.md), and [EtterCap](../my-writings/medium/ettercap.md). Your [Networking](../knowledge/networking/index.md) page covers the base.

### Defenses

Segmentation, authenticated and encrypted protocols where possible, strict input validation, rate limiting, minimal exposed services, and monitoring for scans and anomalies.

## Say it like this

**"How do you approach network reconnaissance?"**

> "I confirm scope first, then go from passive to active: passive sources for names and exposure, then host discovery, port scanning, and service and version detection, tuned in rate and timing so I don't disrupt the environment. I enumerate what I find, then use the results to decide what to test, and I verify important results a second way because scans can be wrong."

**"What does 'protocol research' mean for you?"**

> "Understanding a protocol well enough to find where it can be abused. I read the specification, capture real traffic and compare, build a model of the states and fields, then ask the security questions: authentication, encryption, integrity, replay, input validation and error handling. I test in a lab, and write up the weakness with its conditions and fix. For example, when I looked at Modbus, [your example: what you found and what protects it]."

## Likely follow-ups

- **"SYN scan vs connect scan?"** SYN is fast and never completes the handshake (needs privileges). Connect completes it through the OS (works without privileges, more visible).
- **"How do you scan without being noisy?"** Lower rates and timing, fewer ports, passive sources first, and coordinate with the client. Remember that quiet is a goal in some tests, not all.
- **"How do you find what's behind a firewall?"** Filtered results, different source ports and protocols, and information from other services. In authorized testing, you may be given inside access.
- **"What's fuzzing and how does it fit protocol research?"** Sending many malformed or unexpected inputs to find crashes and parsing errors. Triage the crashes for exploitability.
- **"What's the difference between banner grabbing and version detection?"** A banner is what the service says about itself. Version detection also probes behavior, so it's more reliable than trusting a banner.
- **"What would you check in a new protocol first?"** Whether it authenticates and encrypts, and how it validates lengths and types.

## Traps to avoid

- **Running a full scan on a production system** without agreement.
- **Trusting one tool's output.** Cross-check.
- **Describing protocol research as "using Wireshark."** The method is the point.

## Practice

1. Capture traffic from a simple protocol in a lab and write the message format in a table.
2. Run a scan on a lab host, and explain every line of the output.
3. Pick one protocol from your own articles and answer the five security questions for it.
