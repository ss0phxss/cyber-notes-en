# Binary

Binary is a kind of computer language, the language the processor can understand.

The processor understands only 1 or 0. When the digit is 1 there's an electric current, when it's 0 there isn't.

Everything we know works this way, whether it's Bluetooth or radio, a hard drive or electronic keys. All of it works on electrical states of yes or no, current or no current.

---

Because we have no way of knowing what a sequence made of two numbers means, we use a different way of writing it down, one that's simpler and easier for the human eye to understand.

Decimal number - a counting system in powers of ten, made of all the numbers that we, as humans, use.

Binary number - a counting system in base two, made only of the digits 1 or 0.

![](../../assets/357e69e86620.png)

Hexadecimal - a counting system in base 16, made of the sequence of numbers from 1 to 9 and the sequence of letters A-F, which represent the digits 10-15.

Every four bits (binary digits) are one hexadecimal digit.

Instead of writing the following sequence: 0001110100111010 we can simply write: 1D3A

---

### Binary files:

Files (program files) made of sequences of binary instructions that the processor knows how to read and run. They usually come in fixed formats: on Linux this is an ELF file, on Windows they're EXE and DLL files.

When creating a file (for example a program in C), we can turn it into an executable using a compiler. For example, the GCC compiler converts files to binaries in Linux environments.

### Structure of an executable file:

HEADER:

Located at the start of the file, it contains a signature that identifies the file type (MZ for Windows or ELF for Linux), and metadata. Inside the metadata there are:

the file version, the architecture (86 or 64), the start address for execution (entry point), libraries to load, and section tables.

The entry point is the address from which the instructions start running, the first function the processor is going to go through. Sometimes it's the start of the main function or libc_start.

Sections:

![](../../assets/fc17986d05ae.png)

Each section is made of data that will eventually be loaded into memory as needed.

![](../../assets/c50e1b3d6425.png)

**How does a program run and get loaded into memory?**

The loader (the file loader) reads the file from disk.

It checks the header.

Each section is mapped into memory according to a virtual address that was determined. text is loaded into the code area, with execute permissions, data and bss go to the data area with write permissions, and so on...

The operating system sets memory permissions and allocates the stack and heap.

To start the program, it jumps to the entry point.

**How does memory work with binary files?:**

Before the file actually runs, the operating system loads the following segments:

The TEXT, which contains the program's machine code.

The DATA SEGMENT, which holds initialized global variables, meaning variables that were defined in the program.

The BSS, which contains variables that are not defined in the program.

The Shared Libraries, which are loaded into memory at their own base address.

The Base Address - the first address to which each segment or file is loaded.
Say our main function starts at 0x40000. That's the base address, from which the rest of the functions and addresses are calculated, relative to it.

During the run, memory usually gets filled with the following parts:

The heap, managed by commands like malloc(), or new.

The stack is used for function calls, storing parameters, the RET address, and the SFP address. Every run creates a new stack frame.

The RET address is the return address, and it tells the processor where to go back to when it finishes running a given function.

For example, when there's the following program:

<!-- The source ends here with no example. -->

When it starts running, the program will begin executing main, and will reach the print_sum function. To know where to return after the processor finishes executing it, the RET address will point to where the processor was before, which is main. In addition, the SFP is saved, which stores the rbp value of main, so that we can get back to it later. The rbp is the objective marker of the location, relative in memory, of the starting point. The purpose of the "starting point" is to be the function's fixed anchor, from which you can access parameters and local variables in an orderly way. The rbp lets you access addresses before and after the rbp itself.

---

### Position Independent Executable:

A PIE file is an executable that doesn't depend on the location it runs from. All of its code can be placed at random addresses, all the functions and libraries. These executables are built from PIC, or by its full name position independent code, which is code that doesn't depend on locations in memory.

### Little Endian:

The way data is represented in computer memory. According to it, the smallest digit is the first one displayed.

