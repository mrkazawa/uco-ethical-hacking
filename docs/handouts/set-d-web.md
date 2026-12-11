# 💉 Set D · Web application

> EHE Module 8: the OWASP Top 10 in practice. For every DVWA challenge, finish by opening
> **View Source** and comparing the **Low** code with the **Impossible** code. That comparison is the real lesson.

!!! tip "Try the simulation first"
    The [Module 8 labs](../modules/m08.md) let you watch SQL injection and XSS happen step by step.
    Do them before these challenges.

---

## D1 · Front door, no key · 150 pts
**EHE:** Module 8, SQL injection (authentication bypass)
**Target:** Juice Shop → challenge **"Login Admin"**

Log in as the administrator **without knowing the password**.

**Submit:** the flag, plus a sentence on *why* your input changed the meaning of the query.

??? tip "Hints"
    - Type a single quote into the email field. What does the error tell you about how the query is built?
    - Your goal is to make the `WHERE` clause true for the admin's row, or to make the password check disappear.

**Blue-team note:** what is a *parameterized query*, and why does it make this attack impossible?

---

## D2 · Dump and crack · 250 pts
**EHE:** Module 8, SQL injection (UNION-based data extraction); Module 5, offline cracking
**Target:** DVWA → **SQL Injection** page (security **Low**) · **Tool:** John the Ripper

1. The page looks up a user by ID. Make it return **every user's name and password hash** instead.
2. Save the hashes to a file and crack them **offline** with John the Ripper and a common-password wordlist.

**Submit:** the number of users, the hash **format** (and how you identified it), and the cracked password for user **`pablo`**.

??? tip "Hints"
    - Work out how many columns the original query returns before trying to add your own.
    - Hash length is a strong clue to the algorithm (32 hex characters = ?).
    - John needs to be told the format if it guesses wrong. Check `john --list=formats`.

**Blue-team note:** these hashes cracked in seconds. Name two things DVWA's developers should have done when storing
passwords (EHE: *salting*, *slow hashing such as bcrypt*).

---

## D3 · Script in the search bar · 150 pts
**EHE:** Module 8, cross-site scripting (DOM-based XSS)
**Target:** Juice Shop → challenge **"DOM XSS"**

Make the shop's search feature run JavaScript you supplied. The challenge text tells you exactly what proof it wants.

**Submit:** the flag, and whether this was *stored*, *reflected* or *DOM-based* XSS, with your reasoning.

??? tip "Hints"
    - Search for an ordinary word and watch where it appears on the page.
    - Some HTML tags can run code without a `<script>` tag. An `<iframe>` with a `javascript:` source is one example.

**Blue-team note:** what is *output encoding*, and how does a *Content Security Policy* limit the damage?

---

## D4 · One command too many · 200 pts
**EHE:** Module 8, command injection
**Target:** DVWA → **Command Injection** page (security **Low**)

The page pings an address you give it, using a system command on the server. Make it run a **second,
harmless** command as well.

**Submit:** the **hostname** of the DVWA container and the **user** the web server runs as. (Both come from harmless read-only commands.)

??? tip "Hints"
    - What characters does a Linux shell treat as "and then run another command"?
    - Medium level blocks some of them. Does it block *all* of them? Read the source.

!!! warning "Stay harmless"
    Read-only commands only. No deleting files, no downloading anything, no opening connections out of the container.

**Blue-team note:** why is "block bad characters" (a blacklist) weaker than the Impossible level's approach?

---

## D5 · Wandering paths · 200 pts
**EHE:** Module 8, directory traversal / file inclusion
**Target:** DVWA → **File Inclusion** page (security **Low**)

The page chooses which file to show based on a URL parameter. DVWA hides a file called `fi.php`
in its `hackable/flags/` folder. Read it, and get **all five** quotes it contains.

**Submit:** the five quotes (some are well hidden), and the path you used.

??? tip "Hints"
    - Look at the URL after clicking *file1.php*. What happens if you change the value?
    - `../` means "go up one folder." Where is `vulnerabilities/fi/` relative to `hackable/flags/`?
    - One quote isn't visible on the rendered page. How else can you see a file's contents?

**Blue-team note:** explain an *allow-list* of files, and why it beats filtering `../`.

---

## D6 · Staff only · 150 pts
**EHE:** Module 8, broken access control
**Target:** Juice Shop → challenge **"Admin Section"**

Reach the shop's administration page. You'll need what you learned in A3 and D1.

**Submit:** the flag.

??? tip "Hints"
    - You already know how to find routes the menu doesn't show.
    - The page checks *who you are*. Who are you logged in as?

**Blue-team note:** where must access control be enforced: in the browser, on the server, or both?
