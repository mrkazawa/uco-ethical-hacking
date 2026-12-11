# 🧰 Lab setup & rules of engagement

## 1. Install the tools

| Tool | Why | Get it |
|---|---|---|
| Docker Desktop | runs the targets | <https://docs.docker.com/get-docker/> |
| Nmap | port scanning (Set A) | <https://nmap.org/download> |
| Wireshark (+ Npcap on Windows) | packet capture (Set C) | <https://www.wireshark.org/download.html>. On Windows, tick **"Support loopback traffic"** when Npcap installs |
| John the Ripper (jumbo) | offline hash cracking (Sets B, D) | <https://www.openwall.com/john/> |
| Trivy | container image scanning (Set E) | runs from Docker, no install needed |
| A browser with DevTools | everything | Firefox or Chrome |

A Kali Linux VM already has Nmap, Wireshark and John if you prefer that.

## 2. Start the targets

Save this as `docker-compose.yml` (it is also in the course repo under `lab/`):

```yaml
name: ehe-ctf-lab
services:
  juice-shop:
    image: bkimminich/juice-shop:v20.5.0
    environment:
      NODE_ENV: ctf
      CTF_KEY: ${CTF_KEY:-change-me-per-class}
    ports:
      - "127.0.0.1:3000:3000"   # 127.0.0.1 = only your laptop can reach it
  dvwa:
    image: vulnerables/web-dvwa:latest
    ports:
      - "127.0.0.1:4280:80"
```

Your instructor will give you the class `CTF_KEY`. Without it, your flags won't be accepted.

=== "Windows (PowerShell)"

    ```powershell
    $env:CTF_KEY = "<key from your instructor>"
    docker compose up -d
    ```

=== "macOS / Linux"

    ```bash
    CTF_KEY="<key from your instructor>" docker compose up -d
    ```

Check: open <http://127.0.0.1:3000> (Juice Shop) and <http://127.0.0.1:4280> (DVWA).

**First-time DVWA setup:** log in with the default account shown on the DVWA login page's
documentation (`admin` / `password`), click **Create / Reset Database**, log in again, then go to
**DVWA Security** and set the level to **Low** to start.

To reset everything (wipe progress): `docker compose down -v`, then `up -d` again.

!!! warning "Never change `127.0.0.1` to `0.0.0.0`"
    That would expose deliberately vulnerable software to everyone on your network.

## 3. Rules of engagement

EHE Module 2 says the difference between an ethical hacker and a criminal is **permission and
scope**. Before you start, read and tick every line, then sign the paper copy your instructor hands out.

- [ ] My only targets are `127.0.0.1:3000` and `127.0.0.1:4280`, running on **my own laptop**.
- [ ] I will not scan or attack any other IP address, hostname, website, Wi-Fi network or device.
- [ ] I will not run the lab on campus servers, cloud VMs or any shared machine.
- [ ] I will not use these techniques outside this course without written authorization from the system owner.
- [ ] I will not attack the CTF scoring system or other students' work.
- [ ] If I find something that looks real (a real password, a real company's data), I will stop and tell my instructor.
- [ ] I will write down what I did, so it can go in my report (Challenge E4).

## 4. What to submit per challenge

For every challenge, add an entry to your lab notebook:

1. **Flag or answer** (exactly as requested)
2. **Evidence**: a screenshot or the key output
3. **How**: 2–4 sentences on your approach (no need to paste every attempt)
4. **Blue-team note**: how would a defender *detect* this, and how should it be *fixed*?

The blue-team note is worth half the points. EHE is a defender's course first.
