# Related Terms

What is CORS?

A method that lets sites control which other sites can access their information through the browser.

While browsing, the browser blocks access to resources from other sites for security reasons. This is called the same origin policy. For example, if I'm on Facebook, the browser won't let JS running on the page read information from another site that I have open right now without permission.

When the browser wants to request information from another site (cross-origin), it sends a special request called a preflight request, which is basically an OPTIONS request that checks with the site whether it allows requests to be sent to it.

For example - Access-Control-Allow-Origin: https://mytrusteddomain.com

Only sites coming from this domain are allowed to access the resources.

If it's configured differently, or not configured at all, any website can access this information, which can lead to theft of tickets and cookies.

Without CORS the browser won't allow reading between different domains. This can be very useful, but if it's not implemented properly - it can cause more trouble!

Access-Control-Allow-Origin: \* (very badddd)

If it's absent - good, if it's configured correctly - also good, but if it's there and not configured correctly - most severe.

---

What is INPUT VALIDATION and why is it so important?

User input validation is an essential check whose purpose is to make sure the input received is in the right format, in the expected range, and can't be dangerous.

If validation isn't performed - the input can be exploited for attacks like SQLi, XSS and a ton more…

How is validation performed:

- Checking the input type (number, string, etc.)
- Checking the maximum length
- Using regex for a specific format
- Checking input on the server side and not the client side (not with JS, because it can be intercepted with burp)
- Blocking the use of special characters
- Black or whitelists

Functions that receive unfiltered input:

If a function in the code receives unfiltered input, disaster can happen.

Just kidding, it's important to pay attention to where the user's input shows up: is escaping or encoding performed on it? Is it returned in HTML? Does it lead to changes on the server? In the DB?

What is escaping?

Replacing dangerous characters with safe characters, so the input isn't interpreted as code:

`<script>alert(1)</script>`

`&lt;script&gt;alert(1)&lt;/script&gt;`

What is encoding?

Converting text to another format that suits a certain protocol or context, in order to preserve information and send it safely:

![Encoding example](../../../assets/c7055971e2c8.png)

---

### Memory management problems

Many times, especially when code is written in a low-level language, memory management may not be handled properly, which leads to the possibility of memory exploitation:

- Are dangerous functions used, like strcpy?
- Is dynamic memory managed properly?
- Is there potential for common vulnerabilities?
- Are there memory protections like ASLR, DEP, canaries and more?

---

### obfuscated JS:

Many times, when you run into JS code that looks unclear, it's most likely obfuscation, and there are special tools for that, such as UnPacker, that perform deobfuscation…

![Deobfuscation example](../../../assets/9303df1da5dd.png)

[![Logo](../../../assets/5eeeaa1b4d7d.ico)UnPackermatthewfl.com](https://matthewfl.com/unPacker.html)

---

### Security mechanisms for applications and websites:

A WAF, or Web Application Firewall, is a FW whose purpose is to protect the space between client and server. It helps protect the application from common attacks, such as XSS, SQL and more.

The WAF works in the following way:

One - PRE PROCESSOR decides whether the traffic can continue on and reach the server.

Two - NORMALIZATION normalization of the user's input. (It knows how to do encoding, character conversion and more).

Three - VALIDATION examining the input according to policies (the policies split into positive and negative policies. Positive ones reject all input unless it's recognized as good, negative ones allow all input unless it's recognized as bad).

---

### Common programming languages:

JAVASCRIPT - a language used both in the frontend and in the backend with [node.js](http://node.js). It's a dynamic language, with lots of use of the DOM, and it's important to know that JS files in the frontend are exposed to the user. Used in code injection.

PYTHON - an automation language, usually seen through FLASK.

PHP - an old server-side language, open source, in which many vulnerabilities have been found. Used in wordpress and other common platforms…

JAVA - known mainly in ANDROID environments and large systems.

C# (.NET) - Microsoft's language, common in exploitation targeting organizations. Integrates well with windows.

GO - a relatively new language for server-side development and information security, a lot of tools have been written in it recently, fast compilation and efficient code, less prone to memory vulnerabilities.
