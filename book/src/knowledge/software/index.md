# Software

Getting to know computers

![](../../assets/43bea00d5346.png)

Before we dive into the world of exploitation and attacking, we first need to know what we're actually working on, right?

So yes, in the huge world of the internet, everything centers on an invention that started in 1946, the year the first computer was built. It was gigantic and did about 5000 simple mathematical calculations a minute, and that very computer, "ENIAC", paved the way for MacBooks, gaming PCs, and even the phone we hold in our hand 24/7.

So what is it actually made of?

Computers, no matter the manufacturer, are made of two things: software and hardware.

### Hardware

A collection of physical components that let the computer operate. Components like the motherboard, power supply, graphics card, RAM, disk, and so on. In short, everything gamer kids show off about.

![List Of Hardware Components Of Computer | Softwareg.com.au](../../assets/5ccef2e4b071.png)

Hardware can be internal or external. External is hardware we interact with as users, such as the screen, keyboard, and mouse, and internal is what usually hides inside the box.

### Software

The part of the computer responsible for connecting the user to the hardware. It is made of instructions and commands that the computer's hardware can execute. Basically, software is the operating system installed on our computer, whether it's Linux or Windows, both of which are software that lets us use our computer in a way we can understand.

Other software that exists in the world can be database systems, servers, SCADA components, networking components (Cisco IOS, for example), transmitters, compilers, some piece of code...

All the components of the computer are very important, but right now we'll focus specifically on the processor and then on memory.![](../../assets/755e91748985.png)

**Processor**: the component responsible for performing calculations and tasks. It's basically the brain of the computer.

The processor receives encoded instructions (machine instructions) and executes them in stages called FDEC (detailed below).

\*The processor is called a CPU and the graphics card a GPU. The difference is that the first performs general calculations and the second performs graphical ones.

**Memory**: used to store the programs executed by the processor and the data the programs use. In short: a temporary store of information that the computer needs in order to work.

![](../../assets/95a0590ee6c4.png)

There are several types of memory: primary memory, secondary memory, and permanent memory.

Primary is basically the RAM we all know, and the cache.

RAM is volatile memory, meaning that the moment the power is gone, it gets erased. It's used for temporary storage of data and instructions that the processor needs to execute quickly.

Cache memory is memory that sits inside the processor or very close to it. It's used for temporary storage of data loaded from the RAM.

For efficient use of memory, a processor uses something called "Registers". This is fast internal memory inside the processor where addresses and immediate data for processing are kept.

There are different kinds of registers, among them data registers, which hold the information the processor needs for immediate tasks and which hold intermediate results, and address registers, which serve as "pointers" and addresses to the next instructions to execute, to arrays, or to specific locations of variables in the memory stack, or registers that hold the instructions currently running on the processor.

Secondary memory is units that allow storing persistent information, whether it's operating system data, files, or programs.

This category can include a hard drive, an SSD, virtual memory (a storage unit the operating system uses when the RAM is full), and more...

Permanent memory: like ROM or flash, whose purpose is to store fixed code for starting up the OS or for connecting external devices (USB).

### How is data processed from the moment it arrives at the computer?

As I mentioned above, there's a process called FDEC, or the Fetch-Decode-Execute cycle:

Step one: receiving input from the user. Through a component like a keyboard or mouse, the input is sent to the computer.

The data passes through the I/O controller, and from there reaches the RAM or the processor.

Step two: FETCH. Getting the instruction from the RAM or cache by means of a pointer. The instruction is loaded into the IR component.

Step three: DECODE. Breaking the instruction into parts. The CU, which is a part of the processor, decodes the instruction and works out what it requires, whether it's some piece of data or some action on the processor's part.

Step four: EXECUTE. Carrying out the instruction. This can be done by performing a calculation, editing memory, or displaying output on the screen.

Step five: WRITEBACK. Saving the result in a register or in memory.

### How do operating systems manage memory?

The memory itself is divided into several areas, for the computer's "convenience", if you can even say it like that hahahahaha.

HEAP: an area for storing dynamic data.

STACK: an area for local storage of functions, parameters, and temporary variables.

