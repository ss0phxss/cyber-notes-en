# Step by Step - NMAP

### Step 1: Initial gathering / port discovery

Goal: discover which ports are open on the target, and find ports where Web services run (80, 443, 8080, etc.).

Command:

```
nmap -p- --open -T4 -oA scan_all_ports example.com
```

Explanation:

- `-p-` - scans the entire port range (1-65535).
- `--open` - reports only ports that are open (reduces noise).
- `-T4` - high scan speed (increased traffic; if the target is sensitive use `-T3`).
- `-oA scan_all_ports` - saves the output in 3 formats (`.nmap`, `.gnmap`, `.xml`) with the prefix `scan_all_ports`.

What to look for: ports like `80, 443, 8080, 8000, 8443, 8888`, these are Web entry points worth checking in depth.

---

### Step 2: Identifying services and versions (service/version detection)

Goal: understand which services are running on the ports that were found, and what their versions are - this marks targets for testing (like a relevant CVE).

Command:

```
nmap -sV -p 80,443,8080,8443 -T4 -oA svc_versions example.com
```

Explanation:

- `-sV` - performs service version detection (service/version).
- We specify the ports we're interested in (the ones that are open).
- The results will show fields like `Server: nginx/1.18.0` or `Apache httpd 2.4.41`.

How to use the information: we note the versions and then look for tests or templates (Nuclei/WPScan/CVE) that fit those versions.

---

### Step 3: Running relevant HTTP scripts (NSE — Nmap Scripting Engine)

Goal: pull information about the HTTP services: titles, headers, which HTTP methods are open, common admin pages and more...

A "relatively safe" command (discovery/info only):

<!-- The source ends here with no example. -->

Explanation:

- `--script` - selects specific scripts from NSE.
- `http-title` - returns the page title.
- `http-headers` - shows HTTP headers (Server, X-Powered-By, security headers).
- `http-methods` - checks which HTTP methods the server allows (GET/POST/PUT/DELETE etc.).
- `http-enum` - looks for common pages/locations by signatures.

Warning: there are intrusive scripts that are easy to detect (`vuln`, `brute`, `exploit`). It's important to first check what they are and whether it's okay to run them..

---

### Step 4: Running all HTTP scripts (deep but can be easily detected)

Goal: perform a comprehensive check of HTTP components, including automatic vulnerability checks.

Command:

<!-- The source ends here with no example. -->

Explanation:

- Runs all the scripts that start with `http-` (including `vuln`/`exploit` of various kinds).
- Use carefully only - may cause crashes, leave noise or trigger an exploit.

---

### Step 5: General vulnerability scans (the vuln category)

Goal: identify known vulnerabilities using `vuln` scripts.

Command:

<!-- The source ends here with no example. -->

Clear warning: these scripts include active checks and exploit attempts, so only with explicit approval :(

---

### Step 6: Brute force and authentication (with approval, of course)

Goal: check whether there are accounts with weak passwords.

Example (brute force for the HTTP protocol):

<!-- The source ends here with no example. -->

Warning: brute force against live services can cause blocks, create load, or be illegal. You must get explicit approval :(

---

### Step 7: Processing results and feeding other tools (a practical pipeline)

Goal: convert the [Nmap](../../../../core-skills/tools/nmap.md) output into targets that the specific tools ([Nuclei](../../../../core-skills/tools/nuclei.md), [ffuf](../automated-recon/ffuf-fuzzers.md), [WPScan](../automated-recon/wpscan.md)) will run on.

Example workflow:

1. Identify subdomains:
2. Scan HTTP ports on the list:
3. Extract hosts with open ports:
4. Run tests with Nuclei on all the targets:

<!-- The source lists these four steps with no commands. -->

---

---

### Tips 🐱

It's best to start with `-T3`, even though it'll take a long time, at least it won't get our IP blocked...

Before running `http-*` or `vuln` - it's worth reading the script's documentation (`/usr/share/nmap/scripts/<script>.nse` or `nmap --script-help <script>`).

If possible, it's better to run in a closed environment.

And of course document!!!!!!! everything everything, because if you do something bad, and don't know what - kaput
