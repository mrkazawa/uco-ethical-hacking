/* Module 11 — Cloud Computing Threats and Countermeasures : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------------------------------------------------------- BOSS */
  D["m11-quiz"] = {
    title: "Boss fight: Nimbus the Bucket Bandit",
    boss: "Nimbus the Bucket Bandit ☁️",
    bossIcon: "☁️",
    xp: 120,
    pick: 10,
    hearts: 4,
    flag: "EHE{the_cloud_is_just_someone_elses_computer}",
    questions: [
      { q: "Which cloud characteristic lets users provision resources without human interaction from the provider?", a: ["On-demand self-service", "Resource pooling", "Measured service", "Broad network access"], why: "Self-service provisioning is the first characteristic in the book's list." },
      { q: "Which characteristic is the 'pay-per-use' metering?", a: ["Measured service", "Rapid elasticity", "Resource pooling", "Automated management"], why: "Measured service means you pay for what you use." },
      { q: "A multi-tenant model where resources are dynamically assigned is called...", a: ["Resource pooling", "Rapid elasticity", "On-demand self-service", "Measured service"], why: "Tenants share a pool of physical and virtual resources." },
      { q: "Amazon EC2 and Rackspace are the book's examples of...", a: ["IaaS", "PaaS", "SaaS", "FaaS"], why: "IaaS rents compute, storage and networking on demand." },
      { q: "Which model does the book describe as having <i>lower security risk than IaaS</i>?", a: ["PaaS", "IaaS", "CaaS", "SECaaS"], why: "PaaS: the provider secures more of the stack." },
      { q: "Google Docs and Salesforce CRM are examples of...", a: ["SaaS", "PaaS", "IaaS", "IDaaS"], why: "SaaS delivers applications through a browser." },
      { q: "Which service model provides SSO, MFA and Identity Governance and Administration?", a: ["IDaaS", "SECaaS", "CaaS", "FaaS"], why: "Okta, OneLogin and Azure Active Directory are the book's IDaaS examples." },
      { q: "A disadvantage of IDaaS with SSO is that...", a: ["Compromising the SSO system can give access to many applications", "It needs physical hardware", "It cannot support MFA", "It only works on-premises"], why: "One key opens many doors." },
      { q: "Which model delivers SIEM, IDS, anti-malware and pen-testing as a cloud service?", a: ["SECaaS", "IDaaS", "IaaS", "CaaS"], why: "Security-as-a-Service; Microsoft Sentinel is the book's example." },
      { q: "Which model 'inherits features of both IaaS and PaaS'?", a: ["CaaS", "SaaS", "FaaS", "SECaaS"], why: "Container-as-a-Service: containers and clusters as a service." },
      { q: "Which model does not charge you when your code is not running?", a: ["FaaS (serverless)", "IaaS", "SaaS", "CaaS"], why: "AWS Lambda, Google Cloud Functions and Azure Functions are FaaS examples." },
      { q: "Regardless of service type, which items does the customer always remain responsible for in the book?", a: ["Data, endpoints, user accounts and access management", "Physical hardware", "The hypervisor", "Data-center power"], why: "The book says the customer always keeps data, endpoints, accounts and access management." },
      { q: "In the book's shared responsibility description, what does the provider take on?", a: ["Physical hardware and the cloud platform", "Customer passwords", "User access permissions", "Customer encryption choices"], why: "Even so, you must set strong passwords, manage permissions and enable encryption." },
      { q: "Which deployment model is exclusively for one organization behind its own firewall?", a: ["Private cloud", "Community cloud", "Public cloud", "Hybrid cloud"], why: "Private cloud makes SOX, PCI DSS and HIPAA compliance easier." },
      { q: "A disadvantage specific to community cloud is...", a: ["Lack of a legal entity in case of liability", "High cost and on-site maintenance", "Total dependency on the internet", "Vendor lock-in through proprietary APIs"], why: "A shared community cloud has no single legal entity to answer for liability." },
      { q: "Which deployment model spreads workloads across several cloud vendors under one interface?", a: ["Multi-cloud", "Hybrid cloud", "Community cloud", "Public cloud"], why: "Multi-cloud lowers vendor lock-in and DDoS risk but increases the attack surface." },
      { q: "Which layers make up the book's cloud storage architecture?", a: ["Front-end, middleware, back-end", "Presentation, application, data", "Edge, fog, core", "Perception, network, application"], why: "Middleware handles replication and de-duplication." },
      { q: "Which storage type stores data as objects with metadata and unique IDs?", a: ["Object storage", "Block storage", "File storage", "Tape storage"], why: "Block storage suits databases and VMs; file storage uses directories." },
      { q: "Which container property differs from VMs?", a: ["Containers share a single host operating system", "Each container has its own hypervisor", "Containers boot in minutes", "Containers use hardware-level isolation"], why: "VMs have independent OSes; containers are lightweight, kernel-level isolated." },
      { q: "Which Docker command lists all containers, including stopped ones?", a: ["docker ps -a", "docker ps", "docker images", "docker search"], why: "docker ps shows only running containers." },
      { q: "Which Docker tool defines multi-container apps in a single YAML file?", a: ["Docker Compose", "Docker Swarm", "Docker Hub", "Dockerfile"], why: "Swarm clusters engines; Compose describes multi-container apps." },
      { q: "Kubernetes was created by...", a: ["Google", "Docker Inc.", "Red Hat", "Amazon"], why: "Open-source container orchestration from Google." },
      { q: "Which Kubernetes feature replaces failed containers automatically?", a: ["Self-healing", "Automatic bin packing", "Service discovery", "Storage orchestration"], why: "Self-healing restarts and replaces broken containers." },
      { q: "A 'noisy neighbor' container causes...", a: ["Resource exhaustion/DoS for other containers", "Image tampering", "DNS poisoning", "Token theft"], why: "Mitigate with resource limits and requests." },
      { q: "Which tools scan container images in the book's supply-chain defense?", a: ["Trivy and Clair", "Kustomize and Pacu", "lazys3 and Nimbostratus", "mbtget and Flowmon"], why: "Kustomize helps with misconfigured containers; Trivy and Clair scan images." },
      { q: "OWASP Cloud risk R1 is...", a: ["Accountability and Data Risks", "User Identity Federation", "Legal and Regulatory Compliance", "Business Continuity and Resiliency"], why: "R1 is about loss of data accountability and control." },
      { q: "OWASP Cloud risk R7 is...", a: ["Multi-Tenancy and Physical Security", "Service and Data Integration", "Infrastructure Security", "Non-Production Environment Exposure"], why: "Inadequate logical segregation lets tenants interfere with each other." },
      { q: "OWASP Cloud risk R10 is...", a: ["Non-Production Environment Exposure", "Infrastructure Security", "Service and Data Integration", "Accountability and Data Risks"], why: "Dev and test environments raise the risk of unauthorized access." },
      { q: "The 2019 Facebook breach of 540 million records was caused by...", a: ["A misconfigured cloud database", "A SOAP wrapping flaw", "A SIM swap", "A Graph API leak"], why: "Data breach / misconfiguration, per the book." },
      { q: "The Uber 2016 incident (57 million accounts) illustrates...", a: ["Insecure APIs", "Account hijacking via View As", "Cryptojacking", "Cloudborne"], why: "The book lists Uber 2016 under insecure APIs." },
      { q: "Yahoo 2013 (3 billion accounts) illustrates...", a: ["Account hijacking", "Insecure APIs", "Misconfiguration", "Container vulnerabilities"], why: "Yahoo 2013 is the book's account hijacking example." },
      { q: "What are the three insider threat types in the book?", a: ["Malicious, unintentional, compromised", "Internal, external, hybrid", "Active, passive, dormant", "Privileged, standard, guest"], why: "Capital One 2019 and Tesla 2018 are the insider examples." },
      { q: "The Tesla 2018 Kubernetes incident exploited...", a: ["An unprotected console, used to mine cryptocurrency", "A SOAP wrapping flaw", "A leaked laptop", "A public S3 bucket"], why: "Container vulnerability: poorly secured Kubernetes console." },
      { q: "Operation Cloud Hopper (2017) targeted...", a: ["Managed service providers", "Container registries", "Social networks", "Bare-metal BMCs"], why: "APT10's campaign hit MSPs and, through them, their customers." },
      { q: "Which attack needs a malicious VM on the same physical host as the victim?", a: ["Side-channel attack", "Wrapping attack", "Man-in-the-Cloud", "Cloudborne"], why: "Co-residence lets the attacker watch shared resources such as the CPU cache." },
      { q: "A wrapping attack targets...", a: ["SOAP/XML signature validation", "The Docker daemon", "OAuth tokens in the browser", "BMC firmware"], why: "The attacker relocates the body so the original signature still validates." },
      { q: "Man-in-the-Cloud (MITC) abuses...", a: ["Cloud file-sync services and synchronization tokens", "SOAP signatures", "BMC firmware", "Docker registries"], why: "Google Drive and Dropbox are the book's examples." },
      { q: "Which JavaScript miners does the book name for cloud cryptojacking?", a: ["CoinHive and Cryptoloot", "Mirai and Zeus", "Pacu and lazys3", "Trivy and Clair"], why: "Attackers hide them with encoding, redirects and obfuscation." },
      { q: "Cloudborne plants a backdoor in...", a: ["The BMC firmware of a bare-metal server", "The Docker daemon", "The hypervisor cache", "An S3 bucket policy"], why: "It survives a re-assignment of the server if the firmware is not re-flashed." },
      { q: "Which tool brute-forces S3 bucket names using permutations?", a: ["lazys3", "Pacu", "Nimbostratus", "Qualys"], why: "lazys3 is a Ruby script that guesses bucket names from a company name." },
      { q: "Qualys Enterprise TruRisk Platform prioritizes risks by...", a: ["Business impact, not only CVSS/EPSS scores", "Vendor popularity", "Alphabetical order", "Container size"], why: "That is how the book describes it." }
    ]
  };
  F.push({ code: "EHE{the_cloud_is_just_someone_elses_computer}", m: "m11", title: "Nimbus's stolen bucket", hint: "Beat the Module 11 boss" });

  /* ------------------------------------------------------------ CLASSIFY */
  D["m11-shared"] = {
    title: "Who owns the risk?",
    icon: "🤝",
    prompt: "Using the book's statements on shared responsibility, decide whether each item is always the customer's job or is taken on by the cloud provider.",
    cols: 2,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "cust", label: "Always the customer", icon: "🧑‍💻", desc: "no matter the service type" },
      { id: "prov", label: "The provider", icon: "🏢", desc: "what the provider takes on" }
    ],
    items: [
      { t: "Your data stored in the cloud", b: "cust", why: "Data stays your responsibility whatever the service type." },
      { t: "Endpoints (staff laptops and phones)", b: "cust", why: "Endpoints are always the customer's." },
      { t: "User accounts", b: "cust", why: "Accounts are always the customer's." },
      { t: "Access management (who can access what)", b: "cust", why: "Always the customer's." },
      { t: "Choosing strong passwords", b: "cust", why: "The book's example: even if the provider secures the infrastructure, you set strong passwords." },
      { t: "Managing permissions for your staff", b: "cust", why: "Permissions are part of access management." },
      { t: "Turning on encryption for your data", b: "cust", why: "The book says to enable encryption yourself." },
      { t: "The physical servers and hardware", b: "prov", why: "The provider takes on physical hardware." },
      { t: "The cloud platform itself", b: "prov", why: "The provider takes on the cloud platform." },
      { t: "Hardware in the provider's data center", b: "prov", why: "Physical hardware belongs to the provider." }
    ]
  };

  D["m11-models"] = {
    title: "Service model matchmaker",
    icon: "🍔",
    prompt: "Match each clue to the cloud service model: IaaS, PaaS, SaaS, IDaaS or FaaS.",
    cols: 5,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "iaas", label: "IaaS", icon: "🖥️", desc: "infrastructure" },
      { id: "paas", label: "PaaS", icon: "🛠️", desc: "platform" },
      { id: "saas", label: "SaaS", icon: "📄", desc: "software" },
      { id: "idaas", label: "IDaaS", icon: "🪪", desc: "identity" },
      { id: "faas", label: "FaaS", icon: "⚡", desc: "functions / serverless" }
    ],
    items: [
      { t: "Amazon EC2", b: "iaas", why: "EC2 is the book's IaaS example." },
      { t: "Rent virtual machines, storage and networking on demand", b: "iaas", why: "That is the IaaS definition." },
      { t: "Google App Engine", b: "paas", why: "App Engine is a PaaS example." },
      { t: "Build, test and deploy apps without managing hardware or OS", b: "paas", why: "PaaS definition." },
      { t: "Google Docs in your browser", b: "saas", why: "Google Docs is the book's SaaS example." },
      { t: "Google Calendar", b: "saas", why: "A SaaS application." },
      { t: "Okta", b: "idaas", why: "Okta is an IDaaS example." },
      { t: "Single sign-on and MFA delivered by a third party", b: "idaas", why: "IDaaS covers SSO, MFA and IGA." },
      { t: "Microsoft Azure Active Directory", b: "idaas", why: "Listed as IDaaS in the book." },
      { t: "AWS Lambda", b: "faas", why: "Lambda is a FaaS example." },
      { t: "Run code with no servers to manage and no charge when idle", b: "faas", why: "FaaS is serverless." }
    ]
  };

  D["m11-countermeasures"] = {
    title: "Attack to antidote",
    icon: "💊",
    prompt: "Match each countermeasure from the book to the cloud attack it fights.",
    cols: 5,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "side", label: "Side-channel", icon: "👥", desc: "co-resident VM" },
      { id: "wrap", label: "Wrapping", icon: "🎁", desc: "SOAP / XML" },
      { id: "mitc", label: "Man-in-the-Cloud", icon: "🔑", desc: "sync tokens" },
      { id: "crypto", label: "Cryptojacking", icon: "⛏️", desc: "stolen CPU" },
      { id: "borne", label: "Cloudborne", icon: "🧬", desc: "BMC firmware" }
    ],
    items: [
      { t: "Monitor repeated access to local memory, hypervisor or shared cache", b: "side", why: "A side-channel defense." },
      { t: "Lock down OS images and application instances", b: "side", why: "A side-channel defense." },
      { t: "XML schema validation", b: "wrap", why: "Detects the tampered SOAP message." },
      { t: "Authenticated encryption in the XML encryption spec", b: "wrap", why: "A wrapping-attack defense." },
      { t: "Cloud Access Security Broker (CASB)", b: "mitc", why: "A MITC defense." },
      { t: "Harden token expiration policies", b: "mitc", why: "Stolen sync tokens should not live forever." },
      { t: "Keep encryption keys outside the same cloud service", b: "mitc", why: "A MITC defense." },
      { t: "CoinBlocker blacklist / blackholing in the firewall", b: "crypto", why: "Blocks mining scripts." },
      { t: "Use encrypted SSH key pairs instead of passwords", b: "crypto", why: "A cryptojacking countermeasure." },
      { t: "Browser extensions that terminate CoinHive-like scripts", b: "crypto", why: "Cryptojacking defense." },
      { t: "Sanitize server firmware before assigning to a new customer", b: "borne", why: "Stops the backdoor surviving." },
      { t: "Keep provider firmware up to date", b: "borne", why: "A Cloudborne defense." }
    ]
  };

  D["m11-breaches"] = {
    title: "Match the breach to the threat",
    icon: "📰",
    prompt: "These are the book's real-world examples. Which cloud threat does each one illustrate?",
    cols: 5,
    xp: 60,
    pass: 0.8,
    buckets: [
      { id: "breach", label: "Data breach / misconfiguration", icon: "💧", desc: "exposed data" },
      { id: "api", label: "Insecure APIs", icon: "🔌", desc: "weak API security" },
      { id: "hijack", label: "Account hijacking", icon: "🎣", desc: "stolen accounts" },
      { id: "insider", label: "Insider threats / IAM", icon: "🕵️", desc: "people and permissions" },
      { id: "container", label: "Container vulnerabilities", icon: "📦", desc: "images and clusters" }
    ],
    items: [
      { t: "Facebook 2019: 540 million records in a misconfigured cloud database", b: "breach", why: "Data breach caused by misconfiguration." },
      { t: "Amazon S3 2017: 1.4 billion records exposed", b: "breach", why: "A misconfiguration example." },
      { t: "Accenture 2017: 137 GB exposed", b: "breach", why: "Another misconfiguration example." },
      { t: "Uber 2016: 57 million accounts", b: "api", why: "Book's insecure API example." },
      { t: "T-Mobile 2023: 37 million customers, API lacking authorization", b: "api", why: "An unprotected API." },
      { t: "Yahoo 2013: 3 billion accounts", b: "hijack", why: "Account hijacking example." },
      { t: "Twitter 2020: Bitcoin scam through social engineering", b: "hijack", why: "Listed under account hijacking." },
      { t: "Capital One 2019: misconfigured firewall + excessive permissions, $80 million fine", b: "insider", why: "The book uses it for insider threats and Inadequate IAM." },
      { t: "Tesla 2018: a disgruntled employee leaked data", b: "insider", why: "Insider threat example." },
      { t: "Tesla Kubernetes 2018: unprotected console used for crypto mining", b: "container", why: "Container vulnerability example." },
      { t: "Docker Hub 2019: 190,000+ users affected", b: "container", why: "Container vulnerability example." }
    ]
  };

  /* --------------------------------------------------------------- ORDER */
  D["m11-hopperorder"] = {
    title: "Operation Cloud Hopper, step by step",
    icon: "🐇",
    prompt: "Put the seven stages of a Cloud Hopper supply-chain attack in order.",
    xp: 50,
    items: [
      "Reconnaissance and initial access",
      "Command-and-control setup (spoofed domains)",
      "Execution using file-less malware",
      "Lateral movement",
      "Impersonation of a trusted service provider",
      "Persistence and data exfiltration",
      "Trust exploitation and widespread impact"
    ],
    notes: [
      "Spear-phishing with custom malware targets the managed service provider.",
      "Spoofed domains hide the C&C traffic.",
      "PowerShell and PowerSploit scripts run in memory.",
      "The attackers spread inside the MSP network.",
      "They look like a legitimate provider to the customers.",
      "Data is gathered and sent out; access stays.",
      "The provider's trust is used to hit its many clients."
    ]
  };

  D["m11-cryptoorder"] = {
    title: "Cryptojacking in four moves",
    icon: "⛏️",
    prompt: "Order the four steps of cloud cryptojacking.",
    xp: 50,
    items: [
      "The attacker compromises a cloud service by embedding a mining script",
      "A victim connects and the script executes in their browser",
      "The victim's machine mines on the attacker's behalf and adds a new block",
      "The attacker is rewarded with coins for each block"
    ],
    notes: [
      "Scripts such as CoinHive or Cryptoloot may be hidden with encoding or redirects.",
      "The victim usually notices only a slow, hot computer.",
      "The victim's CPU does the work.",
      "The attacker takes the profit."
    ]
  };

  /* ------------------------------------------------------------ SCENARIO */
  D["m11-migration"] = {
    title: "Mission: Kopi Awan goes to the cloud",
    icon: "☕",
    intro: "PT Kopi Awan, a coffee chain, is moving its online ordering to the cloud. You are Putri, the cloud security engineer. Launch day is in two weeks.",
    meter: "Security posture",
    xp: 80,
    flag: "EHE{mfa_before_launch_day}",
    start: "s1",
    nodes: {
      s1: {
        who: "Bu Lestari (founder)",
        text: "\"The provider says the cloud is secure, so we can relax, right?\"",
        choices: [
          { t: "Explain: the provider handles physical hardware and the platform; <b>we</b> keep data, endpoints, accounts and access management", next: "s2", score: 20, fb: "That is the shared responsibility message from the book." },
          { t: "\"Yes, the provider handles everything.\"", next: "s2", score: -25, fb: "You always remain responsible for your data, accounts and access, no matter the service type." },
          { t: "\"Let's hire a consultant after launch.\"", next: "s2", score: -5, fb: "Security work delayed is risk accumulated." }
        ]
      },
      s2: {
        who: "Andre (developer)",
        text: "\"I put the menu photos and the customer export CSVs in the same storage bucket and made it public so the app loads fast.\"",
        choices: [
          { t: "Make it private, split public assets from customer data, apply least-privilege access and encrypt it", next: "s3", score: 20, fb: "Misconfigured storage is how Amazon S3 2017 and Accenture 2017 happened." },
          { t: "Keep it public but give the bucket a hard-to-guess name", next: "s2b", score: -20, fb: "Tools like lazys3 brute-force bucket names from permutations, so obscurity is not protection." },
          { t: "Leave it until after launch", next: "s2b", score: -25, fb: "Public data stays public until fixed." }
        ]
      },
      s2b: {
        who: "A friendly researcher",
        text: "An email arrives: \"I found your bucket by guessing names and could list the files. Please fix it.\"",
        choices: [
          { t: "Close it, rotate exposed credentials, review the logs and tell affected customers", next: "s3", score: 10, fb: "Containment and honest notification limit the damage." },
          { t: "Ignore the email", next: "s3", score: -20, fb: "Ignoring a warning turns a near-miss into a breach." }
        ]
      },
      s3: {
        who: "Putri (you)",
        text: "A week after launch the cloud bill triples and web instances run at 100% CPU. Andre says maybe the promo went viral.",
        choices: [
          { t: "Investigate for cryptojacking: check unusual processes and scripts, patch web servers, switch to SSH key pairs, block mining domains", next: "s4", score: 20, fb: "Matches the book's cryptojacking countermeasures." },
          { t: "Just scale up the servers", next: "s4", score: -20, fb: "Scaling up pays for the attacker's mining." }
        ]
      },
      s4: {
        who: "Bu Lestari",
        text: "\"Alright. What do we put in place for the long term?\"",
        choices: [
          { t: "MFA for everyone, RBAC with least privilege, logging and monitoring, patch SLAs and a review of the provider's audits", next: "endWin", score: 20, fb: "Authentication, IAM and monitoring close the common cloud holes." },
          { t: "Buy a cloud security tool and trust it completely", next: "endMeh", score: 0, fb: "A tool helps, but without MFA and IAM discipline the same holes remain." },
          { t: "Skip MFA, it annoys the staff", next: "endLose", score: -25, fb: "Missing MFA drives account hijacking and data breaches." }
        ]
      },
      endWin: { who: "Bu Lestari", text: "\"Orders are flowing and nobody's data is on the internet. Thank you, Putri!\" Kopi Awan runs safely in the cloud.", end: "win" },
      endMeh: { who: "Narrator", text: "Kopi Awan survives, but an admin account without MFA remains the weak link.", end: "meh" },
      endLose: { who: "Narrator", text: "A phished admin password and no MFA give an attacker the keys. The headlines read 'Coffee chain leaks customer data'.", end: "lose" }
    }
  };

  /* --------------------------------------------------------------- FLOWS */
  D["m11-cryptoflow"] = {
    title: "Cloud cryptojacking",
    icon: "⛏️",
    intro: "Your browser becomes an unpaid coin miner. Press Play to see the four steps from the book.",
    w: 760, h: 330, xp: 20,
    nodes: [
      { id: "atk", label: "Attacker", icon: "😈", x: 90, y: 90, sub: "" },
      { id: "svc", label: "Cloud web service", icon: "☁️", x: 330, y: 90, sub: "misconfigured" },
      { id: "vic", label: "Visitor's browser", icon: "💻", x: 570, y: 90, sub: "" },
      { id: "chain", label: "Blockchain", icon: "⛓️", x: 570, y: 235, sub: "" }
    ],
    links: [["atk", "svc"], ["svc", "vic"], ["vic", "chain"], ["chain", "atk"]],
    start: "A normal-looking site is running on a cloud instance. Something has been added to it.",
    steps: [
      { from: "atk", to: "svc", label: "mining script", color: "red", note: "<b>1.</b> The attacker compromises the cloud service and embeds a JavaScript miner (CoinHive and Cryptoloot are the book's examples).", set: { svc: "miner embedded" }, mark: { svc: "bad" } },
      { from: "svc", to: "vic", label: "page + script", color: "amber", note: "<b>2.</b> A visitor connects, and the script executes in their browser. The code may be hidden with encoding or redirects.", set: { vic: "CPU 100%" }, mark: { vic: "warn" } },
      { from: "vic", to: "chain", label: "new block", color: "purple", note: "<b>3.</b> The visitor's machine mines on the attacker's behalf and adds a new block.", mark: { vic: "bad" } },
      { from: "chain", to: "atk", label: "coins", color: "green", note: "<b>4.</b> The attacker is rewarded with coins for each block.", set: { atk: "profit" } },
      { note: "<b>Defend:</b> strong passwords, patched web servers, encrypted SSH key pairs, CoinBlocker blacklists in the firewall, DOM and JavaScript monitoring, ad-blockers and miner-killing extensions.", mark: { svc: "good", vic: "good" } }
    ]
  };

  D["m11-mitcflow"] = {
    title: "Man-in-the-Cloud token theft",
    icon: "🕵️",
    intro: "No password cracking here: the attacker steals the sync token that cloud storage trusts.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "vic", label: "Victim PC", icon: "💻", x: 100, y: 190, sub: "syncing normally" },
      { id: "atk", label: "Attacker", icon: "😈", x: 380, y: 70, sub: "" },
      { id: "sync", label: "Cloud storage", icon: "🗂️", x: 660, y: 190, sub: "Drive / Dropbox" }
    ],
    links: [["vic", "sync"], ["vic", "atk"], ["atk", "sync"]],
    start: "The victim's Google Drive or Dropbox client trusts a synchronization token.",
    steps: [
      { from: "atk", to: "vic", label: "phish / bad add-on", color: "red", note: "A phishing email or malicious browser extension delivers malicious code.", set: { vic: "malware installed" }, mark: { vic: "warn" } },
      { from: "vic", to: "atk", label: "sync token", color: "red", note: "The code steals the <b>synchronization token</b>.", set: { atk: "holds token" }, mark: { atk: "bad" } },
      { from: "atk", to: "sync", label: "token", color: "red", note: "The attacker presents the token and the service believes it is the victim's device.", mark: { sync: "bad" }, set: { sync: "attacker has access" } },
      { from: "sync", to: "atk", label: "victim's files", color: "red", note: "Files can be read, planted or exfiltrated while the victim sees nothing odd." },
      { note: "Later the attacker <b>restores the original token</b> to stay undetected.", set: { atk: "token restored" } },
      { note: "<b>Defend:</b> email security gateway, hardened token expiration, antivirus, <b>CASB</b>, monitoring for token abuse, 2FA, and encrypting cloud data with keys kept outside that cloud service.", mark: { vic: "good", sync: "good", atk: "" } }
    ]
  };

  D["m11-containerflow"] = {
    title: "Container escape path",
    icon: "📦",
    intro: "How an untrusted image and a root container can turn into a host takeover, and how to stop it.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "reg", label: "Public registry", icon: "🏪", x: 90, y: 150, sub: "" },
      { id: "app", label: "App container", icon: "📦", x: 290, y: 150, sub: "" },
      { id: "host", label: "Host OS", icon: "🖥️", x: 490, y: 150, sub: "shared kernel" },
      { id: "nb", label: "Neighbor containers", icon: "📦", x: 670, y: 150, sub: "" }
    ],
    links: [["reg", "app"], ["app", "host"], ["host", "nb"]],
    variants: [
      {
        name: "Careless setup",
        start: "An image is pulled from a public registry and run as root.",
        steps: [
          { from: "reg", to: "app", label: "pull image", color: "amber", note: "The team pulls an image from a public registry without scanning it. That is the supply-chain risk.", set: { app: "unscanned, runs as root" }, mark: { app: "warn" } },
          { note: "The image contains a vulnerability. The container is root and has no resource limits.", mark: { app: "bad" } },
          { from: "app", to: "host", label: "breakout", color: "red", note: "Container breakout: because containers share the host kernel and run as root, the attacker reaches the <b>host</b>.", set: { host: "compromised" }, mark: { host: "bad" } },
          { from: "host", to: "nb", label: "spread / hog CPU", color: "red", note: "Other containers are affected, and a runaway neighbor can exhaust resources for everyone (DoS).", mark: { nb: "bad" }, set: { nb: "starved / hit" } }
        ]
      },
      {
        name: "Hardened setup",
        start: "Same plan, with the book's countermeasures applied.",
        steps: [
          { from: "reg", to: "app", label: "signed image", color: "green", note: "Images come from a private registry, are signed, and are scanned with <b>Trivy</b> or <b>Clair</b> first.", set: { app: "scanned + least privilege" }, mark: { app: "good" } },
          { from: "app", to: "host", label: "breakout try", color: "red", drop: true, note: "Secure runtimes and least privilege (no root) block the breakout attempt.", mark: { host: "good" }, set: { host: "isolated" } },
          { from: "app", to: "nb", label: "noisy load", color: "amber", drop: true, note: "Resource limits and requests stop a noisy neighbor from starving others.", mark: { nb: "good" }, set: { nb: "protected" } },
          { note: "<b>Also:</b> use Kustomize for consistent configs, protect secrets, and monitor for visibility." }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------ GLOSSARY */
  G.push(
    { t: "Cloud computing", d: "On-demand IT delivered as metered services over networks.", g: "M11" },
    { t: "Resource pooling", d: "Multi-tenant model where physical and virtual resources are dynamically assigned to users.", g: "M11" },
    { t: "IaaS / PaaS / SaaS", d: "Rent infrastructure, a platform, or finished software as a service.", g: "M11" },
    { t: "IDaaS", d: "Identity-as-a-Service: SSO, MFA and identity governance from a third party.", g: "M11" },
    { t: "SECaaS", d: "Security-as-a-Service: pen-testing, IDS, anti-malware, SIEM delivered over the internet.", g: "M11" },
    { t: "CaaS / FaaS", d: "Containers as a service, or serverless functions billed only when they run.", g: "M11" },
    { t: "Shared responsibility", d: "Provider handles physical hardware and platform; you always keep data, endpoints, accounts and access management.", g: "M11" },
    { t: "Hybrid cloud", d: "Two or more cloud types (private, public, community) working together as separate entities.", g: "M11" },
    { t: "Multi-cloud", d: "Workloads spread across several cloud vendors, managed from one interface.", g: "M11" },
    { t: "Container", d: "A package of an app and its dependencies that shares the host OS kernel.", g: "M11" },
    { t: "Docker Compose / Swarm", d: "Compose defines multi-container apps in one YAML file; Swarm clusters Docker engines into one virtual host.", g: "M11" },
    { t: "Kubernetes", d: "Google-created open-source orchestrator for containers across many hosts.", g: "M11" },
    { t: "Noisy neighbor", d: "A container that hogs resources and starves the others; mitigated with limits and requests.", g: "M11" },
    { t: "Container breakout", d: "Escaping a container to reach the host, helped by root containers.", g: "M11" },
    { t: "Trivy / Clair", d: "Image scanners used against container supply-chain attacks.", g: "M11" },
    { t: "Insecure API", d: "An API lacking authentication, input validation or encryption; examples include Uber 2016 and T-Mobile 2023.", g: "M11" },
    { t: "Misconfiguration", d: "Default settings, public buckets and weak change management; a leading cause of cloud breaches.", g: "M11" },
    { t: "Side-channel attack", d: "A malicious co-resident VM extracts secrets from shared resources like the CPU cache.", g: "M11" },
    { t: "Wrapping attack", d: "Manipulating a SOAP/XML message so the signature still validates while the body is replaced.", g: "M11" },
    { t: "Man-in-the-Cloud", d: "Stealing a cloud file-sync token to access files without the password.", g: "M11" },
    { t: "Cloud Hopper", d: "APT10-style supply-chain attack through managed service providers using file-less malware.", g: "M11" },
    { t: "Cryptojacking", d: "Using a victim's resources to mine cryptocurrency, e.g. with CoinHive scripts.", g: "M11" },
    { t: "Cloudborne", d: "A backdoor in a bare-metal server's BMC firmware that persists across customers.", g: "M11" },
    { t: "CASB", d: "Cloud Access Security Broker: enforces security between users and cloud services.", g: "M11" }
  );
})();
