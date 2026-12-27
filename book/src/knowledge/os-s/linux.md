# LINUX

> **Draft.** This page is unfinished in the original; it is translated as written.

Linux is an operating system with a kernel at its center, the core. The purpose of the core is to serve as the connector between the processor and the user. The user interface is really the shell. Its original name is bash, bourne again shell. Its purpose is to allow running commands and scripts, managing processes, and more, from a console/terminal.

Linux is open source, so there are many different versions and distributions. Some have a GUI and some are built entirely from CLI only.

### Structure:

![](../../assets/bf9df7881e8b.png)

The operating system is made up of a kernel that communicates with the hardware and receives commands from the shell, and the user, or applications and services, communicate with the shell.

---

### Kernel

The kernel is the core of an operating system, the core binary. It manages services, handles interrupts, system calls...

When a program performs actions like opening a file, it doesn't talk directly to the hardware. Instead it calls C library functions such as open(), which is translated into syscalls such as sys\_openat. That call creates a trap into kernel mode and passes control to the kernel.

In kernel memory there is a system call table. It contains pointers that identify which services to call from the kernel space. With rootkits, for example, it is possible to edit this table and perform syscall hooking.

**The kernel is made up of main components:**

The scheduler is responsible for managing the CPU between processes. Every process has a task\_struct in memory, where information like the PID, the process state, the context, and more is stored...

The memory management manages memory through units called pages. It manages memory virtualization and the MMU.

The VFS (virtual file system) provides a uniform, virtual interface over the relevant file systems. This lets the user and applications perform operations that will work no matter what the file system is.

The interrupt handler handles interrupts. That is any interaction with the system, like pressing a key on the keyboard. Every interrupt has a vector in the table that manages them (IDT). The kernel handles interrupts using ISRs, which are Interrupt Service Routines.

<https://github.com/proninyaroslav/linux-insides-ru>

#### BOOT process:

The BIOS/UEFI process is the process of initializing the operating system. The processor starts running the code stored in the BIOS or the UEFI. At this stage a basic hardware check is performed using POST - Power On Self Test, and it locates the boot device - hard disk, USB, and so on.

Once the boot device check is done, the processor loads the bootloader, like GRUB. It locates the kernel and the init file.

The bootloader loads the kernel into memory (a file like boot/vmilinuz/) and the init, which is a temporary file system in memory that provides basic tools for accessing the hard disk.

The initramfs or initrd are temporary file systems that allow identifying and installing essential drivers. The kernel starts the first user process, which is init. (It can also be systemd.) This process is responsible for initializing all the other components of the operating system, running initialization scripts, running services, files, network settings, and more.

When the installation finishes, the system reaches the runlevel or the target, which is multiuser.

BIOS/UEFI → Bootloader (GRUB) → Kernel + Initramfs → Init System (systemd) → user interface

### init

The init, or by its full name initiation, is the first user process that a Linux operating system runs when the kernel is loaded. It is the father of all the processes in the system, and it initializes the current state of the system. Its main goals are to bring the operating system up to a standard state in which all the services are running, to manage the runlevels, which are the different states of the operating system, like GUI or CLI, and of course to control essential processes, start them in order, and define them in advance.

There are several types of init systems. The first is etc/init.d/, which is script based.

In addition, the most modern is systemd, found in most Linux distributions. The process itself is in lib/systemd/ and it reads from service files in etc/systemd/.

These processes are managed with systemctl.

### DAEMON

A daemon is a process that runs in the background of the operating system. It "wakes up" automatically, usually together with BOOT. This process runs in the background as a service:

sshd, httpd, crond, systemd (the central service manager in Linux)

### SYSCALL

System calls, or syscalls, are a mechanism used by programs on the user space side to request services from the kernel space. It is a function that makes it possible to get from ring 3 (applications and programs) to level 0 through the kernel. The kernel provides a kind of API for services like opening files, reading and writing, creating processes, socket communication, memory allocations, and more.

![](../../assets/a3820b7f7cef.png)

### DEVICE DRIVER

A driver is a software component in the kernel whose role is to mediate between the kernel and a specific piece of hardware. The kernel doesn't communicate directly with hardware, it passes the information to drivers that implement the required operations.

Drivers live inside the kernel as compiled code or as a loadable kernel module (.ko)

Drivers are low level code that communicates directly with hardware, memory, PCI, and more, which means this is a potential for exploitation.

![](../../assets/4cd0eda7c4a5.png)

---

How do you configure a kernel before compilation, and what is the role of KCONFIG and MAKEFILE?

---

### KERNEL COMMAND LINE

