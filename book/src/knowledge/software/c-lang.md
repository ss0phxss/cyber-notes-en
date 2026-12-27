# C lang

### A short history:

In the early 1960s the development of the UNIX operating system began, and it used a language called B. It was relatively limited in terms of efficiency and hardware support, so in the early 1970s they started developing a language that could be more advanced and more convenient for a user who goes down to deeper levels of development.
C lets you work with memory and pointers, structs, functions and more... With C, developers no longer needed to use only assembly to work with the hardware.

C++ is the extension with support for objects.

C# is a Microsoft extension of C.

Java, Python and Go are languages that were created at later stages and were influenced by C's syntax.

---

### COMPONENTS

COMPILER

A compiler's job is to translate code written in languages like C into machine language (bits) that the processor will understand.

The compiler's purpose is to process all the objects in the code, compile them into an intermediate language, ASSEMBLY, and then convert the assembly into an object that contains machine code with the extension .O or .OBJ.

LINKER

Its job is to take all the OBJECT files and the external libraries involved and join them into one final program, which will be our EXECUTABLE.

The linker merges object files into a single executable, loads standard functions (like MALLOC, PRINTF and more) and unifies them into one format.

LOADER

An operating system component whose job is to take an executable and put it into memory so the processor can run it.

The loader reads the program from disk into RAM

It allocates the program its memory by different, relevant areas:

Text - the code itself (instructions for the processor)

Data - predefined global variables

BSS - dynamic global variables (automatically initialized to 0 at the start of the program)

HEAP - dynamic memory

STACK - functions and local variables

When needed, it sets up DYNAMIC LINKING, which gets loaded into memory and tied to the program.

The LOADER knows how to identify the MAIN function or a single ENTRY POINT, from which it will command the processor to start running.

---

### Basic syntax

![](../../assets/ab4926dd8ab9.png)

---

### Working with ARRAYS:

An array (ARRAY) is a collection of data of the same type, written one after another. The array's values are stored one after another in memory, and you can quickly access an element by its index.

![](../../assets/248034f86817.png)

### STRINGS:

A string is used for storing text/letters. For example "שלום" ("hello") is a string of letters. C has no definition of strings; instead you use the CHAR variable type and create an array (ARRAY):

![](../../assets/8d82081f9fbb.png)

If we want to print a single character:

![](../../assets/f3cf3ab17ffe.png)

If we want to print starting from a certain position, we can define it using a pointer to that particular element in the array:

![](../../assets/47447d43b506.png)

### Working with STRUCTS:

Data types that let you bundle different variables under one "category", or one "super-variable".

![](../../assets/879e01da1b64.png)

---

### Memory management and working with memory:

First of all, the memory affected by our program is divided into HEAP or STACK, and in addition there can be a DATA AND TEXT SEGMENT.

As a reminder, even though we've gone over this a lot already: the HEAP is the memory managed manually by the code, with functions like MALLOC(), where structures, data and so on are stored. Of course the most important thing is to free the memory, because, as they say, whoever doesn't release doesn't get released, hence FREE().

The STACK is managed by the program, without human intervention. That's where the functions' local variables and more are stored...

The DATA segment is the memory of global or static variables that stays for the whole length of the program, and the TEXT segment holds the code's functions and instructions.

### Pointers:

A variable that holds the memory address of a specific variable, which allows direct access to memory through it.

![](../../assets/7b06857940f4.png)

![](../../assets/ae14d6b8685d.png)

Memory management itself is done with functions from the stdlib.h library, which contains:

malloc(size) - allocate a block of memory of a certain size

calloc(n, size) - allocate memory for a certain number of elements

realloc(ptr, new_size) - change the size of an allocation

free(ptr) - release memory

A common question is basically what the difference is between all of these, so here it is -

malloc allocates a block of memory of the size we chose, but all the data in it isn't zeroed from the start of the program. There's "garbage" data in there. It's relatively fast.

calloc allocates memory for a defined number of elements of a defined size, basically n*size. The advantage is that the values in memory are prepared in advance and will be zeroed in advance.

So malloc comes into use when I know in advance what I'm filling the memory block with and how it will look in memory, whereas calloc is more for long-term performance.

### Common memory problems - we talked about this too and will again, but it's very important, so:

Memory leak - MEMORY LEAK - memory is allocated without being released, which means the program eats memory for nothing and can even end up crashing the processor (tragic)...

DANGLING POINTER - a pointer that points at something that was freed and can lead to incorrect pointing (I don't know how to phrase it...)

SEGMENTATION FAULT - access to memory that doesn't belong to the program.

### Rules:

- Always free memory, every memory function must come with FREE().
- Initializing pointers INT *P = NULL is nice.
- Instead of doing complicated calculations, it's better to use SIZEOF(X) of a location in memory.

---

### Network communication (sockets):

Sockets are endpoints for communication between two processes, which means it's a kind of link created between two entities inside the network, or inside a single endpoint, that communicate with each other.

If it's a single computer, then the socket can be an internal link (between services, for example).

If it's several computers, then the socket is external and lets endpoints communicate with each other and not "lose" one another. The socket works this way on the network protocols UDP and TCP in order to communicate over the internet or the network in general.

![](../../assets/3b411fbe6318.png)

In C, to create communication, you can use a dedicated sockets API.

Using the dedicated functions, like listen(), bind(), and more...

The SOCKET works in a server-client form, so both one side and the other need to know how they communicate, be set up on the same ports for communication, and so on..

To define the relevant information, there are predefined STRUCTS that you only need to fill in when writing:

<!-- The source ends here with no example. -->

---

### What is a header file? Where are they and what even is it?

Header files are text files whose purpose is to tell the compiler which dependencies there are for running the program. They include function declarations (if I want to run a string function, I must have string.h as the declaration, because that's where all the functions that deal with strings are included).

For example: if I want to compare two strings, instead of doing a loop, subtracting, performing calculations and so on, which would take me several lines of code, I just use string.h and use the strcmp function, which does it by itself.

![](../../assets/1e7c0d99ddeb.png)

---

### What is libc?

The libc library is short for "c standard library", a code library that contains all the standard functions of the C language, like printf(), malloc(), system(), strcpy, and hundreds of other functions...

All these functions don't really exist directly inside our program; they're loaded from the libc.so file.

During the run, the operating system loads libc.so into memory, the address where it's loaded is kept in memory, and the processor will pull the instruction we want to run (like printf) from its relative location in the libc file in memory.

For example: if libc is loaded at address 0x7ffff7d00000, and the offset (relative location) of the printf instruction within the file is 0x045390, then the address of printf will be at:

<!-- The source ends here with no example. -->

---

### What's the difference between managed code and unmanaged code?

Managed code is code written in languages supported by the CLR (a runtime engine for languages like .NET, and PowerShell and more..). This is an engine that runs programs in an isolated runtime environment and not directly on the operating system. It manages runtime, memory, security, dependencies and more.

In languages like C# the code can be saved as an EXE, but it's still managed, because it runs inside the CLR. In a Python or PowerShell file the code (more precisely, a script) runs inside its own special interpreter, and is also considered managed.

Unmanaged code is code written mainly in C and C++, and it runs directly on the operating system, as an EXE or DLL.

In managed code it's harder to call unmanaged functions, like those of a DLL or the Windows API, so P/Invoke was created for that, which makes it possible to call those functions.

---

### Hands-on practice:

- Creating a "phone book" that allows adding, deleting, searching and updating contacts.
- Creating code that performs a network scan, at the level of ports up/down.
- Writing intentionally vulnerable software and then exploiting it - buffer overflow
