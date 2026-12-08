# Active Directory, Kerberos, DNS and SMB

> **On your resume:** "Network & Domain Security: Active Directory, Kerberos, DNS, SMB, ..." and "Performed network and domain security assessments, analyzing authentication mechanisms, communication protocols, and system architectures."
>
> **Why it matters in interviews:** Active Directory and Kerberos are classic deep-dive topics. If they appear on your resume, expect to be asked to explain how Kerberos works and one attack with its fix. **How often it comes up: high.**

## What the interviewer is really testing

Whether you understand **how enterprise authentication actually works**, so that you can explain *why* an attack works, not just name it. For each attack class they also want to hear the **detection and the fix**.

## The knowledge you need

### Active Directory in one picture

- A **domain** is a set of computers, users and services managed centrally. **Domain controllers (DCs)** run **Active Directory (AD)**, the directory that stores users, groups, computers and policy (the database file is `ntds.dit`).
- **Group Policy (GPO)** pushes configuration. **Organizational Units (OUs)** group objects so policy can be applied to them.
- **LDAP** is the protocol used to query the directory. **DNS** is how clients find the DCs, so AD depends on it.
- Your own [Domain pages](../knowledge/domain/index.md) cover this structure.

### NTLM and Kerberos

**NTLM** is challenge-response: the server sends a random challenge, the client answers using a hash of the password, and the DC verifies. The password hash itself is enough to authenticate, which is why stolen hashes are useful to attackers (pass-the-hash).

**Kerberos** uses **tickets**, so the password isn't sent on every request:

1. **AS-REQ / AS-REP**: the client proves identity to the KDC (on the DC) and receives a **TGT** (ticket-granting ticket), encrypted with the key of the **`krbtgt`** account.
2. **TGS-REQ / TGS-REP**: the client presents the TGT and asks for a **service ticket** for a specific service (identified by its **SPN**).
3. **AP-REQ**: the client presents the service ticket to the service, which decides whether to allow access.

Remember the two key facts: **the KDC gives out service tickets to any authenticated user without checking whether they're allowed to use the service** (the service decides), and **service tickets are encrypted with the service account's password-derived key**.

### Attack classes, and why each one works

| Attack class | Why it works | Main defenses and detection |
|---|---|---|
| **Kerberoasting** | Any user can request a service ticket for a service account, then try to crack its password offline | Long random service-account passwords or **gMSA**, AES-only encryption; alert on unusual ticket requests (event 4769) |
| **AS-REP roasting** | Accounts with Kerberos pre-authentication disabled give out material that can be cracked offline | Keep pre-authentication enabled; audit the flag |
| **Pass-the-hash / pass-the-ticket** | NTLM hashes and Kerberos tickets can be reused as credentials | Limit admin logons, Credential Guard, short ticket lifetimes, tiered administration |
| **Golden / silver tickets** | With the `krbtgt` key (golden) or a service key (silver), an attacker can forge tickets | Protect DCs, rotate `krbtgt` twice, monitor for tickets with abnormal lifetimes |
| **NTLM relay** | The attacker forwards a victim's authentication to another server | **SMB and LDAP signing**, channel binding, disable NTLM where possible |
| **LLMNR / NBT-NS poisoning** | When DNS fails, Windows asks the local network, and any host can answer | Disable LLMNR and NetBIOS name resolution |
| **Password spraying** | One common password tried across many accounts avoids lockout | Smart lockout, MFA, banned-password lists, alert on many failed logons |
| **DCSync** | An account with replication rights can ask the DC for password data | Tightly restrict replication rights, alert on replication requests from non-DCs |
| **Certificate services (AD CS) misconfiguration** | Weak certificate templates let a low-privilege user obtain a certificate for a stronger identity | Audit templates and enrollment permissions (see your ESC15 notes) |
| **Delegation abuse** | Services trusted to act on behalf of users can be abused | Prefer constrained delegation, mark sensitive accounts "cannot be delegated" |

### DNS (a security view)

