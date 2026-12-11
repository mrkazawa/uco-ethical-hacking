# 🖥️ Set F · System hacking (VM track)

> This set walks the **five hacking phases** of EHE Module 4 — reconnaissance → vulnerability
> scanning → gaining access → maintaining access → covering tracks — against one real target, then
> closes it out the way EHE Module 12 requires. Do [Set A](set-a-recon.md) first: its recon skills apply here.

!!! danger "Set up and isolate the lab first — pick one path"
    - 🐳 **[Docker system-hacking lab](docker-syslab.md)** — *recommended, easy.* Kali + target
      containers on an isolated network. No VM, no hardware. Covers **F1, F2, F5, F6**.
    - 🖥️ **[VM lab (Kali + Metasploitable 2)](vm-lab.md)** — *advanced.* Full VMs; needed for the
      **F3** and **F4** phases (a container shares the host kernel, so privilege escalation and
      persistence belong on a real VM).

    Either way, sign the rules of engagement, and your **only** target is the lab's own target on
    your own computer. In the Docker lab the target's hostname is simply `target`; in the VM lab it's
    the Metasploitable 2 host-only IP.

!!! note "How these challenges work"
    Each one gives you the **objective**, the **EHE concept**, and a pointer to the **official docs**
    for the commands. Half the marks are the **blue-team note**: how a defender detects or prevents
    the attack. Keep notes and screenshots for your report (F6).

---

## F1 · Map and scan the target · 150 pts
**EHE:** Module 4 — reconnaissance (scanning) and the vulnerability-scanning phase

You have one host and no other information. Build a picture of it, then find its weak points.

1. Discover the target's **open ports and the service/version** on each (your Set A Nmap skills).
2. Run a **vulnerability scan** against it. Nmap's scripting engine (`--script vuln`) is enough;
   OpenVAS/Greenbone is the fuller option if your instructor provides it.

**Submit:**

- A table of open ports → service → version
- Your **top five findings**, each with a one-line risk and, where known, a CVE
- Which finding you'd exploit first, and why (likelihood × impact)

**Blue-team note:** EHE lists vulnerability-scanning *limitations*. Name two reasons a clean scan
does **not** mean a host is secure.

---

## F2 · Gain access · 250 pts
**EHE:** Module 4 — gaining access (vulnerability exploitation). Module 12 names **Metasploit** for this.

Turn one of your F1 findings into access on the target. Pick a service with a well-documented
vulnerability and use it to get a shell.

**Submit:**

- The **service and vulnerability** you chose (name / CVE)
- Proof of access: the output of `id` and `hostname` from the target
- Which EHE *gaining-access* technique this was (vulnerability exploitation, password cracking,
  network attack, …)

??? tip "Hints"
    - Start from your F1 list. Which services are old, exposed, or running as a powerful user?
    - *Metasploit Unleashed* (linked in the [VM setup](vm-lab.md)) walks through searching for a
      module, setting its options, and running it. Match a module to the service you found.
    - Some services on this target need no exploit framework at all — a misconfiguration is enough.

**Blue-team note:** for the vulnerability you used, what single action by the admin (patch, config
change, or removing the service) would have stopped you?

---

## F3 · Escalate privileges · 250 pts
**EHE:** Module 4 — gaining access (privilege escalation: horizontal vs vertical)
**Lab:** VM track only (see the [Docker lab scope](docker-syslab.md#scope-which-challenges-this-lab-fits))

If your F2 access is not already the superuser, raise it. If it is, document *how* a lower-privileged
user on this host could have reached root.

**Submit:**

- Proof of elevated access (`id` showing root/uid 0, or equivalent)
- Whether this was **horizontal** or **vertical** escalation, in EHE's terms
- The weakness that allowed it (kernel, misconfigured permission, sudo rule, service running as root …)

??? tip "Hints"
    - Enumerate the system *after* you have a foothold: versions, what runs as root, what a normal user may write to.
    - The Kali toolset and *Metasploit Unleashed* both cover post-exploitation enumeration — read before you guess.

**Blue-team note:** name one host-hardening control from EHE that breaks this escalation path.

---

## F4 · Maintain access · 200 pts
**EHE:** Module 4 — maintaining access (backdoors / persistence)
**Lab:** VM track only (a container is ephemeral; see the [Docker lab scope](docker-syslab.md#scope-which-challenges-this-lab-fits))

EHE's fourth phase is keeping access across reboots. On this **authorized** target, set up **one**
persistence mechanism, document it, then **note how you will remove it in F6**.

**Submit:**

- The persistence method, described clearly enough to reproduce
- How it survives a reboot (or why it wouldn't)
- Where you recorded it for cleanup

!!! warning "Authorized target only; you will remove this in F6"
    Persistence is only ever acceptable inside a scoped, authorized engagement, and the post-attack
    phase requires you to remove it. Never leave a backdoor behind — that's the F6 deliverable.

**Blue-team note:** what would reveal this persistence to a defender — a file-integrity monitor, a
new account alert, an unexpected listening port, a cron/service entry? Pick the most likely and say why.

---

## F5 · Covering tracks, then catching them · 200 pts
**EHE:** Module 4 — covering tracks; Module 1 — incident response and logging

EHE's fifth phase is an attacker erasing evidence. Here you study it from **both sides**.

1. Identify **which logs on the target recorded your F1–F4 activity** (auth, service, shell history, …).
2. Explain **what an attacker would try to alter or delete** to cover the tracks — as a description,
   you don't have to destroy the logs.
3. Then flip to defender: how would you **preserve** this evidence so it *can't* be quietly erased?

**Submit:** a list of the logs that caught you, one attacker tampering technique in concept, and
**two defender controls** (e.g. ship logs off-host, append-only/remote logging, file-integrity monitoring).

**Blue-team note:** EHE says covering tracks is a phase of the attack. Why is **centralized logging**
the single control that most undermines it?

---

## F6 · Post-attack: clean up and report · 300 pts
**EHE:** Module 12 — penetration testing, post-attack phase

A real engagement isn't done when you get root. EHE Module 12's post-attack phase is: **remove your
changes, restore the system, and report.**

1. **Clean up:** remove the F4 persistence, delete any test accounts or files you added, and note it.
   (Restoring the `clean` snapshot is the safety net, but list what you'd remove by hand too.)
2. **Report** (3–5 pages):
    - Executive summary for a non-technical manager
    - Scope and method (from the VM setup and F1)
    - One finding block per vulnerability: title, severity + justification, evidence, impact, **fix**
    - The kill chain: how F1 → F2 → F3 → F4 connected into full compromise
    - Detection: your F5 defender controls
    - Top three fixes, in priority order

**Graded on:** accuracy (25%), the fixes and their priority (25%), evidence quality (20%), the kill-chain
narrative (15%), writing for the audience (15%).

!!! note "This is the capstone"
    F6 ties the whole course together: the phases from Module 4, the reporting from Module 12, and
    the defender mindset EHE returns to in every module.
