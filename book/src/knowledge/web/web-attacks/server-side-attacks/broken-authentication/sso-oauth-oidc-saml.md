# SSO, OAuth, OIDC and SAML

They are not four parallel things: **SSO is the goal**, the other three are protocols.

| | Answers | Format | Where you see it |
|---|---|---|---|
| OAuth 2.0 | What may this app access? | access token | API access, third party apps |
| OIDC | Who is the user? | ID token (JWT) | "Sign in with Google" |
| SAML | Who is the user? | signed XML assertion | company SSO |

- **SSO:** log in once at the identity provider (IdP), use many applications.
- **OAuth** is authorization. **OIDC** is a thin identity layer on top of it. Rule of thumb: "give me access" is OAuth, "tell me who you are" is OIDC.
- **SAML:** the app (service provider) sends you to the IdP, the IdP signs an assertion, your browser carries it back, the app checks the signature.

## Where each one breaks

| Protocol | Weakness |
|---|---|
| OAuth | Loose `redirect_uri` check, missing `state`, open client registration |
| OIDC | Signature not checked (`alg: none`, algorithm confusion), `aud` or `iss` not checked, matching users by email instead of `sub` |
| SAML | Signature wrapping (the signed part is not the part that is read), XXE |

**The audience check:** a token that Google really signed for a small game must not log you in to a shop. The signature is valid; only `aud` shows it was issued for someone else.

## Around the protocols: stealing what comes after login

### Adversary in the middle (AiTM) phishing

The attacker runs a reverse proxy that shows you the **real** login page through their domain. Password and MFA pass through, and the **session cookie** comes back through them. MFA protects the moment of login, not the session after it.

### Passkeys (FIDO2 / WebAuthn)

A key pair per site. The private key stays on your device; the site stores only the public one and checks a signature over a random challenge. The key is bound to the domain, so a proxy domain gets nothing.

Where it still fails: **malware on the computer** (infostealers take cookies after a genuine login), and **downgrade** (the site keeps password and SMS as a fallback, and the attacker steers you there). CSRF and XSS happen after login, so they need their own defenses (CSRF tokens, `SameSite`, output encoding).

### Consent phishing

The attacker registers an app with a harmless name and sends a link to the **real** consent screen. If you approve, they get tokens. No password stolen, no fake domain, and changing your password does not necessarily remove the grant: revoke it. **Defense:** restrict who can approve apps, allow verified publishers only.

### Golden SAML

Whoever steals the IdP's **signing private key** can write assertions for any user, in every application that trusts it, without the IdP being involved. It is the SAML cousin of a Golden Ticket. **Detect:** a login at the application with no matching event at the IdP. **Fix:** rotate the signing key; new passwords do not help. It was used in the SolarWinds campaign (2020) to move to the cloud.
