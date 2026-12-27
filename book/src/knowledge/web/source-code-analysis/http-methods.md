# HTTP Methods

Every function that's defined properly, and every action and interaction the server expects to receive, is supposed to be very focused, at the level of HTTP methods. What does that mean? Preventing an Unexpected HTTP method attack.

Enabling the use of methods unnecessarily can lead to exploitation of that same function, for example in the following code:

![Code that accepts extra HTTP methods](../../../assets/5170add8da8c.png)

We're basically allowing the user to make edits to another user's information, and so bypass permissions and so on…

As part of protecting sites, middleware mechanisms are created that make sure the server receives only requests with legitimate methods, and if not, the client gets a 405 error:

![Middleware returning 405](../../../assets/6a37753201b7.png)

So what's worth checking?

- Is the function performed with essential methods only?
- Is there a mechanism in the code that blocks methods that aren't allowed, and so returns 405 as a response?
- For each method in the function, is there special logic that processes it?
- Is the logic in processing that request correct?
