# WEB ATTACKS

**What are web attacks?**
Web attacks are attempts to exploit weaknesses in a website or an application that runs in the browser or on the server. The goal can be stealing information, taking control, hurting availability, or getting access to an internal network.

---

#### WEB attacks:

| Client-Side attacks | Server-Side attacks |
|---|---|
| XSS (Cross-Site Scripting) | SQL Injection |
| CSRF (Cross-Site Request Forgery) | Remote Code Execution (RCE) |
| Clickjacking | Path Traversal |
| Malicious file downloads | Broken Authentication / Broken Access Control |
| DOM Manipulation | Server-Side Request Forgery (SSRF) |
| Drive-by downloads | Command Injection |
| Man-in-the-Browser (MitB) | Unrestricted File Upload |
| Supply-chain/script injection | XML External Entity (XXE) |

#### LLM attacks:

- Prompt injection
- Data poisoning
- Model stealing / Extraction
- Jailbreaking
- Leakage of sensitive data from training set
- Abuse of tool-execution integrations

#### Cloud attacks:

- Misconfiguration
- Account takeover / Credential compromise
- Privilege escalation
- Lateral movement
- Resource hijacking / Cryptojacking
- Data exfiltration
- Supply-chain compromise
- Insecure APIs / Broken authentication
- Server-side misconfig leading to public exposure (DB/Storage exposed)
- Side-channel attacks

---

### Client-Side attacks

**Where?** In the user's browser or on the client device.

**How?** Through malicious code that arrives from the site (JavaScript, embedded content), phishing links, or external scripts.

**Examples:** XSS (Cross-Site Scripting), CSRF (Cross-Site Request Forgery), malicious files, DOM manipulation.

**Main risk:** Exposed sessions, exposed user details, unwanted code running on the client side.

### Server-Side attacks

**Where?** In the infrastructure and code that run on the server (API, DB, internal services).

**How?** Exploiting missing patches, vulnerable code, unsanitized queries, bad server configuration.

**Examples:** SQL Injection, Remote Code Execution, Path Traversal, Broken Authentication.

**Main risk:** Access to sensitive data, control over the server, harm to many users.

---

## Attacks on language models (LLM): the short version

Common techniques: prompt injection (injecting malicious instructions inside the input), data poisoning (feeding toxic data into the training stage), and model stealing (trying to reconstruct the model or the information inside it).

**Consequences:** Leakage of sensitive information, unwanted actions performed through the model, damage to the reliability of results.

**Basic defense mechanisms:** Input/output filtering, access control on the API, cutting off execution capabilities (sandboxing), monitoring and vetting the training data.

---

## The cloud matters here too

**Concentrated risk:** Centralized cloud services hold huge amounts of data and access to computing power, so a breach can affect many users at the same time.

**Advantages for defense:** Automatic updates, analysis and monitoring tools, advanced IAM options, network segmentation, and fast recovery.

**Unique weaknesses:** Misconfiguration, service accounts with excess permissions, exposure of API keys or secrets.

**What to check in the cloud:** Identity and permission control, secrets management, logging and monitoring, need-to-know access policies.

---

## Short summary: practical points

- Effective defense has to deal with both the client-side threat and the server-side one.
- Language models add a new layer of risk, so both the input and the access to the model need to be handled.
- The cloud gives powerful tools but also demands discipline in configuration and permission management.
- A good start: regular updates, input filtering, a web application firewall (WAF), event logging, and strict permission management.
