# Header Spoofing

Editing the request at the header level lets you bypass protections and make the server think the request is legitimate, even if it was blocked before. This is possible because many algorithms and functions validate a request by checking headers, such as X FORWARDED FOR and others, that let the server know where the requests came from. If the requests come from the same address, for example, it will block them, but if we edit the address in every request and change it a little, the server will think the request is legitimate and won't block it.

![](../../../../../assets/391c5ddcd298.png)

- `X-Host`
- `X-Forwarded-Server`
- `X-HTTP-Host-Override`
- `Forwarded`

In [Burp Suite](../../../../../core-skills/tools/burp-suite.md), you can use the [Param Miner](https://portswigger.net/bappstore/17d2949a985c4b7ca092728dba871943) extension's "Guess headers" function to automatically probe for supported headers using its extensive built-in wordlist.

## Trusting `X-Forwarded-For`

The client can write this header. If the server takes the **leftmost** value as the client's IP and uses it for an allowlist, the allowlist can be fooled.

**How to test:** send a made up value and see whether the application echoes it or treats you differently.

**Fix:** take the address from the connection, or from a value set by your own trusted proxy, and authenticate the caller with signatures or mTLS. An IP is not an identity.
