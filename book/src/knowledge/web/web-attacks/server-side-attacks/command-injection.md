# Command Injection

As we know, every server that hosts the website we're working against has an operating system. Whether it's Linux or Windows, they all have basic management commands that let you talk to the operating system at one level or another.

![](../../../../assets/a2a3a6135fa4.png)

Sometimes, in certain queries, you can slip in OS commands and get information about the system.

For example, in the next image a `sleep` command was injected, meant to "put the operating system to sleep" for 15 seconds.

![](../../../../assets/06c65ab1937d.png)

---

### BLIND OS Injection

In some cases we'll see the response right away, in the body of the response, but now and then we won't know whether the command we entered actually worked. That's called blind OSi. Usually, to prove it really is exploitable, we run a `sleep` command and see whether it affected the response time.

Of course, unlike regular OSi, with blind we need to redirect the output to somewhere we can read it from, for example:

<!-- The source page ends this sentence with "for example:" and no example follows. -->

---

### HOW TO:

You can inject system commands using shell metacharacters.

Some of them act as command separators, which lets you chain commands.

These work on both Windows and Unix:

`&`

`&&`

`|`

`||`

Characters that work only on Unix:

`;`

and a newline (`\n`)

On Linux you can also run a command inline with backticks or `$(...)`: `` `<OSi>` `` or `$(<OSi>)`.
Each character leads to different behavior, which affects whether you can see the output directly or can only exploit it "blindly".

If the user-controlled input sits inside quotes (`"` or `'`), you first need to close the quote before using the metacharacters for injection.
