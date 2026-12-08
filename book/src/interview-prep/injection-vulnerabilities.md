# Injection Vulnerabilities

> **On your resume:** "Reverse Engineering: Memory Corruptions, Injection Vulnerabilities, GDB, Ghidra, Binary Analysis, Vulnerability Analysis".
>
> **Why it matters in interviews:** injection is the **classic vulnerability family**. It's the easiest area for an interviewer to probe deeply, because every variant has the same root cause, and good candidates can explain it in one sentence and then apply it to anything. **How often it comes up: very high.**

## What the interviewer is really testing

Whether you understand the **root cause**, not just the payloads. "What's the common thread between SQL injection, command injection and XSS?" is a favorite question.

## The knowledge you need

### The one idea

**Injection happens when untrusted data is sent to an interpreter as part of a command or query, and the interpreter can't tell the data from the instructions.**

The interpreter can be a database, an operating system shell, a browser, an XML parser, a template engine, an LDAP server. The fix is always some version of: **keep data and code separate**.

### The family

| Type | The interpreter | The fix |
|---|---|---|
| **SQL injection** | Database | Parameterized queries (prepared statements) |
| **NoSQL injection** | A NoSQL query engine, often fed JSON | Validate types, avoid building queries from raw input, use the driver's safe operators |
| **OS command injection** | The system shell | Avoid the shell, call programs with argument arrays, allow-list inputs |
| **LDAP injection** | Directory query filters | Escape filter characters, use parameterized LDAP APIs |
| **XPath / XML injection** | XML processors | Parameterize, validate, harden the parser |
| **XXE (XML external entities)** | XML parser resolving external entities | Disable external entities and DTDs |
| **Server-side template injection (SSTI)** | Template engine | Never build templates from user input, use sandboxed engines |
| **Cross-site scripting (XSS)** | The user's browser (HTML/JS) | Contextual output encoding, strict CSP |
| **Header / CRLF injection** | HTTP parsing | Reject or encode newlines in header values |
| **Code injection** | `eval`-style features | Don't evaluate user input |

Your own pages cover these: [SQL Injection](../knowledge/web/web-attacks/server-side-attacks/sql-injection/index.md), [Command Injection](../knowledge/web/web-attacks/server-side-attacks/command-injection.md), [XXE](../knowledge/web/web-attacks/server-side-attacks/xml-external-entity-xxe.md), [XSS](../knowledge/web/web-attacks/client-side-attacks/xss/index.md), and your Medium article on [LDAP injection](../my-writings/medium/ldap-injection.md).

### Variants worth knowing

- **In-band, blind (boolean or time-based), out-of-band, and second-order** SQL injection. In-band shows results in the response. Blind infers from behavior or delay. Out-of-band makes the server call out. Second-order stores the input safely and exploits it later, when it's used in another query.
- **Reflected, stored and DOM XSS.**

### Why input filtering alone fails

Blocklists miss variants (encoding, case, alternative syntax). **Context matters**: a string that's safe in HTML may be dangerous in JavaScript or in an attribute. The robust fix uses the **right mechanism for the context** (parameterization, encoding, safe APIs), with validation as a second layer.

### How injection and memory corruption connect (your resume pairs them)

Both are "data crossing a boundary and being treated as something else." In memory corruption, input overwrites **memory that controls execution**. In injection, input becomes **part of the instructions** the interpreter runs. See [Reverse Engineering and Memory Corruption](reverse-engineering-memory.md).

## Say it like this

**"What do all injection vulnerabilities have in common?"**

> "The root cause is the same: untrusted input reaches an interpreter mixed in with instructions, and the interpreter can't distinguish them. SQL injection, command injection, LDAP injection, template injection and XSS only differ in which interpreter is confused. That's also why the fix is the same idea everywhere: keep data and code separate, with parameterized queries, safe APIs and context-aware output encoding, rather than trying to filter bad characters."

**"How do you confirm a SQL injection and not just a strange error?"**

> "I look for a behavior I can control and repeat: a response difference when I change a condition, an error pattern, or a measurable delay. I confirm with a minimal, safe payload and a few different inputs, and I stop at proving the injection. I don't extract real data."

## Likely follow-ups

- **"What's blind injection?"** The application doesn't show query output, so you infer from true/false response differences or timing.
- **"Why aren't prepared statements enough for everything?"** They protect *values*, but not parts of a query that can't be parameterized (table names, `ORDER BY`), which need an allow-list.
- **"What's second-order injection?"** The payload is stored safely first and triggers later in a different query that builds SQL by concatenation.
- **"How do you stop XSS?"** Encode output for the context (HTML body, attribute, JavaScript, URL), use a strict CSP, mark cookies `HttpOnly`, and sanitize rich text with a vetted library.
- **"How would you find injection in source code?"** Search for string-built queries, shell calls, template rendering and unescaped output, then trace whether input reaches them.
- **"Why is the ORM not a guarantee?"** ORMs parameterize by default, but raw-query features and string concatenation reintroduce the bug.

## Traps to avoid

- **Listing payloads.** Interviewers want the *mechanism*.
- **"Just sanitize input."** Say parameterization and context-specific encoding.
- **Forgetting out-of-band and blind cases** when a question says "the page shows nothing."

## Practice

1. Explain three injection types out loud with the same sentence structure: interpreter, why it's confused, fix.
2. Build a tiny vulnerable query in a lab, exploit it safely, then fix it with a parameterized query.
3. Re-read your [SQL Injection](../knowledge/web/web-attacks/server-side-attacks/sql-injection/index.md) page and add one real example you tested.
