# EMBEDDED

An **Embedded Linux** system is a customized, trimmed-down, and efficient version of Linux, meant to run on devices with limited resources: small memory, weak processors, and limited storage space. Such systems are common in communication equipment, industrial controllers, cameras, IoT devices, and more. Even though the devices look "simple", they sometimes run critical systems (for example SCADA components) and manage critical functions in an industrial environment. An Embedded system usually has a Shell, specific services, and a minimal software package, and often also typical vulnerabilities, because of the difficulty of updating versions, the inability to manage security fully, and uneven manufacturing and maintenance circumstances.

![Where embedded systems are found](../../assets/embedded-systems.png)

*Image: SaM Solutions*

---

### SCADA

SCADA (Supervisory Control And Data Acquisition) systems are a family of industrial control and supervision systems used to monitor, control, and collect data from industrial processes and critical infrastructure: water, electricity, transportation, factories, and so on. SCADA systems make it possible to collect data from the field, process it on central computers, and issue commands to controllers that perform physical actions in the field.

![SCADA system components](../../assets/scada-components.png)

*Image: Revere*

#### Main SCADA components

**The sensors - Field Devices (Sensors / Actuators)**
Sensors (temperature, pressure, flow) and "executors" (valves, relays) that return analog or digital signals, usually connected to I/O modules.

**The I/O Modules**
Analog/digital modules that connect sensors to the PLC/RTU. They provide AD/DA conversion, filtering, optical isolation, and signal conditioning.

**PLC / RTU systems**

**The PLC (Programmable Logic Controller):** a real-time industrial controller, common in factories.

**The RTU (Remote Terminal Unit):** focuses on remote communication, telemetry collection, and remote commands, common in infrastructure (like energy/water).

The PLC/RTU run logic written in languages according to IEC 61131‑3 (Ladder Diagram, Function Block, Structured Text, Instruction List, Sequential Function Chart).

**Main server - SCADA Server / Master Station**

A main server for collection and supervision: it collects information, runs scripts/alarms, displays data to the HMI, and saves to the historian. It manages sessions and polling to the RTU/PLC.

**HMI (Human Machine Interface)**

A graphical interface for displaying processes, real-time diagrams, graphs, and triggering manual commands. It is connected to the SCADA server.

**Historian / Database**

An optimization repository for storing process data (time-series), sequence-of-events, alarms, and archival data for historical analysis and reports.

**Communication Infrastructure**

Media: RS‑232, RS‑485, ProfiNet, EtherNet/IP, Fiber, Cellular (3G/4G), Microwave, Satellite. Topologies: bus, ring, star, mesh. Sometimes SCADA over TCP/IP is used.

### Protocols in SCADA

**Modbus (RTU / TCP)**

A very simple protocol. It works with "operation codes" (Function Codes) such as reading states (Read Coils), reading registers (Read Holding Registers), or writing to a single register (Write Single Register). Every device has its own address (a slave address in RTU, or a TCP address with a Unit Identifier). The data is divided into different types: coils (bits), discrete inputs, input registers (read only), and holding registers (read/write, 16 bit). In the older versions there is no authentication or encryption, and if a fault occurs the device returns an exception code.

Modbus is the most common protocol in SCADA. It works in a MASTER-SLAVE configuration, on port 502. It has no authentication, no encryption and no session management, which means the protocol can be exploited with a simple MITM. In addition, the protocol is exposed to BUFFER OVERFLOW, <!-- The source sentence is cut off here. -->

**DNP3 (Distributed Network Protocol 3)**

A more advanced protocol. It supports binary and analog events, timestamps, and a sequence of events (Sequence of Events). It is also possible to add authentication to the secure versions, and it fits an event-driven environment better.

**IEC 60870 / IEC 61850**

Standards for electrical communication and industrial stations. IEC 61850 enables fast communication between station equipment using GOOSE (Generic Object Oriented Substation Events) and makes it possible to send instructions in real time. In addition, it supports MMS, which enables communication over TCP/IP.

**OPC / OPC UA**

A standard that lets different systems "talk" to each other. OPC UA is a modern and more secure version, with encryption and authentication, and it provides a rich information architecture and historical data storage.

#### PLC/RTU software and controllers

- Programming languages according to **IEC 61131‑3**: Ladder Diagram (LD), Function Block Diagram (FBD), Structured Text (ST), Instruction List (IL), Sequential Function Chart (SFC).
- The controllers run closed firmware or an RTOS such as VxWorks, FreeRTOS, QNX, or Embedded Linux.
- They include watchdog timers that return to a safe state in case of a fault, and several layers of protection for inputs/outputs (input/output redundancy, safety interlocks).

[Brilliant Premium | Learn Without Limits (Brilliant)](https://brilliant.org/subscribe/?close_path=/welcome/where-to-start/)

---

### Medical devices

A patient monitor such as the [Contec CMS8000](https://www.contecmed.com/productinfo/613024.html) is an embedded computer: it reads ECG, oxygen and blood pressure and can send them over wired or wireless network to a central station. In January 2025 CISA and the FDA warned that its firmware had hidden remote access behaviour that could send patient data out. **Lesson:** put such devices in an isolated network and watch what they talk to.

Medical software is a target too: [AI agents exploiting a zero day in a medical imaging app](https://www.cybersecurity-help.cz/blog/5701.html) (MONAI Label, a path traversal that led to root).

### Telecom

Telecom equipment is embedded as well. See [How Telecommunication Works](../networking/telecommunications.md).
