# GOBUSTER

A tool that lets you scan for directories, subdomains and files on WEB sites.

How it works:

This tool has several modes you can use to scan sites.

And the tool uses WORDLISTS, which is a text file that holds lots of words or names that the tools we use can take and fit to the pattern we need. The biggest WORDLIST is rockyou, which holds a list of possible passwords that can be exploited by running brute force. GOBUSTER uses these lists to find folders and so on.

The request pattern in GOBUSTER:

```
Gobuster <mode dir/vhost/dns etc>  -u <link to the website>   -w <wordlist path>
```

In addition you can add more useful flags such as:

![](../../../../assets/bc10d3f7e400.png)

It's important to note a few extremely useful things, among them -x, whose purpose is to define the extension of the files we'll look for, and -k, which lets us "bypass" the following page, whose purpose is to notify the user that the connection to the site isn't encrypted. If we don't set -k and that page pops up, the scan won't bring results!!

![](../../../../assets/007a5430a011.png)

MODES IN GOBUSTER:

DIR – a mode whose purpose is to scan directories (folders) that may exist on the server and hold relevant information about the site. The folders aren't necessarily supposed to be accessible to clients, but more to the developer or the site's maintainer.

DNS – a mode that lets you run brute force to search for possible subdomains under the main domain.

VHOST – a mode for scanning virtual hosts. What does that mean? Sometimes one server hosts several virtual sites, so on one IP there can be many other sites.

---
