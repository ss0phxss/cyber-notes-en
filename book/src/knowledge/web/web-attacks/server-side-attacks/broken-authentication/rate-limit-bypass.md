# Rate Limit Bypass

A RATE LIMIT is a limit on the number of repeated actions in a short time. In other words, it's a defense against repeated attacks, such as cracking a password with BRUTE FORCE, or bypassing an OAUTH mechanism, also with BRUTE FORCE, on the special code that could be sent to the client.

To bypass the RATE LIMIT you need to know what it's based on.

1 - Bypassing a limit on the number of requests from a single address by changing the IP address in the packet for every request.

2 - HEADER SPOOFING.

3 - Editing identifying values, like device type and so on.

4 - Brute forcing at exactly the speed that doesn't trigger a block (for example sending 5 packets a minute, if the sixth one gets blocked).
