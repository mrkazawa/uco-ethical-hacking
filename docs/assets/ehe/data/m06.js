/* Module 06 — Social Engineering Techniques and Countermeasures : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------- BOSS QUIZ ---------------- */
  D["m06-quiz"] = {
    title: "Boss fight: Madame Pretext",
    boss: "Madame Pretext 🎭",
    bossIcon: "🎭",
    xp: 120, pick: 10, hearts: 4,
    flag: "EHE{trust_but_verify_the_caller}",
    questions: [
      { q: "Which organization's definition does the book use: 'the psychological manipulation of people into performing actions or divulging confidential information'?", a: ["OWASP", "NIST", "EC-Council", "SANS"], why: "The book quotes OWASP's definition of social engineering." },
      { q: "What are the three categories of social engineering in the book?", a: ["Human-based, computer-based, mobile-based", "Physical, digital, hybrid", "Active, passive, insider", "Vishing, phishing, smishing"], why: "Techniques are grouped as human-, computer- and mobile-based." },
      { q: "Which emotions do social engineers exploit, according to the book?", a: ["Fear, curiosity, greed", "Anger, joy, pride", "Sadness, envy, boredom", "Hope, trust, pity"], why: "Attackers play on fear, curiosity and greed (and natural trust)." },
      { q: "Which of these is NOT one of the four factors that make companies vulnerable?", a: ["Excessive encryption", "Insufficient security training", "Geographically dispersed units", "Lack of security policies"], why: "The four factors: insufficient training, unregulated access to information, dispersed units, lack of policies." },
      { q: "Why are receptionists and help-desk staff common targets?", a: ["They may readily share information when they think they are helping", "They hold the CEO's private keys", "They administer all firewalls", "They have no training at all"], why: "Helpfulness is a weakness that social engineers exploit." },
      { q: "A caller says he is the CFO's secretary and hints that he will report you if you do not help. Which trait does this exploit?", a: ["Reluctance to question authority, plus intimidation", "Reciprocation", "Curiosity", "Greed"], why: "Posing as an important user exploits authority and intimidation." },
      { q: "Which social-engineering principle is 'a favor begets a favor'?", a: ["Reciprocation", "Scarcity", "Consensus", "Commitment"], why: "Posing as a legitimate end user needing a small favor exploits reciprocation." },
      { q: "Which vishing trick is called 'the most effective method of social engineering' in the book?", a: ["Posing as a trusted authority figure (fire marshal, auditor, director)", "Eavesdropping", "Dumpster diving", "Pharming"], why: "Nobody wants to say no to the auditor or the fire marshal." },
      { q: "What do vishers use to forge identification?", a: ["Caller ID spoofing", "MAC spoofing", "DNS poisoning", "ARP spoofing"], why: "Vishing uses VoIP, caller ID spoofing and sometimes pre-recorded messages." },
      { q: "What is the difference between piggybacking and tailgating?", a: ["Piggybacking is with the authorized person's consent; tailgating is without it", "Piggybacking is digital; tailgating is by phone", "They are identical", "Piggybacking needs a USB drive"], why: "Piggybacking: asked to be let in. Tailgating: slipped through behind someone." },
      { q: "What are the three techniques of reverse social engineering?", a: ["Sabotage, marketing, support", "Sabotage, baiting, elicitation", "Marketing, phishing, tailgating", "Support, pretexting, whaling"], why: "Cause a problem, advertise yourself, then offer support." },
      { q: "Which worm does the book give as a reverse social engineering virus example?", a: ["My Party", "ILOVEYOU", "Melissa", "Code Red"], why: "My Party uses realistic, inoffensive attachment names." },
      { q: "A fabricated, detailed scenario ('Mark from IT Services needs your credentials for a routine upgrade') is called...", a: ["Pretexting", "Baiting", "Whaling", "Eavesdropping"], why: "Pretexting builds a credible story, often with urgency and authority." },
      { q: "An employee finds a USB drive labelled 'Employee Salary Information 2024' in an elevator. Which technique is this?", a: ["Baiting", "Quid pro quo", "Pretexting", "Whaling"], why: "Baiting offers something alluring to trigger curiosity or greed." },
      { q: "What does 'quid pro quo' mean?", a: ["Something for something", "An eye for an eye", "Trust for trust", "Out of nothing"], why: "The attacker offers 'help' and gets something in return, such as typed commands that install malware." },
      { q: "Which BEC type is impersonating the CEO or CFO to get funds transferred?", a: ["CEO fraud", "Invoice manipulation", "Lawyer impersonation", "Data theft"], why: "The five BEC types: CEO fraud, invoice manipulation, lawyer impersonation, data theft, account compromise." },
      { q: "Which BEC type uses a hacked email account of a real employee?", a: ["Account compromise", "CEO fraud", "Data theft", "Invoice manipulation"], why: "Messages come from a legitimate, compromised account." },
      { q: "Elicitation is best described as...", a: ["Extracting information through casual, seemingly harmless conversation", "Following someone through a door", "Leaving a USB drive", "Calling random numbers"], why: "It needs strong social skills and feels like small talk." },
      { q: "Which attack compromises websites the target frequently visits?", a: ["Watering hole attack", "Spear phishing", "Whaling", "Pharming"], why: "Like a lion waiting at a watering hole, the attacker waits where the victims come." },
      { q: "Malware that frightens users with fake infection pop-ups, apparently from an antivirus company, is called...", a: ["Scareware", "Ransomware", "Adware", "A hoax email"], why: "Scareware relies on urgency and fake alerts." },
      { q: "Which AI techniques does the book name for creating deepfakes?", a: ["CNNs and GANs", "SVMs and k-means", "RSA and AES", "Markov chains only"], why: "Deepfakes can be used for phishing, blackmail or ransom." },
      { q: "Phishing aimed at CEOs, CFOs, politicians and celebrities is called...", a: ["Whaling", "Spear phishing", "Pharming", "Spimming"], why: "Whaling targets high-profile executives; spear phishing targets a specific person or small group." },
      { q: "Pharming is also called...", a: ["Phishing without a lure", "Phishing with a hook", "Silent vishing", "Blind spam"], why: "Victims are redirected without clicking any bait." },
      { q: "Which two methods does the book describe for pharming?", a: ["DNS cache poisoning and host file modification", "ARP spoofing and MAC flooding", "SQL injection and XSS", "Port scanning and banner grabbing"], why: "Either the DNS server's IP for a site is altered, or the local host file is modified." },
      { q: "What does SPIM stand for?", a: ["Spam over Instant Messaging", "Spam in Mail", "Secure Phishing Internet Messaging", "Short Phishing IM"], why: "The attacker is a 'spimmer' and may use bots to harvest IM IDs." },
      { q: "In the SMiShing story, which bank does Tracy receive the SMS from?", a: ["XIM Bank", "ABC Bank", "First National", "Alpha Trust"], why: "She calls the number and a recorded message asks for her card number and password." },
      { q: "Which open-source, Python-driven toolkit organizes attacks as email, web and USB?", a: ["Social-Engineer Toolkit (SET)", "ShellPhish", "OhPhish", "Netcraft"], why: "SET is by TrustedSec; ShellPhish targets social media logins." },
      { q: "Which insider type does the book call the most harmful?", a: ["Professional insider", "Negligent insider", "Accidental insider", "Compromised insider"], why: "A professional insider sells to competitors or the black market." },
      { q: "An insider who has been compromised by an outsider is called...", a: ["A compromised insider", "A malicious insider", "An accidental insider", "A professional insider"], why: "Compromised insiders are hard to detect." },
      { q: "Which law does the book cite as defining identity theft?", a: ["The Identity Theft and Assumption Deterrence Act of 1998", "HIPAA 1996", "SOX 2002", "GDPR 2018"], why: "It defines identity theft as illegally using someone's identification." },
      { q: "Which identity theft type does the book call the most dangerous?", a: ["Medical", "Tax", "Child", "Insurance"], why: "Driver's license theft is called the easiest; synthetic is the most sophisticated." },
      { q: "What is the book's three-step defense strategy?", a: ["Social engineering campaign, gap analysis, remediation strategies", "Gap analysis, campaign, patching", "Training, firing, auditing", "Audit, shred, deploy"], why: "Run a simulated campaign, analyse the gaps, then fix them." },
      { q: "Which insider countermeasure splits responsibilities among several employees?", a: ["Separation and rotation of duties", "Least privilege", "Controlled access", "Archiving critical data"], why: "Least privilege means giving only the access needed for the task." },
      { q: "What should happen to a terminated employee's access?", a: ["Credentials are deactivated immediately", "Wait 30 days", "Archive the mailbox only", "Nothing"], why: "Credentials deactivation for terminated employees is on the insider countermeasure list." },
      { q: "How should you check a suspicious link in an email?", a: ["Hover to show the real URL and check https", "Click it to see where it goes", "Forward it to colleagues", "Reply asking if it is safe"], why: "Also hover over the sender name to check the domain, or type the site address yourself in a new window." },
      { q: "Which attachment formats does the book call suspicious?", a: [".pdf.exe or .docx.vbs", ".txt", ".pdf only", ".png"], why: "Double extensions hide an executable or script behind a harmless-looking name." },
      { q: "Which tool is a collaborative clearinghouse with an open API for phishing sites?", a: ["PhishTank", "OhPhish", "Evilginx", "ShellPhish"], why: "OhPhish is the simulation portal; Netcraft offers an anti-phishing toolbar." },
      { q: "Which portal runs phishing simulation campaigns and MIS reports?", a: ["OhPhish", "Netcraft", "PhishTank", "Evilginx"], why: "Methods include Entice to Click, Credential Harvesting, Send Attachment, Training, Vishing, Smishing." },
      { q: "In the fake security app attack, what does the attacker also capture besides the credentials?", a: ["The bank's SMS second authentication", "A hardware token", "A voice call", "An email code"], why: "A pop-up tells the victim to install an app on the phone to receive a 'security message'." }
    ]
  };

  /* ---------------- CLASSIFY ---------------- */
  D["m06-technique-class"] = {
    title: "Mission: Human, Computer or Mobile?", icon: "🧠",
    prompt: "File each technique under the category the book uses.",
    cols: 3, xp: 70, pass: 0.8,
    buckets: [
      { id: "human", label: "Human-based", icon: "🗣️", desc: "People talking to people" },
      { id: "comp", label: "Computer-based", icon: "💻", desc: "Software and screens" },
      { id: "mob", label: "Mobile-based", icon: "📱", desc: "Phones and apps" }
    ],
    items: [
      { t: "Impersonation", b: "human", why: "Pretending to be a courier, technician or colleague." },
      { t: "Vishing", b: "human", why: "Listed among human-based techniques." },
      { t: "Dumpster diving", b: "human", why: "Human-based." },
      { t: "Reverse social engineering", b: "human", why: "Human-based." },
      { t: "Pretexting", b: "human", why: "A fabricated scenario told to a person." },
      { t: "Pop-up window attacks", b: "comp", why: "Fake error or re-authentication prompts." },
      { t: "Scareware", b: "comp", why: "Fake infection pop-ups." },
      { t: "Watering hole attack", b: "comp", why: "Compromising a site visitors trust." },
      { t: "Voice cloning and deepfakes", b: "comp", why: "AI-generated fake voice and video are computer-based." },
      { t: "Pharming", b: "comp", why: "A phishing variant redirecting via DNS or the host file." },
      { t: "Spimming", b: "comp", why: "Spam over instant messaging." },
      { t: "Publishing malicious apps", b: "mob", why: "Attractive apps in major stores." },
      { t: "Repackaging legitimate apps", b: "mob", why: "A real game repackaged with malware for third-party stores." },
      { t: "Fake security applications", b: "mob", why: "The pop-up that asks for a phone app." },
      { t: "SMiShing", b: "mob", why: "SMS phishing." }
    ]
  };

  D["m06-phish-class"] = {
    title: "Mission: Which Kind of Phish?", icon: "🎣",
    prompt: "Match each situation to its phishing relative.",
    cols: 5, xp: 70, pass: 0.8,
    buckets: [
      { id: "spear", label: "Spear phishing", icon: "🎯" },
      { id: "whale", label: "Whaling", icon: "🐋" },
      { id: "pharm", label: "Pharming", icon: "🐄" },
      { id: "spim", label: "Spimming", icon: "💬" },
      { id: "smish", label: "SMiShing", icon: "📲" }
    ],
    items: [
      { t: "An email aimed at one finance employee, seemingly from the department head", b: "spear", why: "Targeted at a specific person or small group." },
      { t: "A message to a small team that looks like it is from their boss", b: "spear", why: "Higher response rate than ordinary phishing." },
      { t: "A carefully spoofed email aimed at the CFO", b: "whale", why: "High-profile executives are whales." },
      { t: "A fake website targeted at a celebrity or politician", b: "whale", why: "Whaling targets CEOs, CFOs, politicians and celebrities." },
      { t: "The bank's IP address in DNS is quietly changed to the attacker's", b: "pharm", why: "DNS cache poisoning." },
      { t: "A malicious attachment edits the local host file", b: "pharm", why: "Host file modification." },
      { t: "Bot-harvested instant messenger IDs receive unsolicited spam", b: "spim", why: "SPIM = Spam over Instant Messaging." },
      { t: "Spam sent through instant messaging", b: "spim", why: "The sender is a spimmer." },
      { t: "An SMS from 'XIM Bank security' asks you to call a number", b: "smish", why: "SMS phishing, as in Tracy's story." },
      { t: "A text says you are a lucky winner, pay a small fee to claim", b: "smish", why: "SMS lure from the book." }
    ]
  };

  D["m06-lure-class"] = {
    title: "Mission: Spot the Trick", icon: "🪤",
    prompt: "Sort these situations into the trick being used.",
    cols: 5, xp: 70, pass: 0.8,
    buckets: [
      { id: "pig", label: "Piggybacking", icon: "🐖", desc: "Asks, with consent" },
      { id: "tail", label: "Tailgating", icon: "🚪", desc: "Slips in, no consent" },
      { id: "bait", label: "Baiting", icon: "🪱" },
      { id: "qpq", label: "Quid pro quo", icon: "🤝" },
      { id: "pre", label: "Pretexting", icon: "📝" }
    ],
    items: [
      { t: "'I forgot my badge, can you unlock the door?' and the employee opens it", b: "pig", why: "Entry with the authorized person's consent." },
      { t: "A visitor follows an employee in through the secure entrance with a fake badge", b: "tail", why: "Entry without consent." },
      { t: "A polite person holds the door open for someone who just walked up behind them", b: "tail", why: "Tailgating: the follower never asked." },
      { t: "A USB drive with the company logo left in a parking lot", b: "bait", why: "Something alluring left for a victim to find." },
      { t: "A drive labelled 'Employee Salary Information 2024' in an elevator", b: "bait", why: "Curiosity and greed." },
      { t: "Random calls from 'IT support' until one person has a real problem, then they type commands", b: "qpq", why: "Help offered in exchange for access." },
      { t: "'Mark from IT Services' says a routine upgrade needs your network credentials", b: "pre", why: "A detailed, credible scenario with authority and urgency." },
      { t: "A cover story about a mandatory system upgrade that needs your password right now", b: "pre", why: "A fabricated pretext with urgency." }
    ]
  };

  D["m06-redflag-class"] = {
    title: "Mission: Phishing Red Flag or Smart Move?", icon: "🚩",
    prompt: "Which of these are red flags in an email (from the book's list of indicators) and which are smart defensive moves?",
    cols: 2, xp: 60, pass: 0.8,
    buckets: [
      { id: "red", label: "Red flag", icon: "🚩", desc: "Smells like phishing" },
      { id: "move", label: "Smart move", icon: "🛡️", desc: "What the book tells you to do" }
    ],
    items: [
      { t: "Attachment named <code>invoice.pdf.exe</code>", b: "red", why: "An unusual format such as .pdf.exe or .docx.vbs." },
      { t: "Greeting is 'Dear user'", b: "red", why: "Generic greetings are an indicator." },
      { t: "'Act within 24 hours or your account is closed'", b: "red", why: "Urgency tactics." },
      { t: "The link text shows one site, but hovering shows another", b: "red", why: "Mismatched links." },
      { t: "The email asks you to confirm personal information", b: "red", why: "Requests for personal information." },
      { t: "Sender address is almost the company's, with one letter changed", b: "red", why: "Email ID variations." },
      { t: "The signature is incomplete or missing details", b: "red", why: "Incomplete signature." },
      { t: "Hover over the From name to see the real domain", b: "move", why: "A recommended check." },
      { t: "Hover over the link and check it starts with https", b: "move", why: "A recommended check." },
      { t: "Open a new window and type the website address yourself", b: "move", why: "Skips the link entirely." },
      { t: "Do not give any information", b: "move", why: "A recommended behaviour." }
    ]
  };

  /* ---------------- ORDER ---------------- */
  D["m06-phish-order"] = {
    title: "Mission: Phishing Kill Path", icon: "🎣",
    prompt: "Order the steps of a classic phishing attack.",
    xp: 50,
    items: [
      "Register a fake, look-alike domain",
      "Build a convincing copy of the legitimate site",
      "Send emails with a link that claims to come from the real site",
      "The victim enters credentials on the fake site",
      "The attacker uses the stolen credentials"
    ],
    notes: [
      "The attacker needs a domain that looks right at a glance.",
      "Phishing works because users are visually deceived or ignore security indicators.",
      "The email falsely claims to come from a legitimate site.",
      "Credential harvesting.",
      "Account takeover. Defense: hover over links, check https, type the address yourself."
    ]
  };

  D["m06-reverse-order"] = {
    title: "Mission: Reverse Social Engineering", icon: "🔄",
    prompt: "Put the three reverse social engineering techniques in order.",
    xp: 40,
    items: [
      "Sabotage: cause a problem",
      "Marketing: advertise yourself as the fixer",
      "Support: step in and solve it"
    ],
    notes: [
      "The attacker creates the incident (the 'My Party' worm is the book's example).",
      "A business card or a phone number in an error message tells victims whom to call.",
      "The victim comes to the attacker, who is now trusted."
    ]
  };

  D["m06-defense-order"] = {
    title: "Mission: The Defense Strategy", icon: "🛡️",
    prompt: "Order the book's three-step defense strategy.",
    xp: 40,
    items: [
      "Run a social engineering campaign",
      "Perform a gap analysis",
      "Apply remediation strategies"
    ],
    notes: [
      "Simulate attacks (OhPhish is one portal for this).",
      "See where people and policies failed.",
      "Training, policies, and technical controls to close the gaps."
    ]
  };

  /* ---------------- SCENARIO ---------------- */
  D["m06-scenario"] = {
    title: "Mission: A Day at PT Nusantara Retail", icon: "🏬",
    intro: "You are Wulan, on the help desk at PT Nusantara Retail. One normal Tuesday, four people try to talk their way past you.",
    meter: "Company security", xp: 90, start: "s1",
    nodes: {
      s1: {
        who: "Phone: 'Mike from tech support'",
        text: "\"Hi, this is Mike from tech support. Your computer is running slow because we moved you to a new server. I just need your password to move your files over, quickly please.\"",
        choices: [
          { t: "Refuse, and verify his identity through the official company channel", next: "s2", score: 25, fb: "Unknown 'tech support' callers asking for a password is a classic vishing trick." },
          { t: "Give the password; he sounds so confident", next: "s2", score: -30, fb: "Confidence is not identity. Never give your password out by phone." }
        ]
      },
      s2: {
        who: "Narrator",
        text: "At lunchtime a USB drive with the company logo lies in the elevator, labelled <b>Employee Salary Information 2024</b>.",
        choices: [
          { t: "Do not plug it in; hand it to the security team", next: "s3", score: 20, fb: "Baiting works on curiosity and greed." },
          { t: "Plug it into your work PC. Salaries!", next: "s3", score: -30, fb: "That is exactly what the bait is designed to make you do." }
        ]
      },
      s3: {
        who: "Email",
        text: "\"Dear user, your account will be closed in 24 hours. Click here to verify your password.\" The sender looks like <i>support@nusantara-retail-help.co</i>.",
        choices: [
          { t: "Hover over the link and the sender, spot the red flags (generic greeting, urgency, odd domain) and report it", next: "s4", score: 20, fb: "Generic greeting, urgency and a mismatched domain are all on the book's list of phishing indicators." },
          { t: "Click, then fill in the form quickly", next: "s4", score: -25, fb: "Never give information through a link in a suspicious email." }
        ]
      },
      s4: {
        who: "Visitor at the door",
        text: "A man in a polo shirt says: \"I forgot my badge, can you let me through? I'm from the telecom company.\"",
        choices: [
          { t: "Politely escort him to reception to sign in as a visitor", next: "endWin", score: 20, fb: "Escorting visitors and checking IDs are part of the book's physical security policy." },
          { t: "Hold the door, he looks harmless", next: "endMeh", score: -10, fb: "Piggybacking works by being helpful." },
          { t: "Let him wander to the server room alone", next: "endLose", score: -30, fb: "Visitors must be escorted and access restricted." }
        ]
      },
      endWin: { who: "Manager", text: "\"Four attempts, four stops. Wulan, you are our human firewall.\"", end: "win" },
      endMeh: { who: "Manager", text: "\"You caught most of it, but the door is still a weak spot.\"", end: "meh" },
      endLose: { who: "Manager", text: "\"Incident report time. We need to talk about training.\"", end: "lose" }
    }
  };

  /* ---------------- FLOWS ---------------- */
  D["m06-phish-path"] = {
    title: "Flow: Phishing Kill Path", icon: "🎣",
    intro: "From fake email to account takeover, step by step.",
    w: 760, h: 320, xp: 25,
    nodes: [
      { id: "atk", label: "Attacker", icon: "🥷", x: 100, y: 160, sub: "plans" },
      { id: "vic", label: "Victim", icon: "🧑", x: 360, y: 60, sub: "" },
      { id: "fake", label: "Look-alike site", icon: "🕸️", x: 360, y: 260, sub: "" },
      { id: "real", label: "Real account", icon: "🏦", x: 650, y: 160, sub: "secure" }
    ],
    links: [["atk", "vic"], ["vic", "fake"], ["fake", "atk"], ["atk", "real"]],
    start: "The attacker registers a fake domain and builds a look-alike site.",
    steps: [
      { note: "The attacker registers a fake domain and builds a look-alike copy of the real site.", set: { fake: "looks real" }, mark: { fake: "warn" } },
      { from: "atk", to: "vic", label: "urgent email", color: "amber", note: "An email falsely claiming to be from the legitimate site, with a link." },
      { from: "vic", to: "fake", label: "click link", color: "blue", note: "The victim clicks without checking the real URL.", set: { vic: "fooled" } },
      { from: "vic", to: "fake", label: "username+pass", color: "red", note: "The victim types credentials into the fake page.", mark: { vic: "bad" } },
      { from: "fake", to: "atk", label: "harvested", color: "red", note: "The attacker collects the credentials." },
      { from: "atk", to: "real", label: "login", color: "red", note: "Account takeover.", set: { real: "taken over" }, mark: { real: "bad" } },
      { note: "Defense: hover over links and check https, hover over the sender, or type the address in a new window yourself.", mark: { vic: "good" } }
    ]
  };

  D["m06-smishing"] = {
    title: "Flow: Tracy and the XIM Bank SMiShing", icon: "📲",
    intro: "The book's story: SMS phishing that provokes instant action.",
    w: 760, h: 320, xp: 25,
    nodes: [
      { id: "atk", label: "Attacker", icon: "🥷", x: 110, y: 200, sub: "" },
      { id: "tracy", label: "Tracy (engineer)", icon: "👩‍💻", x: 380, y: 60, sub: "phone" },
      { id: "line", label: "Fake hotline", icon: "☎️", x: 650, y: 200, sub: "recorded message" }
    ],
    links: [["atk", "tracy"], ["tracy", "line"], ["line", "atk"]],
    start: "Tracy is a software engineer. Her phone buzzes.",
    steps: [
      { from: "atk", to: "tracy", label: "SMS: XIM Bank", color: "amber", note: "An SMS from the 'security department of XIM Bank' demands immediate action.", set: { tracy: "worried" } },
      { from: "tracy", to: "line", label: "calls number", color: "blue", note: "Tracy calls the number in the SMS." },
      { from: "line", to: "tracy", label: "recorded msg", color: "purple", note: "A recorded message asks for her credit/debit card number and password." },
      { from: "tracy", to: "line", label: "card + pass", color: "red", note: "She enters them.", mark: { tracy: "bad" } },
      { from: "line", to: "atk", label: "details", color: "red", note: "The details go to the attacker.", set: { atk: "has card + pass" } },
      { note: "Lesson: SMS plays on urgency. Never give card details to a number you were sent; use the contact details you already know.", mark: { tracy: "warn" } }
    ]
  };

  D["m06-pharming"] = {
    title: "Flow: Pharming (Phishing Without a Lure)", icon: "🐄",
    intro: "Compare a normal DNS lookup with one where the answer has been tampered with.",
    w: 760, h: 300, xp: 25,
    nodes: [
      { id: "user", label: "Your browser", icon: "💻", x: 110, y: 150, sub: "" },
      { id: "dns", label: "DNS server", icon: "📖", x: 380, y: 30, sub: "" },
      { id: "real", label: "Real bank site", icon: "🏦", x: 650, y: 60, sub: "" },
      { id: "fake", label: "Attacker's site", icon: "🕸️", x: 650, y: 250, sub: "" }
    ],
    links: [["user", "dns"], ["user", "real"], ["user", "fake"]],
    variants: [
      {
        name: "Normal lookup",
        start: "You type the bank's address.",
        steps: [
          { from: "user", to: "dns", label: "bank.com?", color: "blue", note: "Your browser asks DNS for the bank's IP." },
          { from: "dns", to: "user", label: "real IP", color: "green", note: "DNS answers with the real address.", set: { dns: "real IP" } },
          { from: "user", to: "real", label: "HTTPS", color: "green", note: "You reach the real site.", mark: { real: "good" } }
        ]
      },
      {
        name: "DNS cache poisoned",
        start: "The attacker altered the IP stored for the site in the DNS server.",
        steps: [
          { note: "DNS cache poisoning: the target website's IP in the DNS server is changed to the attacker's address.", set: { dns: "poisoned" }, mark: { dns: "bad" } },
          { from: "user", to: "dns", label: "bank.com?", color: "blue", note: "You type the correct address, no lure involved." },
          { from: "dns", to: "user", label: "fake IP", color: "red", note: "DNS answers with the attacker's IP." },
          { from: "user", to: "fake", label: "login", color: "red", note: "You land on the attacker's copy and enter credentials.", mark: { fake: "bad", user: "bad" } },
          { note: "The other pharming method modifies the local host file, for example via a malicious email attachment.", set: { user: "host file edited?" } }
        ]
      }
    ]
  };

  D["m06-waterhole"] = {
    title: "Flow: Watering Hole Attack", icon: "🦁",
    intro: "Attack the places your victims visit, not the victims.",
    w: 760, h: 300, xp: 25,
    nodes: [
      { id: "atk", label: "Attacker", icon: "🥷", x: 100, y: 150, sub: "" },
      { id: "site", label: "Popular site", icon: "🌐", x: 380, y: 60, sub: "trusted" },
      { id: "mal", label: "Malware server", icon: "☣️", x: 380, y: 250, sub: "" },
      { id: "vic", label: "Target employee", icon: "🧑", x: 660, y: 150, sub: "" }
    ],
    links: [["atk", "site"], ["site", "vic"], ["vic", "mal"], ["atk", "mal"]],
    start: "The attacker watches which sites the target frequently visits.",
    steps: [
      { note: "The attacker identifies sites that the target frequently visits.", set: { atk: "waiting" } },
      { from: "atk", to: "site", label: "inject script", color: "red", note: "A vulnerability is found and malicious script/code is injected.", set: { site: "compromised" }, mark: { site: "bad" } },
      { from: "vic", to: "site", label: "browse", color: "blue", note: "The target visits their usual site, which they trust." },
      { from: "site", to: "vic", label: "redirect", color: "amber", note: "The injected script redirects the browser.", set: { vic: "redirected" } },
      { from: "mal", to: "vic", label: "malware", color: "red", note: "Malware is downloaded to the victim.", mark: { vic: "bad" } },
      { note: "Like a lion at a watering hole: wait where the prey drinks. No bait email needed.", mark: { vic: "bad" } }
    ]
  };

  /* ---------------- GLOSSARY ---------------- */
  G.push(
    { t: "Social engineering", d: "Psychological manipulation of people into performing actions or divulging confidential information (OWASP definition).", g: "M06" },
    { t: "Impersonation", d: "Pretending to be a legitimate or authorized person such as a courier, technician, client or colleague.", g: "M06" },
    { t: "Vishing", d: "Voice or VoIP phishing, often with caller ID spoofing or pre-recorded messages.", g: "M06" },
    { t: "Eavesdropping", d: "Unauthorized listening to conversations or reading messages.", g: "M06" },
    { t: "Reverse social engineering", d: "The attacker causes a problem and then offers help (sabotage, marketing, support) so victims come to them.", g: "M06" },
    { t: "Piggybacking", d: "Entering a secure area with the authorized person's consent, for example by asking them to open the door.", g: "M06" },
    { t: "Tailgating", d: "Following an authorized person through a secure entrance without their consent.", g: "M06" },
    { t: "Pretexting", d: "Using a fabricated, credible scenario to get information.", g: "M06" },
    { t: "Baiting", d: "Leaving something tempting, like a labelled USB drive, to trigger curiosity or greed.", g: "M06" },
    { t: "Quid pro quo", d: "'Something for something': offering help or a service in exchange for access or information.", g: "M06" },
    { t: "Business Email Compromise", d: "Email fraud with five types: CEO fraud, invoice manipulation, lawyer impersonation, data theft and account compromise.", g: "M06" },
    { t: "Elicitation", d: "Extracting information through casual, harmless-seeming conversation.", g: "M06" },
    { t: "Scareware", d: "Malware that uses fake infection alerts to scare users into acting.", g: "M06" },
    { t: "Watering hole attack", d: "Compromising a site the target often visits so visitors get redirected to malware.", g: "M06" },
    { t: "Spear phishing", d: "Phishing aimed at a specific person or small group, with a higher response rate.", g: "M06" },
    { t: "Whaling", d: "Phishing aimed at high-profile executives and public figures.", g: "M06" },
    { t: "Pharming", d: "Redirecting users to a fake site without a lure, via DNS cache poisoning or host file changes.", g: "M06" },
    { t: "SMiShing", d: "SMS phishing that provokes instant action such as calling a fraudulent number.", g: "M06" },
    { t: "Spimming", d: "Spam over Instant Messaging (SPIM).", g: "M06" },
    { t: "Insider threat", d: "An attack from inside by someone with trusted access; types: malicious, negligent, professional, compromised, accidental.", g: "M06" },
    { t: "Identity theft", d: "Illegally using someone else's identifying information; defined in the Identity Theft and Assumption Deterrence Act of 1998.", g: "M06" },
    { t: "Least privilege", d: "Giving users only the access needed for their tasks.", g: "M06" },
    { t: "OhPhish", d: "A web portal for phishing simulation campaigns and awareness reporting.", g: "M06" },
    { t: "PhishTank", d: "A collaborative clearinghouse for phishing data with an open API.", g: "M06" }
  );

  F.push({ code: "EHE{trust_but_verify_the_caller}", m: "m06", title: "Madame Pretext's mask", hint: "Beat the Module 06 boss" });
})();
