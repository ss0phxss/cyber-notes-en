# INTRO

What is the WWW? A whole world of internet and beyond. Its job is to give us access to information, but that access doesn't end well when it lands in the hands of someone unauthorized.

What even is the WEB? It's a term that basically refers to the internet. It describes the system of linked resources: websites, pages, content, applications and more that we reach through browsers like GOOGLE and protocols like HTTP/HTTPS.

During many tests you can come into contact with the WEB and exploit it using HTTP requests. What's that? Let's go through all of it!

What is the WWW made of?

Websites – digital pages that are accessible through browsers. Sites can hold different kinds of content, and usually the site itself sits on some server that serves it.

Applications – software that gives a service to the user, like streaming videos and so on...

Browsers – software that lets you display content on the internet.

Servers – machines that host the websites and provide services to the clients that communicate with the site.

URL – unique addresses that give you the way to reach a specific resource.

Protocols – HTTPS/HTTP are protocols that make alllllllll of what I described above possible.

---

### HTTP

A communication protocol whose purpose is to transfer hypertext, meaning to carry requests and responses and display the content on our screen. This is the main way our internet communicates. HTTP was developed by Tim Berners-Lee and it supports the HTML data type (hyper text markup language).

![](../../assets/3f29698e69af.png)

The moment we want to reach a certain site, while we type the URL into the field, the browser sends an HTTP request to the server where the site lives (the server's address is basically the URL we typed earlier). The site returns its content in response.

---

### HTTPS

HTTP is an excellent solution for communication between elements, but on its own it isn't secure at all. It travels over the medium and anyone can look at the packets, because it isn't encrypted. When is that dangerous? When we want to log in to our account and send an HTTP request that includes the username and password: that gets exposed to anyone listening to the traffic. What's the solution? HTTPS!

![](../../assets/83b3c88259c4.png)

HTTPS is an encrypted version of HTTP. It works the regular way, but rides on top of SSL/TLS, which is what makes it encrypted. We'll talk about TLS/SSL at length later; what matters right now is that it works with a "three way handshake" that allows an encryption key to be exchanged between server and client, which turns the traffic into something encrypted and understandable only to the legitimate parties.

How does it work?

Step one – the client sends the server a request to connect over HTTPS.

Step two – the server sends the client its public encryption key in response.

Step three – the client uses the public key to encrypt a secret key, sends it to the server, and that's how encrypted communication begins.

---

### URL

The address of a site is a very important part that's worth knowing before we move on.

So first of all, it's important to understand, for later too, the term URI (uniform resource identifier). Its purpose is to be an identifier for some resource. It isn't necessarily the physical location of a resource, just the way to identify it among others. The URI splits into two types:

The URN (uniform resource name) – a name-based identifier of a resource, without defining its exact location. Basically like our ID card: a kind of unique name for some item, whether it's an RFC (a protocol identifier) or an ISBN (a book identifier).

The URL (uniform resource locator) – identifies a resource by its exact location. Basically like how we humans are identified by our home address. The URL lets clients reach it when needed. As you've already understood, this is the address of websites on the WWW.

What is a URL made of?

<https://www.book.sophiastore.com:443/path/to/page?guery=121>

Here's the link to my site! But wait, what does all of this mean?...

Protocol – HTTP/HTTPS is the way we communicate with the site.

Domain – [www.sophiastore.com](http://www.sophiastore.com) is our main domain, the name of the server that holds the resource.

Subdomain – book, this is the part that usually comes before the domain itself. It's part of the main domain and represents a certain area or service under it.

Port – 443, usually we won't run into it on the internet, but on an internal network it can show up. It's the number the server listens on for the client.

Path – path/to/page is the exact location of the resource we'd like to get.

Query – query=121 is the parameter sent to the server to get certain information. It won't always appear.

---

### What happens from the moment you enter an address in the URL bar until you reach the site itself?

So as a regular user, I don't really think about what happens when I type the link to a specific site into Google, but it's important to understand what happens behind the scenes, to know how it all works:

1 - Typing a link into a browser field, like Google.

2 - Translating the link into an IP address that will lead us to the server that has the WEB interface for the user, using DNS. First the browser checks in the cache whether a mapping between the link and an address already exists.

3 - If not, it performs a DNS lookup. The DNS server does the translation in several steps, according to the components of the address.

4 - Creating a TCP connection, in the three way handshake process, where we basically verify the connection with the server.

5 - If it's HTTPS, which involves encryption protocols like TLS/SSL, keys are exchanged between the client and the server, and that's how a secure communication tunnel is created. Basically, the server has a certificate that verifies it's a known and trustworthy site, and the certificate is issued by authorized parties. The browser verifies the certificate, both the server and the client get a session key, and now every encrypted message they send and receive, they'll be able to decrypt.

6 - The client sends an HTTP Request to the server.

![](../../assets/760a0ef44fd9.png)

7 - The server sends an HTTP Response back to the client.

![](../../assets/a3ec566c8ae5.png)

8 - Page rendering: the browser reads the HTML file the server returned and loads all the additional files, such as CSS, JS, etc...

![](../../assets/432036c0d7a2.png)

9 - The client sees the page in front of their eyes. All of this within a few milliseconds.

---

### HTTP REQUEST:

The messages sent from the client (the user) to the server that stores the site are called requests.

The existing request types are:

GET – the most common request type. Its purpose is simply to get the information the client needs. This request type can usually ask the server for the page's content, HTML, images and videos, files... This type doesn't make changes on the server!

POST – a request type that makes a change on the server hosting the site. The information that usually travels in this request type is what you can do on the site itself. Meaning, if there's, for example, a field that needs to be filled in, then when you fill it in, the POST request is sent from the client and updates the server. This request type isn't considered especially safe, for pretty logical reasons.

PUT – a request that replaces some value/resource on the server, for example changing a user's state from offline to online.

DELETE – a request to delete a resource from the server.

PATCH – similar to PUT, but unlike it, it lets you send a specific part of a resource from the payload, and not all of it.

OPTIONS – a request that lets you see the supported request types.

Examples:

When I open a specific site, a GET request is sent from me to the server, asking to view the site's content.

I get to the part where I need to enter details to identify myself – that's a POST request, sent with my username and password.

I logged in, my state changed from offline to online. This happens automatically through the PUT request.

### HTTP RESPONSE:

The server that receives the request is obligated to send a response. Responses are divided into numbers that describe the states:

1xx – information that may be relevant. (Usually doesn't affect the client, it's more of an internal process)

2xx – success. (self explanatory)

3xx – redirection. (what we're looking for isn't at the address)

4xx – client-side problems. (invalid request/lack of permissions/conflict...)

5xx – server-side problems. (no communication/a fault on the server/service unavailable...)

![](../../assets/0fb970bf8e6e.png)

Examples:

I tried to reach a group chat by typing its URL in the browser. That was a GET request, but I got the response 401. It means unauthorized access. The site couldn't tell whether I'm authorized to view this chat or not. Why? Because I hadn't logged in first with my username and password. After I log in, and only then try to reach the chat, the response I get is 200 – OK.

---

### HTTP packet structure:

### REQUEST

In the packet below you can see the request that was sent after I typed "facebook.com" into the browser's search bar.

![](../../assets/dcf6b8b0416f.png)

In the first line you can see:

The request type – GET.

The path we sent the request from (in our case /, because that's the "home page" in the browser).

The HTTP protocol version.

From the second line down you can see the headers (I'll address the ones that aren't self explanatory):

HOST – the name of the server our request is sent to.

UPGRADE INSECURE REQUESTS – asks the server to provide the connection over HTTPS.

USER AGENT – the client's browser type and operating system.

ACCEPT – which types of data the client can accept (whether it's text, an HTML file and more...)

SEC FETCH SITE – identifies where the request came from. Did it come from a site the user is on, or from cross-site (I'll explain this later)

**All the other headers are relatively clear and I don't know how much it's worth dwelling on them, but I will touch on specific headers that didn't appear here:**

REFERER – indicates the address the request came from, for example if it came from a Google search, then the Google address will be there.

AUTHORIZATION – will contain a token (detailed later)

COOKIE – will contain a cookie relevant from other sites or previous visits to the site (detailed later)

FORWARDED – a header that includes information about the origin address, protocols and ports of the client, when a proxy is used.

X FORWARDED FOR – a header that's sent when using a proxy, an intermediary.

![](../../assets/bf09afea84cd.png)

Request body: the part that holds the information passed to the server, usually this happens in POST requests. For example – a username and password, and more

### RESPONSE

![](../../assets/3af217877f7d.png)

In the server's response you can see the response code, headers, and what the server actually returns to us (whether it's text, an HTML page and more...).

First line:

Response status – in our case 200. The HTTP protocol version – in our case HTTP/2.

Then headers. Of course I'll address the more relevant ones, which is:

SET COOKIE – setting cookies for the purpose of managing sessions.

All the other headers relate to protecting the server against attacks. I'll go into detail on them later.

After the headers comes the response body, which includes the code/file/information... that's returned to the client for display.

So in short - how does data get sent from a client to the server (from a browser to the web server itself and back).

The client connects on their computer and types the address they want to reach into the URL field.

The moment they've entered the address and pressed "send", the browser parses the request and checks whether the address is in the cache. If not, the address is sent to a DNS server (detailed later) that matches this verbal address to the IP address assigned to it.

The browser creates a connection with the server (usually via TCP) and sends a GET request to the IP.

The server receives the GET request that was sent and creates a process inside itself accordingly. For example, if it's a request that requires specific information, the server will turn to the DB, etc.

Then the server returns an HTTP response to the client. It can be any existing code, but let's say it returned 200.

The response body holds the content of the site itself, the browser renders the HTML, requests resources like JS, CSS and more (I'll go into detail on this later). At this very moment the site's content is displayed on the client's screen.

---

### SESSION

This is a very important part of WWW interaction. A session is basically an "ongoing conversation", an interactive exchange of information between two (or more) communicating devices.

A session is a stateful state, meaning one of the communicating sides keeps information about it for the sake of continuing the interaction. Almost always, the side that keeps the session information is the server, and the client keeps the session's number, that is its identifier, to identify it in requests that come later. How is session information stored on the client side? Cookies that contain the session identifier.

What information is stored in the session itself? (on the server) Usually it will be information about the user's identity, their permissions, preferences and temporary information (like a shopping cart).

---

### COOKIES

Cookies are pieces of information that sites store in the browser's cache. They're used to store data that lets those same sites identify the user.

What does it look like in practice?

The site we browsed creates a cookie for us, to continue our session. It does so using the following header:

Set-Cookie: user\_id=12345; Expires=Wed, 21 Oct 2025 07:28:00 GMT; Path=/; Secure; HttpOnly

Here the cookie's attributes are defined, and they're stored in the following path on Windows machines, for example:

C:\Users\<Username>\AppData\Local\Google\Chrome\User Data\Default\Cookies

When the browser needs to pull the cookie, it finds it using the information in it (which site it belongs to, path, expiry). When the request is sent, it will look like this:

Cookie: user\_id=12345

In the example I gave, the cookies aren't encrypted, but most of the time they will be.

Attributes that exist for cookies for security purposes:

expires – expiration date.

secure – a setting that the cookie will be sent only over an HTTPS connection.

httponly – restricts access to the cookie to the server only, and not to JS pages, for example. This reduces the risk of attacks.

---

### Site structure and the DOM

First of all, let's go over the components of a WEB site. Sites are made of FRONT END and BACK END.

**FRONT END:**

HTML – a language that represents the structure of the site. All of the page's content is defined using this code.

CSS – a language for styling the HTML content. Basically HTML defines what will be inside the site, and CSS defines the design, colors, positions. HTML and CSS usually work together.

JAVASCRIPT – a programming language that enables user interaction with objects on the site. For example, using JS you can build a button that, when the user clicks it, a message pops up.

API – tools that enable communication and interaction of objects on the site with external systems.

**BACK END:**

The server itself that hosts the code, receives the information from the client and processes it accordingly.

When we want to view one of the sites on the internet, we send a request and get the site's content in response. Our browser converts the HTML file into DOM form, in hierarchical order.

The DOM, or Document Object Model – a model that represents the structure of the HTML page as a tree. Each element in it is converted to an object located in a hierarchical structure, so the browser has no trouble converting it to something visual and displaying it to the client.

Once the DOM is built, CSS comes into play. It loads and styles the page according to the elements defined in the DOM.

After the page loads, JS updates the site's content according to what it was told to do, it intervenes in the DOM structure, so it can add an image, change text, change elements...

The stage that's important to understand here is that the DOM is the model that connects the site's content, design and interactivity. JS and CSS cooperate to change and display the content dynamically and in real time.

So... what is a site made of?

A site is made of the front end, which is the part where the interaction between the site itself and the client side happens. This side includes – CSS, HTML, JS, API

The other side of this world is the back end. The part that supposedly processes all the information that comes from the client. What will be there is the server itself (it can be built using different technologies like flask, nginx, apache and more...), the part that processes the requests, and the DB, which is the data base, a data store that holds the information relevant to the site.

---

### **CLIENT SIDE & SERVER SIDE**

Client side and server side – terms that are mostly relevant to website testing, in my opinion. When does it come up? When we send a certain request, as a user, it goes out from the client side, after our interaction with the front end. After passing through the FW (if there is one, of course, by the way we'll go over that later), the request is checked by the server, and if it's valid, it's processed by it. That is the server side.

**Client side:**

The client side includes what runs inside the user's browser:

HTML - the page structure.

CSS - styling the elements on the page.

JavaScript - adding interactivity.

API Calls - sending requests to the server to download more information without refreshing the page (AJAX, Fetch API).

Frameworks and libraries - like React, Vue.js, Angular, jQuery

Examples of client-side interactions:

Filling in a form and handling validation (without sending information to the server).

Displaying data on the screen from a JSON file.

Animations and changes on the page using JavaScript.

**Server side:**

The server side handles everything related to information processing and services.

Servers - Nginx, Apache, Flask, Express.js, PHP.

Request processing - Flask or Node.js receive requests from the client and process them.

Interaction with the DB - MySQL, PostgreSQL, MongoDB.

Authentication and permissions - user checks, JWT Tokens.

Logic - calculations, data analysis, file storage.

Examples of server-side interactions:

Getting data from the DB and returning it to the client.

Calculating and displaying prices on a store site according to an order.

Verifying users' login details.

---

### JWT

Because when using an API you can't use cookies, since they're created by the server and can't be used for matching, tokens were created.

JSON WEB TOKENS are tokens meant to carry information about a user, securely and compactly, between a server and a client. After the user authenticates, they receive a token that includes all the information needed to identify the user.

A token looks like this:

<!-- The source says "A token looks like this:" and no example follows. -->

It's made of three parts separated by dots.

The first part is the header. Its purpose is to define the type of algorithm and the type of token (JWT).

The second part is the information itself. It will include a user ID, name, role, expiration date and more. This part isn't encrypted but encoded (usually by BASE64).

The third part is the signature. It basically guarantees that the information in the second part wasn't changed. If the signature doesn't match, the token is rejected.

The following site lets you view the information inside the token: <https://jwt.io/>

Question: can the signature be changed?

Not exactly. The signature is encrypted with a secret known only to the server side. It lets the server verify whether the token was changed or not.

A tool for exploiting JWT:

[![Logo](../../assets/b5e52454b813.png)GitHub - ticarpi/jwt\_tool: :snake: A toolkit for testing, tweaking and cracking JSON Web TokensGitHub](https://github.com/ticarpi/jwt_tool)

---

### OAUTH

Many times we may run into sites that ask us to identify ourselves with an external account of ours, whether it's Facebook or Google. They all use one protocol called OAUTH2.0. All in all – a great protocol. But let's dig into it a bit.

It's important to note that there are two versions of the OAUTH protocol. We're talking about 2.0 here. It's good to know that 1.0 exists too, but it's completely different from the second version, so there's no reason to even compare them.

The protocol is split between three parties:

CLIENT APP - a client application that requests the details from the user

RESOURCE OWNER - the user whose details will be passed along

SERVICE PROVIDER - API the entity that enables this integration, an application or site through which

The extension that exists for the protocol is OPENID. It's an extension that enables not only identifying yourself in order to grant access to specific resources, but full authentication using OAUTH.

How does it work?

The user logs in to a client site that allows identification using OAUTH.

The client site sends a request with the details it wants to receive.

The user is redirected to another site (such as Facebook) where they log in and approve use of their details (not username and not password!!).

The client site receives a special ticket at the end of the authentication process.

When the client site needs certain details about the user, it will use this ticket to pull information through a dedicated API.

[![Logo](../../assets/e6287f12292f.ico)OAuth grant types | Web Security AcademyWebSecAcademy](https://portswigger.net/web-security/oauth/grant-types)

So what does logging in look like in practice?

When the client clicks the button that lets them use Google as a way of identifying themselves, they're redirected to a site with the following link:

![](../../assets/82d6616ecb9d.png)

`accounts.google.com/o/oauth2/auth/oauthchooseaccount`

Google's server that's responsible for OAUTH

`operation=login`

The action

`client_id=21629905834-k1kjhgj0s2tp2a2jam4ljddms00`

The ID of the user who's identifying, it's received from Google's cloud, where all the information is stored.

`redirect_uri=https%3A%2F%2Fwebsite.com`

Sending the user back to the site they came from.

`response_type=id_token`

Specifies how to continue with the authentication (whether it's a JWT token, or a special code).

\*A code is a temporary token that's supposed to be exchanged for a permanent token between client and server.

After the server finishes processing the OAUTH process, it returns the user to the origin site, together with their token or code.

### Two-factor authentication

[![Logo](../../assets/ddfb330434a3.png)Multi-Factor AuthenticationTryHackMe](https://tryhackme.com/room/multifactorauthentications)

Two-factor authentication is a way to make stealing our details harder ☺. Just kidding, it's more complex than that, but technically, not far off. The goal of two-factor authentication (MFA) is to log in based on several ways of identifying yourself, and not just one, which prevents someone from getting into our user purely because they knew the password.

In a perfect world, MFA is made of at least two steps that make 100 percent sure the user logging in is the authorized user and not someone else. This happens by typing a password as the first step, and as the second step, sending an SMS message to a known phone number, or sending a message to email, or pressing a finger (biometric identification) to a terminal.

When does it work?? When there's proper validation and strong algorithms.

One of the most common ways to bypass the step of typing a code received by SMS is brute-force, or guessing the code. Sometimes the code isn't processed at all, and that part is purely "for show", but that's already too much!

It's important to pay attention to the algorithm (if you have access), maybe the codes that get sent are consistent, meaning one user will get 1234, and the next user who asks for a code might get 1235. That's not okay and is especially hackable.

Another thing is rate limiting, it could be that the server doesn't care how many times we tried to type the code, which also makes it very hackable.

Exploitation tool:

[![Logo](../../assets/b5e52454b813.png)GitHub - kgretzky/evilginx2: Standalone man-in-the-middle attack framework used for phishing login credentials along with session cookies, allowing for the bypass of 2-factor authenticationGitHub](https://github.com/kgretzky/evilginx2)

An MITM tool that lets you send a phishing site to the victim. It's pretty obvious: the victim thinks the phishing site is the original site, and the tool passes the user's details and the secret code they entered on to the real site, and that's it...

### HTA

An HTA (HTML Application) file is an HTML-type file that runs as an integrated application in Windows through the mshta.exe process. That means it's HTML + JavaScript/VBScript with access to system capabilities (more than a regular site in a browser).

A simple HTA file is a text file with the .hta extension that looks like a regular HTML page (`<html>,<head>,<body>`), but also contains a special tag `<HTA:APPLICATION>` that defines that it will run as an executable file.

When someone runs an HTA file on Windows, mshta.exe opens it and runs scripts inside it (JavaScript or VBScript) without the restrictions and weaknesses with which a browser isolates the content of sites, so HTA has stronger access to files, the network and COM objects on the system.

Because of this access, HTA is often used for writing internal administrative tools (configuration windows, pop-ups, shortcuts), but for exactly the same reason it's also a tool that can be exploited. HTA files can run local code relatively easily.

The example shows what the file's structure looks like, there's just an `alert()` here.

Where is it dangerous and how do attackers exploit it?

HTA can bypass a browser FW and run local code, so attackers sometimes send HTA files by email

When the user runs the file, the code inside the HTA can download and run add-ons, change files, open network connections and so on.
