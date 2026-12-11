# ☁️ Set E · Cloud, containers & response

> EHE Modules 11 and 12: the lab itself runs in containers, so audit it. Then switch sides,
> investigate what you did, and write the report.

---

## E1 · Scan the shipping containers · 150 pts
**EHE:** Module 11, container security (vulnerable images, image scanning)
**Tool:** Trivy (runs from Docker)

Scan both lab images for known vulnerabilities:

```bash
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:0.77.0 image --severity CRITICAL,HIGH bkimminich/juice-shop:v20.5.0
```

(The same command works in PowerShell, macOS and Linux. The first run downloads Trivy's vulnerability database.)
Repeat for `vulnerables/web-dvwa:latest`.

**Submit:**

- The CRITICAL and HIGH counts for each image
- The base operating system of each image, and whether that OS version is still supported
- One CVE from the DVWA image: what component it's in, and what an attacker could do

**Blue-team note:** the DVWA image was last built in 2018. What does this tell you about using old images from
public registries? What would you add to a CI pipeline? (Compare with this course's own
[Module 11 Docker audit](../modules/m11.md).)

---

## E2 · Audit the box · 100 pts
**EHE:** Module 11, container hardening
**Tool:** `docker inspect`, `docker exec`

For **each** lab container, find out:

1. Which **user** the main process runs as (root or not?)
2. Whether the container is **privileged**
3. Which ports are published, and on which **host address**
4. Whether the filesystem is **read-only**

**Submit:** a table of the four answers per container, and which container is better hardened.

??? tip "Hints"
    - `docker inspect <container>`: look at `Config.User`, `HostConfig.Privileged`, `HostConfig.PortBindings`, `HostConfig.ReadonlyRootfs`.
    - Find the container names with `docker ps`.

**Blue-team note:** why did the lab bind every port to `127.0.0.1`? What would happen with `0.0.0.0`?

---

## E3 · Read your own footprints · 200 pts
**EHE:** Module 12, pentest documentation; Module 1, incident response; Module 4, covering tracks
**Tool:** `docker logs`

Now you're the defender. Your own attacks from Sets A–D are in the targets' logs.

```bash
# DVWA: Apache's access log goes to the container output
docker logs ehe-ctf-lab-dvwa-1 > dvwa.log

# Juice Shop: writes a daily access log file inside the container; copy it out
docker cp ehe-ctf-lab-juice-shop-1:/juice-shop/logs ./juice-logs
```

Both use the standard *combined log format*: client, time, request line, status, size, user agent.

Find evidence of:

1. Your **port scan** from A2 (if it reached the web servers)
2. Your **brute-force** attempts from B3: how many requests, over how many seconds?
3. Your **SQL injection** from D2: what does the request look like in the log?
4. Your **file inclusion** from D5

**Submit:** a **timeline** (time → event → evidence line) of at least six entries, and one detection rule in plain English
(e.g. "alert when one IP sends more than N failed logins in M seconds").

**Blue-team note:** which of your attacks left **no** useful trace in these logs, and what logging would have caught it?

---

## E4 · The report · 300 pts
**EHE:** Module 12, penetration testing (reporting)

Write a short pentest report (4–6 pages) on the two lab applications:

1. **Executive summary**: half a page in plain language for a manager who doesn't code
2. **Scope & method**: from A1; tools used
3. **Findings**: one block per vulnerability:
    - Title, affected target and URL
    - Severity (Critical / High / Medium / Low) with a one-line justification
    - Evidence (screenshot or log line)
    - Impact: what a real attacker could do
    - **Recommendation**: the fix
4. **Detection**: your rules from E3
5. **Conclusion**: the top three things to fix first

**Graded on:** accuracy (30%), clear recommendations (30%), evidence (20%), writing for the audience (20%).
