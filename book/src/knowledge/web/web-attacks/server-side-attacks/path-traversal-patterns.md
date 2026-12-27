# Path Traversal Patterns: A Field Guide

A catalogue of the ways path traversal hides in real code, grouped by **where the bug lives**. Hard examples usually **combine two or three of these**, or tuck one behind a check that looks correct. For each pattern you get the code tell and the idea. If you're new to the topic, start with [Path Traversal from Zero](path-traversal-from-zero.md).

## A. Building the path

| # | Pattern | Tell in the code | Idea |
|---|---|---|---|
| 1 | **`os.path.join` with an absolute second part** | `open(os.path.join(BASE, name))` | `name = /etc/passwd`: the absolute part replaces the base |
| 2 | **`pathlib` has the same behavior** | `Path(BASE) / name` | An absolute `name` replaces `BASE` |
| 3 | **Only a later argument is user-controlled** | `os.path.join(BASE, "templates", name)` | The absolute part wins wherever it sits in the call |
| 4 | **Per-user folders** | `os.path.join(BASE, username, filename)` | `username = ../admin` reads another user's files. Traversal plus an access-control bug |
| 5 | **Base without a trailing slash** | `BASE + name` with `BASE = "/srv/app/data"` | A name such as `base/x` lands in `/srv/app/database/x`, a neighboring path |

## B. Weak filters

| # | Pattern | Tell in the code | Idea |
|---|---|---|---|
| 6 | **`replace("../", "")` once** | One call, no loop | `....//` collapses to `../` |
| 7 | **Alternate disguise** | Same filter | `..././` also collapses to `../` |
| 8 | **Blocks `..` only** | `if ".." in name` | Use an absolute path, which contains no `..` |
| 9 | **Blocks `../` but not backslash** | Only forward slashes handled | `..\` matters if the app runs on Windows |
| 10 | **Checks only the start** | `name.startswith("..")` | `a/../../etc/passwd` starts with `a` |
| 11 | **Checks only the first piece** | `name.split("/")[0] == ".."` | Same input as above |
| 12 | **`strip` / `lstrip("./")`** | Character stripping | These remove characters from the **ends**, never the middle. `a/../../x` survives |
| 13 | **`..` looked for as a substring or as a path part, but the attack is absolute** | `".." in Path(p).parts` | `/etc/passwd` has no `..` part |
| 14 | **Extension allow-list** | `name.endswith(".png")` | Any `.png`, `.log` or `.txt` the app allows can still be reached. A substring test (`"png" in name`) is weaker still |
| 15 | **Allow-list done as a string** | `if name in "report.txt,notes.txt"` | That is a **substring** test, not a list lookup |
| 16 | **Fail-open** | `try: validate(path)` / `except: pass`, then open anyway | Cause an error in validation |
| 17 | **Validates one variable, opens another** | See below | The check never applied to what's opened |

Pattern 17 is a very common planted bug:

```python
safe = os.path.realpath(path)
if not safe.startswith(BASE + os.sep):
    abort(403)
return open(path).read()      # opens the UNCHECKED variable, not `safe`
```

**Fix for the group:** don't filter text. Resolve the path and check containment (see [the safe pattern](path-traversal-from-zero.md)).

## C. Encoding and order of operations

| # | Pattern | Tell in the code | Idea |
|---|---|---|---|
| 18 | **Decode after the check** | A web framework or server decodes the value later | Double encoding such as `%252e%252e%252f` survives a check that sees `%2e...` and becomes `../` after the second decode |
| 19 | **Unicode normalization after the check** | `unicodedata.normalize` or a filesystem/framework that normalizes | Full-width dots and slash look harmless to the check and become `../` after normalization |
| 20 | **Validated on one input field, used from another** | The check reads the query string, the open uses a JSON body or a header | The unchecked field carries the payload (`X-File`, `Content-Disposition` `filename=`) |
| 21 | **A proxy and the app disagree** | Reverse proxy, WAF, or router in front | They decode or normalize the path differently (decoding, `;` parameters, `//`), so the proxy approves something the app reads differently |

**Rule:** the check must run on the **final form** of the value, after all decoding and normalization, on the same variable that gets opened.

## D. The check is textual, the filesystem is not

| # | Pattern | Tell in the code | Idea |
|---|---|---|---|
| 22 | **Prefix check with no separator** | `startswith(BASE)` | Needs a neighbor such as `data-backup`, or a file such as `data.db` |
| 23 | **`os.path.commonprefix`** | Used as a containment test | It compares **characters**, not folders, so it has the same neighbor bug. The folder-aware function is `os.path.commonpath` |
| 24 | **`normpath` / `abspath` instead of `realpath`** | These two never look at the disk | Symlinks pass untouched |
| 25 | **`is_relative_to` before `resolve()`** | `Path(p).is_relative_to(BASE)` on the raw value | `/srv/data/../secret` is textually "relative to `/srv/data`" |
| 26 | **A symlink already inside BASE** | A link created by the app, an upload or an archive, e.g. `current -> /var/data` | Walking "inside" the base leads out |
| 27 | **TOCTOU (time of check, time of use)** | Check, then a gap, then open | Swap in a symlink during the gap |
| 28 | **`exists()` / `isfile()` used as the security check** | They test whether a file is *there* | They don't test whether it's *allowed* |
| 29 | **Hard links** | Rare: the app can create links, and shares a filesystem with the target | A hard link inside the base to an outside file |

