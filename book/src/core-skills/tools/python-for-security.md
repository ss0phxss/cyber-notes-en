# Python for Security

Python is the glue of security work: you use it to automate the small jobs no tool does for you, parse the output of other tools, and test an idea quickly. This lesson gives you five small, useful scripts and the habits that make them reliable.

## 1. Setup

```bash
python3 --version
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install requests
```

A **virtual environment** keeps each project's libraries separate, so one project can't break another.

## 2. The standard library you'll use most

| Module | Use |
|---|---|
| `requests` (third-party) | Make HTTP requests, with sessions, cookies and timeouts |
| `socket` | Low-level network connections |
| `argparse` | Command-line options for your script |
| `json` | Read and write JSON |
| `re` | Regular expressions |
| `pathlib` | Work with files and folders |
| `concurrent.futures` | Run work in parallel, with a limit |
| `xml.etree.ElementTree` | Parse XML (for example Nmap output) |
| `base64` | Encode and decode |
| `logging` | Proper log messages instead of `print` |

## 3. Script 1: a threaded port check (your own hosts only)

```python
import socket
import sys
from concurrent.futures import ThreadPoolExecutor


def is_open(host: str, port: int, timeout: float = 1.0) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.settimeout(timeout)
        return sock.connect_ex((host, port)) == 0


def main(host: str, ports: list[int]) -> None:
    with ThreadPoolExecutor(max_workers=50) as pool:
        for port, open_ in pool.map(lambda p: (p, is_open(host, p)), ports):
            if open_:
                print(f"{host}:{port} open")


if __name__ == "__main__":
    main(sys.argv[1], list(range(1, 1025)))
```

What to notice: a **timeout** on every connection, a **limit on workers**, and a plain connect check (the same idea as Nmap's connect scan, see [Nmap](nmap.md)). Run it only against `127.0.0.1` or hosts you own.

## 4. Script 2: compare what two accounts can read

This automates the manual test from the [Burp Suite](burp-suite.md) lab: does user B get a `200` for objects that belong to user A?

```python
import os
import requests

BASE = "http://localhost:3000"
TOKEN_A = os.environ["TOKEN_A"]   # the owner's token
TOKEN_B = os.environ["TOKEN_B"]   # a different user's token


def status(token: str, object_id: int) -> int:
    response = requests.get(
        f"{BASE}/rest/basket/{object_id}",
        headers={"Authorization": f"Bearer {token}"},
        timeout=10,
    )
    return response.status_code


for object_id in range(1, 11):
    a = status(TOKEN_A, object_id)
    b = status(TOKEN_B, object_id)
    flag = "  <-- check: B can read it" if b == 200 and a != 200 else ""
    print(f"id={object_id} A={a} B={b}{flag}")
```

What to notice: **tokens come from environment variables**, never from the code. Read the results by hand afterwards. A script finds candidates, you confirm them.

## 5. Script 3: list open ports from Nmap XML

```python
import sys
import xml.etree.ElementTree as ET

root = ET.parse(sys.argv[1]).getroot()
for host in root.findall("host"):
    address = host.find("address").get("addr")
    for port in host.findall("ports/port"):
        if port.find("state").get("state") == "open":
            service = port.find("service")
            name = service.get("name") if service is not None else "?"
            print(f"{address}:{port.get('portid')}/{port.get('protocol')} {name}")
```

Run it on the `lab-scan.xml` file from the Nmap lesson. **A security note:** `ElementTree` is fine for your own files, but for XML from an untrusted source use the `defusedxml` library, which protects against malicious XML tricks.

## 6. Script 4: read a JWT's contents (inspection only)

```python
import base64
import json
import sys


def b64url_decode(part: str) -> bytes:
    return base64.urlsafe_b64decode(part + "=" * (-len(part) % 4))


header, payload, *_ = sys.argv[1].split(".")
print(json.dumps(json.loads(b64url_decode(header)), indent=2))
print(json.dumps(json.loads(b64url_decode(payload)), indent=2))
```

**Decoding is not verifying.** This shows you the claims (who the user is, the expiry, the role). It tells you nothing about whether the signature is valid.

## 7. Script 5: search a folder for things that look like secrets

```python
import re
import sys
from pathlib import Path

PATTERNS = {
    "AWS access key id": re.compile(r"AKIA[0-9A-Z]{16}"),
    "Private key header": re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"),
    "Hard-coded secret": re.compile(r"(?i)(?:api[_-]?key|secret|password)\s*[:=]\s*['\"][^'\"]{8,}['\"]"),
}

for path in Path(sys.argv[1]).rglob("*"):
    if not path.is_file() or path.stat().st_size > 1_000_000:
        continue
    try:
        text = path.read_text(errors="ignore")
    except OSError:
        continue
    for name, pattern in PATTERNS.items():
        for match in pattern.finditer(text):
            print(f"{path}: {name}")
```

What to notice: it skips large files, doesn't print the secret itself, and will have **false positives**. Triage the results. Run it on your own projects and fix anything real. If a real secret turns up, **rotate it**, because deleting it from the latest version doesn't remove it from history.

## 8. Habits that make scripts reliable

- **Timeouts everywhere** (`requests.get(..., timeout=10)`). A script without one can hang forever.
- **Handle errors** (`try/except` around network calls) and say what failed.
- **Limit concurrency and rate**, so you don't overload a target.
- **Use `argparse`** instead of editing the script for each target.
- **Never hard-code secrets.** Use environment variables.
- **Log, don't just print**, once a script grows beyond a few lines.
- **Keep scripts small and single-purpose.** Combine them in the shell.
- **Add type hints and a short docstring.** Future you will thank you.
- **Test on a lab target first**, and keep a note of what each script is allowed to touch.
- **Be careful with `subprocess` and `eval`.** Never pass untrusted input to a shell.

## 9. Practice

1. Add `argparse` to Script 1 so it takes a host, a port range and a timeout.
2. Extend Script 3 to print one line per host with all its open ports.
3. Write a script that reads a list of URLs from a file and prints the status code and the `Server` header for each (only for sites you own or lab targets).
4. Combine two scripts: run Nmap, save XML, parse it, and post a summary.
5. Write a `pytest` test for the `b64url_decode` function.

## 10. Learn more (free)

- [The Python Tutorial (python.org)](https://docs.python.org/3/tutorial/): the official introduction.
- [Automate the Boring Stuff with Python](https://automatetheboringstuff.com/): free to read online, practical and beginner-friendly.
- [Requests documentation](https://requests.readthedocs.io/): everything about HTTP in Python.
- [socket module documentation](https://docs.python.org/3/library/socket.html): the low-level networking reference.
- [Black Hat Python, 2nd edition (No Starch Press)](https://nostarch.com/black-hat-python2E): a paid book that goes deeper into Python for offensive security, once you're comfortable with the basics.
