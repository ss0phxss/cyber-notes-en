# Source Code Analysis

> **On your resume:** "Application Security: ... Source Code Analysis"
>
> **Why it matters in interviews:** code review questions test how you think, because there's no tool to hide behind. Interviewers often hand you a short snippet and ask what's wrong. **How often it comes up: medium to high.**

## What the interviewer is really testing

Whether you can read unfamiliar code and **find security-relevant behavior quickly**, and whether you understand what static tools can and can't tell you.

## The knowledge you need

### A method for reviewing code you've never seen

1. **Find the entry points.** Routes, controllers, API handlers, message consumers, file parsers, anything that takes input from outside.
2. **Find the trust boundaries.** Where does data cross from untrusted (user, network, file) to trusted (database, shell, filesystem, another service)?
3. **Trace data from source to sink.** A **source** is where untrusted data enters. A **sink** is a dangerous operation. If data flows from one to the other **without validation or encoding**, you have a candidate bug.
4. **Check the controls on the path.** Authentication on the route? Authorization on the object? Validation? Parameterization? Encoding for the output context?
5. **Look at the environment.** Secrets in code, debug flags, dependency versions, configuration.

### Typical sinks to look for

| Sink | Risk |
|---|---|
| String-built SQL | SQL injection |
| `eval`, `exec`, `system`, shell calls | Code or command injection |
| File open with a user-controlled path | Path traversal |
| HTTP request to a user-controlled URL | SSRF |
| Deserialization of untrusted data (`pickle`, Java serialization) | Remote code execution |
| Template rendering of user input | Server-side template injection |
| HTML output without encoding | Cross-site scripting |
| A handler that loads an object by ID with no ownership check | IDOR / BOLA |

### A vulnerable example, and the fix

```python
# Vulnerable: user input is concatenated into the query
@app.route("/products")
def products():
    category = request.args.get("category")
    query = "SELECT name, price FROM products WHERE category = '" + category + "'"
    return jsonify(db.execute(query).fetchall())
```

```python
# Fixed: parameterized query, the input can never become SQL
@app.route("/products")
def products():
    category = request.args.get("category")
    query = "SELECT name, price FROM products WHERE category = ?"
    return jsonify(db.execute(query, (category,)).fetchall())
```

The key sentence: **parameterization keeps data and code separate**. Filtering or "escaping" quotes is the weaker fix.

### Taint analysis and static analysis tools

- **Taint analysis** automates source-to-sink tracking: mark inputs as "tainted", follow them through assignments and calls, and flag when they reach a sink without passing a **sanitizer**.
- Tools: **Semgrep / Opengrep** (pattern-based rules, fast, easy to write your own), **CodeQL** (queries over a code database, strong for data flow), plus language-specific linters. Know the idea: rules describe the pattern, the engine matches it across the code.
- **Interfile (cross-file) analysis** follows data across function and file boundaries. It finds more, but costs more time.

### Why static analysis gets it wrong

- **False positives**: the tool can't see that a value was validated in another way, or that the code is unreachable.
- **False negatives**: dynamic behavior (reflection, dependency injection, framework magic) hides flows.
- So the analyst's job is to **triage**: is the source really attacker-controlled, is the path reachable, is there a control the tool missed?

## Say it like this

**"How would you review a codebase for security issues?"**

> "I start from where input enters: routes and handlers. I trace that data toward dangerous sinks like database queries, shell calls, file paths and outbound requests, and check what validation or encoding sits in between. Then I check authentication and authorization on each handler, especially whether objects are looked up by ID without an ownership check. I use static analysis to cover breadth, but I triage the results manually, because the tool can't know what's reachable or already validated."

**"Parameterized queries vs input filtering?"**

> "Parameterization is the right control: it separates code from data, so the input can't change the query's structure. Filtering depends on predicting every bad input, and that's easy to get wrong."

## Likely follow-ups

- **"Write a Semgrep-style rule idea for SQL injection."** Match a database `execute` call where the first argument is built by string concatenation or an f-string with a variable that comes from the request.
- **"What's a false positive you'd dismiss?"** A flagged `exec` whose input is a hard-coded constant, or a query value that's been parsed into an integer first.
- **"What about third-party code?"** Check dependency versions against known vulnerabilities, and consider supply-chain risks like unpinned or typosquatted packages.
- **"Where do secrets hide?"** Source files, config, commit history, CI variables, container images. Rotate anything exposed, because removing it from the latest commit doesn't remove it from history.
- **"What do you do when the code is huge?"** Prioritize: authentication, authorization, input parsing, cryptography and anything touching money or personal data.

## Traps to avoid

- **Trusting a tool's severity.** Always check reachability and control.
- **Reading code top to bottom.** Start from entry points and sinks.
- **Saying "I'd fix it with regex."** Prefer structural fixes: parameterization, allow-lists, encoding for the right context.

## Practice

1. Read your own [Source Code Analysis pages](../knowledge/web/source-code-analysis/index.md) and the [code-analysis shortcut](../roadmaps/shortcuts/how-to-code-analysis.md), then explain the method aloud.
2. Take a small open-source web app, list its entry points, and find three source-to-sink paths. Say which have a control in the way.
3. Write one Semgrep rule for a pattern you found, and test it on a vulnerable and a safe version.
