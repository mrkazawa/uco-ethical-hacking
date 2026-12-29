/* Module 01 — Information Security Fundamentals : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------------------------------------------------------- BOSS */
  D["m01-quiz"] = {
    title: "Boss fight: Dr. Downtime",
    boss: "Dr. Downtime 🦹",
    bossIcon: "🦹",
    xp: 120,
    pick: 10,
    hearts: 4,
    flag: "EHE{triad_tamed_and_seven_layers_deep}",
    questions: [
      { q: "Which three elements make up the <b>CIA triad</b>?", a: ["Confidentiality, Integrity, Availability", "Control, Identity, Authorization", "Confidentiality, Identity, Accounting", "Compliance, Integrity, Authentication"], why: "CIA = Confidentiality, Integrity and Availability, the core of information security." },
      { q: "Which two elements does the book add on top of the CIA triad?", a: ["Authenticity and Non-repudiation", "Accounting and Authorization", "Accountability and Auditing", "Authentication and Availability"], why: "Authenticity (is it genuine?) and Non-repudiation (you cannot deny you did it) extend the triad." },
      { q: "Checksums, hashing, digital signatures and version control protect which CIA element?", a: ["Integrity", "Confidentiality", "Availability", "Authenticity only"], why: "All of these help you detect that data was changed, which is integrity." },
      { q: "Redundancy, backups, load balancing and disaster-recovery plans support which element?", a: ["Availability", "Confidentiality", "Integrity", "Non-repudiation"], why: "They keep systems and data reachable when something fails." },
      { q: "In the Security-Functionality-Usability triangle, moving the ball toward <b>security</b> does what?", a: ["Raises security but lowers functionality and usability", "Raises all three corners", "Raises usability only", "Lowers security and raises functionality"], why: "It is a trade-off: a ball centered in the triangle means a balance of all three." },
      { q: "What is the correct order of <b>AAA</b>?", a: ["Authentication, Authorization, Accounting", "Authorization, Authentication, Accounting", "Accounting, Authentication, Authorization", "Authentication, Accounting, Authorization"], why: "First prove who you are, then get permissions, then your activity is tracked." },
      { q: "A fingerprint is which type of authentication factor?", a: ["Something you are", "Something you know", "Something you have", "Somewhere you are"], why: "Biometrics = something you are. Passwords = know. Smart cards and security keys = have." },
      { q: "Which AAA protocol separates authentication from authorization and uses a shared secret key?", a: ["TACACS+", "RADIUS", "Diameter", "Kerberos"], why: "TACACS+ splits authentication from authorization and offers stronger encryption than RADIUS." },
      { q: "Which AAA protocol was built for LTE and 5G, with capability negotiation and failover?", a: ["Diameter", "RADIUS", "TACACS+", "LDAP"], why: "Diameter is described as the upgraded RADIUS for modern mobile networks." },
      { q: "Which firewall type works at the OSI <b>session layer</b> (Layer 5) and verifies TCP/UDP sessions?", a: ["Circuit-level gateway", "Packet filtering firewall", "Proxy firewall", "Stateful inspection firewall"], why: "Circuit-level gateways verify sessions at Layer 5 without inspecting payload content." },
      { q: "Which firewall tracks the state of connections, such as the TCP handshake?", a: ["Stateful inspection (dynamic packet filtering)", "Packet filtering", "Circuit-level gateway", "WAF"], why: "Stateful inspection remembers connection state; plain packet filtering only looks at headers." },
      { q: "At which layer does a <b>WAF</b> operate, and what does it block?", a: ["Application layer (Layer 7); malicious HTTP/HTTPS such as SQL injection and XSS", "Session layer (Layer 5); port scans", "Network layer (Layer 3); MAC spoofing", "Transport layer (Layer 4); SYN floods only"], why: "A Web Application Firewall guards web apps against OWASP Top 10 style attacks." },
      { q: "Which IDPS type is installed on a single host that holds critical data?", a: ["HIDPS (host-based)", "NIDPS (network-based)", "NAC", "WAF"], why: "Host-based IDPS watches one host; network-based sits at a specific point on the network." },
      { q: "What is a <b>honeypot</b> for?", a: ["A decoy that lures attackers so you can study them and get early warning", "Encrypting traffic between sites", "Segmenting devices by health", "Blocking SQL injection"], why: "Honeypots divert attackers, gather intelligence and act as an early-warning system." },
      { q: "What does <b>NAC</b> check before a device may join the network?", a: ["The user, the state of the device and the company rules", "Packet TTL values", "Hash collisions", "Only the MAC vendor"], why: "NAC admits only authorized, compliant devices and can isolate non-compliant ones." },
      { q: "How many layers does Defense in Depth have in the book, and which comes first?", a: ["Seven; policies, procedures and awareness", "Five; physical security", "Six; perimeter security", "Four; data security"], why: "The seven layers run from policies/awareness to physical, perimeter, internal network, host, application and data." },
      { q: "Firewalls, VPNs and packet filters belong to which Defense in Depth layer?", a: ["Perimeter security", "Internal network security", "Host security", "Application security"], why: "Perimeter security guards the edge between your network and the outside." },
      { q: "SSO, secure coding and input validation belong to which layer?", a: ["Application security", "Host security", "Data security", "Physical security"], why: "These controls make the applications themselves harder to abuse." },
      { q: "What is Zero Trust's core slogan?", a: ["Never trust, always verify", "Trust but verify", "Defense in layers", "Trust the perimeter"], why: "Zero Trust treats every access request as untrusted until verified." },
      { q: "Which are the three core principles of Zero Trust?", a: ["Continuous monitoring and verification; least privilege access; assumption of breach", "Perimeter hardening, patching, backups", "Confidentiality, integrity, availability", "Identify, protect, detect"], why: "ZTA assumes the attacker may already be inside and limits what any identity can reach." },
      { q: "In the Zero Trust steps, which step decides to allow, deny or require MFA?", a: ["Determine access eligibility", "Access requests", "Visibility and analytics", "Verify every access attempt"], why: "Step 3 weighs the context and then allows, denies or asks for MFA." },
      { q: "What is the attack formula in the book?", a: ["Attacks = Motive (Goals) x Method x Vulnerability", "Attacks = Threat + Asset", "Attacks = Risk x Impact", "Attacks = Vulnerability - Control"], why: "An attacker needs a motive, a method and a vulnerability to exploit." },
      { q: "Shoulder surfing and dumpster diving are examples of which attack class?", a: ["Close-in attacks", "Passive attacks", "Distribution attacks", "Active attacks"], why: "In a close-in attack the attacker has to be near the target." },
      { q: "What is <b>pod slurping</b>?", a: ["Copying company data to a USB stick or music player from the inside", "Planting a keylogger remotely", "Flooding a server with ICMP", "Tampering with firmware in transit"], why: "Pod slurping is a classic insider data-theft trick with removable media." },
      { q: "A vendor installs a backdoor in hardware at the factory. Which IATF attack class is this?", a: ["Distribution attack", "Insider attack", "Close-in attack", "Passive attack"], why: "Distribution attacks tamper with hardware or software at the source or in transit, before installation." },
      { q: "What are the two main causes of vulnerabilities in the book?", a: ["Hardware/software misconfiguration and poor programming practices", "Weak passwords and phishing", "Natural disasters and power loss", "Open ports and zero-days"], why: "Misconfiguration and poor programming sit behind most of the weaknesses attackers exploit." },
      { q: "What is a <b>zero-day</b> vulnerability?", a: ["A flaw unknown to the vendor, exploited before a patch exists", "A flaw patched on release day", "A flaw found only in legacy systems", "A misconfigured port"], why: "Defenders have had zero days to prepare a fix." },
      { q: "DES uses a 64-bit key. How many of those bits actually encrypt?", a: ["56 (the other 8 are for error detection)", "64", "48", "32"], why: "DES: 56 bits for encryption plus 8 for error detection, which is one reason it is outdated." },
      { q: "AES works on what block size and which key sizes?", a: ["128-bit blocks; 128, 192 or 256-bit keys", "64-bit blocks; 56, 112 or 168-bit keys", "256-bit blocks; 32 to 448-bit keys", "64-bit blocks; 128-bit keys only"], why: "AES is the modern symmetric block cipher." },
      { q: "Which of these is a <b>stream cipher</b>?", a: ["RC4 (also Salsa20 and ChaCha20)", "AES", "DES", "Blowfish"], why: "Stream ciphers encrypt a bit or byte at a time; AES, DES and Blowfish are block ciphers." },
      { q: "Which asymmetric algorithm uses small keys (about 160-223 bits) and suits mobile and IoT devices?", a: ["ECC", "RSA", "DSA", "Diffie-Hellman"], why: "ECC gives strong security with small keys, which is great for constrained devices." },
      { q: "Which algorithm lets two strangers agree on a secret key in public, without proving who they are?", a: ["Diffie-Hellman", "RSA", "DSA", "Blowfish"], why: "Diffie-Hellman is for key exchange only; it lacks authentication." },
      { q: "Which three properties does the book list for a hash function?", a: ["Collision resistance, non-invertibility, puzzle-friendly", "Speed, reversibility, key length", "Confusion, diffusion, salting", "Symmetry, padding, chaining"], why: "A good hash is one-way and extremely hard to collide." },
      { q: "In a digital signature, what does the signer encrypt with the <b>private key</b>?", a: ["The hash (digest) of the document", "The whole document", "The public key", "The recipient's password"], why: "Hash first, then sign the hash; the verifier decrypts it with the signer's public key." },
      { q: "Which tool, developed by GCHQ, is called the 'Cyber Swiss Army Knife'?", a: ["CyberChef", "CrypTool", "Wireshark", "Nmap"], why: "CyberChef handles XOR, Base64, AES, DES, hashes and more in the browser." },
      { q: "Which regulation covers cardholder data from payment cards?", a: ["PCI DSS", "HIPAA", "FISMA", "SOX"], why: "PCI DSS protects debit, credit and prepaid card data and has 12 requirements in 6 goals." },
      { q: "What does <b>ISO/IEC 27001:2022</b> define a framework for?", a: ["An ISMS (Information Security Management System)", "A payment network", "A privacy regulator", "A hashing standard"], why: "It helps organizations establish, run and continually improve their information security management." },
      { q: "Which HIPAA rule requires administrative, physical and technical safeguards for ePHI?", a: ["Security Rule", "Privacy Rule", "Enforcement Rule", "Administrative Simplification"], why: "The Security Rule is the one about safeguards for electronic protected health information." },
      { q: "SOX was passed in 2002 after which corporate scandals?", a: ["Enron and WorldCom", "Equifax and Target", "Yahoo and Sony", "Lehman and Madoff"], why: "SOX brought tougher financial reporting rules after those accounting frauds." },
      { q: "The DMCA safe harbor for online service providers lives in which section?", a: ["Section 512", "Section 107", "Section 202a", "Section 342.1"], why: "Section 512 gives providers safe harbor in exchange for notice-and-takedown." },
      { q: "What is the maximum GDPR fine?", a: ["Up to 20 million euros or 4% of global annual turnover, whichever is higher", "2 million or 1%", "10 million or 2%", "50 million or 10%"], why: "GDPR (effective 25 May 2018) applies globally to data of EU residents." },
      { q: "Which GDPR principle makes the controller responsible and calls for DPIAs?", a: ["Accountability", "Storage limitation", "Accuracy", "Purpose limitation"], why: "Accountability is the seventh principle." }
    ]
  };

  /* ------------------------------------------------------------ CLASSIFY */
  D["m01-cia"] = {
    title: "Which pillar does it protect?",
    icon: "🏛️",
    prompt: "Drop each security measure under the pillar it mainly supports.",
    cols: 4, xp: 60, pass: 0.8,
    buckets: [
      { id: "c", label: "Confidentiality", icon: "🔒", desc: "Only the right eyes" },
      { id: "i", label: "Integrity", icon: "🧬", desc: "Data stays unaltered" },
      { id: "a", label: "Availability", icon: "🟢", desc: "Up when needed" },
      { id: "n", label: "Authenticity / Non-repudiation", icon: "✍️", desc: "Genuine and undeniable" }
    ],
    items: [
      { t: "Encrypting a customer database", b: "c", why: "Encryption keeps data secret from unauthorized readers." },
      { t: "Multi-factor authentication on the admin panel", b: "c", why: "Access controls and MFA protect confidentiality." },
      { t: "Publishing a SHA-256 checksum next to a download", b: "i", why: "Checksums and hashing reveal tampering." },
      { t: "Version control for source code", b: "i", why: "Version control tracks changes, supporting integrity." },
      { t: "Nightly backups to a second site", b: "a", why: "Backups and recovery plans keep data available." },
      { t: "Load balancer across three web servers", b: "a", why: "Load balancing and redundancy support availability." },
      { t: "Disaster-recovery plan for a data-center fire", b: "a", why: "Disaster recovery keeps services running after failures." },
      { t: "Digitally signing a contract PDF", b: ["n", "i"], why: "Digital signatures give authenticity and non-repudiation (and integrity)." },
      { t: "Detailed audit logs of who approved a payment", b: "n", why: "Detailed logging supports non-repudiation." },
      { t: "Digital certificate proving a website's identity", b: "n", why: "Certificates support authenticity." }
    ]
  };

  D["m01-attacks"] = {
    title: "IATF attack sorting hat",
    icon: "🎩",
    prompt: "Sort each example into the attack class used by the book (IATF).",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "passive", label: "Passive", icon: "👂", desc: "Watch, don't touch" },
      { id: "active", label: "Active", icon: "💥", desc: "Tamper or disrupt" },
      { id: "closein", label: "Close-in", icon: "🕵️", desc: "Physical proximity" },
      { id: "insider", label: "Insider", icon: "🧑‍💼", desc: "Trusted access" },
      { id: "dist", label: "Distribution", icon: "📦", desc: "Before installation" }
    ],
    items: [
      { t: "Sniffing network traffic with a packet capture tool", b: "passive", why: "Sniffers intercept without altering the data." },
      { t: "Network traffic analysis of an unencrypted link", b: "passive", why: "Monitoring only, no changes." },
      { t: "Replaying a captured login message", b: "active", why: "Replay attacks tamper with the communication." },
      { t: "SQL injection against a web form", b: "active", why: "It actively manipulates the application." },
      { t: "ARP poisoning on the office LAN", b: "active", why: "Poisoning DNS or ARP is active tampering." },
      { t: "Denial-of-service flood", b: "active", why: "DoS disrupts the service." },
      { t: "Watching a colleague type their PIN (shoulder surfing)", b: "closein", why: "Shoulder surfing is a close-in social engineering attack." },
      { t: "Digging through the company's trash for printouts", b: "closein", why: "Dumpster diving needs physical proximity." },
      { t: "Employee plugs a USB stick in to copy files in seconds (pod slurping)", b: "insider", why: "A privileged insider extracting data." },
      { t: "IT staffer installs a keylogger on the CFO's PC", b: "insider", why: "Planting keyloggers/backdoors is an insider attack." },
      { t: "Router shipped with a backdoor inserted at the factory", b: "dist", why: "Tampering at the source is a distribution attack." },
      { t: "Software installer modified while in transit to the customer", b: "dist", why: "Distribution attacks also tamper in transit." }
    ]
  };

  D["m01-laws"] = {
    title: "Law matcher",
    icon: "⚖️",
    prompt: "Which law or standard applies to each situation?",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "hipaa", label: "HIPAA", icon: "🏥", desc: "Health data" },
      { id: "pci", label: "PCI DSS", icon: "💳", desc: "Card payments" },
      { id: "sox", label: "SOX", icon: "📊", desc: "Corporate finance" },
      { id: "gdpr", label: "GDPR", icon: "🇪🇺", desc: "EU residents' data" },
      { id: "dmca", label: "DMCA", icon: "©️", desc: "Copyright (US)" }
    ],
    items: [
      { t: "A hospital stores patients' electronic health records", b: "hipaa", why: "HIPAA's Security Rule protects ePHI." },
      { t: "Assigning every doctor a unique 10-digit National Provider Identifier", b: "hipaa", why: "The NPI is part of HIPAA." },
      { t: "An online shop must encrypt card numbers sent over open public networks", b: "pci", why: "PCI DSS: protect cardholder data in transit." },
      { t: "A merchant must not keep vendor-default passwords on its POS system", b: "pci", why: "PCI DSS requirement about vendor defaults." },
      { t: "A listed company's CEO and CFO must certify the financial reports", b: "sox", why: "SOX Title III: Corporate Responsibility." },
      { t: "Whistleblower protection after an accounting scandal like Enron", b: "sox", why: "SOX Title VIII covers corporate fraud accountability and whistleblowers." },
      { t: "A Jakarta startup processes data about customers living in Germany", b: "gdpr", why: "GDPR applies globally when processing EU residents' data." },
      { t: "Fine of up to 4% of global annual turnover", b: "gdpr", why: "GDPR maximum: 20 million euros or 4%, whichever is higher." },
      { t: "A user cracks the technological protection on an e-book", b: "dmca", why: "The DMCA prohibits circumventing TPMs." },
      { t: "Hosting provider removes infringing content after a takedown notice", b: "dmca", why: "Section 512 safe harbor and notice-and-takedown." }
    ]
  };

  D["m01-crypto"] = {
    title: "Cipher sorting station",
    icon: "🔑",
    prompt: "Sort these algorithms and ideas into the right family.",
    cols: 4, xp: 60, pass: 0.8,
    buckets: [
      { id: "block", label: "Symmetric block", icon: "🧱", desc: "Fixed-size blocks" },
      { id: "stream", label: "Symmetric stream", icon: "🌊", desc: "Bit/byte at a time" },
      { id: "asym", label: "Asymmetric", icon: "🗝️", desc: "Public + private key" },
      { id: "hash", label: "Hash idea", icon: "🧮", desc: "One-way digest" }
    ],
    items: [
      { t: "AES", b: "block", why: "128-bit blocks, keys 128/192/256." },
      { t: "DES", b: "block", why: "64-bit blocks, now outdated." },
      { t: "Blowfish", b: "block", why: "64-bit blocks, key 32 to 448 bits." },
      { t: "3DES", b: "block", why: "DES applied three times." },
      { t: "RC4", b: "stream", why: "Encrypts a byte at a time with a keystream." },
      { t: "ChaCha20", b: "stream", why: "Enhanced Salsa20 stream cipher." },
      { t: "RSA", b: "asym", why: "Large primes and modular arithmetic; public/private key pair." },
      { t: "ECC", b: "asym", why: "Asymmetric with small keys." },
      { t: "Diffie-Hellman", b: "asym", why: "Key exchange over an insecure channel." },
      { t: "Collision resistance, non-invertibility, puzzle-friendly", b: "hash", why: "The three hash-function properties." }
    ]
  };

  /* --------------------------------------------------------------- ORDER */
  D["m01-zt"] = {
    title: "Zero Trust: the five steps",
    icon: "🚪",
    prompt: "Put the Zero Trust implementation steps in order.",
    xp: 50,
    items: [
      "Access requests",
      "Verify every access attempt",
      "Determine access eligibility",
      "Entry to that one resource, for this session",
      "Visibility and analytics"
    ],
    notes: [
      "A user or device asks for something.",
      "Check identity and context using policy models such as PBAC, RBAC or ABAC.",
      "Decide: allow, deny, or require MFA.",
      "If allowed, grant only least-privilege access.",
      "Keep watching and adapt security from what you learn."
    ]
  };

  D["m01-sign"] = {
    title: "Sign it, send it, verify it",
    icon: "✍️",
    prompt: "Order the steps of creating and verifying a digital signature.",
    xp: 50,
    items: [
      "Generate the key pair (private + public)",
      "Prepare the document (for example a PDF)",
      "Hash the document (e.g. SHA-256)",
      "Sign: encrypt the hash with the private key",
      "Send the document and the signature",
      "Verify: decrypt the signature with the signer's public key, re-hash the document and compare"
    ],
    notes: [
      "The private key stays secret with the signer.",
      "Whatever needs to be protected is chosen.",
      "A short fixed-length digest represents the document.",
      "Only the owner of the private key can produce this signature.",
      "The recipient gets both pieces.",
      "Matching hashes prove integrity and authenticity; a mismatch means tampering or the wrong signer."
    ]
  };

  D["m01-aaa"] = {
    title: "AAA, in sequence",
    icon: "🛂",
    prompt: "Arrange what happens when Dewi logs in to the company VPN and does her work.",
    xp: 40,
    items: [
      "Dewi proves her identity (password + security key)",
      "The system decides what Dewi is allowed to do",
      "Dewi opens only the files her role permits",
      "The session duration, resources used and actions are recorded"
    ],
    notes: [
      "Authentication: something you know and something you have.",
      "Authorization: permissions, like HR seeing employee records while others cannot.",
      "She works within her permissions.",
      "Accounting: used for billing, audits and planning."
    ]
  };

  /* ------------------------------------------------------------ SCENARIO */
  D["m01-scenario"] = {
    title: "Mission: Launch Week at PT Nusantara Retail",
    icon: "🛒",
    intro: "You are Sari, the new security lead. The online store launches Friday and everyone has an opinion.",
    meter: "Security posture",
    xp: 80,
    flag: "EHE{launch_week_survived_with_least_privilege}",
    start: "s1",
    nodes: {
      s1: {
        who: "Pak Hendra (CEO)",
        text: "\"Sari, staff say logging in takes too long. Remove the extra verification and let the admin panel be reachable from anywhere. We launch Friday!\"",
        choices: [
          { t: "Explain the Security-Functionality-Usability triangle, then keep MFA but add single sign-on to cut the friction.", next: "s2", score: 20, fb: "SSO keeps usability up while MFA protects the admin panel. You balanced the triangle." },
          { t: "Agree. Remove MFA and open the admin panel to everyone.", next: "s2b", score: -25, fb: "You moved the ball toward usability. Security and functionality both suffer." },
          { t: "Say nothing and keep things as they are.", next: "s2", score: -5, fb: "Nothing improved, and the CEO is still unhappy." }
        ]
      },
      s2: {
        who: "Budi (IT)",
        text: "\"Bu Sari, a staff member who resigns tomorrow has been plugging a USB stick into the file server. I think he is copying customer data.\" This sounds like pod slurping by an insider.",
        choices: [
          { t: "Apply least privilege: restrict his access, review the accounting logs and block removable media.", next: "s3", score: 20, fb: "Authorization plus accounting logs give you evidence and limit the damage." },
          { t: "Confront him loudly in front of the team.", next: "s3", score: -10, fb: "No evidence and no containment. He may delete critical records." },
          { t: "Ignore it; he is leaving anyway.", next: "s3", score: -25, fb: "A departing insider is exactly when data theft happens." }
        ]
      },
      s2b: {
        who: "Budi (IT)",
        text: "\"Bu Sari, someone just logged in to the admin panel from an unknown country at 3 AM.\" With MFA off, a stolen password was enough.",
        choices: [
          { t: "Re-enable MFA, reset passwords and watch the logs.", next: "s3", score: 15, fb: "Late, but you restored a layer of defense." },
          { t: "Do nothing; maybe it was the CEO on holiday.", next: "s3", score: -20, fb: "Assume breach. Zero Trust says never trust, always verify." }
        ]
      },
      s3: {
        who: "Rina (Finance)",
        text: "\"We will accept card payments on the new store. My cousin says we can just store the card numbers in a spreadsheet and keep the default password on the payment terminal.\"",
        choices: [
          { t: "Follow PCI DSS: no vendor-default passwords, protect stored cardholder data and encrypt it in transit over public networks.", next: "s4", score: 25, fb: "Exactly the PCI DSS goals: secure network and protected cardholder data." },
          { t: "Spreadsheet is fine for launch week, fix it later.", next: "s4", score: -25, fb: "Non-compliance can mean fines and losing card-processing privileges." }
        ]
      },
      s4: {
        who: "Narrator",
        text: "Friday, 09:00. An alert pops up: a phishing email with a fake bank link was sent to the whole team. What is your last move before launch?",
        choices: [
          { t: "Layered defense: email filtering, quick awareness reminder, patches done, and backups tested.", next: "endWin", score: 20, fb: "Policies/awareness, perimeter, host and data layers working together." },
          { t: "Just tell people to be careful and launch.", next: "endMeh", score: 0, fb: "One layer only. It might hold, it might not." },
          { t: "Launch and hope the firewall catches everything.", next: "endLose", score: -20, fb: "Defense in depth exists because no single control is enough." }
        ]
      },
      endWin: { who: "Pak Hendra", text: "The store launches smoothly. The phishing attempt dies at the filter, and the CEO asks for a security briefing every month. Well played, Sari!", end: "win" },
      endMeh: { who: "Narrator", text: "The launch happens, but one employee clicks the link. You spend the weekend in incident response.", end: "meh" },
      endLose: { who: "Narrator", text: "Credentials are stolen, the store goes down and the headlines are not kind to PT Nusantara Retail.", end: "lose" }
    }
  };

  /* ---------------------------------------------------------------- FLOWS */
  D["m01-flow-crypto"] = {
    title: "Symmetric vs asymmetric encryption",
    icon: "🔐",
    intro: "Same message, two ways to lock it. Pick a tab, then press Play.",
    w: 760, h: 300,
    nodes: [
      { id: "alice", label: "Alice", icon: "👩", x: 100, y: 170, sub: "" },
      { id: "net", label: "Internet", icon: "🌐", x: 380, y: 170, sub: "" },
      { id: "bob", label: "Bob", icon: "👨", x: 660, y: 170, sub: "" },
      { id: "eve", label: "Eve (sniffing)", icon: "🕵️", x: 380, y: 50, sub: "" }
    ],
    links: [["alice", "net"], ["net", "bob"], ["eve", "net"]],
    start: "Alice wants to send Bob a secret. Eve is listening on the wire.",
    xp: 20,
    variants: [
      {
        name: "Symmetric (one shared key)",
        start: "One key, shared by both people. Fast, great for small groups.",
        steps: [
          { note: "Alice and Bob already <b>share the same secret key</b>. This is the hard part: getting it to both of them safely.", set: { alice: "key: K", bob: "key: K" } },
          { from: "alice", to: "net", label: "x9#Qz!7", color: "purple", note: "Alice encrypts the plaintext with K. What travels is <b>ciphertext</b>.", set: { alice: "encrypt with K" } },
          { from: "net", to: "eve", label: "x9#Qz!7", color: "red", dashed: true, note: "Eve can copy the ciphertext but it is gibberish without K.", mark: { eve: "warn" }, set: { eve: "no key = no reading" } },
          { from: "net", to: "bob", label: "x9#Qz!7", color: "purple", note: "The ciphertext arrives at Bob." },
          { note: "Bob decrypts with the <b>same key K</b> and reads the plaintext. Examples: AES, DES, 3DES, Blowfish; stream ciphers RC4, ChaCha20.", set: { bob: "decrypt with K: 'Hi Bob'" }, mark: { bob: "good" } }
        ]
      },
      {
        name: "Asymmetric (public + private)",
        start: "Two keys per person. Anyone can have the public key; only the owner has the private key.",
        steps: [
          { from: "bob", to: "alice", label: "public key", color: "green", note: "Step 1: Alice <b>retrieves Bob's public key</b>. It is fine if Eve sees it.", set: { bob: "private key: secret" } },
          { from: "alice", to: "net", label: "x9#Qz!7", color: "purple", note: "Step 2 and 3: Alice encrypts with Bob's <b>public</b> key and sends.", set: { alice: "encrypt with Bob's public" } },
          { from: "net", to: "eve", label: "x9#Qz!7", color: "red", dashed: true, note: "Eve has the public key too, but it cannot decrypt what it just encrypted.", mark: { eve: "warn" }, set: { eve: "cannot decrypt" } },
          { from: "net", to: "bob", label: "x9#Qz!7", color: "purple", note: "The ciphertext reaches Bob." },
          { note: "Step 4: Bob decrypts with his <b>private</b> key. Examples: RSA, ECC, Diffie-Hellman (key exchange), DSA (signatures).", set: { bob: "decrypt with private: 'Hi Bob'" }, mark: { bob: "good" } }
        ]
      }
    ]
  };

  D["m01-flow-sign"] = {
    title: "Digital signature: sign and verify",
    icon: "✍️",
    intro: "Hash plus asymmetric crypto. Try the honest path, then the tampered one.",
    w: 760, h: 300,
    nodes: [
      { id: "signer", label: "Signer", icon: "🖋️", x: 110, y: 150, sub: "" },
      { id: "net", label: "Network", icon: "🌐", x: 380, y: 150, sub: "" },
      { id: "verifier", label: "Verifier", icon: "🔍", x: 650, y: 150, sub: "" }
    ],
    links: [["signer", "net"], ["net", "verifier"]],
    start: "The signer wants the verifier to trust a document.",
    xp: 20,
    variants: [
      {
        name: "Untouched document",
        start: "Nobody interferes with the document.",
        steps: [
          { note: "The signer <b>hashes</b> the document (SHA-256).", set: { signer: "hash = A1F3" } },
          { note: "The signer <b>encrypts the hash with the private key</b>. This is the signature.", set: { signer: "sig = Enc(private, A1F3)" } },
          { from: "signer", to: "net", label: "doc + sig", color: "blue", note: "Document and signature are sent." },
          { from: "net", to: "verifier", label: "doc + sig", color: "blue", note: "They arrive unchanged." },
          { note: "Verifier decrypts the signature with the <b>signer's public key</b> and gets A1F3. Then it re-hashes the document.", set: { verifier: "decrypted = A1F3, new hash = A1F3" } },
          { note: "Hashes match: <b>integrity, authenticity and non-repudiation</b> are confirmed.", mark: { verifier: "good" }, set: { verifier: "MATCH ✔" } }
        ]
      },
      {
        name: "Tampered in transit",
        start: "An attacker changes one word of the document.",
        steps: [
          { note: "The signer hashes the document and signs the hash with the private key.", set: { signer: "hash = A1F3, signed" } },
          { from: "signer", to: "net", label: "doc + sig", color: "blue", note: "Document and signature are sent." },
          { note: "On the way, someone <b>changes the document</b>. The signature cannot be redone without the private key.", mark: { net: "bad" }, set: { net: "doc modified!" } },
          { from: "net", to: "verifier", label: "doc' + sig", color: "red", note: "The altered document arrives with the original signature." },
          { note: "Verifier decrypts the signature: A1F3. But re-hashing the altered document gives something else (7C09).", set: { verifier: "A1F3 vs 7C09" } },
          { note: "Mismatch: <b>reject</b>. This is why a one-bit change is caught.", mark: { verifier: "bad" }, set: { verifier: "MISMATCH ✖" } }
        ]
      }
    ]
  };

  D["m01-flow-aaa"] = {
    title: "AAA with a RADIUS server",
    icon: "🛂",
    intro: "Authentication, Authorization, Accounting in remote access.",
    w: 760, h: 300,
    nodes: [
      { id: "user", label: "Dewi", icon: "👩‍💻", x: 80, y: 150, sub: "remote user" },
      { id: "nas", label: "VPN gateway", icon: "🚪", x: 270, y: 150, sub: "RADIUS client" },
      { id: "srv", label: "RADIUS server", icon: "🗄️", x: 480, y: 150, sub: "AAA data encrypted" },
      { id: "res", label: "HR files", icon: "📁", x: 670, y: 150, sub: "" }
    ],
    links: [["user", "nas"], ["nas", "srv"], ["nas", "res"]],
    start: "Dewi works from home and needs the company network.",
    xp: 20,
    steps: [
      { from: "user", to: "nas", label: "credentials", color: "blue", note: "<b>Authentication:</b> Dewi proves who she is (something she knows, has or is)." },
      { from: "nas", to: "srv", label: "check user", color: "purple", note: "The gateway acts as a client and asks the RADIUS server to verify." },
      { from: "srv", to: "nas", label: "accepted", color: "green", note: "The server confirms the identity and sends her allowed rights.", mark: { srv: "good" } },
      { from: "nas", to: "user", label: "connected", color: "green", note: "<b>Authorization:</b> Dewi is in, but only with the rights of her role.", set: { user: "role: HR" } },
      { from: "user", to: "res", label: "open file", color: "blue", note: "She opens HR records. A marketing user would be refused here." },
      { from: "nas", to: "srv", label: "session log", color: "amber", note: "<b>Accounting:</b> session duration, resources used and actions are recorded for billing, audits and planning.", set: { srv: "logging session" } },
      { note: "TACACS+ separates authentication from authorization; Diameter is the upgraded RADIUS for LTE/5G." }
    ]
  };

  D["m01-flow-zt"] = {
    title: "Zero Trust: an access request",
    icon: "🧱",
    intro: "Never trust, always verify. Follow one request through the five steps.",
    w: 760, h: 320,
    nodes: [
      { id: "user", label: "User + device", icon: "💻", x: 90, y: 180, sub: "" },
      { id: "policy", label: "Policy check", icon: "🧠", x: 310, y: 180, sub: "" },
      { id: "mfa", label: "MFA", icon: "📱", x: 310, y: 50, sub: "" },
      { id: "res", label: "App / data", icon: "🗃️", x: 520, y: 180, sub: "" },
      { id: "mon", label: "Analytics", icon: "📈", x: 680, y: 50, sub: "" }
    ],
    links: [["user", "policy"], ["policy", "mfa"], ["policy", "res"], ["res", "mon"]],
    start: "A user asks to open the finance app from a new phone.",
    xp: 20,
    steps: [
      { from: "user", to: "policy", label: "access request", color: "blue", note: "<b>Step 1, access request.</b> Being inside the network gives no free pass." },
      { note: "<b>Step 2, verify every attempt.</b> Identity, device and context are checked against policy (PBAC, RBAC, ABAC).", set: { policy: "new device, new place" }, mark: { policy: "warn" } },
      { from: "policy", to: "mfa", label: "prove it", color: "amber", note: "<b>Step 3, eligibility.</b> Instead of allowing or denying outright, the policy requires MFA." },
      { from: "mfa", to: "policy", label: "verified", color: "green", note: "MFA succeeds.", mark: { policy: "good" }, set: { policy: "allowed with MFA" } },
      { from: "policy", to: "res", label: "least privilege", color: "green", note: "<b>Step 4, access.</b> Least privilege: just-in-time and just-enough access (JIT/JEA)." },
      { from: "res", to: "mon", label: "activity", color: "purple", note: "<b>Step 5, visibility and analytics.</b> Behavior is monitored continuously, and policy adapts.", set: { mon: "assume breach" } }
    ]
  };

  /* ------------------------------------------------------------ GLOSSARY */
  G.push(
    { t: "InfoSec", d: "Keeping information, and the systems that hold it, safe from people who should not read, change, block or destroy it.", g: "M01" },
    { t: "CIA triad", d: "Confidentiality, Integrity and Availability: the three core goals of security.", g: "M01" },
    { t: "Authenticity", d: "Assurance that data or a party is genuine. Supported by digital certificates and cryptography.", g: "M01" },
    { t: "Non-repudiation", d: "You cannot credibly deny an action you did. Digital signatures and detailed logs support it.", g: "M01" },
    { t: "AAA", d: "Authentication, Authorization, Accounting, in that order. Protocols: RADIUS, TACACS+, Diameter.", g: "M01" },
    { t: "Security-Functionality-Usability triangle", d: "More of one corner usually costs the others; a centered ball means balance.", g: "M01" },
    { t: "WAF", d: "Web Application Firewall: works at Layer 7 and blocks malicious HTTP/HTTPS such as SQLi and XSS.", g: "M01" },
    { t: "IDPS (HIDPS / NIDPS)", d: "Intrusion detection and prevention. Host-based watches one host; network-based sits at a network point.", g: "M01" },
    { t: "Honeypot", d: "A decoy system that lures attackers so defenders can study them and get early warning.", g: "M01" },
    { t: "NAC", d: "Network Access Control: only authorized, healthy, compliant devices may connect.", g: "M01" },
    { t: "Defense in Depth", d: "Seven layers: policies and awareness, physical, perimeter, internal network, host, application, data.", g: "M01" },
    { t: "Zero Trust", d: "Never trust, always verify. Continuous verification, least privilege and assumed breach.", g: "M01" },
    { t: "Pod slurping", d: "Copying company data to a USB stick or music player from the inside.", g: "M01" },
    { t: "IATF attack classes", d: "Passive, active, close-in, insider and distribution attacks.", g: "M01" },
    { t: "Zero-day", d: "A vulnerability unknown to the vendor and exploited before a patch exists.", g: "M01" },
    { t: "Symmetric encryption", d: "One shared key to encrypt and decrypt. Fast. Examples: AES, DES, 3DES, Blowfish, RC4, ChaCha20.", g: "M01" },
    { t: "Asymmetric encryption", d: "A public key encrypts, the matching private key decrypts. Examples: RSA, ECC, DSA, Diffie-Hellman.", g: "M01" },
    { t: "Hash function", d: "Turns any input into a fixed-length digest; one-way, collision resistant and puzzle-friendly.", g: "M01" },
    { t: "Digital signature", d: "A hash encrypted with the signer's private key; verified with the public key.", g: "M01" },
    { t: "PCI DSS", d: "Security standard for cardholder data with 12 requirements in 6 goals.", g: "M01" },
    { t: "HIPAA", d: "1996 US law for health information, with Privacy, Security and Enforcement rules.", g: "M01" },
    { t: "GDPR", d: "EU data-protection regulation from 25 May 2018; up to 20 million euros or 4% of global turnover in fines.", g: "M01" },
    { t: "ISMS", d: "Information Security Management System, the thing ISO/IEC 27001:2022 describes how to run.", g: "M01" }
  );

  F.push({ code: "EHE{triad_tamed_and_seven_layers_deep}", m: "m01", title: "Dr. Downtime's loot", hint: "Beat the Module 01 boss" });
  F.push({ code: "EHE{launch_week_survived_with_least_privilege}", m: "m01", title: "Launch week survivor", hint: "Win the PT Nusantara Retail mission in Module 01" });
})();
