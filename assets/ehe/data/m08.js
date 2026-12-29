/* Module 08 — Web Application Attacks and Countermeasures : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------- BOSS QUIZ ---------------- */
  D["m08-quiz"] = {
    title: "Boss fight: Lord Injection",
    boss: "Lord Injection 💉",
    bossIcon: "💉",
    xp: 120, pick: 10, hearts: 4,
    flag: "EHE{parameterized_queries_rule}",
    questions: [
      { q: "Which HTTP error tells the browser that the requested resource does not exist?", a: ["404 (Not Found)", "403", "500", "301"], why: "A web server answers either with the page or with an error such as 404 Not Found." },
      { q: "In a web server's <i>server root</i>, which subdirectory holds the configuration files?", a: ["conf", "logs", "cgi-bin", "htdocs"], why: "The server root contains conf, logs and cgi-bin (and possibly bin, modules, temp)." },
      { q: "Which server-root subdirectory holds CGI scripts?", a: ["cgi-bin", "conf", "logs", "modules"], why: "cgi-bin is where the server's CGI scripts live." },
      { q: "Which virtual hosting type distinguishes sites by the domain name in the HTTP host header?", a: ["Name-based", "IP-based", "Port-based", "Path-based"], why: "Name-based hosting shares one IP address among many domains." },
      { q: "Which virtual hosting type gives each site its own IP address?", a: ["IP-based", "Name-based", "Port-based", "Alias-based"], why: "IP-based: unique IP per site. Port-based: same IP, different ports." },
      { q: "Which attack changes a DNS server's records so that domains point to a rogue DNS server?", a: ["DNS server hijacking", "Website defacement", "SSH brute force", "Parameter tampering"], why: "Users are redirected to a malicious site without noticing." },
      { q: "Which TCP port does SSH use, according to the book?", a: ["22", "21", "23", "443"], why: "SSH brute force targets TCP port 22." },
      { q: "Which two tools does the book name for SSH brute force on Linux?", a: ["Nmap and Ncrack", "Burp Suite and ZAP", "sqlmap and Nikto", "Wapiti and Vega"], why: "Nmap finds the SSH servers and Ncrack brute-forces them." },
      { q: "Which password attack combines a dictionary with brute force and extra numbers or symbols?", a: ["Hybrid attack", "Guessing", "Rainbow attack", "Passive attack"], why: "The book calls the hybrid attack the most powerful of the four." },
      { q: "Which is the most common password-cracking technique according to the book?", a: ["Guessing", "Hybrid attack", "Brute force", "Phishing"], why: "People pick predictable passwords (admin, qwerty, pet names), so guessing works." },
      { q: "What is THC Hydra?", a: ["A parallelized login cracker", "A SQL injection scanner", "A DAST tool", "A packet sniffer"], why: "Hydra supports a huge list of protocols (SSH, FTP, HTTP forms, RDP, Telnet...)." },
      { q: "Which tool is the DAST solution in the web server security section?", a: ["Open Text Fortify WebInspect", "THC Hydra", "HULK DoS", "MPack"], why: "WebInspect is the book's dynamic application security testing example." },
      { q: "On which kind of server should IIS <i>not</i> be installed?", a: ["A domain controller", "A DNS server", "A file server", "A proxy server"], why: "This is one of the web server hardening countermeasures." },
      { q: "What are the three layers of a web application architecture?", a: ["Client/presentation, business logic and database", "Access, core and distribution", "Network, transport and session", "Front, middle and cache"], why: "The book names the presentation (client), business logic and database layers." },
      { q: "Which kinds of pages does the web server forward to the application server?", a: ["Dynamic pages (.PHP, .ASP, .CFM)", "Static .html and .htm pages", "CSS files only", "Images only"], why: "Static pages are served directly; dynamic ones need an application server to run scripts." },
      { q: "What are the three operations in the web service architecture?", a: ["Publish, Find, Bind", "Get, Post, Put", "Register, Query, Update", "Request, Respond, Close"], why: "Service provider, requester and registry interact through publish, find and bind." },
      { q: "What is WSDL?", a: ["An XML file that lists what a web service can do", "A directory service for lookups", "A SOAP security extension", "A JSON schema"], why: "UDDI is the directory service; WS-Security is the SOAP security extension." },
      { q: "Which HTTP method creates a resource in REST (as the book lists it)?", a: ["POST", "GET", "PUT", "DELETE"], why: "GET retrieves, POST creates, PUT updates, DELETE removes." },
      { q: "Which web service style is XML-based, has strict standards and is common in banking and healthcare?", a: ["SOAP", "REST", "gRPC", "GraphQL"], why: "SOAP is strict and transport independent; REST commonly uses JSON." },
      { q: "In OWASP Top 10 (2021), what is A01?", a: ["Broken Access Control", "Injection", "Cryptographic Failure", "Insecure Design"], why: "Restrictions on what users may do are not properly enforced." },
      { q: "In OWASP Top 10 (2021), what is A03?", a: ["Injection", "Cryptographic Failure", "Insecure Design", "Server-Side Request Forgery"], why: "SQL, command, LDAP injection and XSS fall here." },
      { q: "In OWASP Top 10 (2021), what is A05?", a: ["Security Misconfiguration", "Vulnerable and Outdated Components", "Insecure Design", "Logging and Monitoring Failures"], why: "Open S3 buckets, verbose errors and misconfigured headers are classic examples." },
      { q: "In OWASP Top 10 (2021), what is A10?", a: ["Server-Side Request Forgery (SSRF)", "Insufficient Logging", "Cross-Site Scripting", "Broken Authentication"], why: "The server is tricked into making unintended requests." },
      { q: "In OWASP Top 10 (2021), what is A06?", a: ["Vulnerable and Outdated Components", "Security Misconfiguration", "Software and Data Integrity Failures", "Identification and Authentication Failures"], why: "Attackers search Exploit Database, CXSecurity and Zero Day Initiative for known flaws." },
      { q: "Which items does the book list as types of injection under A03?", a: ["SQL, command, LDAP and XSS", "XXE, CSRF, SSRF and clickjacking", "Only SQL", "Buffer overflow and DoS"], why: "SQL injection is called the most common website vulnerability." },
      { q: "What does the book's <i>secure</i> encryption example use?", a: ["AES in CBC mode with a PBKDF2-derived key", "A substitution cipher plus Base64", "DES in ECB mode", "RC4"], why: "It also uses salt, a random IV and PKCS5 padding." },
      { q: "Why is the book's <i>insecure</i> example weak?", a: ["It uses a substitution cipher plus Base64, which is encoding, not encryption", "It uses a very long key", "It uses AES-ECB", "It uses an MD5 salt"], why: "Anyone can reverse Base64 and a fixed substitution." },
      { q: "Which two tools does the book name for parameter tampering?", a: ["WebScarab and WebSploit Framework", "Nessus and GFI LanGuard", "Hydra and Ncrack", "Wapiti and Vega"], why: "Parameter or form tampering changes cookies, hidden fields or URL query strings." },
      { q: "Which tools does the book mention for scanning for vulnerable components?", a: ["Nessus and GFI LanGuard", "WebScarab", "Burp Intruder", "sqlmap"], why: "Both scan for known vulnerable software." },
      { q: "What does XSPA stand for?", a: ["Cross-Site Port Attack: scanning ports through SSRF using the loopback address", "Cross-Site Phishing Attack", "XML Schema Port Abuse", "Extended SQL Port Attack"], why: "XSPA abuses localhost / 127.0.0.1 to probe ports." },
      { q: "Which Burp Suite component tests the randomness of session tokens?", a: ["Sequencer", "Repeater", "Intruder", "Spider"], why: "Repeater resends manipulated requests; Intruder automates attacks." },
      { q: "Which open-source black-box scanner reports in HTML, JSON and XML?", a: ["Wapiti", "Nikto", "Burp Suite", "Hydra"], why: "The book presents Wapiti as its web application security testing tool." },
      { q: "What are the three main types of SQL injection?", a: ["In-band, blind (inferential) and out-of-band", "Union, error and time", "Classic, stacked and piggyback", "Active, passive and reflected"], why: "In-band includes error-based and UNION; blind includes Boolean and time-based." },
      { q: "What does the payload <code>' OR 1=1--</code> do in a login form?", a: ["Closes the string, makes the condition always true, and comments out the rest", "Drops the users table", "Delays the response by 10 seconds", "Reads the file system"], why: "The single quote closes the string, OR 1=1 is always true, and -- comments out the password check." },
      { q: "How does an attacker find the number of columns for a UNION attack?", a: ["Increase ORDER BY n until an error appears", "Run SELECT COUNT(*) on the page", "Call xp_dirtree", "Drop the table"], why: "An error such as Unknown column in order clause shows that n is too large." },
      { q: "Which command creates a 10-second delay in SQL Server for time-based blind injection?", a: ["WAITFOR DELAY '0:0:10'", "SLEEP(10)", "BENCHMARK()", "xp_dirtree"], why: "BENCHMARK(howmanytimes, do this) is the MySQL option the book names." },
      { q: "Which commands give out-of-band SQL injection in MS SQL and Oracle, per the book?", a: ["xp_dirtree (DNS) and UTL_HTTP (HTTP)", "WAITFOR and BENCHMARK", "UNION and ORDER BY", "GET_HOST_NAME and UNION"], why: "Out-of-band uses a different channel, such as DNS or HTTP requests." },
      { q: "How many techniques does sqlmap support, per the book?", a: ["Six", "Three", "Four", "Eight"], why: "Boolean blind, time-based blind, error-based, UNION, stacked queries and out-of-band." },
      { q: "What is the best primary defence against SQL injection?", a: ["Prepared statements with parameterized queries", "Client-side validation only", "Base64 encoding of input", "Hiding the database port"], why: "They separate data from commands, so input can never become SQL." },
      { q: "What passphrase length does the book recommend in the authentication-failure countermeasures?", a: ["At least five random words", "Two words", "Eight characters", "Three digits"], why: "Long random passphrases beat short complex passwords." },
      { q: "Which encryption strengths does the book recommend?", a: ["AES-256 (symmetric) and RSA-2048 (asymmetric)", "DES and RSA-512", "3DES and DSA", "AES-128 and RSA-1024"], why: "It also warns against MD5, SHA-1 and PKCS v1 / v1.5." },
      { q: "Which intercepting-proxy tool is named in the SQL injection detection section?", a: ["OWASP ZAP", "Wapiti", "sqlmap", "Snort"], why: "ZAP (Zed Attack Proxy) can find SQLi, XSS and broken authentication." }
    ]
  };

  /* ---------------- CLASSIFY ---------------- */
  D["m08-owasp"] = {
    title: "OWASP detective: which A0x?",
    icon: "🔟",
    prompt: "Each card describes a flaw from the book. Drop it on the OWASP Top 10 (2021) category it belongs to.",
    cols: 3, xp: 60, pass: 0.8,
    buckets: [
      { id: "a01", label: "A01 Broken Access Control", icon: "🚪" },
      { id: "a02", label: "A02 Cryptographic Failure", icon: "🔐" },
      { id: "a03", label: "A03 Injection", icon: "💉" },
      { id: "a05", label: "A05 Security Misconfiguration", icon: "⚙️" },
      { id: "a07", label: "A07 Identification & Authentication Failures", icon: "🪪" },
      { id: "a10", label: "A10 SSRF", icon: "🪃" }
    ],
    items: [
      { t: "Force browsing to a privileged page", b: "a01", why: "Restrictions are not enforced: broken access control." },
      { t: "Editing a JWT or hidden field to become another user", b: "a01", why: "Manipulating tokens or metadata is listed under A01." },
      { t: "Sensitive data sent over cleartext HTTP", b: "a02", why: "Poor protection in transit." },
      { t: "'Encrypting' with a substitution cipher plus Base64", b: "a02", why: "Base64 is encoding, not encryption." },
      { t: "Using MD5 or SHA-1 for protection", b: "a02", why: "The book says to avoid MD5 and SHA-1." },
      { t: "Untrusted data reaches an SQL, LDAP or XPath interpreter", b: "a03", why: "Injection." },
      { t: "<code>&lt;script&gt;alert(1)&lt;/script&gt;</code> stored in a comment field", b: "a03", why: "XSS is listed under injection in the book." },
      { t: "An open S3 bucket", b: "a05", why: "The book uses open S3 buckets as a misconfiguration example." },
      { t: "Verbose error pages that leak server details", b: "a05", why: "Improper error handling belongs to misconfiguration." },
      { t: "Client-side-only validation that can be bypassed", b: "a05", why: "Unvalidated input is a subtopic of A05 in the book." },
      { t: "Session ID visible in the URL (jsessionid=...)", b: "a07", why: "The book uses this as a session-fixation enabler under A07." },
      { t: "User stays logged in on a public computer with a very long timeout", b: "a07", why: "Timeout exploitation." },
      { t: "A link preview opens http://localhost/admin", b: "a10", why: "The server makes an unintended request." },
      { t: "Scanning ports through the server using 127.0.0.1", b: "a10", why: "That is XSPA, a type of SSRF." }
    ]
  };

  D["m08-sqli-types"] = {
    title: "SQL injection family tree",
    icon: "🌳",
    prompt: "Sort these examples into the three main SQLi types from the book.",
    cols: 3, xp: 60, pass: 0.8,
    buckets: [
      { id: "inband", label: "In-band", icon: "📡", desc: "Same channel, results visible" },
      { id: "blind", label: "Blind / inferential", icon: "🙈", desc: "Infer from true/false or timing" },
      { id: "oob", label: "Out-of-band", icon: "📮", desc: "Different channel (DNS, HTTP)" }
    ],
    items: [
      { t: "The page shows a database error with a real user name in it, <code>admin_batik</code>", b: "inband", why: "Error-based is in-band." },
      { t: "<code>ORDER BY 10--</code> to count columns, then <code>UNION SELECT</code>", b: "inband", why: "UNION-based is in-band." },
      { t: "<code>UNION SELECT name, phone, 1 FROM suppliers</code> adds supplier numbers to the product list", b: "inband", why: "Results are returned on the page." },
      { t: "<code>no=12 AND 1=2</code> gives an empty page, <code>AND 1=1</code> the normal one", b: "blind", why: "Boolean-based blind." },
      { t: "<code>WAITFOR DELAY '0:0:10'--</code>", b: "blind", why: "Time-based blind." },
      { t: "MySQL <code>BENCHMARK(howmanytimes, do this)</code>", b: "blind", why: "Time-based blind on MySQL." },
      { t: "MS SQL <code>xp_dirtree</code> sends a DNS request to the attacker's server", b: "oob", why: "Out-of-band over DNS." },
      { t: "Oracle <code>UTL_HTTP</code> package sends an HTTP request", b: "oob", why: "Out-of-band over HTTP." }
    ]
  };

  D["m08-pwd-attacks"] = {
    title: "Password cracking techniques",
    icon: "🔓",
    prompt: "Match each description with the web server password attack technique.",
    cols: 4, xp: 60, pass: 0.8,
    buckets: [
      { id: "guess", label: "Guessing", icon: "🎲" },
      { id: "dict", label: "Dictionary", icon: "📖" },
      { id: "brute", label: "Brute force", icon: "🔨" },
      { id: "hybrid", label: "Hybrid", icon: "🧬" }
    ],
    items: [
      { t: "Trying admin, qwerty, root and the pet's name", b: "guess", why: "The most common technique." },
      { t: "Trying a hunch based on what you know about the user", b: "guess", why: "Guessing." },
      { t: "Loads a wordlist; less time-consuming than trying every combination", b: "dict", why: "Dictionary attack." },
      { t: "Tries every possible combination of characters", b: "brute", why: "Brute-force attack." },
      { t: "Dictionary words plus numbers and symbols appended", b: "hybrid", why: "Dictionary + brute force + symbols/numbers." },
      { t: "Described by the book as the most powerful of the four", b: "hybrid", why: "Hybrid attack." }
    ]
  };

  /* ---------------- ORDER ---------------- */
  D["m08-webapp-steps"] = {
    title: "Life of a dynamic web request",
    icon: "🪜",
    prompt: "Put the six steps of how a web application works in order.",
    xp: 50,
    items: [
      "The user sends a request from the browser",
      "The web server receives it and forwards a dynamic page request (.php/.asp/.cfm) to the application server",
      "The web application server runs the requested script",
      "The application accesses the database using SQL",
      "The database results travel back to the web server",
      "The finished page travels back to the browser"
    ],
    notes: [
      "Everything starts with an HTTP request.",
      "Static pages are served directly; dynamic ones go to the app server.",
      "Business logic runs here.",
      "Queries such as SELECT hit the database layer.",
      "Data comes back through the layers.",
      "The user finally sees the page."
    ]
  };

  D["m08-union-steps"] = {
    title: "UNION SQLi, step by step",
    icon: "🪜",
    prompt: "In what order does a UNION-based attack work?",
    xp: 50,
    items: [
      "Raise <code>ORDER BY n--</code> until the page breaks: now you know the number of columns",
      "Learn which columns can show text, with test values such as <code>UNION SELECT null,'a',null--</code>",
      "Ask for the data: <code>UNION SELECT name, phone, 1 FROM suppliers</code>"
    ],
    notes: [
      "The UNION needs the same number of columns as the original query.",
      "Types must match too.",
      "Finally the sensitive data appears in the page."
    ]
  };

  /* ---------------- SCENARIO ---------------- */
  D["m08-scenario"] = {
    title: "Mission: Rescue Toko Kopi Online",
    icon: "☕",
    intro: "You are Rani, the new developer at <b>Toko Kopi Online</b>, a small web shop. A suspicious request just appeared in the logs.",
    meter: "Shop security",
    xp: 80,
    start: "s1",
    nodes: {
      s1: {
        who: "👨‍💻 Pak Anton (owner)",
        text: "Rani! Someone opened <code>kain?no=12 AND 1=2</code> and then <code>kain?no=12 AND 1=1</code>. First an empty page, then the cloth. Is that bad?",
        choices: [
          { t: "Yes: it is a Boolean blind SQLi test, the app builds SQL from the number in the address", next: "s2", score: 15, fb: "Correct: true and false conditions giving different pages reveal an injection point." },
          { t: "No, probably a customer testing the page", next: "s2b", score: -20, fb: "A page that reacts to AND 1=1 versus AND 1=2 is exactly how the book detects a vulnerable parameter." }
        ]
      },
      s2: {
        who: "👨‍💻 Pak Anton",
        text: "How do we fix the code?",
        choices: [
          { t: "Send the input as a parameter, with prepared statements", next: "s3", score: 20, fb: "Data and commands are separated, so input cannot change the query structure." },
          { t: "Add a JavaScript check in the browser to block quotes", next: "s3", score: -15, fb: "Client-side validation is bypassed trivially (WebScarab, Burp...). Validation must be server-side." }
        ]
      },
      s2b: {
        who: "📞 Later that day",
        text: "A customer reports seeing other people's credit card numbers on a product page. Pak Anton looks at you.",
        choices: [
          { t: "Take the page offline and fix it with parameterized queries", next: "s3", score: 10, fb: "Late, but the right fix." },
          { t: "Hide the error messages and hope", next: "endLose", score: -30, fb: "Hiding errors is good practice but does not remove the injection." }
        ]
      },
      s3: {
        who: "🕵️ Sari (pentester)",
        text: "I tested the admin login with <code>' OR 1=1--</code> and got in as the first user. Your database account is also very powerful. Advice?",
        choices: [
          { t: "Use least-privilege DB accounts, remove default accounts, hash passwords with SHA-256", next: "s4", score: 20, fb: "Restrictive SQL accounts and strong hashing are both on the countermeasure list." },
          { t: "Keep the powerful account, it is easier to maintain", next: "s4", score: -15, fb: "An injected query inherits whatever rights the DB account has." }
        ]
      },
      s4: {
        who: "🧑‍💻 Budi (IT)",
        text: "The error page printed the database version and the full query when I broke the URL. Should we keep it for debugging?",
        choices: [
          { t: "No: remove debug messages and show generic errors, log details privately", next: "s5", score: 15, fb: "Verbose errors fuel error-based injection and fall under security misconfiguration." },
          { t: "Keep it, it helps developers", next: "s5", score: -15, fb: "Attackers read those messages too." }
        ]
      },
      s5: {
        who: "🔒 Sari",
        text: "Last item: how do we keep finding problems before attackers do?",
        choices: [
          { t: "Add a WAF, scan regularly with tools like OWASP ZAP or Wapiti, and keep logging and monitoring", next: "endWin", score: 20, fb: "Prevention plus testing plus monitoring covers all the bases." },
          { t: "Nothing more, the fix is done", next: "endMeh", score: -10, fb: "Security is not a one-time fix." }
        ]
      },
      endWin: { who: "🏆 Pak Anton", text: "No more leaked cards, and the shop now has a testing routine. Kopi on the house!", end: "win" },
      endMeh: { who: "😐 Pak Anton", text: "The big hole is closed, but nobody is watching for new ones.", end: "meh" },
      endLose: { who: "💀 Pak Anton", text: "Customer data is gone and the news has noticed. Time to write apologies.", end: "lose" }
    }
  };

  /* ---------------- FLOWS ---------------- */
  D["m08-request-flow"] = {
    title: "A web request through the layers",
    icon: "🧅",
    intro: "Static pages stop at the web server. Dynamic pages go all the way to the database. Use the tabs to compare.",
    w: 760, h: 280, xp: 20,
    nodes: [
      { id: "cl", label: "Browser", icon: "💻", x: 70, y: 140, sub: "client layer" },
      { id: "ws", label: "Web server", icon: "🌐", x: 270, y: 140, sub: "Apache / IIS" },
      { id: "app", label: "App server", icon: "⚙️", x: 480, y: 140, sub: "business logic" },
      { id: "db", label: "Database", icon: "🗄️", x: 690, y: 140, sub: "database layer" }
    ],
    links: [["cl", "ws"], ["ws", "app"], ["app", "db"]],
    variants: [
      {
        name: "Static page (.html)",
        start: "The user asks for a plain .html page.",
        steps: [
          { from: "cl", to: "ws", label: "GET /index.html", color: "blue", note: "<b>1.</b> You open a page, and the browser asks the web server for it." },
          { from: "ws", to: "cl", label: "index.html", color: "green", note: "<b>2.</b> A static .htm/.html page is served <b>directly</b> by the web server. No app server, no database." }
        ]
      },
      {
        name: "Dynamic page (.php/.asp/.cfm)",
        start: "The user asks for a page that has to be generated.",
        steps: [
          { from: "cl", to: "ws", label: "GET /item.php", color: "blue", note: "<b>1.</b> The user sends a request." },
          { from: "ws", to: "app", label: "run script", color: "amber", note: "<b>2.</b> A dynamic page (.PHP, .ASP, .CFM) is forwarded to the application server." },
          { set: { app: "running script..." }, note: "<b>3.</b> The web application server executes the script." },
          { from: "app", to: "db", label: "SQL query", color: "purple", note: "<b>4.</b> The script queries the database with SQL. <i>This is where SQL injection lives.</i>", mark: { db: "warn" } },
          { from: "db", to: "app", label: "results", color: "purple", note: "<b>5.</b> Results return to the application.", mark: { db: "" } },
          { from: "app", to: "ws", label: "HTML", color: "amber", note: "The generated page goes back to the web server." },
          { from: "ws", to: "cl", label: "final page", color: "green", note: "<b>6.</b> The finished page travels back to you." }
        ]
      }
    ]
  };

  D["m08-sqli-flow"] = {
    title: "Login bypass with a single quote",
    icon: "💉",
    intro: "The classic textbook payload against a naive login query. Everything here is a harmless simulation.",
    w: 760, h: 280, xp: 20,
    nodes: [
      { id: "user", label: "Browser", icon: "🧑", x: 100, y: 140, sub: "" },
      { id: "app", label: "Web app", icon: "⚙️", x: 380, y: 140, sub: "builds the SQL string" },
      { id: "db", label: "Database", icon: "🗄️", x: 660, y: 140, sub: "" }
    ],
    links: [["user", "app"], ["app", "db"]],
    start: "The app builds: SELECT * FROM users WHERE username='$u' AND password='$p'",
    steps: [
      { from: "user", to: "app", label: "admin / secret", color: "blue", note: "<b>Normal login.</b> The inputs are placed into the query and the password is checked." },
      { from: "app", to: "db", label: "valid query", color: "purple", note: "The database evaluates both conditions and finds a match only for the right password.", set: { db: "checks user AND password" } },
      { from: "user", to: "app", label: "' OR 1=1--", color: "red", note: "<b>Attack.</b> The attacker types <code>' OR 1=1--</code> as the username.", mark: { user: "bad" } },
      { set: { app: "query structure altered ⚠" }, mark: { app: "bad" }, note: "The quote <b>closes the string</b>, <code>OR 1=1</code> is <b>always true</b>, and <code>--</code> <b>comments out</b> the password check. The query structure itself has changed." },
      { from: "app", to: "db", label: "mutated query", color: "red", note: "The database obeys.", set: { db: "returns ALL users" }, mark: { db: "bad" } },
      { from: "db", to: "app", label: "all users", color: "red", note: "Often the first row is the admin, so the attacker is logged in as admin." },
      { set: { app: "parameterized query" }, mark: { app: "good", db: "good", user: "" }, note: "<b>Defence.</b> Prepared statements keep input as <i>data</i>, never as SQL. The quote is just a character in a name." }
    ]
  };

  D["m08-ssrf-flow"] = {
    title: "SSRF: making the server do the dirty work",
    icon: "🪃",
    intro: "A chat app shows a preview of every link. To do that, its server opens the link.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "atk", label: "Attacker", icon: "🦹", x: 90, y: 150, sub: "" },
      { id: "app", label: "/preview", icon: "🌐", x: 330, y: 150, sub: "fetches any URL" },
      { id: "ext", label: "External site", icon: "☁️", x: 640, y: 60, sub: "blog.example" },
      { id: "adm", label: "Internal /admin", icon: "🔒", x: 640, y: 240, sub: "localhost only" }
    ],
    links: [["atk", "app"], ["app", "ext"], ["app", "adm"]],
    start: "Intended use: <code>https://chat.example/preview?link=blog.example/menu</code>",
    steps: [
      { from: "atk", to: "app", label: "link=blog/menu", color: "blue", note: "<b>Normal.</b> Someone shares a link, and the app wants to show a preview." },
      { from: "app", to: "ext", label: "GET /menu", color: "blue", note: "The server opens the page for the user." },
      { from: "atk", to: "app", label: "link=localhost/admin", color: "red", note: "<b>Attack.</b> The attacker shares <code>http://localhost/admin</code>.", mark: { atk: "bad" } },
      { from: "app", to: "adm", label: "GET /admin", color: "red", note: "The request now comes <b>from the server itself</b>, so host-based trust lets it in.", set: { adm: "trusts the server" }, mark: { adm: "warn" } },
      { from: "adm", to: "app", label: "admin data", color: "amber", note: "Internal resources, files, ports and IPs may be exposed (even RCE in the worst case).", mark: { adm: "bad" } },
      { from: "app", to: "atk", label: "leaked!", color: "amber", note: "The app passes the internal data to the attacker." },
      { set: { app: "URL allow-list + deny by default" }, mark: { app: "good", adm: "", atk: "" }, note: "<b>Defence.</b> Validate and sanitize URLs, allow-list targets, deny by default, no automatic redirects, route requests through a proxy, use a WAF." }
    ]
  };

  D["m08-csrf-flow"] = {
    title: "CSRF: the page that clicks for you",
    icon: "🎭",
    intro: "Cross-Site Request Forgery: your browser is tricked into sending a request you never meant to send.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "vic", label: "Victim browser", icon: "💻", x: 110, y: 100, sub: "logged in to the bank" },
      { id: "bank", label: "Bank site", icon: "🏦", x: 650, y: 100, sub: "trusts the cookie" },
      { id: "evil", label: "Malicious page", icon: "😈", x: 380, y: 240, sub: "" }
    ],
    links: [["vic", "bank"], ["vic", "evil"], ["evil", "bank"]],
    start: "The victim is logged in; the bank trusts anything that arrives with the victim's session cookie.",
    steps: [
      { from: "vic", to: "evil", label: "visits page", color: "blue", note: "The victim opens a page (or clicks a link) prepared by the attacker." },
      { from: "evil", to: "vic", label: "hidden request", color: "red", note: "The page contains a hidden request aimed at the bank.", mark: { evil: "bad" } },
      { from: "vic", to: "bank", label: "transfer + cookie", color: "red", note: "The browser sends it <b>automatically with the victim's session cookie</b>.", set: { bank: "looks legit" }, mark: { bank: "warn" } },
      { set: { bank: "transfer executed ☠" }, mark: { bank: "bad" }, note: "The bank cannot tell the request apart from a real one, so the action happens." },
      { set: { bank: "per-request token required" }, mark: { bank: "good", evil: "" }, note: "<b>Defence.</b> The book lists restricting CSRF among its session countermeasures. A common way is a secret per-request token that the attacker's page cannot know." }
    ]
  };

  /* ---------------- GLOSSARY ---------------- */
  G.push(
    { t: "Document root", d: "The public base directory of a web server from which site files are served.", g: "M08" },
    { t: "Server root", d: "The internal top-level directory with the server's conf, logs and cgi-bin subdirectories.", g: "M08" },
    { t: "Virtual hosting", d: "Hosting several sites on one server: name-based (host header), IP-based (unique IP) or port-based (different ports).", g: "M08" },
    { t: "DNS server hijacking", d: "Compromising a DNS server so domains resolve to a rogue server and users land on malicious sites.", g: "M08" },
    { t: "Website defacement", d: "Unauthorized changes to the visual content of a website or page.", g: "M08" },
    { t: "Hybrid attack", d: "A password attack combining dictionary words with brute force and added symbols or numbers.", g: "M08" },
    { t: "THC Hydra", d: "A parallelized login cracker supporting many protocols such as SSH, FTP, RDP and HTTP forms.", g: "M08" },
    { t: "Three-tier web architecture", d: "Presentation (client), business logic and database layers.", g: "M08" },
    { t: "SOAP vs REST", d: "SOAP is strict XML, transport independent. REST is stateless, uses GET/POST/PUT/DELETE and usually JSON.", g: "M08" },
    { t: "OWASP Top 10 (2021)", d: "The ten categories A01 to A10, from Broken Access Control to Server-Side Request Forgery.", g: "M08" },
    { t: "Broken access control", d: "Restrictions on what users may do are not enforced, for example by force browsing or manipulating tokens.", g: "M08" },
    { t: "Injection", d: "Untrusted data sent to an interpreter: SQL, command, LDAP injection and XSS.", g: "M08" },
    { t: "Security misconfiguration", d: "Insecure defaults, verbose errors, open storage and other settings errors. The book calls it the most common issue.", g: "M08" },
    { t: "Parameter tampering", d: "Changing values in cookies, hidden fields or URL query strings. Tools: WebScarab, WebSploit.", g: "M08" },
    { t: "SSRF", d: "Server-Side Request Forgery: the server opens an address the attacker chose, e.g. localhost/admin. Used to scan ports, it is called XSPA.", g: "M08" },
    { t: "Burp Suite", d: "A web testing toolkit with intercepting proxy, Spider, scanner, Intruder, Repeater and Sequencer.", g: "M08" },
    { t: "SQL injection", d: "Exploiting unsanitized input to alter SQL queries. The flaw is in the web application, not the database.", g: "M08" },
    { t: "In-band SQLi", d: "Results come over the same channel: error-based and UNION-based.", g: "M08" },
    { t: "Blind SQLi", d: "No visible output; the attacker infers from Boolean (true/false) answers or time delays.", g: "M08" },
    { t: "Out-of-band SQLi", d: "Data leaves through another channel such as DNS (xp_dirtree) or HTTP (UTL_HTTP).", g: "M08" },
    { t: "Parameterized query", d: "A prepared statement that keeps user input as data so it cannot change the SQL structure. The primary SQLi defence.", g: "M08" },
    { t: "sqlmap", d: "An open-source tool that automates SQL injection using six techniques, from Boolean blind to out-of-band.", g: "M08" },
    { t: "OWASP ZAP", d: "Zed Attack Proxy: an intercepting proxy that finds issues such as SQLi, XSS and broken authentication.", g: "M08" }
  );
  F.push({ code: "EHE{parameterized_queries_rule}", m: "m08", title: "Boss loot", hint: "Beat Lord Injection in Module 08" });
})();
