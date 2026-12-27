# Tools: Working with Web

The most relevant tools for WEB testing are:

### [Developer Tools](../tools/devtools.md)

Maybe the most useful thing in the browser. Its primary purpose is of course debugging for developers, but of course it's used for much more than that.

From the top bar you can investigate the application/site.

In elements we see the current HTML.

In console you can send commands and interact with the site directly.

In sources are all the accessible files that build the site, the JS too, which is very useful.

In network you can see the packets passing in the communication.

In memory you can view the current memory and more…

![](../../assets/523846f0dd45.png)

![](../../assets/d3d113d28527.png)

![](../../assets/f308d3e05561.png)

### [Burp Suite](../../core-skills/tools/burp-suite.md)

A proxy tool that lets you edit a packet between the user side and the server side, and so change it and perform all sorts of interactions.

![](../../assets/05f351f86954.png)

### [Curl](../tools/curl.md)

[Curl](../tools/curl.md) is a CLI tool that lets you send HTTP packets to a server, which is very convenient when it comes to building automations with Python and the like…

When sending a packet through Curl we get an unrendered response, meaning only the HTML-built text that makes up the page.

![](../../assets/8a55acba2d0f.png)
