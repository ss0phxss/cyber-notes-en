# Domain

> **Draft.** This page is unfinished in the original ("I haven't finished, and I haven't even started either"); it is translated as written.

Structure:

What is a domain made of?

A domain is a network structure made of a collection of computers, servers and services that are connected to each other logically, communicate with each other, and are managed by a central entity (the DC).

A domain is usually made of the following things:

**DC** - domain controller - the server responsible for managing the domain, authenticating users, and managing objects and policy. It's the main server that performs the actions needed to manage the AD.

**AD** - active directory - a Microsoft service whose main role is to approve authentication and identification in the domain environment, while centrally managing all the devices and users in the domain.

**ntds.dit** - the AD's database. It sits on the DC, and its purpose is to store information about users, groups, objects and more...

**OUs** - organizational units - logical units that organize and group objects. Useful for applying GPOs.

**GPO** - group policy objects - policy that is applied to users, groups and objects in the domain in order to manage them and their security (password policy, access blocking, software installation).

**DNS** - a service that translates computer names to IP addresses, to enable communication between objects in the domain.

**End stations** - computers, servers, printers, shares. All of these are managed by the DC.

![](../../assets/2f089197f98f.png)

What is the DC's role in the domain??

I'll be referring to a domain of a Windows environment.

First of all, by definition: a DC is a server with the WINDOWS SERVER operating system installed on it, and the ACTIVE DIRECTORY service installed on it.

The DC's role in the domain is to be a server that hardens access to the domain through the matching and authentication process that it manages (Kerberos and NTLM).

The DC will usually be made of several things:

Operating system - usually WINDOWS, but LINUX can be used too.

LDAP service - a protocol that allows access to objects in the domain.

Time service - NTP (to make sure all the stations in the network are synchronized in terms of time).

Authentication service - KERBEROS or NTLM.

DNS service - translating computer names to IPs.

Encryption key management service - OPENSSL / AD CERTIFICATE SERVICE.

All of these components let the DC manage the domain and the network it sits in.

What is DC replication?

A situation where, if there are several DCs in the domain, there may be load on the domain, so resources need to be managed smartly, using CLUSTERS for example. The DCs need to update one another, if there are several of them, for example when something is updated about one of the users, in order to prevent inconsistency. This process is called replication.

Multi-master is a replication where the DC updates information and the changes are replicated to the other DCs. This is done through automatic links that manage the replication (KCC).

Replication is updated at different intervals, depending on the type of replication.

INTRASITE - replication within the same site happens every few seconds.

INTERSITE - replication between different sites happens every set amount of time.

SYSVOL - replication of GPO files and security policy among all the objects in the domain and the DCs.

What happens when there's a conflict between the information?

USN - a process that compares the timestamps of the changes, to make sure which change is the most recent.

How does an end station join the domain?

When we want to add a station to the domain, it first connects physically to the domain network. Then it's assigned an IP address, a DNS is set for it (the first way to reach the DC), and a computer name is set for it, made of the username followed by the domain name. This allows syncing the computer with the AD.

After that, every time the computer tries to access some resource, it will go to the DC with its details and ask for access. This happens through the NTLM or KERBEROS authentication technologies.

How does the NTLM authentication process work?

Authentication in the domain with NTLM takes place in three steps:

The user initiates communication with a server it needs to authenticate with, and to receive a service from.

The server returns a CHALLENGE to the user: a random number made of 8 bytes.

The user encrypts the "challenge" with its NTLM password and sends it to the server.

The NTLM HASH looks like this when it passes over the network. It's actually ENCODED UTF-16 and HASHED MD4:
Administrator::DOMAIN:500:aad3b435b51404eeaad3b435b51404ee:32ed87bdb5fdc5e9cba88547376818d4:::

The server receives the user's response and turns to the DC.

The DC pulls the user's NTLM password from the AD, or from the SAM table, or alternatively.

The DC performs the encryption in order to get the response it expects from the user.

The server compares the two results.

![](../../assets/6d02699d032f.png)

The NTLM HASH is called NT, but in addition there is an LM HASH, which is considered very old and insecure.

