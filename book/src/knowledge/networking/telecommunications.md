# How Telecommunication Works

## The idea

Voice and data are turned into bits, carried over **radio** to the nearest tower, then over fiber through the operator's network to the other side.

## The parts of a mobile network

| Part | Role |
|---|---|
| **Phone + SIM** | The SIM holds your identity (IMSI) and a secret key |
| **Base station** (eNodeB in 4G, gNB in 5G) | The antenna covering one **cell** |
| **Backhaul** | Fiber or microwave from the tower inward |
| **Core network** | Authenticates you, tracks where you are, routes calls and data |
| **Gateway** | Exit to the internet and to other operators |

## What happens when you make a call

1. The phone picks the strongest cell.
2. The network and the SIM authenticate using the secret key, without sending it.
3. The radio link is encrypted.
4. The core finds which cell the other phone is in and connects you. As you move, the call is **handed over** between cells.

## Generations

| | Brought |
|---|---|
| 2G | Digital voice and SMS |
| 3G | Usable mobile internet |
| 4G | Everything over IP, including voice (VoLTE) |
| 5G | More speed, low delay, many devices, network slicing |

## Security

| Weakness | What it allows | Defense |
|---|---|---|
| 2G does not authenticate the network | Fake base stations (IMSI catchers) | Disable 2G on the phone |
| **SS7** trusts other operators | Tracking, intercepting SMS | Operator filtering; don't rely on SMS codes |
| **SIM swapping** | Your number moves to the attacker | Port-out PIN, app or key based MFA |

Testing radio and operator networks needs a licence and written permission.
