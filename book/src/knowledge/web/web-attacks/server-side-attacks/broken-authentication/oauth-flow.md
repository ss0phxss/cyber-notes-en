# OAuth 2.0 and OIDC, Step by Step

OAuth lets an application access a user's resources **without getting the user's password**. OpenID Connect (OIDC) adds identity on top: an **ID token** that says who logged in.

## The players

| Player | Role |
|---|---|
| User | Owns the data |
| Client | The application that wants access |
| Authorization server | Logs the user in and issues tokens |
| Resource server | The API that holds the data |

## Authorization code flow

1. The user clicks "Log in". The client redirects the browser to the authorization server with `client_id`, `redirect_uri`, `scope`, `state` and a PKCE `code_challenge`.
2. The user authenticates **at the authorization server** and approves.
3. The server redirects back to `redirect_uri` with a short lived `code` and the same `state`.
4. The client checks `state`, then calls the token endpoint **from the back end** with the `code`, the `code_verifier` and, for confidential clients, its secret.
5. The server returns an `access_token` (and with OIDC an `id_token`).
6. The client calls the resource server with the access token and creates its own session for the user.

## Details that are easy to miss

- **Client registration:** `client_id` and `client_secret` belong to the **application**, not to the user. The developer registers once and the authorization server issues them.
- **Token exchange:** the back end sends the `code`, `client_id`, `client_secret` and the same `redirect_uri`. The server checks all of them and that the code was not used.
- **`state` versus PKCE:** `state` is checked by the client ("did I start this?"). PKCE is checked by the authorization server ("is this the one who started?").
- **Account linking CSRF:** the attacker gets a code for **their** social account, does not use it, and sends you the callback link. Without `state`, the site links their social account to **your** session, and they can then sign in as you.
- **Implicit flow email swap:** the browser sends the site an email and a token. If the site does not ask the provider whose token it is, changing the email is enough.

## What attackers look for

| Weakness | Result | Fix |
|---|---|---|
| Loose `redirect_uri` matching | The code goes to the attacker | Exact string match |
| Missing or unchecked `state` | Login CSRF | Random `state` bound to the session |
| No PKCE | A stolen code is usable | Require PKCE (S256) |
| Open redirect on an allowed URL | Code leaks onward | Remove open redirects |
| Open client registration | Attacker creates a trusted looking client | Restrict and review registration |
| Values echoed on consent or result pages | XSS on the identity provider | Encode for the exact context (HTML, attribute, JavaScript) |
| ID token not validated | Forged identity | Check signature, `iss`, `aud`, `exp`, `nonce` |

## The lesson

The protocol can be sound while the implementation is not. Test every parameter and every page along the flow, only on systems you are allowed to test.

## Checking `postMessage`

Search for `postMessage(` in the JavaScript and read the second argument: with `*`, any window that receives the message can read it. Then check the receiving side too: does it verify `event.origin`?

**Fix:** name the exact target origin, and require re-authentication for sensitive changes such as the account email.
