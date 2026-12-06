# PKCE

**Proof Key for Code Exchange**

It's a security mechanism that was added to OAuth 2.0, meant to protect the login (authentication) process, especially in public apps like mobile apps or Single Page Apps, where a client secret can't be stored safely.

In regular OAuth, when an app asks the server for an access code, there's a step where it receives an authorization code and exchanges it for an access token.
But if an attacker manages to intercept that authorization code, they can use it themselves to get access to the user's account.

| Step | Client side (the app) | Authorization server side | Purpose / explanation |
|---|---|---|---|
| **1** | Generates a random string called **code\_verifier** (for example: `sdf9as8df76asd8f7sd8f`) | — | A temporary secret, unique to each login. |
| **2** | Computes an encoded value from it called **code\_challenge** (usually with SHA-256) | — | So that the secret itself isn't sent, only an encoded version of it. |
| **3** | Sends a login request (Authorization Request) together with the code\_challenge | Stores the `code_challenge` alongside the request | The step where the authorization process starts. |
| **4** | After the user approves access, the app receives an authorization code | — | An intermediate code that's required to get an Access Token. |
| **5** | Sends another request to get an **Access Token**, this time with the original code\_verifier | Compares the code\_challenge from step 3 with the current code\_verifier | The server checks that the code matches and wasn't changed along the way. |
| **6** | — | If the match is correct → returns an **Access Token**, otherwise → rejects the request | A secure authentication is established, protected against theft. |

| Step | Without PKCE | With PKCE |
|---|---|---|
| 1 | The app asks for an access code | The app creates a code\_verifier and a code\_challenge |
| 2 | The server returns an authorization code | The server also receives the code\_challenge |
| 3 | An attacker intercepts the code → can use it | An attacker intercepts the code → can't use it without the verifier |
| ✅ | Not secure | Secure |
