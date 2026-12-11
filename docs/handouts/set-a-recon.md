# 🔭 Set A · Recon

> EHE Module 4: *footprinting → scanning → enumeration* comes before any attack.
> A good tester spends most of their time here.

---

## A1 · Know your scope · 50 pts
**EHE:** Module 2 (ethical hacking, authorization), Module 12 (pentest planning)

Before touching a keyboard, write a one-page **scope statement** for this engagement, in the style a
client would sign:

- Targets in scope (exact addresses and ports)
- Targets explicitly **out** of scope
- Allowed techniques and **forbidden** ones (e.g. denial of service)
- Testing window (dates and times)
- Who to contact if something breaks

**Submit:** the scope statement. **Blue-team note:** why does a client care about the out-of-scope list?

---

## A2 · Port census · 100 pts
**EHE:** Module 4, scanning (TCP handshake, port states, service detection)
**Tool:** Nmap · **Target:** `127.0.0.1` only

Your lab publishes services on your loopback interface. Find them.

1. Run a TCP scan of **`127.0.0.1` only** across all 65,535 ports.
2. For each open port, ask Nmap to identify the **service and version**.

**Submit:**

- The list of open ports with service names
- The web server software and version that DVWA's port reports
- Which Nmap scan type you used, and why it needs (or doesn't need) admin rights

??? tip "Hints"
    - The Nmap man page sections *PORT SPECIFICATION* and *SERVICE/VERSION DETECTION* have everything you need.
    - Compare what EHE says about a SYN ("half-open") scan versus a full connect scan.
    - You may also see Docker Desktop's own ports. Note them, but they are not targets.

**Blue-team note:** what would a full port scan look like in a firewall or IDS log?

---

## A3 · Hidden in plain sight · 100 pts
**EHE:** Module 4, footprinting (information in client-side code)
**Target:** Juice Shop → challenge **"Score Board"**

Juice Shop has a page listing all its challenges, but there's no link to it anywhere in the menu.

**Submit:** the flag shown when the challenge is solved.

??? tip "Hints"
    - A single-page web app ships its whole route list to your browser.
    - DevTools → *Sources* (or *Debugger*) lets you read and search the JavaScript.

**Blue-team note:** is hiding a page the same as protecting it? (EHE calls this *security through obscurity*.)

---

## A4 · Loose lips · 150 pts
**EHE:** Module 4, footprinting (sensitive data exposure, web server enumeration)
**Target:** Juice Shop → challenges **"Confidential Document"** and **"Exposed Metrics"**

Companies leak more than they think: forgotten files, open folders, monitoring endpoints.

**Submit:** both flags.

??? tip "Hints"
    - Read the shop's *About Us* page carefully and look at where its links point.
    - What happens if you remove the file name from a URL and just visit the folder?
    - Popular monitoring software exposes its numbers on a well-known path. Check the project's own docs.

**Blue-team note:** list two server settings that would have prevented these leaks.

---

## A5 · Talkative errors · 100 pts
**EHE:** Module 4, enumeration; Module 8, web server attacks (information disclosure)
**Target:** Juice Shop → challenge **"Error Handling"**

Make the application show you an error it should have hidden.

**Submit:** the flag, plus **two facts about the server's technology** you learned from the error.

??? tip "Hints"
    - Ask the API for something that doesn't exist, or in a format it doesn't expect.

**Blue-team note:** what should a production error page show instead, and where should the details go?
