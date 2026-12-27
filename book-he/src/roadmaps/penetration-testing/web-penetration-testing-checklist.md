# Web Penetration Testing Checklist

A working checklist for testing a web application, from first recon to the cloud underneath it. Tick a box as you finish a check. Your ticks are saved in this browser, so you can come back to the same page tomorrow.

**How the page is organized**

| Part | What it is | Use it when |
|---|---|---|
| [1. Recon](#1-recon) | Map the target before touching anything | Day one |
| [2. Exploiting](#2-exploiting) | Attack checks, one row per vulnerability class | Main testing |
| [3. Infrastructure](#3-infrastructure) | Hosts, WAF, third parties, leaked backups | Alongside testing |
| [4. Modern app testing](#4-modern-app-testing) | Business logic, APIs, GraphQL, OAuth/SAML, browser storage | Apps with an API or SSO |
| [5. Automation snippets](#5-automation-snippets) | Copy-paste commands, ordered by noise | Scripting and CI |
| [6. Cloud](#6-cloud) | Metadata, buckets, IAM, secrets, containers | Anything hosted in a cloud |
| [7. Full checklist](#7-full-checklist-owasp-style) | The long, structured list, organized by area | Final coverage check |

> **Noise order.** When you automate, go passive, then active, then intrusive. Start quiet.

---

## 1. Recon

| Done | Check | What to do | Tools |
|:---:|---|---|---|
| <input type="checkbox"> | **IP addresses** | Identify the IP addresses involved | [Nmap](../../core-skills/tools/nmap.md) |
| <input type="checkbox"> | **Open ports and services** | See what is open and what is running on it | Nmap |
| <input type="checkbox"> | **Subdomains** | Are other subdomains in use? | |
| <input type="checkbox"> | **Technologies** | IIS, Apache, WordPress, Django, Node, React, and so on | [Wappalyzer](../../knowledge/web/web-enumeration/automated-recon/wappalyzer.md), plus other methods |
| <input type="checkbox"> | **Exposed information: search engines** | Google dorking: exposed documents, credentials, admin panels | Google dorks |
| <input type="checkbox"> | **Exposed information: code hosts** | Exposed source code on GitHub or Pastebin | GitHub search, gitsecrets |
| <input type="checkbox"> | **Directories and files** | Enumerate them, and do not forget file extensions | [ffuf](../../knowledge/web/web-enumeration/automated-recon/ffuf-fuzzers.md), [Burp](../../core-skills/tools/burp-suite.md) crawler |
| <input type="checkbox"> | **URL enumeration** | Pull known URLs from archives and crawls | gau, waybackurls, hakrawler |
| <input type="checkbox"> | **Parameter enumeration** | Find parameters the app accepts | paramspider, arjun |
| <input type="checkbox"> | **Links inside URLs and pages** | Extract links, and check for broken link hijacking | linkfinder |
| <input type="checkbox"> | **Client-side JavaScript secrets** | Passwords, API keys and the like inside JS files | xkeys |
| <input type="checkbox"> | **[Nuclei](../../core-skills/tools/nuclei.md)** | Run all templates | Nuclei |

---

## 2. Exploiting

| Done | Check | What to do | Notes / links |
|:---:|---|---|---|
| <input type="checkbox"> | **Open redirect** | Change arguments like `url` and `redirect` to point at another public address | |
| <input type="checkbox"> | **CSRF** | 1) Can requests be submitted without the cookie?<br>2) What kind of cookie is present (JWT, MD5, ...)?<br>3) Is there `SameSite` or another header that denies CSRF?<br>4) Try token manipulation | |
| <input type="checkbox"> | **HTTP injection** | Check whether HTML objects can be injected into the front end of the site | |
| <input type="checkbox"> | **Request smuggling** | Check whether you can submit two request bodies in one POST request | |
| <input type="checkbox"> | **XSS** | Check all kinds: self, reflected, stored and DOM | |
| <input type="checkbox"> | **Template injection (client and server)** | Check whether the server processes input without filtering, for example `{{ 7*7 }}` | |
| <input type="checkbox"> | **SQL injection** | Identify the database type, then submit payloads that match it | |
| <input type="checkbox"> | **SSRF** | Look for arguments like `url` | |
| <input type="checkbox"> | **Missing headers** | Look for commonly missed headers, such as the anti-clickjacking one | nikto |
| <input type="checkbox"> | **XXE** | Check file upload: can Excel or Word files be uploaded with a malicious DTD / `SYSTEM` entity? | |
| <input type="checkbox"> | **Subdomain takeover** | Run Nuclei with the subdomain-takeover templates | Nuclei |
| <input type="checkbox"> | **Race condition** | Submit two requests simultaneously and look for anything suspicious | |
| <input type="checkbox"> | **IDOR / BOLA** | Change arguments like ID or name, or anything user-related, and check whether actions and resources can be changed or retrieved as another user | |
| <input type="checkbox"> | **OAuth** | See [OAuth / SAML](#4-modern-app-testing) in part 4 | |
| <input type="checkbox"> | **Information disclosure** | Send arguments with null or empty values to crash the application and expose sensitive information. Every error should return a generic error page, with no debugging information and no status 500. | |
| <input type="checkbox"> | **RFI / LFI** | Look for arguments like `file` and `path`, then do the classic `../../../` on Linux or `..\..\` on Windows. For RFI, point it at a remote computer hosting an HTTP server. | |
| <input type="checkbox"> | **Directory traversal** | Covered by the RFI / LFI row above | |
| <input type="checkbox"> | **403 bypass** | | [byp4xx](https://github.com/lobuhi/byp4xx) |
| <input type="checkbox"> | **File uploading** | 1) Check file extension validation (the important extensions are in `Tools/Wordlists/extensions.txt` in the git repo)<br>2) Check MIME-type validation: if you change the MIME type, does the app assume the file really is that type?<br>3) Check for server-side content validation such as magic numbers. If there is none, look for ways to upload malicious files.<br>4) If extension validation exists, try to bypass it, for example with multiple extensions | |
| <input type="checkbox"> | **Rate-limit bypass** | 1) Check there really is a rate limit, on sensitive requests like authentication and file upload<br>2) Change the apparent IP origin using headers (`127.0.0.1`)<br>3) Change user agents, cookies and IP address | |
| <input type="checkbox"> | **2FA / OTP bypass** | *(no notes yet in the original)* | |

---

## 3. Infrastructure

| Done | Check | What to do | Tools / links |
|:---:|---|---|---|
| <input type="checkbox"> | **Exposed service search** | Look the target up on internet-wide scanners | Shodan, Censys |
| <input type="checkbox"> | **WAF detect and bypass** | Try obfuscating your payloads with JJEncode or JSFuck, on top of URL encoding and so on | [PortSwigger/bypass-waf](https://github.com/PortSwigger/bypass-waf) |
| <input type="checkbox"> | **Third-party content** | Note the websites, domains and technology the app pulls in | |
| <input type="checkbox"> | **Backup and config leakage** | Look for leftover backups and config files | Wayback, gau, ffuf |

---

## 4. Modern app testing

| Done | Check | What to do | Tools |
|:---:|---|---|---|
| <input type="checkbox"> | **Business logic abuse** | Find legitimate flows that can be abused (financial or workflow) | Manual workflow mapping, Burp |
| <input type="checkbox"> | **API auth and schema** | Validate auth per endpoint, and check that the schema is enforced | Postman, Burp, `jq` |
| <input type="checkbox"> | **GraphQL specifics** | Introspection, excessive query depth, resolver authorization | `graphqlmap`, introspection queries |
| <input type="checkbox"> | **OAuth / SAML** | Redirect URIs, token claims, SAML signature validation | `jwt.io`, SAML debugging tools, Burp |
| <input type="checkbox"> | **Client-side storage and CORS** | Check for `localStorage` leaks and insecure CORS policies | Browser devtools, Burp |

---

## 5. Automation snippets

| Done | Snippet | Purpose | Command |
|:---:|---|---|---|
| <input type="checkbox"> | **Low-noise Nuclei scans** | Run info- and severity-filtered template scans first | `nuclei -l hosts.txt -tags info -o out` |
| <input type="checkbox"> | **Directory fuzzing** | Fast discovery of common directories and extensions | `ffuf -w wordlist -u https://target/FUZZ -e .php,.bak` |
| <input type="checkbox"> | **Parameter aggregation** | Combine parameters from JS, Wayback and Swagger | `paramspider -d target.com -o params.txt` |
| <input type="checkbox"> | **Secret scanning** | Automated repo and CI secret detection | `gitleaks detect -s . -r report.json` |

**Safe automation rules**

- Tag jobs by noise level, and run them passive, then active, then intrusive.
- Use script comments and schedules in CI.

---

## 6. Cloud

| Done | Check | What to do | Tools |
|:---:|---|---|---|
| <input type="checkbox"> | **IMDS / metadata access** | Test for SSRF to the instance metadata service (IMDS) | SSRF to `http://169.254.169.254`, Burp Collaborator |
| <input type="checkbox"> | **Storage misconfigurations** | Check public S3 / Blob / GCS buckets and their permissions | `s3recon`, `awscli`, `az storage` |
| <input type="checkbox"> | **IAM and privilege checks** | Look for over-permissive roles and role chaining | `PMapper`, `ScoutSuite`, IAM policy review |
| <input type="checkbox"> | **Leaked cloud secrets** | Scan repos and artifacts for cloud keys | `gitleaks`, `trufflehog` |
| <input type="checkbox"> | **Container / Kubernetes weaknesses** | Exposed Docker daemon, kubeconfigs, RBAC issues | `kube-hunter`, `trivy`, search for `kubeconfig` |

---

## 7. Full checklist (OWASP style)

The long version, grouped by area, for a final coverage check.

### 7.1 Information gathering

- [ ] Conduct search engine discovery reconnaissance for information leakage
- [ ] Fingerprint the web server
- [ ] Review web server metafiles for information leakage
- [ ] Enumerate applications on the web server
- [ ] Review webpage content for information leakage
- [ ] Identify application entry points
- [ ] Map execution paths through the application
- [ ] Fingerprint the web application framework
- [ ] Fingerprint the web application
- [ ] Map the application architecture

### 7.2 Configuration and deployment management

- [ ] Test network infrastructure configuration
- [ ] Test application platform configuration
- [ ] Test file extension handling for sensitive information
- [ ] Review old, backup and unreferenced files for sensitive information
- [ ] Enumerate infrastructure and application admin interfaces
- [ ] Test HTTP methods
- [ ] Test HTTP Strict Transport Security
- [ ] Test RIA cross-domain policy
- [ ] Test file permissions
- [ ] Test for subdomain takeover
- [ ] Test cloud storage

### 7.3 Identity management

- [ ] Test role definitions
- [ ] Test the user registration process
- [ ] Test the account provisioning process
- [ ] Test for account enumeration and guessable user accounts
- [ ] Test for a weak or unenforced username policy

### 7.4 Authentication

- [ ] Credentials transported over an encrypted channel
- [ ] Default credentials
- [ ] Weak lockout mechanism
- [ ] Bypassing the authentication schema
- [ ] Vulnerable "remember password"
- [ ] Browser cache weaknesses
- [ ] Weak password policy
- [ ] Weak security question answers
- [ ] Weak password change or reset functionality
- [ ] Weaker authentication in an alternative channel

### 7.5 Authorization

- [ ] Directory traversal / file include
- [ ] Bypassing the authorization schema
- [ ] Privilege escalation
- [ ] Insecure direct object references

### 7.6 Session management

- [ ] Session management schema
- [ ] Cookie attributes
- [ ] Session fixation
- [ ] Exposed session variables
- [ ] Cross-site request forgery
- [ ] Logout functionality
- [ ] Session timeout
- [ ] Session puzzling

### 7.7 Input validation

- [ ] Reflected cross-site scripting
- [ ] Stored cross-site scripting
- [ ] HTTP verb tampering
- [ ] HTTP parameter pollution
- [ ] SQL injection
    - [ ] Oracle
    - [ ] MySQL
    - [ ] SQL Server
    - [ ] PostgreSQL
    - [ ] MS Access
    - [ ] NoSQL injection
    - [ ] ORM injection
    - [ ] Client-side
- [ ] LDAP injection
- [ ] XML injection
- [ ] SSI injection
- [ ] XPath injection
- [ ] IMAP / SMTP injection
- [ ] Code injection
    - [ ] Local file inclusion
    - [ ] Remote file inclusion
- [ ] Command injection
- [ ] Buffer overflow
    - [ ] Heap overflow
    - [ ] Stack overflow
    - [ ] Format string
- [ ] Incubated vulnerability
- [ ] HTTP splitting / smuggling
- [ ] HTTP incoming requests
- [ ] Host header injection
- [ ] Server-side template injection

### 7.8 Error handling

- [ ] Error handling
    - [ ] Error codes
    - [ ] Stack traces

### 7.9 Weak cryptography

- [ ] Weak SSL/TLS ciphers and insufficient transport layer protection
- [ ] Padding oracle
- [ ] Sensitive information sent over unencrypted channels
- [ ] Weak encryption

### 7.10 Business logic

- [ ] Introduction to business logic
- [ ] Business logic data validation
- [ ] Ability to forge requests
- [ ] Integrity checks
- [ ] Process timing
- [ ] Limits on how many times a function can be used
- [ ] Circumvention of workflows
- [ ] Defenses against application misuse
- [ ] Upload of unexpected file types
- [ ] Upload of malicious files

### 7.11 Client-side

- [ ] DOM-based cross-site scripting
- [ ] JavaScript execution
- [ ] HTML injection
- [ ] Client-side URL redirect
- [ ] CSS injection
- [ ] Client-side resource manipulation
- [ ] Cross-origin resource sharing
- [ ] Cross-site flashing
- [ ] Clickjacking
- [ ] WebSockets
- [ ] Web messaging
- [ ] Browser storage
- [ ] Cross-site script inclusion
