# GDB

GDB is the standard debugger on Linux. It lets you **run a program under control**: stop it where you want, look at registers and memory, step one instruction at a time, and see exactly what happened when it crashed. It's the dynamic-analysis partner of [Ghidra](ghidra.md).

## 1. Setup

- **Linux:** `sudo apt install gdb gcc` (Debian/Ubuntu).
- **macOS:** GDB is awkward on modern macOS. Use a Linux VM, or a container (below). Apple's own debugger is `lldb`, with similar ideas and different commands.
- **Container for a Mac or any machine:**

```bash
docker run --rm -it --cap-add=SYS_PTRACE --security-opt seccomp=unconfined ubuntu:24.04 bash
apt update && apt install -y gdb gcc
```

The extra flags let the debugger trace processes and turn off address randomization inside the container.

**Optional but very helpful:** a GDB extension such as **GEF**, **pwndbg** or **PEDA** adds a readable display of registers, stack and code every time execution stops. Install one by following its project page.

## 2. Compile with debug information

```bash
gcc -g -O0 -o demo demo.c
```

`-g` includes names and line numbers, `-O0` turns off optimization so the code matches the source. For analysis of binaries without source, you'll work with the assembly instead.

## 3. The commands that matter

| Command | Short | What it does |
|---|---|---|
| `gdb ./demo` | | Start GDB on a program |
| `run` / `run arg1` | `r` | Start the program (with arguments) |
| `break main` / `break file.c:12` / `break *0x401136` | `b` | Set a breakpoint on a function, a line or an address |
| `info breakpoints` | `i b` | List breakpoints |
| `continue` | `c` | Resume until the next breakpoint |
| `next` | `n` | Run one source line, stepping *over* calls |
| `step` | `s` | Run one source line, stepping *into* calls |
| `nexti` / `stepi` | `ni` / `si` | The same, one **instruction** at a time |
| `finish` | | Run until the current function returns |
| `backtrace` | `bt` | Show the call stack |
| `print var` / `print/x var` | `p` | Show a variable (decimal or hex) |
| `set var x = 5` | | Change a variable while running |
| `info registers` | `i r` | Show all registers |
| `x/8gx $rsp` | | Examine memory: 8 giant (8-byte) words in hex at the stack pointer |
| `x/s 0x...` | | Show the string at an address |
| `x/10i $rip` | | Show the next 10 instructions |
| `disassemble` | `disas` | Show the current function's assembly |
| `set disassembly-flavor intel` | | Use Intel syntax (easier for many people) |
| `watch var` | | Stop whenever a variable changes |
| `display expr` | | Show an expression every time execution stops |
| `info proc mappings` | | Show the process's memory layout |
| `layout asm` / `layout regs` | | Split-screen text interface (press `Ctrl+x` then `a` to leave) |
| `quit` | `q` | Leave GDB |

Memory formats for `x/`: a count, a format (`x` hex, `d` decimal, `s` string, `i` instruction), and a size (`b` byte, `h` half-word, `w` word, `g` giant). So `x/16xb` is 16 bytes in hex.

## 4. Lab 1: step through a program

Save as `demo.c`:

```c
#include <stdio.h>

int add(int a, int b) {
    int total = a + b;
    return total;
}

int main(void) {
    int x = 7;
    int y = 5;
    int result = add(x, y);
    printf("Result: %d\n", result);
    return 0;
}
```

1. `gcc -g -O0 -o demo demo.c`
2. `gdb ./demo`
3. `break main`, then `run`.
4. `next` a few times and use `print x`, `print y`.
5. At the `add` call, use `step` to go **into** it. Run `bt` to see the call stack, and `info registers` to look at the registers.
6. `finish` to run until `add` returns, and note the value it returns.
7. Try `disassemble` and read the assembly for `add`, and match each instruction to a source line.

You should be able to say, in your own words, what happened to the stack when `add` was called.

## 5. Lab 2: analyze a crash (in your own lab VM)

This shows how to read a crash, which is the first step in any memory-corruption investigation.

Save as `crash.c`:

```c
#include <string.h>

void copy(const char *s) {
    char buf[16];
    strcpy(buf, s);   /* no bounds check: unsafe on purpose, for the lab */
}

int main(int argc, char **argv) {
    if (argc > 1) copy(argv[1]);
    return 0;
}
```

1. Compile: `gcc -g -O0 -fno-stack-protector -o crash crash.c` (the flag disables the stack canary so the effect is easy to see).
2. Run with a short input: `./crash hello` does nothing visible.
3. Run with a long one: `./crash $(python3 -c 'print("A"*200)')`. It crashes with a *segmentation fault*.
4. Open it in GDB: `gdb ./crash`, then `run $(python3 -c 'print("A"*200)')`.
5. GDB stops at the crash. Look at: `bt`, `info registers`, `x/8gx $rsp`. You'll see `0x4141...` (the letter `A` is `0x41`) where something useful used to be.
6. Explain what the `A`s overwrote, and why the program crashed when the function returned.
7. Now recompile **without** `-fno-stack-protector`, run again, and compare. What message do you get, and which protection caused it?

That's the whole idea behind the canaries article: a check that detects the overwrite *before* the corrupted return address is used. See [Reverse Engineering and Memory Corruption](../../knowledge/offensive-security/vulnerability-research/reverse-engineering-memory.md).

## 6. Useful tricks

- **Core dumps:** `ulimit -c unlimited`, run the crashing program, then `gdb ./prog core` to inspect it afterwards.
- **Follow child processes:** `set follow-fork-mode child`.
- **A repeatable session:** put commands in a file and run `gdb -x commands.gdb ./prog`.
- **ASLR:** GDB turns it off by default so addresses stay stable between runs. Remember that a real run differs.
- **Checking protections:** the `checksec` tool (or the `checksec` command in GEF or pwndbg) lists NX, PIE, canary and RELRO for a binary.

## 7. Common mistakes

- **Forgetting `-g`** and then wondering why there are no variable names.
- **Confusing `next` and `step`.** `next` skips over calls, `step` goes in.
- **Reading addresses without knowing endianness.** On x86 the bytes are stored in reverse order (little-endian), so a value printed as bytes looks backwards.
- **Debugging an optimized build** and being confused when lines jump around.

## 8. Practice

1. Repeat Lab 1 with a loop in your program, and use `watch` to stop when the loop variable reaches a value.
2. Repeat Lab 2 and write the answer to "what controls the crash": which register, which value, which instruction.
3. Take the `check` binary from the [Ghidra](ghidra.md) lesson. Break on `strcmp` and inspect its arguments with `x/s`. Compare what you see with what Ghidra told you.

## 9. Learn more (free and official)

- [GDB documentation (sourceware.org)](https://sourceware.org/gdb/documentation/): the official home of the manual.
- [Debugging with GDB, the online manual](https://sourceware.org/gdb/current/onlinedocs/gdb.html/): start with the *Sample Session* chapter.
- [Beej's Quick Guide to GDB](https://beej.us/guide/bggdb/): a short, friendly walkthrough that compiles a small program and steps through it.
- [Opensource.com: the GNU Project Debugger](https://opensource.com/article/21/1/gnu-project-debugger): a hands-on basics tutorial that also covers the text interface and watchpoints.
- Inside GDB, `help` and `help <command>` explain every command.
