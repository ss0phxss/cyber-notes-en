# SSRF

The SSRF (Server Side Request Forgery) attack type lets us make the server send requests and perform actions in its name, for example accessing certain resources and more.

**How does it show up?**

For example, say we're now going to the Petah Tikva municipality's website. At the top of the page there's a column that shows the current weather in the city.

How does it work?

The server sends an API request to the weather site, and so displays the weather site's answer on the Petah Tikva municipality's site.

This API call can be exploited: while editing the packet, you can change the API call to a call to another address, or to the server itself. Usually the call will be to localhost, or to addresses in the segment, because that way you can get a lot of information.

Why is it possible?

Because the server itself, when it performs actions, like reaching out to various resources, does so with high privileges, and therefore can access most things.

![](../../../../assets/7e22202ed933.png)

Also in this case there can be restrictions that were put in place to prevent SSRF. Among the ways to bypass that, if the option to reach an address or the name localhost was blocked, we can change the "phrasing", for example instead of 127.0.0.1 use 127.1, or 0127000000001 and so on...

Why does it work?

The IPv4 standard allows different representations of the same address (missing octets, decimal, octal, hex)

For example:

`127.0.0.1` = `127.1` (missing octets — the parser's interpretation fills in what's missing).

`127.0.0.1` = `2130706433` (as a single decimal number that represents all 32 bits).

`127.0.0.1` = `0x7f000001` (hex representation)

There are also octal representations like `0177.0.0.1`.

In addition there are other tricks: URL-encoding, using a hostname that DNS points to localhost (DNS rebinding), the IPv6 equivalent (::1), or using other internal addresses (`127.0.0.2`, or the 127.0.0.0/8 range).

#### How it works in practice

Replace `127.0.0.1` with `127.1` - triggers parsers that don't check canonicalization.

Send `http://2130706433/` - a decimal number that translates to 127.0.0.1.

Use `0x7f.0x00.0x00.0x01` or `0x7f000001`.

Use `http://[::1]` or `http://%3A%3A1` (IPv6 / URL encoded).

DNS rebinding: a domain name that at first points to a public address and then, after a short time, to 127.0.0.1.

## Blocklists on URLs

Any feature where the server fetches an address you choose is a candidate. A check that reads only the **text** of the URL misses where the name resolves: `localtest.me` is a public name that resolves to `127.0.0.1`.

If the request is sent later and no response comes back, it is **blind SSRF**: claim only what you can show.

**Fix:** allowlist destinations, resolve the name and check the resulting IP at send time, do not follow redirects, and require IMDSv2 on AWS.
