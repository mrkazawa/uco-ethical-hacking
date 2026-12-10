/* Module 10 — Mobile, IoT, and OT Attacks and Countermeasures : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------------------------------------------------------- BOSS */
  D["m10-quiz"] = {
    title: "Boss fight: Overlord Mirai",
    boss: "Overlord Mirai 🦾",
    bossIcon: "🦾",
    xp: 120,
    pick: 10,
    hearts: 4,
    flag: "EHE{default_passwords_build_botnets}",
    questions: [
      { q: "Which risk is <b>M1</b> in the OWASP Top 10 Mobile Risks (2024)?", a: ["Improper Credential Usage", "Insecure Data Storage", "Insufficient Cryptography", "Security Misconfiguration"], why: "M1 is Improper Credential Usage: hardcoded credentials, creds in unprotected places, weak auth." },
      { q: "Which OWASP Mobile 2024 risk is <b>M7</b>?", a: ["Insufficient Binary Protections", "Insecure Communication", "Inadequate Privacy Controls", "Insufficient Cryptography"], why: "M7 covers code tampering and reverse engineering, e.g. weak obfuscation and no integrity checks." },
      { q: "Outdated or flawed third-party libraries in a mobile app fall under which risk?", a: ["M2 Inadequate Supply Chain Security", "M8 Security Misconfiguration", "M4 Insufficient Input/Output Validation", "M10 Insufficient Cryptography"], why: "M2 is about weak components, libraries and app signing/distribution." },
      { q: "The 2022 Uber breach (book example for M3) relied on which technique?", a: ["MFA fatigue (spamming push notifications until someone approves)", "SQL injection", "SIM swapping", "Rolling code replay"], why: "The attacker repeated push prompts until the employee approved one." },
      { q: "In the Alissa Knight / Noname Security study, how many of the 55 mobile banking apps had hardcoded API keys?", a: ["54", "12", "31", "55"], why: "54 of 55 apps, a textbook M1 (Improper Credential Usage) case." },
      { q: "'Debugging enabled in production' is a typical example of which mobile risk?", a: ["M8 Security Misconfiguration", "M6 Inadequate Privacy Controls", "M9 Insecure Data Storage", "M5 Insecure Communication"], why: "M8 includes debugging left on, unnecessary permissions and default credentials." },
      { q: "An invisible iFrame hides a bank login under a 'Claim Your Prize' button. This is...", a: ["Framing / clickjacking", "A baseband attack", "Dynamic runtime injection", "SSLStrip"], why: "Clickjacking is also known as a user interface redress attack." },
      { q: "Malware that captures SMS one-time passwords and forwards them to the attacker is called...", a: ["Man-in-the-Mobile", "Man-in-the-Middle", "Man-in-the-Cloud", "SIM cloning"], why: "Man-in-the-Mobile intercepts OTPs on the phone itself." },
      { q: "Baseband attacks target which component?", a: ["The GSM/3GPP baseband processor", "The S@T browser on the SIM", "The NFC controller", "The Wi-Fi driver only"], why: "A rogue cell tower talking to the baseband processor is the book's example." },
      { q: "What does <b>SSLStrip</b> do?", a: ["Silently downgrades HTTPS connections to HTTP", "Replaces DNS records", "Clones QR login codes", "Overwrites device firmware"], why: "The victim thinks the session is fine while it is sent in clear text." },
      { q: "Which two entry points does the book name for attacks on the data center / cloud side of mobile apps?", a: ["A web server and a database", "A VPN gateway and a proxy", "A hypervisor and a container", "A DNS server and a router"], why: "Web-server attacks (XSS, CSRF...) and database attacks (SQLi, data dumping...)." },
      { q: "According to the book, what share of mobile threats is smishing?", a: ["39%", "12%", "55%", "70%"], why: "Smishing is 39% of mobile threats in the book's statistics." },
      { q: "Which two telecom weaknesses let attackers intercept SMS codes without touching the phone?", a: ["SIM-jacking (SIM swap) and SS7 exploits", "BlueBorne and Simjacker", "Baseband and Quishing", "ARP spoofing and DNS poisoning"], why: "The book lists SIM-jacking and SS7 exploits as telecom gaps." },
      { q: "Simjacker abuses which part of the SIM card?", a: ["The S@T browser / SIM Application Toolkit", "The IMEI register", "The baseband firmware", "The NFC controller"], why: "A crafted binary SMS exploits the S@T browser with no user interaction." },
      { q: "Which attack clones a legitimate QR <i>login</i> code so a victim unknowingly logs the attacker in?", a: ["QRLJacking", "Quishing", "Smishing", "Simjacking"], why: "Quishing is phishing via QR codes; QRLJacking hijacks QR-based login sessions." },
      { q: "How does Android rooting typically work, per the book?", a: ["Copy the su binary to a PATH directory and set execute permission with chmod", "Replace the baseband", "Flash a new SIM profile", "Disable SELinux through Wi-Fi"], why: "The su binary (e.g. /system/xbin/su) gives superuser privileges." },
      { q: "Which Android tool does MITM, SSL stripping and MAC spoofing from the phone?", a: ["zANTI", "Elcomsoft Phone Breaker", "Bitdefender Mobile Security", "Flowmon"], why: "zANTI (Zimperium) is the book's featured Android hacking tool." },
      { q: "Which tool breaks encrypted iOS backups and iCloud data?", a: ["Elcomsoft Phone Breaker", "zANTI", "Kali NetHunter", "mbtget"], why: "It is the book's featured iOS tool (logical and OTA acquisition, iCloud keychain)." },
      { q: "Which is a basic MDM feature?", a: ["Remote wipe of lost or stolen devices", "Baseband patching", "Flashing IoT sensor firmware", "Jamming radio signals"], why: "MDM basics: passcode, remote lock, remote wipe, rooted/jailbroken detection, monitoring." },
      { q: "Which BYOD measure verifies both user and device before every access?", a: ["Zero Trust Network Access (ZTNA)", "Security through obscurity", "A captive portal only", "SSL stripping"], why: "ZTNA appears with MFA, MDM and a separate corporate Wi-Fi in the BYOD measures." },
      { q: "IoT is also known as...", a: ["Internet of Everything (IoE)", "Internet of Operations", "Industrial Intranet", "Internet of Edges"], why: "The book gives Internet of Everything as the alternative name." },
      { q: "What are the four layers of the book's IoT architecture?", a: ["Perception, Network, Data Processing, Application", "Physical, Transport, Session, Presentation", "Edge, Fog, Core, Cloud", "Sensor, Gateway, Server, Client"], why: "The Perception layer is also called the Sensor layer; Data Processing is the Middleware layer." },
      { q: "Which threats does the book list for the IoT <b>Perception</b> layer?", a: ["Eavesdropping, node capture, timing attack", "XSS and malicious code", "DoS and malicious insider", "MITM, storage and exploit attacks"], why: "Perception = the physical sensors, so physical and side-channel style threats." },
      { q: "Which OWASP IoT threat is #1 in the book's list?", a: ["Weak, Guessable, or Hardcoded Passwords", "Insecure Network Services", "Lack of Physical Hardening", "Insecure Default Settings"], why: "Default credentials are the classic IoT weakness." },
      { q: "Missing anti-rollback protection belongs to which OWASP IoT threat?", a: ["Lack of Secure Update Mechanisms", "Lack of Device Management", "Insecure Default Settings", "Insufficient Privacy Protection"], why: "Update mechanisms need firmware validation, secure delivery and anti-rollback." },
      { q: "The Mirai botnet (2016) mainly exploited...", a: ["Default usernames and passwords on cameras, DVRs and routers", "Zero-day Bluetooth flaws", "Rolling codes", "SQL injection"], why: "Weak default credentials let it enlist devices for DDoS." },
      { q: "What is the order of an IoT DDoS attack in the book?", a: ["Gain remote access, inject malware, launch attack via C&C, impact on target", "Inject malware, jam the signal, replay the code, impact", "Enumerate buckets, exfiltrate, cover tracks, impact", "Phish, harvest, pivot, encrypt"], why: "Compromised devices obey the command-and-control server." },
      { q: "A rolling code attack uses which combination?", a: ["A jammer plus a sniffer", "Phishing plus a keylogger", "Bluetooth pairing plus MITM", "SQLi plus XSS"], why: "Jamming stops the car from receiving the code while the sniffer records it." },
      { q: "Which tools does the book name for rolling code attacks?", a: ["HackRF One and RFCrack", "CatSniffer and KillerBee", "Nmap and Airmon-ng", "Wireshark and tcpdump"], why: "Both are RF tools used to capture and replay key fob signals." },
      { q: "What does <b>BlueBorne</b> need on the target?", a: ["Only that Bluetooth is turned on", "A paired device", "Discoverable mode", "A jailbroken OS"], why: "No pairing, user interaction or discoverable mode is required." },
      { q: "Which command puts the wireless card into monitor mode in the book's camera-sniffing steps?", a: ["airmon-ng start wlan0", "airodump-ng wlan0mon", "iwconfig wlan0mon channel 11", "nmap -sn"], why: "Monitor mode comes first; airodump-ng then lists the networks." },
      { q: "Which port should be monitored because infected IoT devices spread malicious files through it?", a: ["48101", "23", "502", "1900"], why: "Port 48101 is called out in the IoT countermeasures." },
      { q: "Which IoT countermeasure targets telnet?", a: ["Disable telnet (port 23)", "Enable port 23 behind a VPN", "Open the UPnP port", "Use port 80 only"], why: "Telnet is clear text; the book also says to disable UPnP on routers." },
      { q: "OT stands for Operational Technology. What does it control?", a: ["Physical devices and industrial processes", "Email and web payments", "Cloud logs", "Mobile app stores"], why: "OT monitors and controls switches, pumps, valves, sensors, robots and more." },
      { q: "Which are ICS components named in the book?", a: ["SCADA, RTUs, PLCs, DCSs", "SIEM, CASB, IDaaS, HMD", "MDM, MAM, EMM, BYOD", "WAF, IPS, NAC, DLP"], why: "Industrial control systems include SCADA, RTUs, PLCs and DCSs." },
      { q: "Which are <i>non-proprietary</i> industrial protocols in the book?", a: ["Modbus, OPC, DNP3, CIP", "S7, CDA, SRTP", "MQTT, ZigBee, 6LoWPAN", "HTTP, FTP, Telnet"], why: "S7, CDA and SRTP are the proprietary ones." },
      { q: "The Purdue model is derived from...", a: ["PERA (Purdue Enterprise Reference Architecture)", "The OSI model", "NIST CSF", "ISO 9001"], why: "It is also known as the Industrial Automation and Control System reference model." },
      { q: "What separates the Enterprise (IT) zone from the Manufacturing (OT) zone?", a: ["The Industrial DMZ (IDMZ)", "Level 0", "A VLAN trunk", "A honeypot"], why: "The IDMZ is a buffer that inspects, filters and isolates traffic." },
      { q: "Which Purdue level holds data historians and MES?", a: ["Level 3 (Operational Systems / Site Operations)", "Level 1", "Level 4", "Level 0"], why: "Level 3 covers production management, batch management, historians and MES." },
      { q: "Level 2 of the Purdue model (Control Systems / Area Supervisory Controls) contains...", a: ["DCS, SCADA software and HMIs", "Only physical sensors", "ERP servers", "Domain controllers"], why: "Level 2 is the supervisory layer; Level 1 holds intelligent devices such as RTUs and PID controllers." },
      { q: "Level 0 of the Purdue model is called...", a: ["Physical Process (Equipment Under Control)", "Intelligent Devices", "The IDMZ", "Site Operations"], why: "Level 0 is the actual process with sensors and actuators." },
      { q: "HMIs are nicknamed...", a: ["'Hacker-Machine Interfaces'", "'Hidden Machine Interfaces'", "'Honeypot-Machine Interfaces'", "'Host-Monitor Interfaces'"], why: "The book highlights memory corruption, code injection and privilege escalation against HMIs." },
      { q: "What does <b>mbtget</b> do?", a: ["Performs Modbus transactions (TCP and RTU) from the command line", "Sniffs Bluetooth", "Cracks iOS backups", "Enumerates S3 buckets"], why: "It is the book's OT attack tool example." },
      { q: "Which remote management protocols does the book call out as OT security challenges?", a: ["RDP, VNC and SSH", "Modbus, CIP and DNP3", "MQTT and CoAP", "SMTP and IMAP"], why: "Remote management protocols widen the attack surface of OT networks." }
    ]
  };
  F.push({ code: "EHE{default_passwords_build_botnets}", m: "m10", title: "Overlord Mirai's loot", hint: "Beat the Module 10 boss" });

  /* ------------------------------------------------------------ CLASSIFY */
  D["m10-where"] = {
    title: "Where does it hit?",
    icon: "📱",
    prompt: "The book says mobile attacks target the device, the network or the data center/cloud. Sort each attack to where it lands.",
    cols: 3,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "dev", label: "The Device", icon: "📱", desc: "browser, SMS, app, system, malware" },
      { id: "net", label: "The Network", icon: "📡", desc: "Wi-Fi, traffic, DNS" },
      { id: "dc", label: "Data Center / Cloud", icon: "🏢", desc: "web server and database" }
    ],
    items: [
      { t: "SMiShing text message", b: "dev", why: "Phone/SMS-based attacks hit the device itself." },
      { t: "Baseband attack via a rogue cell tower", b: "dev", why: "Baseband is a phone/SMS-based device attack." },
      { t: "Clickjacking with an invisible iFrame", b: "dev", why: "It is a browser-based attack on the device." },
      { t: "Man-in-the-Mobile (OTP-stealing app)", b: "dev", why: "Malware/browser-based on the phone." },
      { t: "Jailbreaking / rooting abuse", b: "dev", why: "System-based device weakness." },
      { t: "Rogue access point", b: "net", why: "A network-level Wi-Fi attack." },
      { t: "SSLStrip downgrading HTTPS", b: "net", why: "Listed under network attacks (MITM)." },
      { t: "DNS poisoning on public Wi-Fi", b: "net", why: "Network attack redirecting victims." },
      { t: "Packet sniffing with Wireshark", b: "net", why: "Capturing clear-text traffic is a network attack." },
      { t: "Session hijacking (stealing session IDs)", b: "net", why: "The book lists it under the network." },
      { t: "SQL injection against the app's backend", b: "dc", why: "Database attack on the data center side." },
      { t: "CSRF against the web server", b: "dc", why: "Web server-based attack." },
      { t: "Brute-forcing the server login", b: "dc", why: "Web server-based attack." },
      { t: "Privilege escalation inside the database", b: "dc", why: "Database attack." }
    ]
  };

  D["m10-iotlayers"] = {
    title: "IoT layer cake",
    icon: "🍰",
    prompt: "Put each threat on the IoT layer where the book lists it.",
    cols: 4,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "per", label: "Perception", icon: "🌡️", desc: "sensor layer" },
      { id: "net", label: "Network", icon: "📶", desc: "IPv6, 6LoWPAN, ZigBee, Bluetooth" },
      { id: "dp", label: "Data Processing", icon: "🧠", desc: "middleware layer" },
      { id: "app", label: "Application", icon: "🏠", desc: "smart home, health apps" }
    ],
    items: [
      { t: "Eavesdropping", b: "per", why: "Perception layer threat." },
      { t: "Node capture", b: "per", why: "Physical sensor nodes are captured." },
      { t: "Timing attack", b: "per", why: "Perception layer threat." },
      { t: "Man-in-the-middle", b: "net", why: "Network layer: data moving between layers." },
      { t: "Storage attack", b: "net", why: "Listed under the Network layer." },
      { t: "Exploit attack", b: "net", why: "Listed under the Network layer." },
      { t: "Denial of Service (DoS)", b: "dp", why: "Data Processing layer." },
      { t: "Malicious insider attack", b: "dp", why: "Data Processing layer." },
      { t: "Cross-site scripting (XSS)", b: "app", why: "Application layer." },
      { t: "Malicious code attack", b: "app", why: "Application layer." }
    ]
  };

  D["m10-purdue"] = {
    title: "Purdue zone builder",
    icon: "🏭",
    prompt: "Drop each asset onto the Purdue level or zone where the book places it.",
    cols: 5,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "ent", label: "Enterprise (L5-L4)", icon: "🏢", desc: "IT zone" },
      { id: "idmz", label: "IDMZ", icon: "🛡️", desc: "buffer between IT and OT" },
      { id: "l3", label: "Level 3", icon: "🗂️", desc: "Site Operations" },
      { id: "l2", label: "Level 2", icon: "🖥️", desc: "Area Supervisory Controls" },
      { id: "l1", label: "Level 1", icon: "⚙️", desc: "Basic Controls / Intelligent Devices" }
    ],
    items: [
      { t: "Corporate network with internet access (Level 5)", b: "ent", why: "Level 5 is the Enterprise Network." },
      { t: "Scheduling and logistics planning systems (Level 4)", b: "ent", why: "Level 4 is Business Logistics Systems." },
      { t: "Microsoft domain controller", b: "idmz", why: "The book lists domain controllers inside the IDMZ." },
      { t: "Proxy server", b: "idmz", why: "Listed among IDMZ components." },
      { t: "Database replication server", b: "idmz", why: "Listed among IDMZ components." },
      { t: "Manufacturing Execution System (MES)", b: "l3", why: "MES/MOMS live at Level 3." },
      { t: "Data historian", b: "l3", why: "Data historians are Level 3." },
      { t: "HMI (Human-Machine Interface)", b: "l2", why: "HMIs belong to Level 2." },
      { t: "SCADA software", b: "l2", why: "Level 2 holds DCS and SCADA software." },
      { t: "Distributed Control System (DCS)", b: "l2", why: "Level 2 holds DCS and SCADA software." },
      { t: "Remote Terminal Unit (RTU)", b: "l1", why: "RTUs are intelligent devices at Level 1." },
      { t: "PID controller", b: "l1", why: "Level 1 Basic Controls." },
      { t: "Variable Frequency Drive (VFD)", b: "l1", why: "Level 1 Basic Controls." },
      { t: "Intelligent Electronic Device (IED)", b: "l1", why: "Level 1 Basic Controls." }
    ]
  };

  /* --------------------------------------------------------------- ORDER */
  D["m10-smishorder"] = {
    title: "Anatomy of a smishing scam",
    icon: "💬",
    prompt: "Put the five steps of an SMiShing attack in order.",
    xp: 50,
    items: [
      "Preparation and setup",
      "Message distribution",
      "User interaction and exploitation",
      "Data harvesting and fraudulent activities",
      "Covering tracks and persistence"
    ],
    notes: [
      "The attacker gets prepaid SMS cards or uses SMS spoofing.",
      "The fake texts are sent out to many numbers.",
      "The victim taps the link or replies.",
      "Credentials and money are collected.",
      "Burner phones and spreading via the victim's contacts keep it going."
    ]
  };

  D["m10-camorder"] = {
    title: "Sniffing a Wi-Fi camera (the book's lab order)",
    icon: "📷",
    prompt: "Defenders should know the attacker's playbook. Order the book's steps for finding and sniffing an insecure IoT camera.",
    xp: 50,
    items: [
      "nmap -p 80,81,8080,8081 to find cameras with open HTTP",
      "Identify the wireless interface (ifconfig / ip link shows wlan0)",
      "airmon-ng start wlan0 (monitor mode)",
      "airodump-ng wlan0mon (list nearby networks)",
      "iwconfig wlan0mon channel 11 (lock onto the target channel)",
      "Start a Wireshark capture on wlan0mon and analyze the traffic"
    ],
    notes: [
      "Insecure cameras often talk plain HTTP on these ports.",
      "You need to know which interface to put in monitor mode.",
      "Monitor mode lets the card hear all frames, not only its own.",
      "Note the target network and its channel.",
      "The card must sit on the channel the camera's network uses.",
      "Captured Wi-Fi traffic can then be analyzed (and weak WEP/WPA keys attacked)."
    ]
  };

  /* ------------------------------------------------------------ SCENARIO */
  D["m10-byod"] = {
    title: "Mission: BYOD Day at PT Nusantara Logistik",
    icon: "📲",
    intro: "You are Rina, the new security officer. The CEO just approved BYOD (bring your own device) and staff are already connecting phones. Keep the company's data safe without making everyone hate you.",
    meter: "Security posture",
    xp: 80,
    flag: "EHE{byod_without_mdm_is_byo_disaster}",
    start: "s1",
    nodes: {
      s1: {
        who: "Pak Hendra (CEO)",
        text: "\"Staff love BYOD already, Rina! They check email from their own phones. What is your first move this morning?\"",
        choices: [
          { t: "Enroll devices in an MDM with passcode, remote lock/wipe and rooted/jailbroken detection", next: "s2", score: 20, fb: "MDM gives you remote lock, remote wipe, policy enforcement and inventory for company and BYOD devices." },
          { t: "Send a polite email asking everyone to be careful", next: "s2", score: -15, fb: "Awareness helps, but without technical controls nothing is enforced." },
          { t: "Let phones join the main office Wi-Fi so it is 'simple'", next: "s2", score: -25, fb: "BYOD devices on the same network as everything else widen the attack surface. The book suggests a separate corporate Wi-Fi for BYOD." }
        ]
      },
      s2: {
        who: "Dimas (intern)",
        text: "Dimas proudly shows his rooted Android phone: \"I removed all the bloatware and I can edit system files!\" He wants to connect it to the work mailbox.",
        choices: [
          { t: "Policy says no rooted/jailbroken devices. Offer a clean phone setup instead", next: "s3", score: 20, fb: "Correct: rooting and jailbreaking remove the OS protections the book wants you to keep." },
          { t: "Allow it, he is just an intern", next: "s3", score: -25, fb: "A rooted device has superuser access, so malware gets one too." },
          { t: "Allow it only on guest Wi-Fi, but still read corporate mail", next: "s3", score: -10, fb: "Half a control is not a control. The device is still untrusted." }
        ]
      },
      s3: {
        who: "Sari (Finance)",
        text: "An SMS arrives on Sari's phone: \"Bank Nusantara: your account is LOCKED. Verify now: short-link.example/x9\". Her colleague Tono is already tapping it. Sari asks you what to do.",
        choices: [
          { t: "Do not tap. Delete it, report to IT, and use the bank's official app to check", next: "s4", score: 20, fb: "Textbook smishing: urgency, a shortened URL and a bank impersonation." },
          { t: "Tap it just to see where it goes", next: "s3b", score: -25, fb: "Curiosity is the attacker's best friend: the fake login page harvests credentials." },
          { t: "Reply 'STOP' to the sender", next: "s3b", score: -15, fb: "Replying confirms your number is live and invites more." }
        ]
      },
      s3b: {
        who: "Tono (Sales)",
        text: "Tono tapped. A bank login page appeared and he typed his details. A minute later his contacts get a strange text from his number: the attack is spreading through his address book.",
        choices: [
          { t: "Lock/wipe his device through the MDM, reset his passwords and warn everyone", next: "s4", score: 15, fb: "Fast containment: remote wipe plus credential reset limits the damage." },
          { t: "Tell Tono to restart his phone and hope for the best", next: "s4", score: -20, fb: "Restarting does not remove stolen credentials or stop the spread." }
        ]
      },
      s4: {
        who: "Bu Wulan (Operations)",
        text: "On the commuter train, Bu Wulan loses her phone. It holds the company mailbox and the shared price lists. She calls you in a panic.",
        choices: [
          { t: "Remote lock then remote wipe via MDM; confirm encryption was on; log the incident", next: "s5", score: 20, fb: "Remote wipe and device encryption are exactly what the book recommends for lost devices." },
          { t: "Wait two days in case it turns up", next: "s5", score: -25, fb: "Every hour is a window for the thief. Report and wipe immediately." },
          { t: "Only change her email password", next: "s5", score: -5, fb: "A good start, but data on the device is still exposed." }
        ]
      },
      s5: {
        who: "Pak Hendra (CEO)",
        text: "\"Final question, Rina: how do we keep this up long-term?\"",
        choices: [
          { t: "MFA everywhere, MDM + endpoint security, separate BYOD Wi-Fi, ZTNA and a signed BYOD policy", next: "endWin", score: 20, fb: "That is the book's BYOD measures in one sentence." },
          { t: "Buy antivirus for every phone and call it done", next: "endMeh", score: 0, fb: "Anti-malware is one layer; the policy, MFA and network controls are missing." },
          { t: "Trust staff to be careful, it saves budget", next: "endLose", score: -20, fb: "Trust without enforcement is how the 13 BYOD risks come true." }
        ]
      },
      endWin: { who: "Pak Hendra", text: "\"Productivity up, incidents down. Rina, you just earned a raise.\" BYOD at PT Nusantara Logistik is under control, with policies, MDM and Zero Trust backing it.", end: "win" },
      endMeh: { who: "Pak Hendra", text: "\"Fine for now.\" The company survives the quarter, but without policy and MFA the next smishing wave will be trouble.", end: "meh" },
      endLose: { who: "Narrator", text: "Three months later a stolen phone leaks the customer price list to a competitor. Nobody can say which devices even had company data.", end: "lose" }
    }
  };

  /* --------------------------------------------------------------- FLOWS */
  D["m10-mobileflow"] = {
    title: "Mobile attack replays",
    icon: "📱",
    intro: "Two ways to hijack a phone user: a scam text (SMiShing) and a cloned QR login (QRLJacking). Pick a tab, press Play.",
    w: 760, h: 330, xp: 20,
    nodes: [
      { id: "atk", label: "Attacker", icon: "😈", x: 90, y: 150, sub: "" },
      { id: "ph", label: "Victim phone", icon: "📱", x: 340, y: 70, sub: "" },
      { id: "fake", label: "Fake page", icon: "🎣", x: 340, y: 240, sub: "" },
      { id: "bank", label: "Real service", icon: "🏦", x: 660, y: 150, sub: "" }
    ],
    links: [["atk", "ph"], ["ph", "fake"], ["atk", "fake"], ["fake", "bank"], ["atk", "bank"]],
    variants: [
      {
        name: "SMiShing",
        start: "A scam text is about to arrive. Press Step to follow the book's five phases.",
        steps: [
          { note: "<b>1 · Preparation and setup.</b> The attacker gets prepaid SMS cards or spoofs the sender name.", set: { atk: "spoofed sender" }, mark: { atk: "bad" } },
          { from: "atk", to: "ph", label: "SMS + short URL", color: "red", note: "<b>2 · Message distribution.</b> 'Your account is locked, verify now' with a shortened link and a sense of urgency.", set: { ph: "new SMS!" }, mark: { ph: "warn" } },
          { from: "ph", to: "fake", label: "taps link", color: "amber", note: "<b>3 · User interaction.</b> The victim taps; the small screen hides the real URL.", set: { fake: "looks like the bank" }, mark: { fake: "bad" } },
          { from: "ph", to: "fake", label: "login + OTP", color: "amber", note: "The victim types credentials into the fake page.", set: { ph: "creds entered" } },
          { from: "fake", to: "atk", label: "stolen data", color: "red", note: "<b>4 · Data harvesting.</b> The credentials land with the attacker.", set: { atk: "has creds" } },
          { from: "atk", to: "bank", label: "fraud login", color: "red", note: "The attacker uses the stolen details for fraudulent activities.", mark: { bank: "bad" }, set: { bank: "money moved" } },
          { from: "atk", to: "ph", label: "spread to contacts", color: "pink", note: "<b>5 · Covering tracks and persistence.</b> Burner phones are used and the scam spreads through the victim's contacts.", set: { atk: "burner phone" } },
          { note: "<b>Defense:</b> don't tap links in unexpected texts, check through the official app, and report to IT. AV usually doesn't scan SMS, so awareness is the control.", mark: { atk: "", ph: "good", fake: "", bank: "" } }
        ]
      },
      {
        name: "QRLJacking",
        start: "The attacker wants to ride on someone's QR-code login. Press Step.",
        steps: [
          { from: "atk", to: "bank", label: "request QR login", color: "red", note: "The attacker opens the legitimate service's QR login page and gets a real QR code.", set: { atk: "holds real QR" } },
          { from: "atk", to: "fake", label: "clone QR", color: "red", note: "The QR code is cloned onto a phishing page, with a script that keeps refreshing it so it never expires.", set: { fake: "QR + refresh script" }, mark: { fake: "bad" } },
          { from: "atk", to: "ph", label: "lure link", color: "amber", note: "The victim is lured to the page (message, email, poster).", mark: { ph: "warn" } },
          { from: "ph", to: "bank", label: "scans QR", color: "amber", note: "The victim scans the code with their trusted phone app to 'log in'.", set: { ph: "approved login" } },
          { from: "bank", to: "atk", label: "session granted", color: "red", note: "The service logs the <b>attacker's</b> browser in as the victim.", mark: { bank: "bad", atk: "bad" }, set: { atk: "logged in as victim" } },
          { note: "<b>Also remember Quishing:</b> QR codes in emails, posters and ads that lead to phishing sites. Only scan codes you trust and check where they point.", mark: { atk: "", bank: "", fake: "", ph: "good" } }
        ]
      }
    ]
  };

  D["m10-miraiflow"] = {
    title: "Mirai-style botnet",
    icon: "🤖",
    intro: "Cameras, DVRs and routers with default passwords become an army. Watch how a 2016-style DDoS builds up.",
    w: 760, h: 340, xp: 20,
    nodes: [
      { id: "boss", label: "Botmaster", icon: "😈", x: 80, y: 160, sub: "" },
      { id: "cnc", label: "C&C server", icon: "📡", x: 270, y: 160, sub: "" },
      { id: "cam", label: "IP camera", icon: "📷", x: 480, y: 55, sub: "admin / admin" },
      { id: "dvr", label: "DVR", icon: "📼", x: 480, y: 160, sub: "default login" },
      { id: "rt", label: "Router", icon: "📶", x: 480, y: 265, sub: "telnet open" },
      { id: "tg", label: "Target site", icon: "🌐", x: 690, y: 160, sub: "normal traffic" }
    ],
    links: [["boss", "cnc"], ["cnc", "cam"], ["cnc", "dvr"], ["cnc", "rt"], ["cam", "tg"], ["dvr", "tg"], ["rt", "tg"]],
    start: "Three IoT devices are online, all still using their factory settings.",
    steps: [
      { from: "cnc", to: "cam", label: "default login", color: "amber", note: "<b>Step 1: gain remote access.</b> The scanner tries default usernames and passwords on the camera.", set: { cam: "login accepted" }, mark: { cam: "warn" } },
      { from: "cnc", to: "cam", label: "malware", color: "red", note: "<b>Step 2: inject malware.</b> The camera is now a bot.", set: { cam: "BOT" }, mark: { cam: "bad" } },
      { from: "cnc", to: "dvr", label: "default login", color: "amber", note: "The same trick works on the DVR.", set: { dvr: "BOT" }, mark: { dvr: "bad" } },
      { from: "cnc", to: "rt", label: "default login", color: "amber", note: "And on the router. Nobody changed the password.", set: { rt: "BOT" }, mark: { rt: "bad" } },
      { from: "boss", to: "cnc", label: "attack order", color: "purple", note: "<b>Step 3: launch the attack</b> through the command-and-control server." },
      { from: "cnc", to: "dvr", label: "attack cmd", color: "purple", note: "The C&C tells the bots to flood the target." },
      { from: "cam", to: "tg", label: "flood", color: "red", note: "Each bot sends traffic at the victim." },
      { from: "dvr", to: "tg", label: "flood", color: "red", note: "...and each one adds to the load." },
      { from: "rt", to: "tg", label: "flood", color: "red", note: "<b>Step 4: impact on the target.</b> The site is overwhelmed.", set: { tg: "DOWN" }, mark: { tg: "bad" } },
      { note: "<b>Fixes from the book:</b> change default credentials, disable telnet (port 23) and UPnP on routers, patch firmware, isolate IoT devices, and watch port 48101.", mark: { cam: "good", dvr: "good", rt: "good" }, set: { cam: "creds changed", dvr: "creds changed", rt: "telnet off" } }
    ]
  };

  D["m10-rollingflow"] = {
    title: "Rolling code replay",
    icon: "🚗",
    intro: "Key fobs use a new code each press to stop replays. See how a jammer plus a sniffer still gets one through.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "fob", label: "Key fob", icon: "🔑", x: 90, y: 200, sub: "" },
      { id: "atk", label: "Jammer + sniffer", icon: "📻", x: 380, y: 70, sub: "" },
      { id: "car", label: "Car", icon: "🚗", x: 670, y: 200, sub: "locked" }
    ],
    links: [["fob", "car"], ["fob", "atk"], ["atk", "car"]],
    start: "Owner walks away from the car. A hidden attacker waits with HackRF One-style gear.",
    steps: [
      { from: "fob", to: "car", label: "code 1", color: "blue", drop: true, note: "<b>Press 1.</b> The attacker jams the signal, so the car never hears it...", set: { car: "still locked" } },
      { from: "fob", to: "atk", label: "code 1", color: "red", note: "...while the sniffer records <b>code 1</b>.", set: { atk: "has code 1" }, mark: { atk: "bad" } },
      { note: "The car stays locked, so the owner presses again." },
      { from: "fob", to: "car", label: "code 2", color: "blue", drop: true, note: "<b>Press 2.</b> Jammed again.", set: { car: "still locked" } },
      { from: "fob", to: "atk", label: "code 2", color: "red", note: "The sniffer captures <b>code 2</b> too.", set: { atk: "codes 1+2" } },
      { from: "atk", to: "car", label: "replay code 1", color: "red", note: "The attacker replays <b>code 1</b>, which the car has never seen, so it unlocks.", set: { car: "UNLOCKED" }, mark: { car: "bad" } },
      { note: "The owner thinks the second press worked. The attacker keeps <b>code 2</b> for later. (Book tools: HackRF One, RFCrack.)" }
    ]
  };

  D["m10-purdueflow"] = {
    title: "Descending the Purdue levels",
    icon: "🏭",
    intro: "A phishing email lands in the office. Does the attacker reach the pumps? Compare a flat network with one using an Industrial DMZ.",
    w: 760, h: 330, xp: 20,
    nodes: [
      { id: "ent", label: "L5-L4 Enterprise", icon: "🏢", x: 110, y: 80, sub: "IT zone" },
      { id: "dmz", label: "IDMZ", icon: "🛡️", x: 290, y: 80, sub: "" },
      { id: "l3", label: "L3 Site Ops", icon: "🗂️", x: 470, y: 80, sub: "MES, historian" },
      { id: "l2", label: "L2 Supervisory", icon: "🖥️", x: 650, y: 80, sub: "HMI, SCADA" },
      { id: "l1", label: "L1 Controllers", icon: "⚙️", x: 650, y: 250, sub: "PLC, RTU" },
      { id: "l0", label: "L0 Process", icon: "🚰", x: 470, y: 250, sub: "valves, pumps" }
    ],
    links: [["ent", "dmz"], ["dmz", "l3"], ["l3", "l2"], ["l2", "l1"], ["l1", "l0"]],
    variants: [
      {
        name: "Flat network",
        start: "No IDMZ: the office network is wired straight into the plant.",
        steps: [
          { note: "A spear-phishing email lures an office user. Malware runs on the enterprise network.", mark: { ent: "bad" }, set: { dmz: "none!" } },
          { from: "ent", to: "l3", label: "pivot", color: "red", note: "With no IDMZ the malware reaches Level 3 directly.", mark: { l3: "bad" }, set: { l3: "compromised" } },
          { from: "l3", to: "l2", label: "RDP/VNC", color: "red", note: "Remote management protocols and plain-text passwords help it move down.", mark: { l2: "bad" }, set: { l2: "HMI taken" } },
          { from: "l2", to: "l1", label: "ladder logic edit", color: "red", note: "The attacker manipulates PLC ladder logic.", mark: { l1: "bad" }, set: { l1: "logic changed" } },
          { from: "l1", to: "l0", label: "open valve", color: "red", note: "The physical process is now under attacker control.", mark: { l0: "bad" }, set: { l0: "process hijacked" } },
          { note: "<b>Lesson:</b> insufficient segmentation is a named OT challenge in the book." }
        ]
      },
      {
        name: "With IDMZ",
        start: "A proper Industrial DMZ sits between IT and OT.",
        steps: [
          { note: "The same spear-phishing email compromises an office machine.", mark: { ent: "bad" } },
          { from: "ent", to: "dmz", label: "pivot attempt", color: "red", drop: true, note: "The IDMZ inspects and filters traffic. Direct pivoting is blocked.", mark: { dmz: "good" }, set: { dmz: "filtering" } },
          { from: "ent", to: "dmz", label: "prod. data", color: "green", note: "Only approved data (such as production status) is allowed through." },
          { from: "dmz", to: "l3", label: "replicated data", color: "green", note: "OT only sees what the IDMZ relays, via components like proxy and replication servers.", mark: { l3: "good" } },
          { note: "<b>Lesson:</b> the IDMZ isolates and contains errors and intrusions. Add NGFWs with deep packet inspection, strong passwords and 2FA for remote access.", mark: { l2: "good", l1: "good", l0: "good" } }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------ GLOSSARY */
  G.push(
    { t: "OWASP Mobile Top 10 (2024)", d: "A ranked list of mobile risks from M1 Improper Credential Usage to M10 Insufficient Cryptography.", g: "M10" },
    { t: "Smishing", d: "Phishing delivered by SMS, often with a shortened URL and a sense of urgency.", g: "M10" },
    { t: "Man-in-the-Mobile", d: "Malware on the phone that captures SMS/voice one-time passwords and forwards them to an attacker.", g: "M10" },
    { t: "Clickjacking", d: "Tricking users into clicking something hidden, such as an invisible iFrame under a decoy button. Also called a UI redress attack.", g: "M10" },
    { t: "SSLStrip", d: "A MITM technique that silently downgrades HTTPS connections to HTTP.", g: "M10" },
    { t: "Simjacker", d: "A SIM card attack using a crafted binary SMS against the S@T browser and SIM Application Toolkit, needing no user interaction.", g: "M10" },
    { t: "QRLJacking", d: "Cloning a legitimate QR login code so a victim's scan logs the attacker in.", g: "M10" },
    { t: "Quishing", d: "Phishing through QR codes placed in emails, posters or ads.", g: "M10" },
    { t: "Jailbreaking / rooting", d: "Removing OS restrictions on iOS (jailbreak) or gaining superuser on Android (root), which weakens security.", g: "M10" },
    { t: "MDM", d: "Mobile Device Management: distributes apps and settings and enforces passcode, remote lock/wipe and rooted-device detection.", g: "M10" },
    { t: "BYOD", d: "Bring Your Own Device: staff use personal devices for work, raising risks like data leakage and lost devices.", g: "M10" },
    { t: "ZTNA", d: "Zero Trust Network Access: verify user and device for every access request; one of the book's BYOD measures.", g: "M10" },
    { t: "IoT / IoE", d: "Internet of Things (or Everything): web-enabled devices that sense, collect and transmit data.", g: "M10" },
    { t: "Four IoT layers", d: "Perception (sensor), Network, Data Processing (middleware) and Application.", g: "M10" },
    { t: "Mirai", d: "A 2016 botnet built from cameras, DVRs and routers with default usernames and passwords, used for DDoS.", g: "M10" },
    { t: "Rolling code attack", d: "Using a jammer and sniffer to capture key fob codes and replay one that the car never received.", g: "M10" },
    { t: "BlueBorne", d: "Bluetooth vulnerabilities exploitable with no pairing, discoverable mode or user interaction.", g: "M10" },
    { t: "OT / ICS", d: "Operational Technology controls physical processes; Industrial Control Systems include SCADA, RTUs, PLCs and DCSs.", g: "M10" },
    { t: "IIoT / Industry 4.0", d: "IoT applied to industrial operations, resulting from IT/OT convergence.", g: "M10" },
    { t: "Purdue model", d: "Derived from PERA: Enterprise zone (L5-L4), IDMZ, and Manufacturing zone (L3-L0).", g: "M10" },
    { t: "IDMZ", d: "Industrial DMZ: the buffer between IT and OT that inspects, filters and isolates traffic.", g: "M10" },
    { t: "Zones and conduits", d: "A network segregation technique to isolate networks and assets in OT.", g: "M10" },
    { t: "HMI", d: "Human-Machine Interface used by operators at Level 2; nicknamed 'Hacker-Machine Interface' in the book.", g: "M10" },
    { t: "mbtget", d: "A Perl-based command-line tool for Modbus transactions (TCP and RTU).", g: "M10" }
  );
})();
