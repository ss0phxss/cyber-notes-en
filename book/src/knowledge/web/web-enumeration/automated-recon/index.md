# Automated Recon

### Gathering with external tools:

---

### WAPPALYZER

A tool that discovers which technologies a website is based on, for example a content management system (WordPress, Shopify...), JavaScript libraries (React, jQuery), payment systems, analytics services, servers and more. It exists as a browser extension, and you can also run it as a CLI or through an API for automated use.

![](../../../../assets/6d17be365abe.png)

---

### GOBUSTER

A tool that lets you scan for directories, subdomains and files on WEB sites.

How it works:

This tool has several modes you can use to scan sites.

And the tool uses WORDLISTS, which is a text file that holds lots of words or names that the tools we use can take and fit to the pattern we need. The biggest WORDLIST is rockyou, which holds a list of possible passwords that can be exploited by running brute force. [GOBUSTER](gobuster.md) uses these lists to find folders and so on.

The request pattern in GOBUSTER:

<!-- The source ends here with no example. -->

In addition you can add more useful flags such as:

![](../../../../assets/bc10d3f7e400.png)

It's important to note a few extremely useful things, among them -x, whose purpose is to define the extension of the files we'll look for, and -k, which lets us "bypass" the following page, whose purpose is to notify the user that the connection to the site isn't encrypted. If we don't set -k and that page pops up, the scan won't bring results!!

![](../../../../assets/007a5430a011.png)

MODES IN GOBUSTER:

DIR – a mode whose purpose is to scan directories (folders) that may exist on the server and hold relevant information about the site. The folders aren't necessarily supposed to be accessible to clients, but more to the developer or the site's maintainer.

DNS – a mode that lets you run brute force to search for possible subdomains under the main domain.

VHOST – a mode for scanning virtual hosts. What does that mean? Sometimes one server hosts several virtual sites, so on one IP there can be many other sites.

---

### WPSCAN

A tool that lets you gather information on wordpress sites (a HOST interface for sites). With this tool you can scan sites by certain categories, such as outdated plugins, files, exposed passwords, WAF.

![](../../../../assets/43cd202c5a7c.png)

**Capabilities:**

1 - Identifies which WordPress version is running on the site.

2 - Diagnoses plugins and themes and compares them to the CVE/vulnerability database.

3 - Performs enumeration and finds usernames, exposed backup files and more (including targeted options like searching for vulnerable plugins).

To get full access to the updated vulnerability database, [WPScan](wpscan.md) uses an API token. It's recommended to register for a free key for personal use. Without the token, the ability to find vulnerabilities may be limited.

[![Logo](../../../../assets/05a7ea724b33.png)wpscan man | Linux Command LibraryLinux Command Library](https://linuxcommandlibrary.com/man/wpscan)

A simple scan:

<!-- The source ends here with no example. -->

Enumerating vulnerable plugins and vulnerable themes:

<!-- The source ends here with no example. -->

(vp = vulnerable plugins, vt = vulnerable themes).

---

### NIKTO

A scanning tool that lets you scan domains for versions, HTTP methods, misconfigurations, default files, common weaknesses and more..

![](../../../../assets/326fefdab23f.png)

---

### NUCLEI

[![Logo](../../../../assets/b5e52454b813.png)GitHub - projectdiscovery/nuclei: Nuclei is a fast, customizable vulnerability scanner powered by the global security community and built on a simple YAML-based DSL, enabling collaboration to tackle trending vulnerabilities on the internet. It helps you find vulnerabilities in your applications, APIs, networks, DNS, and cloud configurations.GitHub](https://github.com/projectdiscovery/nuclei)

A tool meant to find CVEs automatically. It works with template files written in YAML, which define what to check, for example whether a site is exposed to SQL Injection, XSS or information leakage.

The Switches:

![](../../../../assets/50bbc9ccd2c7.png)

---

### AMASS

An OWASP tool meant for **mapping attack vectors** and discovering organizations' external assets, mainly subdomains, IP addresses, ASNs and various DNS records. It collects information from many OSINT sources, runs active checks (DNS/brute force) and merges everything into a database that enables analysis...

This tool isn't relevant for scanning the web on a single site on the open internet, but more for closed organizations.

The tool allows -

1 - Creating graphical maps of the connections and of the network itself.

2 - Assets exposed to an external network.

3 - Finding subdomains.

[![Logo](../../../../assets/b5e52454b813.png)GitHub - owasp-amass/amass: In-depth attack surface mapping and asset discoveryGitHub](https://github.com/owasp-amass/amass)

[![Logo](../../../../assets/6a635c824a09.svg)OWASP Amass - Attack Surface Management and Asset Discovery Tool | OWASP FoundationOWASP Foundation](https://owasp.org/www-project-amass/)

The basic and most useful command is:

![](../../../../assets/91854f8c5372.png)
