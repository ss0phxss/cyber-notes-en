# Playbooks

Step-by-step walkthroughs. Each one gets you from "installed" to "I can use this on a real task", with a lab you can run on your own machine.

| Tool | What it's for | Lesson |
|---|---|---|
| **Ghidra** | Reading and understanding compiled programs (static analysis, decompiling) | [Ghidra](tools/ghidra.md) |
| **IDA** | Disassembling and decompiling binaries | [IDA](tools/ida.md) |
| **GDB** | Running a program step by step and inspecting memory and registers (dynamic analysis) | [GDB](tools/gdb.md) |
| **Burp Suite** | Intercepting and modifying web traffic, the core web-testing tool | [Burp Suite](tools/burp-suite.md) |
| **Nmap** | Discovering hosts, open ports and services | [Nmap](tools/nmap.md) |
| **Nuclei** | Fast template-based checks for known issues and misconfigurations | [Nuclei](tools/nuclei.md) |
| **Python** | Automating the small jobs no tool does for you | [Python for Security](tools/python-for-security.md) |

## Where each tool fits

| Phase | Tools |
|---|---|
| Understand a **network target** | Nmap, then Nuclei |
| Understand a **web application** | Burp Suite (manual), Nuclei (known issues), Python (automation) |
| Understand a **binary** | Ghidra (read it), GDB (run it) |

The lighter overview of all of these is in [Tools, Python and AI](../knowledge/software/tools-python-ai.md). For the ideas behind the reverse-engineering tools, see [Reverse Engineering and Memory Corruption](../knowledge/offensive-security/vulnerability-research/reverse-engineering-memory.md).

## Ground rules for every lab

- **Only use targets you own or are explicitly allowed to test.** For practice that means: your own VM or Docker containers, intentionally vulnerable apps (OWASP Juice Shop, DVWA), the PortSwigger Web Security Academy, `scanme.nmap.org` (which the Nmap project provides for exactly this), and CTF or lab platforms.
- **Work in a throwaway environment.** A VM or a container you can delete.
- **Take notes as you go**: the exact command, what you expected, what happened. That habit is what makes a result reproducible.
- **Read before you run.** If you don't know what a flag does, look it up first (`man <tool>`, `<tool> --help`).
