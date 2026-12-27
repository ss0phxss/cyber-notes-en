# Race Condition

A race problem happens when correct behavior requires an order of execution (e.g. check → action), and between those two operations parallel requests come in and interfere with each other.

For example: two transfer requests at the same time that both manage to read the account balance before either of them updates it, and then two charges are made (double-spend).

This happens when the server/DB doesn't enforce atomicity/ordering: checks that happen before an action (TOCTOU, time-of-check to time-of-use) are open to exploitation

![](../../../../assets/2d85020b15a3.png)

The idea is to send several state-changing requests ("buy", "transfer", "reserve") in parallel to try to exploit a lack of atomicity on the server. If the server doesn't handle atomicity/locks, parallel requests may create an undesired state (double-spend, duplicate orders, etc.).

### What is atomicity anyway...

<!-- The source has this heading with no text under it. -->

> [Burp Suite 2023.9](https://portswigger.net/burp/releases#professional) adds powerful new capabilities to [Burp](../../../../core-skills/tools/burp-suite.md) Repeater that enable you to easily send a group of parallel requests in a way that greatly reduces the impact of one of these factors, namely network jitter. Burp automatically adjusts the technique it uses to suit the HTTP version supported by the server

---

### Work steps in Burp:

Identify the state-changing request (POST/PUT) that's responsible for the critical action.

Make sure all the requests include the same state/parameters (including a CSRF token if required).

Use Turbo Intruder (or regular Intruder if needed) to send **many requests at the same time**.

Watch the responses and check whether the state on the server changed in an unexpected way (check the DB/state after the attack).

Try again with different parameters/configurations until you find the condition that produces the race.

---

### Step-by-step breakdown (I was just bored so here you go)

1) Capturing the relevant request

When browsing the lab environment, perform the regular action (for example "buy item" / "transfer money") while Burp's Proxy is enabled.

In Proxy → HTTP history, find the POST/PUT request that produces the change.

Check whether the request includes: a session cookie, a CSRF token, important parameters (item id, amount, etc.).

2) Preparation - deciding the input that will be sent

Make sure there's a request with a valid token. If there's a CSRF token embedded in the form, you need to secure it in the request you send in parallel. Options:

The simplest for a lab: take the request as it is (including the token) and send it in parallel (all the requests will use the same token).

If the server requires a per-request token: write a Macro/Session rule in Burp to pull a fresh token before each request, or use Turbo Intruder to generate a token for each request (I'll explain later).

3) Choosing between Intruder and Turbo Intruder

**The standard Burp Intruder**: can work, you choose a suitable Attack type (Battering ram to send the same payload over and over). Limitations: limited rate, hard to achieve very high pressure.

**The advanced Turbo Intruder**: highly recommended for race conditions, programmed to send many parallel requests (from the PortSwigger platform). It uses a python-like script to define concurrency and an exact request body.

4) Using Intruder (quick)

Right-click on the request → **Send to Intruder**.

Then Intruder → Positions: remove all unnecessary "positions" and leave only the whole request as a constant (if you want to send identical requests).

Attack type: **Battering ram** (sends the same payload every time).

Payloads → add a single payload (or more as needed).

Then Options → Threads: set a high number of threads (for example 20-50), which increases the concurrency of the requests.

And choose Start attack → wait, and pay attention to the HTTP status/response length/differences.

> Downside: Intruder is limited in the free versions of Burp; Turbo Intruder works better.

5) Using Turbo Intruder (recommended)

Install the Turbo Intruder extension (if it isn't installed).

Right-click on the request → **Send to Turbo Intruder**.

A script editor will open. The typical run in Turbo Intruder is to copy the request as a template and write a loop that sends N requests in parallel

A basic example script:

<!-- The source ends here with no example. -->

Tune the number of launches (`for i in range(200)`) and `engine.start(...)` according to the capacity, give or take. PortSwigger recommends Turbo scripts for a huge number of requests.

**Important:** if there's a CSRF token that changes on every request, you need to write logic in the script that does a GET to the form, parses out the token, and then sends the POST across several parallel threads. It's more complex but possible.

6) What to look for to tell we succeeded?

Different responses: some of the requests return 200 and others 500/409/other — points to an inconsistent state.

A difference in response size or body message (e.g., "success" vs "insufficient stock").

Changes in state: after the attack we run a query/action that reads the state (for example: check stock, balance, number of orders).

If we found that the balance dropped twice or the number of orders is larger than expected, that's a success.

Searching the UI/History files: whether two orders were created instead of one, or whether an item was sold twice.

---

### Tips

**Keep token/cookie continuity**: all the requests we want to be identical must include the same cookie/session.

**Start with low levels of concurrency** and increase gradually.

**Documentation**: save the Intruder/Turbo responses to compare.

**Use the log/DB**: some applications detect the exploit and show signs.

**Check encoding**: make sure the body is identical (Content-Length etc.), Turbo Intruder will send exactly what we ask for.
