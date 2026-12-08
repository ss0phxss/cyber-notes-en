# Reverse Engineering and Memory Corruption

> **On your resume:** "Reverse Engineering: Memory Corruptions, Injection Vulnerabilities, GDB, Ghidra, Binary Analysis, Vulnerability Analysis" and your Digital Whisper article on stack canaries
>
> **Why it matters in interviews:** this is a skill that's easy to claim and hard to fake, so interviewers verify it by asking you to explain concepts and workflows in detail. **How often it comes up: high.**

## What the interviewer is really testing

Whether you understand **what happens in memory and on the CPU**, not only the vocabulary. Interviewers love asking "why does this protection exist, and what does it *not* stop?"

## The knowledge you need

### How a program lives in memory

- **Text/code**: the instructions. **Data/BSS**: globals. **Heap**: dynamic memory (`malloc`), grows upward. **Stack**: function calls, local variables, and saved return addresses, grows downward.
- On x86-64, registers include `rax`, `rbx`, `rsp` (stack pointer), `rbp` (frame pointer) and `rip` (instruction pointer). A **function call** pushes a return address on the stack. A **function return** jumps to it.
- Your own [Assembly](../knowledge/software/assembly.md), [Binary](../knowledge/software/binary.md) and [Memory Exploitation](../knowledge/offensive-security/vulnerability-research/memory-exploitation/index.md) pages cover this ground.

### The memory corruption families

| Bug | What happens |
|---|---|
| **Stack buffer overflow** | Writing past a local buffer corrupts neighboring data, possibly the saved return address |
| **Heap overflow** | Writing past a heap chunk corrupts adjacent chunks and allocator metadata |
| **Use-after-free** | Memory is freed, then used again through a stale pointer |
| **Double free** | The same memory is freed twice, corrupting allocator state |
| **Format string** | User input is used as the format argument of `printf`, allowing reads and writes of memory |
| **Integer overflow** | An arithmetic wrap produces a too-small size, leading to an undersized buffer |
| **Off-by-one** | A single byte written past the end, sometimes enough to matter |

**Injection vulnerabilities** (SQL, command, template) are the *same idea* at a higher level: data crossing into a place where it's interpreted as instructions.

### The protections, and what each does *not* stop

| Protection | What it does | Limits |
|---|---|---|
| **NX / DEP** | Memory is writable *or* executable, not both, so injected data can't run as code | Doesn't stop reusing code that's already there (return-oriented programming) |
| **ASLR** | Randomizes where the stack, heap and libraries load | Defeated by an information leak; weak with low entropy or fixed regions |
| **PIE** | Randomizes the main program's own base address | Same: needs a leak to bypass |
| **Stack canary** | A secret value placed before the return address and checked on return | Doesn't help if the attacker can read it, or corrupts something *other* than the return address |
| **RELRO** | Makes the global offset table read-only after loading (full RELRO) | Doesn't address other writable targets |
| **Control-flow integrity / shadow stack** | Restrict where indirect calls and returns may go | Coverage and deployment vary |

### Stack canaries (your Digital Whisper article)

A **canary** is a value placed on the stack between local variables and the saved return address. A function checks it before returning. If a buffer overflow overwrote the return address, it almost certainly also overwrote the canary, so the check fails and the program aborts.

Why this matters in an interview: you can explain **how** it works, **what it costs** (a little performance), and **what it doesn't cover**. Typical weak points, at the level interviewers expect: an **information leak** that reveals the canary, **forking servers** whose canary stays the same across child processes, and bugs that overwrite **other targets** (such as function pointers) without touching the canary. The robust answer is **defense in depth**: canaries plus ASLR plus NX plus fixing the bug.

### Static vs dynamic analysis

- **Static analysis** examines the binary without running it: strings, imports, disassembly, decompilation. **Ghidra** is a free tool that decompiles to readable C-like code, lets you rename functions and variables, shows cross-references, and graphs control flow.
- **Dynamic analysis** runs it under a debugger or in a sandbox. **GDB** lets you set breakpoints, step through instructions, inspect registers and memory, and watch how input flows. Extensions such as GEF or pwndbg make it friendlier.
- Typical triage: identify the file type and protections, read strings and imports, find the interesting function in Ghidra, then confirm behavior by running it in GDB.

## Say it like this

**"Explain a stack buffer overflow and the protections against it."**

> "A function stores local variables and its return address on the stack. If input is copied into a buffer without a bounds check, it can overflow into neighboring data, and potentially the return address, changing where execution goes. Protections layer on top: NX stops injected data from executing, ASLR randomizes addresses, stack canaries detect the overwrite before the function returns, and PIE and RELRO harden the program itself. None is perfect alone. An information leak weakens ASLR and canaries, and NX can be bypassed by reusing existing code. So the real fix is bounds checking and safer languages or APIs, with the protections as defense in depth."

**"How do you reverse an unknown binary?"**

> "I triage first: file type, architecture, protections, strings and imports. Then I open it in Ghidra to find the entry point and the functions that handle input, rename things as I understand them, and form a hypothesis. I confirm it dynamically in GDB with breakpoints, watching registers and memory as real input flows through."

## Likely follow-ups

- **"What's the difference between the stack and the heap?"** The stack is automatic, fast and tied to function calls. The heap is manually allocated and freed, and its lifetime is controlled by the program.
- **"What is ROP?"** Return-oriented programming chains small existing code fragments ending in `ret` ("gadgets") to perform actions without injecting code, which is how NX is worked around.
- **"What does a use-after-free let an attacker do?"** If the freed memory is reallocated to attacker-influenced data, the stale pointer then operates on attacker-controlled content.
- **"Why is a format string bug dangerous?"** Format specifiers let the attacker read stack memory and, with `%n`, write to memory.
- **"How would you fix memory corruption class-wide?"** Memory-safe languages, safe APIs with bounds checks, compiler hardening flags, fuzzing, and sanitizers like AddressSanitizer in testing.
- **"What tools would you use for fuzzing?"** AFL++ or libFuzzer with sanitizers, then triage crashes for exploitability.

## Traps to avoid

- **Reciting protections without limits.** Always say what each one does *not* stop.
- **Confusing ASLR and PIE.** ASLR randomizes memory regions system-wide. PIE makes the *executable itself* relocatable so it can be randomized too.
- **Bluffing GDB or Ghidra.** If you've mostly used one, say so and describe the workflow you know.

## Practice

1. Compile a tiny C program with a buffer overflow with all protections off, then on, and use `checksec` to compare. Say what changed.
2. Open any small binary in Ghidra, rename five functions, and explain the program's purpose in two sentences.
3. Without notes, explain your canaries article ("Two Birds, One Stone") in a minute: the problem, the mechanism, the limits.
