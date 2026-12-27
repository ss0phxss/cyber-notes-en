# 403 Bypass

When an HTTP code called 403 comes back, the server received the request, but for one reason or another it doesn't carry it out.

Why does this happen? -

Because you don't have permission, or in general access, to this page.

It usually stems from access to a blocked file, like a sensitive file that you aren't supposed to access, but that does exist in the system.

FW or WAF rules block the request, for example because it was suspected of being an attack.

Problems with token or session permissions, for example you logged in in the past, but the session expired.

NGINX or APACHE settings that forbid access.

![](../../../../../assets/65ad97d12de2.png)

The common ways to bypass this code are to get around the reason the request was blocked, such as:

1 - Using HTTP methods other than GET and POST lets you bypass a mechanism that might be blocking specifically those methods. In addition, rules may have been defined on the common methods, while other methods don't go through a check because they're less useful and usually not relevant for the site.

2 - HEADER SPOOFING

3 - Exploiting a misconfiguration of the mechanism, such as using an older version of the HTTP protocol, which lets you bypass a check and validation and so bypass the restriction.

[GitHub - PortSwigger/403-bypasser](https://github.com/portswigger/403-bypasser)

[4-ZERO-3/README.md at main · Dheerajmadhukar/4-ZERO-3](https://github.com/Dheerajmadhukar/4-ZERO-3/blob/main/README.md)

Wait... what's the difference between 401 and 403?
<!-- The source ends here with the question and no answer. -->

## What to try after a 403

Change case, add a trailing slash or a dot, encode one character, and ask which component actually returned the 403. A proxy rule and the application router behind it can read the same path differently.

**Fix:** enforce authorization inside the application, not only in the proxy, and remove debug endpoints from production.
