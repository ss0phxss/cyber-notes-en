# Open Redirect

An endpoint that accepts an external URL (for example a `next`/`redirect` parameter) and performs a redirect to it without sufficient validation, so a user can be led to a malicious external site.

```
https://example.com/login?next=https://attacker.com/malicious
```

This is how it looks on the server side:

```
redirect_to(request.GET['next'])
```

More examples where Open Redirect shows up:

```
https://site.com/login?ReturnURL=https%3A%2F%2Fsite.com%2Fmy-account

https://site.com/form-complete?return=%2Fcompleted

https://site.com/api/v2/redirect?url=https%3A%2F%2Fsite.com%2F404
```

[GitHub - danielmiessler/SecLists: SecLists is the security tester's companion. It's a collection of multiple types of lists used during security assessments, collected in one place. List types include usernames, passwords, URLs, sensitive data patterns, fuzzing payloads, web shells, and many more.](https://github.com/danielmiessler/SecLists)

---

### Okay so: step by step, how to find Open Redirect:

**Step one - identify an entry point**

Look for parameters in the URL that are handled as a redirect: common names: `return`, `next`, `url`, `redirect`, `continue`.

Find a page or action that performs a redirect (for example after login or after completing a form).

**Step two - initial test**

Check whether the parameter already contains an encoded URL like `https%3A%2F%2Fsite.com%2Fmy-account` (that means the application expects a full URL).

Replace the encoded address with a different address (for example `https%3A%2F%2Fattacker.com`) — if the redirect works and the user is sent to the new destination - an open redirect has been identified.

**Step three - secondary test**

If the parameter looks like an encoded path (`%2Fcompleted`), replace it with a full (encoded) URL.

If that doesn't trigger a redirect to an external address, we'll try the authentication syntax method.

***What is it?***

The idea behind the authentication syntax method is that browsers interpret addresses of the form `https://username@host` so that what comes after the `@` is the host.

If the server builds `https://site.com` + `<param>`, you can send `@attacker.com` as the parameter. The result is that in the user's eyes the domain looks like `site.com` but the browser actually makes a request to `attacker.com`.

For example

GET request:

`GET /form-complete?return=%40attacker-website.com`

The server does:

`res.redirect('https://site.com' + redirectPath)`

The Location that's returned:

`https://site.com@attacker-website.com`

The browser will make a request to `attacker-website.com` - taadaam. A phishing attack is possible

**Why it works:** the `@` separates userinfo from the host in URL logic; if the server concatenates strings without validation, the user doesn't notice that the redirect is to a malicious domain.

**Step four - bypassing defenses**

> Before every attempt it's worth decoding (`decodeURIComponent`) the value to understand what the server actually receives.

**Includes domain (a check that only looks for** `site.com`**)**

If the server checks whether the string contains `site.com`, send an external address in which `site.com` appears as a query part:

<!-- The source ends here with no example. -->

The server will see `site.com` inside the string, but the actual destination is `attacker-website.com`.

**Starts with domain (a check whether it starts with site.com)**

If the server rejects values that don't start with `https://site.com`, we'll use the `@` trick:

<!-- The source ends here with no example. -->

The value starts with `https://site.com` but in practice leads to `attacker-website.com`.

**Blacklist of** `http://` **or** `https://` **only**

If the exact string `http://`/`https://` is filtered, you can try adding an extra slash:

<!-- The source ends here with no example. -->

Depending on the server's parser/normalization, this can get past the filter and be interpreted as an external destination
