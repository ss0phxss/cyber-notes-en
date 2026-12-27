# FFUF (Fuzzers)

An automated tool that tests programs and sites by sending lots of different inputs, to discover unexpected behaviors like crashes, memory leaks, input-handling errors, or security weaknesses (SQLi, XSS, etc).

The main goal is to make the software behave in a way they didn't plan for, in order to identify problems.

#### How it works, simply

You give the fuzzer a target (a program, API, port, site) and rules for generating input.

The fuzzer sends masses of inputs, some random, some derived from existing inputs.

It watches the target's behavior (a crash, a 500 status code, unusual response times, memory changes) and reports the inputs that caused problems.

#### Types of fuzzing (in brief)

- Dumb / Mutational - randomly alters existing files/requests (easy to start with).
- Generational / Grammar-based - generates inputs according to syntax rules (for example JSON, XML).
- Coverage-guided (like AFL) - the fuzzer sees which parts of the code were executed and evolves inputs that expand code coverage (very effective for finding internal bugs).
- Protocol/API fuzzing - focused on protocols (HTTP, DNS, SMTP) or specific APIs.

#### Examples of common tools

- AFL (American Fuzzy Lop) - a popular coverage-guided fuzzer for native binaries.
- libFuzzer / LLVM Sanitizers - to combine with C/C++ code for deep testing.
- ffuf / wfuzz - fuzzing for the web (URLs, parameters).
- [Burp](../../../../core-skills/tools/burp-suite.md) Intruder - part of Burp Suite, good for web fuzzing and authentication testing.
- radamsa - a mutational fuzzer for applying changes to files/requests.

---

#### FFUF

![](../../../../assets/02d9058fed65.png)

FFUF (Fuzz Faster U Fool) is a tool for fuzzing websites. It replaces parts of the URL/parameters/headers using a word list (wordlist) and looks for responses that show hidden resources, files, directories, or special behaviors.

It's especially suited for directory discovery, parameter fuzzing and vhost fuzzing.
