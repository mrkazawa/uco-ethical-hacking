# 🦈 Set C · Network

> EHE Module 7: sniffing works whenever traffic isn't encrypted. You'll capture **only your own
> traffic on the loopback interface**: you to your own lab.

!!! danger "Capture interface"
    Capture on the **loopback / Adapter for loopback traffic** interface only. Do **not** capture on
    Wi-Fi or Ethernet: that would include other people's traffic, which is out of scope.

---

## C1 · Cleartext confessions · 150 pts
**EHE:** Module 7, sniffing (passive sniffing, cleartext protocols)
**Tools:** Wireshark · **Target:** DVWA (plain HTTP on port 4280)

1. Start a Wireshark capture on the loopback interface.
2. Log out of DVWA and log in again.
3. Stop the capture and find your login.

**Submit:**

- The Wireshark **display filter** you used to isolate the login request
- A screenshot showing the username and password in the packet
- Which HTTP method carried them

??? tip "Hints"
    - Filter on the port first, then narrow down to HTTP requests with a body.
    - *Follow → HTTP Stream* reconstructs the whole conversation.

**Blue-team note:** why would the same capture be useless against Juice Shop if it ran on HTTPS?
Which EHE countermeasure is this?

---

## C2 · Cookie jar · 150 pts
**EHE:** Module 7, session hijacking (session IDs, cookie theft)
**Tools:** Wireshark, browser · **Target:** DVWA

1. In your C1 capture (or a new one), find the **session cookie** DVWA gave your browser after login.
2. Open a **private/incognito window**, which is not logged in. Using DevTools → *Application/Storage → Cookies*,
   give that window the cookie value you captured. Reload.

**Submit:** the cookie's name, a screenshot of the private window logged in **without a password**,
and an explanation of why that worked.

??? tip "Hints"
    - Look in the `Set-Cookie` response header after the login redirect, or the `Cookie` request header after it.

**Blue-team note:** explain how each of these cookie flags would help: `Secure`, `HttpOnly`, `SameSite`.
Then explain why changing the session ID at login matters (*session fixation* in EHE).