SAM

The SAM table stores information for local logins in the domain.

It seems like a table, but in practice it's a DB where WINDOWS systems store information about local user accounts, password hashes and other details.

This file is located at the path `C:\Windows\System32\config\SAM`

It's locked for regular users, but accessible with the SYSTEM user.

![](../../assets/7e8b6f7d4f36.png)

The SAM contains a username, SID, encrypted password or NTLM HASH, account state, and lots and lots of other properties like these.

A SID is a unique Windows identifier for objects in the domain. It contains specific information about each user and divides them into groups.

`S-1-5-21-3623811015-3361044348-30300820-500`

What mainly interests us is the last part, which identifies the type of user, called the RID.

| RID | Meaning |
|---|---|
| 500 | Administrator |
| 501 | Guest |
| 512 | Domain Admins group |
| 513 | Domain Users group |
| 1000+ | A regular user that was created |

KERBEROS:

An authentication protocol.

At the moment of logging in to the domain, a computer goes to the DC and asks it for a ticket. This ticket contains information about the user and the current time, encrypted with the user's password. In the end this ticket lets the user on the computer ask the DC for access to certain services in the domain, and if the DC recognizes the ticket as legitimate, it grants access to the requested resources.

If we look at the protocol "from a distance", what happens is that once the user gets the ticket from the DC, they can ask it for a special ticket called a "service ticket", in order to access various services. The DC, no matter what, will give them the service ticket, for the simple reason that it isn't the one that verifies whether the user is able to access this service or not. The one that verifies whether the user is authorized to access a certain service is the service itself. So, back to the point: the user goes to the service with the service ticket and asks it for access, the service verifies permissions and returns a response.

What is krbtgt?

A default user in the AD, created together with it. Its purpose is to authenticate tickets created in the Kerberos process and to act as the user of the KDC (key distribution center). The KDC is the entity in the domain that is responsible for authenticating users and handing them tickets.

This user is the service that will always be included in the TGTs that are sent, because it's a kind of default service.

We'll treat the DC as the KDC to simplify the explanation, but in general it's the part of the domain that performs the entire Kerberos process.

Now let's look at the whole process up close.

