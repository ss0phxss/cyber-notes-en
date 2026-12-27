# Ghidra

Ghidra is a free, open-source reverse engineering framework from the NSA. It takes a compiled program and shows it as **assembly** and as **readable C-like code** (the decompiler), so you can understand what it does without the source.

![Ghidra](../../assets/ghidra-dragon.png)

*Ghidra artwork*

## 1. Setup

1. Install the **JDK** that your Ghidra release requires. The official Getting Started page currently lists **JDK 25 (64-bit)** for the latest release. The required version changes between releases, so check the page for the version you download. Python 3 is optional and is only needed for Ghidra's Python scripting (PyGhidra).
2. Download Ghidra from the official project page on GitHub (the *Releases* section), unzip it.
3. Start it with `./ghidraRun` (Linux and macOS) or `ghidraRun.bat` (Windows).

## 2. The workflow in five steps

1. **Create a project**: *File > New Project > Non-Shared Project*, pick a folder and a name.
2. **Import the binary**: *File > Import File*. Ghidra detects the format (ELF, PE, Mach-O) and architecture. Accept the defaults.
3. **Open it** in the CodeBrowser (double-click the file) and say **Yes** to *Analyze*. Keep the default analyzers on and let it finish (watch the progress bar bottom right).
4. **Find the interesting code** (see below).
5. **Make it readable**: rename, retype and comment as you learn what things do.

## 3. The windows you'll use

| Window | What it shows | Why you care |
|---|---|---|
| **Symbol Tree** | Functions, imports, exports, labels | Start from `main`, or from imported functions like `strcmp`, `connect`, `system` |
| **Listing** | The disassembly (assembly instructions) | Ground truth of what the CPU runs |
| **Decompile** | C-like code for the selected function | The fastest way to read logic |
| **Defined Strings** (*Window > Defined Strings*) | Every string in the binary | Messages, URLs, error text, hard-coded values |
| **Function Graph** (*Window > Function Graph*) | Basic blocks as a flowchart | See branches and loops at a glance |
| **Data Type Manager** | Types and structures | Define structs to make the decompiler output meaningful |

Shortcut keys differ slightly by version. Check *Edit > Tool Options > Key Bindings* for yours. The commonly used ones: **G** go to address or label, **L** rename (label, function, variable), **;** add a comment.

### The decompiler window, labelled

![Labelled Ghidra listing and decompiler](../../assets/ghidra-annotated.png)

*Image: byte.how, "What're you telling me, Ghidra?"*

## 4. Lab: read a small program

You'll compile a tiny program you wrote, then understand it only from the binary.

**Step 1.** Save this as `check.c`:

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char input[64];
    printf("Enter the access code: ");
    if (fgets(input, sizeof input, stdin) == NULL) return 1;
    input[strcspn(input, "\n")] = '\0';

    if (strcmp(input, "labubu-2026") == 0) {
        puts("Access granted");
    } else {
        puts("Access denied");
    }
    return 0;
}
```

**Step 2.** Compile it: `gcc -o check check.c` (on a Mac, use a Linux VM or container if you want an ELF binary).

**Step 3.** Import `check` into Ghidra and analyze it.

**Step 4.** In the **Symbol Tree**, open *Functions* and select `main`. Read the **Decompile** window. You should see a call to `strcmp` and two messages.

**Step 5.** Make it readable:
- Click the local variable holding the input and press **L** to rename it `input`.
- Right-click the function and rename it if it's unnamed.
- Add a comment with **;** on the comparison: "compares input to the hard-coded code".

**Step 6.** Open **Defined Strings** and find `Access granted`. Right-click the string > *References* > *Show References to* to jump to the code that uses it. This "start from a string" move is one of the most useful in all reverse engineering.

**Step 7.** Check yourself: what is the access code? Where did you find it? Is it a good design to hard-code it? (No: anyone with the binary can find it. What would be better? Hashing the code, or checking it server-side.)

## 5. Techniques worth practicing

- **Start from strings and imports.** Interesting strings (errors, URLs) and interesting API calls (`strcmp`, `recv`, `system`) lead you straight to the logic.
- **Follow cross-references.** Right-click an item > *References > Show References to* shows everything that uses it.
- **Rename as you go.** A decompiler listing full of `local_28` is unreadable. Meaningful names are the biggest gain.
- **Retype variables** (in the decompiler, right-click > *Retype Variable*) so that, for example, a pointer shows as `char *`.
- **Define structures** in the Data Type Manager when you recognize a repeated memory layout.
- **Use the Function Graph** to understand loops and conditions.
- **Compare with GDB.** Ghidra shows what the code *says*. GDB shows what it *does* with real input. See [GDB](gdb.md).

## 6. Scripting

Ghidra has a **Script Manager** (*Window > Script Manager*) with many built-in scripts, and you can write your own in Java or Python to automate repetitive analysis, such as listing every call to a risky function.

## 7. Common mistakes

- **Trusting the decompiler blindly.** It's a best guess. When something looks odd, check the disassembly.
- **Skipping analysis.** If you say "No" to *Analyze*, most of the useful structure is missing.
- **Reading everything.** Start at the entry point or a string, and follow the thread.
- **Not saving your renames.** Save the project often (*File > Save*).

## 8. Practice

1. Do the lab above, then change the access code and the messages, recompile, and re-analyze. Check that you can still find them.
2. Write a second program that reads a number and branches on it. Identify the `if`, the comparison and the two paths in the Function Graph.
3. Compile a program that calls `strcpy` into a small buffer (in a lab VM only). Find the call in Ghidra and explain why the function is considered unsafe. Compare with the memory-corruption notes in [Reverse Engineering and Memory Corruption](../../knowledge/offensive-security/vulnerability-research/reverse-engineering-memory.md).
4. Try a beginner "crackme" from a public CTF or lab site (they're built for exactly this) and write down your method.

## 9. Learn more (free and official)

- [Ghidra project site](https://ghidra-sre.org/): downloads and documentation.
- [Ghidra Getting Started guide](https://github.com/NationalSecurityAgency/ghidra/blob/master/GhidraDocs/GettingStarted.md): the exact install requirements for each release, and how to start.
- [Ghidra cheat sheet](https://ghidra-sre.org/CheatSheet.html): the main keyboard shortcuts and actions on one page.
- [Ghidra source and releases on GitHub](https://github.com/NationalSecurityAgency/ghidra): includes the built-in help and example scripts.
- [What're you telling me, Ghidra?](https://byte.how/posts/what-are-you-telling-me-ghidra/): a walkthrough of each window.
- [A short Ghidra video](https://www.instagram.com/reel/Df98bjlGRmv/).
