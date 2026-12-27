# Business Logic Vulnerabilities

Nothing is "injected" here. Every request is well formed and every function works as written. The **rules of the process** allow something nobody meant to allow.

## How to look for them

1. Use the product normally and write down every step that moves money, points, status or identity.
2. For each step ask: what does the server **assume**? Who sent this, how many times, in what order, with which fields?
3. Break one assumption at a time: add a field, skip a step, repeat it, send it from another account.

## Common cases

- **Unsigned webhooks:** a server acts on a message from another service without checking its signature.
- **Mass assignment:** a request accepts extra fields that the user should not control. Look for them in API responses and frontend code.
- **Test helpers in production:** routes built for QA that stay reachable.
- **Counters kept by the client:** a limit stored in a cookie disappears with the cookie.

Test only with accounts you own, on targets you are allowed to test.

## Fix

Verify signatures, take identity from the token, accept only listed fields, keep counters on the server, and keep test code out of production builds.
