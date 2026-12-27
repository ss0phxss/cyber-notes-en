# What Are SAST, DAST and SCA?

| | Looks at | Needs a running app? | Finds | Misses |
|---|---|---|---|---|
| **SAST** (static) | Your source code | No | Injection paths, unsafe functions, secrets | Runtime and configuration problems |
| **DAST** (dynamic) | The running app, from outside | Yes | What really responds: injections, headers, auth | Code it never reaches |
| **SCA** (composition) | Your dependencies | No | Known vulnerable or malicious packages, licenses | Bugs in your own code |

## One example each

- **SAST:** sees that `request.args["id"]` flows into a SQL string, and points at the line.
- **DAST:** sends `'` in the `id` parameter and gets a database error back.
- **SCA:** sees that your lockfile has a library version with a published CVE.

## Related names

**IAST** watches from inside the app while it is tested. **Secret scanning** looks for keys and passwords. **CSPM** checks cloud configuration.

## Where each runs

SAST and SCA on every pull request; DAST against a test environment; all of them report **candidates**, so someone has to confirm what is real.
