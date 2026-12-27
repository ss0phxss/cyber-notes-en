# ANDROID

Android is an operating system developed by Google, and it is considered the most popular operating system in the world, mainly for phones and tablets.

![](../../assets/523fc2829c51.png)

Android is an open source system, meaning its code is available to the public. This lets developers and various companies adapt it, modify it, and create unique versions of the system (XIAOMI, SAMSUNG). The system is based on Linux, which gives it a stable foundation.

The system was originally developed by a company called ANDROID INC, which was acquired by Google in 2005. Google is responsible for publishing security updates and for managing the Google Play Store app store.

In terms of security, Android includes layers of protection. One of the main ones is the sandboxing mechanism, which isolates every app from the rest of the system. With it, if an app gets breached, the damage is not supposed to spread any further. In addition there is Google Play Protect, which performs real-time scans and prevents the installation of suspicious apps.

![](../../assets/ab16ff8a3151.png)

The system also has advanced permissions mechanisms that limit apps' access to sensitive resources like the camera, the microphone, or contacts.

On the offensive side, the Android world is a pretty rich arena for vulnerability research and cyber attacks. Attackers exploit vulnerabilities in unsigned apps, in devices that haven't been updated, or in manufacturer interfaces that added insecure mechanisms and components to the system.

One of the common attack types on Android is Privilege Escalation (it allows raising permissions and taking control of the system). Another type is Malware disguised as legitimate apps, where malware pretends to be regular apps like games or useful tools (a classic).

---

Yes, there is a claim that comes up often, that it is easier to break into Android than into an iPhone, but let's go through why:

| Factor / reason | Short description |
|---|---|
| Version fragmentation (Fragmentation) | Many versions and no uniform updates, meaning vulnerabilities stay open. |
| Sideloading (installing from outside the store) | Installing external APKs, which allows running malicious code. |
| Open source: exposed vulnerabilities | Open source also lets attackers spot vulnerabilities. |
| Third-party ecosystem and dependence on libraries | Using vulnerable external libraries, wide exposure. |
| Manufacturer extensions (OEM customizations) | Manufacturer customizations sometimes include insecure code. |
| Permissions and user sensitivity | Users approve permissions for dangerous apps easily. |
| Old devices / no TEE/SE | The lack of a secure processor allows access to sensitive information. |
| Rooting / unlocking the bootloader | Opening up the system reduces protections and allows deep control. |
| Tools available to researchers 😄 | Tools like [Frida](../tools/frida.md) and APKTool make attacking easier. |
| Unofficial stores / open internet | Alternative stores contain more fake apps and malware. |
