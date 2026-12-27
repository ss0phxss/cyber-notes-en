# XSS in JSON

> **Draft.** This page is unfinished in the original; it is translated as written.

Not ready!!!

**JSON-based XSS attacks** are XSS attacks that are exploited through improper handling of JSON on the client/server side. Not always because of JS that interprets JSON, but because of the way JSON strings are injected/combined/interpreted inside HTML or JS code.

The main problem isn't that JSON.parse() interprets code, but that the developer uses bad techniques, like `eval`, `document.write`, innerHTML, or putting JSON inside a `<script>` of the wrong type, and lets malicious code run.

---

#### When does it happen: common scenarios

1. **Embedding JSON directly into HTML by concatenation**
   For example: the server returns a JSON string and the HTML builds a line:

   ```
   <script>var data = {{ raw_json_from_server }};</script>
   ```

   If the raw\_json wasn't passed through a safe `JSON.stringify`, the attacker can include characters that get into the DOM as code.
2. **Using** `eval()` **or** `new Function()` **on a JSON string**
   `JSON.parse()` is relatively safe, but `eval()` runs whatever is in the string, so using it on JSON is dangerous.
3. **JSONP / callback functions**
   JSONP returns JavaScript (not pure JSON). If the callback or the string isn't validated, this is classic XSS.
4. **Embedding inside** `<script>` **tags of an unsuitable type**
   If you put data inside `<script type="text/javascript">` without sanitizing/running `JSON.stringify` on the server, there's a chance of closing the tag and injecting a new script.
5. **Putting JSON into the DOM using innerHTML / document.write**
   Inserting a JSON string directly into innerHTML can interpret tags/events and trigger JS.
6. **Framework/template pitfalls**
   Using templating that inserts values into HTML without escaping (like `{{{ }}}` in Handlebars or using dangerouslySetInnerHTML in React) can allow JSON with HTML/JS fragments that will run.

---

#### A short example (conceptual)

**Vulnerable:**

```
<!-- server embeds raw JSON -->
<script>
  var cfg = { user: "<%= raw_user_input %>" }; // raw_user_input = attacker payload
</script>
```

**Fixed:**

Or on the server side: use `JSON.stringify(user)` to make sure it's properly escaped before embedding inside a `<script>`.

---

#### How to prevent it: practical rules

- **Don't use** `eval()` **on external input.** Always use `JSON.parse()` to decode JSON.
- **When injecting JSON into HTML, use** `JSON.stringify()` **on the server side** and embed it inside `<script type="application/json">`, then read `textContent` and `JSON.parse()` on the client side.
- **Avoid innerHTML/document.write with user data.** Use `textContent` or safe DOM APIs for placement.
- **Don't use JSONP; prefer CORS + fetch + JSON.**
- **Escape / Normalize**: if you have to embed a string inside JS syntax, do proper escaping or use library functions known to be safe.
- **CSP (Content Security Policy)**: an extra layer that prevents running unsigned scripts.
- **Framework safe APIs**: use the framework's built-in features that are enabled for safety (React/Angular/Vue binding safe modes).
- **SAST/DAST testing**: check where JSON is passed directly into HTML/JS.

---

#### Important points to remember

- `JSON.parse()` on its own doesn't run code. The problem comes from the way the string was inserted into HTML/JS, or from using eval.
- The threat surface is wide: even if the source of the JSON is the site's own API, if there's a way for other users to put malicious input there (for example profile fields), it can lead to XSS.
- The safest solution in most cases: *avoid embedding JSON directly as code. Pass it as clean data (textContent / application/json) and then parse.*
