# Secure WEB

## Input & output handling

1. **Input validation (server-side)** - whitelist types/lengths/formats; reject invalid input.
2. **Context-aware output encoding/escaping** - escape differently for HTML body, attributes, JS, CSS, URL.
3. **URL/URI encoding** - `encodeURIComponent` / server URL-encode when embedding untrusted data in query strings or path segments.
4. **HTML escaping** - convert `<`, `>`, `&`, `"` etc. for text nodes.
5. **Attribute escaping** - escape quotes and control chars for attributes.
6. **JavaScript encoding** - JSON-encode server→client data; never inline untrusted JS.
7. **CSS escaping / validation** - avoid inserting user data into styles; strictly validate when needed.
8. **Canonicalization / normalization** - normalize encodings and Unicode before validation to avoid bypasses.

## Safe APIs & templating

1. **Use safe DOM APIs** - `textContent`, `createTextNode`, `setAttribute` instead of `innerHTML`.
2. **Secure templating / auto-escaping** - rely on frameworks/templates that auto-escape (React, Django, Jinja2, etc.).
3. **Avoid eval-like APIs** - `eval`, `new Function()`, `document.write()` - never with untrusted data.

## HTML allowed-content handling

1. **Sanitize allowed HTML** - use vetted libs (DOMPurify, bleach, AntiSamy) if you allow user HTML.
2. **Limit features allowed in sanitizer** - disallow `on*` attributes, `style` attributes if possible.

## Browser policy & headers

1. **Content Security Policy (CSP)** - restrict scripts/styles, use nonces/hashes, enable report-uri.
2. **Subresource Integrity (SRI)** - add integrity hashes for third-party scripts/styles.
3. **X-Frame-Options / frame-ancestors** - prevent clickjacking (`DENY`/`SAMEORIGIN`).
4. **X-Content-Type-Options: nosniff** - prevent MIME sniffing.
5. **Referrer-Policy** - control referrer leakage.
6. **Permissions-Policy (Feature-Policy)** - disable/limit powerful browser features (camera, microphone).
7. **COOP/COEP (Cross-Origin Opener/Embedder Policy)** - for cross-origin isolation when needed.

## Transport & cookies

1. **HTTPS (TLS) everywhere** - redirect HTTP → HTTPS; use strong ciphers.
2. **HSTS (Strict-Transport-Security)** - enforce HTTPS in browsers.
3. **Secure cookie flags** - `HttpOnly`, `Secure`, `SameSite` (Strict/Lax).
4. **Cookie scope & rotation** - narrow path/domain, rotate session IDs on auth events.

## Authentication & sessions

1. **Strong auth** - hashed+salted passwords, bcrypt/Argon2; enforce strong policies.
2. **Multi-factor authentication (MFA)** - for privileged actions/accounts.
3. **Session management** - short expiry, server-side session invalidation, bind sessions to IP or UA (cautiously).
4. **Account lockout & rate limiting** - prevent brute force.

## Server-side protections & data access

1. **Parameterized queries / prepared statements** - prevent SQL injection.
2. **ORM / safe DB libraries** - avoid raw string concatenation for DB queries.
3. **Least privilege DB user** - minimal permissions for app DB accounts.
4. **Stored procedures / DB input validation** - where appropriate.

## Network & infrastructure

1. **Web Application Firewall (WAF)** - block common attacks, tuned rules.
2. **Rate limiting & throttling** - per IP / per API key.
3. **Reverse proxy / CDN protections** - shield servers and provide DDoS mitigation.
4. **Network segmentation & firewall rules** - separate web tier from DB/admin networks.

## File upload & assets

1. **Validate file types & magic bytes** - do not trust MIME types.
2. **Virus scanning / sandboxing uploads** - especially for user-submitted binaries.
3. **Store uploads outside webroot** - serve through a controlled endpoint.
4. **Rename files & restrict execution** - prevent uploading executable files.

## Third-party & supply chain

1. **Dependency management & SCA** - patch libs, scan for vulnerabilities.
2. **Pin versions & use verified sources** - avoid loading arbitrary latest versions.
3. **Audit third-party scripts** - minimize third-party JS; use SRI.

## Logging, monitoring & testing

1. **Security logging & alerting** - log auth events, input anomalies, CSP violations.
2. **CSP/report-uri and telemetry** - collect and act on reports.
3. **Automated scanning** - SAST/DAST, OWASP ZAP, [Burp](../../../core-skills/tools/burp-suite.md), dependency scanners.
4. **Penetration testing & threat modeling** - scheduled audits and threat analysis.
5. **Unit/integration tests for escaping/sanitization** - assert dangerous input is handled.

## CI/CD & secrets

1. **Secret management** - do not commit secrets; use vaults/secret stores.
2. **Build-time checks** - scan for secrets, insecure headers, or unsafe code before deploy.
3. **Immutable infrastructure & minimal images** - reduce attack surface.

## Privacy & content controls

1. **CORS configuration** - allow only trusted origins, use safe credentials settings.
2. **Referrer and privacy headers** - reduce sensitive info leakage.
3. **Data encryption at rest** - for sensitive user data.

## UX & client-side protections

1. **Safe error messages** - don’t leak stack traces or sensitive info to users.
2. **Confirm dangerous actions** - re-authenticate on critical operations.
3. **Input rate UX hints** - use CAPTCHAs or progressive checks for suspicious behavior.

## Policies & process

1. **Secure coding standards** - team training & code review policy for security.
2. **Incident response plan** - for XSS or data leakage incidents.
3. **Privacy/Data retention policy** - limit what you store and for how long.
