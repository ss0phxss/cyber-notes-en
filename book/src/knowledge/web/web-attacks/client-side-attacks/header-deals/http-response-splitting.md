# HTTP Response Splitting

This is a situation where user input is fed directly into an HTTP header field, or somewhere else in the response, and when line-break signals (CRLF, `\r\n`) aren't filtered, you can insert a line break and then create a new HTTP response or new headers. In other words, "break" one response into two.

Example:

Say there's an endpoint that receives a url parameter and sends it back under Location:

```
GET /redirect?url=whatever_example.com%0d%0a[INJECTED-HEADER]:%20value HTTP/1.1
Host: vulnerable.example.com
User-Agent: Researcher
```

> Note: `%0d%0a` is the URL encoding of the CRLF sequence (Carriage Return + Line Feed), meaning a line break. Here, in place of an exploitable value, I put the tag `[INJECTED-HEADER]`.

As you've probably already figured out, if the server-side code runs something like this, with no character filtering, no regex

```
header("Location: " + url_parameter);
```

then the parameter's value goes straight into the header line. The result can look something like this:

```
HTTP/1.1 302 Found
Location: whatever_example.com
[INJECTED-HEADER]: value
Content-Type: text/html
...
```

In a more extreme case it can even lead to something like this:

```
HTTP/1.1 302 Found
Location: attacker.example.com
Content-Type: text/html

HTTP/1.1 200 OK
Set-Cookie: session=attacker_cookie
Content-Type: text/html

<body>...</body>
```

Another packet, inside the original packet, that contains whatever we want...

---

### How to detect:

Places where user input goes directly into `Location`, `Set-Cookie`, `X-Forwarded-For`, or status lines.

Check whether the library/function that sets the headers prevents CR/LF in values (some platforms throw an error if they detect `r`/`\n\`).

Normalize (decode) before checking, for example also the encodings `%0d`, `%0a`, `\u000d`.

Logs that show unexpected headers or responses that contained more than one header section.

---

### Checklist in Code Review

Does every use of `header()` / `setHeader()` receive controlled input?

Is user input added to Location, Set-Cookie or the status line? If so, is there a whitelist/validation?

Are there checks against `\r`/`\n`/encoded variants (e.g., `%0d`, `%0a`, `\u000d`)?

Are the server/proxy/WAF kept up to date and prevent unsafe interpretation?

Is there monitoring for malformed responses or suspicious header changes?
