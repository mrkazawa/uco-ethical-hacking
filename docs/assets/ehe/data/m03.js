/* Module 03 — Malware Threats and Countermeasures : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------------------------------------------------------- BOSS */
  D["m03-quiz"] = {
    title: "Boss fight: Patient Zero",
    boss: "Patient Zero 🦠",
    bossIcon: "🦠",
    xp: 120,
    pick: 10,
    hearts: 4,
    flag: "EHE{dropper_dropped_and_payload_denied}",
    questions: [
      { q: "What is <b>malware</b>?", a: ["Software intentionally designed to harm a computer, server, client or network", "Any software that has bugs", "Software without a license", "Unpatched operating-system code"], why: "The key word is intentionally: malware is built to do harm." },
      { q: "Which malware component has the malware packed inside, so it downloads nothing?", a: ["Dropper", "Downloader", "Injector", "Packer"], why: "A dropper has the malware embedded; a downloader fetches it from the internet." },
      { q: "Which component is a Trojan that fetches and installs more malware from the internet?", a: ["Downloader", "Dropper", "Crypter", "Obfuscator"], why: "Downloader = fetches; dropper = already carries." },
      { q: "Which component encrypts or obfuscates malware to evade antivirus and signature detection?", a: ["Crypter", "Injector", "Payload", "Exploit"], why: "Crypters help malware slip past signature-based scanners." },
      { q: "What does <b>UPX</b> stand for, and what component is it an example of?", a: ["Ultimate Packer for Executables; a packer", "Universal Payload Exchange; an injector", "Unified Protocol Extender; a crypter", "Ultimate Payload for Exploits; a dropper"], why: "Packers compress and/or encrypt an executable." },
      { q: "Which component hides harmful code inside a program that is already running?", a: ["Injector", "Packer", "Downloader", "Obfuscator"], why: "For example, a harmful DLL loaded into the browser." },
      { q: "Which component is the core part that performs the malicious activity?", a: ["Payload", "Crypter", "Packer", "Dropper"], why: "Everything else delivers or hides the payload." },
      { q: "Which file-sharing ports does the book list as malware entry points?", a: ["NetBIOS 137-139, FTP 21, SMB 445", "HTTP 80, HTTPS 443, DNS 53", "SSH 22, Telnet 23, SMTP 25", "RDP 3389, SNMP 161, LDAP 389"], why: "File sharing services expose these ports for network propagation." },
      { q: "Which early-2000s worm infected adjacent IP addresses in sequence?", a: ["Blaster", "SQL Slammer", "Mirai", "NoaBot"], why: "Blaster is the book's example of network propagation." },
      { q: "Which web distribution technique uses keyword stuffing and doorway pages?", a: ["Black-hat SEO", "Malvertising", "Clickjacking", "Drive-by downloads"], why: "Black-hat SEO pushes malicious pages up the search results." },
      { q: "Which header-based defense helps against clickjacking?", a: ["Content Security Policy (CSP) headers", "HSTS only", "X-Powered-By", "Server banners"], why: "Clickjacking hides invisible buttons over legitimate pages." },
      { q: "Malware installed just by loading a compromised page is called?", a: ["Drive-by download", "Spear-phishing", "Clickjacking", "Dropper"], why: "No click on a download link is needed." },
      { q: "Do Trojans self-replicate?", a: ["No; they rely on social engineering", "Yes, like worms", "Yes, like viruses", "Only on USB drives"], why: "That is what separates Trojans from viruses and worms." },
      { q: "Trojans run with whose privileges?", a: ["The user who executed them", "Always SYSTEM", "Always root", "None"], why: "So limiting user privileges limits the damage." },
      { q: "Which Trojan type bypasses authentication and is installed without the user's knowledge (for example Poison Ivy)?", a: ["Backdoor Trojan", "RAT", "Rootkit Trojan", "Defacement Trojan"], why: "Backdoor Trojans bypass authentication, IDS and firewalls." },
      { q: "Zeus and Dridex are examples of which Trojan type?", a: ["E-banking Trojan", "Point-of-sale Trojan", "Mobile Trojan", "Botnet Trojan"], why: "E-banking Trojans intercept account information before it is encrypted." },
      { q: "Alina is an example of which Trojan type?", a: ["Point-of-sale Trojan", "E-banking Trojan", "IoT Trojan", "Destructive Trojan"], why: "POS Trojans scrape card data from memory at card readers." },
      { q: "Shamoon is an example of which Trojan type?", a: ["Destructive Trojan", "Security software disabler", "Botnet Trojan", "RAT"], why: "It destroys data rather than stealing it." },
      { q: "Mirai is a notorious...?", a: ["Botnet Trojan targeting IoT devices", "Rootkit Trojan", "E-banking Trojan", "Macro virus"], why: "Mirai turned cameras and routers into zombies." },
      { q: "Which port is associated with the Back Orifice Trojan in the book?", a: ["31337-38", "12345-46", "27374", "5000"], why: "NetBus uses 12345-46; SubSeven uses 27374 and others." },
      { q: "Unlike worms, viruses need what to spread?", a: ["User interaction, such as an infected file being shared", "Open ports only", "An internet connection only", "Root privileges"], why: "Worms spread by themselves, with no human action." },
      { q: "How many stages does the virus lifecycle have, and which is first?", a: ["Six; Design", "Five; Replication", "Seven; Launch", "Four; Detection"], why: "Design, Replication, Launch, Detection, Incorporation, Execution of the damage routine." },
      { q: "Which virus targets the MBR and loads before the operating system?", a: ["Boot sector virus", "File infector", "Macro virus", "Cluster virus"], why: "The CIH 'Chernobyl' virus is a boot-sector example." },
      { q: "On which date did the CIH 'Chernobyl' virus trigger in the book?", a: ["April 26", "Friday the 13th", "December 25", "January 1"], why: "It is a classic time bomb." },
      { q: "VBS.LoveLetter (ILOVEYOU) is an example of which virus type?", a: ["File extension virus", "Armored virus", "Shell virus", "Stealth virus"], why: "It abuses double file extensions, like BAD.TXT.VBS." },
      { q: "Which virus type fills unused space inside a file so its size does not change (e.g. Lehigh)?", a: ["Cavity (overwriting) virus", "Add-on virus", "Intrusive virus", "Sparse infector"], why: "No size change means it is harder to notice." },
      { q: "How does a polymorphic virus differ from a metamorphic one?", a: ["Polymorphic changes its code structure with each copy; metamorphic rewrites its code entirely and is more advanced", "They are identical", "Polymorphic only deletes files", "Metamorphic only encrypts payloads"], why: "Both defeat simple signature matching, metamorphic more so." },
      { q: "What does <b>TSR</b> stand for in virus types?", a: ["Terminate-and-Stay-Resident", "Trojan-Spyware-Rootkit", "Targeted Stealth Replicator", "Trigger-Start-Run"], why: "A TSR virus stays in RAM after its host program ends." },
      { q: "Which two algorithms does ransomware commonly use for encryption (per the book)?", a: ["AES or RSA", "DES or MD5", "Blowfish only", "ROT13"], why: "LockBit specifically uses AES-256 for files and RSA-2048 for the AES key." },
      { q: "What does <b>double extortion</b> mean?", a: ["Encrypting files and threatening to leak stolen data", "Demanding two ransoms", "Encrypting twice", "Locking the device only"], why: "Triple extortion adds DDoS threats on top." },
      { q: "Which ransomware type locks the device without encrypting files?", a: ["Locker ransomware (e.g. Reveton, WinLock)", "Crypto ransomware", "Leakware", "RaaS"], why: "Crypto ransomware encrypts files instead." },
      { q: "LockBit operates under which business model?", a: ["Ransomware-as-a-Service (RaaS)", "Wiper-as-a-Service", "Adware-as-a-Service", "Botnet-as-a-Service"], why: "Developers lease it to affiliates and share the profits." },
      { q: "In February 2024, how many LockBit servers did law enforcement seize?", a: ["Over 30", "Over 5", "Over 100", "Exactly 2"], why: "A multi-country operation (US, UK, Germany, Australia), yet the group kept evolving." },
      { q: "Which is the correct four-step worm process?", a: ["Exploitation, Replication, Payload execution, Propagation", "Delivery, Execution, Persistence, Exfiltration", "Scan, Infect, Hide, Destroy", "Download, Install, Run, Spread"], why: "Then the cycle repeats on new hosts." },
      { q: "Which worm used the EternalBlue exploit and the DoublePulsar backdoor?", a: ["Beapy", "NoaBot", "P2PInfect", "Bondat"], why: "Beapy also mined Monero." },
      { q: "P2PInfect spreads by exploiting what?", a: ["Weak SSH passwords", "SMB signing", "Open RDP", "Weak Wi-Fi keys"], why: "NoaBot targets Linux and leverages the Mirai framework." },
      { q: "Which rootkit type survives an OS reinstall by infecting the MBR or UEFI?", a: ["Bootkit", "User-mode rootkit", "Memory rootkit", "Kernel-mode rootkit"], why: "Alureon TDL-4 and TrickBoot are examples." },
      { q: "Which rootkit type is easier to detect than kernel-mode ones?", a: ["User-mode rootkit", "Hypervisor rootkit", "Firmware rootkit", "Bootkit"], why: "Kernel and firmware levels are deeper and harder to see." },
      { q: "Blue Pill and SubVirt are which rootkit type?", a: ["Hypervisor rootkits", "Firmware rootkits", "Memory rootkits", "User-mode rootkits"], why: "LoJax and MoonBounce are firmware rootkits." },
      { q: "A memory (RAM) rootkit disappears when?", a: ["The system reboots", "An antivirus scan runs", "Only when the OS is reinstalled", "Never"], why: "RAM is volatile." },
      { q: "Which are the five PUA types in the book?", a: ["Adware, Torrent, Marketing, Cryptomining, Dialers", "Adware, Ransomware, Worms, Rootkits, Wipers", "Spyware, Keylogger, Botnet, Wiper, Fileless", "Adware, Trojan, Virus, Worm, Dialer"], why: "Dialers make unauthorized phone calls that can run up bills." },
      { q: "Adware that collects data without permission becomes what?", a: ["Spyware", "Ransomware", "Grayware", "Scareware"], why: "Legitimate adware asks for permission first." },
      { q: "Why can a keylogger capture data even over an encrypted connection?", a: ["It logs keystrokes before they are encrypted", "It breaks TLS", "It uses ARP poisoning", "It decrypts with stolen keys"], why: "It sits at the keyboard, before encryption happens." },
      { q: "Which countermeasure helps against keyloggers when typing a password?", a: ["An on-screen keyboard or password-manager auto-fill", "Caps lock", "Typing slowly", "Using shorter passwords"], why: "No physical keystrokes means nothing to log (for hardware and many software loggers)." },
      { q: "In a botnet, what are the infected machines called and who controls them?", a: ["Bots or zombies; the botmaster (bot herder)", "Drones; the sysadmin", "Agents; the root user", "Nodes; the operator"], why: "They connect to the command-and-control center and wait for orders." },
      { q: "A botnet attack on IRC chat networks is also called?", a: ["Clone attacks", "Replay attacks", "Hollow attacks", "Smurf attacks"], why: "Botnets have ten uses in the book, from DDoS to click fraud." },
      { q: "What are the four reasons for wiper malware in the book?", a: ["Financial gain, destruction of evidence, sabotage, cyberwarfare", "Espionage, advertising, mining, phishing", "Mining, spam, botnet, ransom", "Persistence, privilege escalation, lateral movement, exfiltration"], why: "Wipers can also pose as ransomware, with decryption keys that do not exist." },
      { q: "What does <b>LOL</b> mean for fileless malware?", a: ["Living-off-the-land: using tools already installed", "Loss of logs", "Layers of landing", "Low-observable logic"], why: "It abuses PowerShell, WMI and other native tools." },
      { q: "Where does fileless malware primarily reside?", a: ["In RAM (volatile memory)", "In the boot sector", "In hard-drive files", "On USB drives"], why: "That is why it is also called non-malware." },
      { q: "Which two native tools should you disable when unused to hinder fileless malware?", a: ["PowerShell and WMI", "Windows Update and Defender", "Task Scheduler and Paint", "Notepad and Calculator"], why: "Also restrict admin tools with Group Policy or AppLocker and disable macros." },
      { q: "Which free tool does the book name from McAfee for removing malware?", a: ["McAfee Malware Cleaner (MMC)", "AVG Cleaner", "McAfee LiveSafe", "WebAdvisor"], why: "AVG AntiVirus is the other tool the book covers." },
      { q: "In Windows 11, where does the book say to turn off AutoRun for removable media?", a: ["Settings > Bluetooth & Devices > AutoPlay", "Control Panel > System", "Settings > Privacy", "Registry only"], why: "AutoRun on USB drives is a classic infection path." }
    ]
  };

  /* ------------------------------------------------------------ CLASSIFY */
  D["m03-taxonomy"] = {
    title: "Malware taxonomy: who's who",
    icon: "🧬",
    prompt: "Match each behavior with the malware family.",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "virus", label: "Virus", icon: "🧫", desc: "" },
      { id: "worm", label: "Worm", icon: "🪱", desc: "" },
      { id: "trojan", label: "Trojan", icon: "🐴", desc: "" },
      { id: "rootkit", label: "Rootkit", icon: "👻", desc: "" },
      { id: "fileless", label: "Fileless", icon: "🌫️", desc: "" }
    ],
    items: [
      { t: "Attaches itself to a normal program and travels when someone passes that file on", b: "virus", why: "Viruses need user interaction to propagate." },
      { t: "Embeds in .EXE, .COM or .SYS files and may stay dormant until triggered", b: "virus", why: "Viruses infect host files." },
      { t: "Standalone program that spreads across networks with no human action", b: "worm", why: "Worms self-replicate autonomously." },
      { t: "Exploits an OS or application vulnerability and eats bandwidth, memory and CPU", b: "worm", why: "Worm vs virus: worms exploit vulnerabilities and consume resources." },
      { t: "Looks like useful software, does not self-replicate and relies on social engineering", b: "trojan", why: "Named after the wooden horse; relies on being installed by the user." },
      { t: "Runs with the privileges of whoever launched it, disguised as something legitimate", b: "trojan", why: "Trojans run with the user's privileges." },
      { t: "Hides itself and other malware, even in the kernel, bootloader or firmware", b: "rootkit", why: "Stealth and persistence are its main goals." },
      { t: "Survives an OS reinstall by infecting the MBR or UEFI", b: "rootkit", why: "That is a bootkit, a rootkit type." },
      { t: "Lives in RAM and abuses PowerShell and WMI", b: "fileless", why: "Living off the land leaves no files on disk." },
      { t: "Leaves almost no file on disk, using tools already on the system", b: "fileless", why: "Stealth, LOL and trustworthiness are its advantages." }
    ]
  };

  D["m03-components"] = {
    title: "Malware parts bin",
    icon: "🧩",
    prompt: "Every attack chain is built from parts. Which part is it?",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "dropper", label: "Dropper", icon: "📦", desc: "" },
      { id: "downloader", label: "Downloader", icon: "📥", desc: "" },
      { id: "exploit", label: "Exploit", icon: "🔓", desc: "" },
      { id: "injector", label: "Injector", icon: "💉", desc: "" },
      { id: "payload", label: "Payload", icon: "💣", desc: "" }
    ],
    items: [
      { t: "A carrier with the malware already embedded, no download needed", b: "dropper", why: "Key difference: a dropper does not fetch anything." },
      { t: "Unpacks and installs the malware it brought along", b: "dropper", why: "It contains the malware." },
      { t: "A small Trojan that fetches and installs more malware from the internet", b: "downloader", why: "Downloaders pull the next stage online." },
      { t: "Stays tiny and quiet, then contacts a server to get the real malware", b: "downloader", why: "That is how downloaders stay small." },
      { t: "Code written to use one particular weakness", b: "exploit", why: "Exploits abuse weaknesses." },
      { t: "Remote code that abuses a flaw in a network service", b: "exploit", why: "Remote exploits attack over the network." },
      { t: "Inserts a malicious DLL into the memory of the user's browser", b: "injector", why: "Injectors place code in legitimate processes." },
      { t: "Runs inside a trusted process so it looks harmless", b: "injector", why: "Code injection into legitimate processes." },
      { t: "The core component that performs the actual malicious activity", b: "payload", why: "Everything else delivers or hides it." },
      { t: "The part that encrypts files or steals the credentials", b: "payload", why: "It does the damage." }
    ]
  };

  D["m03-counter"] = {
    title: "Countermeasure matcher",
    icon: "🛡️",
    prompt: "Match each defense to the threat it is mainly meant to stop.",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "keylogger", label: "Keylogger", icon: "⌨️", desc: "" },
      { id: "rootkit", label: "Rootkit", icon: "👻", desc: "" },
      { id: "fileless", label: "Fileless", icon: "🌫️", desc: "" },
      { id: "wiper", label: "Wiper", icon: "🧹", desc: "" },
      { id: "pua", label: "PUA / adware", icon: "📢", desc: "" }
    ],
    items: [
      { t: "Keystroke-interference software that adds random characters", b: "keylogger", why: "A keylogger countermeasure." },
      { t: "Use the on-screen keyboard or password-manager auto-fill", b: "keylogger", why: "Avoids typing sensitive data on the keyboard." },
      { t: "Kernel memory dump analysis", b: "rootkit", why: "The book's rootkit detection technique." },
      { t: "Reinstall the OS from trusted media after backing up", b: "rootkit", why: "Rootkits are hard to clean otherwise." },
      { t: "Switch off PowerShell and WMI where nobody uses them", b: "fileless", why: "Fileless malware abuses native tools." },
      { t: "Restrict admin tools with Group Policy or AppLocker", b: "fileless", why: "Application control limits living off the land." },
      { t: "Keep offline backups", b: "wiper", why: "A wiper destroys data; offline copies survive." },
      { t: "Network segmentation and a tested incident response plan", b: "wiper", why: "Limits spread and speeds recovery." },
      { t: "Choose custom installation instead of express or recommended", b: "pua", why: "Lets you uncheck bundled extras." },
      { t: "Read the EULA and enable PUA detection", b: "pua", why: "PUAs hide in misleading license agreements." }
    ]
  };

  D["m03-ransom-types"] = {
    title: "Ransomware flavors",
    icon: "🔒",
    prompt: "Which type of ransomware is described?",
    cols: 5, xp: 60, pass: 0.8,
    buckets: [
      { id: "crypto", label: "Crypto", icon: "🔐", desc: "" },
      { id: "locker", label: "Locker", icon: "🚫", desc: "" },
      { id: "double", label: "Double extortion", icon: "✌️", desc: "" },
      { id: "triple", label: "Triple extortion", icon: "🔱", desc: "" },
      { id: "raas", label: "RaaS", icon: "🏪", desc: "" }
    ],
    items: [
      { t: "Scrambles your files and sells you the key", b: "crypto", why: "Crypto ransomware encrypts files." },
      { t: "Encrypts the files on a hospital server and demands payment for decryption", b: "crypto", why: "Straightforward encryption extortion." },
      { t: "Locks you out of the device without encrypting your files", b: "locker", why: "Locker ransomware (e.g. Reveton, WinLock)." },
      { t: "Screen is frozen with a fake police warning, but files are untouched", b: "locker", why: "Locking, not encrypting." },
      { t: "Encrypts files and also steals data, threatening to publish it", b: "double", why: "Encrypt plus leak threat." },
      { t: "Pay up, or we leak your stolen data AND you cannot unlock your files", b: "double", why: "Two levers of pressure." },
      { t: "Adds a DDoS threat on top of encryption and a leak threat", b: "triple", why: "Triple extortion adds DDoS." },
      { t: "Crippling your website with a flood unless you pay, in addition to leaking and encryption", b: "triple", why: "Three pressures." },
      { t: "Developers lease it to affiliates who share the profits", b: "raas", why: "Ransomware-as-a-Service, as with LockBit." },
      { t: "A subscription-style criminal 'product' with a profit split", b: "raas", why: "RaaS lowers the skill needed to attack." }
    ]
  };

  /* --------------------------------------------------------------- ORDER */
  D["m03-lifecycle"] = {
    title: "Virus lifecycle",
    icon: "🦠",
    prompt: "Order the six stages of a virus's life.",
    xp: 50,
    items: [
      "Design",
      "Replication",
      "Launch",
      "Detection",
      "Incorporation",
      "Execution of the damage routine"
    ],
    notes: [
      "The author builds the virus.",
      "It spreads to other systems.",
      "It is activated and starts to act.",
      "It is identified as a threat.",
      "AV developers add defenses to their products.",
      "The update reaches the users, and the virus is gone."
    ]
  };

  D["m03-ransom-steps"] = {
    title: "Ransomware, step by step",
    icon: "🔒",
    prompt: "Order the five steps of how ransomware works.",
    xp: 50,
    items: [
      "Initial infection",
      "Execution and encryption",
      "Ransom note",
      "Double extortion (optional)",
      "Payment and possible decryption"
    ],
    notes: [
      "Phishing, exploit kits, malicious sites or RDP attacks.",
      "AES or RSA scramble the files; extensions like .locked appear.",
      "Demand in Bitcoin, Monero or another cryptocurrency.",
      "Stolen data is threatened with exposure.",
      "Victim may pay, and decryption is only possible, not guaranteed."
    ]
  };

  D["m03-worm-steps"] = {
    title: "How a worm works",
    icon: "🪱",
    prompt: "Order the four steps of a worm's cycle.",
    xp: 40,
    items: [
      "Exploitation",
      "Replication",
      "Payload execution",
      "Propagation"
    ],
    notes: [
      "It exploits a vulnerability on the host.",
      "It copies itself.",
      "It runs its malicious payload.",
      "It spreads to new hosts and the cycle repeats."
    ]
  };

  /* ------------------------------------------------------------ SCENARIO */
  D["m03-scenario"] = {
    title: "Mission: A Messy Monday at PT Kopi Senja",
    icon: "☕",
    intro: "You are Pak Rudi, sysadmin of a coffee-export company. Alice in accounting is about to have a long day.",
    meter: "Company safety",
    xp: 80,
    flag: "EHE{invoice_pdf_exe_was_not_an_invoice}",
    start: "s1",
    nodes: {
      s1: {
        who: "Alice (Accounting)",
        text: "\"Pak Rudi, my colleague Bob just sent me a file on Telegram, but his message sounds odd. Is it safe to open?\" This is the book's Alice and Bob case: a trusted contact can be compromised.",
        choices: [
          { t: "Tell her to confirm with Bob through another channel first, and scan the file.", next: "s2", score: 20, fb: "A compromised account can send you a Trojan disguised as a normal file." },
          { t: "Say it is from Bob, so it must be fine.", next: "s2b", score: -25, fb: "Trust in the sender is exactly what the attacker abuses." }
        ]
      },
      s2: {
        who: "Alice",
        text: "Later, an email from a 'reputable supplier' arrives with an attachment called <code>Invoice.pdf.exe</code>.",
        choices: [
          { t: "Do not open it: a double extension is a red flag. Report it and let the mail filter learn.", next: "s3", score: 20, fb: "Leave a file with a double extension, such as invoice.pdf.exe, closed." },
          { t: "Open it, it says invoice after all.", next: "s2b", score: -25, fb: "The real extension is .exe: a program, not a PDF." }
        ]
      },
      s2b: {
        who: "Narrator",
        text: "Alice's PC starts acting up: her antivirus is switched off, Task Manager will not open and the wallpaper changed. These are typical Trojan indicators.",
        choices: [
          { t: "Disconnect the PC from the network at once and start incident response.", next: "s3", score: 15, fb: "Containing the machine limits spread." },
          { t: "Tell Alice to keep working, probably a glitch.", next: "s3", score: -20, fb: "Ignoring indicators gives malware time to move." }
        ]
      },
      s3: {
        who: "Pak Rudi (you)",
        text: "Whatever happened today, the board asks: what protects us if ransomware ever hits the file server?",
        choices: [
          { t: "Offline backups, patching, email filtering and network segmentation.", next: "s4", score: 25, fb: "Layered countermeasures: backups survive wipers and ransomware." },
          { t: "Rely on antivirus signatures alone.", next: "s4", score: -15, fb: "Crypters, packers and polymorphic code evade signatures." }
        ]
      },
      s4: {
        who: "Narrator",
        text: "A week later, a ransom note appears on one old PC: files locked, demand in cryptocurrency, plus a threat to leak stolen data.",
        choices: [
          { t: "Isolate it, restore from offline backups, and invoke the incident response plan.", next: "endWin", score: 20, fb: "Prepared teams recover without paying." },
          { t: "Pay and hope for the best.", next: "endMeh", score: -10, fb: "Payment only gives a chance of decryption, and funds the criminals." },
          { t: "Ignore it and shut the office.", next: "endLose", score: -25, fb: "No plan, no backups, no control." }
        ]
      },
      endWin: { who: "Pak Rudi", text: "The affected PC is rebuilt, the backups restore everything and the board approves your security budget. Alice proudly forwards you her next suspicious email.", end: "win" },
      endMeh: { who: "Narrator", text: "Some files return, but the stolen data appears online anyway.", end: "meh" },
      endLose: { who: "Narrator", text: "Operations stop for days and PT Kopi Senja loses customers.", end: "lose" }
    }
  };

  /* ---------------------------------------------------------------- FLOWS */
  D["m03-flow-dropper"] = {
    title: "How a Trojan dropper or downloader installs",
    icon: "📦",
    intro: "Same goal, two delivery styles. Flip between the tabs.",
    w: 760, h: 300,
    nodes: [
      { id: "att", label: "Attacker", icon: "🦹", x: 90, y: 180, sub: "" },
      { id: "pc", label: "Victim PC", icon: "💻", x: 330, y: 180, sub: "" },
      { id: "srv", label: "Malware server", icon: "🗄️", x: 330, y: 50, sub: "" },
      { id: "c2", label: "C2 server", icon: "📡", x: 600, y: 180, sub: "" }
    ],
    links: [["att", "pc"], ["pc", "srv"], ["pc", "c2"], ["att", "c2"]],
    start: "A fake 'free game' installer lands on a student's laptop.",
    xp: 20,
    variants: [
      {
        name: "Dropper",
        start: "The malware is already inside the file.",
        steps: [
          { from: "att", to: "pc", label: "free_game.exe", color: "amber", note: "The user is tricked into running it. Trojans rely on <b>social engineering</b> and run with the user's privileges.", set: { att: "dropper contains malware" } },
          { note: "The <b>dropper</b> carries the malware inside it. It does not need to fetch anything.", set: { pc: "unpacking embedded malware" }, mark: { pc: "warn" } },
          { note: "An <b>injector</b> places code into a legitimate process. A crypter or packer may hide it from antivirus.", set: { pc: "code in trusted process" } },
          { note: "The <b>payload</b> runs: stealing data, logging keys or installing more malware.", mark: { pc: "bad" }, set: { pc: "payload running" } },
          { from: "pc", to: "c2", label: "check-in", color: "purple", note: "The infected PC contacts the attackers' <b>command and control</b> server and waits for orders.", set: { c2: "bot registered" } }
        ]
      },
      {
        name: "Downloader",
        start: "A tiny program that fetches the real malware.",
        steps: [
          { from: "att", to: "pc", label: "free_game.exe", color: "amber", note: "The user runs what looks like a game installer. It is just a small <b>downloader</b>.", set: { att: "downloader only" } },
          { from: "pc", to: "srv", label: "get more", color: "red", note: "The downloader <b>fetches and installs additional malware from the internet</b>.", mark: { pc: "warn" } },
          { from: "srv", to: "pc", label: "malware.bin", color: "red", note: "The real malware arrives. Antivirus saw only a harmless-looking stub.", set: { pc: "malware installed" } },
          { note: "The <b>payload</b> executes: the actual harm happens now.", mark: { pc: "bad" }, set: { pc: "payload running" } },
          { from: "pc", to: "c2", label: "check-in", color: "purple", note: "Then it calls home to the C2 server.", set: { c2: "bot registered" } }
        ]
      }
    ]
  };

  D["m03-flow-ransom"] = {
    title: "Ransomware lifecycle (LockBit style)",
    icon: "🔒",
    intro: "From a phishing email to a ransom note, and where backups save the day.",
    w: 760, h: 300,
    nodes: [
      { id: "att", label: "Attacker (RaaS)", icon: "🦹", x: 330, y: 50, sub: "" },
      { id: "pc", label: "Employee PC", icon: "💻", x: 90, y: 180, sub: "" },
      { id: "db", label: "File/DB server", icon: "🗃️", x: 330, y: 180, sub: "" },
      { id: "bak", label: "Backup server", icon: "💾", x: 580, y: 180, sub: "offline copy exists" }
    ],
    links: [["att", "pc"], ["pc", "db"], ["db", "bak"], ["att", "db"]],
    start: "A busy employee, a convincing email, and an expensive Monday.",
    xp: 20,
    steps: [
      { from: "att", to: "pc", label: "phishing", color: "amber", note: "<b>1. Initial infection.</b> Phishing, exploit kits, malicious sites or RDP attacks.", mark: { pc: "warn" } },
      { from: "pc", to: "db", label: "move sideways", color: "red", note: "The malware moves laterally to databases and servers.", set: { db: "reached" } },
      { note: "<b>2. Execution and encryption.</b> LockBit encrypts files with AES-256, and the AES key is protected with RSA-2048.", set: { db: "files encrypted (.locked)" }, mark: { db: "bad" } },
      { from: "db", to: "att", label: "stolen data", color: "purple", note: "<b>4. Double extortion.</b> Data is exfiltrated, so the attackers can also threaten to leak it." },
      { from: "att", to: "pc", label: "ransom note", color: "red", note: "<b>3. Ransom note.</b> A text note demands Bitcoin, Monero or another cryptocurrency." },
      { note: "<b>5. Payment and possible decryption.</b> Paying might or might not give a working decryptor. An <b>offline backup</b> is the best way out.", set: { bak: "restore from offline copy" }, mark: { bak: "good" } }
    ]
  };

  D["m03-flow-botnet"] = {
    title: "Botnet command and control",
    icon: "🤖",
    intro: "How one infected machine becomes an army of zombies, then floods a target.",
    w: 760, h: 320,
    nodes: [
      { id: "att", label: "Botmaster", icon: "🦹", x: 80, y: 170, sub: "" },
      { id: "cc", label: "C&C center", icon: "📡", x: 280, y: 170, sub: "" },
      { id: "b1", label: "Bot 1", icon: "🧟", x: 480, y: 60, sub: "" },
      { id: "b2", label: "Bot 2", icon: "🧟", x: 480, y: 270, sub: "" },
      { id: "tgt", label: "Target server", icon: "🖥️", x: 680, y: 170, sub: "" }
    ],
    links: [["att", "cc"], ["cc", "b1"], ["cc", "b2"], ["b1", "tgt"], ["b2", "tgt"]],
    start: "The botmaster prepares a botnet.",
    xp: 20,
    steps: [
      { note: "First comes a server to give orders from: the <b>command-and-control (C&C) center</b>.", set: { cc: "online" } },
      { from: "cc", to: "b1", label: "infect", color: "red", note: "A first machine is infected, for example through a Trojan.", mark: { b1: "bad" }, set: { b1: "zombie" } },
      { from: "b1", to: "b2", label: "spread", color: "red", note: "That machine is used to infect others.", mark: { b2: "bad" }, set: { b2: "zombie" } },
      { from: "b1", to: "cc", label: "I'm in", color: "purple", note: "Every infected device reports to that server and <b>stays quiet until an order comes</b>." },
      { from: "att", to: "cc", label: "attack!", color: "amber", note: "The botmaster (bot herder) gives the order.", set: { att: "orders issued" } },
      { from: "b1", to: "tgt", label: "flood", color: "red", note: "The bots flood the target, a <b>DDoS</b>. Botnets are also used for spam, click fraud, keylogging and spreading malware.", mark: { tgt: "warn" } },
      { from: "b2", to: "tgt", label: "flood", color: "red", note: "Thousands of requests from many machines overwhelm the server.", mark: { tgt: "bad" }, set: { tgt: "DOWN" } }
    ]
  };

  /* ------------------------------------------------------------ GLOSSARY */
  G.push(
    { t: "Malware", d: "Software intentionally designed to harm a computer, server, client or network.", g: "M03" },
    { t: "Crypter", d: "Encrypts or obfuscates malware so antivirus signatures do not match.", g: "M03" },
    { t: "Dropper vs downloader", d: "A dropper carries its malware inside; a downloader fetches it from the internet.", g: "M03" },
    { t: "Injector", d: "Hides harmful code inside a normal program that is running.", g: "M03" },
    { t: "Packer (UPX)", d: "Packs or encrypts a program file so scanners recognise it less easily. UPX is a well-known packer.", g: "M03" },
    { t: "Payload", d: "The component that performs the actual malicious activity.", g: "M03" },
    { t: "Trojan", d: "Malware disguised as legitimate software. It does not self-replicate and relies on social engineering.", g: "M03" },
    { t: "RAT", d: "Remote Access Trojan: gives the attacker remote control, with a server component listening on a port.", g: "M03" },
    { t: "Virus", d: "Self-replicating code inserted into legitimate programs, needing user action to spread.", g: "M03" },
    { t: "Polymorphic vs metamorphic", d: "Polymorphic changes its code structure each copy; metamorphic rewrites its code entirely.", g: "M03" },
    { t: "Boot sector virus", d: "Infects the MBR or boot sector so it loads before the OS.", g: "M03" },
    { t: "Ransomware", d: "Encrypts files or locks a system and demands payment, usually in cryptocurrency.", g: "M03" },
    { t: "Double / triple extortion", d: "Encrypt plus a threat to leak data; triple extortion adds DDoS.", g: "M03" },
    { t: "RaaS", d: "Ransomware-as-a-Service: developers lease ransomware to affiliates and share profits.", g: "M03" },
    { t: "Worm", d: "Malware that needs no host file and no click: it finds the next machine and copies itself there.", g: "M03" },
    { t: "Rootkit", d: "Stealth malware that hides itself and other malware. Types: kernel, user mode, bootkit, firmware, memory, hypervisor.", g: "M03" },
    { t: "Bootkit", d: "A rootkit in the MBR or UEFI that survives an OS reinstall.", g: "M03" },
    { t: "PUA / grayware", d: "Potentially unwanted applications: adware, torrent, marketing, cryptomining, dialers.", g: "M03" },
    { t: "Spyware", d: "Watches what the user does and quietly reports it to someone else.", g: "M03" },
    { t: "Keylogger", d: "Records keystrokes before encryption, in software or hardware.", g: "M03" },
    { t: "Botnet", d: "A group of compromised machines (bots or zombies) controlled by a botmaster via a C&C center.", g: "M03" },
    { t: "Wiper", d: "Malware that permanently destroys data: for gain, hiding evidence, sabotage or cyberwarfare.", g: "M03" },
    { t: "Fileless malware", d: "Lives in RAM and abuses tools like PowerShell and WMI (living off the land).", g: "M03" },
    { t: "Drive-by download", d: "Malware installed just by visiting a compromised page.", g: "M03" },
    { t: "Malvertising", d: "Malicious ads served through ad networks to push malware.", g: "M03" }
  );

  F.push({ code: "EHE{dropper_dropped_and_payload_denied}", m: "m03", title: "Patient Zero's loot", hint: "Beat the Module 03 boss" });
  F.push({ code: "EHE{invoice_pdf_exe_was_not_an_invoice}", m: "m03", title: "Messy Monday survivor", hint: "Win the PT Kopi Senja mission in Module 03" });
})();