SHARED MEMORY: memory that is shared between processes that need it.

VIRTUAL MEMORY: a unit of memory on a hard disk that serves as a backup for the RAM.

### The difference between stack and heap:

In general, these two types of memory are very different. The stack allows fast memory allocation and fast data access, it's managed automatically by the operating system, and it works in last in, first out fashion. Its space is limited in advance.

The heap is less automatic, but more dynamic. It's generally slower, managed manually by commands like free and the like, but it's flexible in size, unlike the stack. The HEAP is FIFO, the STACK is LIFO.

| Property | HEAP | STACK |
|---|---|---|
| Allocation | Dynamic | Static (for variables known in advance) |
| Management | Not much order, can be FIFO | LIFO |
| Location in memory | Allocated dynamically (from the code) | Allocated automatically by the OS |
| Memory cleanup | Manual (free, delete...) | Automatic when the run ends and as needed |
| Speed | Slow access | Fast access |
| Uses | Data structures, arrays, malloc... | Temporary variables, parameters... |
| Risks | memory leak | stack overflow |
| Example | `int *ptr = malloc(sizeof(int))` | `int x = 42; int arr[5]` |

Paging: dividing memory into small pages. Every process has its own page table that maps virtual pages to physical addresses. It's a kind of solution that prevents problems like fragmentation (a state of fragmented memory due to a lack of free contiguous space) or several programs "bumping into" each other on the same memory addresses.

The PAGE TABLE: a table whose purpose is to be the structure in memory that knows how to map virtual addresses to physical addresses. The operating system divides memory into 2 types and then links them:

Virtual memory - PAGE - a fixed-size chunk of memory allocated virtually to some program.

Physical memory - FRAME - a fixed-size chunk of physical memory.

For every frame, the Paging Table assigns its page.

Every process has its own virtual memory, which only it sees. The moment the process accesses a given address, the operating system automatically knows how to match it with an address in physical memory, without the program even being aware of it. This way, even if programs access the same virtual address, they will never meet physically.

Example:

Program A accesses physical address 0x00023233

The operating system splits this address and, according to the Page Table, assigns the relevant frame. For example, here the page is 2, and the frame that belongs to it is 12.

The address within that same frame, relatively (the offset), is 3233, and that's how the processor knows to access a physical address at that same location.

How does the computer know how to execute the instructions requested of it:

As I mentioned before, the process is FDEC, and there are additional steps the processor performs on top of it:

1 - Fetch: the processor reads the "next in line" instruction. The value of the address of the instruction that's about to be executed right now sits inside the Program Counter (PC), and the processor knows what to execute according to it. The processor reads the instruction and it's loaded into a component called the Instruction Register (IR), an internal register that holds the instruction.

2 - Decode: the processor accesses this register and decodes what the instruction asks it to do.

3 - Execute: the processor performs the operation. If it's a computational operation, it does the calculation in its internal logic (the ALU).

4 - Memory access: if a write to or read from memory is required, the processor sends the address to the MMU, which is the memory management unit. It performs checks like: does the address exist? Does it belong to the process? Are there write or read permissions?

If yes, the MMU translates the virtual address to a physical address in memory; if not, a Page Fault/Segmentation Fault is raised.

5 - Write back: if the result needs to be recorded, the processor returns the data either to a register, or writes it to memory, and so on...

### How do processes and threads work?

A process is a program that runs in real time and is being executed. It's important to notice the difference between a process and a program: a program is a file with information that sits on the hard drive, but a process is the running instance of that program in memory.

Processes can communicate in order to share information between them by means of pipes or shared memory.

A thread is an independent unit of execution that includes the program's code, memory, and resources. A thread is the executing part of a process, whether it's one and only, or several threads together. It shares the same memory and resources as the other threads of the program, but each thread can have its own task.

### What happens when a process reads/writes memory it's not supposed to access?

If a process goes beyond the memory allocated for it, operating systems know how to detect this. For example, on Windows there's the code 0xC0000005, which indicates a memory violation. In such a case, several scenarios can happen, among them the process crashing, memory corruption, and even a buffer overflow, which we'll expand on later.
