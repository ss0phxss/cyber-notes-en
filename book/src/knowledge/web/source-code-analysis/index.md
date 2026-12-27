# Source Code Analysis

In this section I focus mainly on techniques and things worth knowing before you start reading source code.

First of all, let's understand from the start -

---

### What is source code analysis?

Source code analysis is scanning and checking the code in order to find weaknesses and mistakes in it. The way we approach source code analysis is different from the way QA approaches it.

The goal of a security and vulnerability researcher is to find security holes in the code by identifying problems that could lead to potential exploitation of the system.

The goal of a QA person is to make sure the system works properly and that the code doesn't contain bugs, errors or functional problems. They make sure the system works according to the defined requirements.

So let's dig in.

First, there's a division in the approach to source code analysis: the techniques split into two, and usually they work together.

SAST (Static App Security Testing) analyzing code statically, without running it

DAST (Dynamic App Security Testing) analyzing code dynamically, at runtime

Tools that allow automated static code analysis - checkmarx, sonarqube.

Tools that allow analyzing code while it runs – OWASP ZAP, burpsuite.

Static code analysis requires us to go over the code, line by line, and find vulnerabilities in it, from memory management problems to validation of characters in a specific input.

Dynamic code analysis already looks more like a penetration test, where we try to find as many vulnerabilities as we can through the interaction with the user, see how the system reacts to the different data it receives and the different actions that are performed.

The link to my roadmap:

*Originally published on Medium: [RoadMap: Source Code Analysis — White Box](https://medium.com/@shwajsophia/roadmap-source-code-analysis-white-box-6ed3a8dcbb3e)*

Roadmaps

In this part I'll mostly refer to static testing!!!!

So first, let's understand what code is supposed to look like and what it's supposed to be made of.

---

Code is usually made of several "layers". Their purpose is to put together an application and make it accessible in a convenient way. Of course, many times it won't be like this in practice, but it's important to understand the division.

### 1 – Logic –

The part of the code responsible for calculating and performing operations.

An example of code in this part:
<!-- The source ends here with no example. -->

The main goal when testing this part is to find problems like calculations that don't meet the conditions, and input validation (for example, that an input must be from 0 to 100 and nothing different from that).

### 2 – The UX/UI –

The interactive code that connects the system to the user.

An example of code in this part:
<!-- The source ends here with no example. -->

In this part we look for places where invalid or unfiltered input can be entered, whether there's validation, protection against CSRF, XSS, character validation and more.

### 3 – Data management –

The part of the code responsible for interacting with sources of information, like databases, APIs, files, services, other systems and more.

Most of the problems here are definitely about the way the server talks to external services like a DB or an API. You can follow the types of API in use and the SQL queries: is there a way for a user to interact with these services maliciously?

### 4 – Code security –

The part responsible for the security of the information in the code, whether it's functions responsible for encryption, or user authentication, or input validation.

The way the user's information is stored in the application is very important: are the passwords stored encrypted? Are there strong authentication mechanisms? Is CAPTCHA or MFA used? Is everything authenticated properly?

### 6 – Memory management –

This part isn't always relevant, but it's important to know it, because when the application interacts directly with memory, there's a risk of exploiting it through BUFFER OVERFLOW or information leakage, so it's important to go over commands like malloc and the like.

---

### What do we pay attention to and what questions do we ask along the way:

**User input –** It's important to look at all the interactions between the user and the system, including forms, URL parameters, cookies, the ability to send messages and more.

We look there for: are inputs filtered and checked (number of characters, special characters and more)?

Is the input that the user enters processed by a JS script or a URL, or anything else possible? We want to know whether this interaction can cause the user to make changes.

**External services –** Is there connectivity to databases or to some API? Can this interaction be dangerous, is it controlled?

**System commands –** Many times there are system commands in the code that can endanger the system itself, because of the ability to perform command injection, as in an OS INJECTION attack, so it's important to make sure that the system commands that exist don't somehow communicate with the user.

Error handling – Sometimes, when there's a system error or an error during execution, the user can see the error output, which can be useful for reconnaissance.

**Sensitive data –** Sometimes the code can have details embedded in it, like comments or even passwords. In addition, it's important to pay attention to how users' data is managed: is it encrypted, is there involvement of a database/files of one kind or another?

**Permission and access management –** Are there places in the code that allow access to resources without authentication or proper permissions? Is it possible to perform IDOR?

**Application protection –** Do protections exist on the code? Protections against XSS, protections against CSRF, such as tokens, such as the referrer field and more... Is there proper cookie management (httponly, secure), is the communication encrypted with HTTPS or not?

## Secrets in the wrong place

Look for these in the source, the frontend JavaScript and the files the server hands out:

- **Keys and passwords written in the code.** Anyone with the code has them.
- **Server settings files served as static files** (such as `appsettings.json` in .NET), which can hold connection strings and signing keys.
- **API keys inside frontend JavaScript.** Anyone who opens developer tools can read them.
- **Third party components installed without authentication.**

**Why a secret in code is serious:** it lives in git, on laptops, with contractors and former staff. It is shared, so nothing tells you who used it, and revoking it needs a deploy.
