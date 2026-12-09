# Path Traversal from Zero

Path traversal (also called directory traversal) is when an attacker makes a program open a file **outside** the folder it was supposed to stay in. This lesson builds the idea from nothing, shows the three mistakes programmers make when they try to stop it, and ends with worked exercises. A shorter overview is on the [Path Traversal](../knowledge/web/web-attacks/server-side-attacks/path-traversal.md) page, and the long list of variations is in the [Patterns Field Guide](path-traversal-patterns.md).

## 1. What is a path?

A path is the address of a file on a computer:

```text
/home/sophia/notes.txt
```

Read it from left to right: start at the top (`/`), go into `home`, then into `sophia`, and the file is `notes.txt`. Folders sit inside folders, like boxes inside boxes.

## 2. Two special parts of a path

| Piece | Meaning | Example |
|---|---|---|
| `..` | "Go up one folder" | From `/home/sophia/`, `..` leads to `/home/` |
| A leading `/` | "This is an **absolute** path: start from the very top, wherever I am now" | `/etc/passwd` always means the same file |

That's all you need. Almost every path traversal bug comes from these two pieces.

## 3. The allowed folder

Most programs that serve files are supposed to stay inside **one folder**, called the **base directory**. For example:

> "Only read files inside `/srv/sandbox/`. Nothing else."

Outside that folder are the things that matter: password files, keys, configuration, the rest of the system. The base directory is a **boundary the program has to enforce itself**, because the operating system will happily open any file the program's user can reach.

## 4. How the escape works

The user supplies a file name, and the program opens it.

```text
Normal use:
  user asks for:   hello.txt
  program opens:   /srv/sandbox/hello.txt          fine

Now the user sends something else:
  user asks for:   ../../etc/passwd
  program opens:   /srv/sandbox/../../etc/passwd
```

Walk it one step at a time:

```text
start in   /srv/sandbox/
..         goes up to  /srv/
..         goes up to  /
etc        goes into   /etc/
passwd     the file    /etc/passwd
```

The program trusted the name that came from the user, and the file opened is outside the allowed folder. That is path traversal.

## 5. How programmers try to stop it, and why it fails

The usual defense is a check on the name before opening the file. These three beginner checks are the ones you'll see again and again.

### Mistake 1: "I'll just delete `../` from the name"

```python
name = name.replace("../", "")
```

`replace` runs **once** over the text. So send a name where the bad piece is hidden **inside another copy of itself**:

```text
....//
```

The check removes the `../` in the middle. What remains is `..` followed by `/`, which is `../` again. The cleaning step **built** the dangerous value.

To climb two folders, repeat the pattern. One `....//` per folder you want to climb, then the target:

```text
....//....//etc/passwd
```

How the check sees it, and what remains:

```text
sent:             ....//....//etc/passwd
the check removes the hidden "../" in each group
after cleaning:   ../../etc/passwd
```

**A common near-miss.** `//.....//` does *not* work. Number the characters (`/ / . . . . . / /`): the only `../` in it is at positions 5 to 7, and deleting it leaves `//..../`, which is not `../`. The recipe is `..` + `../` + `/`, the bad piece placed in the middle of itself.

### Mistake 2: "I'll check how the path starts"

```python
if not path.startswith("/srv/sandbox"):
    refuse()
```

There are two holes:

1. **The traversal can come after the prefix.** `/srv/sandbox/../../etc/passwd` *starts with* `/srv/sandbox`, so it passes, and then the `..` parts walk back out.
2. **It compares letters, not folders.** `/srv/sandbox_evil/x` also begins with the letters `/srv/sandbox`, so a *neighboring* folder with a similar name passes too.

### Mistake 3: "Joining paths is safe"

```python
os.path.join("/srv/sandbox", user_input)
```

You'd expect this to glue the two parts together. But `os.path.join` looks at the second part first, and **if it starts with `/`, it treats it as a complete address and throws the first part away**:

```python
os.path.join("/srv/sandbox", "etc/passwd")    # "/srv/sandbox/etc/passwd"
os.path.join("/srv/sandbox", "/etc/passwd")   # "/etc/passwd"   <- the base is gone
```

Which function builds the path decides which tricks work:

| Code | Does a leading `/` escape the base? |
|---|---|
| `os.path.join(BASE, name)` | **Yes**: the absolute part replaces everything |
| `Path(BASE) / name` | **Yes**: `pathlib` behaves the same way |
| `BASE + "/" + name` | **No**: the text is just glued together, so `/etc/passwd` becomes `.../base//etc/passwd`, which stays inside the base (you need `../` to climb instead) |

