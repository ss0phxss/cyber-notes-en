# Defense Evasion: AV & EDR Mechanisms and Bypasses

## 1. Foundations: AV vs. EDR & Monitoring Architecture

### What is the difference between AV and EDR?

* **Antivirus (AV):** Preventive and signature/heuristic-based. It focuses on stopping known threats at the gate (file writes, execution) using static hashes, basic behavioral rules, and simple sandboxing.
* **Endpoint Detection and Response (EDR):** Continuous, telemetry-driven, and investigative. It records granular system events (process creation, registry edits, API calls, network sockets, DNS queries) across the entire endpoint, correlates them into an attack chain, and allows security analysts to hunt and isolate threats in real time.

### How does an AV/EDR monitor running programs?

* **User-Mode Hooking:** Injecting a monitoring DLL into every starting process to intercept Windows API / `ntdll.dll` calls.
* **Kernel Callbacks:** Registering official drivers with the Windows kernel (`PsSetCreateProcessNotifyRoutine`, `ObRegisterCallbacks`, Minifilter drivers) to receive notifications whenever a process starts, a thread is created, a handle is opened, or a file/registry key is modified.
* **ETW & AMSI:** Subscribing to deep OS telemetry providers (Event Tracing for Windows) and scanning dynamic scripts in memory right before execution (Antimalware Scan Interface).

---

## 2. User-Mode Hooking (`ntdll` Hooking)

A hooking technique that allows the AV/EDR to monitor syscalls executed in the Windows OS. The security product replaces the first few bytes of an `ntdll.dll` function (such as `NtReadVirtualMemory`) with a `JMP` instruction pointing to its own monitoring DLL, which inspects and logs which syscalls are legitimate and which are malicious. When a program calls an `ntdll` function, execution is diverted into the security product's environment first, allowing it to log, block, report, or modify the call.

### Bypassing Hooking

Because user-mode hooking occurs inside the process's own user-mode address space, it can be bypassed in several ways:

* **Direct Syscalls:** Instead of calling `ntdll.dll`, code invokes the syscall directly. Every Windows syscall (such as `NtWriteVirtualMemory`) is identified by a specific System Service Number (SSN)—meaning `ntdll` is merely a user-mode wrapper around that call. By writing assembly stubs from scratch, a program can transition straight to the kernel:
```assembly
mov r10, rcx          ; Standard Windows syscall calling convention
mov eax, 0x003A       ; Syscall number (SSN) for NtWriteVirtualMemory (OS-build specific)
syscall               ; Transition directly to kernel
ret

```


* **Indirect Syscalls:** Modern EDRs detect Direct Syscalls because the `syscall` instruction executes from outside `ntdll.dll` (meaning the instruction pointer `RIP` is in unbacked memory). Indirect Syscalls solve this by resolving the SSN in `eax` and then jumping (`JMP`) directly to the `syscall; ret` gadget *inside* `ntdll.dll`—bypassing the hook at the top of the function while keeping the kernel return address legitimate.
* **Unhooking:** Replacing the hooked `.text` section of `ntdll.dll` in memory with a clean, untouched copy loaded from disk (`C:\Windows\System32\ntdll.dll`) or a suspended known-good process (e.g., via tools like `pe-sieve`).
* **Hardware Breakpoints (HWBP):** Modifying `ntdll.dll` in memory alters its `.text` section, which EDRs catch via memory integrity checks. Using CPU debug registers (`Dr0`–`Dr3`) and Vectored Exception Handling (VEH) allows intercepting and redirecting execution flow without modifying a single byte of code in memory.

---

## 3. Kernel Monitoring

Monitoring system activity directly from kernel space using kernel-mode drivers and official Windows callbacks. Because user-mode code cannot directly tamper with kernel memory, this layer is much harder to bypass.

### Bypassing Kernel Monitoring

* **BYOVD (Bring Your Own Vulnerable Driver):** Rather than writing zero-day kernel exploits from scratch, attackers drop an older, legitimately signed third-party driver with a known vulnerability. Exploiting that driver grants kernel read/write primitives, allowing the attacker to disable or remove the EDR's kernel callbacks.
* **Kernel Exploits:** Exploiting unpatched vulnerabilities in the Windows kernel itself to elevate privileges and blind monitoring drivers.

---

## 4. Static Analysis

Scanning files and binaries on disk by comparing cryptographic file signatures (hashes), strings, import tables, and byte patterns against known threat databases.

### Bypassing Static Analysis

* **Obfuscation / Packing:** Compressing, encoding, or encrypting the binary so static scanners cannot inspect its strings, imports, or machine instructions until it unpacks itself in memory at runtime.
* **Polymorphism:** Modifying the binary's code structure, encryption keys, or junk instructions on every build/execution so that each copy produces a completely different file hash, defeating static signature lookups.

---

## 5. Behavioral & Dynamic Analysis

Analyzing *how* a program behaves at runtime rather than what it looks like on disk—tracking process trees, API call sequences, and anomalous actions.

### Bypassing Behavioral Analysis

