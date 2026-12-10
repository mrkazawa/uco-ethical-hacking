/* Module 12 — Penetration Testing Fundamentals : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------------------------------------------------------- BOSS */
  D["m12-quiz"] = {
    title: "Final boss: Lord Scope Creep",
    boss: "Lord Scope Creep 👹",
    bossIcon: "👹",
    xp: 120,
    pick: 10,
    hearts: 4,
    flag: "EHE{written_authorization_before_the_first_packet}",
    questions: [
      { q: "What is penetration testing?", a: ["A proactive assessment where professionals simulate real-world cyberattacks to find vulnerabilities", "A passive review of log files", "A paperwork audit of compliance", "An automated scan with no exploitation"], why: "Pen testers act like attackers, but with permission, to find weaknesses first." },
      { q: "What sets a pen test apart from a routine vulnerability scan?", a: ["It evaluates the whole security posture, including access controls and organizational weaknesses", "It only lists CVEs", "It never produces a report", "It is done without authorization"], why: "It ends with a detailed report and actionable remediation advice." },
      { q: "Which assessment focuses on compliance with policies and regulations?", a: ["Security audit", "Vulnerability assessment", "Penetration test", "Red team exercise"], why: "Audit = compliance; VA = identify weaknesses; pen test = simulate an attack." },
      { q: "Which assessment identifies, classifies and prioritizes weaknesses but does not judge likelihood of exploitation?", a: ["Vulnerability assessment", "Security audit", "Penetration test", "Black box test"], why: "A VA is the foundational step; it doesn't test exploitability." },
      { q: "Which assessment takes the attacker's role to see whether vulnerabilities are exploitable?", a: ["Penetration test", "Security audit", "Vulnerability assessment", "Compliance review"], why: "It shows exploitability and potential impact." },
      { q: "Pen testing is especially beneficial for organizations with...", a: ["A mature security posture", "No security controls", "Only cloud workloads", "No IT staff"], why: "Mature organizations get the most from attack simulation." },
      { q: "Which regulations does the book name when talking about compliance benefits?", a: ["PCI-DSS, HIPAA, GDPR", "SOX only", "ISO 9001", "FERPA"], why: "Compliance with industry standards is one of the benefits of pen testing." },
      { q: "Black box testing is also called...", a: ["Zero-knowledge testing", "Partial-knowledge testing", "Full-knowledge testing", "Structural testing"], why: "The tester starts with no internal information." },
      { q: "Gray box testing is also called...", a: ["Partial-knowledge testing", "Zero-knowledge testing", "Full-knowledge testing", "Blind testing"], why: "The tester gets some details, such as limited-privilege accounts." },
      { q: "Which approach simulates an insider or limited-privilege user?", a: ["Gray box", "Black box", "White box", "Red team only"], why: "Gray box is also preferred for web apps and internal systems." },
      { q: "Which approach gives the tester source code and network topology documents?", a: ["White box", "Black box", "Gray box", "Social engineering"], why: "White box = full knowledge, ideal for comprehensive audits." },
      { q: "Which approach best replicates an external attacker with no prior information?", a: ["Black box", "Gray box", "White box", "Internal testing"], why: "The tester finds public systems, open ports and services from scratch." },
      { q: "How many types of penetration testing does the book list?", a: ["Seven", "Four", "Five", "Nine"], why: "External, internal, social engineering, physical, wireless, application and red teaming." },
      { q: "Which type uses phishing, pretexting and baiting?", a: ["Social engineering testing", "Application testing", "Wireless testing", "External network testing"], why: "It targets the human element." },
      { q: "Which type involves impersonating delivery staff to test locks and access control?", a: ["Physical penetration testing", "Wireless testing", "External network testing", "Application testing"], why: "Physical testing covers buildings, data centers and restricted areas." },
      { q: "Which type looks for rogue access points and weak Wi-Fi encryption?", a: ["Wireless penetration testing", "External network", "Application", "Physical"], why: "It covers Wi-Fi protocols, encryption and AP configurations." },
      { q: "Which type uses a red team and a blue team to evaluate incident response?", a: ["Red teaming", "Gray box", "Internal testing", "Vulnerability assessment"], why: "Red = offensive, blue = defensive, watching in real time." },
      { q: "How many phases does the book's pen test process have?", a: ["Three: pre-attack, attack, post-attack", "Five", "Six", "Two"], why: "Planning and reconnaissance, exploitation and access, then reporting and remediation." },
      { q: "In which phase are scope, objectives, timelines and rules of engagement set?", a: ["Pre-attack", "Attack", "Post-attack", "Remediation validation"], why: "Explicit authorization is also obtained here." },
      { q: "Which activities count as <i>passive</i> reconnaissance?", a: ["Searching public records, company websites and social media", "Port scanning", "Network mapping", "Service enumeration"], why: "Passive recon doesn't touch the target; active recon (scanning, mapping, enumeration) does." },
      { q: "Which tools does the book name for the attack phase?", a: ["Metasploit and Burp Suite", "Wireshark and Nmap", "Qualys and Prisma", "Trivy and Clair"], why: "They help imitate SQLi, XSS and privilege escalation attacks." },
      { q: "DoS-type testing may be performed only...", a: ["If explicitly authorized", "Always", "Never", "During business hours"], why: "The attack phase says to avoid damage; DoS only if explicitly authorized." },
      { q: "What must happen at the start of the post-attack phase?", a: ["Remove all changes (backdoors, test accounts) and restore systems", "Start new exploits", "Delete the logs", "Publish findings publicly"], why: "Leave the client's systems as you found them." },
      { q: "What is the last stage of the post-attack phase?", a: ["Remediation validation (follow-up test)", "Oral report", "Evidence collection", "Scope definition"], why: "A re-test confirms that the fixes really work." },
      { q: "What serves as evidence in the report?", a: ["Tool logs and screenshots", "Verbal promises", "Marketing material", "Vendor datasheets"], why: "Evidence supports each finding." },
      { q: "Who developed OSSTMM?", a: ["Pete Herzog", "Kevin Mitnick", "Bruce Schneier", "Dan Kaminsky"], why: "OSSTMM emphasizes measurable security metrics." },
      { q: "Which methodology is supported by OISSG and no longer actively maintained?", a: ["ISSAF", "OSSTMM", "PTES", "NIST SP 800-115"], why: "ISSAF links pen test steps to tools." },
      { q: "NIST SP 800-115 is titled...", a: ["Technical Guide to Information Security Testing and Assessment", "Guide to Cloud Computing Security", "Cybersecurity Framework", "Guide to Malware Incident Prevention"], why: "It covers planning, execution and reporting." },
      { q: "Which methodology runs from pre-engagement through reporting and includes post-exploitation?", a: ["PTES", "OWASP", "CREST", "OSSTMM"], why: "PTES = Penetration Testing Execution Standard." },
      { q: "CREST is...", a: ["A not-for-profit accreditation body", "A pen testing tool", "A government agency", "A web application framework"], why: "Council for Registered Ethical Security Testers." },
      { q: "Why schedule tests during off-peak hours?", a: ["To minimize disruption to business operations", "To avoid needing authorization", "To hide from the blue team", "To scan faster"], why: "Scheduling is one of the characteristics of a good pen test." },
      { q: "Which is NOT one of the book's 'when to test' categories?", a: ["Random testing", "Pre-deployment testing", "Periodic testing", "Event-driven testing"], why: "Pre-deployment, periodic and event-driven are the three." },
      { q: "Which ethical consideration requires explicit written consent?", a: ["Authorization", "Transparency", "Confidentiality", "Responsibility"], why: "Scope should be documented and signed off." },
      { q: "A tester finds a critical vulnerability. What must they do?", a: ["Inform the client immediately", "Wait for the final report", "Exploit it further", "Disclose it publicly"], why: "Responsibility: don't disrupt, and tell the client right away." },
      { q: "Which legal considerations does the book list?", a: ["Compliance, liability, documentation", "Marketing, procurement, branding", "Taxes, payroll, leases", "Copyright, patents, trademarks"], why: "Compliance with laws such as GDPR and CFAA, qualified testers with insurance, and documentation." },
      { q: "'Alarm fatigue' means...", a: ["The incident response team is overwhelmed by alerts from simulated attacks", "Testers tire after long hours", "Users ignore phishing", "Servers overheat"], why: "It's one of the organizational risks of pen testing." },
      { q: "Which are technical risks of pen testing?", a: ["System failure, service disruption, data exposure or loss", "Alarm fatigue, reputational damage", "Liability issues", "Account lockout policies"], why: "Organizational risks are incident response overload, business continuity disruption and reputation damage." },
      { q: "'Use indirect testing' means...", a: ["Collect evidence of likelihood instead of directly exploiting", "Test through third parties", "Only use passive Wi-Fi", "Rely on vendor scans"], why: "It's one of the book's guidelines for avoiding DoS conditions." },
      { q: "What is the safest place for risky tests according to the book?", a: ["Isolated or replicated target environments", "Live production", "Customer laptops", "Public cloud only"], why: "Replicating the environment keeps production safe." },
      { q: "Cloud customers should...", a: ["Still regularly test their own systems and configurations, even if the provider tests internally", "Never test", "Blame the provider for everything", "Avoid pen testing entirely"], why: "Shared responsibility again: your configuration is your job." }
    ]
  };
  F.push({ code: "EHE{written_authorization_before_the_first_packet}", m: "m12", title: "Lord Scope Creep's seal", hint: "Beat the final boss in Module 12" });

  /* ------------------------------------------------------------ CLASSIFY */
  D["m12-approach"] = {
    title: "Black, gray or white?",
    icon: "🎛️",
    prompt: "How much does the tester know? Sort each clue to the right approach.",
    cols: 3,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "black", label: "Black box", icon: "⬛", desc: "zero knowledge" },
      { id: "gray", label: "Gray box", icon: "🔲", desc: "partial knowledge" },
      { id: "white", label: "White box", icon: "⬜", desc: "full knowledge" }
    ],
    items: [
      { t: "You get nothing but the company name", b: "black", why: "Zero-knowledge testing." },
      { t: "Simulates an external hacker", b: "black", why: "Black box mimics an outsider." },
      { t: "Finds open ports, active services and shared file systems from scratch", b: "black", why: "Typical black-box activities." },
      { t: "You receive a limited-privilege user account", b: "gray", why: "Gray box gives limited-privilege accounts." },
      { t: "Simulates an insider or a user trying to escalate privileges", b: "gray", why: "That's the gray box insider scenario." },
      { t: "Preferred for web applications and internal systems", b: "gray", why: "The book names this for gray box." },
      { t: "Partial-knowledge testing", b: "gray", why: "Another name for gray box." },
      { t: "You receive source code and network topology documents", b: "white", why: "Full-knowledge testing." },
      { t: "Ideal for comprehensive security audits and compliance", b: "white", why: "White box is the thorough one." },
      { t: "Reviews source code and internal configurations", b: "white", why: "Only white box gives that access." },
      { t: "Full-knowledge testing", b: "white", why: "Another name for white box." }
    ]
  };

  D["m12-vapt"] = {
    title: "Audit, VA or pen test?",
    icon: "🧭",
    prompt: "The three are not the same. Choose the right assessment for each clue or request.",
    cols: 3,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "audit", label: "Security audit", icon: "📋", desc: "compliance" },
      { id: "va", label: "Vulnerability assessment", icon: "🔎", desc: "identify and rank" },
      { id: "pt", label: "Penetration test", icon: "🥷", desc: "simulate an attack" }
    ],
    items: [
      { t: "The regulator asks whether our policies are actually followed", b: "audit", why: "Audits examine compliance with regulations and policies." },
      { t: "Checks that required measures and internal controls are in place", b: "audit", why: "An audit's focus." },
      { t: "Improves governance, risk management and compliance", b: "audit", why: "Audit outcome." },
      { t: "Management wants a prioritized list of weaknesses", b: "va", why: "VA gives a grading scale to prioritize remediation." },
      { t: "Identifies, classifies and prioritizes weaknesses", b: "va", why: "VA definition." },
      { t: "Does not evaluate how likely exploitation is or what happens afterward", b: "va", why: "That limitation belongs to the VA." },
      { t: "The foundational first step before deeper testing", b: "va", why: "VA is described as foundational." },
      { t: "We need to know if an attacker could really get in and what the impact would be", b: "pt", why: "That's attack simulation." },
      { t: "The tester assumes the attacker's role", b: "pt", why: "Pen test definition." },
      { t: "Best for organizations with a mature security posture", b: "pt", why: "The book says so." },
      { t: "Shows whether weaknesses are actually exploitable", b: "pt", why: "Pen test outcome." }
    ]
  };

  D["m12-types"] = {
    title: "Which type of test?",
    icon: "🎯",
    prompt: "Match each description to the type of penetration test.",
    cols: 5,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "ext", label: "External network", icon: "🌐", desc: "from outside" },
      { id: "int", label: "Internal network", icon: "🏢", desc: "from within" },
      { id: "soc", label: "Social engineering", icon: "🎣", desc: "people" },
      { id: "phy", label: "Physical", icon: "🚪", desc: "buildings" },
      { id: "wifi", label: "Wireless", icon: "📶", desc: "Wi-Fi" }
    ],
    items: [
      { t: "Targets websites, cloud-hosted apps and email servers from the internet", b: "ext", why: "External-facing assets." },
      { t: "Tests firewalls, IDS and perimeter defenses", b: "ext", why: "Perimeter = external test." },
      { t: "An employee's compromised credentials are used to move laterally", b: "int", why: "Internal tests simulate attacks from within." },
      { t: "Privilege escalation and data exfiltration after getting inside", b: "int", why: "Internal network testing." },
      { t: "Phishing, pretexting and baiting", b: "soc", why: "Social engineering techniques." },
      { t: "Shows the need for regular staff training and awareness", b: "soc", why: "Human element." },
      { t: "Impersonating a delivery person to enter a restricted area", b: "phy", why: "Physical testing." },
      { t: "Checking locks, surveillance and access control at a data center", b: "phy", why: "Physical testing." },
      { t: "Looking for rogue access points and unauthorized devices", b: "wifi", why: "Wireless testing." },
      { t: "Reviewing Wi-Fi encryption standards and AP configurations", b: "wifi", why: "Wireless testing." }
    ]
  };

  D["m12-risks"] = {
    title: "What can go wrong?",
    icon: "⚠️",
    prompt: "Pen tests carry risks too. Sort each into technical, organizational or legal.",
    cols: 3,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "tech", label: "Technical", icon: "🖥️", desc: "the systems under test" },
      { id: "org", label: "Organizational", icon: "🏢", desc: "people and business" },
      { id: "legal", label: "Legal", icon: "⚖️", desc: "laws and rules" }
    ],
    items: [
      { t: "System failure from heavy resource load", b: "tech", why: "A technical risk." },
      { t: "Service disruption from a DoS simulation", b: "tech", why: "A technical risk." },
      { t: "Data exposure or loss", b: "tech", why: "A technical risk." },
      { t: "Incident response team overwhelmed by alerts (alarm fatigue)", b: "org", why: "Organizational." },
      { t: "Business continuity disruption", b: "org", why: "Organizational." },
      { t: "Reputational damage after findings leak to outsiders", b: "org", why: "Organizational." },
      { t: "Breaking data protection or privacy laws or the rules of engagement", b: "legal", why: "Legal and compliance violations." },
      { t: "Liability from testing without authorization or documentation", b: "legal", why: "Liability issues." }
    ]
  };

  D["m12-ethics"] = {
    title: "The tester's code",
    icon: "🎖️",
    prompt: "Which ethical consideration is each statement about?",
    cols: 4,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "auth", label: "Authorization", icon: "✍️", desc: "" },
      { id: "trans", label: "Transparency", icon: "🔍", desc: "" },
      { id: "conf", label: "Confidentiality", icon: "🤫", desc: "" },
      { id: "resp", label: "Responsibility", icon: "🧯", desc: "" }
    ],
    items: [
      { t: "Get explicit written consent before testing", b: "auth", why: "Authorization means written consent." },
      { t: "Scope is documented and signed off", b: "auth", why: "Authorization." },
      { t: "Keep the client informed about tools and techniques", b: "trans", why: "Transparency." },
      { t: "No surprises about how the test will be done", b: "trans", why: "Transparency." },
      { t: "Share findings only on a need-to-know basis", b: "conf", why: "Confidentiality." },
      { t: "Don't discuss the client's weaknesses with outsiders", b: "conf", why: "Confidentiality." },
      { t: "Avoid disrupting the client's operations", b: "resp", why: "Responsibility." },
      { t: "Tell the client immediately about a critical vulnerability", b: "resp", why: "Responsibility." }
    ]
  };

  /* --------------------------------------------------------------- ORDER */
  D["m12-phases"] = {
    title: "Run the engagement",
    icon: "🪜",
    prompt: "Arrange the engagement from kickoff to follow-up in the order the book's three phases require.",
    xp: 60,
    items: [
      "Define scope, objectives and timelines, and choose Black/Gray/White Box",
      "Get explicit written authorization and set the rules of engagement",
      "Reconnaissance: passive (OSINT) first, then active (scanning, mapping)",
      "Exploit vulnerabilities (SQLi, XSS, privilege escalation) with tools like Metasploit and Burp Suite",
      "Maintain access, test lateral movement and document every action",
      "Remove all changes (backdoors, test accounts) and restore systems",
      "Write the report with tool logs and screenshots as evidence",
      "Brief management orally with the risk summary and remediation priority",
      "Run a follow-up test to validate the fixes"
    ],
    notes: [
      "Pre-attack: the plan comes first.",
      "No packet is sent without a signed yes.",
      "Pre-attack: learn about the target.",
      "Attack phase: imitate real attacks.",
      "Attack phase: persistence and segmentation checks. DoS only if explicitly authorized.",
      "Post-attack: leave things as you found them.",
      "Post-attack: how it was exploited, success estimate and business impact.",
      "Oral report to management.",
      "Remediation validation is the last stage."
    ]
  };

  /* ------------------------------------------------------------ SCENARIO */
  D["m12-engagement"] = {
    title: "Capstone mission: Operation Garuda Shield",
    icon: "🦅",
    intro: "You are Raka, lead tester at a security firm. PT Garuda Pay, a payment startup, has hired you for its first penetration test. Everything you learned in twelve modules comes together here. Plan it, run it, report it, and do not take down their servers.",
    meter: "Engagement quality",
    xp: 100,
    flag: "EHE{operation_garuda_shield_complete}",
    start: "s1",
    nodes: {
      s1: {
        who: "Bu Sinta (CISO, PT Garuda Pay)",
        text: "\"We're excited! Just start testing today. I'll get the CEO to sign the paperwork next week.\"",
        choices: [
          { t: "Pause: no testing until the scope, objectives, timelines and rules of engagement are agreed and the authorization is signed in writing", next: "s2", score: 25, fb: "Authorization means explicit written consent with the scope documented and signed off." },
          { t: "Start with light scans, the paperwork is just a formality", next: "s2", score: -30, fb: "Testing without authorization is a liability and a legal risk." },
          { t: "Accept a verbal OK from Bu Sinta", next: "s2", score: -15, fb: "A verbal OK is not documented, signed-off authorization." }
        ]
      },
      s2: {
        who: "Bu Sinta",
        text: "\"Our biggest fear is a customer-service employee with a normal account who abuses the portal. Which approach will you use?\"",
        choices: [
          { t: "Gray box: give me a limited-privilege user account and some architecture documentation", next: "s3", score: 20, fb: "Gray box simulates an insider and is preferred for web applications and internal systems." },
          { t: "Black box: you tell me nothing", next: "s3", score: -5, fb: "That mimics an external hacker, not the insider scenario they worry about." },
          { t: "White box: hand me the whole source tree and topology", next: "s3", score: 5, fb: "Thorough, and good for audits, but the client's specific worry is a limited-privilege user." }
        ]
      },
      s3: {
        who: "Pak Joko (IT Ops)",
        text: "\"Can you also knock the payment site over with a DoS test? Our boss wants to see it fail! Peak hours are 10:00-14:00 and we want results by Friday.\"",
        choices: [
          { t: "Not unless the authorization explicitly includes DoS. Test in a replicated environment, schedule off-peak and use interruptible testing", next: "s4", score: 25, fb: "DoS only if explicitly authorized; replicate environments and avoid peak hours." },
          { t: "Sure, run every tool at full speed on production at noon", next: "s3b", score: -30, fb: "Throttled tools running many tests at once strain resources, and peak-hour testing hurts the business." },
          { t: "Run the scans quietly overnight on production with no safeguards", next: "s3b", score: -10, fb: "Off-peak is good, but production without safeguards still risks failure or account lockouts." }
        ]
      },
      s3b: {
        who: "Pak Joko",
        text: "\"The site is crawling, customers are locked out, and the SOC is drowning in alerts from your scans!\"",
        choices: [
          { t: "Stop the tests, tell the client, and switch to interruptible, throttled testing in a replicated environment", next: "s4", score: 15, fb: "Pause, inform and reduce impact. The book's guidelines are all about avoiding DoS conditions." },
          { t: "Keep going, the report deadline is Friday", next: "s4", score: -25, fb: "Alarm fatigue, outages and lockouts are exactly the risks to avoid." }
        ]
      },
      s4: {
        who: "Raka (you)",
        text: "While attacking the portal with your gray-box account you find a SQL injection that dumps customer payment data. It is a critical vulnerability.",
        choices: [
          { t: "Tell Bu Sinta immediately, keep the details need-to-know, and document the evidence with logs and screenshots", next: "s5", score: 25, fb: "Responsibility and confidentiality: inform the client immediately; evidence is tool logs and screenshots." },
          { t: "Keep digging for a week to find more, then mention everything in the final report", next: "s5", score: -20, fb: "A critical vulnerability must be reported to the client immediately." },
          { t: "Post a teaser about it on social media", next: "s5", score: -30, fb: "Public disclosure breaks confidentiality and can cause reputational damage." }
        ]
      },
      s5: {
        who: "Bu Sinta",
        text: "\"The attack phase is over. What do we do now?\"",
        choices: [
          { t: "Remove test accounts and backdoors, restore systems, deliver the written report, brief management orally, then run a follow-up test to validate the fixes", next: "endWin", score: 25, fb: "That is the whole post-attack phase, including remediation validation." },
          { t: "Send the report and an oral briefing, but skip the retest", next: "endMeh", score: 0, fb: "Good reporting, but you cannot be sure the fixes work without remediation validation." },
          { t: "Leave a test account in place 'for next year' and send a one-page summary", next: "endLose", score: -30, fb: "Leftover backdoors and test accounts are a new vulnerability you created." }
        ]
      },
      endWin: { who: "Bu Sinta", text: "\"Clear scope, no downtime, a critical bug found and fixed, and a retest to prove it. Raka, you're hired for the annual test too.\" Operation Garuda Shield is a textbook engagement.", end: "win" },
      endMeh: { who: "Bu Sinta", text: "\"Thanks for the report.\" PT Garuda Pay patches the SQL injection, though nobody ever verified that it stayed fixed.", end: "meh" },
      endLose: { who: "Narrator", text: "An attacker finds your forgotten test account six months later and uses it to enter PT Garuda Pay. The client's lawyers want to talk to you about liability.", end: "lose" }
    }
  };

  /* --------------------------------------------------------------- FLOWS */
  D["m12-engflow"] = {
    title: "A test engagement, end to end",
    icon: "🛰️",
    intro: "Follow Raka's engagement through pre-attack, attack and post-attack. Press Play and watch each phase unfold.",
    w: 760, h: 330, xp: 30,
    nodes: [
      { id: "client", label: "Client", icon: "🏢", x: 100, y: 150, sub: "PT Garuda Pay" },
      { id: "tester", label: "Pen tester", icon: "🥷", x: 340, y: 150, sub: "ready" },
      { id: "target", label: "Target systems", icon: "🖥️", x: 590, y: 70, sub: "web, network, apps" },
      { id: "report", label: "Report", icon: "📑", x: 590, y: 245, sub: "" }
    ],
    links: [["client", "tester"], ["tester", "target"], ["tester", "report"]],
    start: "Three phases ahead: pre-attack, attack, post-attack.",
    steps: [
      { from: "client", to: "tester", label: "scope + goals", color: "blue", note: "<b>PRE-ATTACK.</b> Define scope, objectives and timelines, and pick Black, Gray or White Box.", set: { tester: "planning" } },
      { from: "client", to: "tester", label: "signed OK", color: "green", note: "Explicit <b>written authorization</b> and rules of engagement are agreed before anything else.", set: { tester: "authorized" }, mark: { tester: "good" } },
      { note: "<b>Passive recon:</b> public records, company website, social media (OSINT). Nothing touches the target yet.", set: { tester: "OSINT" } },
      { from: "tester", to: "target", label: "port scan", color: "cyan", note: "<b>Active recon:</b> port scanning, network mapping and service enumeration.", set: { target: "ports mapped" } },
      { from: "tester", to: "target", label: "SQLi / XSS", color: "red", note: "<b>ATTACK.</b> Imitate real attacks: SQL injection, XSS and privilege escalation with tools like Metasploit and Burp Suite.", mark: { target: "warn" }, set: { target: "vuln found" } },
      { from: "tester", to: "target", label: "persist + pivot", color: "red", note: "Maintain access (simulated backdoors, rootkits) and test lateral movement to expose weak segmentation. Every action is documented.", mark: { target: "bad" }, set: { target: "access kept" } },
      { from: "tester", to: "client", label: "critical vuln!", color: "amber", note: "A critical finding is reported to the client <b>immediately</b>.", set: { client: "alerted" }, mark: { client: "warn" } },
      { from: "tester", to: "target", label: "clean up", color: "green", note: "<b>POST-ATTACK.</b> Remove all changes: backdoors, test accounts. Restore systems to their original state.", mark: { target: "" }, set: { target: "restored" } },
      { from: "tester", to: "report", label: "logs + shots", color: "purple", note: "The report lists vulnerabilities, how they were exploited, success estimates and business impact, with tool logs and screenshots as evidence.", set: { report: "written" } },
      { from: "report", to: "client", label: "oral + written", color: "purple", note: "An oral report to management summarizes risk and remediation priorities.", mark: { client: "good" }, set: { client: "informed" } },
      { from: "client", to: "target", label: "patches", color: "green", note: "The client fixes: patches, network restrictions, better access control policies.", set: { target: "patched" } },
      { from: "tester", to: "target", label: "retest", color: "cyan", note: "<b>Remediation validation:</b> a follow-up test confirms the fixes worked. Plan regular tests, such as annually or after significant infrastructure changes.", mark: { target: "good" }, set: { tester: "mission done" } }
    ]
  };

  D["m12-redblueflow"] = {
    title: "Red team vs blue team",
    icon: "🔴",
    intro: "A red team engagement is holistic, prolonged and stealthy. The blue team's job is to notice and respond in real time.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "red", label: "Red team", icon: "🔴", x: 100, y: 150, sub: "offensive" },
      { id: "org", label: "Organization", icon: "🏢", x: 380, y: 150, sub: "" },
      { id: "blue", label: "Blue team", icon: "🔵", x: 660, y: 150, sub: "defensive" }
    ],
    links: [["red", "org"], ["org", "blue"]],
    start: "The red team has authorization and a goal. The blue team may not know the exact timing.",
    steps: [
      { from: "red", to: "org", label: "phishing mail", color: "red", note: "Multi-vector attack begins: a social engineering email aimed at staff.", set: { org: "user clicked" }, mark: { org: "warn" } },
      { from: "red", to: "org", label: "stealthy foothold", color: "red", note: "The red team keeps a low profile to see whether detection works.", mark: { org: "bad" }, set: { org: "foothold" } },
      { from: "org", to: "blue", label: "odd alert", color: "amber", note: "Logs and sensors send suspicious activity to the defenders.", set: { blue: "investigating" }, mark: { blue: "warn" } },
      { from: "blue", to: "org", label: "contain", color: "blue", note: "The blue team detects and mitigates in real time, isolating the compromised host.", mark: { org: "good", blue: "good" }, set: { org: "contained" } },
      { note: "A red team test evaluates <b>incident response and overall security strategy</b>, not only technical bugs. Findings feed the report and the follow-up." }
    ]
  };

  /* ------------------------------------------------------------ GLOSSARY */
  G.push(
    { t: "Penetration testing", d: "Authorized, proactive simulation of real-world attacks to find vulnerabilities before attackers do.", g: "M12" },
    { t: "Security audit", d: "Assessment of compliance with regulations, policies and legal frameworks.", g: "M12" },
    { t: "Vulnerability assessment", d: "Identifying, classifying and prioritizing weaknesses, without testing exploitability.", g: "M12" },
    { t: "Black box test", d: "Zero-knowledge test that simulates an external hacker.", g: "M12" },
    { t: "Gray box test", d: "Partial-knowledge test, e.g. with limited-privilege accounts; simulates an insider.", g: "M12" },
    { t: "White box test", d: "Full-knowledge test with source code and topology; suited to comprehensive audits.", g: "M12" },
    { t: "Red team / blue team", d: "Red = offensive testers; blue = defenders who detect and respond in real time.", g: "M12" },
    { t: "Pre-attack phase", d: "Planning and reconnaissance: scope, authorization, rules of engagement, passive and active recon.", g: "M12" },
    { t: "Attack phase", d: "Exploitation and maintaining access, with documentation and no unnecessary damage.", g: "M12" },
    { t: "Post-attack phase", d: "Cleanup, reporting, remediation and a follow-up test.", g: "M12" },
    { t: "Rules of engagement", d: "Agreed boundaries for the test, set before attacking.", g: "M12" },
    { t: "Passive vs active recon", d: "Passive uses public sources (OSINT); active touches the target with scanning and enumeration.", g: "M12" },
    { t: "OSSTMM", d: "Open-Source Security Testing Methodology Manual by Pete Herzog, built on measurable metrics.", g: "M12" },
    { t: "ISSAF", d: "Information Systems Security Assessment Framework, supported by OISSG, no longer actively maintained.", g: "M12" },
    { t: "NIST SP 800-115", d: "Technical Guide to Information Security Testing and Assessment: planning, execution, reporting.", g: "M12" },
    { t: "PTES", d: "Penetration Testing Execution Standard, from pre-engagement to reporting.", g: "M12" },
    { t: "CREST", d: "Council for Registered Ethical Security Testers, a not-for-profit accreditation body.", g: "M12" },
    { t: "Alarm fatigue", d: "A defender team overloaded by alerts from simulated attacks.", g: "M12" },
    { t: "Written authorization", d: "Explicit signed consent with documented scope; the first ethical rule of pen testing.", g: "M12" },
    { t: "Remediation validation", d: "A follow-up test to confirm fixes work; the last stage of the post-attack phase.", g: "M12" },
    { t: "Indirect testing", d: "Collecting evidence that an exploit is likely rather than exploiting directly, to avoid DoS conditions.", g: "M12" }
  );
})();
