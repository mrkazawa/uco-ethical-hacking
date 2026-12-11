# 🖥️ VM lab setup (Kali + Metasploitable 2)

Sets A–E run in the browser and Docker. **Set F** is a full pentest VM lab: a **Kali Linux**
attacker machine and a **Metasploitable 2** target, on an **isolated host-only network**. This is
the standard layout EHE Module 4 describes — you run the five hacking phases end to end against a
real (but deliberately vulnerable) host.

Everything here is **free and open source**.

!!! danger "Isolation is the whole point"
    Metasploitable 2 is one of the most vulnerable machines ever shipped. It must **never** touch a
    real network. Both VMs attach **only** to a VirtualBox *host-only* network, so traffic stays
    between the two VMs on your own computer. No bridged adapter on the target. No scanning anything
    but the target's host-only IP. If you can't explain why Metasploitable must stay off the
    internet, re-read EHE Module 4 before you start.

## 1. Install

| Piece | What | Get it |
|---|---|---|
| **VirtualBox** | free, open-source hypervisor (GPL) | <https://www.virtualbox.org/> |
| **Kali Linux** | attacker VM; Nmap, Metasploit, John, Wireshark preinstalled | Pre-built VirtualBox image: <https://www.kali.org/get-kali/#kali-virtual-machines> |
| **Metasploitable 2** | the vulnerable target VM | <https://sourceforge.net/projects/metasploitable/> (Rapid7's official release) |

VirtualBox and the Kali image are large downloads — do this before class.

## 2. Build the isolated network

1. In VirtualBox: **File → Tools → Network Manager → Host-only Networks → Create**. This makes an
   adapter (e.g. `vboxnet0`) that only your VMs and your host share. Leave its DHCP server enabled.
2. **Metasploitable 2 VM → Settings → Network:**
    - Adapter 1: **Host-only Adapter**, attached to `vboxnet0`.
    - **Disable every other adapter.** No NAT, no bridged. The target has no way out.
3. **Kali VM → Settings → Network:**
    - Adapter 1: **Host-only Adapter**, attached to `vboxnet0`.
    - *Optional:* Adapter 2 as **NAT** only while you install or update tools. **Turn it off before
      you attack**, so your attacker machine and target sit alone together.

!!! tip "Find the target's IP"
    Log into Metasploitable 2 (its login banner shows the default credentials) and check its
    host-only address. That single IP is your **entire scope** for Set F.

## 3. Snapshot before you touch anything

Right-click each VM → **Snapshots → Take**. Name it `clean`. After a challenge — especially after
F4 (persistence) and F6 (cleanup) — you can **restore to `clean`** to reset the lab. Take a snapshot
after F2 too, so you don't have to re-exploit every session.

## 4. Rules of engagement (sign before you start)

EHE Module 2 and Module 12 both say the same thing: **authorization and scope** are what separate a
pentester from a criminal. Tick every box; your instructor keeps the signed copy.

- [ ] My only target is the **Metasploitable 2 host-only IP** on my own computer.
- [ ] Metasploitable 2 has **no bridged or NAT adapter**. It cannot reach any real network.
- [ ] I will not scan or attack the host-only range beyond that one target IP.
- [ ] I will not point these tools at campus systems, the internet, or anyone else's machine.
- [ ] I took a `clean` snapshot and will restore it when asked.
- [ ] I will keep notes (commands, screenshots) for my report (F6).
- [ ] After the lab I will **remove backdoors and test accounts** and restore the target (F6), as EHE Module 12's post-attack phase requires.

## 5. Where the "how" comes from

These handouts give you the **objective and the concept**, not the keystrokes — same as a real
engagement brief. For the actual commands, use the official, authoritative sources:

- **OffSec — *Metasploit Unleashed*** (free course): <https://www.offsec.com/metasploit-unleashed/>
- **Rapid7 — Metasploitable 2 exploitability guide:** <https://docs.rapid7.com/metasploit/metasploitable-2/>
- **Kali Linux documentation:** <https://www.kali.org/docs/>
- **Nmap reference guide:** <https://nmap.org/book/man.html>

Work the problem from the concept first, then confirm your method against the docs. Copy-pasting a
command you can't explain earns no points — the **blue-team note** on each challenge is half the mark.
