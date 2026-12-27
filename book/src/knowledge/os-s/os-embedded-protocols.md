# Windows, Linux, Embedded and Protocols

## The essentials

### Operating system fundamentals (true on every OS)

- **User mode vs kernel mode.** Applications run with limited privileges. The **kernel** has full control of hardware and memory. A program asks the kernel to do things through **system calls (syscalls)**.
- **Processes and threads.** A process has its own memory space. Threads share it. The OS schedules them.
- **Virtual memory.** Each process sees its own address space, mapped to physical memory by the MMU. This is the isolation the OS relies on.
- **Permissions.** Users, groups and access control decide who can read, write or execute.

The [Linux](linux.md), [Windows](windows.md) and [Embedded](embedded.md) pages go deeper.

### Windows and Linux, side by side

| Topic | Windows | Linux |
|---|---|---|
| Identity | SIDs, tokens, groups | UID/GID |
| Privileged account | `SYSTEM` / Administrator | `root` |
| Services | Service Control Manager | `systemd` / init |
| Configuration | Registry | Text files, mostly under `/etc` |
| Execution format | PE (`.exe`, `.dll`) | ELF |
| Local credentials | SAM, LSASS memory | `/etc/shadow` |
| Logs | Event Log (event IDs) | `journald`, `/var/log` |
| Special permission bits | ACLs, token privileges | SUID/SGID, capabilities |

### Embedded systems

An **embedded system** is a small, purpose-built computer, such as a router, camera, controller or medical device. They often run a trimmed-down Linux or a real-time OS.

Why they're a security topic:

- **Limited resources** mean fewer built-in protections.
- **Long lifetimes and difficult updates** mean old, known vulnerabilities stay deployed for years.
- **Default or hard-coded credentials** and exposed debug interfaces (UART, JTAG, telnet).
- **Firmware** can be extracted and analyzed offline, which is where a lot of research happens.

### Industrial and operational systems (SCADA/ICS)

- **SCADA** systems monitor and control physical processes (water, power, transport). Components: **PLC/RTU** controllers at the field level, supervisory computers, and an **HMI** for operators.
- **Modbus** is a very common protocol. It's simple (master/slave, port 502) and has **no authentication or encryption**, so anyone on the network can read or write values.
- Priorities differ from IT: **availability and safety come first**. A scan that crashes a controller can cause real-world harm, so testing is cautious, usually passive or done on a lab copy.
- Defenses: network segmentation, allow-listed communication, protocol-aware monitoring, a DMZ between IT and OT. (The [Modbus article](../../my-writings/medium/what-the-modbus.md) is a strong example to bring up.)

### Network protocols: what to know cold

| Layer | Protocol | Key security point |
|---|---|---|
| Link | **ARP** | No authentication, so ARP spoofing enables man-in-the-middle on a LAN |
| Network | **IP, ICMP** | Spoofable source addresses; ICMP can be abused for scanning or covert channels |
| Transport | **TCP, UDP** | TCP's handshake enables SYN scans and floods; UDP is connectionless and easier to spoof |
| Application | **DNS, HTTP/HTTPS, SSH, SMB, LDAP, SNMP** | Each has its own authentication and exposure problems |
| Security | **TLS, IPsec** | TLS protects data in transit between endpoints. IPsec secures at the network layer |

Your [Networking](../networking/index.md) and [ARP](../../my-writings/medium/arp-protocol.md) pages cover the base.

## Check yourself

- **What's a syscall?** The controlled entry point from user mode into the kernel, for things like reading a file or creating a process.
- **What happens when you type a URL?** DNS lookup, TCP handshake, TLS handshake, HTTP request, server processing, response, rendering. Security matters at every step.
- **How would you analyze a firmware image?** Identify the format, unpack the filesystem, look for credentials, keys, hard-coded secrets and vulnerable components, then analyze the interesting binaries statically (and dynamically in an emulator).
- **TLS vs IPsec?** TLS secures a connection between two applications. IPsec secures IP traffic between hosts or networks (the basis of many site-to-site VPNs).
- **How does ARP spoofing work and what stops it?** An attacker sends false ARP replies so others map the gateway's IP to the attacker's MAC. Mitigations: dynamic ARP inspection, static entries for critical hosts, network segmentation, and encryption so intercepted traffic is useless.

## Common mistakes

- **Treating OT like IT.** Always mention safety and availability.
- **Assuming you can just patch it.** For embedded and OT, patching may not be possible, so compensating controls matter.
- **Mixing up layers.** Know which OSI layer each protocol sits at.

## Practice

1. Make your own one-page Windows vs Linux comparison from memory, then check it against those pages.
2. Explain "what happens when you type a URL" in 90 seconds, adding one security note per step.
3. Summarize the [Modbus](../../my-writings/medium/what-the-modbus.md) and [ARP](../../my-writings/medium/arp-protocol.md) articles in your own words.
