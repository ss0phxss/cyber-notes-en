# Assembly

Assembly is the language closest to a language that a human, and not the machine, can understand.

Basically, when we run some piece of software, it first goes through compilation, meaning all of its commands are turned into binary language, computer language. That's how a PE file is created.

If we want to know how the file works, we need to disassemble it. What does that mean? Turning the 1s and 0s that a computer understands into a language that we can understand too.

It's very important to understand that on every component and every computer the assembly is different, because it's affected by the type of processor that's running.

The processor architecture is the reason the processor interprets the same programs differently.

An Intel x86 processor can understand instructions differently from an ARM processor (in networking equipment, for example), for the simple reason that they handle instructions differently. This is called the instruction set architecture, ISA.

Assembly is made of the following components:

instructions - commands whose purpose is to command the hardware and define tasks.

operands - the definers that describe the type of data the instructions will work on.

mnemonics - terms such as MOV, ADD, JMP that serve as a "human-language" description of the instructions.

registers - fast memory units in the processor that are responsible for holding data in the CPU.

processor status register - a register whose purpose is to define the state of the processor or the result of an operation by means of flags.

---

### Assembly syntax:

![Assembly Language Programming - Need, Syntax and Development Tools -  Electronics Desk](../../assets/e3b0f23258ef.png) mov rax 5

The following example is meant to help us understand how a line of assembly code is built.

In this case it's an instruction (instructor) called mov, whose purpose is to move values from place to place.

The instruction moves the value 5 into the register rax. It's important to note that on Intel processors this is the correct syntax, but on AT&T processors the syntax is reversed: mov %rax $5.

Why does this happen and how? The registers are in the memory closest to the processor, meaning that this way the processor cuts down its processing time for tasks. So in order to perform a given operation, instead of going every time to the variable that holds the data required for the operation, the processor takes the value and puts it straight into a register close to it, so it can pull it out quickly.

| Instruction | Meaning |
|---|---|
| mov | move a value from place to place |
| lea | move an address from place to place |
| add/sub | addition/subtraction between values |
| mul/div | multiplication/division between values |
| pop/push | take out/push a value from the stack |
| cmp | comparison between values |
| jmp | jump to another location in the code |
| je/jne/jg/jl | jumps if equal/not equal/greater/less than |
| call | call a function |
| ret | return from a function |

![](../../assets/a5013067d89d.png)

![](../../assets/b47fb862f239.png)

These two functions are equal in what they do, but different in language. One is in assembly and the other in C.

---

Loops in assembly are expressed using the cmp instruction and, as a result, jcc.

The cmp instruction compares 2 variables to identify whether it meets the condition, and if so, a jump is performed.

Types of jumps:

<!-- The source ends here with no example. -->

The difference between a register and a pointer is that registers are the storage cells closest to the processor, and their purpose is to hold information that the processor needs immediate access to, function calls, operations and calculations. Example:

rax, rbx, rcx (64-bit registers in x86_64 architecture)

Pointers are meant to hold the memory address of some value. They point to a certain location in memory so that the processor knows where to go and where to take the information it needs from, for example:

mov rax, [rbx]

In this line, data was loaded into the register eax from the memory address rbx.

\* In assembly, square brackets indicate that we're not working on the value of the register itself, but on what's at its address. Basically the processor understands it like this: go to rbx, see which address is stored in it, go to that address and copy what's there into rax.

### Necessary, important, clear information:

Registers:

The registers closest to the processor are RAX (64-bit architecture) and EAX (32-bit architecture). They usually store the "urgent" data, like the results of calculations, system calls, and function results.

Values:

The RET return address is responsible for marking an address that the processor will return to once it finishes the current instruction.

The SFP value, or Saved Frame Pointer, is the value of the previous rbp that was saved when one function calls another, so that it's possible to return to the previous state after the function finishes and restore the stack to how it was.

The rsp value is a pointer that points to the current place in the stack (the place where data is stored while the program runs). Its value changes each time: with every push (putting a value onto the stack) and every pop (taking data off the stack) the rsp moves.

![](../../assets/f6760a912d0e.png)

The rbp value is the pointer to the start of the current function's stack frame. It's a kind of temporary base address for the function, a reference point (offset) for referring to parameters and variables.

The base address is the starting address of a segment in memory (like the code itself, the stack, libc...).

FLAGS

Flags in assembly describe the result of running arithmetic operations (addition or subtraction operations).

For example, ZF (or zero flag) means true or false. If its value is 1, the result is true. It's used when comparing 2 values and expecting that subtracting one from the other gives 0.

The TF flag is the trap flag. It shows up when debugging and there's an instruction that isn't working properly.

![](../../assets/21e0cbcadc2b.png)

![](../../assets/43808a0d5300.png)

### Calling Conventions

When data is passed between functions, there's a kind of protocol that defines how it's done.

---

### What are a prologue and an epilogue?

The prologue is the part responsible for opening a function before it runs. Its purpose is to prepare important registers, make room in the stack, and save the stack's address in case there's a need to return to it (SFP).

Sometimes the following process also happens:

mov rbp, rsp

This happens in order to save the value of the start of the stack (the RSP) inside RBP.

This makes it easier to calculate locations in memory: instead of calculating RSP+offset every time, it'll be RBP-/+ bytes.![](../../assets/a9a40e5e488e.png)

The epilogue "cleans" the stack, restores the essential registers, and goes to the Return Address in order to return.

Important to remember! Like any deletion on a computer, in memory too the value isn't really deleted but becomes free to be written over again (overwritten), which can lead to a vulnerability if you manage to read from memory that was supposed to be deleted (for example in functions that don't release parameters after they've been deleted).

When we start a new function, it looks like this:

First a call to the function, call func_tion

Then inside the function itself the prologue begins:

