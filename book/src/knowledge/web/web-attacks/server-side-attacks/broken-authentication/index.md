# Broken Authentication

Broken Authentication is a category of vulnerabilities in which the identity-verification or session-management processes in an application are flawed. It allows access to accounts, stealing entry points (session tokens), bypassing MFA, or carrying out wordlist/credential-stuffing attacks. This is critical, because whoever gets hold of an account gets all the permissions that come with it!!!

Why does it happen?

1 - Weak password policy or account management.

2 - No protection against automated attempts like brute force.

3 - Weak session management, an ID exposed in the URL, a bad session mechanism.

4 - Multi-factor authentication that is set up wrong or doesn't exist.

---

Defense mechanisms against attacks that target authentication:

Multi-factor authentication - MFA

Rate limiting

Protection with CAPTCHA

HttpOnly cookie protections

---

## Exploitation techniques:

### Passwords (Username + password)

How it works: the user enters a username and password; the server checks against the DB (hash+salt).

**Exploiting with Credential stuffing / password spraying** - using leaked password lists/combos to try many logins.

**Exploiting with Brute-force** - many attempts to guess a password.

**Exploiting Password reset abuse / account enumeration** - exploiting a password-recovery process that is exposed or that allows identifying users.

Signs to detect: a rise in login attempts, many failed messages from the same IP/range, messages about unrecognized changes/recovery.

Prevention: multi-factor authentication is **mandatory** (MFA), rate limits, CAPTCHAs, smart lockouts + alerts, NIST, preventing account enumeration (uniform responses).

---

### Session cookies / session IDs

How it works: after authentication, the server creates a session identifier stored in a cookie.

**Exploiting Session fixation** - an attacker forces a victim to use a session id that the attacker controls, and then logs in after the victim has logged in.

**Exploiting Session hijacking / theft** - stealing cookies (XSS, sniffing if not Secure/HttpOnly).

**Exploiting Session replay** - reusing a session id after a leak.

Signs: logins with a session id that is identified as coming from a suspicious source, strange activity under an active session.

Prevention: Set-Cookie Secure, HttpOnly, SameSite;
don't pass IDs in the URL; rotate the session id after login/privilege change;
enforce logout/expiry; fingerprinting for suspicious cases (IP/device), carefully.

---

### Tokens (Bearer tokens, API keys)

How it works: the server issues a token that represents a permission; the client sends it in the Authorization header.

**Exploiting Token leakage** (logs, URL or a public repo).

**Exploiting Token replay / reuse** if there is no throttling / usage-checking mechanism.

