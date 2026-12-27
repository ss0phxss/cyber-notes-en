# chisel

**chisel** tunnels TCP over HTTP, to reach internal networks.

## Start

```text
chisel server -p 8000 --reverse
chisel client SERVER:8000 R:socks
```

Use it only on systems you own or are allowed to test.

[Official documentation](https://github.com/jpillora/chisel)
