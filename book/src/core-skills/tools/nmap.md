# Nmap

Nmap ("Network Mapper") discovers **which hosts are up, which ports are open, and which services run on them**. It's usually the first tool in any network assessment.

## 1. Setup and a legal target

- **Install:** `brew install nmap` (macOS), `sudo apt install nmap` (Debian/Ubuntu), or the installer from nmap.org (Windows).
- **Only scan what you own or are authorized to scan.** For practice:
  - **Your own machine and containers** (`127.0.0.1`, and Docker containers you start).
  - **`scanme.nmap.org`**: the Nmap project's own page says you are authorized to scan it with Nmap or other port scanners, and asks you not to hammer it. Keep scans light.
  - Your own lab VMs.
- Scanning other people's networks without permission can be illegal. Don't do it.

## 2. How a scan works, in one picture

Nmap sends packets and reads the replies:

- **Host discovery:** is the host alive? (ping, ARP, TCP probes)
- **Port scan:** which ports answer?
- **Service/version detection:** what is listening, and which version?
- **OS detection:** what system is it, judged from how it responds?
- **Scripts:** optional extra checks.

### Port states

| State | Meaning |
|---|---|
| **open** | A service accepted the connection |
| **closed** | The host answered, but nothing is listening |
| **filtered** | No answer, usually a firewall dropping packets |
| **open\|filtered** | Nmap can't tell (common for UDP) |

## 3. The scan types that matter

| Flag | Name | Notes |
|---|---|---|
| `-sS` | **SYN scan** | Sends SYN, reads the reply, never completes the handshake. Fast. Needs root. The default when you have privileges |
| `-sT` | **Connect scan** | Completes the handshake through the OS. Works without privileges, and is more visible |
| `-sU` | **UDP scan** | Slow, because closed and open UDP ports often don't answer. Combine with `--top-ports 100` |
| `-sn` | **Ping scan only** | Host discovery with no port scan |
| `-sV` | **Version detection** | Probes services to identify the product and version |
| `-O` | **OS detection** | Needs root |
| `-sC` | **Default scripts** | Runs Nmap's default safe scripts |
| `-A` | **Aggressive** | `-sV -sC -O` plus traceroute: convenient in a lab, noisy in production |

## 4. The options you'll use every day

| Option | What it does |
|---|---|
| `-p 22,80,443` / `-p 1-1000` / `-p-` | Choose ports (`-p-` is all 65,535) |
| `--top-ports 100` | The 100 most common ports |
| `-Pn` | Skip host discovery (treat the host as up) |
| `-n` | No DNS lookups (faster) |
| `-T0` to `-T5` | Timing template. `-T3` is the default, `-T4` suits fast, reliable networks |
| `--min-rate 100` / `--max-rate 100` | Control how many packets per second |
| `--open` | Show only open ports |
| `--reason` | Explain why each port has its state |
| `-v` / `-vv` | More verbose output |
| `-iL hosts.txt` | Read targets from a file |
| `--exclude 10.0.0.5` | Skip a host |
| `-oN file` / `-oX file` / `-oG file` / `-oA base` | Save as normal, XML, grepable, or all three |

## 5. Lab: scan something you started yourself

**Step 1.** Start two services in containers:

```bash
docker run -d --rm --name lab-web -p 8081:80 nginx
docker run -d --rm --name lab-redis -p 6380:6379 redis
```

**Step 2.** Scan the two ports and identify the services:

```bash
nmap -sV -p 8081,6380 127.0.0.1
```

Your output will look something like this (versions will differ):

```text
PORT     STATE SERVICE VERSION
6380/tcp open  redis   Redis key-value store 7.x
8081/tcp open  http    nginx 1.27.x
```

**Step 3.** Save the results in every format and compare:

```bash
nmap -sV -p 8081,6380 -oA lab-scan 127.0.0.1
```

This writes `lab-scan.nmap` (readable), `lab-scan.xml` (for tools) and `lab-scan.gnmap` (for `grep`). Open each one.

**Step 4.** Stop one container (`docker stop lab-redis`), scan again, and use **`ndiff`**, which comes with Nmap, to see what changed between two scans: `nmap -sV -p 8081,6380 -oX after.xml 127.0.0.1` then `ndiff lab-scan.xml after.xml`.

**Step 5.** Explain, in one sentence each: why the state was `open`, what `-sV` added, and which format you'd feed to a script.

**Clean up:** `docker stop lab-web lab-redis`.

## 6. The Nmap Scripting Engine (NSE)

NSE runs small Lua scripts that go beyond port scanning. Scripts belong to **categories**: `default`, `safe`, `discovery`, `version`, `auth`, `vuln`, `brute`, `intrusive`, `dos`, `exploit` and others.

```bash
nmap -p 8081 --script http-title,http-headers 127.0.0.1
nmap --script-help http-title
```

- **`safe` and `default`** are fine for a normal assessment.
- **`brute`, `intrusive`, `dos`, `exploit`** can lock accounts, crash services, or change things. Use them only with explicit permission and on a lab target first.
- `--script-help <name>` explains any script, so read before you run.

## 7. Reading results like an analyst

- A **filtered** port isn't "secure". It means you couldn't tell.
- **Version strings** can be wrong or hidden. Confirm important ones another way.
- **Compare scans over time.** A new open port is often more interesting than the ones that were always there.
- Record the **exact command** and the date with every result.

## 8. Common mistakes

- Scanning a whole range without checking the scope.
- Running `-A` or aggressive scripts against production.
- Forgetting UDP exists, and missing DNS, SNMP and other UDP services.
- Reading `closed` and `filtered` as the same thing.
- Not saving output, then being unable to prove what you found.

## 9. Practice

1. Start three different containers on different ports, and identify each service with `-sV`.
2. Scan a container with `-sS` as root and with `-sT` as a normal user. What differs?
3. Write a short note for a made-up report: "Services exposed on host X," with the evidence from your saved output.
4. Parse the XML output with Python. See [Python for Security](python-for-security.md).

## 10. Learn more (free and official)

- [Nmap Network Scanning, the official book](https://nmap.org/book/): free to read online.
- [Nmap Reference Guide](https://nmap.org/book/man.html): every option, explained.
- [Nmap documentation index](https://nmap.org/docs.html).
- [scanme.nmap.org](http://scanme.nmap.org/): the project's own test target, with its usage policy.
