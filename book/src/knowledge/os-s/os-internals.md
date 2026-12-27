# OS Internals for Security

## Process and thread

A **process** gets its own virtual address space. **Threads** inside it share the code, data and heap, but **each thread has its own stack and registers**.

## User mode and kernel mode

A CPU privilege level: user mode is ring 3, kernel mode is ring 0. User code cannot touch hardware or kernel memory, and if it crashes only that process dies. A crash in the kernel takes the whole system down.

## System calls

How user code asks the kernel to act. The number goes in a register, a special instruction switches to ring 0 at a fixed entry point, the kernel checks the parameters and permissions, does the work and returns.

## Virtual memory

The **MMU** translates virtual addresses to physical ones using **page tables** that the operating system manages. The main reason is **isolation**: a process cannot read or overwrite another's memory. It also lets pages be moved to disk.

## Page faults

The MMU cannot translate (no mapping, or the permission does not fit), so the CPU hands control to the kernel.

| Case | Outcome |
|---|---|
| Valid page, not backed by memory yet | Kernel allocates it (**minor** fault) |
| Valid page, currently on disk | Kernel loads it (**major** fault, slow) |
| Not allowed (unmapped, or writing to read only) | **Segfault** |

Most page faults are normal. For security: NX and stack guard pages work through faults, and some kernel exploits pause the kernel on a legitimate fault to win a race.

## ASLR and PIE

**ASLR** randomizes where the stack, heap and libraries are loaded, at load time, so an exploit cannot know addresses in advance.

**PIE** is a compile option that lets the program's **own code** be moved too. Without PIE the binary sits at a fixed address (commonly `0x400000` on 64-bit Linux) even with ASLR on, and its gadgets can be used for ROP with no leak.

Ways around ASLR: an **information leak** (one leaked address minus its known offset gives the base), **brute force** where entropy is low (32-bit, forking servers), or a **non-PIE** binary.

See also [Memory Protection](../offensive-security/vulnerability-research/memory-exploitation/memory-protection.md).

## Test yourself

Answer out loud first, then open.

<details><summary>1. What is the difference between a process and a thread?</summary>

A process is a container with its own memory and resources; threads run the code inside it and share that memory, each with its own stack.

</details>

<details><summary>2. What is virtual memory, and why does each process get its own address space?</summary>

Addresses are translated by the MMU. Separate spaces isolate processes from each other.

</details>

<details><summary>3. User mode versus kernel mode?</summary>

A CPU privilege level. User code is restricted; the kernel can do anything, and a crash there takes down the system.

</details>

<details><summary>4. What is a system call?</summary>

The controlled gateway from user mode into the kernel. EDR watches it, and direct syscalls try to skip the user mode hooks.

</details>

<details><summary>5. What is process injection?</summary>

Making another process run your code, to hide or to use its access.

</details>

<details><summary>6. What is DLL search order hijacking?</summary>

Placing a DLL where a program looks before it reaches the real one.

</details>

<details><summary>7. Hard link versus symlink?</summary>

A hard link is another name for the same file data. A symlink is a small file pointing to a path, and it can dangle.

</details>

<details><summary>8. What is a race condition, and TOCTOU?</summary>

The result depends on timing. TOCTOU: something changes between the check and the use.

</details>

<details><summary>9. What do setuid and setgid do?</summary>

The program runs with the file owner's (or group's) rights, so a bug in it can give those rights away.

</details>

<details><summary>10. fork versus exec?</summary>

fork copies the current process; exec replaces its program and keeps the PID.

</details>

<details><summary>11. What is a handle in Windows?</summary>

A reference to a kernel object. A powerful handle to another process lets you read, write or create threads in it.

</details>

<details><summary>12. What in the registry matters for persistence?</summary>

Run keys, services and other auto-start locations.

</details>

<details><summary>13. How can environment variables be abused?</summary>

For example LD_PRELOAD loads your library first, and a writable folder early in PATH hijacks commands.

</details>

<details><summary>14. What do ASLR and DEP defend against?</summary>

ASLR hides addresses; DEP/NX stops data from running as code. Both target memory corruption exploits.

</details>

<details><summary>15. File permissions on Windows versus Linux?</summary>

Linux: owner, group, others with read, write, execute (plus optional ACLs). Windows: access control lists on each object.

</details>
