# Secure Input&Output

## Input validation (server-side)

What is it??
Checking and filtering every input that arrives from the client, on the server side: type, length, format and content. The goal is not to trust the browser, for the simple reason that everything the client sends can be malicious.

(Node.js/Express code)

```
// receives username and age
app.post('/submit', (req, res) => {
  const username = req.body.username;
  const age = Number(req.body.age);
  if (typeof username !== 'string' || username.length < 3 || username.length > 30) {
    return res.status(400).send('Invalid username');
  }
  if (!Number.isInteger(age) || age < 0 || age > 120) {
    return res.status(400).send('Invalid age');
  }
  // continue with safe processing
});
```

What is it needed for:
It prevents a long list of problems: SQL injection, XSS, overflow, broken logic (for example an invalid userId), requests that put load on the system. It's the first stage of defense.

Bypass:
Sending input in unexpected forms: extremely long strings, alternative encodings (UTF-8/UTF-16), invisible characters, JSON/parameter pollution (the same parameter several times), double encoding, binary payloads.

Example:
A field that is expected to be an ID can receive the string `"../../etc/passwd"`, or JSON instead of a number - that's an attempt to change the logic. The defense: enforce the type and normalization before use.

## Context-aware output encoding/escaping

What is it?
When you want to take content from a user, you need to escape/encode the untrusted input according to the context where it will appear: inside the HTML body, inside tag attributes, inside inline JavaScript, inside CSS, or inside a URL. Each context requires different escaping.

An example that shows the difference (HTML body vs. attribute)
<!-- The source ends here with no example. -->

What is it needed for
It prevents different types of XSS: the same input can be safe in one context and dangerous in another.

Bypass:
Look for places where escaping was done incorrectly, or where escaping for one context was applied in place of another (for example, escaping like HTML instead of JS). Using innerHTML instead of plain text in the browser is also an opportunity.

## URL/URI encoding

What is it
Encoding characters in UTF-8 so that data can be put safely inside a query string or path. In the browser this is encodeURIComponent; on the server side you need to decode and verify.

Example:
<!-- The source ends here with no example. -->

What is it needed for?
It prevents breaking the URL structure, unwanted movement between paths, and the ability to inject characters that make server-side logic harder.

Bypass:
Doing double-encoding or sending characters in a different notation (UTF variations) to get around checks.

[![Logo](../../../assets/0e31647005ab.png)HTML URL Encoding ReferenceW3Schools](https://www.w3schools.com/tags/ref_urlencode.ASP)

## HTML escaping

What is it
Replacing special characters (<, >, &, ", ') with HTML entities so that the text is displayed instead of being executed as HTML/JS.

Example:

input: `<script>alert(1)</script>`
HTML escaped: `&lt;script&gt;alert(1)&lt;/script&gt;`
In the browser this is displayed as a string and does not run.

What is it needed for?
It prevents reflected/stored XSS when displaying text that came from the user inside the HTML body.

Bypass:
Use event handlers inside attributes, or places where no escaping is done (for example innerHTML or old templates).
Different encodings (UTF-7, in the past) were also used to bypass escaped layers.

[![Logo](../../../assets/0b71074259b5.png)Html Escape/Unescape - W3cubToolstools.w3cub.com](https://tools.w3cub.com/html-escape-unescape)

[![Logo](../../../assets/7cfc948292fc.png)Bypass XSS filter using HTML EscapeMedium](https://medium.com/@adonkidz7/bypass-xss-filter-using-html-escape-f2e06bebc8c3)

## Attribute escaping

What is it?
Escaping data that goes into tag attributes. You need to escape quotes, control characters and characters that might break out of the attribute and run as JS (onmouseover etc.).

Example
<!-- The source ends here with no example. -->

What is it needed for
So that it's not possible to insert a `"` or `'` that would close the attribute and cause JS to run inside that same tag.

Bypass:
Put in characters that disrupt the attribute and then add `onclick="…"` or `onmouseover` to run code.

## JavaScript encoding

What is it
Encoding/embedding data inside JavaScript code so that the data doesn't turn into code that can be executed. Use JSON.stringify when inserting data into JS instead of building strings by hand. The main point: don't put unauthorized JS into a JS file without encoding.

Secure example:
<!-- The source ends here with no example. -->

Insecure example (inline, with concatenation):
<!-- The source ends here with no example. -->

What is it needed for
To pass data from the server to the browser without allowing JS sent by an attacker to run. JSON-encoding makes sure the values are represented as strings/numbers and not as code.

Bypass:
Look for places where developers do string concatenation and create inline JS with user input.
They will try to insert `"); alert(1); ("` or to break JSON out of its context with dangerous characters.

## CSS escaping / validation

What is it:
Preventing user input from being inserted directly into CSS fragments (style attribute, style block) without checking. CSS can contain functions that execute things (URL() can pull in a resource), so inserting data into a style requires escaping or a whitelist.

A problematic example:
<!-- The source ends here with no example. -->

If USER\_INPUT contains `javascript:…` or a malicious path, that's a problem.

What is it needed for:
To prevent information disclosure through CSS or abuse of CSS features to perform exfiltration or gain an advantage (for example using: url(data:…)).

Bypass:
Sending values that get exploited in CSS functions (url, expression - in old versions of IE) or trying to insert characters that break the string.

## Canonicalization / normalization

What is it??
The process of unifying the representation of the input into a "normal" form before checking it: converting Unicode composed/decomposed to a uniform form, removing double encodings, converting different representations of the same character.

Example:
A Hebrew letter with niqqud (vowel marks) can be represented in two different forms in Unicode;
normalization (NFC/NFD) unifies the representation.

What is it needed for:
So that checking systems don't miss evasion characters that appear in their non-standard form.
Without normalization, an attacker can feed in a character that looks like 'a' but is different in code, to get around blocked names.

Bypass:
alternate Unicode code points, zero-width characters, homograph attacks (characters that look similar), double-encoding.