* **Execution Delays & Junk Code:** Delaying malicious activity via `Sleep` calls or executing benign operations between stages to break behavioral correlation rules.
* **Indirect Execution:** Executing payloads indirectly through trusted interpreters (such as PowerShell, WMI, or `mshta.exe`) so malicious actions appear to originate from standard administrative tools.
* **Parent PID (PPID) Spoofing:** Manipulating process creation attributes so the spawned process appears to have a legitimate parent process (such as `explorer.exe` or `chrome.exe`) rather than an anomalous dropper.
* **Call Stack Spoofing:** Modern EDRs inspect the thread's call stack when sensitive APIs are invoked to verify that the call originated from legitimate backed modules. Spoofing stack frames makes calls from injected shellcode appear to originate from legitimate Windows DLLs.

---

## 6. Memory Scanning & Process Injection

EDRs periodically scan process virtual memory for known shellcode signatures, unbacked executable regions, and suspicious memory permissions—particularly regions marked `PAGE_EXECUTE_READWRITE` (`RWX`).

### Common Injection Techniques

* **Classic Shellcode / DLL Injection:** Allocating memory in a target process and executing code via `VirtualAllocEx` -> `WriteProcessMemory` -> `CreateRemoteThread`.
* **Process Hollowing:** Launching a legitimate executable (e.g., `svchost.exe`) in a suspended state, unmapping its legitimate image, writing a malicious payload into its memory space, and resuming the thread.
* **Thread Hijacking / APC Injection:** Suspending an existing legitimate thread or queuing an Asynchronous Procedure Call (APC) to execute shellcode without spawning a noisy new thread.

### Bypassing Memory Scanning

* **Memory Permission Flipping:** Allocating memory as Read-Write (`RW`) while writing the payload, then flipping permissions to Read-Execute (`RX`) right before execution—avoiding the highly suspicious `RWX` flag.
* **Sleep Obfuscation & Payload Encryption:** Keeping the payload encrypted in memory while idle. Advanced techniques (such as *Ekko* or *Foliage*) encrypt the implant's memory region and flip permissions to `RW` or `NOACCESS` during sleep intervals, then decrypt and restore `RX` permissions upon waking.

---

## 7. Script & Telemetry Interfaces (AMSI & ETW)

Windows provides built-in instrumentation for deeper visibility into runtime behavior and dynamic scripts:

* **AMSI (Antimalware Scan Interface):** Allows script engines (PowerShell, `.NET`, JScript, VBScript, Office VBA) to pass deobfuscated buffers to the AV/EDR right before execution.
* **SYSCALL Tracing & ETW (Event Tracing for Windows):** Tracks high-risk API/syscall sequences (such as `VirtualAlloc` -> `WriteProcessMemory` -> `CreateThread`) and streams detailed telemetry events to security tools.

### Bypassing AMSI & ETW

* **AMSI Patching:** Patching `AmsiScanBuffer` in the current process's memory so it immediately returns `AMSI_RESULT_CLEAN` or an error code, forcing the host engine to skip scanning.
* **Disabling User-Mode ETW:** Patching `EtwEventWrite` in `ntdll.dll` to prevent the process from emitting user-mode ETW telemetry (note: kernel-level providers like `ETW-Ti` emit telemetry straight from the kernel and cannot be disabled from user mode).
* **Breaking Syscall Patterns:** Using indirect syscalls or interleaving benign API calls to disrupt rigid sequence-based detections.

---

## 8. Application Whitelisting

Restricting execution across an organization so only explicitly approved binaries or signed publishers are permitted to run (e.g., via AppLocker or Windows Defender Application Control); all other binaries are blocked automatically.

### Bypassing Whitelisting

* **LOLBins (Living Off the Land Binaries):** Abusing trusted, pre-installed Windows binaries (such as `rundll32.exe`, `regsvr32.exe`, `msbuild.exe`, or `certutil.exe`) to proxy code execution or download payloads.
* **Signed Binary Abuse:** Using legitimate third-party binaries already signed by trusted vendors to load or execute arbitrary payloads.
* **DLL Sideloading:** Placing a malicious DLL alongside a legitimate, signed executable in a writable directory so the executable loads the malicious DLL via Windows' DLL search order.

---

## 9. Sandboxing

An isolated virtual environment where AV/EDR solutions detonate suspicious files to observe their behavior before allowing execution on the host.

### Bypassing Sandboxes

* **Time-Based Delays:** Calling `Sleep` or performing long, benign computations until the sandbox analysis window times out.
* **Environmental Checks:** Inspecting system artifacts at startup to detect virtualized analysis environments—checking CPU core counts, RAM size, disk space, MAC addresses, or telltale usernames/hostnames (e.g., `"sandbox"`, `"malware"`).
* **Human Interaction Checks:** Verifying genuine user activity—such as cursor movement, mouse clicks, scroll events, or keystrokes—before detonating the payload.

---

## 10. Network Monitoring

Inspecting DNS requests, destination IP reputations, TLS handshakes, and outbound traffic patterns to detect Command-and-Control (C2) communications.

### Bypassing Network Monitoring

* **Abusing Trusted Cloud Services:** Hosting C2 infrastructure or staging payloads on reputable platforms (such as GitHub, Azure, AWS, or Slack) so outbound connections blend in with normal enterprise traffic.
* **Domain Fronting & CDN Redirectors:** Routing C2 traffic through Content Delivery Networks (CDNs) so external network monitors only see connections to a trusted domain.
* **Malleable C2 Profiles & Tunneling:** Encapsulating traffic inside encrypted protocols (HTTPS, DNS, DoH) and shaping HTTP headers, URIs, and sleep jitter to mimic legitimate traffic such as Microsoft Teams or Windows Update.
