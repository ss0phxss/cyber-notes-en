# API & AJAX

AJAX, or Asynchronous JS and XML, is a development technique that lets web applications make network requests and update themselves. That is, while the user is viewing a site, dynamic changes happen on it without doing a refresh, so the page doesn't have to reload. Many times an API works with AJAX, to process and show information dynamically to the user.

For example, on a movie site you can browse movies from Netflix. A user goes to the site and searches for the show "La Casa de Papel" (Money Heist; in Hebrew, "Beit HaNeyar"). AJAX lets you send a request to a RESTful API to get information about the series. The API returns the information about the movies in JSON format. AJAX automatically updates the page with the information.

How does it work?

The JS talks to the server using the FETCH API or XMLHTTPREQUEST, which are JS objects that allow performing asynchronous operations against servers by sending HTTP requests. When the server receives the request, it processes it and returns a response. The JS script updates the page with the information received from the server (like a search result or a content update).

[https://cheatsheetseries.owasp.org/cheatsheets/AJAX\_Security\_Cheat\_Sheet.htmlcheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/AJAX_Security_Cheat_Sheet.html)

**Security gaps in AJAX:**

1 - Data may be visible to the client through DEVELOPER TOOLS.

2 - Using exposed JS functions that may be risky and lead to attacks such as XSS, due to unfiltered output.

3 - Not validating the origins and domains the data comes from (Access-Control-Allow-Origin: \*).

4 - A CSRF attack by sending a malicious AJAX request to a server the user is logged in to.
