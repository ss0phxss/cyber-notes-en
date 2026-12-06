# macOS

Apple's macOS operating system is among the most convenient and polished for personal computers, and it was designed to work smoothly with the company's hardware. It doesn't just look nice and feel easy to use, it is also very well organized on the inside, with a design aimed at reducing security risks. Because of the tight integration between software and hardware, it is harder for attackers to inject malicious code or modify critical components without the system noticing..

![](../../assets/49fb145f8ace.png)

---

**What is its architecture**

It is based on a UNIX core (XNU) that combines the Mach kernel with UNIX services.

Modular architecture: a core system + userland (services, applications, and user interfaces).

Built-in layers of protection: sandboxing, permission management, and isolated system processes.

![](../../assets/9466ec1b6139.png)

In terms of security:

- **Code Signing & Notarization**: every application is checked and must carry a digital signature before it runs.
- **Gatekeeper**: makes sure the application comes from a trusted, approved developer.
- **XProtect**: a built-in anti-malware mechanism that detects malicious software.
- **System Integrity Protection (SIP)**: prevents modification of critical components, even by root.
- **TCC - Privacy & Permissions**: applications need approval before accessing the camera, microphone, or files.
- **FileVault**: full disk encryption to protect data.
- **Secure Boot / Secure Enclave**: verification of the boot chain and storage of cryptographic keys in an isolated way in hardware.

---

**The processor in macOS computers**

In the past, Macs used Intel (x86) processors, but starting in 2020 Apple moved to processors of its own making, the Apple Silicon series, led by the M1, M2, and M3. This move completely changed the architecture of macOS, both in terms of performance and in terms of security.

Apple Silicon processors are based on the ARM architecture, which is more energy efficient and allows very high performance with little heat. One of the things that makes them special is that everything sits inside a single chip (SoC - System on a Chip): the processor, the graphics processor, the memory (Unified Memory), the Neural Engine accelerator for artificial intelligence processing, and also the security components, all integrated together.

In terms of security, this is a huge strength for Apple. Inside the chip there is a component called the Secure Enclave, a hardware-isolated area where the encryption keys, the Face ID / Touch ID data, and the user's most sensitive information are stored. This means that even if the operating system gets breached, the critical data itself is still physically protected, because there is no access to it from outside this hardware layer.

In addition, the entire boot process of the computer goes through digital verification, what is called **Secure Boot**. The computer will boot only if every stage of the process is signed and verified by Apple, which prevents firmware changes or injection of malicious code at the boot stage.

So from a cyber point of view, Apple's processor is not just a performance component, but an integral part of the overall protection mechanism. It represents Apple's approach of Security by Hardware, meaning security that starts at the chip itself and not only from the software on top of it.

(I didn't know too much about this, I never touched a Macintosh except for literally touching it:))) )

[macOS Forensics: Artefacts (TryHackMe)](https://tryhackme.com/room/macosforensicsartefacts)