The call instruction basically saves RET on the stack and then jumps to the new function.

The prologue saves the old RBP, sets a new RBP, and creates room for variables, which shows up as the RSP going down.

At the end, the function finishes with the prologue:

Here RSP is reset and the stack that was saved in the function that ended is deleted, RBP returns to its previous state, and the RET instruction takes us back to where we were before we ran the function that just finished.

Example:

<!-- The source ends here with no example. -->

---

### Calling Conventions

Definitions that decide how the function handles parameters, how it returns data, and how and who cleans the stack and memory after a function completes.

There are 3 types: cdecl, stdcall, and fastcall.

The difference between them is really the entire conduct.

![](../../assets/80a9ac1a80d1.png)

Example:

A short function in C that went through compilation -

<!-- The source ends here with no example. -->

The function simply adds and then returns the calculated value inside the return statement.

The assembly code of this function looks like this:

<!-- The source ends here with no example. -->

What can be concluded from here is fairly simple: there are a lot of machinations (transfers) of values. It's important to remember the purpose of EAX in this case, which is that it's a register inside the processor, used for holding values during the function, for example during a calculation or for keeping values "close". In addition, the purpose of this register is to hold the value that will be returned in the RET instruction.

If a value was stored in EAX before the RET instruction, that's how we can know it's the value being sent back from the function.

This is what the stack looks like at the end of the function:

<!-- The source ends here with no example. -->

Comparisons in assembly code:

When we run constructs like if and the like, in assembly this is expressed using jumps: jmp.

I already talked about this, but I do feel like sharpening it up some more.

The most common case is the if implemented with cmp -> jmp. The cmp operation subtracts two values, for example cmp eax, 5, which says: do eax minus 5. When this happens, our ZF flag is adjusted (if the comparison is true and the subtraction resulted in 0, the flag's value is one, if not, then zero) or another flag, like SF (which checks whether the value came out negative or positive).

The jump (je/jne/jl/jg and more) will be according to the flag.

switch case - when our function is a kind of elif, we get a jump table, which means storing in it addresses for each case that might occur. It's really fast and convenient for the processor.

This will end up translated into something like this:

<!-- The source ends here with no example. -->

(edi changes to rdi because the need changed. In the case of a comparison we don't care that only the last 32 bits are read, whereas as a memory address we do care about all 64.)

---

### Boolean:

The most boring thing in assembly is definitely boolean and everything related to it:

There are cases where we'll run into a line that looks like this - xor rax, rax. The result of the operation will always be zero, because XOR of 2 identical numbers is always equal to 0. This is considered useful because it lets you zero registers faster than the MOV instruction (XOR executes faster, by one byte).

---

### Shifts:

SHL - shift left, moves all the bits to the left (like multiplying by 2).

SHR - shift right, like dividing by 2.

### Mathematical operations:

First it's important to understand the difference between a signed and an unsigned number.

An unsigned number is a positive number only; all the bits in this value are for the value itself. What that means you'll understand when we talk about the other type. This is what it looks like when we're talking about actual bits:

<!-- The source ends here with no example. -->

The other type, signed, is a number that can be both negative and positive. The leftmost bit is the MSB, and it's a sign bit meant to define whether the value is negative (1) or positive (0). Because we take one bit out of the 8, we're left with only 7 that can be used to define the value, meaning the values in it range from 127 down to minus 128:

<!-- The source ends here with no example. -->

It's important to remember that in assembly the value's type doesn't matter; the processor only "finds out" if we defined it using a marking, like signed int y = -5; // a signed number, or by using the relevant instructions, which we'll talk about later.

In addition, jump instructions differ between signed and unsigned values:

<!-- The source ends here with no example. -->

And of course in calculation results, because 11111111 will be interpreted differently (255 or minus one).

Multiplication/division operations:

A regular multiplication operation - MUL, a signed multiplication operation is called IMUL

A regular division operation DIV, a signed division operation is IDIV

It's important to notice that when dividing a signed number, the number being divided is very big, and there can be a situation where the value of the first bit, which represents whether the number is positive or negative, gets erased.

What you do is put a CDQ instruction before the division operation. Its purpose is to fill in the remaining bits according to the value in the register being divided, meaning edx, which sits before eax, will be either all 0 or all 1.

Basically:

When dividing a signed number using the IDIV instruction, it's important to remember that the number being divided is double the size, meaning the registers EDX:EAX together form the full number.

So that the sign of the number (positive/negative) is preserved in the high part (EDX) too, you run the CDQ instruction, whose job is to extend the sign in EAX into EDX.

![](../../assets/6b39ba056416.png)

If the number is positive, EDX will be filled with zeros.

If the number is negative, EDX will be filled with 1s.

That's how a correct representation of the negative or positive number is preserved in 64 bits.

### REP STOS/REP MOVS:

At first I didn't understand what they wanted from me, but after some mental effort and ChatGPT -

The REP instruction performs a "for loop" for us. It performs an operation a number of times, according to what was defined.

A simple explanation of REP STOSB, whose purpose is to write.

![](../../assets/454813c52f4c.png)

[![Logo](../../assets/ddfb330434a3.png)Windows x64 AssemblyTryHackMe](https://tryhackme.com/room/win64assembly)

[![Logo](../../assets/ddfb330434a3.png)x86 Assembly Crash CourseTryHackMe](https://tryhackme.com/room/x86assemblycrashcourse)

[https://www.udemy.com/course/assembly-for-reverse-engineering/learn/lecture/35569472?start=0#overviewwww.udemy.com](https://www.udemy.com/course/assembly-for-reverse-engineering/learn/lecture/35569472?start=0#overview)

- Hands-on practice:

  A digit converter whose purpose is to convert digits from binary to decimal, for example

  a very basic keylogger
