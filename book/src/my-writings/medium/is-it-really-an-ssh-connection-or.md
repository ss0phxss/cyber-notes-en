# Is it really an SSH connection or...???

[![Logo](../../assets/7cfc948292fc.png)Is It Really an SSH connection, or…???Medium](https://medium.com/@shwajsophia/is-it-really-an-ssh-connection-or-a29abee240f3)

“Well, the traffic seems legit, it’s just some ssh connections, whatever” — probably said somebody. But what if it’s not always so straightforward? Most of the time SSH connections are used for valid reasons, it’s known as a secure protocol that is not rare at all and we interact with it daily, but that’s not a reason to trust it blindly, because of SSH forwarding.

![](../../assets/6ac3054480c5.png)

**What Do We Know About Network Connections?**
In a network, devices use specific protocols to request access to services by using particular ports. When a device makes a request, it is intercepted by a router, which then forwards the request to the specific server or service. **However** not all ports and devices are “open to use”. FW and routers might block certain ports or connections for security reasons, preventing unauthorized access. YAY, does it mean that our network is secure? nope.

Port forwarding helps overcome restrictions. It works by making a router forward traffic from a specific port on the router to a designated port on a local device. This allows external devices to access internal services that would otherwise be blocked.

***SSH FORWARDING~***

SSH port forwarding (tunneling) extends basic port forwarding by encapsulating the forwarded data inside an encrypted SSH tunnel. This adds a layer of security that is not present in regular port forwarding.

What it actually means? No matter what, the data will be encrypted, which means even if there is any suspicion, it will be very hard to understand if there is actually a tunnel and what exactly is going on.

The main cons of using SSH forwarding are: Encryption of the data and a traffic, password/key authentication.

#### USES:

- Ethical reasons: Encrypts traffic (e.g., passwords, queries) in transit, Secure access to internal services from external locations, SOCKS proxy.
- Not very ethical reasons: Tunnels traffic through firewalls or proxies. The FW detects SSH connection (which is in most cases accepted at least to a certain parts of the network) and doesn’t suspect it being tunnel.

#### **HOW DOES IT WORK? :**

(Local forwarding)

This command sets up a forwarding, where any connection to localhost:8080 on source machine is forwarded through the SSH tunnel to site.com:80 through the ssh-server.com .

Basically what happens here is requesting site.com from localhost machine and it theoretically looks like this:

This request gets encrypted, because of the ssh tunneling. The encrypted packet (that looks something like: SSH headers, encrypted hexadecimal body) is being forwarded to the SSH server, that is going to decrypt the packet.

**WIRESHARK**

In wireshark it will look just fine. Doesn’t seem suspicious at all, if you don’t start to look into it.

### Types and reasons:

#### Local Forwarding

Forward local traffic securely to a remote service.

#### Remote Forwarding

Allow remote machines to access services on your local machine.

#### Dynamic Forwarding (SOCKS Proxy)

Act as a proxy server for multiple applications through a single SSH tunnel.

(There is part 2 coming out RN!!!)