- **Reconnaissance**: subdomain enumeration, and a misconfigured **zone transfer** that leaks every record.
- **Subdomain takeover**: a record points at a deleted cloud resource that an attacker can claim.
- **DNS tunneling and exfiltration**: data hidden in queries. Look for long, high-entropy subdomains and abnormal query volume.
- **Cache poisoning and DNS spoofing**: mitigated by randomization and **DNSSEC**.

### SMB

- File and printer sharing, and a core Windows protocol.
- Risks: **SMBv1** (disable it; it was behind EternalBlue), open shares with weak permissions, null sessions, and **relay attacks** when signing isn't required.
- Defenses: require **SMB signing**, disable SMBv1, least-privilege share permissions, segmentation.

### Network reconnaissance

- **Passive** (no packets to the target: DNS records, certificate transparency, search engines) versus **active** (host discovery, port scans, service and version detection).
- Always inside scope, and tuned to be low-noise in production.

### Privilege escalation, by category

- **Windows**: misconfigured services or unquoted service paths, weak file or registry permissions, stored credentials, over-privileged tokens, unpatched local flaws.
- **Linux**: `sudo` rules that are too broad, SUID binaries, writable scripts run by cron, capabilities, kernel vulnerabilities.
- Universal fix: **least privilege, patching, and removing what isn't needed**.

## Say it like this

**"Explain how Kerberos authentication works."**

> "The client authenticates to the KDC on the domain controller and gets a TGT, encrypted with the krbtgt key. When it wants a service, it presents the TGT and asks for a service ticket for that service's SPN. That ticket is encrypted with the service account's key and presented to the service, which decides whether to grant access. The password isn't sent each time, and the KDC doesn't check whether you're *allowed* to use a service, which is why Kerberoasting is possible."

**"What's Kerberoasting and how do you defend against it?"**

> "Any authenticated user can request a service ticket for an account with an SPN, and that ticket is encrypted with the service account's password-derived key, so an attacker can take it offline and try to crack the password. Defenses: long random passwords for service accounts, ideally group managed service accounts, AES encryption, and monitoring for unusual service-ticket requests."

## Likely follow-ups

- **"Why does using an IP address instead of a hostname fall back to NTLM?"** Kerberos needs the SPN, which is tied to a name. Without a name, clients fall back to NTLM. (This is in your Domain notes.)
- **"What's the difference between a golden and a silver ticket?"** Golden forges a TGT using the `krbtgt` key (domain-wide). Silver forges a service ticket using a service account's key (one service).
- **"What would you check first on a new domain engagement?"** Domain structure, privileged group membership, service accounts with SPNs, accounts without pre-authentication, signing settings for SMB and LDAP, stale accounts and weak password policy.
- **"How do you detect these attacks?"** Windows security events (such as 4768, 4769, 4771 for Kerberos, 4624 for logons, 4662 for directory access), plus anomaly detection on ticket lifetimes and unusual requests.
- **"What is protocol research?"** Reading a protocol specification, capturing real traffic, and finding where implementations disagree with the spec or trust input they shouldn't. Your [Modbus](../my-writings/medium/what-the-modbus.md), [ARP](../my-writings/medium/arp-protocol.md) and [LDAP injection](../my-writings/medium/ldap-injection.md) articles are examples.

## Traps to avoid

- **Naming tools instead of explaining mechanics.** The mechanism is the answer.
- **Stopping at the attack.** Add detection and the fix every time.
- **Forgetting authorization.** "In an authorized assessment..." is a one-second phrase that shows maturity.

## Practice

1. Draw the Kerberos flow on paper from memory with the three exchanges and the keys used for each ticket.
2. For three attack classes in the table, say aloud: why it works, how to detect it, how to fix it.
3. Re-read your [Domain pages](../knowledge/domain/index.md) and your Medium articles on [LAPS](../my-writings/medium/laps-enumeration.md) and [SOCKS/SSH](../my-writings/medium/socks-proxy-ssh-forwarding-part-2.md), and be ready to summarize each in 30 seconds.
