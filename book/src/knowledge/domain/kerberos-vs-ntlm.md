# Kerberos vs NTLM

## In short

With NTLM, every server has to ask "who are you?" separately. Kerberos hands out a ticket that proves it. Because of that difference, with NTLM an attacker relays the authentication onward, and with Kerberos they look for tickets to steal or forge.

Both protocols are the basis of authentication in Active Directory, and most AD attacks abuse one of them. Understanding the difference explains why each attack works, not only how to run it.

## What is the difference?

- **Technical:** NTLM is a challenge-response protocol. The server sends a challenge, the client answers with a response based on the password hash, and the server checks it with the DC. Kerberos is based on tickets and a trusted third party (the KDC on the DC): the client gets a TGT, uses it to get a service ticket for each service, and presents that ticket to the service.
- **Simple:** NTLM is like showing an ID and waiting while the guard phones to check it. Kerberos is a signed entry ticket that you show at the door.

## How does the Kerberos flow work?

1. **AS-REQ / AS-REP:** the client proves its identity to the KDC and gets a TGT, encrypted with the `krbtgt` key.
2. **TGS-REQ / TGS-REP:** the client presents the TGT and asks for a ticket to a specific service (by SPN). It gets a service ticket, encrypted with the service account's key.
3. **AP-REQ:** the client presents the ticket to the service, which validates it without contacting the DC.

## How does the NTLM flow work?

The client asks for access, the server sends a challenge, the client answers with a response computed from the NT hash, and the server passes it to the DC to verify (pass-through).

## Common questions

- **Who authenticates whom?** In NTLM only the server authenticates the client (no mutual authentication). Kerberos can do mutual authentication.
- **When does Windows fall back to NTLM?** When Kerberos is not available: access by IP address instead of name, no SPN, the DC is unreachable, local accounts, or a machine that is not joined to the domain.
- **Which is safer?** Kerberos, but "safe" needs context: each has well-known attacks.

## Attacks by protocol

### NTLM

1. **Pass-the-Hash:** the NT hash is enough to authenticate, without the password.
2. **NTLM relay:** the attacker forwards a victim's authentication to another server (`ntlmrelayx`) and logs in to SMB or LDAP as the victim.
3. **Poisoning:** [Responder](../tools/responder.md) answers LLMNR/NBT-NS requests to pull in authentications, then NetNTLMv2 is cracked offline.
4. **Coercion:** PetitPotam, PrinterBug and similar force a machine to authenticate to the attacker, followed by a relay.

### Kerberos

1. **Kerberoasting:** any domain user can request a service ticket for an account with an SPN, and crack its password offline.
2. **AS-REP roasting:** accounts without pre-authentication expose data that can be cracked offline.
3. **Golden ticket:** with the `krbtgt` hash, a TGT can be forged for any user.
4. **Silver ticket:** with a service account's hash, a service ticket can be forged for that service only.
5. **Pass-the-Ticket / Overpass-the-Hash:** using a stolen ticket, or turning a hash into a ticket.
6. **Delegation abuse:** unconstrained, constrained and RBCD.

## Details worth knowing

- **Why does relay work easily with NTLM and not with Kerberos?** The NTLM response is not tied to a particular target unless signing or channel binding is in place. A Kerberos ticket is encrypted for one specific service.
- **NTLM defenses:** SMB signing, LDAP signing and channel binding, EPA, disabling LLMNR/NBT-NS, reducing or disabling NTLM, and Protected Users.
- **Kerberos defenses:** strong passwords or gMSA for service accounts, AES instead of RC4, rotating the `krbtgt` password periodically (twice), hardening delegation, and monitoring unusual TGS requests (for example event 4769 with RC4 encryption and an unusual SPN).
- **A precise detail:** the Kerberos RC4 key equals the NT hash, which is why Overpass-the-Hash works.
- **Time sync:** Kerberos allows only a small clock difference (5 minutes by default).
- **Port:** Kerberos uses 88.

## Deeper: the keys and the tickets

- **`krbtgt`** is a built-in, disabled account. Its only job is to lend its key to the KDC, which uses it to encrypt and sign every TGT. Each domain has its own, and its hash is stored in `NTDS.dit` on every domain controller.
- **A TGT holds** your identity and groups (the PAC), a lifetime and a session key. It never holds your password.
- **The session key** is random, made by the KDC at login. One copy goes inside the TGT (locked with `krbtgt`), one goes to you (locked with your key).
- **Golden versus silver:** the difference is not time, it is **which key was stolen**. `krbtgt` gives a forged TGT and the whole domain. A service or computer account key gives a forged service ticket for that service only, and the KDC never sees it, so the DC logs nothing.

| Service in the SPN | What a ticket for it opens |
|---|---|
| `CIFS` | File shares |
| `HOST` | Scheduled tasks and general management |
| `HTTP` | PowerShell remoting, web apps using Kerberos |
| `LDAP` (on a DC) | Directory access, including DCSync |
| `MSSQLSvc` | The database |

**LDAP** is not a competitor of Kerberos or NTLM: it is how you read and write the directory. You authenticate to it with one of them (or a plain-text simple bind, which needs TLS).

## LSASS

`lsass.exe` checks logins and keeps secrets in memory for single sign-on, so with local admin an attacker tries to copy its memory. [Mimikatz](../tools/mimikatz.md) (by Benjamin Delpy) is the best known tool, but signed Windows and Sysinternals components can also produce a dump ("living off the land"). **Defend and detect:** Credential Guard, LSA protection (PPL), and alerts on any process opening LSASS.

## To sum up

- NTLM authenticates again every time, so it can be relayed. Kerberos authenticates once and hands out tickets, so attackers go after the tickets.
- With NTLM you steal the authentication; with Kerberos you forge the ticket.
