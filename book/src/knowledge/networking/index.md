# Networking

> **Draft.** This page is unfinished in the original ("I haven't finished, and I haven't even started either"); it is translated as written.

What is a network?

A network is a collection of components that are connected to each other through communication components.

What is a network made of?

A network is made of different components whose purpose is to enable and streamline communication, among them:

**End stations** - end computers, like Windows machines for example, servers, phones and so on... Through end stations, users can get various services from the network.

![](../../assets/bdf694fe8266.png)

**HUB** - a dumb, first-layer component in the OSI model, whose purpose is to connect devices in a small network (LAN). A significant drawback: it works in a broadcasting mode, duplicating every packet that reaches it to all of its ports, which creates security problems (sniffing and so on) and collisions.

![](../../assets/68f2f4ede47a.png)

**Switch** - a smart component that works at layer 2 (Data Link). It connects end points to a local network, a LAN. Unlike a HUB, the switch maintains a MAC address table (MAC Table), which lets it send the packet only to the specific port of the destination computer, using unicast. This dramatically improves speed, efficiency and privacy on the network.

![](../../assets/79af68081e67.png)![](../../assets/62acc9b0a27e.png)

**Router** - a layer 3 component in the OSI model. It connects switches, meaning it allows routing between LAN networks, and as a result a WAN is formed.

Inside the router, interfaces are defined. Their purpose is to serve as connection points from one environment to another. It's a kind of definition of an entrance or exit of the device with a network cable or some other connection. For example, a connection between two routers is made on one specific interface, a connection to the LAN is made on another interface, and so on... (for example, one interface faces the organization's LAN and a second faces the ISP).

![](../../assets/18b18d9dc3e4.png)![](../../assets/5a2d8414e7be.png)

**Modem** - made of the words Modulator-Demodulator. It converts signals (for example from digital to analog and back). It's needed when the physical infrastructure doesn't support "pure" digital signals (like copper phone lines or cables).

The need for a modem comes from the fact that a lot of infrastructure isn't necessarily digital (speaking in 1s and 0s) but analog (electromagnetic waves, for example). So that both the computer and the infrastructure can interface with each other, you need a modem that converts the information. It isn't relevant for optical fibers, which transmit light (1s and 0s).

![](../../assets/ad1527a1014b.png)

**FIREWALL** - usually works at layers 3-4 (and also at layer 7 in Next Gen Firewalls). It's a point of filtering and inspection at the entrance/exit of the network. Usually the FW sits at the exit from the network, and rules are defined inside it that filter the incoming traffic, whether it's by IP or a packet passing over a suspicious port.

In many cases the FW is also a router, since it works at layer 3, which means you can define routes with it, and the FW knows how to route packets that reach it onward. As part of its capabilities, the VRF option is supported, which I'll go into later. A firewall differs from a regular router in that it works in a stateful way (it keeps the "state" of the conversation in memory) and doesn't just inspect each packet separately, and that's how it recognizes whether an incoming packet is part of a legitimate conversation that started from the inside. It filters traffic based on IPs and ports

Why is the FW considered layer 4? - Because it inspects packets not only based on their IP address, but also based on ports. In some cases the FW can also work at layer 7 and recognize specific applications, like YOUTUBE and so on...

![](../../assets/42aad247c6ce.png)![](../../assets/7238cd1644cd.png)

**Physical/logical port:**

Physical port - a socket in a component/end unit that connects to another component with a physical cable, and so allows communication between the two.

Logical port - a number (0-65535) at layer 4 that represents a service or application, and lets the operating system know which software to hand the information to (for example port 80 for HTTP). On top of it a dialogue is created between two components, for example a server and a computer. A port like this lets the device understand which software or service is communicating.

---

### Routing and traffic in the network

How is a packet routed in a network?

A packet is a unit of information sent over the network. It contains headers, which hold identifying information needed for that communication, and content (payload), which is the information meant to be delivered.

1 - The packet leaves the end station for the Default Gateway (the router).

2 - The router opens the header and reads the destination IP address.

3 - The router checks its Routing Table and looks for the most specific route (Longest Prefix Match) that contains the destination.

4 - According to an optimal calculation (Metric), it chooses the interface and the "next hop" (Next Hop), and sends the packet. At every hop, the physical packet is repackaged with new MAC addresses of the next router, but the IP addresses stay the same (except in cases of NAT).

5 - Default Route (0.0.0.0/0): the "default" to which the router sends every packet it has no specific route for in its table (usually, out to the internet).

Types of routing:

Static - routing that is configured by the network administrator, suitable for small networks

