# Privilege Escalation

## The essentials

### Two kinds of escalation

- **Vertical**: from a low-privilege account to a higher one (user to administrator or `root`).
- **Horizontal**: from one user to another user at the same level, to reach their data.

### The method: enumerate, then decide

1. **Who and where am I?** Current user, groups, privileges, operating system version and patch level.
2. **What is running, and as whom?** Services, scheduled tasks, installed software.
3. **What can I write to or influence?** Files, folders, registry keys, configuration that privileged code uses.
4. **What secrets are lying around?** Stored credentials, configuration files, history files, tokens.
5. **Pick the least risky path**, prove it, stop. In an authorized test you demonstrate the access, not the damage.

### Windows: main categories

| Category | The idea | The fix |
|---|---|---|
| **Service misconfiguration** | A service runs as a high-privilege account and its binary, path or settings can be modified by a low-privilege user (including unquoted service paths with spaces) | Correct permissions, quote paths, run services with minimal accounts |
| **Weak file or registry permissions** | A privileged process loads something a normal user can change | Tighten ACLs |
| **Token and privilege abuse** | Some privileges (for example impersonation-related ones) let an account act as a more powerful one | Remove unneeded privileges, limit service account rights |
| **Stored credentials** | Passwords in files, scripts, or cached credentials | Secrets management, no plaintext credentials |
| **Always-elevated installs and similar settings** | A policy lets installers run with high rights | Disable such policies |
| **Unpatched local vulnerabilities** | A kernel or driver flaw gives SYSTEM | Patch, restrict driver loading |
| **AD-based paths** | Group memberships, delegation, certificate templates | See [Active Directory, Kerberos, DNS and SMB](../domain/ad-kerberos-network.md) |

### Linux: main categories

| Category | The idea | The fix |
|---|---|---|
| **`sudo` misconfiguration** | A user may run a program as root that can be turned into a shell | Narrow `sudo` rules, avoid wildcards, review against known-risky binaries |
| **SUID/SGID binaries** | A program runs with its owner's privileges, and some can be misused | Audit SUID files, remove what isn't needed |
| **Cron and scheduled jobs** | A root job runs a script or uses a path that a low-privilege user can write | Correct permissions, absolute paths |
| **Capabilities** | A binary has a powerful capability set | Drop unneeded capabilities |
| **Writable files in privileged paths** | A service config or script is writable | Fix ownership and permissions |
| **Kernel vulnerabilities** | An unpatched kernel flaw | Patch, and reduce attack surface |
| **Credentials in files and history** | Keys, passwords and tokens left in readable places | Secrets management, permissions |

These pages cover it: [Windows](../os-s/windows.md), [Linux](../os-s/linux.md), and [Privilege Escalation](privilege-escalation.md) (still in Hebrew). Automated enumeration helpers exist for both systems (WinPEAS and LinPEAS are the best known), and what matters is that you understand what they check.

### Defending against escalation

- **Least privilege** everywhere: users, services and scheduled jobs.
- **Patch management**, with priority on local privilege-escalation flaws.
- **Remove what isn't needed**: services, SUID binaries, stale accounts.
- **Monitor**: new services, changes to privileged groups, unexpected child processes of privileged services.
- **Application control and hardening** on endpoints.

## Check yourself

- **What's the difference between vertical and horizontal escalation?** Vertical goes up in privilege. Horizontal moves to another user at the same level.
- **What's the first thing you check on Windows? On Linux?** Windows: the current user's groups and privileges, then services, scheduled tasks and installed software. Linux: `sudo` rights, SUID binaries, cron jobs, and writable files in privileged paths.
- **Why do service accounts matter?** They often hold high privileges and have long-lived credentials, so one weak service can mean domain-level impact.
- **How would you detect escalation?** Monitor privileged group changes, new services and scheduled tasks, suspicious process trees, and security events for special privileges being used.
- **What's a 'living-off-the-land' path?** Using built-in tools already on the system, so there's nothing foreign to detect. Defenders monitor *how* those tools are used.

## Common mistakes

- **Running a list of exploits blindly.** Enumerate and think first.
- **Skipping the fix.** Always end with prevention and detection.
- **Doing more than needed in a test.** In an authorized engagement, the proof is the access, not damage.

## Practice

1. In a lab VM (a Windows machine and a Linux machine you own), run an enumeration and write down three findings and their fixes.
2. Write down the five-step method from memory.
3. For three categories in each table, practice the sentence: "The idea is..., the fix is..., I'd detect it by..."