## 6. The big lesson

All three mistakes have the same shape:

> **The check looks at the path as text, before it is interpreted. The operating system then walks a different path from the one the check approved.**

| Trick | What the check sees | Where the system actually goes |
|---|---|---|
| `....//` | harmless dots | `../` after cleaning |
| `/etc/passwd` inside `join` | an ordinary file name | the root of the filesystem; the base is discarded |
| `/srv/sandbox/../../x` | starts with the allowed prefix | out of the folder |
| `/srv/sandbox_evil/x` | starts with the allowed letters | a different folder |

So the safe approach is to **let the system interpret the path first**, then check where it landed:

```python
from pathlib import Path

BASE = Path("/srv/sandbox").resolve()

def open_safely(user_input: str):
    full = (BASE / user_input).resolve()      # "where does this REALLY go?"
    if not full.is_relative_to(BASE):         # "is that inside the allowed folder?"
        raise ValueError("bad path")
    return full.read_bytes()
```

- `.resolve()` follows every `..` and every shortcut (symlink) and returns the real final address.
- `is_relative_to()` compares **whole folder names**, not letters, so `sandbox_evil` doesn't match. (It exists in Python 3.9 and later.)
- With `/etc/passwd`, `resolve()` gives `/etc/passwd`, which is not inside `BASE`, so it's refused.

With older code you may see `os.path.realpath(...)` followed by `startswith(BASE + os.sep)`. The separator at the end is essential: without it you get the neighboring-folder hole from Mistake 2.

## 7. One more concept: symlinks

A **symlink** is a shortcut file: a path that points somewhere else. If an attacker can place a symlink *inside* the allowed folder that points *outside* it, then walking "inside" the folder leads out. That's why a safe check must **resolve shortcuts too**. A text-only check can't see them, and `resolve()` can.

## 8. A three-question way to review code

When you're shown code that opens a file from user input, ask:

1. **Where does the user's text come in?** (the name they send)
2. **Where does the program use it to open a file?**
3. **What happens in between?** Look for:
   - `replace(...)` that removes `../` (Mistake 1)
   - `startswith(...)` checks (Mistake 2)
   - `os.path.join(...)` or `Path / ...` with user input (Mistake 3)
   - a check done **before** the text is decoded, normalized or resolved

If the check and the open disagree about what the path means, you've found the bug.

**State the precondition.** When you report a bug, say what it needs:

| Bug | What it needs |
|---|---|
| Leading `/` with `join` | Nothing: works everywhere |
| `startswith` without a separator | A neighboring file or folder with a matching prefix |
| Symlink escape | A way to create a symlink inside the base folder |

## 9. Quick check

Answer each one yourself before opening the answer.

**Q1.** You are in `/srv/sandbox/`. Which file does `../secret.txt` point to?

<details>
<summary>Answer</summary>

`/srv/secret.txt`. Going up from `/srv/sandbox/` lands in `/srv/`.
</details>

**Q2.** What does `os.path.join("/srv/sandbox", "/etc/passwd")` return, and why?

<details>
<summary>Answer</summary>

`/etc/passwd`. The second part starts with `/`, which means "start from the top", so `join` discards the first part.
</details>

**Q3.** A check runs `name.replace("../", "")` once. What input defeats it for one folder up?

<details>
<summary>Answer</summary>

`....//`. The check deletes the `../` in the middle, and `..` + `/` remain, which is `../`.
</details>

**Q4.** In one sentence: what is the idea behind almost every path traversal bug?

<details>
<summary>Answer</summary>

The check looks at the path before the system interprets it, and the system then walks a different path from the one the check approved.
</details>

## 10. Worked exercises

For each one, work out the payload first. Count folders, write out what the program will build, and trace it step by step.

### Exercise 1: `join` and a `..` check

```python
import os
BASE = "/srv/app/uploads"

def download(filename):
    if ".." in filename:
        raise ValueError("bad path")
    return open(os.path.join(BASE, filename), "rb").read()
```

You can't use `..`. What single input reads `/etc/passwd`?

<details>
<summary>Answer</summary>

**`/etc/passwd`**

```text
check:   contains ".."?   No. It passes.
join:    os.path.join("/srv/app/uploads", "/etc/passwd")
         the second part starts with "/", so the first part is thrown away
         = "/etc/passwd"
open:    /etc/passwd      outside the base folder
```