1. The user authenticates against the DC. They do it by sending plain information about the user and a timestamp encrypted with the user's password.
2. The DC returns to the user a ticket (TGT) that will be encrypted with the krbtgt password and a session key (a random string encrypted with the user's password). The ticket will include the user's permissions, the ticket's expiry and the username.
3. When the user wants to ask the DC for a service ticket (TGS) for a certain service, they send it the ticket (TGT) and information (a timestamp and more) that will be encrypted with the session key.
4. The DC will send the user the service ticket for the requested service, which will be encrypted with the service's password (every service has its service principal name, which includes the service account password), and along with it the new session key, which will be encrypted with the first session key.
5. The user sends the service ticket and information that will be encrypted with the second session key, to the desired service.
6. The desired service will decrypt it using a special Windows API and so verify the ticket. If it's verified, the service will allow access to the service.

The process takes place in the following steps:

![MS-KILE: Kerberos Network Authentication Service (V5) Synopsis, Microsoft Learn](../../assets/574651353e35.png)

How can the use of KERBEROS be bypassed?

The protocol will not authenticate using KERBEROS, but using NTLM. Why does this happen?

One of the important things to remember is that even though the Kerberos process may be the authentication process defined in the network, if whoever tries to authenticate against the DC does so not with its hostname but with an IP address, the authentication will necessarily be done with NTLM.

How can pre-authentication enabled be exploited?

The pre-authentication process verifies that a user really holds the password they're trying to authenticate with.

The user sends a request for a TGT in the AS-REQ process. The KDC asks the user for the TIMESTAMP together with the user's key (usually made from the hash of the password).

There are cases where the domain is configured to waive PREAUTHENTICATION, which makes it possible to send AS-REQ requests for that user without identifying with the password. The DC won't perform authentication, and will send the requested KEY, or the NTLM HASH.

As part of this misconfiguration, an AS-REP ROASTING attack can be carried out.

It's important to note that the tickets received from the DC include information in a certain format, which allows exploiting this if we manage to get unauthorized access (or simply ask the DC for it, lol) to one of the tickets, which, as mentioned, are encrypted with a user password/service password. You can try to crack the password using password-cracking tools like HASHCAT and the like.

In the case of Windows' default services, the user whose password the service ticket will be encrypted with is a computer account named "HOST", a built-in user inside the operating system. Its password is very complicated and basically gets reset every 30 days, so it's less relevant for attacks like brute force.

There's another default user called MSA that can behave like a computer account and allow slightly easier access, but of course its password also gets reset every 30 days.

What is GSSAPI?

A general API that lets programs use the Kerberos protocol without performing additional operations.

What is an SPN?

The SPN, or SERVICE PRINCIPAL NAME, is the identifying name that connects a service running in the system to the AD account that runs it. Every service in the domain has a unique SPN, so Kerberos knows which service is being accessed and who runs it, and it also inserts the SPN into the TGS.

In effect, a service account is the account in the AD that is associated with some service. This account runs with its own password, and has certain permissions.

The SPN is the unique identifier registered on a service account that states exactly which service it provides, for example `MSSQLSvc/sql.corp.local:1433`.

LLMNR:

Windows' LLMNR protocol lets a computer ask the network what the IP of a certain computer name is. It basically replaces the DNS process when there's no response from it. It uses port 5355.

NETBIOS:

An older protocol that also performs name resolution. It hasn't been used for a very long time, in systems above WINDOWS 95.

Basically, when there's an event where the network can't find, using the DNS, the IP that belongs to a computer name, the end station spreads a question on the network: who is this computer name. Any computer on the network can answer this question.

In some cases this can be useful, but in most of them it gets exploited.

If we're in an internal network (LAN / WAN), we'll want to listen to the traffic passing through.

When one of the users types a computer name incorrectly, with a spelling mistake for example, in order to get some service from it, the DNS won't be able to find the IP (because it doesn't exist), and so any computer on the network can answer that it is the computer in question. When the confused client tries to authenticate itself against the attacker's server, it will send it its NTLM HASH, which is open to exploitation.

LSASS:

A process in Windows systems that is responsible for authenticating users (login), keeping details in memory and managing GPO, and handling authentication protocols like NTLM and KERBEROS.

Basically, on every computer, LSASS keeps in memory the details of the users who were connected to it. Sometimes even with exposed passwords, HASHes, and Kerberos tickets.

Getting LSASS:

- Gaining control of a Windows computer in the network
- Creating an LSASS DUMP with tools like procdump.exe, MINIDUMP and more..
- Analyzing the DUMP with the MIMIKATZ tool
- Using the details that were found

LDAP:

One of the authentication solutions in the domain is LDAP, but it's mainly adapted for components/applications that don't belong to Microsoft. The protocol allows access to information from directories, like the AD. It allows not only authentication, but also regular interaction, like searches and access to computers, groups and users.

![](../../assets/4a9aaedb484c.png)

There are two types of logins in LDAP:

1 - Simple login - the user sends the LDAP server a login request with their username and password.

The server compares the password the user sent against the password registered with it, and if they match - fine.

The problem is that LDAP is completely CLEARTEXT, so encryption like LDAPS is very important.

2 - SASL BIND - an authenticated login using authentication processes such as NTLM or KERBEROS.

A user who is already authenticated in the domain with their TGT goes to a service that operates using LDAP.

The service performs SASL authentication, turns to the DC and pulls a TGS for the LDAP service.

Basically, the BIND authentication process works like this: the application (such as VPN / GITLAB...) does a BIND with a username and password to the AD. That means the application has a username and password defined for this process in advance. From the AD it pulls the information about the user.

For example, a service user, like the GITLAB service, is defined to the AD with user details that are stored in the gitlab.rd file

`bind_dn = CN=svcGitlab,OU=ServiceAccounts,DC=corp,DC=local`

`bind_pw = P@ssw0rd!`

That's how the service does a BIND to the AD and sends its username and password in order to authenticate against the LDAP.
