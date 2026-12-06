# WINDOWS

Windows is the most widely used operating system in the world when it comes to laptops, desktop computers, and sometimes servers.

![](../../assets/f86b344e5512.png)

---

### **Processes**:

The Windows operating system works on the basis of processes (NO SHIT SHERLOCK).

A process is an entity created when functions, applications, or programs run. Every process has defined memory, code that executes, a PID, and permissions.

Processes are essential to how an operating system does its shared work.

When a process is created, it gets a unique identifier (PID), a virtual memory table, registers, a stack and more, permissions, and access to resources. Every process in memory gets a stack, a heap, a text segment, and data, and every process deals only with virtual addresses. The one managing the physical addresses is the MMU.

Every process is allocated a run time during which the CPU is focused on that process. When the time is up, the processor performs a context switch. The context switch, which is the move between processes, saves the registers of the current process (PCB), loads the registers for the next process, and the MMU updates the memory table.

The operating system prevents processes from seeing each other. Every process is allocated its own memory and has precisely defined access to files/network/drivers according to its permissions.

A process ends for several reasons: a self-initiated exit, finishing its run, murder (kill -9), or an error.

Every process is made up of threads (in Hebrew: "tahlikhonim", literally "little processes").

![](../../assets/5ffac4b5d71e.png)

The **Thread**: a running program launched from our main process, responsible for executing the code that sits inside the process. In other words, it tracks execution.

For example, for the process notepad.exe, whose PID is 5984 in this case, you can also see the operation, which represents the thread that is currently running.

![](../../assets/3f06ed627043.png)

---

### DLL - Dynamic Link Library

A library that contains pieces of code, functions, and standard resources that other programs can use dynamically at run time.

A DLL can be any file that ends in ".dll". It does not run on its own, it is called by other programs.

DLLs are divided into several types: system DLLs (they contain the most basic and useful libraries), third party DLLs (libraries created specifically for applications), and more.

Another division is core DLLs (libraries that are loaded with almost every program, like user32.dll) and supplemental DLLs (very common ones that are used in specific cases).

### How is a DLL loaded:

DLLs are loaded when the program starts, through the IAT (the Import Address Table), which lists the functions the program needs in order to run and which DLL each of them is loaded from.

A DLL can be called in two ways:

1 - At load time (load time linking) - when we add the DLL from the header file and it is loaded at compilation, which also includes the IAT.

2 - From the code itself (run time linking) - when the library is loaded from within the code, as in the following example:

<!-- The source ends here with no example. -->

---

### What is the Windows API?

function > windows api > ntdll > syscall > kernel

[System Services - Win32 apps (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/win32/api/_base)

The Windows API is a library responsible for the interaction between user mode and the kernel, in a standardized form.

![](../../assets/4b7213bceb54.png)

The general header file of the winAPI is windows.h, and we use it while writing a program that needs the capabilities of the Windows API.

[windows.h (Wikipedia)](https://en.wikipedia.org/wiki/Windows.h)

This **header** file is a sort of "father" of all the other headers related to the Windows API, because it includes almost all of them. That makes it very convenient to use. But if, for example, we want to include only the MessageBox function, we can use the header called winuser.h, and that way keep run time faster.

![](../../assets/59b7788cdd47.png)

Every Windows API function is classified by the last letter of its name:

![](../../assets/b7c1367e3197.png)

In addition, every function is defined as either input or output:

Of course, the windowsAPI is often abused for attacks, for the simple reason that it is low-level, so it can often sting (bypass) antivirus and so on. The most useful winAPIs in malware:

![](../../assets/ed0546dca332.png)

---

- Task: write code that builds malware with the windowsAPI

<https://github.com/ss0phxss/C_Injector>

[ShellCodeInjector.txt](https://688383584-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FeQ8eNIbyfo5XQ28ydUNK%2Fuploads%2F2VLHIusrYmmZoSUfE8vb%2FShellCodeInjector.txt?alt=media&token=92c3cc63-1b13-4b72-b01d-5e44d55d0933)

---

### NTDLL:

A core library of the operating system that enables low level communication with kernel services. It acts as a bridge between the user and the kernel. Through this DLL the system takes in syscalls, which are then executed by the kernel. ntdll is considered the lowest level of user level.

The library is loaded with almost every run of every program on the system, for the simple reason that almost every program needs a syscall in order to run. In addition, every C program automatically loads ntdll, even if the program doesn't call the windowsAPI directly but uses functions like malloc and so on.

The functions that run through this DLL are syscall functions, usually called \*nt or \*zw in Windows:

![](../../assets/f50436ce3515.png)

ntdll.dll is often used by EDR/AV through hooking, because it is the last stage at which the user has control over what happens "behind the scenes". Since attackers often try to evade detection and use ntdll functions directly instead of winAPI calls, the most effective way to scan the syscalls being executed is to monitor ntdll.
