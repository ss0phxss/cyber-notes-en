# How to: Code Analysis

*Originally published on Medium: [RoadMap: Source Code Analysis — White Box](https://medium.com/@shwajsophia/roadmap-source-code-analysis-white-box-6ed3a8dcbb3e)*

Soooooo — here is a secure code analysis roadmap, it could be short, but probably is going to be long, so sorry not sorry :)

![](../../assets/4e5494c14172.jpg)

literally me rn

### 1- Undestanding the environment:

First part is getting familiar with the code and the whole environment.

- Are we talking about a web app, API, microservice, mobile app, or else
- What is the language that the code is written in — python , PHP, C# or node.js?
- Are there libraries and frameworks that are being used? What are they? Django/Flask/Express etc…
- What is the idea behind the code and what is it’s purpose?

Organized workflow:

- Check the environment and prioritizing…
- Start from main or app
- Move to routes one by one
- API endpoints
- Check models
- Review HTML templates (XSS, etc…)
- Search for vulnerable libraries
- Look for dangerous functions (exec, eval, etc…)

### 2- Developer mistakes:

- Are there any developer’s comments in the code?
- Exposed credentials in the code?

- Is there a documented GIT history? Any .env files exposed?
- API keys being just stored in the code?

- DEBUG mode on — shows full traces, like source code, env variables, session data and even secret keys stored in the memory…
- Sensitive data saved in URLs or packets that can be exploited in phishing or taken from log files (cookies, tokens, passwds, PII…)

- Error messages, that are too verbose and can be seen by users.

### 3- Authentication:

This part is usually the most vulnerable part of the code and one of the most vital parts of it, so it is important to look for specific patterns that can allow exploitation later on.

- Is there a login function and how is it implemented?
- Is it using a valid function to verify credentials? How is the password checked?

- Storage of passwords: Are passwords stored as hashes?
- Is the hashing algoritm legit? (bcrypt/pbkd2/argon2…)
- Can I access special routes without being authenticated? Is there a possibility that an unauthenticated user, without a session can access it?

In this exapmle no check is required to access a data from /dashboard, which can lead to IDORs. A secure version includes a wrapper that checks for a token or authenticated identuty (flask\_login for example):

Are tokens (JWT, sessions) validated correctly?

- If the tokens aren’t validated correctly, they can be exploited by forging of the token, usage of expired tokens, etc…
- Is the token verified by a server? (Signature check)
- Is the secret key strong? (Not Aa1234)
  Is it encrypted?
- Are those clames validated: exp, iss, aud…?

Session management — session created when a user logs in and the server stored session ID to identify the user (cookies usualy)

- Are cookies marked as HttpOnly? (protectin from JS XSS)
- Are cookies secure with HTTPS?
- Is SameSite=strict used to protect from CSRF?
- Is session expirable (max\_age, expires…)?
- How are old (unrelatable) sessions managed (on logout, etc…)?

CSRF prevention

- Are there anti-CSRF tokens in forms or headers (csrf\_token, X-CSRF-TOken) and is it validated by the backend?
- Are SameSite cookies used?
- Is there a CSRF prevention wrapper?
- Are CORS being used?

Is it possible to bypass login logic?

- Is the password checked?
- What happens if the weird values, or none is submited?
- Is there a difference in a server’s responce that allows enumeration (no username with nickname X, wrong password, etc…)?
- Is the user autenticated by a backend or by a JavaScript in the fronted?

Brute-Force protection

- Can i keep guessing passwords forever? Is there an attempt check?
- Are there rate limit, lockout or CAPTCHA?

SQLi protection

- Is the authentication being processed by an SQL?
- If so, is the user’s input inserted directly into the SQL query?

MFA

- Is MFA being used?
- Is it possible to escape or skip MFA?

### 4- Input Validation

A process of ensuring that any data from a user is expected, safe and in the correct format.
What attacks input validation can prevent: SQLi, XSS, command injection, Path traversal, SSRF, etc…

Red Flags:

- Validation only from the frontend (bypassed by [Burp](../../core-skills/tools/burp-suite.md))
- Only checking length or type of string
- Rellying on blacklists (filtering out stuff like `<script>`)

So, what to check:

- Are the inputs validated from the frontend or a backend?
- Are inputs a sanitized before reaching the backend (escaping and encoding)?
- Is there a validation by regex (for example for emails)?
- Is any user input being reflected in queries, HTML, URLs or file pathhs?

Good example:

### 5- HTTP Methods

- Are routes accepting too many HTTP methods for no reason? (GET, POST, DELETE, PUT, etc…)
- Are methods being set exclusively for each route? (If no method param, it defaults as GET)
- Is the GET method used for state-changing logic (can change data)?

- Is there a user validation per method?
- Are unexpected methods being checked and prevented (405)?
- Is there any CSRF, authentication, route restrictions?
- What happens if a method being switched? (Not static, but yet)

### 6- Output of a user

- Is the user’s input being rendered to a user’s HTML?
- Is encoding being used where needed?
- Is escaping used in the output?

### 7- File Handling

- How are files being processed and where stored?
- Is the file type checked?
- Is there path sanitization (../../../)?
- Are there authorization checks?
- Are the files executed?

Red Flags:

- Uploads are stored in the root (/static/uploads)
- Files written raw

### 8- Business Logic Flaws

Business logic flaw is not a technical vulnerability, like XSS or SQLi, but more like broken algoritm, for example if the user can add 10 items to a cart, remove 9, pay for 1, but still get 10…

- Is the logic being checked by frontend or a backend?
- Can some steps be skippable (like bypassing email verification ar a multi step signup)?
- Can user use something multiple times (discount or a code)?
- Can user abuse a flaw by changing parameters?

### 9- IDORs

An IDOR occurs when a user is allowed to access or manipulate data by referencing a direct identifier (id, filename, token, etc) without authorization.

- Are incremental guessable IDs being exposed? (1, 2, 3….)
- Is there a permission check in the function?

Where IDORs hide:

- URL params (`/profile/<id>`)
- query strings (/edit?file\_id=123)
- form imputs (<input type=”hidden” name=”user\_id”>)
- API routes (/api/posts/12/comment)

### 10- Third Party Libraries

- The main problem in those are vulnerable libraries that can even allow RCEs due to unsafe functions like exec
- Typosquatting —package name typos can be exploited (it really happens… crazy)

![](../../assets/8733ae025fac.png)

vulnerable packages — by chatgpt

### 10- APIs

\*In API, the endpoint is an API that performs a specific function (like GET /api/users/123)

- Is the endpoint protected by authentication?
- Are permissions checked when calling an endpoint?
- What data is being returned by the endpoint?
- Is filtering server or client side?
- Is there an input validation?
- IDORs?
- Is there a rate limit?
- Are there undocumented or admin-only API endpoints?
- Can hidden APIs be accessed via URL?

### 11- Memory Management

- If the code written in low level language, is it using any memory management functions?
- Are the functions safe for usage (strcpy)?
- Are the memory management functions being used correctly (freeing dynamic memory, correct buffers, etc…)?
- Any ASLR, DEP, canaries or else used?
- Check for : Buff overflow, Use after free, Memory leaks, Double Free, Dangling Pointer, Format string vuln…
