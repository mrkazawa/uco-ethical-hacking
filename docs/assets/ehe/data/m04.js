/* Module 04 — Ethical Hacking Phases : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------- BOSS QUIZ ---------------- */
  D["m04-quiz"] = {
    title: "Boss fight: The Five-Phase Phantom",
    boss: "The Five-Phase Phantom 👻",
    bossIcon: "👻",
    xp: 120, pick: 10, hearts: 4,
    flag: "EHE{five_phases_zero_footprints}",
    questions: [
      { q: "Which five phases does this module walk through, in order?", a: ["Reconnaissance, vulnerability scanning, gaining access, maintaining access, covering tracks", "Scanning, enumeration, exploitation, persistence, reporting", "Footprinting, gaining access, escalation, exfiltration, cleanup", "Planning, attack, post-attack, reporting, retest"], why: "The module's order is reconnaissance, vulnerability scanning, gaining access, maintaining access and covering tracks." },
      { q: "Which phase comes right after reconnaissance?", a: ["Vulnerability scanning", "Gaining access", "Maintaining access", "Covering tracks"], why: "Once the attacker has a picture of the target, vulnerability scanning checks what is actually exploitable." },
      { q: "In the running story, which open port does the attacker find with Nmap?", a: ["RDP on port 3389", "SSH on port 22", "HTTP on port 80", "SMB on port 445"], why: "The module's example finds the Remote Desktop service on port 3389 during reconnaissance." },
      { q: "In the example, which tool scans the RDP service for weaknesses?", a: ["OpenVAS", "Snow", "AuditPol", "REFOG"], why: "OpenVAS reports that the RDP service is potentially insecure." },
      { q: "Which tool does the example attacker use to brute-force RDP with leaked credentials?", a: ["Metasploit", "Snow", "OpenStego", "Netcraft"], why: "Gaining access in the story uses Metasploit plus leaked credentials." },
      { q: "What is <b>passive</b> reconnaissance?", a: ["Gathering information without directly interacting with the target", "Sending crafted packets at the target's open ports", "Brute-forcing the target's logins", "Planting a backdoor on a target host"], why: "Passive recon uses archived or stored information and never touches the target directly, so it is hard to detect." },
      { q: "Which of these are <b>active</b> reconnaissance activities?", a: ["DNS interrogation, social engineering, port scanning, user service enumeration", "OSINT gathering, paid databases, partner intelligence sharing", "Reading archived web pages and social media only", "Searching public Google results only"], why: "Active recon interacts directly with the target, so the target may notice and traces may be left." },
      { q: "What are the three reconnaissance techniques?", a: ["Footprinting, scanning, enumeration", "Sniffing, spoofing, hijacking", "Gaining, maintaining, covering", "Passive, active, hybrid"], why: "Footprinting, scanning and enumeration are the three techniques of the reconnaissance phase." },
      { q: "How many control flags does TCP have, and how big is each?", a: ["Six flags, 1 bit each", "Eight flags, 1 byte each", "Four flags, 2 bits each", "Six flags, 1 byte each"], why: "The six TCP control flags are one bit each, six bits in total." },
      { q: "Which four flags establish, maintain and terminate connections?", a: ["SYN, ACK, FIN, RST", "SYN, PSH, URG, FIN", "ACK, PSH, URG, RST", "SYN, ACK, PSH, FIN"], why: "PSH and URG are the other two; they carry additional instructions." },
      { q: "Which flag tells the receiver to hand data to the application without waiting for the buffer to fill?", a: ["PSH", "URG", "ACK", "SYN"], why: "PSH (Push) is used for real-time communication." },
      { q: "A SYN scan gets a SYN-ACK back from a port. What does that mean?", a: ["The port is open", "The port is closed", "The port is filtered by a firewall", "The host is offline"], why: "Per the book: SYN-ACK means open, RST means closed." },
      { q: "A SYN scan gets an RST back from a port. What does that mean?", a: ["The port is closed", "The port is open", "The service is a web server", "The scan was encrypted"], why: "A reset in reply to the SYN means closed." },
      { q: "Why does the SYN scan (<code>nmap -sS</code>) lower the risk of detection?", a: ["It does not fully establish a connection", "It encrypts the packets", "It uses UDP instead of TCP", "It spoofs the MAC address"], why: "The book calls it the half-open scan: no complete connection is built." },
      { q: "Which Nmap option runs service version discovery?", a: ["-sV", "-O", "-sn", "-sS"], why: "-sV detects service versions. (One sentence in the book mixes this up with -O.)" },
      { q: "Which Nmap option performs OS discovery (OS fingerprinting)?", a: ["-O", "-sV", "-sT", "-v"], why: "-O is for OS detection, even though one sentence in the book mixes it up with service versions." },
      { q: "Which Nmap flag is the TCP connect (full open) scan?", a: ["-sT", "-sS", "-sX", "-sN"], why: "-sT completes the full connection; -sS is the half-open scan." },
      { q: "Which option pair performs an ARP ping scan for host discovery?", a: ["-sn -PR", "-sn -PE", "-sn -PU", "-sn -PO"], why: "-PE is ICMP, -PR is ARP, -PU is UDP, -PS is TCP and -PO is IP protocol." },
      { q: "Which Google operator limits results to one domain?", a: ["site:", "inurl:", "link:", "related:"], why: "site: restricts results to the given site." },
      { q: "Which Google operator shows the cached copy of a page?", a: ["cache:", "info:", "link:", "source:"], why: "cache: returns Google's stored copy of the page." },
      { q: "What is the GHDB?", a: ["The Google Hacking Database, a collection of queries that find sensitive information", "A host directory for DNS servers", "A hash database for cracking", "A backup database from Google"], why: "GHDB gathers dork queries that uncover exposed files, logins and other sensitive data." },
      { q: "Which port does the Whois protocol use?", a: ["TCP 43", "UDP 53", "TCP 80", "TCP 23"], why: "Whois runs on TCP port 43, with data kept by the Regional Internet Registries." },
      { q: "Which DNS record type names a domain's mail server?", a: ["MX", "NS", "SOA", "PTR"], why: "MX = mail server, NS = name server, SOA = authority for the domain." },
      { q: "Which DNS record maps an IP address back to a hostname?", a: ["PTR", "HINFO", "RP", "TXT"], why: "PTR is the pointer (reverse) record." },
      { q: "Which DNS record can reveal a host's CPU type and OS?", a: ["HINFO", "TXT", "RP", "SOA"], why: "HINFO holds host information such as CPU type and operating system." },
      { q: "NetBIOS uses which ports?", a: ["UDP 137, UDP 138, TCP 139", "TCP 135, 445, 3389", "UDP 161, 162, 53", "TCP 20, 21, 22"], why: "137 = name service, 138 = datagram, 139 = session." },
      { q: "Which transport protocol does SNMP run on, and what are traps?", a: ["UDP; traps tell the management station about abnormal events", "TCP; traps encrypt community strings", "ICMP; traps set values on agents", "UDP; traps are MIB entries"], why: "SNMP runs on UDP; traps notify the management station about events such as a reboot or interface failure." },
      { q: "CVSS is managed by which organization?", a: ["FIRST.Org, Inc.", "MITRE", "NIST", "ISO"], why: "CVSS is an open framework maintained by FIRST.Org." },
      { q: "What are the four CVSS metric groups?", a: ["Base, Threat, Environmental, Supplemental", "Base, Temporal, Environmental, Impact", "Exploit, Impact, Risk, Patch", "Base, Vector, Scope, Threat"], why: "The module uses the four groups Base, Threat, Environmental and Supplemental." },
      { q: "A vulnerability scores 9.4 in CVSS. What is its severity?", a: ["Critical", "High", "Medium", "Low"], why: "9.0 to 10.0 is Critical; 7.0-8.9 High; 4.0-6.9 Medium; 0.1-3.9 Low; 0.0 None." },
      { q: "CVE is best described as...", a: ["A dictionary of standardized vulnerability identifiers", "A formula that scores severity", "A catalog of weakness types", "A vulnerability scanner"], why: "CVE IDs are handed out by CVE Numbering Authorities (CNAs); CWE is the weakness catalog and CVSS the score." },
      { q: "Which scan uses valid login credentials for a deeper look at the OS and applications?", a: ["Credentialed scanning", "External scanning", "Non-credentialed scanning", "Cloud-based scanning"], why: "Credentialed scans authenticate; non-credentialed scans only see the high-level outside view." },
      { q: "Which privilege escalation type is 'user A of an online bank reads user B's account'?", a: ["Horizontal", "Vertical", "Diagonal", "Remote"], why: "Horizontal escalation reaches another user with similar permissions; vertical reaches higher-privileged functions." },
      { q: "What is the goal of a DoS attack according to the book?", a: ["Keep legitimate users from using the system", "Gain unauthorized access", "Steal credentials", "Corrupt data silently"], why: "DoS is about denial, not about getting in." },
      { q: "Which tool is the book's keylogger example?", a: ["REFOG Personal Monitor", "Spyrix Personal Monitor", "Snow", "FudModule"], why: "REFOG = keylogger, Spyrix = spyware, FudModule = rootkit." },
      { q: "What does steganography hide?", a: ["The very existence of a message", "Only the content of a message (like encryption)", "The sender's IP address", "The file extension"], why: "Unlike encryption, steganography conceals that a message exists at all; images are the most popular cover." },
      { q: "Which tool hides data in spaces and tabs at the end of text lines?", a: ["Snow", "OpenStego", "Coagula", "Spam Mimic"], why: "Snow is whitespace steganography; OpenStego works on images and also does watermarking." },
      { q: "What is Snow's default line length (the -l option)?", a: ["80", "72", "64", "120"], why: "The default line length is 80." },
      { q: "Which command reveals hidden files on Windows, and which on Linux/macOS?", a: ["dir /a and ls -a", "ls -a and dir /a", "attrib and ls -l", "dir /h and ls -h"], why: "Hiding files is a covering-tracks trick; these commands reveal them." },
      { q: "What does the Windows tool AuditPol do?", a: ["Changes security auditing settings (can enable or disable auditing)", "Scans ports", "Wipes disks", "Clears browser cache"], why: "An attacker with admin rights can switch auditing off with it, and re-enable it later." },
      { q: "What is 'log masking'?", a: ["Filling logs with fake entries so they look normal", "Encrypting the log file", "Deleting the whole log", "Sending logs to a remote server"], why: "Log masking is a log-manipulation technique from the covering-tracks phase." },
      { q: "Which countermeasures help stop logs being rewritten after the fact?", a: ["Append-only mode and a separate log server in the DMZ", "Letting new events overwrite old ones", "Giving every user write access to logs", "Storing logs on the same host only"], why: "Append-only logs, immutable logging, centralized management, FIM, SIEM and UEBA all defend this phase." },
      { q: "Which two protections does the book list among the countermeasures for maintaining access?", a: ["DEP and ASLR", "WAF and DAST", "SIEM and FIM", "NAT and VLAN"], why: "DEP and ASLR appear among the countermeasures for maintaining access." }
    ]
  };

  /* ---------------- CLASSIFY ---------------- */
  D["m04-nmap-class"] = {
    title: "Mission: Nmap Option Sorter", icon: "🗺️",
    prompt: "Which job does each Nmap option do? Click a card, then click the box (or drag it).",
    cols: 3, xp: 60, pass: 0.8,
    buckets: [
      { id: "host", label: "Host discovery", icon: "📡", desc: "Who is alive?" },
      { id: "port", label: "Port scanning", icon: "🚪", desc: "Which doors are open?" },
      { id: "svc", label: "Service / OS discovery", icon: "🔎", desc: "What is behind the door?" }
    ],
    items: [
      { t: "<code>-sn -PE</code> (ICMP ping)", b: "host", why: "-sn with -PE is the ICMP ping scan." },
      { t: "<code>-sn -PR</code> (ARP ping)", b: "host", why: "-PR = ARP ping." },
      { t: "<code>-sn -PU</code> (UDP ping)", b: "host", why: "-PU = UDP ping." },
      { t: "<code>-sn -PS</code> (TCP ping)", b: "host", why: "-PS = TCP ping." },
      { t: "<code>-sn -PO</code> (IP protocol ping)", b: "host", why: "-PO = IP protocol ping." },
      { t: "<code>-sS</code> (half-open)", b: "port", why: "The SYN scan is the half-open scan." },
      { t: "<code>-sT</code> (TCP connect)", b: "port", why: "Full open scan." },
      { t: "<code>-sX</code> (Xmas)", b: "port", why: "Xmas scan is a port-scan technique." },
      { t: "<code>-sF</code> (FIN)", b: "port", why: "FIN scan is a port-scan technique." },
      { t: "<code>-sN</code> (NULL)", b: "port", why: "NULL scan is a port-scan technique." },
      { t: "<code>-sV</code>", b: "svc", why: "-sV discovers service versions." },
      { t: "<code>-O</code>", b: "svc", why: "-O fingerprints the operating system." }
    ]
  };

  D["m04-recon-class"] = {
    title: "Mission: Quiet or Loud?", icon: "🔇",
    prompt: "Sort these recon activities: does the target never notice (passive) or maybe notice (active)?",
    cols: 2, xp: 60, pass: 0.8,
    buckets: [
      { id: "passive", label: "Passive recon", icon: "🥷", desc: "No direct interaction" },
      { id: "active", label: "Active recon", icon: "📣", desc: "Direct interaction, may leave traces" }
    ],
    items: [
      { t: "Open-source intelligence (OSINT) gathering", b: "passive", why: "OSINT only uses public, stored information." },
      { t: "Buying data from proprietary databases and paid services", b: "passive", why: "No contact with the target." },
      { t: "Sharing intelligence with partner organizations", b: "passive", why: "No contact with the target." },
      { t: "Reading archived pages and social media via search engines", b: "passive", why: "Stored info only." },
      { t: "DNS interrogation", b: "active", why: "You query the target's DNS directly." },
      { t: "Social engineering a receptionist", b: "active", why: "You talk to the target." },
      { t: "Network or port scanning", b: "active", why: "You send packets at the target." },
      { t: "User service enumeration", b: "active", why: "Enumeration is an active connection with direct queries." }
    ]
  };

  D["m04-phase-class"] = {
    title: "Mission: Which Phase Is This?", icon: "🧩",
    prompt: "Drop each action into the phase of the attack where it belongs.",
    cols: 3, xp: 70, pass: 0.8,
    buckets: [
      { id: "recon", label: "1 Reconnaissance", icon: "🕵️" },
      { id: "vuln", label: "2 Vulnerability scanning", icon: "🔬" },
      { id: "gain", label: "3 Gaining access", icon: "🔓" },
      { id: "maintain", label: "4 Maintaining access", icon: "🏠" },
      { id: "cover", label: "5 Covering tracks", icon: "🧹" }
    ],
    items: [
      { t: "Nmap finds RDP open on port 3389", b: "recon", why: "Port discovery is part of reconnaissance (scanning technique)." },
      { t: "A Google dork for <code>intitle:intranet</code>", b: "recon", why: "Google hacking is a footprinting technique." },
      { t: "<code>nbtstat -a</code> against a Windows host", b: "recon", why: "NetBIOS enumeration is a reconnaissance technique." },
      { t: "OpenVAS says the RDP service is potentially insecure", b: "vuln", why: "That is the vulnerability-scanning phase." },
      { t: "Rating findings with CVSS severity scores", b: "vuln", why: "Scoring and prioritizing is vulnerability scanning." },
      { t: "Running a Nessus configuration and compliance scan", b: "vuln", why: "Nessus is a vulnerability scanner." },
      { t: "Brute-forcing RDP with Metasploit and leaked credentials", b: "gain", why: "Getting in is gaining access." },
      { t: "Moving from a normal account to admin (vertical escalation)", b: "gain", why: "Privilege escalation belongs to gaining access." },
      { t: "Looking up an exploit on Exploit Database", b: "gain", why: "Exploit Database and Metasploit are gaining-access tools." },
      { t: "Installing a remote access trojan (RAT)", b: "maintain", why: "A backdoor keeps the foothold." },
      { t: "Creating a persistent admin account", b: "maintain", why: "It survives reboot and logout." },
      { t: "Installing a rootkit such as FudModule", b: "maintain", why: "Rootkits are a maintaining-access technique." },
      { t: "Disabling auditing with <code>auditpol</code>", b: "cover", why: "Turning off auditing hides evidence." },
      { t: "Clearing command history and modifying timestamps", b: "cover", why: "Evidence removal = covering tracks." }
    ]
  };

  D["m04-cvss-class"] = {
    title: "Mission: CVSS Triage Desk", icon: "🚑",
    prompt: "Sort the scores into the right severity bin (None 0.0, Low 0.1-3.9, Medium 4.0-6.9, High 7.0-8.9, Critical 9.0-10.0).",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "none", label: "None", icon: "⚪", desc: "0.0" },
      { id: "low", label: "Low", icon: "🟢", desc: "0.1-3.9" },
      { id: "med", label: "Medium", icon: "🟡", desc: "4.0-6.9" },
      { id: "high", label: "High", icon: "🟠", desc: "7.0-8.9" },
      { id: "crit", label: "Critical", icon: "🔴", desc: "9.0-10.0" }
    ],
    items: [
      { t: "0.0", b: "none", why: "Exactly 0.0 is None." },
      { t: "2.1", b: "low", why: "0.1 to 3.9 is Low." },
      { t: "3.9", b: "low", why: "Top of the Low range." },
      { t: "4.0", b: "med", why: "Bottom of Medium." },
      { t: "5.5", b: "med", why: "4.0 to 6.9 is Medium." },
      { t: "6.9", b: "med", why: "Top of Medium." },
      { t: "7.0", b: "high", why: "Bottom of High." },
      { t: "8.2", b: "high", why: "7.0 to 8.9 is High." },
      { t: "8.9", b: "high", why: "Top of High." },
      { t: "9.0", b: "crit", why: "Bottom of Critical." },
      { t: "9.8", b: "crit", why: "9.0 to 10.0 is Critical." },
      { t: "10.0", b: "crit", why: "Maximum score." }
    ]
  };

  D["m04-scantype-class"] = {
    title: "Mission: Which Vulnerability Scan?", icon: "🔭",
    prompt: "Match each situation to the kind of vulnerability scan that fits best.",
    cols: 4, xp: 60, pass: 0.75,
    buckets: [
      { id: "ext", label: "External", icon: "🌍", desc: "Attacker's view from outside" },
      { id: "cred", label: "Credentialed", icon: "🗝️", desc: "Logs in for a deeper look" },
      { id: "db", label: "Database", icon: "🗄️", desc: "MySQL, MSSQL, Oracle..." },
      { id: "cloud", label: "Cloud-based", icon: "☁️", desc: "AWS, Azure, Google Cloud" }
    ],
    items: [
      { t: "Check the firewall, public servers and open ports as an attacker would see them", b: "ext", why: "External scans take the attacker's perspective." },
      { t: "Review the e-commerce shopping cart from outside", b: "ext", why: "Web apps exposed to the internet are covered in external scans." },
      { t: "Use a valid login to inspect OS and application settings in depth", b: "cred", why: "That is the definition of credentialed scanning." },
      { t: "Authenticated scan to see missing patches deep in the OS", b: "cred", why: "Credentials allow a deeper view." },
      { t: "Hunt for default DB credentials and SQL injection points", b: "db", why: "Database scans check default credentials, SQLi points and encryption." },
      { t: "Check encryption at rest and in transit and over-privileged DB users", b: "db", why: "These are database scan checks." },
      { t: "Audit storage and VM configuration, permissions and exposed APIs in AWS", b: "cloud", why: "Cloud-based scans cover storage, VM config, permissions and APIs." },
      { t: "Check Azure resources for compliance gaps", b: "cloud", why: "Cloud scanning includes compliance." }
    ]
  };

  /* ---------------- ORDER ---------------- */
  D["m04-phases-order"] = {
    title: "Mission: Rebuild the Attack Timeline", icon: "⏱️",
    prompt: "Put the five phases of the ethical hacking cycle in order.",
    xp: 50,
    items: [
      "Reconnaissance",
      "Vulnerability scanning",
      "Gaining access",
      "Maintaining access",
      "Covering tracks"
    ],
    notes: [
      "Collect as much information as possible: footprinting, scanning, enumeration.",
      "Identify which weaknesses are actually exploitable and how severe they are.",
      "Intrude: exploit, crack passwords, escalate privileges.",
      "Keep the foothold with backdoors, keyloggers, spyware, rootkits.",
      "Remove or hide evidence; for a pen tester also document findings and restore the system."
    ]
  };

  D["m04-exploit-order"] = {
    title: "Mission: The 7 Steps of Exploitation", icon: "🪜",
    prompt: "Order the steps of vulnerability exploitation, from first to last.",
    xp: 60,
    items: [
      "Identify the vulnerability",
      "Determine the risk associated with it",
      "Determine the capability of the vulnerability",
      "Develop the exploit",
      "Select the delivery method (local or remote)",
      "Generate and deliver the payload",
      "Gain remote access"
    ],
    notes: [
      "Use footprinting, scanning, enumeration, vulnerability analysis; sources like Exploit Database.",
      "How much damage could it do?",
      "What does it allow the attacker to do?",
      "Exploit Database or Metasploit can help.",
      "Remote = over the network for shell access; local = prior access, used to escalate privileges.",
      "Shellcode establishes the remote shell; delivery via social engineering or network.",
      "The remote shell is the goal of this phase."
    ]
  };

  /* ---------------- SCENARIO ---------------- */
  D["m04-scenario"] = {
    title: "Mission: Operation Warung Digital", icon: "🏪",
    intro: "You are a licensed pen tester hired by PT Warung Nusantara. Their CTO, Pak Hendra, wants to know how an attacker would get in.",
    meter: "Engagement quality", xp: 90, start: "s1",
    nodes: {
      s1: {
        who: "Pak Hendra (CTO)",
        text: "\"Welcome! We run a web shop, email, cloud storage and a remote-access service for staff. How do you begin?\"",
        choices: [
          { t: "Sign the authorization and scope first, then start with <b>passive</b> recon (OSINT, Whois, archive.org)", next: "s2", score: 20, fb: "Passive recon collects info without touching the target, so nobody is alerted." },
          { t: "Skip the scope talk and fire off scans at the full network right away", next: "s2", score: -15, fb: "Active recon can be noticed and leave traces. Without a clear scope, you can also cause trouble." },
          { t: "\"No paperwork needed, I will just start poking at things.\"", next: "endLose", score: -30, fb: "Probing without permission can be illegal." }
        ]
      },
      s2: {
        who: "Narrator",
        text: "Recon is done: IP ranges, domain names, employee names. An Nmap scan reveals <b>port 3389 (RDP)</b> open on a server, alongside other ports. What now?",
        choices: [
          { t: "Run a vulnerability scan on the service with OpenVAS", next: "s3", score: 20, fb: "Phase 2: check whether the exposed service is actually exploitable." },
          { t: "Skip scanning and fire random exploits at it", next: "s3", score: -15, fb: "Without scanning you do not know which weaknesses exist or how severe they are." }
        ]
      },
      s3: {
        who: "OpenVAS report",
        text: "The report says the RDP service is <b>potentially insecure</b> (weak security configuration). Recon also found leaked credentials. Sari (the sysadmin) is nervous.",
        choices: [
          { t: "Use Metasploit to try the leaked credentials against RDP, inside the agreed scope", next: "s4", score: 15, fb: "Gaining access: a brute force with leaked credentials. The fix: restrict access, strong passwords, two-factor authentication." },
          { t: "Flood the server so it goes offline and call that a finding", next: "s4", score: -25, fb: "DoS only keeps legitimate users out. It does not demonstrate gaining access, and it hurts the business." }
        ]
      },
      s4: {
        who: "Narrator",
        text: "You are in. Pak Hendra asks whether an attacker could stay in. You can demonstrate persistence, such as a remote access trojan or a persistent admin account.",
        choices: [
          { t: "Demonstrate it only as agreed, record every change and plan its removal", next: "s5", score: 15, fb: "Pen testers document findings and must restore the system to its pre-test state." },
          { t: "Leave a hidden backdoor 'just in case', unrecorded", next: "s5", score: -25, fb: "An unrecorded backdoor is a real risk for the client." }
        ]
      },
      s5: {
        who: "Sari (sysadmin)",
        text: "\"Test over. What happens with the logs and your changes?\"",
        choices: [
          { t: "Remove my test artifacts, restore the original state and deliver a report with countermeasures (MFA, strong passwords, restrict RDP, append-only logs, SIEM)", next: "endWin", score: 20, fb: "Documenting findings and returning the system to its pre-compromised state are covering-tracks objectives for a pen tester." },
          { t: "Restore everything but skip the report", next: "endMeh", score: 0, fb: "The client needs the findings to fix the problems." },
          { t: "Wipe the logs so nobody sees what I did", next: "endLose", score: -30, fb: "Log tampering destroys the client's evidence trail; defenders want append-only logs and SIEM for exactly this." }
        ]
      },
      endWin: { who: "Pak Hendra", text: "\"A clean engagement, a clear report, and now we know to lock down RDP. Terima kasih!\"", end: "win" },
      endMeh: { who: "Pak Hendra", text: "\"Things look tidy, but I do not know what you found...\"", end: "meh" },
      endLose: { who: "Pak Hendra", text: "\"This is not how a professional works. The contract is cancelled.\"", end: "lose" }
    }
  };

  /* ---------------- FLOWS ---------------- */
  D["m04-handshake"] = {
    title: "Flow: The TCP Three-Way Handshake", icon: "🤝",
    intro: "Warm-up before scanning: how two hosts open (and close) a TCP connection using the flags.",
    w: 760, h: 260, xp: 20,
    nodes: [
      { id: "c", label: "Client", icon: "💻", x: 130, y: 120, sub: "closed" },
      { id: "s", label: "Server", icon: "🖥️", x: 630, y: 120, sub: "listening" }
    ],
    links: [["c", "s"]],
    start: "Two hosts, one connection to build. Flags are single bits.",
    steps: [
      { from: "c", to: "s", label: "SYN", color: "blue", note: "<b>SYN</b> (Synchronize) is set to 1 when a host wants to establish a connection.", set: { c: "SYN sent" } },
      { from: "s", to: "c", label: "SYN-ACK", color: "green", note: "The server acknowledges the SYN with <b>ACK</b> and sends its own SYN.", set: { s: "SYN received" } },
      { from: "c", to: "s", label: "ACK", color: "blue", note: "The client acknowledges. The connection is established.", set: { c: "connected", s: "connected" }, mark: { c: "good", s: "good" } },
      { from: "c", to: "s", label: "PSH data", color: "purple", note: "<b>PSH</b> tells the receiver to push data to the application without waiting for the buffer to fill. <b>URG</b> marks data to process immediately." },
      { from: "c", to: "s", label: "FIN", color: "amber", note: "To close politely, one side sends <b>FIN</b>; both sides exchange FIN." },
      { from: "s", to: "c", label: "FIN", color: "amber", note: "<b>RST</b> would reset the connection instantly (port closed or communication not allowed).", set: { c: "closed", s: "closed" }, mark: { c: "", s: "" } }
    ]
  };

  D["m04-synscan"] = {
    title: "Flow: SYN Scan, Open vs Closed Port", icon: "📡",
    intro: "Watch <code>nmap -sS</code> knock on two doors. Pick a tab to compare the replies.",
    w: 760, h: 280, xp: 25,
    nodes: [
      { id: "a", label: "Attacker", icon: "🕵️", x: 130, y: 130, sub: "nmap -sS" },
      { id: "t", label: "Target", icon: "🖥️", x: 630, y: 130, sub: "?" }
    ],
    links: [["a", "t"]],
    variants: [
      {
        name: "Open port (3389)",
        start: "The attacker sends SYN packets to many ports. First: 3389.",
        steps: [
          { from: "a", to: "t", label: "SYN :3389", color: "blue", note: "The scanner sends a <b>SYN</b> to port 3389." },
          { from: "t", to: "a", label: "SYN-ACK", color: "green", note: "A <b>SYN-ACK</b> comes back: the port is <b>open</b>.", set: { t: "3389 open" }, mark: { t: "warn" } },
          { note: "The scan does not fully establish a connection (that is why it is called half-open), which keeps detection risk low. Next step: vulnerability scanning with OpenVAS.", set: { a: "RDP found" } }
        ]
      },
      {
        name: "Closed port (81)",
        start: "Same scan, a different door.",
        steps: [
          { from: "a", to: "t", label: "SYN :81", color: "blue", note: "The scanner sends a <b>SYN</b> to a port with nothing listening." },
          { from: "t", to: "a", label: "RST", color: "red", note: "An <b>RST</b> (reset) comes back: the port is <b>closed</b>.", set: { t: "81 closed" }, mark: { t: "good" } },
          { note: "Open means SYN-ACK; closed means RST. That is the rule for this scan.", set: { a: "port closed" } }
        ]
      }
    ]
  };

  D["m04-footprint"] = {
    title: "Flow: Footprinting a Domain", icon: "👣",
    intro: "A passive-recon walk: Whois, DNS and the Wayback Machine, without ever scanning the target.",
    w: 760, h: 320, xp: 25,
    nodes: [
      { id: "you", label: "Analyst", icon: "🧑‍💻", x: 110, y: 160, sub: "target domain" },
      { id: "whois", label: "Whois (TCP 43)", icon: "📇", x: 380, y: 60, sub: "" },
      { id: "dns", label: "DNS lookup", icon: "📖", x: 380, y: 160, sub: "" },
      { id: "wb", label: "archive.org", icon: "🕰️", x: 380, y: 260, sub: "" },
      { id: "intel", label: "Intel notebook", icon: "📓", x: 650, y: 160, sub: "empty" }
    ],
    links: [["you", "whois"], ["you", "dns"], ["you", "wb"], ["whois", "intel"], ["dns", "intel"], ["wb", "intel"]],
    start: "Passive recon: gather info without direct interaction with the target.",
    steps: [
      { from: "you", to: "whois", label: "whois", color: "blue", note: "Whois (TCP port 43, data from the Regional Internet Registries) returns registrar, owner contact, name servers, NetRange and dates." },
      { from: "whois", to: "intel", label: "registrar+NS", color: "green", note: "Organization and network details go into the notebook.", set: { intel: "owner, NS, NetRange" } },
      { from: "you", to: "dns", label: "nslookup A", color: "blue", note: "An <b>A</b> record gives the host's IPv4 address." },
      { from: "dns", to: "intel", label: "IP address", color: "green", note: "Now we know an address to map.", set: { intel: "+ IPs" } },
      { from: "you", to: "dns", label: "MX / NS", color: "purple", note: "<b>MX</b> reveals the mail server, <b>NS</b> the name servers." },
      { from: "dns", to: "intel", label: "mail server", color: "green", note: "Mail servers are noted for later phases.", set: { intel: "+ mail server" } },
      { from: "you", to: "wb", label: "old pages", color: "amber", note: "The Wayback Machine can retrieve pages and files the company has since removed." },
      { from: "wb", to: "intel", label: "removed docs", color: "green", note: "An old page leaks a staff list, and the target never saw a packet from us.", set: { intel: "+ old staff list" }, mark: { intel: "good" } }
    ]
  };

  D["m04-rdp-story"] = {
    title: "Flow: One Story, Five Phases", icon: "🎭",
    intro: "The module's running example, end to end: an attacker versus a company's remote desktop service.",
    w: 760, h: 320, xp: 30,
    nodes: [
      { id: "atk", label: "Attacker", icon: "🥷", x: 100, y: 160, sub: "plans" },
      { id: "rdp", label: "RDP server", icon: "🖥️", x: 380, y: 160, sub: "port 3389" },
      { id: "net", label: "Internal network", icon: "🏢", x: 660, y: 80, sub: "" },
      { id: "log", label: "Event logs", icon: "📜", x: 660, y: 250, sub: "auditing on" }
    ],
    links: [["atk", "rdp"], ["rdp", "net"], ["rdp", "log"]],
    start: "A company exposes web, email, cloud and remote-access services. Watch the five phases.",
    steps: [
      { from: "atk", to: "rdp", label: "Nmap", color: "blue", note: "<b>1 Reconnaissance.</b> Nmap finds RDP open on port 3389.", set: { rdp: "3389 open" }, mark: { rdp: "warn" } },
      { from: "atk", to: "rdp", label: "OpenVAS", color: "cyan", note: "<b>2 Vulnerability scanning.</b> OpenVAS flags the RDP service as potentially insecure.", set: { rdp: "weak config" } },
      { from: "atk", to: "rdp", label: "Metasploit", color: "red", note: "<b>3 Gaining access.</b> Brute force with leaked credentials.", set: { rdp: "logged in" }, mark: { rdp: "bad" } },
      { from: "rdp", to: "net", label: "explore", color: "red", note: "With a foothold, the attacker explores the internal system.", set: { net: "exposed" }, mark: { net: "bad" } },
      { from: "atk", to: "rdp", label: "RAT + admin", color: "purple", note: "<b>4 Maintaining access.</b> A remote access trojan or a persistent admin account survives reboot and logout.", set: { atk: "foothold kept" } },
      { from: "atk", to: "log", label: "auditpol", color: "amber", note: "<b>5 Covering tracks.</b> Tamper with logs and turn off auditing.", set: { log: "auditing off" }, mark: { log: "warn" } },
      { note: "Defense lesson: restrict access, strong passwords, two-factor authentication, and logs that cannot be quietly rewritten.", mark: { log: "good" } }
    ]
  };

  /* ---------------- GLOSSARY ---------------- */
  G.push(
    { t: "Passive reconnaissance", d: "Gathering information about a target without directly interacting with it, so the target cannot easily notice.", g: "M04" },
    { t: "Active reconnaissance", d: "Gathering information by interacting directly with the target, such as port scanning or DNS interrogation; it may leave traces.", g: "M04" },
    { t: "Footprinting", d: "Collecting information about an organization, its network and its systems, mostly without direct probing.", g: "M04" },
    { t: "Enumeration", d: "Actively retrieving usernames, machine names, shares, services and other resources from a target.", g: "M04" },
    { t: "TCP flags", d: "Six one-bit control flags. SYN, ACK, FIN and RST manage connections; PSH and URG carry extra instructions.", g: "M04" },
    { t: "SYN scan (half-open)", d: "<code>nmap -sS</code>: SYN-ACK back means open, RST means closed, and no full connection is built.", g: "M04" },
    { t: "GHDB", d: "Google Hacking Database: a collection of search queries that reveal sensitive information.", g: "M04" },
    { t: "Whois", d: "A protocol on TCP port 43 that returns registration details of domains and IP blocks.", g: "M04" },
    { t: "DNS record types", d: "A = IPv4, AAAA = IPv6, MX = mail server, NS = name server, CNAME = alias, SOA = authority, PTR = IP to host, HINFO = CPU and OS, TXT = free text.", g: "M04" },
    { t: "OSINT Framework", d: "A tree of free tools organised by category for open-source intelligence work.", g: "M04" },
    { t: "NetBIOS", d: "A Windows naming service (16-character names; UDP 137/138, TCP 139) used in enumeration.", g: "M04" },
    { t: "SNMP", d: "A UDP protocol for managing network devices; agents, a management station and traps for abnormal events.", g: "M04" },
    { t: "Vulnerability scanning", d: "Checking whether a system is exploitable by identifying and classifying its weaknesses.", g: "M04" },
    { t: "CVSS", d: "An open scoring framework managed by FIRST.Org with Base, Threat, Environmental and Supplemental metric groups; None 0.0, Low 0.1-3.9, Medium 4.0-6.9, High 7.0-8.9, Critical 9.0-10.0.", g: "M04" },
    { t: "CVE", d: "A dictionary of standardized vulnerability identifiers assigned by CVE Numbering Authorities.", g: "M04" },
    { t: "NVD", d: "The U.S. government vulnerability repository built on SCAP; it adds CVSS, CWE and CPE data to CVEs.", g: "M04" },
    { t: "CWE", d: "A MITRE catalog of software weakness types.", g: "M04" },
    { t: "Credentialed scan", d: "A vulnerability scan that logs in with valid credentials for a deeper look inside the system.", g: "M04" },
    { t: "Privilege escalation", d: "Gaining more privileges than first acquired: horizontal (same level, another user) or vertical (higher privilege).", g: "M04" },
    { t: "Metasploit", d: "A penetration-testing framework with many exploits, used in the book to brute force RDP.", g: "M04" },
    { t: "Rootkit", d: "Malware that gains root privileges and hides evidence by changing drivers, kernel modules and system calls.", g: "M04" },
    { t: "Steganography", d: "Hiding the existence of a message inside another file such as an image; Snow hides data in whitespace.", g: "M04" },
    { t: "AuditPol", d: "A Windows tool that changes security auditing settings; attackers use it to disable auditing.", g: "M04" },
    { t: "Immutable / append-only logging", d: "Logging modes that stop old entries from being edited or deleted, defending against log tampering.", g: "M04" }
  );

  F.push({ code: "EHE{five_phases_zero_footprints}", m: "m04", title: "Phantom's last whisper", hint: "Beat the Module 04 boss" });
})();
