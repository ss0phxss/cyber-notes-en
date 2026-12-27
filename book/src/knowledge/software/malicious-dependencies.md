# Malicious Dependencies

Most code in an application was written by strangers. A **malicious** package is one built to harm you; a **vulnerable** package is an honest one with a bug. The response differs: upgrade a vulnerable one, but for a malicious one assume the machine that installed it is compromised.

## How they get in

| Way | How it works |
|---|---|
| **Typosquatting** | A name one typo away from a popular package (`reqeusts`) |
| **Dependency confusion** | A public package with your private package's name and a higher version |
| **Hijacked maintainer** | Stolen account or token publishes a bad version of a real package (`ua-parser-js`, 2021) |
| **Handover** | A new "helpful" maintainer adds the payload (`event-stream`, 2018; the `xz` backdoor, 2024) |
| **Slopsquatting** | An AI invents a package name and an attacker registers it |

## What they do

Run code **at install time** (npm `postinstall`, Python `setup.py`), before your program ever imports them. Typical goals: steal environment variables, cloud keys and SSH keys, open a shell, or change the build.

## Spot and prevent

- Commit the **lockfile** and install from it (`npm ci`), with pinned versions and hashes.
- Check a new package before adding it: name, age, maintainers, repository.
- Block install scripts where you can (`npm ci --ignore-scripts`).
- Use one private registry with scoped names, to stop dependency confusion.
- Scan with **SCA** and a malware feed, and keep secrets out of build machines.

## If you installed one

Isolate the machine, **rotate every secret it could read**, check for persistence and outgoing connections, then rebuild. Deleting the package is not enough.
