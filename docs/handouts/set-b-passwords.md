# 🔑 Set B · Passwords & people

> EHE Modules 5 and 6: weak passwords and over-sharing people are still the most common way in.

---

## B1 · The admin's favourite password · 150 pts
**EHE:** Module 5, password attacks (default and guessable passwords, dictionary attack)
**Target:** Juice Shop → challenge **"Password Strength"**

The administrator chose a password that's in every common-password list.

**Submit:** the flag.

??? tip "Hints"
    - First find out the admin's **email address**. The shop shows it publicly somewhere (product reviews?).
    - Think like EHE's *dictionary attack*: what are the ten most common passwords in the world?
    - Guess by hand in the login form. A few tries is enough; you don't need automation.

**Blue-team note:** name three controls from EHE that stop this attack (think policy, lockout, MFA).

---

## B2 · Security question OSINT · 200 pts
**EHE:** Module 6, social engineering (OSINT, pretexting); Module 5 (weak password recovery)
**Target:** Juice Shop → challenge **"Reset Jim's Password"**

Jim is a fictional customer of the shop. His account is protected by a security question,
and the answer is something you can find out about the *character* he is based on.

**Submit:** the flag.

??? tip "Hints"
    - Jim's reviews and email address hint at who he is. Juice Shop's users are named after famous fictional characters.
    - Search the character's fan wiki (fiction only, not a real person).

**Blue-team note:** why are "mother's maiden name"-style security questions weak, and what should replace them?

!!! warning "Fiction only"
    OSINT on **real people**, including classmates and staff, is outside this course's scope.

---

## B3 · Knock knock, who's there? · 150 pts
**EHE:** Module 5, online password attacks (brute force), and the countermeasures against them
**Target:** DVWA → **Brute Force** page

1. At security level **Low**, find the password for user **`gordonb`** using a small wordlist
   (the top 100–500 common passwords is plenty). You may use Burp Suite Community, OWASP ZAP or a short script.
2. Switch to **Medium**, then **High**. What changes? Use DVWA's **View Source** button to compare the code.

**Submit:** the password; a table of what each security level adds; how many requests your attack sent.

??? tip "Hints"
    - Watch one login request in DevTools → *Network*. What exactly gets sent, and how does a *failed* login differ from a successful one?
    - At High, look for a hidden form field that changes on every page load.

**Blue-team note:** what would this attack look like in the web server's access log? (You'll check in E3.)
