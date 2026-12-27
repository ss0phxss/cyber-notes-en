# CTF 101 basic

*Originally published on Medium: [CTF 101 basic](https://medium.com/@shwajsophia/ctf-101-basic-47c410902e5c)*

Soooo here is a very basic 101 for CTFs:

WEB

Enumeration:
- robots.txt and index.php, admin.phps directories
- inspect the web page!!!! memory, network, application.
- HTML: check for hidden/comments
- [Gobuster](../../knowledge/web/web-enumeration/automated-recon/gobuster.md) to enumerate possible directories

CURL:
[curl](../../knowledge/tools/curl.md) can help send a web server requests. For example post requests even if there is no place to input, or send any request (similar to [Burp](../../core-skills/tools/burp-suite.md), but in cli it might be more complicated).

BURPSUITE:
If we have to deal with headers/requests, that we think we’d have to modify, we use it. For example if theres written that “ you didn’t come from the right site, which is site\_link.com” we can understand, that we have to add referer to the header, so it works like this “referer: site\_link.com”
Another example of usage can be input. If we have somewhere a place to input data, but it, for example, allows numbers only, it is possible to modify the request there and use it. “ls -la” in the input field a lot of times works for getting the flag.

Password cracking:

John The Ripper is the best tool for this, because it can crack probably every type of file/app
For example zip files —
“zip2john > hash.hash” and then ”john hash.hash -wordlist=path.to.wordlist”
<https://www.openwall.com/john/doc/EXAMPLES.shtml>

SQL injection:
Most of the time has something to do with “= ‘1’ or ‘1’ “

Encryption:
CyberCheff can literally solve most of those…
Cypher: playfair cypher is common (uses 5x5 grid of letters and encrypts a message by breaking the text into pairs of letters and swapping them according to their positions) or Ceasar cypher (replacing each plaintext letter with a different one with a fixed number of places down the alphabet).

Wikipedia:
you can add contributors(enter IP address) and look for flags in there.

Image reversing/Meta Data:
You can open the picture that you think might have metadata with notepad,
[https://www.metadata2go.com](https://www.metadata2go.com/result#j=71ec2d24-974d-4b96-a8ba-d0cb694a7c38)
hexdump file.path | more (for hexadecimal)
or
`exiv2 -px pr pic.jpg | awk '/flag/ {print $NF}'`