A line of parameters that is passed to the kernel by the bootloader at boot time. These parameters make it possible to influence how the kernel operates, to enable and disable services and programs, to change settings...

How it happens:

<!-- The source ends here with no example. -->

Advantages: flexible (allows control over deep features without compiling)

Temporary or permanent (this setting can be changed during boot)

Allows disabling KASLR, running a custom init...

Allows debugging, adding a verbose setting, bypassing init...

---

### What is the difference between PROC and SYSFS?

The **PROCFS** - a virtual file system for displaying information about processes and the kernel.

The **SYSFS** - a virtual file system for displaying information about hardware devices and modules.

---

### Communication between KERNEL MODE and USER MODE:

Usually the interaction between the two modes is initiated by the user, whether through SYSCALLS, INTERRUPTIONS, or FAULTS. In cases where the kernel initiates a conversation with the kernel, it is done through NETLINK, or by writing into existing directories.

The NETLINK: a family of sockets meant for dedicated communication between the user and the kernel.

The PROCFS/SYSFC: the kernel can write relevant information into files in /proc/sys/kernel, and from there user mode can access and read them.

Signals: the kernel can send a signal that stems from some failure, or from the influence of a process, to the user, to inform it about that. For example SIGSEGV, SIGILL, SIGFPE and more...

### NETLINKS

A family of sockets whose purpose is to allow initiated communication between the user and the kernel. Modules or drivers in the kernel are able to send information through those same sockets, in user mode, and the DAEMONS handle them.

This is done by opening a conversation from the kernel side and from the client side, the kernel and the user communicate with each other, and then the conversation ends.

![](../../assets/ae93f730c769.png)

### EBPF

A virtual operating system that sits on top of the current operating system. It is an advanced logging and debugging solution that allows running code securely from within the kernel, and communication with the USER SPACE.

EBPF consists of code usually written in C. It uses syscalls unique to it, BFP() for example, to load the program into the kernel. EBPF can be dynamic and run as a result of certain cases, such as triggers, or run constantly. It is able to read kernel memory and receive syscalls.

EBPF keeps the relevant information in an EBPF MAP that is kept between the kernel and the user, which can be read using the same syscall mentioned above. In addition EBPF can send information and EVENTS directly.
This solution can be used to build logging systems, run scripts, and more... It can record information from the kernel like memory changes, network activity, process creation, file opening, and so on.

![](../../assets/f980797cdc72.png)

### KERNEL HOOKING

A technique in which some software, usually a driver or a rootkit, changes the execution flow of the operating system at the kernel level, in the core of the operating system.

The purpose of the hook is to "intercept" a syscall or internal kernel functions in order to change their normal behavior.

The technique is usually carried out by replacing pointers to functions:

- **System Service Descriptor Table (SSDT) Hooking** – changing the SSDT table, where the pointers to system functions are stored (like `NtCreateFile`, `NtOpenProcess`, etc.).
  An attacker can change the address of a function so that it points first to his own code, which does something (like hiding files or processes), and only after that calls the original function.
- **Inline Hooking** – injecting a direct jump into the beginning of a function in the core (adding a small piece of assembler code that jumps to a malicious address).
- **Interrupt Descriptor Table (IDT) Hooking** – changing the IDT table in order to intercept interrupt-level calls (like a keyboard interrupt).
- **Object Manager Hooks / IRP Hooks** – intercepting requests of device drivers (Device Drivers) through data structures like IRP or Callback Functions.

Changing the SSDT table, where the pointers to system functions are stored (like `NtCreateFile`, `NtOpenProcess`, etc.).

| Explanation | Name |
|---|---|
| Changing the SSDT table, where the pointers to system functions (like `NtCreateFile`, `NtOpenProcess` ...) are stored, replaces the pointer from a system function with malicious code. | **System Service Descriptor Table (SSDT) Hooking** |
| Injecting a direct jump into the beginning of a function in the core (adding a small piece of assembler code that jumps to a malicious address). | **Inline Hooking** |
| Changing the IDT table in order to intercept interrupt-level calls (like a keyboard interrupt). | **Interrupt Descriptor Table (IDT) Hooking** |
| Intercepting requests of Device Drivers through data structures like IRP or Callback Functions. | **Object Manager Hooks / IRP Hooks** |

Legitimate uses: defense systems that monitor syscalls, debugging...

Less legitimate uses: hiding processes, injecting processes, bypassing antivirus.

---

### KERNEL MODULE

A code file that is added to the Linux kernel at run time (a kind of plugin) in order to add new capabilities, without recompiling the kernel.

The module usually consists of:

INCLUDES - kernel libraries.

INIT function - a process that runs when the module is loaded into the kernel.

