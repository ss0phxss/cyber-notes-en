# Symlink Attacks on Privileged Writes

A **symbolic link** is a file that points to another file. If a program running with high privileges writes to a path that a weaker user controls, that user can swap the file for a link and make the program write somewhere else.

## The idea, step by step

1. A service runs as root and appends a line to a log for every failed login. The line contains the username that was typed, so **part of the content is attacker controlled**.
2. The log sits in a folder the attacker can write to.
3. Before the service writes, the attacker replaces the log with a link to a file that decides who is trusted.
4. The service thinks it is logging. It actually appends to the trusted file, including the text the attacker chose.

![A symlink in a Windows dir listing](../../assets/symlink-windows.png)

*Image: ComputerHope. On Windows, `<SYMLINKD>` marks a directory symlink.*

## On a shared web server

If the web server follows symlinks, one hosted user can link to another user's files (their config with database passwords) and read them through their own site. **Defense:** follow links only when the owner matches (`SymLinksIfOwnerMatch`), and isolate users.

![Attacker reaching other users through a shared server](../../assets/symlink-web-server.png)

*Symlink attack on shared hosting*

## The three conditions

All of them are needed: a **privileged writer**, a **path the attacker can change**, and **useful control** over the content (or damage from writing at all).

## Related: TOCTOU

If the program first checks the path and only then opens it, the file can be swapped in between. Checking and then opening is a race; the check must be part of the open.

## Defenses

- Keep logs and state in folders only the service can write to.
- Open with `O_NOFOLLOW` (it covers the last path component) or Linux `openat2` with `RESOLVE_NO_SYMLINKS`.
- Drop privileges before touching user controlled paths.
- Keep `fs.protected_symlinks=1` and `fs.protected_hardlinks=1`. The first protects sticky world-writable folders such as `/tmp`, not every folder.
- Escape or reject newlines in anything that is logged.

## How to spot it in a review

Look for privileged processes (cron jobs, services, installers) that write, `chmod` or `chown` inside folders that other users can write to.