**Fix for the group:** `Path.resolve()` (or `realpath`) first, then `is_relative_to()` (or `commonpath`), and open the **resolved** path with the least privilege possible.

## E. Uploads and archives

| # | Pattern | Tell in the code | Idea |
|---|---|---|---|
| 30 | **Upload name not sanitized** | `file.save(os.path.join(BASE, file.filename))` | `filename = ../../app/evil.py` writes outside the base. Traversal plus write |
| 31 | **Hand-written zip extraction** | A loop with `open(join(dest, info.filename))` | Python's `zipfile.extractall` strips `..` and leading `/`, but a hand-written loop does not |
| 32 | **`tarfile.extractall`** | No `filter` argument | Before Python 3.14 the default extraction is unsafe: `..` names, absolute names, **symlink and hard link members**. Use a safe `filter` and check your version |
| 33 | **Two-step symlink attack** | An archive upload plus a normal read endpoint | Upload an archive containing a symlink that points outside. Then use the app's normal read endpoint through it. Each step looks fine alone. This is the hard one |
| 34 | **Validate member names, then `extractall` anyway** | A name check ahead of the extraction | The check ignores that **earlier members can create symlinks that later members write through** |

**Fix for the group:** generate your own file names (don't trust `filename`), extract with a safe filter or per-member containment checks that resolve the final path, reject link members, and store uploads outside any executable or served path.

## F. Other sinks, same goal

| # | Pattern | Tell in the code | Idea |
|---|---|---|---|
| 35 | **Directory listing and wildcards** | `os.listdir(user)`, `glob(user)` | `../*` lists outside the base |
| 36 | **Copy with both ends user-controlled** | `shutil.copy(src, dst)` | Copy an outside file into a folder you can read |
| 37 | **A path passed to a command** | `os.system("cat " + name)` | Command injection (`; id`) and **argument injection** (a name starting with `-`) |
| 38 | **A URL opener** | `urllib.request.urlopen(user_url)` | It accepts `file:///etc/passwd` |
| 39 | **Template include** | `render_template(user_input)`, `{% include name %}` | Include a file outside the template folder |
| 40 | **Dynamic import or load** | `__import__(name)`, `importlib`, `pickle.load(open(path))` | Reading becomes **running** |
| 41 | **`send_file` on a built path** | `send_file(os.path.join(...))` | Unsafe. `send_from_directory` is the safe Flask choice |

## G. Sandbox and operating-system tricks

| # | Pattern | Tell in the code | Idea |
|---|---|---|---|
| 42 | **`chroot` without `chdir("/")`** | `os.chroot(...)` with no following `chdir` | The working directory stays outside the jail, so a relative `../` escapes. A classic |
| 43 | **`/proc` routes** | A prefix check on a path that includes `/proc` | `/proc/self/root`, `/proc/self/cwd`, `/proc/self/environ` are alternate routes to files and secrets |
| 44 | **Windows specifics** | Anything on Windows | `C:\`, UNC paths (`\\server\share`), drive-relative `C:foo`, alternate streams (`file.txt::$DATA`), reserved names (`CON`), trailing dots and spaces, case-insensitivity |
| 45 | **A file descriptor kept across the boundary** | A handle opened before the restriction took effect | The handle still works afterwards |

## H. Looks vulnerable, but isn't

A good reviewer also says "this is fine". Common false alarms:

| Looks suspicious | Why it's usually fine |
|---|---|
| `..\` on Linux | A backslash is an ordinary character on Linux |
| A null byte (`%00`) in modern Python 3 | `open` raises `ValueError` (embedded null byte) |
| `replace` applied in a loop until nothing changes | The disguise payloads no longer collapse |
| `(BASE / x).resolve()` then `is_relative_to(BASE)` | Correct. Only a small TOCTOU remains |
| `werkzeug.utils.secure_filename` on a single file name | Strips path parts |
| `send_from_directory` | Does its own containment check |
| `os.path.basename(name)` | Safe against `../`, but check what it's joined to afterward |

## Speed checklist when reviewing code

1. **Mark every input and every sink** (`open`, `send_file`, `listdir`, extraction, `exec`).
2. For each connection between them, **name the function that builds the path** (`join`, `+`, `/`).
3. **List what the filter blocks**, then ask "what is *not* blocked?"
4. Is the check **before or after** decoding, normalizing and resolving?
5. Is the **checked variable the same one** that's opened?
6. Can anything **write or create links** that a later read could follow?
7. **Name the precondition** for each bug you report.
8. If nothing works, say **what is safe and why**, and name the residual risk.

## Practice

1. Take any five patterns from the tables and write a tiny vulnerable function for each, then a safe version.
2. Mix two patterns in one function (for example 6 and 22) and trace the payload by hand before testing it in a lab.
3. Quiz yourself: cover the "Pattern" column, read the code tell, and name the category.
4. Rate a piece of code you find in an open-source project using the checklist above, and write the result in a two-line finding: the bug, its precondition, and the fix.

## Learn more

- [File path traversal, PortSwigger Web Security Academy](https://portswigger.net/web-security/file-path-traversal): free labs, including filters that strip or decode in the wrong order.
- [File Upload Cheat Sheet (OWASP)](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html): safe handling of uploaded names and files.
- [`tarfile` documentation](https://docs.python.org/3/library/tarfile.html) and [`zipfile` documentation](https://docs.python.org/3/library/zipfile.html): the current extraction behavior and extraction filters for your Python version.
- [Path Traversal (OWASP)](https://owasp.org/www-community/attacks/Path_Traversal).