EXIT function - triggered when the module is removed.

![](../../assets/88743860b591.png)

The PRINTK() function is the equivalent of PRINTF, only for the kernel, because the kernel can't access standard output. Instead it writes to the KERNEL RING BUFFER.

The DMESG command - shows the kernel's log from its internal BUFFER. All the messages that the kernel and modules write using PRINTK appear there.

---

?? What is the kernel ring kernel

---

### Memory management in LINUX

Linux divides memory (RAM) into management areas (ZONES).

To optimize and manage allocations better, every ZONE has its own role and its own relevant range of activity.

The relevant zones are:

<!-- The source ends here with no list of zones. -->

The memory relevant to most kernel data is ZONE\_NORMAL. Inside this zone are all the kernel structures, INODE, BUFFER, TASK\_STRUCT and more... The memory allocated using VMALLOC, KMALLOC and so on actually comes from there, the memory that the kernel specifically needs to access directly.

When it comes to memory for USER MODE, the memory is allocated using MALLOC, through MMAP or BRK, but it is not managed directly by the zone, rather by PAGE TABLES.

In physical access, the kernel accesses those same tables through the MMU, but the user can only access the virtual range.

![](../../assets/bf71e4198175.png)

### PAGE FRAME

Memory is divided into fixed-size units of a PAGE, which is usually 4KB.

The PAGE FRAME is the physical location of a page in memory (RAM), and the PAGE is its logical, virtual representation. The mapping between the physical and the logical is done using the MMU (the memory management unit in the processor.)

To request or free memory pages there are the following main functions:

![](../../assets/b58835d40430.png)

![](../../assets/4659f3b08863.png)

Every allocation has a flag that determines which memory zone to allocate from, whether the memory needs to be zeroed, or whether it is a regular allocation or a critical allocation like INTERRUPT, and more...

**Example flag types (there are a ton!):**

GFP\_ZERO

A flag marking zeroing of the current page

GFP\_KERNEL

A regular allocation into the kernel's ZONE\_NORMAL

GFP\_USER

An allocation to memory that belongs to the user process

![](../../assets/daaca65fd1a0.png)

In manual memory allocation there are several different types of functions, and they all have a different purpose too

The MALLOC function - an allocation in a regular user program, lives in USER SPACE and uses the LIBC library. It is managed in memory by LIBC with MMAP. Usable in applications and programs that don't require access to the kernel itself.

The KMALLOC function - an allocation of memory from the kernel core. It is a dynamic allocation and it is the same as the regular MALLOC, but it doesn't use libraries, because the kernel has no access to them. Limited maximum size, up to 1MB. Suitable for hardware access. Managed by the kernel's internal SLAB ALLOCATOR. Allows direct access to memory from inside the kernel.

The VMALLOC function - an allocation of contiguous virtual memory from inside the kernel, with an enormous size of up to GBs. The allocation is mapped through a PAGE TABLE and so is the access. The process is slow because of the dimensions the allocated memory can reach.

---

**What are SLAB and SLOB allocations and what is their purpose?**

Smart mechanisms inside the Linux kernel that manage memory allocation so that it happens quickly. Among them:

- **SLAB allocations** - allocations for the kernel that manage a CACHE of objects that are ready to use.
- **SLUB allocation** - an upgrade of SLAB that allows the recipient to... <!-- The source sentence is cut off here. -->
- **SLOB allocation** - a relatively simple allocation, useful for small systems.

**How do you access USER SPACE memory from inside a kernel?**

To access memory that was allocated for a user, from inside the kernel, there are special functions, such as `COPY_FROM_USER()`.

The purpose of these functions is to stop the kernel from accessing virtual memory in an unsafe way. Virtual memory is the type of memory the user has access to.

If a user sends the kernel an address that doesn't exist for them, the kernel will try to access it, and because the kernel can't handle such problems *by itself*, it goes into a system crash: KERNEL PANIC. Legitimate functions like `COPY_FROM_USER` verify that you are really accessing an existing, valid address.

**What is IOCTL and when do you use it?**

An IOCTL call is a special SYSCALL that lets a user process send custom commands and parameters to drivers. It's used when you need to set or fetch information that can't be done with READ/WRITE, mainly hardware changes or specific commands.

**How do you map memory (MEMORY MAPPING)?**

Memory mapping is done with MMAP: the user points to a virtual address in USER SPACE that is linked to a physical address, and the kernel handles the link through the MMU.

**What is TASK\_STRUCT and how does a kernel manage processes and threads?**

The TASK\_STRUCT is the structure that represents a process or a THREAD in Linux. The kernel keeps a list of STRUCTS, one for every process, and uses them to manage CPU scheduling, synchronization, state and more...

