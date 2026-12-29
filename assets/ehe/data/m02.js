/* Module 02 — Ethical Hacking Fundamentals : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------------------------------------------------------- BOSS */
  D["m02-quiz"] = {
    title: "Boss fight: The Masked Council",
    boss: "Count Zero-Hat 🎩",
    bossIcon: "🎩",
    xp: 120,
    pick: 10,
    hearts: 4,
    flag: "EHE{white_hat_with_a_signed_permission_slip}",
    questions: [
      { q: "What is another name for <b>black hat</b> hackers in the book?", a: ["Crackers", "Penetration testers", "Script kiddies", "Hacktivists"], why: "Black hats are illegal, personal-gain attackers, also called crackers." },
      { q: "White hat hackers are also known as?", a: ["Penetration testers", "Crackers", "Gray hats", "Suicide hackers"], why: "White hats have written permission from the owner of the system." },
      { q: "Which hacker type works both offensively and defensively at different times and helps vendors improve products?", a: ["Gray hat", "White hat", "Black hat", "Suicide hacker"], why: "Gray hats sit between white and black." },
      { q: "Which hackers attack vital services for a cause and accept going to prison for it?", a: ["Suicide hackers", "Cyber terrorists", "Hacktivists", "Script kiddies"], why: "They do not fear imprisonment, hence the name." },
      { q: "Which hackers rely on existing scripts and tools and prefer quantity over quality?", a: ["Script kiddies", "Hacker teams", "Industrial spies", "Organized hackers"], why: "Script kiddies are unskilled and run other people's tools." },
      { q: "Hacking combined with social or political protest, to raise awareness, is done by?", a: ["Hacktivists", "Cyber terrorists", "State-sponsored hackers", "Criminal syndicates"], why: "Hacktivist = hacking + activism." },
      { q: "Hackers employed by government agencies for espionage and warfare are called?", a: ["State-sponsored hackers", "Cyber terrorists", "Industrial spies", "Gray hats"], why: "They act on behalf of a government." },
      { q: "Which type uses rented devices and crimeware services in structured, hierarchical groups?", a: ["Organized hackers", "Hacker teams", "Hacktivists", "Script kiddies"], why: "Organized hackers have distinct roles and a hierarchy and can stay stealthy for long periods." },
      { q: "Who does corporate espionage with APTs and social engineering to steal trade secrets?", a: ["Industrial spies", "Script kiddies", "Suicide hackers", "Hacktivists"], why: "Industrial spies hunt designs, plans and trade secrets." },
      { q: "Ethical hacking must always be done with what?", a: ["Written permission from the owner of the system", "A public bug bounty only", "Anonymity tools", "Vendor approval"], why: "Permission is what makes it ethical and legal." },
      { q: "What are ethical-hacker teams called in the book?", a: ["Tiger Teams", "Blue Teams only", "Purple Teams", "Crimson Teams"], why: "Tiger Teams do the penetration testing and audits." },
      { q: "Which agreement keeps an ethical hacker's findings confidential?", a: ["NDA (Non-Disclosure Agreement)", "SLA", "MOU", "EULA"], why: "The NDA is signed along with the contract before testing." },
      { q: "Which attack should an ethical hacker avoid unless it is explicitly approved?", a: ["Denial of Service", "Port scanning", "Footprinting", "Whois lookup"], why: "DoS can take down the client's production systems." },
      { q: "Which is an example of a limitation of ethical hacking?", a: ["It is restricted to the defined scope and time", "It guarantees complete security", "It needs no contract", "It replaces patching"], why: "Scope, time, skill and rapidly evolving threats all limit what a test can show." },
      { q: "How many phases are in the hacking cycle, and what is the order?", a: ["Five: reconnaissance, vulnerability scanning, gaining access, maintaining access, clearing tracks", "Four: scanning, access, persistence, tracks", "Six: planning, recon, scan, exploit, report, cleanup", "Five: scanning, reconnaissance, access, tracks, maintaining"], why: "Memorize the cycle: Recon, Scan, Gain, Maintain, Clear." },
      { q: "Passive reconnaissance means what?", a: ["Reading public sources only, so the target notices nothing", "Port scanning the target", "Calling the help desk", "Exploiting a vulnerability"], why: "OSINT and news releases are passive; direct contact is active." },
      { q: "Which of these is <b>active</b> reconnaissance?", a: ["Ringing reception to ask who runs the network", "Reading news releases", "Using the Whois database", "Reading the public website"], why: "Active means touching the target, with a higher chance of detection." },
      { q: "Which technique extracts valid usernames and machine names?", a: ["Enumeration", "Footprinting", "Weaponization", "Steganography"], why: "Enumeration is active and pulls specific details from the target." },
      { q: "What does <b>CVSS</b> stand for, and what is it used for?", a: ["Common Vulnerability Scoring System; prioritizing vulnerabilities", "Common Vulnerability Security Standard; patching", "Critical Vulnerability Scan Service; sniffing", "Centralized Vulnerability Scoring Suite; logging"], why: "Vulnerability scanners use CVSS scores to rank what to fix first." },
      { q: "Which tools do attackers use to modify or delete logs while clearing tracks?", a: ["PsTools, Netcat, Trojans", "Wireshark, Nmap, Snort", "Burp Suite, ZAP", "Nessus, OpenVAS"], why: "The book names PsTools, Netcat and Trojans for hiding evidence." },
      { q: "Hiding data inside images or audio files is called?", a: ["Steganography", "Tunneling", "Enumeration", "Footprinting"], why: "Tunneling, by contrast, encapsulates one protocol inside another." },
      { q: "What is a good defense against Trojans and tampering in the clearing-tracks phase?", a: ["Host-based IDS and antivirus", "Only firewalls", "Disabling logging", "Rate limiting"], why: "Host-level tools see what happens on the machine itself." },
      { q: "What does <b>TTP</b> stand for?", a: ["Tactics, Techniques, and Procedures", "Threats, Tools, Protocols", "Targets, Techniques, Payloads", "Tactics, Tools, Policies"], why: "Tactics are stages, techniques are methods, procedures are specific action series." },
      { q: "Which adversary behavior is detected by analyzing malicious DNS requests and payloads?", a: ["DNS tunneling", "Web shell", "Data staging", "Use of PowerShell"], why: "Tunneling data inside DNS shows up in strange DNS traffic." },
      { q: "Which adversary behavior is spotted in server access/error logs and suspicious encoded strings?", a: ["Use of a web shell", "DNS tunneling", "HTTP user agent change", "Data staging"], why: "Web shells leave traces in web server logs." },
      { q: "What are <b>STIX and TAXII</b> used for?", a: ["Sharing IoC and threat intelligence data", "Encrypting traffic", "Scanning ports", "Scoring vulnerabilities"], why: "STIX describes indicators; TAXII transports them automatically." },
      { q: "Which are examples of <b>atomic</b> indicators?", a: ["IP addresses, domain names, email addresses", "Hash values and regex", "TTP patterns", "Registry changes only"], why: "Computed = hashes/regex; behavioral = TTP patterns." },
      { q: "Registry key changes, DLL injections and mutex objects belong to which IoC category?", a: ["Host-based indicators", "Email indicators", "Network indicators", "File-based indicators"], why: "They are traces on the compromised host." },
      { q: "Who developed the Cyber Kill Chain?", a: ["Lockheed Martin", "MITRE", "NIST", "EC-Council"], why: "The Kill Chain has seven stages." },
      { q: "Which Kill Chain stage combines an exploit and a backdoor into a deliverable payload?", a: ["Weaponization", "Delivery", "Exploitation", "Installation"], why: "Weaponization comes after reconnaissance and before delivery." },
      { q: "Which stage measures how effective a target's defenses are by whether the intrusion attempt is blocked?", a: ["Delivery", "Reconnaissance", "Installation", "Actions on objectives"], why: "Watering hole attacks are part of Delivery too." },
      { q: "A shop is hit by ransomware. What happens in the <b>installation</b> stage?", a: ["The ransomware settles on the computer and starts its work", "Phishing emails are sent", "The attackers demand a ransom", "The attackers scan the network"], why: "The ransom demand comes last, in actions on objectives." },
      { q: "What does MITRE ATT&CK stand for?", a: ["Adversarial Tactics, Techniques, and Common Knowledge", "Advanced Threat Tracking and Control Kit", "Attack Tactics, Tools, and Counter Knowledge", "Adversary Threat Techniques and Common Kill-chain"], why: "It is a knowledge base of real-world attacker behavior." },
      { q: "How many tactics does the Enterprise matrix list in the book?", a: ["14", "7", "12", "20"], why: "The Mobile and ICS matrices list 12 each." },
      { q: "In ATT&CK, what does a <b>technique</b> correspond to in the matrix?", a: ["Each cell (how the goal is achieved)", "Each column", "The whole matrix", "A threat group"], why: "Tactics are the columns (the why or what), techniques are cells (the how)." },
      { q: "Which framework is described as linear and rigid?", a: ["Cyber Kill Chain", "MITRE ATT&CK", "STIX", "CVSS"], why: "ATT&CK is detailed and adaptable; the Kill Chain is a linear beginner-friendly model." },
      { q: "What are the four benefits of AI-driven ethical hacking in the book?", a: ["Efficiency, accuracy, scalability, cost-effectiveness", "Anonymity, speed, stealth, persistence", "Confidentiality, integrity, availability, accounting", "Speed, secrecy, legality, privacy"], why: "AI tools such as ShellGPT or PentestGPT help testers work faster, but a human stays in charge." }
    ]
  };

  /* ------------------------------------------------------------ CLASSIFY */
  D["m02-hat"] = {
    title: "Who's that hacker? Round 1: the hats",
    icon: "🎩",
    prompt: "Match each description to the right kind of hacker.",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "white", label: "White hat", icon: "🤍", desc: "Permission + contract" },
      { id: "black", label: "Black hat", icon: "🖤", desc: "Illegal, for gain" },
      { id: "gray", label: "Gray hat", icon: "🩶", desc: "In between" },
      { id: "kiddie", label: "Script kiddie", icon: "🧒", desc: "Uses others' tools" },
      { id: "suicide", label: "Suicide hacker", icon: "💣", desc: "Fearless of punishment" }
    ],
    items: [
      { t: "Hired by a bank with a signed contract to test its network", b: "white", why: "Legal agreement and the owner's consent make a white hat (penetration tester)." },
      { t: "Also called a 'penetration tester'", b: "white", why: "White hats are penetration testers." },
      { t: "Breaks into accounts illegally for personal gain (a 'cracker')", b: "black", why: "Crackers are black hats." },
      { t: "Steals and sells stolen data for money", b: "black", why: "Illegal and for personal gain." },
      { t: "Sometimes attacks, sometimes defends, and helps vendors improve their products", b: "gray", why: "Operates on both sides at different times." },
      { t: "Finds a flaw in a product without being asked and reports it to the vendor", b: "gray", why: "Helping vendors improve products is gray-hat behavior in the book." },
      { t: "Downloads a ready-made tool and runs it against random sites, quantity over quality", b: "kiddie", why: "Unskilled, uses existing scripts and tools." },
      { t: "Cannot write exploits, just clicks 'Start' on someone else's script", b: "kiddie", why: "Script kiddies rely on pre-existing tools." },
      { t: "Wants to take down critical infrastructure for a cause and does not care about prison", b: "suicide", why: "Not worried about imprisonment or punishment." },
      { t: "Disrupts a power grid for a cause, expecting to be caught", b: "suicide", why: "Suicide hackers accept the consequences." }
    ]
  };

  D["m02-actors"] = {
    title: "Who's that hacker? Round 2: the cast",
    icon: "🕶️",
    prompt: "Now the rest of the cast: who is behind each story?",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "hacktivist", label: "Hacktivist", icon: "📢", desc: "Protest + hacking" },
      { id: "terror", label: "Cyber terrorist", icon: "☠️", desc: "Fear, belief-driven" },
      { id: "state", label: "State-sponsored", icon: "🏛️", desc: "Government agency" },
      { id: "spy", label: "Industrial spy", icon: "🕵️", desc: "Corporate espionage" },
      { id: "insider", label: "Malicious insider", icon: "🧑‍💼", desc: "Misused access" }
    ],
    items: [
      { t: "Defaces a website to protest a policy and raise awareness", b: "hacktivist", why: "Social or political protest through hacking." },
      { t: "Leaks documents to push a political message", b: "hacktivist", why: "Activism through hacking." },
      { t: "Causes wide outages to frighten people, for a political or religious aim", b: "terror", why: "Cyber terrorists want to spread fear." },
      { t: "Sabotages systems to terrorize a population for ideology", b: "terror", why: "Fear plus belief-driven." },
      { t: "Works for a government agency on espionage and cyber warfare", b: "state", why: "Hackers employed by governments." },
      { t: "Paid by a government to infiltrate another country's networks", b: "state", why: "State-sponsored." },
      { t: "Uses APTs and social engineering to steal a rival's trade secrets and product designs", b: "spy", why: "Corporate espionage." },
      { t: "Hired to quietly copy a competitor's plans", b: "spy", why: "Industrial spies target trade secrets, designs and plans." },
      { t: "A sysadmin with a grievance who abuses privileged access to harm the company", b: "insider", why: "Misuse of privileged access out of grievance, money or ideology." },
      { t: "A staff member with privileges who sells company data for money", b: "insider", why: "Malicious insider." }
    ]
  };

  D["m02-tactics"] = {
    title: "ATT&CK tactic triage",
    icon: "🧭",
    prompt: "Which MITRE ATT&CK tactic (a column in the matrix) does each step belong to? The victim is a small online shop.",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "ia", label: "Initial access", icon: "🚪", desc: "Getting in" },
      { id: "ca", label: "Credential access", icon: "🔑", desc: "Stealing logins" },
      { id: "disc", label: "Discovery", icon: "🗺️", desc: "Exploring" },
      { id: "exf", label: "Exfiltration", icon: "📤", desc: "Taking data out" },
      { id: "imp", label: "Impact", icon: "💥", desc: "Harm done" }
    ],
    items: [
      { t: "The order desk receives an email with a fake invoice", b: "ia", why: "The email is the way in." },
      { t: "Someone logs in with the old account of the web vendor", b: "ia", why: "Getting a first foothold." },
      { t: "A hidden program records what the cashier types", b: "ca", why: "It collects logins." },
      { t: "Password hashes are dumped from a workstation", b: "ca", why: "Stealing credentials." },
      { t: "The intruder opens shared folders to see what is there", b: "disc", why: "Looking around." },
      { t: "Listing network shares and running machines", b: "disc", why: "Learning about the environment." },
      { t: "The customer list leaves for an unknown server at night", b: "exf", why: "The data goes out." },
      { t: "Customer data copied off the network over an outbound channel", b: "exf", why: "Taking data out." },
      { t: "The order files are locked and the shop stands still", b: "imp", why: "Impact is the final damage." },
      { t: "Critical data is destroyed to disrupt operations", b: "imp", why: "Destruction or disruption is Impact." }
    ]
  };

  D["m02-ioc"] = {
    title: "IoC detective board",
    icon: "🔎",
    prompt: "Each clue is an Indicator of Compromise. Pin it to the right category.",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "email", label: "Email", icon: "📧", desc: "" },
      { id: "network", label: "Network", icon: "🌐", desc: "" },
      { id: "host", label: "Host-based", icon: "🖥️", desc: "" },
      { id: "behav", label: "Behavioral", icon: "🧠", desc: "" },
      { id: "file", label: "File-based", icon: "📄", desc: "" }
    ],
    items: [
      { t: "A suspicious sender address with an odd subject line", b: "email", why: "Email indicators: sender address, subject, attachments, links." },
      { t: "A link in an email to an unknown domain", b: "email", why: "Links and attachments are email indicators." },
      { t: "Outbound connections to a known-bad IP address", b: "network", why: "Network indicators: IPs, URLs, domains." },
      { t: "A request to a malicious URL", b: "network", why: "URLs and domains show up in network traffic." },
      { t: "Unexpected registry key changes", b: "host", why: "Registry changes are host-based." },
      { t: "A mutex object that known malware creates", b: "host", why: "Mutex objects and DLL injections are host-based." },
      { t: "Code injection into a running process", b: "behav", why: "Behavioral indicators: code injection, remote command execution." },
      { t: "Remote command execution from an unusual account", b: "behav", why: "Behavior of the intruder." },
      { t: "A file hash matching a known malicious sample", b: "file", why: "File-based indicators include hashes." },
      { t: "A file sitting at a path where such a file should never be", b: "file", why: "File paths are file-based indicators." }
    ]
  };

  D["m02-roe"] = {
    title: "Rules of engagement checkpoint",
    icon: "📜",
    prompt: "A tiger team has a signed contract, an NDA and a defined scope that excludes DoS. Which actions are fine and which break the rules?",
    cols: 2, xp: 60, pass: 0.8,
    buckets: [
      { id: "ok", label: "Within the rules", icon: "✅", desc: "Authorized and in scope" },
      { id: "no", label: "Breaks the rules", icon: "🚫", desc: "Stop right there" }
    ],
    items: [
      { t: "Get written authorization and a signed contract before starting", b: "ok", why: "Authorization and a contract are the starting point." },
      { t: "Sign an NDA with the client", b: "ok", why: "NDAs keep findings confidential." },
      { t: "Test only the networks and systems listed in the scope", b: "ok", why: "Stay within the agreed testing parameters." },
      { t: "Report every finding to the client, and let them fix it", b: "ok", why: "Vulnerabilities are reported responsibly; the client implements remediation." },
      { t: "Run a denial-of-service attack because it is 'just a test'", b: "no", why: "Avoid DoS unless explicitly approved." },
      { t: "Scan a neighboring company's server because it looked interesting", b: "no", why: "That is out of scope and unauthorized." },
      { t: "Share the client's findings on social media for fame", b: "no", why: "The NDA forbids it." },
      { t: "Keep testing after the agreed schedule ends, without asking", b: "no", why: "Testing parameters include time and schedule." }
    ]
  };

  /* --------------------------------------------------------------- ORDER */
  D["m02-cycle"] = {
    title: "The hacking cycle",
    icon: "🔄",
    prompt: "Put the five phases of the hacking cycle in order.",
    xp: 50,
    items: [
      "Reconnaissance",
      "Vulnerability scanning",
      "Gaining access",
      "Maintaining access",
      "Clearing tracks"
    ],
    notes: [
      "Footprinting, scanning and enumeration; passive or active.",
      "Automated detection of known weaknesses, ranked with CVSS.",
      "Password cracking, buffer overflows, session hijacking, then privilege escalation.",
      "Backdoors, Trojans and sniffers keep the foothold.",
      "Erase evidence: modify logs, steganography, tunneling."
    ]
  };

  D["m02-killchain"] = {
    title: "Cyber Kill Chain, in order",
    icon: "⛓️",
    prompt: "Arrange the seven Lockheed Martin Kill Chain stages.",
    xp: 50,
    items: [
      "Reconnaissance",
      "Weaponization",
      "Delivery",
      "Exploitation",
      "Installation",
      "Command and Control",
      "Actions on Objectives"
    ],
    notes: [
      "Research the target: Whois, DNS, scanning.",
      "Pair an exploit with a backdoor into a deliverable payload.",
      "Send it: email attachment, malicious link, USB, watering hole.",
      "The code triggers and exploits a vulnerability.",
      "A backdoor is installed for persistence.",
      "A two-way channel to the attacker is opened.",
      "Exfiltrate, disrupt, extend control or pivot."
    ]
  };

  D["m02-audit"] = {
    title: "Security audit in five steps",
    icon: "📋",
    prompt: "A shop owner hires you for a security audit. Put your work in order.",
    xp: 40,
    items: [
      "Ask the owner what worries them",
      "Sign a confidentiality agreement",
      "Agree who tests what, and on which nights",
      "Test, and check every finding twice",
      "Hand over the report"
    ],
    notes: [
      "Understand what the client needs first.",
      "Confidentiality before you see anything sensitive.",
      "Who does what, and when.",
      "The actual testing.",
      "The deliverable the client uses for remediation."
    ]
  };

  /* ------------------------------------------------------------ SCENARIO */
  D["m02-scenario"] = {
    title: "Mission: Tiger Team, Day One",
    icon: "🐯",
    intro: "PT Garuda Logistik hired your tiger team. You are team lead Maya, with junior tester Dika eager to impress.",
    meter: "Professionalism",
    xp: 80,
    flag: "EHE{tiger_team_stayed_in_scope}",
    start: "s1",
    nodes: {
      s1: {
        who: "Pak Anton (client CISO)",
        text: "\"Welcome! Start whenever you like, we are all in a hurry. Do you need anything from us?\"",
        choices: [
          { t: "Ask for a signed contract, written authorization and an NDA before touching anything.", next: "s2", score: 25, fb: "Authorization and NDA come first. This is what separates you from a cracker." },
          { t: "Start scanning right away to impress him.", next: "s2b", score: -25, fb: "No authorization means no ethical hacking." }
        ]
      },
      s2: {
        who: "Maya (you, thinking)",
        text: "Paperwork signed. Now the scope: the client lists the head-office network, the customer web app and the warehouse Wi-Fi. Dika asks: \"Can I also test their cloud accounting vendor? It looks easier.\"",
        choices: [
          { t: "No. It is not in scope. Ask Pak Anton to extend scope in writing if needed.", next: "s3", score: 20, fb: "Stay within the agreed testing parameters." },
          { t: "Sure, quickly, nobody will notice.", next: "s3", score: -25, fb: "Out-of-scope testing is unauthorized, however quiet." }
        ]
      },
      s2b: {
        who: "Pak Anton",
        text: "\"Stop! Our monitoring just flagged your scan. Who authorized this?\" Your team scrambles to explain.",
        choices: [
          { t: "Apologize, stop, and restart properly with a contract, NDA and scope.", next: "s2", score: 15, fb: "You recovered, but trust took a hit." },
          { t: "Argue that it was 'only a test'.", next: "endLose", score: -20, fb: "Without permission there is no test." }
        ]
      },
      s3: {
        who: "Dika (junior)",
        text: "\"The web app is slow under load. If I run a denial-of-service flood I can prove the server crashes!\" The scope document says nothing about DoS.",
        choices: [
          { t: "Hold off: DoS is avoided unless explicitly approved. Ask the client first.", next: "s4", score: 20, fb: "DoS needs explicit approval because it can take production down." },
          { t: "Run it at night, with fewer users online.", next: "s4", score: -25, fb: "Still unapproved, and the warehouse Wi-Fi shares that link." }
        ]
      },
      s4: {
        who: "Narrator",
        text: "Testing is finished: you followed the hacking cycle and found weak default passwords and unpatched systems. Time to write the report.",
        choices: [
          { t: "Deliver the findings to Pak Anton only, remind the team of the NDA, and note the limits of the test (scope, time, skills).", next: "endWin", score: 20, fb: "Honest reporting and noting limitations prevents a false sense of security." },
          { t: "Say 'you are now 100% secure'.", next: "endMeh", score: -10, fb: "Complete protection is never guaranteed." },
          { t: "Post a funny screenshot on social media.", next: "endLose", score: -25, fb: "That breaks the NDA." }
        ]
      },
      endWin: { who: "Pak Anton", text: "\"Clear, honest and professional. Please come back next quarter!\" Your tiger team gets the renewal.", end: "win" },
      endMeh: { who: "Narrator", text: "The client is happy until the next incident. The overpromise comes back to bite you.", end: "meh" },
      endLose: { who: "Narrator", text: "The contract is terminated and the industry hears about it. Ethical hacking only works when you stay ethical.", end: "lose" }
    }
  };

  /* ---------------------------------------------------------------- FLOWS */
  D["m02-flow-cycle"] = {
    title: "The five-phase hacking cycle: a story",
    icon: "🔄",
    intro: "Watch an authorized tester (Maya) walk the cycle against Warung Digital Nusantara.",
    w: 760, h: 300,
    nodes: [
      { id: "tester", label: "Maya", icon: "👩‍💻", x: 90, y: 180, sub: "authorized" },
      { id: "osint", label: "Public sources", icon: "📰", x: 330, y: 50, sub: "" },
      { id: "net", label: "Target network", icon: "🌐", x: 330, y: 180, sub: "" },
      { id: "srv", label: "Server", icon: "🖥️", x: 570, y: 180, sub: "" },
      { id: "logs", label: "Logs", icon: "📜", x: 570, y: 50, sub: "" }
    ],
    links: [["tester", "osint"], ["tester", "net"], ["net", "srv"], ["srv", "logs"]],
    start: "Maya has permission, a contract and a scope. Phase 1 begins.",
    xp: 20,
    steps: [
      { from: "tester", to: "osint", label: "whois / news", color: "cyan", note: "<b>1. Reconnaissance (passive).</b> No direct contact with the target: Whois, news releases, public sources." },
      { from: "tester", to: "net", label: "port scan", color: "amber", note: "<b>1. Reconnaissance (active).</b> Direct interaction. It finds open ports and services, but is easier to detect.", set: { net: "ports 22, 80, 443" } },
      { from: "tester", to: "net", label: "vuln scan", color: "amber", note: "<b>2. Vulnerability scanning.</b> Automated checks find known weaknesses; CVSS scores tell her which to look at first.", set: { net: "outdated web server (CVSS high)" }, mark: { net: "warn" } },
      { from: "tester", to: "srv", label: "crack password", color: "red", note: "<b>3. Gaining access.</b> A guessed password opens one account. From there the attacker looks for more rights.", set: { srv: "access gained" }, mark: { srv: "bad" } },
      { from: "tester", to: "srv", label: "backdoor", color: "red", note: "<b>4. Maintaining access.</b> With admin/root, the attacker installs backdoors or Trojans and may run a sniffer.", set: { srv: "persistent foothold" } },
      { from: "tester", to: "logs", label: "edit logs", color: "gray", note: "<b>5. Clearing tracks.</b> Modify or delete logs, hide data with steganography or tunneling.", set: { logs: "evidence erased" }, mark: { logs: "warn" } },
      { note: "Maya is ethical, so she reports every step to the client instead. A real attacker would hide it. Defenders respond with host-based IDS, antivirus and protected logs.", set: { logs: "copy kept for report" }, mark: { logs: "good" } }
    ]
  };

  D["m02-flow-killchain"] = {
    title: "Kill Chain: ransomware in a batik shop",
    icon: "⛓️",
    intro: "An online batik shop, one stage at a time. Where would you have broken the chain?",
    w: 760, h: 300,
    nodes: [
      { id: "att", label: "Attackers", icon: "🦹", x: 90, y: 180, sub: "" },
      { id: "c2", label: "Attacker server", icon: "📡", x: 330, y: 50, sub: "" },
      { id: "emp", label: "Order desk", icon: "👩‍⚕️", x: 330, y: 180, sub: "" },
      { id: "files", label: "Order system", icon: "🏥", x: 590, y: 180, sub: "" }
    ],
    links: [["att", "c2"], ["att", "emp"], ["emp", "files"], ["emp", "c2"]],
    start: "The shop skipped a year of updates, and its mailbox accepts every attachment.",
    xp: 20,
    steps: [
      { from: "att", to: "files", label: "research", color: "cyan", note: "<b>1. Reconnaissance.</b> They read the shop's site and find the address of the order desk." },
      { note: "<b>2. Weaponization.</b> They hide ransomware in a file that looks like an order.", set: { att: "ransomware built" } },
      { from: "att", to: "emp", label: "phishing email", color: "amber", note: "<b>3. Delivery.</b> The 'order' arrives by email on a busy Friday." },
      { from: "emp", to: "files", label: "exploit", color: "red", note: "<b>4. Exploitation.</b> The order desk opens the file, and it uses a hole that an update had closed long ago.", mark: { emp: "warn" } },
      { note: "<b>5. Installation.</b> The ransomware settles in and starts to lock the order files.", set: { files: "files encrypted" }, mark: { files: "bad" } },
      { from: "emp", to: "c2", label: "call home", color: "purple", note: "<b>6. Command and Control.</b> It reports to the attackers' server and fetches the key." },
      { from: "c2", to: "files", label: "pay or else", color: "red", note: "<b>7. Actions on objectives.</b> A note on the screen asks for money. A proposed extra stage is <b>Monetization</b>.", set: { files: "RANSOM DEMANDED" } },
      { note: "Break the chain early: email protection at Delivery, patching at Exploitation, endpoint monitoring at Installation, blocking outbound calls at C2." }
    ]
  };

  /* ------------------------------------------------------------ GLOSSARY */
  G.push(
    { t: "Hacking", d: "Finding and exploiting weaknesses in systems, networks or devices to gain unauthorized access.", g: "M02" },
    { t: "Ethical hacking", d: "Using hacking skills with the owner's explicit permission to find and report weaknesses.", g: "M02" },
    { t: "Black hat / cracker", d: "Hacker who acts illegally for personal gain.", g: "M02" },
    { t: "White hat", d: "Penetration tester acting legally under agreements and with the owner's consent.", g: "M02" },
    { t: "Gray hat", d: "Sometimes offensive, sometimes defensive; may help vendors improve products.", g: "M02" },
    { t: "Suicide hacker", d: "Attacker who disrupts critical infrastructure for a cause and does not fear punishment.", g: "M02" },
    { t: "Script kiddie", d: "Unskilled attacker who runs existing tools, preferring quantity over quality.", g: "M02" },
    { t: "Hacktivist", d: "Hacks to promote a social or political cause.", g: "M02" },
    { t: "Tiger Team", d: "A team of ethical hackers doing penetration tests and audits.", g: "M02" },
    { t: "NDA", d: "Non-Disclosure Agreement: keeps the client's findings and data confidential.", g: "M02" },
    { t: "Passive vs active recon", d: "Passive gathers info without touching the target; active interacts directly and is easier to detect.", g: "M02" },
    { t: "Enumeration", d: "Asking the services of a target for details such as account names and shared folders.", g: "M02" },
    { t: "CVSS", d: "Common Vulnerability Scoring System, used to rank vulnerabilities by severity.", g: "M02" },
    { t: "Steganography", d: "Hiding data inside images or audio.", g: "M02" },
    { t: "Tunneling", d: "Encapsulating one protocol inside another to hide traffic.", g: "M02" },
    { t: "TTPs", d: "Tactics, Techniques and Procedures: how attackers operate in stages, by methods, in specific steps.", g: "M02" },
    { t: "IoC", d: "Indicator of Compromise: a clue or artifact showing an intrusion. Types: atomic, computed, behavioral.", g: "M02" },
    { t: "STIX / TAXII", d: "Standards to describe and share indicators and threat intelligence.", g: "M02" },
    { t: "Cyber Kill Chain", d: "Lockheed Martin's seven stages from reconnaissance to actions on objectives.", g: "M02" },
    { t: "Weaponization", d: "Kill Chain stage where an exploit and a backdoor are bundled into a payload.", g: "M02" },
    { t: "MITRE ATT&CK", d: "Knowledge base of attacker tactics (columns) and techniques (cells) from real-world observation.", g: "M02" },
    { t: "Web shell", d: "A malicious script on a web server giving remote control; found in access and error logs.", g: "M02" },
    { t: "DNS tunneling", d: "Smuggling data inside DNS requests; found by analyzing DNS traffic and payloads.", g: "M02" }
  );

  F.push({ code: "EHE{white_hat_with_a_signed_permission_slip}", m: "m02", title: "Count Zero-Hat's loot", hint: "Beat the Module 02 boss" });
  F.push({ code: "EHE{tiger_team_stayed_in_scope}", m: "m02", title: "Tiger team pass", hint: "Win the Day One mission in Module 02" });
})();
