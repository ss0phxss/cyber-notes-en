# LAPS enumeration

[![Logo](../../assets/7cfc948292fc.png)LAPS enumerationMedium](https://medium.com/@shwajsophia/laps-enumeration-c658a6ad6449)

LAPS protocol is a Microsoft security feature designed to manage and secure local administrator passwords across Windows systems. It ensures that each computer on a network has it’s own unique, unreversible password. These passwords are automatically updated and stored in Active Directory, they’re protected by ACLs so only specific users can access them. Seems very secure, doesn’t it?

![](../../assets/f62c9d806534.png)

WELL. Not really…

Before we get into why, let’s talk about how it’s built:
- LAPS GP: a group policy that specifies how passwords of local admins are generated, stored or managed.
- LAPS client: a computer in the domain that receives the LAPS services.
- Attributes: AD scheme is storing the ms-Mcs-AdmPwd and ms-Mcs-AdmPwdExpirationTime, which are the attributes that store the local admin password and it’s expiration time in plain-text. It’s protected by ACL.
- admpwd.dll: the DLL that is set in the Group Policy, it makes sure the passwords are updated correctly and is responsible for updating the attributes in AD and in the SAM table.

I guess we all saw the vulnerable parts of LAPS by now — the ms-Mcs-AdmPwd and the DLL.

![](../../assets/0e1bb568321d.jpg)

> Imagine…

You compromise a domain user account but their privileges are limited.
Using LAPS, you retrieve the local admin password for a machine they log into.
With local admin rights you can:

- Dump credentials from memory (for example another user who is a domain admin).
- Use their credentials to escalate privileges further in the domain.

HOW?

First things first we have to make sure the target has the LAPS active, by checking the DLL file on the machine. It is located here: C:\Program Files\LAPS\CSE\AdmPwd.dll .

Well, what can we do now? The answer is simple — thanks to Microsoft we have POWERSHELL, which is a very powerful tool against (or for) Microsoft features.
Those are native cmdlets for managing LAPS, their main use is securing LAPS, but can also be used differently:

**LAPSToolkit** is a PowerShell tool for enumerating LAPS, it facilitates the enumeration with next commands:

[GitHub - leoloobeek/LAPSToolkit: Tool to audit and attack LAPS environmentsTool to audit and attack LAPS environments. Contribute to leoloobeek/LAPSToolkit development by creating an account on…github.com](https://github.com/leoloobeek/LAPSToolkit?source=post_page-----c658a6ad6449---------------------------------------)

The main differences are the Commands, they seem to be very similar, but have different purpose, the main reason for that is because the LAPSToolkit is offensive and the native cmdlets are defensive. The summarization of differences is in the image below…

![](../../assets/305c4521ea0e.png)

chatgpt — comparison between LAPSToolkit and native LAPS

**POWERVIEW** is also a PowerShell tool, but it’s main purpose is to gather info about domain or a specific system, mostly in AD enviorments

[About — PowerSploitPowerView is a PowerShell tool to gain network situational awareness on Windows domains. It contains a set of…powersploit.readthedocs.io](https://powersploit.readthedocs.io/en/latest/Recon/?source=post_page-----c658a6ad6449---------------------------------------)

### Exploiting LAPS

1 — Recon: The following command will help us to locate the users that can have LAPS enabled and have access to passwords.

After discovering the OU, we find the members of it :

The Users we receive — can access the passwords. After that we can check their other groups with net user.

2 — Exploitation. To do this we must have the user’s domain password, if we do , we can achieve the local admin password.

### How is local admin password useful if we have domain user password?

A regular domain user account typically has limited privileges, however, if we obtain the local administrator password:

We gain administrator access to the specific machine.
this allows us to disable security software, dump credentials, or install tools for further attacks

The same local admin password may be reused across multiple systems.

With a local admin account, we can authenticate to other systems (via SMB, WMI, or RDP) and gain admin privileges on them as well.

As a local admin, we can extract additional credentials from the compromised system using tools like:

- Mimikatz: Extracts plaintext passwords, password hashes, and Kerberos tickets from memory.
- LSASS dumping: Harvest cached domain credentials.
- NTDS.dit extraction (if access to a Domain Controller is achieved): Dumps all domain user hashes.

Using a local admin account can be stealthier than using a domain user account:

- Security monitoring tools often focus on domain accounts for abnormal activity and not local.
- Local accounts are sometimes overlooked in logging and alerting configurations.

![](../../assets/1f9a0da5667e.png)

### LAPS PERSISTANCE

Once we receive admin privileges, it’s possible to set the expiration time of the local admin password into the very far future, which will allow us to use the password (almost) forever. However if the GPO doesnt allow expiration time longer than in the policy, it’s not going to work…

### DLL 😏

[GitHub - GreyCorbel/admpwd: AdmPwd projectAdmPwd project. Contribute to GreyCorbel/admpwd development by creating an account on GitHub.github.com](https://github.com/GreyCorbel/admpwd?source=post_page-----c658a6ad6449---------------------------------------)

This GITHUB repository hosts the source code of the DLL, theoretically 👀by modifying it and injecting into the system, it’s possible to gain backdoor…
Theoretically that is the path… C:\Tools\admpwd\Main\AdmPwd.PS\bin\Debug\AdmPwd.PS.dll

![](../../assets/a697733fc234.jpg)
