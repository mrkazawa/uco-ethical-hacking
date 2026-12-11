# 🏴 CTF Lab Handouts

The simulations in this site teach the *ideas*. These handouts are where you use **real tools
against real (deliberately vulnerable) software**, safely on your own laptop.

!!! danger "Scope: your laptop only"
    Every target runs in Docker on **your own computer** and listens only on `127.0.0.1`.
    You never scan, attack or touch campus Wi-Fi, other students' machines, routers, IoT devices,
    cloud services or any website. Doing so is outside the rules of engagement and can be a crime.
    If in doubt, **stop and ask your instructor**.

## Targets

| Target | What it is | URL in the lab |
|---|---|---|
| **OWASP Juice Shop** | A modern, intentionally insecure web shop maintained by OWASP, with 100+ built-in challenges | <http://127.0.0.1:3000> |
| **DVWA** | *Damn Vulnerable Web Application*, a classic PHP/MySQL training app with adjustable security levels | <http://127.0.0.1:4280> |

Tools are all free and open source: **Docker**, a web browser + its **DevTools**, **Nmap**,
**Wireshark**, **John the Ripper**, **Trivy**. (Burp Suite Community or OWASP ZAP are optional.)
Set F uses **Kali Linux** and **Metasploitable 2** (free and open source): either as containers
(just Docker) or as VMs (adds **VirtualBox**) for the privilege-escalation and persistence phases.

Two hands-on tracks:

- **Sets A–E** run in **Docker** (web targets) — quick to start, no VM needed.
- **Set F** (system hacking) has two paths: a **[Docker-only lab](docker-syslab.md)** (Kali + target
  containers on an isolated network — no VM, no hardware, recommended) or a full **[VM lab](vm-lab.md)**
  for the privilege-escalation and persistence phases.

## How the CTF works

1. Set up the lab and sign the rules of engagement: **[Docker lab setup](setup.md)** for Sets A–E,
   and for Set F either the **[Docker system-hacking lab](docker-syslab.md)** (easy) or the
   **[VM lab](vm-lab.md)** (advanced).
2. Work through the challenge sets below. Each challenge says which **EHE module** it trains.
3. Submit each **flag** (Juice Shop shows one when you solve a challenge) or the **answer**
   requested, plus a one-paragraph *blue-team* note: how would a defender detect or fix it?
4. Finish with a short **pentest report**, which is exactly what EHE Module 12 says a real engagement ends with.

## Challenge map

| # | Challenge | Target | EHE module | Points |
|---|---|---|---|---|
| **Set A · Recon** ||||
| A1 | Know your scope | none (paperwork) | 02 · Ethical Hacking, 12 · Pentesting | 50 |
| A2 | Port census | Nmap → lab | 04 · Hacking Phases (scanning) | 100 |
| A3 | Hidden in plain sight | Juice Shop | 04 · Footprinting | 100 |
| A4 | Loose lips | Juice Shop | 04 · Footprinting | 150 |
| A5 | Talkative errors | Juice Shop | 04 · Enumeration, 08 · Web | 100 |
| **Set B · Passwords & people** ||||
| B1 | The admin's favourite password | Juice Shop | 05 · Password Cracking | 150 |
| B2 | Security question OSINT | Juice Shop | 06 · Social Engineering | 200 |
| B3 | Knock knock, who's there? | DVWA | 05 · Password Cracking | 150 |
| **Set C · Network** ||||
| C1 | Cleartext confessions | Wireshark → DVWA | 07 · Network Attacks (sniffing) | 150 |
| C2 | Cookie jar | Wireshark → DVWA | 07 · Session hijacking | 150 |
| **Set D · Web application** ||||
| D1 | Front door, no key | Juice Shop | 08 · SQL injection | 150 |
| D2 | Dump and crack | DVWA → John | 08 · SQL injection + 05 · Cracking | 250 |
| D3 | Script in the search bar | Juice Shop | 08 · XSS | 150 |
| D4 | One command too many | DVWA | 08 · Command injection | 200 |
| D5 | Wandering paths | DVWA | 08 · Directory traversal / file inclusion | 200 |
| D6 | Staff only | Juice Shop | 08 · Broken access control | 150 |
| **Set E · Cloud, containers & response** ||||
| E1 | Scan the shipping containers | Trivy → lab images | 11 · Container security | 150 |
| E2 | Audit the box | Docker → lab | 11 · Container security | 100 |
| E3 | Read your own footprints | Docker logs | 12 · Pentesting, 01 · Incident response | 200 |
| E4 | The report | none | 12 · Pentesting | 300 |
| **Set F · System hacking (Kali + Metasploitable 2: Docker lab or VM lab)** ||||
| F1 | Map and scan the target | Nmap → VM | 04 · Recon + Vuln scanning | 150 |
| F2 | Gain access | Metasploit → VM | 04 · Gaining access | 250 |
| F3 | Escalate privileges | VM | 04 · Privilege escalation | 250 |
| F4 | Maintain access | VM | 04 · Maintaining access | 200 |
| F5 | Covering tracks, then catching them | VM logs | 04 · Covering tracks, 01 · IR | 200 |
| F6 | Post-attack: clean up and report | VM | 12 · Pentesting (post-attack) | 300 |

Total: **4,600 points**.

!!! note "What about Modules 03, 09 and 10?"
    Malware (03), wireless (09) and mobile/IoT/OT (10) need live malware or real radios and devices,
    which this course keeps off student machines. Train those in the site's simulations:
    [Module 03](../modules/m03.md), [Module 09](../modules/m09.md), [Module 10](../modules/m10.md).

## Challenge sets

- [Set A · Recon](set-a-recon.md)
- [Set B · Passwords & people](set-b-passwords.md)
- [Set C · Network](set-c-network.md)
- [Set D · Web application](set-d-web.md)
- [Set E · Cloud, containers & response](set-e-cloud-response.md)
- [Set F · System hacking (VM track)](set-f-system-hacking.md) — needs the [VM lab](vm-lab.md)
