# SOCKS Proxy (SSH forwarding part 2)

[![Logo](../../assets/7cfc948292fc.png)SOCKS Proxy (SSH forwarding part 2)Medium](https://medium.com/@shwajsophia/socks-proxy-ssh-forwarding-part-2-247b811e83ec)

Dynamic port forwarding is a powerful feature of SSH that allows you to create a SOCKS proxy on your machine.
This proxy can be used to route traffic through the SSH server, enabling access to resources that may not be directly reachable from our machine.

**SSH Client -**The machine from which we initiate the SSH connection
**SSH Server** — The machine we connect to via SSH, which acts as the proxy server

With dynamic port forwarding, we can use the IP address and port of the SSH server as a proxy, similar to how we might use a tool like Burp Suite for web traffic.

#### Example:

Imagine you have SSH access to a victim machine, and you discover that a specific website is accessible from the victim machine but not from your own machine (which, i assume, is pretty common in closed networks). You can use dynamic port forwarding to access that website from your own machine by following these steps:

1. **Setup:**

**-N:** Tells SSH not to execute any remote commands.

**-D 8080:** Specifies that port 8080 on the attacker machine should be used as a SOCKS proxy.

**root@victim\_ip:** Connects to the victim machine, which acts as the SOCKS proxy server.

**2. Configuring a browser:**

Set your browser’s proxy settings to localhost:8080 for SOCKS5 proxy. This configuration routes your browser’s traffic through the SSH tunnel.

When you attempt to access the website using your browser, the request is sent through the SOCKS proxy on the victim machine. The victim machine forwards the request to the destination URL, which is accessible from there. Tadaaaah

setup:

![](../../assets/b7768eff2af0.png)

my ip before:

![](../../assets/58fb4e8bd1d3.png)

running the command:

![](../../assets/7159cd0dac2e.png)

after:

![](../../assets/b835f5f72bbe.png)

WOWOWEEWAA

![](../../assets/403cfccc22a1.png)
