/* Module 05 — Password Cracking Techniques and Countermeasures : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------- BOSS QUIZ ---------------- */
  D["m05-quiz"] = {
    title: "Boss fight: Count Passwordula",
    boss: "Count Passwordula 🧛",
    bossIcon: "🧛",
    xp: 120, pick: 10, hearts: 4,
    flag: "EHE{salt_the_rainbow_table}",
    questions: [
      { q: "How many types of password attacks does the book list?", a: ["Four", "Three", "Five", "Six"], why: "The four types are non-electronic, active online, passive online and offline." },
      { q: "Which are the four password attack types?", a: ["Non-electronic, active online, passive online, offline", "Local, remote, hybrid, wireless", "Physical, logical, social, network", "Dictionary, brute-force, rainbow, hybrid"], why: "Dictionary, brute force and the rest are techniques inside those four categories." },
      { q: "Which Windows mechanism stores user passwords as hashes in a registry file that is locked while the OS runs?", a: ["SAM (Security Accounts Manager)", "KDC", "LSASS", "NTLM"], why: "The SAM database holds the hashes; the file lock prevents copying while Windows is running." },
      { q: "What does SYSKEY do?", a: ["Partially encrypts the Windows password hashes in the SAM", "Issues Kerberos tickets", "Blocks brute-force logins", "Generates salts"], why: "SYSKEY protects the SAM; enabling it with a strong password is a listed countermeasure." },
      { q: "NTLM authentication is based on which strategy?", a: ["Challenge/response", "Ticket granting", "Public-key certificates", "One-time passwords"], why: "NTLM is the default challenge/response scheme and includes the LM protocol." },
      { q: "What are the two logical parts of the Kerberos Key Distribution Center?", a: ["Authentication server (AS) and ticket-granting server (TGS)", "SAM and SYSKEY", "Client and proxy", "NTLM and LM"], why: "The KDC is a trusted third party with an AS and a TGS." },
      { q: "Which property does Kerberos offer that makes it stronger than NTLM?", a: ["Mutual authentication of user and server", "Anonymous login", "Hash salting", "Plain-text tickets"], why: "Kerberos uses secret-key cryptography and tickets and protects against replay and eavesdropping." },
      { q: "Which attack tries one password against many accounts to avoid lockouts?", a: ["Password spraying", "Credential stuffing", "Brute force", "Kerberoasting"], why: "Spraying flips brute force around: one password, many accounts." },
      { q: "Which attack uses stolen username/password pairs from breaches, exploiting password reuse?", a: ["Credential stuffing", "Password spraying", "Rule-based attack", "Replay attack"], why: "Bots replay known pairs; the book names Sentry MBA and PhantomJS for this." },
      { q: "Which tool does the book name for password spraying?", a: ["Spray365", "Sentry MBA", "Crowbar", "RainbowCrack"], why: "Spray365 targets accounts such as Azure AD ones; Sentry MBA is a credential-stuffing tool." },
      { q: "Kerberoasting requests which kind of tickets?", a: ["TGS tickets for accounts identified by SPNs", "TGTs for domain admins only", "NTLM challenges", "LM hashes"], why: "Each ticket is locked with a key made from the service account's password, so it can be guessed offline." },
      { q: "Which privilege does a Kerberoasting attacker need?", a: ["Any valid domain credentials", "Domain admin", "Physical access", "Local SYSTEM"], why: "No special privileges are required, which is what makes it dangerous." },
      { q: "Which algorithm are Kerberoasting tickets encrypted with, per the book?", a: ["RC4", "AES-256 only", "DES", "Argon2"], why: "RC4 is the algorithm named in the book." },
      { q: "A user changes 'system' to 'system1', then 'system2'. Which attack exploits this?", a: ["Hybrid attack", "Syllable attack", "Rainbow table attack", "Replay attack"], why: "A hybrid attack appends numbers or symbols to dictionary words." },
      { q: "Which attack tries syllable combinations such as 'rabu' and 'bukira'?", a: ["Syllable attack", "Hybrid attack", "Dictionary attack", "Password spraying"], why: "Syllable attacks help when the password is not a known word." },
      { q: "Why is a rule-based attack more powerful than plain dictionary or brute force?", a: ["The attacker knows something about the password's pattern", "It needs no wordlist", "It uses GPUs", "It only works offline"], why: "Knowing, for example, that the password has 2-3 digits narrows the search." },
      { q: "Dictionary attacks cannot be performed against systems that use what?", a: ["Passphrases", "Salts", "Kerberos", "MFA"], why: "A long passphrase is not in a wordlist." },
      { q: "Which attack is a cryptanalytic time-memory trade-off?", a: ["Rainbow table attack", "Brute force", "Dictionary attack", "Replay attack"], why: "Precompute the hashes once, then look captured hashes up quickly." },
      { q: "Which tool does the book name for rainbow table attacks?", a: ["RainbowCrack", "Crowbar", "HashCat", "Patator"], why: "RainbowCrack precomputes plaintext/hash pairs; precomputation is slow but cracking is fast." },
      { q: "What does a salt defeat?", a: ["Pre-computation such as rainbow tables", "Shoulder surfing", "Sniffing", "Tailgating"], why: "A random string added before hashing makes precomputed tables useless." },
      { q: "How big is the salt UNIX typically uses, per the book?", a: ["12-bit", "8-bit", "64-bit", "128-bit"], why: "The book says 12-bit for UNIX systems." },
      { q: "Which HTTP status code is logged for each failed login, helping you spot brute force?", a: ["401", "403", "404", "500"], why: "Repeated 401s in web server logs are a brute-force signal." },
      { q: "What password-change policy does the book recommend?", a: ["Change every 30 days", "Every 90 days", "Every 7 days", "Never change"], why: "30 days is the number in the countermeasures list." },
      { q: "What password length and mix does the book recommend?", a: ["8-12 alphanumeric characters mixing upper/lower case, numbers and symbols", "4-6 digits", "20+ lowercase letters only", "6 letters only"], why: "Mix character types; avoid personal information such as birthdays or pet names." },
      { q: "Which tool targets RDP, OpenVPN, SSH key authentication and VNC?", a: ["Crowbar", "HashCat", "John the Ripper", "RainbowCrack"], why: "Crowbar is a brute-force tool for pen tests." },
      { q: "Which password recovery tool uses the graphics card and supports more than 300 hash types?", a: ["HashCat", "John the Ripper", "Crowbar", "L0phtCrack"], why: "HashCat supports dictionary, brute-force and hybrid modes, with wordlists such as rockyou.txt." },
      { q: "John the Ripper is named after...", a: ["Jack the Ripper", "John Doe", "John von Neumann", "Johnny Mnemonic"], why: "It is free, open source and cross-platform." },
      { q: "At which layer do sniffers gather packets, according to the book?", a: ["Data link layer", "Network layer", "Transport layer", "Application layer"], why: "On a hub, which broadcasts to everyone, sniffing is especially easy." },
      { q: "Which passive online attack captures authentication tokens and puts them back on the network?", a: ["Replay attack", "Man-in-the-middle", "Wire sniffing", "Password spraying"], why: "A replay attack reuses captured packets or tokens, such as a bank transaction." },
      { q: "Someone walks past a closed restaurant at night and takes the paper bin, hoping for notes with passwords. Which attack?", a: ["Dumpster diving", "Shoulder surfing", "Tailgating", "Keylogging"], why: "Dumpster diving is a non-electronic attack." },
      { q: "An attacker carries a big box and asks an employee to hold the door. Which attack?", a: ["Tailgating", "Shoulder surfing", "Dumpster diving", "Replay"], why: "Tailgating follows an authorized person into a secure area." },
      { q: "Which hashing approaches does the book recommend for storing passwords?", a: ["bcrypt, Argon2, PBKDF2", "MD5, SHA-1, DES", "ROT13, Base64, XOR", "CRC32, Adler-32"], why: "Slow, salted password-hashing algorithms resist offline cracking." },
      { q: "What is the first step of manual password guessing?", a: ["Find an account that exists", "Build a rainbow table", "Capture a handshake", "Install a keylogger"], why: "The steps: find a valid user, list possible passwords, rank them, try each." },
      { q: "A router still has its factory password. Where might an attacker look it up?", a: ["Default-password sites such as cirt.net or routerpasswords.com", "haveibeenpwned.com", "virustotal.com", "shodan.io"], why: "Unchanged default passwords are an easy active online attack." },
      { q: "What is the advice about high-privilege account names like 'administrator'?", a: ["Rename them", "Share them", "Delete them", "Publish them"], why: "Renaming makes the account harder to guess." }
    ]
  };

  /* ---------------- CLASSIFY ---------------- */
  D["m05-attack-class"] = {
    title: "Mission: Four Kinds of Password Attack", icon: "🗂️",
    prompt: "Drop each attack into the right category.",
    cols: 4, xp: 70, pass: 0.8,
    buckets: [
      { id: "ne", label: "Non-electronic", icon: "🚶", desc: "Humans and paper" },
      { id: "act", label: "Active online", icon: "⚡", desc: "Talking to the target live" },
      { id: "pas", label: "Passive online", icon: "👂", desc: "Listening on the wire" },
      { id: "off", label: "Offline", icon: "💾", desc: "Cracking a stolen hash" }
    ],
    items: [
      { t: "Shoulder surfing", b: "ne", why: "Watching someone type is a non-electronic attack." },
      { t: "Dumpster diving", b: "ne", why: "Paper in the trash." },
      { t: "Tailgating", b: "ne", why: "The book counts it among the non-electronic attacks." },
      { t: "Credential stuffing", b: "act", why: "Bots log in to the live service." },
      { t: "Password spraying", b: "act", why: "Live logins, one password across many accounts." },
      { t: "Kerberoasting", b: "act", why: "Listed under active online attacks." },
      { t: "Hybrid attack (word + number)", b: "act", why: "A dictionary-based active attack." },
      { t: "Exploiting default passwords", b: "act", why: "Logging in with factory credentials is active." },
      { t: "Wire sniffing", b: "pas", why: "Passive attackers only record traffic." },
      { t: "Man-in-the-middle", b: "pas", why: "Intercepting traffic between two parties." },
      { t: "Replay attack", b: "pas", why: "Captured tokens are replayed." },
      { t: "Rainbow table lookup of a captured hash", b: "off", why: "Offline: no live target needed." }
    ]
  };

  D["m05-which-class"] = {
    title: "Mission: Name That Attack", icon: "🕵️",
    prompt: "Read the situation and drop it onto the matching attack.",
    cols: 5, xp: 70, pass: 0.8,
    buckets: [
      { id: "hyb", label: "Hybrid", icon: "🧬" },
      { id: "syl", label: "Syllable", icon: "🔤" },
      { id: "stuff", label: "Credential stuffing", icon: "🥫" },
      { id: "spray", label: "Password spraying", icon: "🚿" },
      { id: "roast", label: "Kerberoasting", icon: "🔥" }
    ],
    items: [
      { t: "Dictionary words with 1, 2, 3 added to the end", b: "hyb", why: "Appending numbers to dictionary words is hybrid." },
      { t: "Old password 'system' becomes 'system1'... the attacker tries 'system2' first", b: "hyb", why: "Hybrid: depends on a dictionary word plus a small change." },
      { t: "Trying 'rabu', 'bukira' and 'kira' from the pieces of 'ra-bu-ki'", b: "syl", why: "Syllable combinations." },
      { t: "The password is not a real word, so the attacker combines syllables", b: "syl", why: "Syllable attacks are for passwords that are not known words." },
      { t: "Bots feed leaked email and password pairs to a shop's login page", b: "stuff", why: "Breach pairs plus bots equals credential stuffing." },
      { t: "Someone reused one password on five sites and now all five are open", b: "stuff", why: "Reuse is the weakness stuffing exploits." },
      { t: "One common password tried against hundreds of Azure AD accounts to dodge lockout", b: "spray", why: "One password, many accounts." },
      { t: "Same password on on-prem and cloud, no MFA, makes this easy", b: "spray", why: "The book names this combination for spraying." },
      { t: "A normal domain user requests service tickets for SPN accounts", b: "roast", why: "Requesting TGS tickets for SPNs is Kerberoasting." },
      { t: "Tickets encrypted with RC4 are pulled out and cracked offline", b: "roast", why: "Offline cracking of service-account tickets." }
    ]
  };

  D["m05-habit-class"] = {
    title: "Mission: Good Habit or Bad Habit?", icon: "✅",
    prompt: "Does the book recommend it (do) or warn against it (don't)?",
    cols: 2, xp: 60, pass: 0.8,
    buckets: [
      { id: "do", label: "Do this", icon: "✅", desc: "Recommended countermeasure" },
      { id: "dont", label: "Never do this", icon: "🚫", desc: "Makes cracking easier" }
    ],
    items: [
      { t: "Add a random salt before hashing", b: "do", why: "Salting nullifies pre-computation." },
      { t: "Store passwords with bcrypt, Argon2 or PBKDF2", b: "do", why: "Recommended hashing choices." },
      { t: "Lock accounts after too many wrong guesses", b: "do", why: "Account lockout slows guessing." },
      { t: "Watch web server logs for repeated HTTP 401s", b: "do", why: "Failed logins are logged as 401." },
      { t: "Use a password manager and passphrases", b: "do", why: "Both are on the recommended list." },
      { t: "Rename the 'administrator' account", b: "do", why: "Harder to guess." },
      { t: "Set a BIOS password on servers and laptops", b: "do", why: "Protects against physical access." },
      { t: "Mask passwords on screen", b: "do", why: "Stops shoulder surfing." },
      { t: "Keep the router's factory default password", b: "dont", why: "Default passwords are listed online." },
      { t: "Reuse the same password when forced to change it", b: "dont", why: "Do not reuse passwords during a change." },
      { t: "Use your birthday or your pet's name", b: "dont", why: "No personal information in passwords." },
      { t: "Share your password with a teammate", b: "dont", why: "Never share passwords." },
      { t: "Log in over cleartext or weakly encrypted protocols", b: "dont", why: "They can be sniffed." },
      { t: "Let an app keep cleartext passwords in memory or on disk", b: "dont", why: "Applications must not store passwords in memory or cleartext on disk." }
    ]
  };

  /* ---------------- ORDER ---------------- */
  D["m05-guess-order"] = {
    title: "Mission: Manual Password Guessing", icon: "🔢",
    prompt: "Put the four steps of password guessing in order.",
    xp: 50,
    items: [
      "Find an account that exists",
      "Write down what this person might choose",
      "Put the likeliest ones on top",
      "Try them one by one at the login page"
    ],
    notes: [
      "You cannot guess a password for an account that does not exist.",
      "Use what you know: names, dates, interests.",
      "Try the most likely candidates first.",
      "Can be automated with a simple FOR loop, but the failure rate is high."
    ]
  };

  D["m05-rainbow-order"] = {
    title: "Mission: Rainbow Table Attack", icon: "🌈",
    prompt: "Order the steps of a rainbow table attack.",
    xp: 50,
    items: [
      "Create the rainbow table in advance",
      "Calculate the hash of every word on a long list",
      "Get hold of the stored hash",
      "Look the stored hash up in your table; a match gives the password away"
    ],
    notes: [
      "Precomputation is slow, but you only do it once.",
      "A list of possible passwords is hashed and stored with the plaintext.",
      "For example from a dumped database.",
      "Salting each password with a random string breaks this lookup."
    ]
  };

  /* ---------------- SCENARIO ---------------- */
  D["m05-scenario"] = {
    title: "Mission: The Case of the Reused Password", icon: "☕",
    intro: "You are the new security lead at PT Kopi Senja, a coffee chain. Ibu Rina (office manager) and Dimas (IT admin) are counting on you.",
    meter: "Account safety", xp: 90, start: "s1",
    nodes: {
      s1: {
        who: "Dimas (IT admin)",
        text: "\"The router in the head office still uses the factory password, and the staff share one login for the pricing spreadsheet. Where do we start?\"",
        choices: [
          { t: "Change the router password and issue individual accounts", next: "s2", score: 20, fb: "Default passwords are listed on public sites, and shared passwords are on the book's do-not list." },
          { t: "Leave it, nobody knows about that router", next: "s2", score: -20, fb: "Attackers look up default passwords on sites such as cirt.net." }
        ]
      },
      s2: {
        who: "Ibu Rina",
        text: "\"A customer says our login page got hammered overnight. The web server log shows many HTTP 401 errors from the same address.\"",
        choices: [
          { t: "Treat it as brute force: enable lockout, add CAPTCHA/MFA and consider an IDS/IPS", next: "s3", score: 20, fb: "Repeated 401s are a brute-force signal; lockout, MFA/CAPTCHA and IDS/IPS are listed countermeasures." },
          { t: "Ignore it, 401 just means normal errors", next: "s3", score: -20, fb: "Each failed login records a 401; many from one place is a red flag." }
        ]
      },
      s3: {
        who: "Dimas",
        text: "\"Our new password database stores plain SHA hashes. Someone said an attacker with a precomputed rainbow table could crack them fast.\"",
        choices: [
          { t: "Add a unique salt and use bcrypt, Argon2 or PBKDF2", next: "s4", score: 25, fb: "Salting nullifies pre-computation; the book recommends bcrypt, Argon2 and PBKDF2." },
          { t: "Keep it. Hashes are secret enough", next: "s4", score: -25, fb: "Offline attacks on unsalted hashes are fast." }
        ]
      },
      s4: {
        who: "Ibu Rina",
        text: "\"One more thing: staff want to know what to do about passwords. And an intern keeps leaving printed passwords in the bin.\"",
        choices: [
          { t: "Teach passphrases and password managers, mask on-screen passwords, shred paper, train against shoulder surfing and dumpster diving", next: "endWin", score: 20, fb: "Training and shredding stop the non-electronic attacks." },
          { t: "Only email a new 4-digit PIN policy", next: "endMeh", score: -5, fb: "Short PINs are weak; the book recommends 8-12 mixed characters." },
          { t: "Tell everyone to write all passwords on sticky notes on the monitor", next: "endLose", score: -30, fb: "Passwords in plain sight are a gift to shoulder surfers." }
        ]
      },
      endWin: { who: "Ibu Rina", text: "\"Accounts are individual, logins are protected, hashes are salted. Kopi Senja sleeps well tonight.\"", end: "win" },
      endMeh: { who: "Ibu Rina", text: "\"Better than before, but I am still nervous.\"", end: "meh" },
      endLose: { who: "Dimas", text: "\"Someone photographed the monitor... our pricing sheet is on a competitor's desk.\"", end: "lose" }
    }
  };

  /* ---------------- FLOWS ---------------- */
  D["m05-ntlm"] = {
    title: "Flow: NTLM Challenge / Response", icon: "🔐",
    intro: "A simplified view of Windows' default challenge/response logon (NTLM). The password itself never crosses the wire.",
    w: 760, h: 280, xp: 20,
    nodes: [
      { id: "u", label: "User PC", icon: "💻", x: 120, y: 130, sub: "knows password" },
      { id: "s", label: "Server", icon: "🖥️", x: 400, y: 130, sub: "" },
      { id: "sam", label: "SAM database", icon: "🗃️", x: 650, y: 130, sub: "stores hashes" }
    ],
    links: [["u", "s"], ["s", "sam"]],
    start: "Windows stores password hashes in the SAM. NTLM proves you know the password without sending it.",
    steps: [
      { from: "u", to: "s", label: "logon request", color: "blue", note: "The user asks to log on." },
      { from: "s", to: "u", label: "challenge", color: "amber", note: "The server answers with a <b>challenge</b>.", set: { s: "challenge sent" } },
      { from: "u", to: "s", label: "response", color: "purple", note: "The client computes a <b>response</b> from the challenge and its password hash." },
      { from: "s", to: "sam", label: "check hash", color: "cyan", note: "The server compares against the hash kept in the SAM (locked by the file system while Windows runs; SYSKEY partially encrypts it)." },
      { from: "s", to: "u", label: "access OK", color: "green", note: "Match means access granted. The weak point: attackers who extract hashes can crack them offline.", mark: { s: "good" }, set: { s: "authenticated" } }
    ]
  };

  D["m05-kerberos"] = {
    title: "Flow: Kerberos Tickets (AS and TGS)", icon: "🎟️",
    intro: "Microsoft's stronger default. A trusted KDC, two logical servers, and tickets instead of passwords on the wire. (Simplified.)",
    w: 760, h: 300, xp: 25,
    nodes: [
      { id: "u", label: "User", icon: "🧑", x: 100, y: 150, sub: "" },
      { id: "as", label: "KDC: AS", icon: "🛂", x: 380, y: 60, sub: "authentication server" },
      { id: "tgs", label: "KDC: TGS", icon: "🎫", x: 380, y: 240, sub: "ticket-granting server" },
      { id: "svc", label: "Service", icon: "🗂️", x: 660, y: 150, sub: "file server" }
    ],
    links: [["u", "as"], ["u", "tgs"], ["u", "svc"], ["as", "tgs"]],
    start: "The KDC is a trusted third party. Let us get a file from the service.",
    steps: [
      { from: "u", to: "as", label: "login", color: "blue", note: "The user proves who they are to the <b>authentication server</b>." },
      { from: "as", to: "u", label: "ticket", color: "green", note: "The AS hands back a ticket (a ticket-granting ticket in standard Kerberos) so the password need not be sent again.", set: { u: "has ticket" } },
      { from: "u", to: "tgs", label: "ticket + want svc", color: "blue", note: "The user shows the ticket to the <b>ticket-granting server</b> and asks for the service." },
      { from: "tgs", to: "u", label: "service ticket", color: "green", note: "The TGS issues a service ticket." },
      { from: "u", to: "svc", label: "service ticket", color: "purple", note: "The user presents the service ticket to the service." },
      { from: "svc", to: "u", label: "I am genuine", color: "green", note: "<b>Mutual authentication</b>: the server proves itself to the user too. Protection against replay and eavesdropping is built in.", mark: { svc: "good", u: "good" } }
    ]
  };

  D["m05-kerberoast"] = {
    title: "Flow: Kerberoasting", icon: "🔥",
    intro: "Any valid domain user can ask for service tickets. The book's attacker takes them home and cracks them.",
    w: 760, h: 300, xp: 25,
    nodes: [
      { id: "atk", label: "Attacker", icon: "🥷", x: 100, y: 150, sub: "valid domain user" },
      { id: "tgs", label: "KDC: TGS", icon: "🎫", x: 380, y: 60, sub: "" },
      { id: "spn", label: "Service account (SPN)", icon: "🗝️", x: 380, y: 240, sub: "weak password?" },
      { id: "off", label: "Offline cracker", icon: "💾", x: 660, y: 150, sub: "" }
    ],
    links: [["atk", "tgs"], ["tgs", "spn"], ["atk", "off"]],
    start: "The attacker already has ordinary domain credentials. No special privileges needed.",
    steps: [
      { from: "atk", to: "tgs", label: "request TGS", color: "blue", note: "The attacker requests <b>TGS tickets</b> for accounts identified by <b>SPNs</b> (Service Principal Names)." },
      { from: "tgs", to: "atk", label: "tickets (RC4)", color: "amber", note: "Each ticket is locked with a key made from the service account's password, here with <b>RC4</b>.", set: { atk: "has tickets" }, mark: { spn: "warn" } },
      { from: "atk", to: "off", label: "extract", color: "red", note: "The attacker saves the tickets and takes them away. No server sees what happens next.", set: { off: "cracking..." } },
      { note: "A weak service-account password falls. The attacker can now escalate privileges and move laterally.", set: { off: "password found!", spn: "compromised" }, mark: { spn: "bad", off: "bad" } },
      { note: "Defense: strong, long passwords on service accounts, logging and auditing, and network monitoring.", mark: { spn: "good" } }
    ]
  };

  D["m05-spray"] = {
    title: "Flow: Brute Force vs Password Spraying", icon: "🚿",
    intro: "Same goal, opposite shape. Compare the tabs and watch the lockout counter.",
    w: 760, h: 320, xp: 25,
    nodes: [
      { id: "atk", label: "Attacker", icon: "🥷", x: 100, y: 160, sub: "" },
      { id: "a1", label: "alice", icon: "👩", x: 420, y: 50, sub: "" },
      { id: "a2", label: "budi", icon: "👨", x: 420, y: 160, sub: "" },
      { id: "a3", label: "citra", icon: "👩‍💼", x: 420, y: 270, sub: "" },
      { id: "lock", label: "Lockout policy", icon: "🔒", x: 660, y: 160, sub: "armed" }
    ],
    links: [["atk", "a1"], ["atk", "a2"], ["atk", "a3"], ["a2", "lock"]],
    variants: [
      {
        name: "Brute force (one account)",
        start: "Many passwords, one account.",
        steps: [
          { from: "atk", to: "a2", label: "pw1", color: "red", note: "Guess 1 on budi's account.", set: { a2: "1 fail" } },
          { from: "atk", to: "a2", label: "pw2", color: "red", note: "Guess 2.", set: { a2: "2 fails" } },
          { from: "atk", to: "a2", label: "pw3", color: "red", note: "Guess 3. The failed attempts are all on one account, and each failure appears as an HTTP 401 in server logs.", set: { a2: "3 fails", lock: "TRIGGERED" }, mark: { lock: "good", a2: "warn" } },
          { note: "The account is blocked: lockout stops the brute force." }
        ]
      },
      {
        name: "Password spraying (many accounts)",
        start: "One password, many accounts.",
        steps: [
          { from: "atk", to: "a1", label: "Password1!", color: "amber", note: "Try one common password on alice.", set: { a1: "1 fail" } },
          { from: "atk", to: "a2", label: "Password1!", color: "amber", note: "The same password on budi: only one fail each.", set: { a2: "1 fail" } },
          { from: "atk", to: "a3", label: "Password1!", color: "amber", note: "Citra used that password! No account got near the lockout limit.", set: { a3: "ACCESS" }, mark: { a3: "bad" } },
          { note: "Defense: block common passwords at creation, MFA, monitor for the same password across many accounts, and avoid sharing the password between on-prem and cloud.", mark: { lock: "warn" } }
        ]
      }
    ]
  };

  /* ---------------- GLOSSARY ---------------- */
  G.push(
    { t: "Password cracking", d: "Recovering passwords from data stored in or transmitted by a system; used legitimately for recovery and auditing, and maliciously by attackers.", g: "M05" },
    { t: "SAM", d: "Security Accounts Manager: the Windows database of account names and password hashes, locked while the OS runs.", g: "M05" },
    { t: "SYSKEY", d: "A Windows feature that partially encrypts the password hashes in the SAM.", g: "M05" },
    { t: "NTLM", d: "Windows' default challenge/response authentication scheme (with the LM protocol alongside).", g: "M05" },
    { t: "Kerberos", d: "A ticket-based, mutual-authentication protocol using a Key Distribution Center with an AS and a TGS.", g: "M05" },
    { t: "Shoulder surfing", d: "Watching someone enter a password or PIN. Mask on-screen passwords and train staff.", g: "M05" },
    { t: "Dumpster diving", d: "Retrieving printed emails, reports or password notes from the trash.", g: "M05" },
    { t: "Dictionary attack", d: "Trying words from a wordlist as passwords; fails against long passphrases.", g: "M05" },
    { t: "Brute-force attack", d: "Trying all combinations, from the first to the last.", g: "M05" },
    { t: "Hybrid attack", d: "A dictionary attack that appends numbers or symbols to words, such as system1.", g: "M05" },
    { t: "Syllable attack", d: "Combining syllables to guess passwords that are not real words.", g: "M05" },
    { t: "Rule-based attack", d: "An attack that uses known facts about the password pattern; combines brute force, dictionary and syllable ideas.", g: "M05" },
    { t: "Credential stuffing", d: "Bots replaying stolen username and password pairs from breaches, exploiting reuse.", g: "M05" },
    { t: "Password spraying", d: "Trying one password across many accounts to avoid lockouts.", g: "M05" },
    { t: "Kerberoasting", d: "Requesting TGS tickets for SPN service accounts and cracking them offline.", g: "M05" },
    { t: "Wire sniffing", d: "Capturing credentials passively as packets cross the network, easiest on a hub.", g: "M05" },
    { t: "Replay attack", d: "Capturing authentication tokens and sending them again to gain access.", g: "M05" },
    { t: "Rainbow table", d: "A precomputed table of passwords and hashes; a time-memory trade-off.", g: "M05" },
    { t: "Salt", d: "A random string added before hashing, defeating precomputed tables.", g: "M05" },
    { t: "bcrypt / Argon2 / PBKDF2", d: "The password-hashing algorithms the book recommends for storing passwords.", g: "M05" },
    { t: "HashCat", d: "A GPU/CPU password recovery tool with 300+ hash algorithms.", g: "M05" },
    { t: "John the Ripper", d: "A free, open-source, cross-platform cracker with dictionary and brute-force modes.", g: "M05" },
    { t: "Account lockout", d: "Blocking an account after too many failed logins; the main answer to online guessing.", g: "M05" }
  );

  F.push({ code: "EHE{salt_the_rainbow_table}", m: "m05", title: "Count Passwordula's fang", hint: "Beat the Module 05 boss" });
})();
