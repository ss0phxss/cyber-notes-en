# NMAP

[Nmap](../../../../core-skills/tools/nmap.md) is a tool that lets you discover what's behind a domain/IP address: which ports are open, which services are running, and what their versions are.

![](../../../../assets/155c9f40cc8f.png)

At the Web level it matters because:

It reveals whether there are HTTP/HTTPS servers on non-standard ports (not just 80/443).

It identifies HTTP-supporting services like reverse proxies, load-balancers, or API services.

It gives information about server/open-source versions that will help you choose the right test templates ([Nuclei](../../../../core-skills/tools/nuclei.md)) or fuzzing.
In short: Nmap gives you the "where" and the "what" before you move on to "is it vulnerable".

---

### NSE (Nmap Scripting Engine)

The NSE extension is a system of Lua scripts that extends Nmap's capabilities. It lets you run discovery checks, authentication, protocol identification, vulnerability checks, brute force and more.

Each script contains three main parts: *portrule* (when to run), *action* (what to do) and documentation.

### Common script categories

#### Scripts worth knowing when working on the Web:

- `http-title` - returns the page title (quick and easy).
- `http-headers` - shows HTTP headers (Useful for discovering reverse proxies, missing security headers).
- `http-methods` - checks which HTTP methods are allowed (GET, POST, PUT, DELETE, OPTIONS).
- `http-enum` - looks for common pages/locations by signatures.
- `http-vhosts` / `http-vhost-scan` - identifies virtual hosts (searching for vhost names).
- `http-auth-finder` / `http-form-brute` - scripts related to authentication (relatively intrusive).
- `vuln/*` - there's a series of scripts that check for specific CVEs/vulnerabilities; this is useful but intrusive, so run it only with permission.

> Note: there are hundreds of scripts; not all of them are "safe" (some can cause disruptions). You always have to check a script's documentation before running it.

---

### Practical command examples (web-focused)

Quick scan to identify possible HTTP ports and versions:

<!-- The source ends here with no example. -->

Running scripts specific to HTTP (relatively non-intrusive):

<!-- The source ends here with no example. -->

Running all the HTTP scripts (including intrusive ones) - **DANGEROUS**:

<!-- The source ends here with no example. -->

Comprehensive scan (service discovery + scripts + OS detection):

<!-- The source ends here with no example. -->

(`-A` is equivalent to `-sV -O --traceroute --script=default,safe`)

Using script-args (for example for brute force commands or custom parameters):

<!-- The source ends here with no example. -->

The -oA switch leaves the output in nmap.gnmap / .nmap / .xml, which allows convenient extraction

If an open HTTP port is found with a Server or X-Powered-By that indicates a vulnerable version - that's a good sign to start a scan with Nuclei/ Wappalyzer/ ffuf/ [WPScan](../automated-recon/wpscan.md) accordingly