A common wrong answer is `/srv/app/uploads//etc/passwd`. It also starts with `/`, so `join` keeps it as typed, but two slashes count as one, so that's `/srv/app/uploads/etc/passwd`, which is **inside** the uploads folder. You don't repeat the base: you just name the target.

**Why it matters:** the check blocked one trick (`..`) and never considered the other (a leading `/`). When you see a blocklist, ask what *other* way gets out.

**Fix:**

```python
from pathlib import Path
BASE = Path("/srv/app/uploads").resolve()

def download(filename):
    full = (BASE / filename).resolve()
    if not full.is_relative_to(BASE):
        raise ValueError("bad path")
    return full.read_bytes()
```
</details>

### Exercise 2: a one-pass filter and plain text joining

```python
BASE = "/srv/app/uploads"

def load(name):
    name = name.replace("../", "").replace("..\\", "")
    return open(BASE + "/" + name).read()
```

Here the code uses `BASE + "/" + name`, so the leading-`/` trick doesn't work, and you must climb. What do you send to reach `/etc/passwd`?

(`"..\\"` is the Windows form of `../`. Windows separates folders with a backslash, and in a Python string a real backslash is written twice. The author also strips that form, which hints the app might run on Windows. It does nothing to a payload without backslashes.)

<details>
<summary>Answer</summary>

**`....//....//....//etc/passwd`**

Step 1: count the folders in `/srv/app/uploads`. From `uploads` to `app`, from `app` to `srv`, from `srv` to `/`: **three hops**.

Step 2: one `....//` per hop, then the target.

Step 3: trace what the program builds.

```text
you send:             ....//....//....//etc/passwd
after the filter:     ../../../etc/passwd
the program builds:   /srv/app/uploads/../../../etc/passwd

walk it:  /srv/app/uploads
          .. -> /srv/app
          .. -> /srv
          .. -> /
          etc/passwd -> /etc/passwd      outside the base folder
```

**Don't type the base yourself.** The program already adds `/srv/app/uploads/`. If you send `/srv/app/uploads/....//....//....//etc/passwd`, the base appears twice and your three hops only climb back out of the extra folders you added, so you end up inside the uploads folder again. The habit: write out `program's part + your part` and trace that whole string.

**Check the idea:** with no filter at all, `open(BASE + "/" + name)` and `BASE` = `/var/www/files` (three folders), plain `../../../etc/passwd` is enough, because no disguise is needed.
</details>

### Exercise 3: a smarter check with a hole

```python
import os
BASE = "/srv/app/data"

def read(rel):
    full = os.path.realpath(os.path.join(BASE, rel))
    if not full.startswith(BASE):
        abort(403)
    return open(full).read()
