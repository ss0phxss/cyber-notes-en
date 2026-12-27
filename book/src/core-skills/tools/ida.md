# IDA

![IDA logo](../../assets/ida-lady.png)

*The IDA logo*

IDA (by Hex-Rays) is a disassembler and decompiler, the long standing standard for reverse engineering. This walkthrough takes you from install to solving your first crackme.

## 1. Install IDA Free

Download **IDA Free** from [hex-rays.com](https://hex-rays.com/ida-free). Know its limits: non commercial use only, x86 and x86-64 only, the decompiler runs in the cloud (needs internet), and there is no IDAPython.

## 2. Build a practice program

Save as `crackme.c`:

```c
#include <stdio.h>
#include <string.h>

int check(const char *s) {
    const char *key = "tpqi";
    if (strlen(s) != 4) return 0;
    for (int i = 0; i < 4; i++)
        if (s[i] + 1 != key[i]) return 0;
    return 1;
}

int main(void) {
    char in[32] = {0};
    printf("Password: ");
    scanf("%31s", in);
    puts(check(in) ? "Correct!" : "Wrong");
    return 0;
}
```

Compile without symbols, as an x86-64 program:

```bash
gcc -O0 -s -o crackme crackme.c
```

On an Apple Silicon Mac use `clang -arch x86_64 -O0 -o crackme crackme.c`. Do not read the source again: pretend you only have the binary.

## 3. Look before you open IDA

First run the program and see what it asks for and how it answers a wrong password. Then collect cheap clues (Linux; run unknown programs only in a VM):

```bash
file crackme
```

```bash
strings crackme
```

```bash
ltrace ./crackme
```

```bash
strace ./crackme
```

```bash
objdump -d crackme
```

| Tool | Tells you |
|---|---|
| `file` | File type, architecture, and whether it is stripped (no function names) |
| `strings` | Readable text inside the file |
| `ltrace` | Library calls, with their arguments. A `strcmp` here can show the password |
| `strace` | System calls: files, network |
| `objdump -d` | The assembly, as plain text |

In our program `ltrace` shows `strlen` but not the key, because the comparison is done inside the program. That is when you open IDA: reading a long `objdump` in a terminal is hard, a graph is much easier.

## 4. Load it

Start IDA, choose **New**, pick `crackme`, accept the suggested loader and processor. Wait until the status bar says **idle**. Your work is saved in an `.i64` database; the original file is never changed.

## 5. Find your way

| Window | Shows |
|---|---|
| **IDA View** | The assembly, as a graph or as a list (`Space` switches) |
| **Pseudocode** | The decompiled C (`F5`) |
| **Functions** | Every function IDA found |
| **Hex View** | Raw bytes |
| **Output** | Messages |
| **Navigation band** | The coloured bar: where you are in the file |

### Reading the graph view

![IDA graph view with a switch statement](../../assets/ida-graph-view.png)

*IDA's graph view (an older version of IDA)*

| What you see | What it means |
|---|---|
| A box | A **basic block**: instructions that run one after another |
| Green arrow | The conditional jump was taken |
| Red arrow | It was not taken |
| Blue arrow | There is only one way to go |
| An arrow going back up | Usually a loop |
| Many boxes side by side | Often a `switch`. IDA marks it with `jumptable ... case N` |
| **Graph overview** window | A map of the whole function: click to move around |

**Tip:** find where the paths split, and ask what decided it. That is usually a `cmp` or `test` right above the jump.

## 6. Start from a string

Press `Shift+F12`. Find `Password:` or `Correct!` and double click it. Press `X` on the name to list who uses it, and jump there. You are now in the main logic.

## 7. Decompile and rename

Press `F5`. You will see names like `sub_1149` and `v4`. Fix them as you understand them:

1. Find the function whose result decides between `Correct!` and `Wrong`.
2. Put the cursor on it, press `N`, call it `check`.
3. Double click to enter it. Rename the argument to `input`.

## 8. Understand the check

You should see a length comparison with **4**, then a loop comparing each character of your input **plus 1** with a character of a stored string. Double click the string: it is `tpqi`. Subtract 1 from each letter and you have the password. Run the program and try it.

**Comparisons one character at a time:** some programs check `input[0]`, then `input[1]`, and so on, each in its own box. IDA often shows the letter next to the number (or press `R` on the number). Collect them in order and you have the password.

## 9. Watch it run (lab VM only)

Set a breakpoint on the comparison with `F2`, choose a debugger under **Debugger > Select debugger**, press `F9`, type any 4 letters, and watch the values change. IDA Free debugs local x86 and x64 programs only.

## Keys

| Key | Does |
|---|---|
| `G` | Jump to an address or name |
| `Esc` / `Ctrl+Enter` | Back / forward |
| `X` | Cross references |
| `N` | Rename |
| `Y` | Change a type |
| `:` / `;` | Comment / repeatable comment |
| `Tab` | Between assembly and pseudocode |

## Practice

Change the program: use XOR instead of adding 1, build it again and solve it from the binary only. Then try the beginner challenges on [crackmes.one](https://crackmes.one/) inside a VM.

Another one to try (in a VM, it is a stranger's program): the [Level 1 challenge](https://github.com/CyberVerseCommunity/CVCChallenges/tree/main/Reverse%20Engineering/Level1) by Jay Vadhaiya, who also wrote the article linked below.

## Learn more

- [Reverse engineering a binary with IDA Free](https://infosecwriteups.com/reverse-engineering-a-binary-with-ida-free-346cab16be9f)
- [IDA basic usage (Hex-Rays)](https://docs.hex-rays.com/getting-started/basic-usage)
- [IDA course: video playlist](https://www.youtube.com/playlist?list=PLt9cUwGw6CYG2kmL5n6dFgi4wKMhgLNd7)
- [OpenSecurityTraining2](https://ost2.fyi/): free courses.
