# Instructor notes: EHE CTF lab

Student handouts live in the site under **CTF Lab Handouts** (`docs/handouts/`).
This repo is public, so these notes deliberately contain **no solutions**. Verify answers against
your own run of the lab.

## Before class

1. Pick a class secret and give it to students on the day:
   ```powershell
   [guid]::NewGuid().ToString("N")
   ```
   Students set it as `CTF_KEY` before `docker compose up -d`. Juice Shop then derives every flag
   from that key, so flags from another class (or from the internet) won't match yours.
2. Run the lab yourself with the same key and solve the challenges you assign, so you have the reference flags.
3. Optional scoreboard: OWASP's `juice-shop-ctf-cli` (`npx juice-shop-ctf-cli`) generates a CTFd or
   FBCTF import file for the Juice Shop challenges using the same `CTF_KEY`. DVWA challenges are answer-based;
   add them to CTFd manually as free-text challenges.
4. Print the rules-of-engagement checklist (setup page, section 3) and collect signatures before any scanning.

## What makes answers hard to copy

| Challenge | Why each student's answer differs, or how to check it |
|---|---|
| Juice Shop flags (A3–A5, B1, B2, D1, D3, D6) | Same for everyone with the class key. Rely on the evidence and blue-team note |
| D4 hostname | The DVWA container's hostname is its container ID, **unique per student** |
| A2, E1, E2 | Output depends on the student's machine and Docker version. Check it's plausible, not identical |
| E3 timeline | Timestamps are each student's own. Copied timelines are obvious |
| B3, D2 passwords | Fixed DVWA defaults. Grade the method and blue-team note rather than the value |

## Grading

Each challenge: **50%** flag/answer + evidence, **50%** blue-team note (detect + fix).
E4 report has its own rubric on its handout. Suggested pacing:

| Session | Sets |
|---|---|
| 1 | Docker setup, rules, A1–A5 |
| 2 | B1–B3, C1–C2 |
| 3 | D1–D6 |
| 4 | E1–E3, start E4 (due a week later) |
| 5 | VM lab setup, F1–F3 |
| 6 | F4–F6 (F6 report due a week later) |

**Set F (system hacking)** has two paths, both free/FOSS:

- **Docker lab (`lab/syslab/`, recommended):** Kali + Metasploitable 2 containers on an `internal`
  Docker network — no VM, no hardware. Covers F1, F2, F5, F6. One `docker compose build` + `up -d`.
  This is the default for students who can't run VMs.
- **VM lab (`handouts/vm-lab.md`, advanced):** full Kali + Metasploitable 2 VMs. Needed for **F3**
  (privilege escalation) and **F4** (persistence), which don't belong on a shared-kernel container.
  Needs ~6 GB free RAM and virtualization enabled in BIOS.

Sets A–E alone already cover Modules 2, 4 (partially), 5, 6, 7, 8, 11, 12. Set F deepens Module 4's
hacking phases and Module 12's post-attack report.

## Safety checks

- Ask for the **full Nmap command** in A2. The target must be `127.0.0.1`. Treat any other target as an RoE breach.
- C1/C2 screenshots should show the **loopback** interface in Wireshark.
- The lab must never run on shared or campus servers. `127.0.0.1` port bindings keep it local, so don't let
  students change them to `0.0.0.0`.
- Modules 03, 09, 10 (malware, wireless, mobile/IoT/OT) are intentionally **not** hands-on. Use the site's simulations.
- **Set F — Docker lab:** confirm students did **not** add `ports:` to the target or remove
  `internal: true`. The `internal` network is what keeps the vulnerable target off every real
  network. No kernel-exploit / container-escape attempts (shared host kernel) — those phases are VM-only.
- **Set F — VM lab:** confirm Metasploitable 2 has **no bridged/NAT adapter** before students attack —
  check each VM's network settings. The target must sit on the host-only network only. Have students
  show you the `clean` snapshot and the signed VM rules-of-engagement first. Collect the F6 cleanup
  confirmation (persistence removed / snapshot restored).

## Known lab quirks

- Juice Shop's log shows warnings about LLM challenges (it can't reach a local model). Harmless; those challenges aren't assigned.
- DVWA must be initialized once per container: **Setup → Create / Reset Database**. `docker compose down -v` resets it.
- On Windows, Wireshark needs **Npcap with loopback support** to see traffic to `127.0.0.1`.
- The DVWA image is from 2018 and amd64-only. On Apple Silicon it runs under emulation (slower but works).
