# Getting Into a Network

**Initial access** is the first foothold. Most of the time it is not a clever exploit.

| Way in | What it looks like | Defense |
|---|---|---|
| **Phishing** | Fake login page, attachment, consent request | Phishing resistant MFA, mail filtering |
| **Valid accounts** | Leaked or reused passwords, password spraying | MFA, breached password checks |
| **Exposed services** | RDP, VPN, admin panels on the internet | Reduce exposure, MFA |
| **Vulnerable public app** | Injection, upload, RCE, unpatched VPN appliance | Patching, testing |
| **Supply chain** | A [malicious dependency](../software/malicious-dependencies.md) or a vendor's access | Vetting, least privilege |
| **Physical and Wi-Fi** | Rogue device, weak Wi-Fi password | Network access control (802.1X) |

## The order of work

1. **Recon:** names, domains, subdomains, exposed hosts, leaked credentials.
2. **Pick the weakest door**, inside the agreed scope.
3. **Get a foothold:** a shell or a session.
4. **Stabilise and record** what you did and when.
5. **Enumerate from inside:** who am I, what can I reach, then [escalate privileges](privilege-escalation-method.md).

**Password spraying** is one password against many users, slowly, to stay under lockout. Agree it with the client first: it can lock real accounts.
