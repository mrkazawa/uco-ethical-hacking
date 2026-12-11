# 🐳 Docker system-hacking lab (no VM, no hardware)

The easy, fully-digital way to run **Set F**. A **Kali attacker** container and a
**Metasploitable 2 target** container share one **isolated Docker network** — they can reach each
other but nothing else. No VirtualBox, no second OS, no USB adapters, no Wi-Fi. One `docker compose up`.

!!! success "Why this is safe"
    The lab network is marked `internal`, so **neither container can reach the internet or your
    host** — only each other. Nothing is published to a host port. The deliberately vulnerable target
    is sealed inside the lab.

## 1. Get the files

They're in the course repo under `lab/syslab/`:

- `docker-compose.yml` — the two containers and the isolated network
- `attacker/Dockerfile` — builds the Kali box with the tools baked in

## 2. Build and start

```bash
# one-time: builds the Kali attacker and downloads its tools (a few minutes)
docker compose -f lab/syslab/docker-compose.yml build

# start both boxes
docker compose -f lab/syslab/docker-compose.yml up -d
```

## 3. Attack from inside the Kali box

```bash
docker compose -f lab/syslab/docker-compose.yml exec attacker bash
```

Inside that shell, **your target's hostname is simply `target`** — no IP to look up. For example,
a service/version scan is `nmap -Pn -sV target`. The attacker box has Nmap, Metasploit, Hydra,
John and sqlmap preinstalled.

## 4. Stop / reset

```bash
docker compose -f lab/syslab/docker-compose.yml down        # stop; rebuild not needed next time
docker compose -f lab/syslab/docker-compose.yml down -v     # stop and wipe
```

Because a container is disposable, "resetting the target" is just `down` then `up -d` again.

## Scope: which challenges this lab fits

| Set F challenge | Docker lab | Why |
|---|---|---|
| F1 Map and scan | ✅ | full service scan of the target |
| F2 Gain access | ✅ | the target runs many exploitable **services** |
| F5 Covering tracks → defence | ✅ | the target's service logs are all here |
| F6 Clean up & report | ✅ | `down` resets; report as normal |
| F3 Privilege escalation | ⚠️ use the VM | a container **shares your host's kernel**, so kernel-level escalation is both unrealistic and unsafe here |
| F4 Maintain access | ⚠️ use the VM | persistence "across reboot" is a whole-machine idea; a container is ephemeral |

!!! danger "Do not run kernel exploits against the container target"
    The target container uses your computer's kernel. Attacking the **services** on it is the exercise
    (F1, F2). Do **not** attempt kernel-level privilege escalation or container-escape techniques —
    for the privilege-escalation and persistence phases (F3, F4), use the full
    **[VM lab](vm-lab.md)**, where the target is a separate machine.

## Rules of engagement

The same signed checklist as the VM lab applies, minus the VM bits:

- [ ] My only target is the **`target` container** in this lab, on my own computer.
- [ ] I did not add `ports:` to the target or remove `internal: true` from the network.
- [ ] I will not point these tools at anything outside this lab.
- [ ] I will keep notes and screenshots for my report (F6).

## Where the "how" comes from

Same authoritative sources as the VM lab — concept first, then the official docs for the commands:

- **OffSec — *Metasploit Unleashed*:** <https://www.offsec.com/metasploit-unleashed/>
- **Rapid7 — Metasploitable 2 guide:** <https://docs.rapid7.com/metasploit/metasploitable-2/>
- **Kali containers docs:** <https://www.kali.org/docs/containers/>
- **Nmap reference:** <https://nmap.org/book/man.html>
