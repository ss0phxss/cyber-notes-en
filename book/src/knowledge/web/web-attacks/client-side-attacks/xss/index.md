# XSS

> **Draft.** This page is unfinished in the original; it is translated as written.

### Cross Site Scripting

A Cross Site Scripting attack is among the most common and useful attacks that exist today. The attack lets you slip commands into a WEB interface. XSS splits into three types (I'll expand on the third one later):

REFLECTED: a type of attack carried out on the client side. By editing an HTTP packet we can see the server's response in real time, and it affects only us.

![Reflected XSS](../../../../../assets/a93c3897a266.png)

STORED: a type of attack where you slip a command into an interface that allows interaction with other users (for example a comments field), and so, the moment of interaction, whether it's just viewing or clicking some button, the script will run. Meaning the script is saved in the DB.

![Stored XSS](../../../../../assets/543534f68efc.png)

---

### How do you approach XSS?

First of all, it's important to understand what we're **targeting**, whether it's a link, a comments box, or any place to enter input.

After that, we watch how it interacts with legitimate requests, how they're rendered, how it's processed on the server side, where it shows up. Do HTML or JAVASCRIPT interact in some way with the variable/input we entered?

The default of an XSS attack is:

\*An HREF attribute, which shows up every now and then in JAVASCRIPT scripts, always allows inserting a URL link, or JS code, such as: javascript:alert(hello).

---

### DOM XSS:

A type of XSS attack whose goal is to directly affect the DOM files of the site. How does that happen? By entering input that is usually processed by a script or source in the JS programming language. What does that mean and how do I do it?

The start is simple: we enter any input and try to see, inside the "developers tool" that every browser has, how our input shows up inside the site's HTML file or JS file. Once we see how it's processed, we'll know how to bypass it.

For example:

![](../../../../../assets/787b1d6b749f.png)

Here we entered HELLO and saw where it's rendered on the site. Now that we've seen it's inside a script section, we can bypass it by "exiting" that script.

![](../../../../../assets/d275f69cf9bd.png)

That's how we got out of the "input box" in order to run a script.

In addition, you can play with variables. If we spot a script inside the HTML in the DOM, we'll know we can play with it. You can define variables anywhere you have the ability to enter input, even the URL.

![](../../../../../assets/54a7c008d377.png)

Here we have a script in the HTML, and inside it a variable called storeid is processed. If we find where to define it and slip our payload into it, we can exploit this script to run a script of our own.

![](../../../../../assets/958357246b0b.png)

Specifically in this case we managed to slip the variable definition into the URL, but it's also possible from a search field, and basically anything like that. The most important thing is to know your way around HTML code and JS code.

---

XSS IN JSON...:

<!-- The source ends here with no example. -->

---

### Exploiting XSS:

Payloads of the following kind are usually the "final" exploitation of the vulnerability.

Basically, wherever we managed to slip in a basic XSS attack, we can also slip in something more significant. It can range from stealing information and cookies to "breaking" a server.

![](../../../../../assets/753c919d2dfd.png)

For example:

We found an application that doesn't validate input in an area where users can talk to each other. If we can perform a basic XSS on this message box, we can exploit the vulnerability and make a user perform actions without knowing it. What does that mean?

The innocent user who receives a not-so-innocent message from us will, without being aware of it, send us their cookies. How can that happen?

![](../../../../../assets/d4f3682b6ef5.png)

In the following script, which we send in the message box to our victim user, there's a command called FETCH, whose purpose is to send HTTP packets using JS.

In the script we sent, we made the user access an address whose parameters actually make the user himself send his cookies to every other user.

CHEAT SHEET:

<!-- The source ends here with no example. -->

## Testing where your input lands

Send a harmless marker in every parameter, then search the response source for it. Look at **where** it landed (HTML, attribute, JavaScript string, URL), because that decides what you need to break out of.

Say only what you proved: "code runs in the victim's browser as that site". Do not claim cookie theft unless you showed it, because an `HttpOnly` cookie cannot be read by scripts.

**Fix:** encode for the exact context and do not build scripts from input.
