# Escaping XSS

לא היה לי כוח והדבר הזה די מסכם

The method for escaping depends on where the input is reflected:

- **HTML Tag Attribute Context**: Your input is placed inside an HTML attribute (e.g., `value="user input"`). To escape from this, you might need to close the attribute value, close the tag, and introduce a new one.
- **HTML tags**: Your input is placed inside an HTML tags (e.g., `<div>user input</div>`). When the XSS context is text between HTML tags, you might need to introduce some new HTML tags designed to trigger execution of JavaScript.
- **JavaScript Context**: Your input is reflected inside a JavaScript block (e.g., `var data = 'user input';`). When the XSS context involves existing JavaScript in the response, various scenarios can occur, each requiring specific techniques to successfully exploit the vulnerability.

The method for escaping depends on where the input is reflected, which is why understanding the context is crucial for exploiting XSS.

### Practical Example of Escaping XSS Context

This example is based on [PortSwigger's lab](https://portswigger.net/web-security/cross-site-scripting/contexts/lab-javascript-string-single-quote-backslash-escaped) called "Reflected XSS into a JavaScript string with single quote and backslash escaped" but it's similar to an XSS vulnerability I discovered during a security assessment. You can also open the lab and test this yourself if you want to!

After opening the lab, we see a webpage that has a search bar on it. When we search for "TestInput" on the search bar, we get "0 search results for 'TestInput'" as a result. After doing a search, you can right-click on the page and choose "Inspect" (on Firefox) to search if the input we send is reflected on the code of the page.

[![Logo](../../../../../assets/5176eef46a79.webp)Practical Example of Escaping XSS ContextDEV Community](https://dev.to/whatminjacodes/practical-example-of-escaping-xss-context-4i5a)
