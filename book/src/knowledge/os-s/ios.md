# IOS

IOS is Apple's operating system for mobile devices like the iPhone and iPad. It was built specifically for a closed and controlled environment, meaning only Apple has full access to the source code and to the management of apps on the device. The goals are stability, efficiency, and above all high security. iOS is based on the same core infrastructure as macOS (that is, on the Darwin system), but it was adapted for mobile hardware and everyday uses like communication, multimedia, and browsing.

---

**The architecture of iOS**
iOS is built in layers, from the hardware up to the user interface.

At the bottom layer is the Darwin core, which manages resources, memory, and files.

Above it are the Core Services and Core OS layers, which let apps communicate with system components in a secure and limited way.

In the upper layers are graphical Frameworks (like UIKit and SwiftUI) that provide the user interface, and finally the apps themselves, which run in an isolated environment (Sandbox).

---

**Security in iOS**
iOS is considered one of the most secure systems in the mobile phone world, thanks to a strict approach to permission management and an almost complete block on direct access to the file system.

Every app runs inside a Sandbox, an isolated environment that doesn't let it access the data of other apps.

Code Signing is used heavily: an app must be digitally signed by Apple in order to run on the device at all.

The Secure Boot mechanism ensures that only verified versions of iOS are loaded at boot time.

Every component in the device (like the processor or the graphics chip) includes hardware-level layers of protection, especially with the newer processors from the Apple Silicon family (A-series), which also have a dedicated component called the Secure Enclave for storing sensitive information like Face ID or encryption keys.

[Android Hacking 101 (TryHackMe)](https://tryhackme.com/room/androidhacking101)

[iOS Analysis (TryHackMe)](https://tryhackme.com/room/iosanalysis)