**Exploiting Insufficient token validation** (expiry/issuer/audience aren't checked).

Signs: unusual use of a particular token, tokens found in public contexts.

Prevention: keeping tokens confidential, using refresh tokens, signing tokens and checking them strictly, adding binding (IP/device) carefully.

---

### Authentication Logic

How it works: achieving enumeration as a result of faulty logic in the authentication process.

**Different error messages (Error Message)** - a situation where the system returns a value that points to the user existing.

**Differences in response time** - an indication based on the time it takes the system to process authentication. For example, if a user doesn't exist, the system won't check whether the password is right or not, which cuts the processing time significantly.

**Differences in HTTP code -** a user that doesn't exist gets a 404 page, versus an existing user with 200/401.

**Password recovery / registration processes** - a password recovery form reacts differently to a user that doesn't exist.

Signs: a number of login failures from the same IP or the same range, fixed patterns of attempts.

Prevention: uniform messages, uniform response time / Dummy Hashing.

---

### JWT (JSON Web Tokens)

How it works: a signed (or encrypted) token that contains permissions (claims).

**Exploiting Token theft / replay**.

**Exploiting Misconfiguration vulnerabilities** - wrong signature checks, using unsafe algorithms or the 'none' algorithm (config problems).

**Exploiting Claims tampering** if the signature isn't verified.

Signs: tokens that show up in public records, tokens with too long a validity.

Prevention: always check the signature and `alg`; limited validity (exp); using opaque tokens if possible; swapping tokens (rotation) and short validity; validating audience/issuer.

---

### Basic / Digest HTTP Authentication

How it works: Basic sends credentials encrypted in base64 (not secure without TLS). Digest uses challenge/response but has its own problems.

**Exploiting Sniffing** over HTTP (Basic is exposed without TLS).

**Exploiting Replay / brute forcing** on the headers.

Signs: suspicious logins through a header, unencrypted HTTP traffic.

Prevention: always over HTTPS; prefer modern schemes (tokens) and MFA.

---

### OAuth / OpenID Connect / SSO

How it works: a third party (Authorization server) authenticates and sends a token/authorization code; the application checks it and issues a session.

**Exploiting Open redirect / flawed callback handling** - redirecting the user to a malicious redirect URI to obtain the code.

**Exploiting Authorization code interception / replay** if PKCE doesn't protect it.

**Exploiting Token leakage** (insecure storage).

Signs: redirects to unfamiliar places, tokens that show up in referrers/logs.

Prevention: using PKCE, approving exact redirect URIs (no wildcards), using the state parameter, short lifetime for codes/tokens.

---

### Multi-Factor Authentication (MFA)

How it works: adds a factor (TOTP, SMS, push, U2F) beyond the password.

**Exploiting MFA fatigue / push bombing** - harassing a user with additional approval requests until they approve by mistake.

**Exploiting SIM swap** - taking over a phone number to receive the SMS code.

**Exploiting SS7 / intercept** - problems in the cellular network.

Signs: repeated MFA requests, requests from new regions.

Prevention: not using SMS as the sole factor (TOTP/U2F/push is better), avoiding a loose 'remember this device' mechanism, limiting the number of authentication attempts.

---

### Client certificates (mTLS)

How it works: a user/device presents an approved client certificate in TLS.

**Stealing the private key / removing protection from files**.

**Issuing forged certificates if an internal CA is compromised**.

Signs: a connection with an unexpected certificate, an expired certificate.

Prevention: strong management of the CA and issuance, confidential key storage (HSM), revoking certificates when they're stolen.

---

### Passwordless

How it works: sending (magic links / email links / one-time codes) a link/verification code to the email owner so they can log in.
Common exploitation:

- **Link leakage** (logs/referrer/email forwarding).
- **Account enumeration via passwordless flows**.
- **Replay** if the code isn't one-time / isn't time-limited.

Signs: multiple logins with the same link/code, links showing up in logs.

Prevention: one-time use + short validity, bound to client (IP/device fingerprint) carefully, not exposing links in referrer/logs.

---

### Federated identities / Social login

How it works: a user logs in through Google/Facebook etc.; the application trusts the provider.
Common exploitation:

- **Account takeover via compromised social account**.
- **Mis-mapping identities**

Signs: new logins on accounts with no history

Prevention: verifier of the provider token, a careful account-linking mechanism, mandatory MFA.

---

### Biometric authentication

How it works: using a fingerprint/face as an authentication factor (usually on the client side).
Common exploitation:

**Exploiting Spoofing** (with physical means / precision) - depends on the implementation.

**Exploiting Fallback mechanisms** - if the biometric fails there is usually a PIN or an alternative password.

Signs: many attempts; use of the fallback.

Prevention: liveness checks.

---

### CAPTCHA / anti-automation measures

How it works: preventing automated logins generated by bots.
Common exploitation:

**Exploiting Bypass automation** (OCR/ML services or CAPTCHA-solving proxies).

**Exploiting Vulnerable implementation** (it can be bypassed if the CAPTCHA isn't tied to the session).

Prevention: using a smart CAPTCHA combined with rate limits and behavioral analysis.

---

### Application logic / custom flows

How it works: non-standard authentication logic (coupons, invite links).
Common exploitation:

**Guessable tokens / predictable codes**.

**Replay / reuse** if not one-time.

Prevention: using cryptographically random tokens, limited validity, one-time use, server-side validation.

---

### Device / certificate binding (Device fingerprints)

How it works: linking a token/session to device attributes (IP, UA, device id).
Common exploitation:

**Exploiting Spoofing fingerprint** if the attributes are easy to forge.

**Exploiting False positives** that would block a legitimate user when they change networks.

Prevention: use a combination of attributes that are hard to forge, and don't make it impassable (like when hopping between networks).
