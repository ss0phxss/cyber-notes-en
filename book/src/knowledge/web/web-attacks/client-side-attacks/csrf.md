# CSRF

A Cross-Site Request Forgery attack is one where a trusted user's browser gets dragged into performing an action by sending a request to a server where the user is already identified by tokens or cookies, and the request changes state: deleting data, changing a password, transferring money, for example.

The attacker takes advantage of the fact that the browser automatically sends session cookies/tokens with the request.

### How does it happen?

How it works:

The user logs in to a real site (bank.example) and connects. The browser receives a session cookie.

The user browses to a malicious site (attacker.com) in another tab, or clicks a link that was sent to them.

The malicious page makes the browser send a request to bank.example (GET/POST), for example through an `<img>`, a `<form>` that submits automatically, or `fetch` (depending on CORS).

The browser sends the session cookie along with the request to bank.example, because it's already stored in the browser.

bank.example's server receives what looks to it like a valid request (it comes with a valid session) and performs the action, even though the user never intended it.

### Example (from attacker.com's site)

```
<form action="https://bank.example/transfer" method="POST" id="f">
  <input type="hidden" name="to" value="attacker_acc">
  <input type="hidden" name="amount" value="1000">
</form>
<script>document.getElementById('f').submit();</script>
```

If the user is logged in to bank.example, the request is sent together with the login cookie, and the bank may carry out the transfer.

---

**The truth is that when testing web sites themselves, this attack isn't very useful, for the simple reason that it's a phishing attack. Still, it is recognized as an attack vector.**

---

### When can you find CSRF?

Usually there's a protection called a CSRF TOKEN. It's a string hidden in the HTML of the page we're using, and the token is unique to each user.

Every packet that's sent has to carry that same token; otherwise there's reason to suspect CSRF.

Another protection is REFERER, a field in the packet whose purpose is to identify where requests came from. If requests came from the site's own domain, that makes sense. If not, that's odd.

Of course, sometimes you can intercept the packet and change the REFERER, but that's a different topic.

---

### Exploitation:

Sometimes, even though a CSRF TOKEN exists, it isn't validated or checked. Why? Because it's badly implemented.

What can you do? Try to see whether you can still send a packet with only part of the TOKEN, removing characters from the start or the end. If that works, it can be an attack vector.

Also, if the traffic isn't encrypted, you can intercept a request and copy someone else's TOKEN.

What does that mean? That if we have no other path forward, the attack can always be put to use.

In addition, the Same-Origin Policy (SOP) is a security policy that limits a web page's ability to perform actions across different domains, such as reading information from another page. In other words, the policy prevents reading a response from another domain, but it does not prevent sending a request from another domain, which means SOP does **not** protect against CSRF!

## CORS and WebSocket origins

- **Reflected origin with credentials:** if a server echoes any `Origin` and also sends `Access-Control-Allow-Credentials: true`, any website can read a logged in user's data. A bare `*` is weaker, because browsers do not allow it together with credentials.
- **WebSocket without an origin check:** any site can open a socket as the logged in user (Cross-Site WebSocket Hijacking).

**The difference in one line:** CSRF acts in your name; a bad CORS policy also lets the attacker **read** the answer.

**How to test:** replay a request with `Origin: https://attacker.example` and read the response headers.
