# Buffer Overflow in WEB

A buffer overflow vulnerability is a software flaw that happens when a program tries to store more data in a buffer than it is supposed to hold.

When that happens, the extra data can spill into other places in memory and erase or change important data, which can cause unexpected program behavior or enable a security exploit.

Programs usually use buffers to temporarily store information such as user input or variables. If the program receives input that is too large, the extra data can change critical parts of memory, like function pointers, and affect the program's execution flow.

This can be exploited on purpose by sending input that overwrites specific parts of memory, and so taking over the program's behavior, injecting and running malicious code, or crashing it.

A simple example is a program that reads input of a fixed size of 10 characters. If the user types 15 characters, the five extra characters intrude into adjacent areas of memory and can damage important data or control structures.

An example of Integer Overflow:

![Integer overflow example](../../../../assets/96c1f2a131f0.png)

If we run the app and say e.g. that we buy 15 items, the app works as intended. Since one item costs 1 euro (which is fixed in this app), we have to pay 15 euros for 15 items.

However, if we say that we want to buy 2147483648 items, the system all of a sudden says that we have to pay a negative amount, i.e. we're owed money.

Why's that? Because the max integer value is 2147483647 (i.e., our overflow payload minus 1). By providing a value larger than the max value, it wraps around and becomes the lowest possible value, i.e. -2147483648.

[![Logo](../../../../assets/6c7463fbe035.ico)#securecodereviewchallenges #appsec #bughunting #ethicalhacking #cybersecurity | Florian WalterLinkedIn](https://www.linkedin.com/posts/florian-ethical-hacker_securecodereviewchallenges-appsec-bughunting-activity-7382671308746117120-_12J/?utm_source=share&utm_medium=member_ios&rcm=ACoAADtNIY4BfU9bYUgmRDuqtHg_ZXNrqpWXai8)

---

### How do Buffer Overflow attacks happen in a web environment?

**Input validation failures:**

Web applications receive input from the user through forms, URL parameters, or HTTP headers. If this input isn't properly checked for length and type, it's possible to send strings that are too long and exceed the capacity of the buffer in the code the server runs.

**Vulnerable libraries or functions:**

Web servers and applications sometimes rely on libraries or code in languages like C/C++ that don't do automatic bounds checking.

Functions such as strcpy(), strcat(), sprintf() or gets() can lead to a buffer overflow if they aren't used carefully and with proper length checks (as opposed to the safer functions like strncpy(), strncat(), snprintf(), fgets()).

**Exploiting the web server software itself:**

Server software like Apache, Nginx, IIS, or application servers (Tomcat, JBoss, and so on) can contain buffer overflow vulnerabilities. If such a vulnerability is exploited, it can lead to remote code execution ([RCE](../server-side-attacks/rce.md)) or to disruption of the service.

### Consequences of Buffer Overflow in a web environment

**Denial of Service (DoS):**

Writing critical data beyond the buffer's boundaries can crash the server or the application and deny service to legitimate users.

**Data disruption or corruption:**

Sensitive data sitting in adjacent memory can be wiped or changed, which causes wrong application behavior or damage to data integrity.

**Remote Code Execution (RCE):**

The most severe outcome: you can inject and run malicious code on the server, gain control of the system, steal information, or launch further attacks.

---

### Mitigation and prevention strategies:

Input validation: strict checks on every piece of input that comes from the user, length checks, filtering characters and unexpected components, to prevent unnecessary or malicious input.

Using "memory-safe" languages: using languages that handle memory automatically and check bounds, like Java, Python or C#, to reduce the risk of buffer overflow.

Secure programming practices: when you have to use C/C++, prefer safe string-handling functions and always do bounds checks before writing to buffers.

Runtime protections: using operating system protections like DEP and ASLR that make a buffer overflow harder to exploit.

Regular updates and patches: making sure the web servers, application servers and all the components involved are updated and patched, to deal with known vulnerabilities.
