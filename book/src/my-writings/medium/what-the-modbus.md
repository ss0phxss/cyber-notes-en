# what the MODBUS?!

[![Logo](../../assets/7cfc948292fc.png)what the MODBUS; or — attacking SCADAMedium](https://medium.com/@shwajsophia/what-the-modbus-or-attacking-scada-535a7f74b16f)

What if i told you that you need to go through every single flower, to water it in the city? Or check the temperature of every centrifuge 👀 by yourself?

Sounds like a nightmare honestly, if only there was a system that, with proper configuration, could do it by itself automatically…
Well… There is and **it’s called SCADA**

![](../../assets/8db9e9309803.png)

### What is that?!

“SCADA (Supervisory Control and Data Acquisition) is a type of control system architecture that uses computers, networked data communications, and graphical user interfaces (GUIs) to manage high-level processes. These systems are critical for monitoring and controlling industrial operations, such as manufacturing, power generation, water treatment, and transportation”

In short — it’s an architectural system that can automatically manage sensors and other devices. According to the data it, for example, receives from the sensors, it can make “decisions” and take actions, such as adjusting equipment or triggering processes, to maintain and optimize the system’s operations.

It’s useful in tons of fields, from nuclear to financial systems AND THATS WHY it’s important to be familiar with it. It can be everywhere = it can be super exploitable.

![](../../assets/c15049e0cd2d.png)

### How it Works

1. **Human-Machine Interface (HMI)**: A user-friendly interface for operators to interact with the system.
2. **Supervisory Computers**: Collect data from field devices, process it, and display it on the HMI.
3. **Remote Terminal Units (RTUs)**: Devices that connect to sensors in the field and transmit data to the supervisory computers.
4. **Programmable Logic Controllers (PLCs)**: Industrial-grade computers that perform control functions.
5. **Communication Infrastructure**: Includes protocols like Modbus, DNP3, or proprietary systems to facilitate data transfer between devices.

The workflow involves field devices collecting data, which is then transmitted via communication protocols to the supervisory system for processing and decision-making. Commands can also flow in the reverse direction to control processes. (thanks for the explanation, wikipedia ad chatgpt).

### Attacking SCADA

After we learnt how it works, we can begin thinking how it can be vulnerable. Why would we think about it? Well…. Just because :)

Here are the main vectors:

#### Unsecured Protocols

SCADA mostly relies on protocols like Modbus or DNP3, which lack encryption or authentication mechanisms, it makes them obviously vulnerable to interception and manipulations

#### Legacy Systems

SCADA systems are sometimes built on outdated technologies that might lack the seciruty updates

#### Network Exposure

Sometimes SCADa systems are somehow connected to the world wide web network (or the internet), it can be because of different reason, but it’s the main vulnerability, because that’s how it’s exposed to dangers of the world

#### Weak Authentication

Default credentials, weak password policies, etc…

#### Physical Insecurity(?)

Honestly I’m not sure about it, but the sensors, RTUs or PLCs might not be very secured physically, which can lead to different scenarios

![](../../assets/d59184ba8390.png)

### Sooooo how exactly is it done?

1 — Find a way in. 2 — Weak point.

Exposure to the internet:

Probably the easiest way to get into anything (wether it’s a network, website or a SCADA system) is human engineering. If the system is somehow exposed to the WEB, for example with VPN, a fellow employee might receive an email that congratulates him on winning a cruise tickets… We all know how it goes, boringgg.

Protocols:

Modbus, a protocol used in SCADA communications. It’s works in a master-slave form, The system (SCADA) itself is a master, and the RTU/PLS are the slaves. The master send Modbus TCP packets to slaves, to communicate, and the slaves respond. The slaves can also initiate connection with a master to provide info.

One of the main problems with the protocol (besides encryption) is the lack of sessions. Modbus operates through short transactions, where the master sends a request to the slave, prompting a single action in response. However, due to the lack of authentication and weak TCP initial sequence number (ISN) generation in many embedded devices, it’s possible to inject commands without needing prior knowledge of any active session. As we say hit and run.

The protocol runs on port 502, that’s how it’s possible to detect the devices in the SCADA network.

#### How MODBUS works -

**The Request**
The function code in the request specifies the action the addressed slave device should perform. The data field provides any necessary information for the slave to carry out the requested task.

**The Response**
The slave echoes the function code from the request. The data field contains the results, such as register values or status information. If an error occurs, the function code is adjusted to indicate an error, and the data field provides an error code describing the issue.

**Registers**
The Modbus has registers (actions) that can vary in numbers from 1 to 65,535 and they have their own purpose each. How can we guess which is which?

*Coils (0xxxx)*
***Type****: Read/Write (binary values)*
***Usage****: Used for controlling digital outputs (e.g., turning devices on/off).*

*Discrete Inputs (1xxxx)*
***Type****: Read-Only (binary values)*
***Usage****: Represents digital input states (e.g., a sensor’s ON/OFF status).*

*Input Registers (3xxxx)*
***Type****: Read-Only (16-bit values)*
***Usage****: Holds analog input data like temperature or pressure readings.*

*Holding Registers (4xxxx)*
***Type****: Read/Write (16-bit values)*
***Usage****: Stores analog output data or configuration parameters.*

Well we can’t really guess, but we can sniff the traffic.By identifying which devices correspond to specific registers (for example reading sensor data), it’s possible to resend the packets and trigger actions/get information.

Modbus is pretty simple in it’s technology (also pretty old), it’s independent of the physical layer, by that it means that it can be used across different hardware configurations — like RS232, RS422, or RS485. Speaking of this, MODBUS limits the size of the PDU (certain part of a TCP packet that contains data of the protocol) to 253 bytes, it’s to allow the packet to be sent on a serial line — RS-485 interface.
Modbus adds an MBAP header (7-byte) to the PDU before sending it in a TCP packet. This header contains essential information for proper communication, like the transaction ID and length. The size of the header, combined with the Modbus PDU data, touches the maximum size of a valid Modbus packet.

What does it mean? — That sending a Modbus packet above the limit might cause unexpected behaviour. Great for us, crafted packet longer than 260 bytes that is sent to a MODBUS client or server could lead to a buffer overflow () if the client or server were programmed incorrectly.

BTW

NMAP has a “— script modbus-discover” that obviously discovers modbus.

And there are plenty of metasploit attacks to exploit, like master simulator or recon

![](../../assets/55ccc48da98b.png)

![](../../assets/0bded4896bb1.png)

The master has specific commands it can send to the slave to receive information

*Anyways metasploit is for noobs.*
