# ARP Protocol

*Originally published on Medium (in Hebrew): <https://medium.com/@shwajsophia/%D7%A4%D7%A8%D7%95%D7%98%D7%95%D7%A7%D7%95%D7%9C-arp-%D7%95%D7%94%D7%9E%D7%AA%D7%97%D7%96%D7%99%D7%9D-%D7%A9%D7%9C%D7%95-95d55e294f07>*

ARP, the Address Resolution Protocol, is a critical tool in the networking world. Its job is to match an IP address to its MAC address (the physical address), so that computers can talk to each other smoothly. Let's go through how it works, step by step.

### How does it work?

Say computer A wants to send data to computer B on the same local network. Computer A knows computer B's IP address, but to actually communicate with it, it also needs computer B's MAC address. So what happens?

Computer A sends an ARP request as a broadcast to every computer on the network. The request contains computer B's IP address.

Every computer on the network receives the ARP request, but only computer B, whose IP address matches, replies. Computer B's ARP reply contains its IP address and its MAC address.

Computer A receives the ARP reply and updates its ARP table: a small, convenient store of IP addresses and their physical (MAC) counterparts. Now it's ready to send the data to computer B using the right MAC address.

![ARP request and reply](../../assets/5351374448a0.jpg)

### Does that mean the opposite is RARP?

Actually, no!!!

There is also the Reverse ARP protocol, or RARP. As the name suggests, it deals with finding an IP address for a known MAC address. RARP was especially useful for devices with very little memory (like diskless POS terminals, the ones used to scan products at a checkout) that need to get an IP address on the network. It's important to remember that it finds the IP address for the requesting machine, and not for any other computer on the network.

How does it work?

Device A, a checkout terminal for example, needs to connect to the network so the cashier can ring up items. It connects to the network and sends a broadcast message to a RARP server.

The RARP server responds by assigning an IP address and sends it to device A as a unicast.

### And what about InARP?

There's also InARP, Inverse ARP, which, unlike regular ARP, is meant to find the IP address of a computer with a known MAC address. Here's how it works:

Computer A sends an InARP request as a broadcast on the network, containing computer B's known MAC address.

The computer whose MAC address matches replies with its IP address as a unicast.