---

### What are INTERRUPTS and what is an INTERRUPT HANDLER?

An INTERRUPT is an asynchronous signal received by the processor, which notifies the kernel about an internal/external event that happened, such as pressing a key, data that arrived from the network, and some other details... When the signal arrives, the processor stops its regular activity for a second and triggers an ISR function.
The ISR is the function that handles every INTERRUPT and sorts out the possible problem at the speed of light. In order to handle the problem in depth, after the initial handling, TASKLETS are triggered. These are lightweight mechanisms that handle the problems that were created, like data processing and more... In addition, in more severe cases there is the work of WORK QUEUES, a more complex mechanism that creates a KERNEL THREAD, for actually handling the event.

### How does a kernel handle low interrupts (LOW LEVEL INTERRUPTS)?

LOW LEVEL INTERRUPTS are events received from the hardware.

1 - A driver belonging to some hardware device sends an INTERRUPT to the processor.

2 - The processor stops all its work at that moment and attends to the signal.

3 - The ISR performs an initial handling of the signal, only what it must, in order to let the processor keep working.

4 - If there is further processing that needs handling, TASKLETS or a WORKQUEUE are used.

5 - The processor goes back to work.

---

### The network layer in the kernel:

The network layer is the part responsible for routing, processing, and managing packets inside the core of the operating system. It is the foundation of all network traffic and handles protocols like ARP, UDP, TCP, IP and more... When a packet is received from the physical interface (a literal ethernet cable), the kernel goes through an orderly processing chain that filters, routes, and reads the packet.

**Packet flow in the network:**

1 - The network card (NIC) receives the packet from the cable\RF.

2 - An INTERRUPT is sent to inform the kernel.

3 - The kernel processes the signal in the ISR and passes the packet to NAPI.

4 - The kernel passes the packet through a chain of filtering and analysis (routing, NETFILTER and more).

5 - The packet is passed to the relevant layer (kind of like in the OSI model).

### NAPI - NEW API

A Linux mechanism for improving network performance and significantly reducing the INTERRUPTS the processor has to deal with. When a network signal (INTERRUPT) arrives, NAPI creates a kind of loop that processes each packet in turn, and when there are no more packets, it brings the INTERRUPTS back into action.

### The NETWORK QUEUES mechanism:

A mechanism that manages incoming and outgoing packets in network queues (RX\TX). It makes it possible to reduce loads on the NAPI mechanism.

![](../../assets/6fdcccc3315f.png)

---

### The architecture of the file system in Linux looks like this:

![](../../assets/7a07661e0042.png)

The file system in Linux is built in layers, (I couldn't be bothered to write it, copy-paste from CHAT:)

User Space (user space)
Applications (like ls, cat) perform file operations through system calls (open, read, write).

System Call Interface (SCI)
The middle layer between the user and the kernel — every call like open() arrives here.

Virtual File System (VFS)
A general, uniform interface that is independent of format. The kernel works against the VFS and not against the specific file system.
It provides general structures like inode, dentry, file\_operations.

File System Drivers
Dedicated modules for each type of file system (for example ext4, ntfs, tmpfs). They translate the general commands into operations against the disk.

Block Layer
A layer that manages access to physical blocks on the disk – reads, writes, scheduling, etc.

Device Drivers (Disk Drivers)
Device drivers that talk directly to the hardware — disks, SSD, USB and more.

---

Basic Commands:

cd /Desktop - a command that allows moving between directories

ls -la - a command that lists the contents of directories (the flag lets you see hidden ones.)

pwd - view the full current location

mkdir - create a directory

rmdir - delete a directory

rm - delete a file

cat - print the contents of a file

echo - print input

grep - search for a specific value in a file

touch - create a new file in the directory

cp - copy files from place to place

mv - move files from place to place

awk - search by regex in a file

diff - compares the contents of two files

tee - prints the output of a command after it runs into a file

locate - search for a file in the file system

find - looks for a file inside a directory

sudo - run with admin permissions

su - switch to using another user when running a command

whoami - view the username currently in use

chmod - change permissions for operations on a specific file

chown - change ownership of directories, files

useradd - add a user

passwd - set a password

userdel - delete a user

adduser - a more advanced way to add a user

ps - status of services

uname - details about the machine

systemctl - managing services

[curl](../tools/curl.md) - transfer data using HTTP

wget - downloads files from a URL

netstat - details about communication settings

traceroute - track the hops of a packet

nslookup - DNS request

man - detail and explanation of a command

apt install - download packages and packages

![](../../assets/6e743bb303f8.png)
