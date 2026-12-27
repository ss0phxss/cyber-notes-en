# Mimikatz

**Mimikatz** reads Windows credentials from memory. Needs admin, and antivirus flags it.

## Start

```text
privilege::debug
sekurlsa::logonpasswords
```

Use it only on systems you own or are allowed to test.

[Official documentation](https://github.com/gentilkiwi/mimikatz)
