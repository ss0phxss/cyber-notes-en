# Tools, Python and AI

> **On your resume:** "Programming & Tools: Python, AI engineering, Burp Suite, Nmap, Nuclei…"
>
> **Why it matters in interviews:** tools are the quickest thing to verify: expect a practical question on each, and sometimes a short coding task in Python. **How often it comes up: high.**

## What the interviewer is really testing

Whether the tools are **extensions of your thinking** or a crutch. A strong answer explains *what the tool does under the hood* and *when you'd choose something else*. For Python and AI, they test whether you can build small, useful things and reason about their risks.

## The knowledge you need

### Burp Suite

An intercepting proxy between your browser and the target.

| Component | Use it for |
|---|---|
| **Proxy** | Intercept and edit requests live |
| **Repeater** | Resend and tweak one request many times (your main workhorse) |
| **Intruder** | Automate many variations of a request (fuzzing, enumeration) |
| **Scanner** | Automated checks (in Professional edition) |
| **Collaborator** | Out-of-band detection, for blind SSRF, blind injection and the like |
| **Decoder / Comparer** | Transform data, and spot subtle response differences |
| **Extensions** | Add features, for example for authorization testing |

Know the workflow: configure the browser proxy, install Burp's certificate for HTTPS, define scope, browse the app to build the site map, then work in Repeater.

### Nmap

A network scanner. Know what the scan types **mean**, not just the flags:

- **SYN scan** (`-sS`): sends SYN, reads the reply, never completes the handshake (fast, needs privileges).
- **Connect scan** (`-sT`): full handshake via the OS (works without privileges, noisier).
- **UDP scan** (`-sU`): slow, because open UDP ports often don't answer.
- **Service/version detection** (`-sV`) and **default scripts** (`-sC`): identify what's running and run safe checks. The **Nmap Scripting Engine (NSE)** has many more.
- **Port states**: open, closed, filtered (a firewall dropped it).
- Choose timing and rate carefully in production, and keep inside scope.

### Nuclei

Template-based scanner. Covered in [DAST and Agentic Penetration Testing](dast-and-agentic.md): YAML templates, matchers, extractors, tags and severity filters. The skill to show is **writing precise templates** that avoid false positives.

### Python for security (be ready to code a little)

Typical interview tasks are small and practical. Know `requests`, `socket`, `argparse`, `re`, `json`, `concurrent.futures` and how to read and write files.

A security-header checker, short enough to write on a whiteboard:

```python
import sys
import requests

EXPECTED = [
    "Content-Security-Policy",
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "X-Frame-Options",
]

def check(url: str) -> None:
    response = requests.get(url, timeout=10, allow_redirects=False)
    print(f"{url} -> {response.status_code}")
    for header in EXPECTED:
        status = "present" if header in response.headers else "MISSING"
        print(f"  {header}: {status}")

if __name__ == "__main__":
    check(sys.argv[1])
```

Things to say about it: it sets a **timeout**, doesn't follow redirects blindly, and only checks targets you're authorized to test. Next steps would be reading a list of URLs, handling errors, and running requests in parallel with a limit.

### AI engineering for security

Know these concepts at a working level:

- **LLM API usage**: system and user messages, temperature, token limits and cost.
- **Prompt design**: clear task, constraints, examples, and a **structured output format** you can parse and validate.
- **Tool/function calling**: the model chooses a tool and arguments, your code executes it, and the result goes back to the model. Your code, not the model, enforces what is allowed.
- **Retrieval (RAG)**: fetch relevant documents and put them in the prompt so the model answers from them.
- **Evaluation**: a fixed test set with known answers, and metrics (accuracy, false-positive rate). "It seemed to work" is not evidence.
- **Risks**: hallucination, **prompt injection** (untrusted text trying to give the model instructions), data leakage, and over-trusting model output. Mitigate with validation, least privilege for tools, and human review for high-impact actions.

## Say it like this

**"How do you use Burp in a typical test?"**

> "I proxy the browser through Burp, set the scope, and browse the application to build the site map and understand the flows. Most of my time is in Repeater, changing one thing at a time on a request, such as an object ID, a role claim or a parameter, and reading the difference in the response. I use Intruder or scripts when I need volume, and Collaborator for blind issues."

**"How would you use an LLM safely in a security workflow?"**

> "I treat its output as a lead, not a result. I give it a structured task and format, validate what comes back, and for anything that interacts with a target I enforce scope and permissions in code, not in the prompt. Anything it reads from outside is untrusted, so it could contain prompt injection. And I measure it on a known test set so I know its real accuracy."

## Likely follow-ups

- **"Why would you use Nmap's connect scan over SYN?"** When you don't have raw-socket privileges, or when a firewall or IDS handles half-open connections badly.
- **"How would you speed up your port checker?"** Use a thread pool or async I/O with a concurrency limit and sensible timeouts, and respect rate limits.
- **"What's the difference between `requests` and a raw `socket`?"** `requests` handles HTTP for you (redirects, cookies, TLS). A raw `socket` gives full control for custom protocols.
- **"How do you verify what an LLM tells you?"** Re-check it against the real system: ask for evidence, reproduce it, and compare with ground truth.
- **"What's a good first nuclei template to write?"** A specific exposure with two independent matchers, tested on a vulnerable and a safe target.

## Traps to avoid

- **Flag recitation.** Explain what a flag *does* and when it's the wrong choice.
- **Pasting code you can't explain line by line.**
- **Saying "the AI found it."** Say what was *validated*.

## Practice

1. Write the header checker from memory, then extend it to read URLs from a file.
2. Write one Nmap scan for a lab host and explain every flag you used.
3. Describe the loop of a tool-calling agent in four steps, and point out where your code enforces limits.