Meaning, the least significant (smallest) byte is represented at a lower address, so it will be displayed first.

For example 0x12345678 will be represented as 12 34 56 78. It shows up mainly in Intel processors.

### Big Endian:

Represents exactly the opposite: the significant number is the first value.

For example 0x12345678 will be represented as 78 56 34 12.

![](../../assets/0885d826700d.png)

---

### GOT:

A table in memory called the global offset table is responsible for storing the addresses of external functions (like printf, malloc, etc., from libc for example).

Through the GOT, the processor knows which addresses to go to when it wants to run external functions.

In addition to the GOT, there's the PLT, which is meant to bridge between the GOT and the processor. The PLT is a small piece of code that the program uses when it needs to reach the GOT and pull an address for an external function.

Almost every program uses the GOT. If someone edits it, the processor will go to those addresses and be routed somewhere other than where it intended.

The GOT is a Linux technology. In Windows' case there's the IAT component, which exists inside the PE file. It's a table containing the addresses of external functions (like the Windows API or DLLs) that the processes import.

The PE Headers contain the list of DLLs the program needs in order to run (like kernel32.dll or user32.dll and more..).

The IAT contains the addresses of the functions from those DLLs.

Every time the program calls an API (for example CreateFileA), it's routed through the IAT to reach its address.

---

### SHELLCODE:

A term that is really, really important to know in the world of exploitation is shellcode. It's a piece of code in binary language written specifically to run a certain command, usually to open a shell.

For example: if we found a bug, like a buffer overflow, in some system and gained the ability to run code, we can inject shellcode into the buffer that will let us do anything we choose.

Basically, the name came from the main purpose of the thing: to open a shell.

If we're on a system that doesn't let us reach the shell, like a restricted one, we can inject the shellcode and make it open for us.

Usually /bin/sh will open a shell for us, but we can't put it into the buffer just like that, so we convert the command to binary, as in the following example, and put it into memory (usually through user input in the code):

<!-- The source ends here with no example. -->

After we've put the code into memory, all that's left is to find a way to point the processor to the address of the input, and that's a matter of editing RET (the return address).

### Other ways to write to memory:

User input - in software that accepts input from the user (a form/command/terminal/website...), a place in memory is allocated for the input that's entered. If the program doesn't verify the length, the program will be vulnerable to attacks like buffer overflow, meaning a write into the buffer that goes beyond it, or use after free. The goal is to overwrite other data that was in memory and make the program access what we slipped in.

Reading from a file: if the program asks the user for a file, or loads one on its own initiative (for example a DLL or a configuration file), it accesses it and loads its contents into memory, which can lead to the shellcode being read.

Sockets - programs that receive communication from the network (servers, services, websites) in one way or another copy the data arriving from the client into memory. If there's no data filtering, this can be exploited in an attack called remote buffer overflow.

Functions like mmap and malloc - the mmap function lets you define memory regions. Basically this function lets you define parts of memory in which programs can be run, meaning security mechanisms like the NX bit won't stop execution from that memory.

### Shellcode injection

Creating binary (hex) code whose purpose is to run from inside the process's memory.

Creating shellcode - there are many dark ways to create shellcodes, but among the easy ones is msfvenom, a [Metasploit](../tools/metasploit.md) tool that automatically generates stable SHELLCODE according to the operating system of the desired machine.

![](../../assets/4cb7bdca182d.png)

Once we've created the SHELLCODE itself, we want to inject it into memory and actually get it to run.

For that we need to create a SHELLCODE INJECTOR, which is basically a tool that will inject our code into memory. Injecting the code into memory is done by defining a location in memory (the size of the shellcode), injecting it into the memory, and then running it.

Hands-on practice:

- Creating a shellcode that will be injected into a process using the C language.

[![Logo](../../assets/ddfb330434a3.png)AV Evasion: ShellcodeTryHackMe](https://tryhackme.com/room/avevasionshellcode)
