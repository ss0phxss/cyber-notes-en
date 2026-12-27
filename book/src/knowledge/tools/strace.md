# strace

**strace** prints the system calls a Linux program makes.

## Start

```text
strace -f -e trace=network,file ./app
```

Use it only on systems you own or are allowed to test.

[Official documentation](https://strace.io/)
