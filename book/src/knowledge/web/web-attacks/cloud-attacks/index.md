# Cloud Attacks

> **Draft.** This page is unfinished in the original; it is translated as written.

- **Cloud Platforms**: all the articles I wrote :)))
- **Cloud Services**: paths and explanations on PT, code analysis and research!
- **Cloud Models**: the knowledge base that, in my opinion, is required for understanding cyber at a minimum, and for understanding the red side...
- **Cloud Security Risks**
- **CDN**
- **Missconfigurations**
- **Credential Compromise**
- **Privilege Escalation**
- **Lateral Movement**
- **Resource Hijacking**
- **Supply Chain Compromise**
- **Broken Authentication**

## Storage tokens

A storage token (such as an Azure SAS URL) should cover only what its holder needs. In a SAS URL, `sr=c` means the whole container and `sr=b` a single blob. Then read the permissions (`sp`) and the expiry (`se`).

**The pattern behind many cross tenant bugs:** the server checks "are you logged in?" and forgets "is this yours?".
