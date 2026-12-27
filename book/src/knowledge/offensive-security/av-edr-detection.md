# How AV and EDR Detect Threats

This page is the defender's view: how endpoint security products watch a machine, and what they look for. Understanding the monitoring is what lets you reason about alerts, write detections, and explain why an unusual process behavior gets flagged.

## 1. AV vs. EDR

| | **Antivirus (AV)** | **Endpoint Detection and Response (EDR)** |
|---|---|---|
| **Goal** | Prevent known threats at the gate | Detect, investigate and respond continuously |
| **Method** | Signatures (static hashes), heuristics, basic behavioral rules, simple sandboxing | Telemetry-driven: records process creation, registry edits, API calls, network sockets and DNS queries across the endpoint |
| **Strength** | Fast, cheap blocking of known malware | Correlates events into an attack chain, so analysts can hunt and isolate a host in real time |

## 2. How a product monitors running programs

- **User-mode hooking.** The product injects a monitoring DLL into every starting process and redirects the first bytes of selected Windows API / `ntdll.dll` functions to its own code. When a program calls one of those functions, the product sees the call first and can log, block, report or modify it.
- **Kernel callbacks.** The product registers a driver with the Windows kernel (for example `PsSetCreateProcessNotifyRoutine`, `ObRegisterCallbacks`, or a minifilter driver) and is notified when a process starts, a thread is created, a handle is opened, or a file or registry key changes. This layer is much harder for user-mode code to tamper with.
- **ETW and AMSI.** Event Tracing for Windows (ETW) streams detailed OS telemetry to security tools. The Antimalware Scan Interface (AMSI) lets script engines (PowerShell, .NET, JScript, VBScript, Office VBA) hand a deobfuscated script to the product right before it runs.

## 3. What each layer looks at, and what defenders watch for

| Layer | How it works | Key detection indicators (blue team) |
|---|---|---|
| **User-mode hooking** (`ntdll`) | Patches the start of `ntdll.dll` functions with a jump into the product's monitoring DLL | Modified `.text` section hashes in `ntdll.dll`; the `syscall` instruction executing outside `ntdll.dll` (instruction-pointer check); suspicious `VirtualProtect` calls on `ntdll` |
| **Kernel monitoring** | Kernel-mode drivers and OS callbacks | Loading of known vulnerable signed drivers; unsigned or anomalous driver loads; tampered kernel callback arrays |
| **Static analysis** | Scans files on disk using hashes, strings, import tables and byte signatures | High file entropy; missing or minimal import address tables; known packer section names (for example `.upx`) |
| **Behavioral analysis** | Watches runtime process trees, API sequences and parent-child relationships | Impossible parent-child pairs (for example Word spawning `cmd.exe`); unbacked return addresses in a thread's call stack |
| **Memory scanning** | Scans process memory for known patterns and suspicious page permissions | Executable memory (`RX` / `RWX`) not backed by a file on disk; threads starting at unbacked memory addresses |
| **Script and telemetry interfaces** (AMSI / ETW) | AMSI scans deobfuscated scripts before execution; ETW logs OS and runtime events | Memory writes to `amsi.dll` or `ntdll.dll`; a sudden drop in user-mode ETW events from an active process |
| **Application whitelisting** | Blocks any binary that is not explicitly approved or signed (for example AppLocker, WDAC) | Built-in system tools making network connections; legitimate executables loading unsigned DLLs from user-writable paths |
| **Sandboxing** | Runs suspicious files in an isolated VM to observe behavior first | API calls that query hardware specs or cursor position right at startup; unusually long sleep or delay calls |
| **Network monitoring** | Inspects DNS queries, IP reputation, TLS handshakes and traffic patterns | Periodic, fixed-interval beaconing; non-browser processes making external HTTPS requests; high-entropy DNS subdomains |

## 4. Using this as a defender

- **Layer your telemetry.** No single layer sees everything: a kernel callback, an ETW event and a network log together tell a story that each one alone does not.
- **Watch the monitors themselves.** Integrity checks on the hooked libraries, on loaded drivers, and on the telemetry stream (a feed that suddenly goes quiet) catch tampering early.
- **Prefer behavior over signatures.** Parent-child anomalies, unbacked executable memory and odd call stacks stay useful when a file hash is new.
- **Reduce the attack surface.** Application allow-listing, driver block lists and restricted script execution take whole categories off the table.

> This page covers detection only. It deliberately leaves out ways of defeating these controls.