```

`realpath` already resolves `..` and symlinks, so the tricks from before don't work. There is still a hole in the last lines. What kind of name passes the check but is outside the data folder?

<details>
<summary>Answer</summary>

A **neighbor whose name begins with the same letters**, such as `/srv/app/data-backup`, `/srv/app/data123`, or even a file such as `/srv/app/data.db`. `startswith` compares **letters**, not folders, so it can't tell `data/` from `data-backup/`.

Payload (if a file `db.sql` exists in `/srv/app/data-backup/`): `../data-backup/db.sql`

```text
join:        /srv/app/data/../data-backup/db.sql
realpath:    /srv/app/data-backup/db.sql
startswith:  begins with "/srv/app/data"?   YES (letters match)
open:        reads the backup file          outside the data folder
```

**It's a conditional bug.** It needs such a neighbor to exist. That's still worth reporting, because:

- It can be a **file**, not just a folder: `data.db`, `data.env`, `database.yml`.
- The app may **create** such folders itself (per-user folders like `data_alice`).
- Another feature (an upload, "create project", archive extraction) may let an attacker create one.
- It's a latent bug even if none exists today.

**Fix:** add a separator (`full.startswith(BASE + os.sep)`) or, better, `Path.is_relative_to(BASE)`, which compares whole folder names.

If nothing in a piece of code can be exploited, say so. "Mostly safe: `realpath` neutralizes traversal, absolute paths and symlinks; the residual risks are X and a small race between check and open" is a valid and strong conclusion.
</details>

Exercises on encoding order, archives and symlinks, and "is this safe?" are covered by the patterns in the [Field Guide](path-traversal-patterns.md).

## 11. From reading a file to real impact

Path traversal escapes the **file boundary**. What it gives you depends on whether you can read, write, or make the application run something.

### Level 1: reading files

Reading outside the folder is already serious, because of what's there:

| Target | What it can reveal |
|---|---|
| `/etc/passwd` | The user list (the usual proof that the bug exists) |
| The application's own source and configuration | Hard-coded passwords, secret keys, more bugs |
| `.env` files | Database passwords, API keys |
| `/proc/self/environ` | The running app's environment variables, often secrets |
| `/proc/self/cmdline`, `/proc/self/cwd/` | How the app was started and where it lives |
| A user's `~/.ssh/` folder | Private keys |
| A framework's signing key (for example a Flask `SECRET_KEY`) | The ability to forge session cookies |

In practice an "escape" is often a **chain of small wins**: read the source, find a secret, use the secret somewhere else.

### Level 2: writing files

If the application also lets a user **write or upload** to a path that can be traversed, files can land where something will run them: a module the app loads, a template, a startup script, an SSH `authorized_keys` file. **Traversal plus write is usually a critical, remote-code-execution finding.** Read-only traversal is usually rated high.

### Level 3: making the application *execute* content ("log poisoning")

Some text an attacker controls ends up inside files the server writes itself, such as an access log (the request headers are recorded). If a path traversal lets the application **load that file as code**, the planted text becomes code. This is called **log poisoning**, and it is not a separate bug: it's something you do *after* finding traversal.

The key condition that people miss:

| What the app does with the file | Result |
|---|---|
| **Displays** it (`open(f).read()`, returns text) | You see your own planted text. Nothing runs. It's information disclosure |
| **Executes or interprets** it (PHP `include`/`require`, `exec`, `import`, template rendering) | The planted content runs |

That's why log poisoning is famous in PHP local-file-inclusion write-ups (PHP's `include` runs any PHP inside the file) and rarely applies to a Python function that only reads and returns text. For Python it would need something like `exec(open(path).read())`, a dynamic import, or `render_template_string(file_text)`.

Even without execution, **reading logs** leaks things: session tokens in URLs, other users' IP addresses, keys in query strings. Other places that can hold planted text work the same way: `/proc/self/environ`, session files, mail spool files and uploaded files.

**Defenses:** fix the root bug so the attacker can't point at the file; never `include`, `exec`, `import` or template a path derived from user input; keep logs outside the reachable area with strict permissions; run the app as a user that can't read them.

### Level 4: a different kind of "sandbox"

If the sandbox is a restricted *Python interpreter* (for example `eval` with builtins removed) and not a file boundary, escaping means climbing out through Python's own objects. That's a separate technique from path traversal.

### Putting it together

```text
Path traversal  ->  read arbitrary files
      |
      +-> write/upload through traversal  ->  code execution
      +-> reach a file the app then executes (log, session, template)  ->  code execution
```

When you report a traversal, state the proof, the **realistic impact** (what can be read, and whether anything can be written or executed), and the fix.

## 12. Fixing it properly

- **Resolve first, then check containment**: `(BASE / name).resolve()` and `is_relative_to(BASE)`.
- **Prefer not to build paths from user input at all**: map an ID or an allow-listed name to a file the application knows.
- **Use the framework's safe helpers**: Flask's `send_from_directory` checks containment (`send_file` with a built path does not), and `werkzeug.utils.secure_filename` reduces a single uploaded name to a safe name.
- **Run with least privilege** so that even a successful traversal reaches little.
- **Keep secrets out of reach** of the application's user.
- **Test it**: add test cases for `../`, an absolute path, encoded forms, and a neighboring folder.

## 13. Practice

1. Rewrite each vulnerable example above with `resolve()` and `is_relative_to()`, and write a test that sends `../`, `/etc/passwd`, `....//`, and a neighbor-folder path.
2. Practice on purpose-built targets: the **path traversal labs** in PortSwigger's Web Security Academy (free).
3. Take a small web app of your own and list every place a user-supplied name reaches `open`, `send_file`, a directory listing, or archive extraction.

## 14. Learn more

- [Path Traversal (OWASP)](https://owasp.org/www-community/attacks/Path_Traversal).
- [File path traversal, PortSwigger Web Security Academy](https://portswigger.net/web-security/file-path-traversal): explanations and free labs.
- [`pathlib` documentation](https://docs.python.org/3/library/pathlib.html) and [`os.path` documentation](https://docs.python.org/3/library/os.path.html): the exact behavior of `join`, `resolve` and `is_relative_to`.