Dynamic - routing based on automatic routing protocols (OSPF, BGP, EIGRP and more...).

Routing table:

A table that every router holds in order to identify a route for packets.

When the router receives a packet, it checks its destination and looks for a match in the table. It chooses the next hop/interface according to an optimal calculation (metric).

![](../../assets/e9fb67f12a19.png)

The table also has a default route, which covers everything that has no defined route, and sends it to 0.0.0.0/0.

---

### Separation and virtualization technologies in the network

Virtual network, VLAN:

A logical split of one physical switch into several isolated networks at layer 2. A VLAN Tag is added to the packets involved (the 802.1Q protocol). A port that connects between switches and carries several VLANs in parallel is called a Trunk.

A VLAN lets you separate departments in the network, and so makes managing it more efficient. The switch adds a VLAN ID tag (an identifying number for the VLAN) to every packet sent in the network, so it knows which logical network the packet belongs to, even when it arrives over the same physical cable.

Virtual routing, VRF:

The "big brother" of the VLAN, but at layer 3. It lets one physical router hold several separate routing tables in parallel. This allows complete separation of traffic, so two different departments can use the same internal IP addresses on the same router without any collision.

---

### Sockets and the transport layer protocols (Transport)

In a network, when we want to allow a connection between several entities, whether it's an internal connection between services on one end station, or between different end stations, a SOCKET is created. It is a logical end point for communication. The socket is in fact a combination of an IP address + a logical port. It defines the channel between a process on computer A and a process on computer B.

This means it's a kind of link that's created between two entities inside the network, or inside one end point, that communicate with each other.

If it's one computer, then the socket can be an internal link (between services, for example).

If it's several computers, then the socket is external, and it lets end points communicate with each other and not "lose" one another. The socket works this way in the UDP and TCP network protocols, to communicate over the internet or the network in general.

Types of sockets:

TCP socket (SOCK_STREAM) - a reliable, connection-oriented protocol (Connection-Oriented). It starts with a process called the 3-Way Handshake (SYN, SYN-ACK, ACK) to make sure both sides are ready. It makes sure every piece of information arrives, and if something is missing, it asks for a retransmission. Great for file transfers, websites (HTTP) and SSH.

UDP socket (SOCK_DGRAM) - a wireless protocol, a kind of "fire and forget" (Connectionless). It doesn't verify arrival and doesn't perform a handshake. The advantage? Enormous speed. The drawback? Information can get lost. Great for video calls (Zoom), gaming and DNS.

---

Additional:

IPSEC protocol: a set of protocols whose purpose is to secure IP communication using authentication and encryption. It is the basis for most corporate VPN connections (Site-to-Site).

The key components in IPsec:

The Authentication Header (AH): provides authentication (to verify who sent it) and integrity (to verify that the information wasn't changed along the way). At this stage it doesn't encrypt the information!

The Encapsulating Security Payload (ESP): the critical component. It provides encryption. The information is packed inside an encrypted "envelope", which someone listening along the way can't read.

The IKE (Internet Key Exchange): the protocol that manages the "negotiation" between the two sides: how to exchange encryption keys and which algorithm to use.

Two modes:

Transport Mode: only the Payload (the information itself) is encrypted. The original IP Headers stay exposed. Usually used for communication between two specific computers (End-to-End).

Tunnel Mode: the original IP Header is encrypted together with the information, and everything is packed inside a new IP Header. This is classic tunneling. Used to connect two branches of a company over the internet, so that all the traffic inside the tunnel is completely confidential.

Enumeration - IPsec Enumeration: attackers try to scan the IKE on UDP port 500, to find out which encryption algorithms the organization uses, and to try to guess the Pre-Shared Key (PSK) by brute force.

---

MACsec (802.1AE): a security protocol at layer 2. Unlike IPsec, which encrypts at layer 3 and can pass between routers, MACsec encrypts the traffic at the Ethernet level (port to port, Hop-by-Hop). It protects against physical attacks on the network (like a foreign computer being plugged into a wall socket in the organization, or a Man-in-the-Middle inside the LAN).

SOCKS (Socket Secure): a proxy protocol that works at layer 5. It doesn't read the information the way an HTTP proxy does, but simply takes TCP/UDP requests from the client, routes them to the destination server, and returns the response. The common version is SOCKS5, which supports both authentication and UDP traffic. Really common in building tunnels and in browsing over Tor.

<https://youtube.com/playlist?list=PLIhvC56v63IKrRHh3gvZZBAGvsvOhwrRF&si=EmwcdoBF36cl_-iw>
