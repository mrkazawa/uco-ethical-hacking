/* Module 07 — Network Level Attacks and Countermeasures : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------- BOSS QUIZ ---------------- */
  D["m07-quiz"] = {
    title: "Boss fight: The Packet Phantom",
    boss: "The Packet Phantom 👻",
    bossIcon: "👻",
    xp: 120, pick: 10, hearts: 4,
    flag: "EHE{promiscuous_mode_activated}",
    questions: [
      { q: "Which NIC mode lets a sniffer capture <i>all</i> the traffic it can see?", a: ["Promiscuous mode", "Monitor-only mode", "Stealth mode", "Broadcast mode"], why: "Sniffers switch off the NIC's default filtering and enable promiscuous mode." },
      { q: "A sniffer can only capture packets from within what?", a: ["Its own subnet", "The entire Internet", "Any VLAN in the company", "The default gateway only"], why: "A sniffer sees only packets inside the subnet it sits in." },
      { q: "Which device sends incoming data to <i>every</i> connected device without caring who the destination is?", a: ["Hub", "Switch", "Router", "Bridge"], why: "A hub broadcasts to all ports; a switch uses MAC addresses to deliver only to the intended device." },
      { q: "Where does a switch keep its MAC-to-port table?", a: ["CAM (Content Addressable Memory)", "ROM", "NVRAM", "DNS cache"], why: "The table lives in CAM, which has a fixed size, and that is exactly what MAC flooding abuses." },
      { q: "Why can ARP be spoofed so easily?", a: ["It is stateless and does not verify the sender", "It uses weak encryption", "It only works over Wi-Fi", "It runs on port 23"], why: "ARP is stateless: a machine may send or accept an unsolicited ARP reply without any check." },
      { q: "What state does a switch enter once its MAC table is completely full?", a: ["Fail-open mode (acts like a hub)", "Fail-closed mode", "Standby mode", "Shutdown mode"], why: "In fail-open mode the switch broadcasts to all ports, so a sniffer sees everything." },
      { q: "Which tool of the dsniff suite performs MAC flooding?", a: ["macof", "Yersinia", "Kismet", "XArp"], why: "macof floods the switch with random MAC and IP addresses." },
      { q: "How many entries per minute can macof flood into a switch (book figure)?", a: ["131,000", "1,000", "13,100", "1,310,000"], why: "The book states macof can generate about 131,000 entries per minute." },
      { q: "Which tools does the book name for DHCP starvation?", a: ["Yersinia and Dhcpig", "macof and arpspoof", "LOIC and HOIC", "Kismet and XArp"], why: "Yersinia and Dhcpig flood the DHCP server with requests using spoofed MAC addresses." },
      { q: "What is the arpspoof syntax given in the book?", a: ["arpspoof -i [Interface] -t [Target Host]", "arpspoof -a [Host] -m [MAC]", "arpspoof -s [IP] -p 23", "arpspoof --flood [Interface]"], why: "-i picks the interface and -t the target host; you can run it in reverse for the other direction." },
      { q: "Yersinia is used for Layer 2 attacks on which protocols?", a: ["STP, CDP, DTP and DHCP", "HTTP, FTP and SMTP", "SSH, OSPF and BGP", "DNS and SNMP only"], why: "The book lists STP, CDP, DTP and DHCP as Yersinia's targets." },
      { q: "Which kind of sniffing works on a hub network and gives the attacker a stealth advantage?", a: ["Passive sniffing", "Active sniffing", "Reactive sniffing", "Proxy sniffing"], why: "Passive sniffing injects no traffic, so it is stealthier; active sniffing injects packets (like ARP) into a switched LAN and is easy to detect." },
      { q: "Which protocol authenticates automatically based on the client's IP address and sends everything in cleartext?", a: ["Rlogin", "SSH", "SFTP", "HTTPS"], why: "Rlogin relies on the client's IP for auto-authentication and has no encryption." },
      { q: "Which SNMP versions send data in cleartext?", a: ["SNMPv1 and v2c", "SNMPv3 only", "All versions", "SNMPv2u only"], why: "SNMPv3 is the book's recommended secure replacement." },
      { q: "In the Ping method for detecting sniffers, what do you send?", a: ["A ping to the suspect's correct IP but a wrong MAC address", "A ping flood to the broadcast address", "A TCP SYN to a wrong port", "A DNS query for a fake domain"], why: "A NIC in promiscuous mode will answer anyway, while normal NICs reject the frame." },
      { q: "Which tool detects ARP-based attacks by spotting duplicate IP/MAC anomalies?", a: ["XArp", "Yersinia", "macof", "Caido"], why: "XArp uses active and passive techniques to detect ARP attacks." },
      { q: "In a DDoS attack, the compromised computers are called what?", a: ["Secondary victims (zombie agents)", "Primary victims", "Reflectors only", "Proxies"], why: "The target is the primary victim; the compromised systems are secondary victims." },
      { q: "What does a C&amp;C server do in a DDoS?", a: ["Commands the zombie agents", "Stores logs for the victim", "Runs the DNS reflection", "Filters malicious packets"], why: "The attacker commands the zombies through a command-and-control server." },
      { q: "At which OSI layer does an HTTP flood operate?", a: ["Application layer (Layer 7)", "Network layer", "Transport layer", "Data link layer"], why: "HTTP floods mimic legitimate web requests, so they live at Layer 7." },
      { q: "Which HTTP/2 flaw powered Google's 398 million requests-per-second attack (Oct 2023)?", a: ["Rapid Reset", "Slow Read", "Heartbleed", "Ping of Death"], why: "Rapid Reset sends requests and cancels them immediately." },
      { q: "What does a server send back when UDP flood packets hit closed ports?", a: ["ICMP Destination Unreachable", "TCP RST", "ICMP Echo Reply", "An ARP reply"], why: "No application is listening on the random port, so the server answers Destination Unreachable, wasting its resources." },
      { q: "What is the default ICMP flood threshold mentioned in the book?", a: ["1000 packets per second", "100 packets per second", "10,000 packets per second", "500 packets per second"], why: "Beyond the threshold the router rejects further ICMP echo requests from the same security zone." },
      { q: "In a SYN flood, how long does a half-open connection stay in the listen queue (book)?", a: ["At least 75 seconds", "5 seconds", "30 seconds", "300 seconds"], why: "The attacker never sends the final ACK, so the slots stay occupied." },
      { q: "Which countermeasure helps against a SYN flood?", a: ["TCP SYN cookie protection", "Static ARP entries", "DNSSEC", "HSTS"], why: "SYN cookies are on the book's DoS countermeasure list." },
      { q: "Which attack sends spoofed-source queries to open DNS resolvers so that large replies hit the victim?", a: ["DNS amplification", "DNS poisoning", "DHCP starvation", "MAC flooding"], why: "Small queries trigger large responses, which are aimed at the spoofed victim." },
      { q: "Which tool floods a target with TCP, UDP or HTTP requests?", a: ["LOIC (Low Orbit Ion Cannon)", "Wireshark", "Caido", "Yersinia"], why: "LOIC is the book's example of an application-based DoS tool." },
      { q: "What size was the Cloudflare 2024 multi-vector DDoS the book mentions?", a: ["5.6 Tbps", "398 Gbps", "1.1 Tbps", "56 Gbps"], why: "The book cites a 5.6 terabits-per-second attack in the ICMP flood section." },
      { q: "What are the three phases of session hijacking, in order?", a: ["Tracking, desynchronizing, injecting", "Scanning, enumerating, exploiting", "Sniffing, spoofing, replaying", "Recon, gaining access, maintaining access"], why: "First track the connection, then desynchronize SEQ/ACK numbers, then inject packets." },
      { q: "What does session fixation do?", a: ["The attacker sets the victim's session ID before the victim logs in", "Steals the cookie after login via XSS", "Guesses the ID by brute force", "Replays a captured token"], why: "The victim then logs in on the attacker's session." },
      { q: "How many session IDs per second can a brute-force tool on DSL generate (book)?", a: ["Up to 1,000", "Up to 10", "Up to 100,000", "Up to 1 million"], why: "Short or predictable session IDs fall quickly at this rate." },
      { q: "Which defences does the book name against passive session hijacking?", a: ["OTP such as S/KEY, and Kerberos", "SYN cookies", "MAC filtering", "HPKP only"], why: "One-time passwords and ticket-based authentication make observed credentials useless." },
      { q: "Which cookie flags protect session cookies?", a: ["Secure and HttpOnly", "SameSite and Domain only", "Path and Expires", "Public and Private"], why: "Secure keeps the cookie on HTTPS; HttpOnly hides it from scripts." },
      { q: "What is the difference between spoofing and hijacking?", a: ["Spoofing starts a <i>new</i> session as the victim; hijacking takes over an <i>existing</i> one", "They are the same thing", "Hijacking starts a new session; spoofing takes over an existing one", "Spoofing requires encryption"], why: "Hijacking takes over an already-authenticated session." }
    ]
  };

  /* ---------------- CLASSIFY ---------------- */
  D["m07-protocols"] = {
    title: "Sniff-proof or sniff-bait?",
    icon: "🕵️",
    prompt: "Click a card, then click its box. Is the protocol vulnerable to sniffing, or is it one of the book's secure alternatives?",
    cols: 2, xp: 60, pass: 0.8,
    buckets: [
      { id: "bad", label: "Sniff-bait (cleartext)", icon: "🙈", desc: "A sniffer can read it" },
      { id: "good", label: "Sniff-proof alternative", icon: "🛡️", desc: "The book's recommended replacement" }
    ],
    items: [
      { t: "Telnet (port 23)", b: "bad", why: "Telnet sends everything unencrypted." },
      { t: "Rlogin", b: "bad", why: "Auto-authenticates by client IP, no encryption." },
      { t: "HTTP", b: "bad", why: "Plain text over the wire." },
      { t: "SNMPv1 / v2c", b: "bad", why: "Both send data in cleartext." },
      { t: "FTP", b: "bad", why: "FTP is on the book's vulnerable list." },
      { t: "SMTP (plain)", b: "bad", why: "Cleartext mail transfer." },
      { t: "NNTP", b: "bad", why: "Also on the vulnerable list." },
      { t: "SSH", b: "good", why: "Use SSH instead of Telnet." },
      { t: "HTTPS", b: "good", why: "Use HTTPS instead of HTTP." },
      { t: "SNMPv3", b: "good", why: "The secure SNMP version." },
      { t: "SFTP / SCP", b: "good", why: "Use these instead of FTP." },
      { t: "SSL for email", b: "good", why: "The book recommends SSL for email." },
      { t: "VPN / IPSec", b: "good", why: "Encrypts traffic end to end." }
    ]
  };

  D["m07-dos-match"] = {
    title: "Name that flood",
    icon: "🌊",
    prompt: "Each card is a clue from the book. Drop it on the DoS technique it describes.",
    cols: 3, xp: 60, pass: 0.8,
    buckets: [
      { id: "http", label: "HTTP flood", icon: "🌐" },
      { id: "udp", label: "UDP flood", icon: "📦" },
      { id: "icmp", label: "ICMP flood", icon: "🏓" },
      { id: "syn", label: "SYN flood", icon: "🤝" },
      { id: "dns", label: "DNS amplification", icon: "📣" }
    ],
    items: [
      { t: "Mimics legitimate requests at Layer 7", b: "http", why: "HTTP flood = application layer." },
      { t: "Google's 398 million requests/second via Rapid Reset", b: "http", why: "Rapid Reset abuses HTTP/2." },
      { t: "Random ports are hit; server answers 'Destination Unreachable'", b: "udp", why: "No listener on the port, so ICMP Destination Unreachable." },
      { t: "Online game server starts lagging and kicking players", b: "udp", why: "The book's gaming-server example." },
      { t: "Floods of pings (Echo Requests); default threshold 1000 packets/s", b: "icmp", why: "Echo Request / Echo Reply." },
      { t: "Server replies with an Echo Reply to every request", b: "icmp", why: "Echo Reply is the answer to a ping." },
      { t: "The final ACK of the handshake never arrives", b: "syn", why: "Half-open connections fill the listen queue." },
      { t: "Half-open entries sit in the listen queue for at least 75 s", b: "syn", why: "Book figure for the SYN flood." },
      { t: "Countered by TCP SYN cookie protection", b: "syn", why: "SYN cookies are the book's countermeasure." },
      { t: "Spoofed queries to open resolvers; big replies hit the victim", b: "dns", why: "Small queries, large responses." },
      { t: "Small request in, huge response out to someone else", b: "dns", why: "That is amplification." }
    ]
  };

  D["m07-family"] = {
    title: "Sniffing, DoS or hijacking?",
    icon: "🧩",
    prompt: "The three families of Module 07. Sort the tools, techniques and defences into the family they belong to.",
    cols: 3, xp: 60, pass: 0.8,
    buckets: [
      { id: "sniff", label: "Sniffing", icon: "👂" },
      { id: "dos", label: "Denial of service", icon: "💥" },
      { id: "hijack", label: "Session hijacking", icon: "🎣" }
    ],
    items: [
      { t: "macof", b: "sniff", why: "MAC flooding tool from dsniff." },
      { t: "Promiscuous mode", b: "sniff", why: "How a sniffer's NIC listens to everything." },
      { t: "XArp", b: "sniff", why: "Detects ARP attacks." },
      { t: "DHCP starvation", b: "sniff", why: "Listed under sniffing techniques in the book." },
      { t: "LOIC", b: "dos", why: "Floods with TCP, UDP or HTTP requests." },
      { t: "Zombie agents + C&C server", b: "dos", why: "DDoS botnet structure." },
      { t: "Anti DDoS Guardian", b: "dos", why: "A protection tool for DoS." },
      { t: "TCP SYN cookies", b: "dos", why: "SYN-flood countermeasure." },
      { t: "Caido", b: "hijack", why: "The book's session hijacking tool example." },
      { t: "Session fixation", b: "hijack", why: "Attacker plants the session ID." },
      { t: "HttpOnly + Secure cookie flags", b: "hijack", why: "Cookie protection." },
      { t: "Desynchronizing SEQ/ACK numbers", b: "hijack", why: "Phase 2 of session hijacking." }
    ]
  };

  /* ---------------- ORDER ---------------- */
  D["m07-sniffer-steps"] = {
    title: "The sniffer's game plan",
    icon: "🪜",
    prompt: "An attacker plugs a laptop into a switch. Put the book's six steps in order.",
    xp: 50,
    items: [
      "Discover a switch and connect a laptop to one of its ports",
      "Learn the topology with discovery tools (Nmap, Wireshark, Angry IP Scanner)",
      "Identify the victim machine",
      "Send fake (spoofed) ARP messages",
      "The victim's traffic is diverted to the attacker: a classic MITM",
      "Extract usernames, passwords, card details and PINs"
    ],
    notes: [
      "Access to the network comes first.",
      "Know who is on the network.",
      "Pick the target.",
      "ARP spoofing poisons the caches.",
      "Everything now flows through the attacker.",
      "The payoff, and the reason cleartext protocols are dangerous."
    ]
  };

  D["m07-arp-steps"] = {
    title: "ARP spoofing in four moves",
    icon: "🪜",
    prompt: "Order the four steps of the book's ARP spoofing attack.",
    xp: 50,
    items: [
      "Attacker joins the network and watches it (Wireshark/tcpdump) to learn IP-to-MAC mappings",
      "Attacker sends unsolicited ARP replies to User A and User B, each claiming the other's IP with the attacker's MAC",
      "Traffic between A and B now routes through the attacker",
      "Attacker intercepts, modifies (injects) or blocks (DoS) the traffic"
    ],
    notes: [
      "Reconnaissance on the LAN.",
      "ARP is stateless, so both victims accept the lie.",
      "A man-in-the-middle position.",
      "From here: sniffing, tampering or DoS."
    ]
  };

  D["m07-hijack-phases"] = {
    title: "Three phases of a hijack",
    icon: "🪜",
    prompt: "Put the session hijacking process in order.",
    xp: 50,
    items: [
      "Tracking the connection (capture TCP sequence and acknowledgment numbers)",
      "Desynchronizing the connection (SEQ and ACK get misaligned via spoofed packets)",
      "Injecting the packet (act as MITM or take over directly)"
    ],
    notes: [
      "Wireshark or Nmap can help here.",
      "The real user gets knocked out of step.",
      "Now the attacker speaks as the user."
    ]
  };

  /* ---------------- SCENARIO ---------------- */
  D["m07-scenario"] = {
    title: "Mission: The Café Wi-Fi Incident",
    icon: "☕",
    intro: "You are Dina, junior security analyst at <b>PT Nusantara Retail</b>. A strange alert just popped up...",
    meter: "Network security posture",
    xp: 80,
    start: "s1",
    nodes: {
      s1: {
        who: "🧑‍💻 Budi from IT",
        text: "Dina! XArp is shouting: <b>the gateway's IP now has two different MAC addresses</b> in the warehouse subnet. Some people say it is just a glitch. What do you do?",
        choices: [
          { t: "Compare the ARP tables of a few PCs with the real gateway MAC", next: "s2", score: 15, fb: "Good instinct: a duplicate IP/MAC is exactly what XArp flags." },
          { t: "Ignore it, probably a glitch", next: "s2b", score: -25, fb: "ARP poisoning is silent. Ignoring it gave the attacker free time." },
          { t: "Reboot the switch and hope", next: "s2", score: -10, fb: "A reboot clears tables but does not stop the attacker from poisoning them again." }
        ]
      },
      s2: {
        who: "🧑‍💻 Budi",
        text: "Confirmed: several PCs think the gateway is a laptop plugged into a spare wall port. Traffic is being diverted. How do you respond?",
        choices: [
          { t: "Disconnect that port and add the gateway MAC permanently to the ARP caches (static entries)", next: "s3", score: 20, fb: "Static ARP entries and restricted physical access are both on the book's countermeasure list." },
          { t: "Send a company-wide email asking everyone to be careful", next: "s3", score: -5, fb: "Awareness is nice, but the poisoned caches are still poisoned." }
        ]
      },
      s2b: {
        who: "📞 Phone call",
        text: "An hour later the finance team complains: their web portal shows weird certificate warnings. You pick the alert back up.",
        choices: [
          { t: "Now investigate with XArp and block the rogue port", next: "s3", score: 10, fb: "Late, but better than never." },
          { t: "Tell users to click through the warnings", next: "endLose", score: -30, fb: "That is how credentials get handed over." }
        ]
      },
      s3: {
        who: "🧑‍💻 Budi",
        text: "Logs show the attacker sniffed traffic from the old stock system, which still uses <b>Telnet</b> and a plain <b>HTTP</b> admin page. Next move?",
        choices: [
          { t: "Switch to SSH and HTTPS, and split the network with VLANs / segmentation", next: "s4", score: 20, fb: "Encryption plus segmentation, straight from the countermeasure list." },
          { t: "Just change the passwords but keep Telnet", next: "s4", score: -10, fb: "A new password sent over Telnet is still sniffable." }
        ]
      },
      s4: {
        who: "📱 Alert",
        text: "While you celebrate, the online shop slows to a crawl: thousands of half-open connections fill the server's listen queue. A <b>SYN flood</b>!",
        choices: [
          { t: "Enable TCP SYN cookie protection and ask the ISP / an anti-DDoS service for help", next: "s5", score: 15, fb: "SYN cookies and upstream filtering are standard DoS countermeasures." },
          { t: "Block every IP that sent a SYN", next: "s5", score: -20, fb: "Source addresses are fake, so you would block innocent people while the real attacker stays untouched." }
        ]
      },
      s5: {
        who: "🧑‍💼 Pak Hendra (manager)",
        text: "One more thing: sales reps log in over café Wi-Fi, and their sessions could be stolen. What is your last improvement?",
        choices: [
          { t: "HTTPS everywhere with HSTS, Secure + HttpOnly cookies, a new session ID after login, and session timeouts", next: "endWin", score: 20, fb: "All of these are on the book's session hijacking countermeasure list." },
          { t: "Put the session ID in the URL so support can debug faster", next: "endMeh", score: -20, fb: "Session IDs in URLs make theft and fixation easy." }
        ]
      },
      endWin: { who: "🏆 Pak Hendra", text: "Gateway protected, protocols encrypted, floods under control and sessions hardened. You just earned yourself a coffee (a secure one).", end: "win" },
      endMeh: { who: "😬 Pak Hendra", text: "You stopped the worst, but weak session handling remains. Better than nothing, not ready for Monday.", end: "meh" },
      endLose: { who: "💀 Pak Hendra", text: "Credentials leaked, shop down. The incident report is going to be a long read.", end: "lose" }
    }
  };

  /* ---------------- FLOWS ---------------- */
  D["m07-arp-flow"] = {
    title: "ARP spoofing: how the lie spreads",
    icon: "🎭",
    intro: "Watch the ARP table captions under each node change as the attack proceeds.",
    w: 760, h: 320, xp: 20,
    nodes: [
      { id: "alice", label: "Alice", icon: "💻", x: 110, y: 80, sub: "ARP: GW = GG:GG ✔" },
      { id: "sw", label: "Switch", icon: "🔀", x: 380, y: 80, sub: "" },
      { id: "gw", label: "Gateway", icon: "🌐", x: 650, y: 80, sub: "ARP: Alice = AA:AA ✔" },
      { id: "eve", label: "Attacker", icon: "🦹", x: 380, y: 230, sub: "MAC EE:EE" }
    ],
    links: [["alice", "sw"], ["sw", "gw"], ["eve", "sw"]],
    start: "Everything is normal: Alice's ARP table points to the real gateway, and the gateway knows Alice.",
    steps: [
      { set: { eve: "sniffing IP-MAC pairs" }, mark: { eve: "warn" }, note: "<b>Step 1.</b> The attacker joins the LAN and quietly learns who is who (Wireshark or tcpdump)." },
      { from: "eve", to: "alice", label: "ARP: GW is EE:EE", color: "red", note: "<b>Step 2a.</b> An unsolicited ARP reply tells Alice: <i>the gateway's IP belongs to MAC EE:EE</i>. ARP is stateless, so Alice believes it.", set: { alice: "ARP: GW = EE:EE ☠" }, mark: { alice: "bad" } },
      { from: "eve", to: "gw", label: "ARP: Alice is EE:EE", color: "red", note: "<b>Step 2b.</b> The same trick on the gateway: <i>Alice's IP belongs to MAC EE:EE</i>.", set: { gw: "ARP: Alice = EE:EE ☠" }, mark: { gw: "bad" } },
      { from: "alice", to: "eve", label: "Alice → web", color: "blue", note: "<b>Step 3.</b> Alice sends traffic meant for the gateway, but it goes to the attacker's MAC instead.", set: { eve: "reading Alice's traffic 👀" }, mark: { eve: "bad" } },
      { from: "eve", to: "gw", label: "forwarded", color: "amber", note: "<b>Step 4.</b> The attacker can pass it along (staying invisible), <b>modify</b> it, or <b>drop</b> it for a DoS. This is a classic man-in-the-middle." },
      { set: { alice: "ARP: GW = GG:GG ✔ (static)", gw: "ARP: Alice = AA:AA ✔ (static)", eve: "blocked" }, mark: { alice: "good", gw: "good", eve: "" }, note: "<b>Defence.</b> A permanent (static) ARP entry for the gateway, plus a tool like <b>XArp</b> that spots duplicate IP/MAC pairs, breaks the trick." }
    ]
  };

  D["m07-macflood-flow"] = {
    title: "MAC flooding: turning a switch into a hub",
    icon: "🌊",
    intro: "A switch has a fixed-size MAC table in CAM. What happens when it fills up?",
    w: 760, h: 320, xp: 20,
    nodes: [
      { id: "alice", label: "Alice", icon: "💻", x: 110, y: 70, sub: "" },
      { id: "bob", label: "Bob", icon: "🖥️", x: 650, y: 70, sub: "" },
      { id: "sw", label: "Switch", icon: "🔀", x: 380, y: 150, sub: "MAC table: roomy" },
      { id: "eve", label: "Attacker", icon: "🦹", x: 130, y: 250, sub: "macof ready" }
    ],
    links: [["alice", "sw"], ["bob", "sw"], ["eve", "sw"]],
    start: "A healthy switch learns which MAC lives on which port and delivers frames only to the intended device.",
    steps: [
      { from: "alice", to: "sw", label: "Alice → Bob", color: "blue", note: "<b>Normal life.</b> The switch looks up Bob's MAC in its table..." },
      { from: "sw", to: "bob", label: "Alice → Bob", color: "blue", note: "...and forwards the frame <b>only</b> to Bob's port. The attacker sees nothing." },
      { from: "eve", to: "sw", label: "fake MACs!", color: "red", note: "<b>Attack.</b> macof (part of dsniff) floods the switch with random MAC addresses, about 131,000 entries per minute.", set: { sw: "MAC table: filling up..." }, mark: { eve: "warn" } },
      { from: "eve", to: "sw", label: "more fake MACs", color: "red", note: "The fixed-size table fills completely.", set: { sw: "MAC table: FULL ⚠" }, mark: { sw: "bad" } },
      { set: { sw: "FAIL-OPEN: acts as a hub" }, note: "<b>Fail-open mode.</b> Unable to keep a useful table, the switch starts broadcasting to all ports, like a hub." },
      { from: "alice", to: "sw", label: "Alice → Bob", color: "blue", note: "Alice talks to Bob again..." },
      { from: "sw", to: "eve", label: "copy for you", color: "amber", note: "...and the attacker, with the NIC in <b>promiscuous mode</b>, receives a copy. Sniffing achieved!", set: { eve: "sniffing everything 👀" }, mark: { eve: "bad" } }
    ]
  };

  D["m07-dhcp-flow"] = {
    title: "DHCP starvation: running out of IP addresses",
    icon: "🍽️",
    intro: "The attacker does not need the addresses; he just wants nobody else to have them.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "eve", label: "Attacker", icon: "🦹", x: 100, y: 150, sub: "Yersinia / Dhcpig" },
      { id: "dhcp", label: "DHCP server", icon: "📇", x: 380, y: 150, sub: "Pool: plenty free" },
      { id: "user", label: "New employee", icon: "🧑‍💼", x: 660, y: 150, sub: "no IP yet" }
    ],
    links: [["eve", "dhcp"], ["dhcp", "user"]],
    start: "A DHCP server hands out IP addresses from a limited pool.",
    steps: [
      { from: "eve", to: "dhcp", label: "REQUEST (MAC 1)", color: "red", note: "The attacker sends a flood of DHCP requests, each with a <b>spoofed MAC address</b>.", set: { dhcp: "Pool: shrinking..." } },
      { from: "eve", to: "dhcp", label: "REQUEST (MAC 2..n)", color: "red", note: "The server thinks each request comes from a different device and hands out an address every time.", set: { dhcp: "Pool: EMPTY ⚠" }, mark: { dhcp: "bad" } },
      { from: "user", to: "dhcp", label: "DHCP DISCOVER", color: "blue", note: "A legitimate user arrives and asks for an address." },
      { from: "dhcp", to: "user", label: "no IPs left", color: "gray", drop: true, note: "<b>Denial of service.</b> No free address: valid users cannot obtain or renew an IP.", set: { user: "no network 😢" }, mark: { user: "bad" } }
    ]
  };

  D["m07-dnsamp-flow"] = {
    title: "DNS amplification DDoS",
    icon: "📣",
    intro: "Small query in, big answer out, and the answer lands on someone else.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "atk", label: "Attacker", icon: "🦹", x: 60, y: 140, sub: "" },
      { id: "cc", label: "C&C server", icon: "🎛️", x: 215, y: 140, sub: "" },
      { id: "zom", label: "Zombies", icon: "🧟", x: 370, y: 140, sub: "botnet" },
      { id: "ref", label: "Open resolvers", icon: "📚", x: 525, y: 140, sub: "reflectors" },
      { id: "vic", label: "Victim", icon: "🏢", x: 690, y: 140, sub: "primary victim" }
    ],
    links: [["atk", "cc"], ["cc", "zom"], ["zom", "ref"], ["ref", "vic"]],
    start: "A DDoS is coordinated: many compromised computers (secondary victims) attack one primary victim.",
    steps: [
      { from: "atk", to: "cc", label: "launch", color: "purple", note: "The attacker talks only to the command-and-control (C&amp;C) server." },
      { from: "cc", to: "zom", label: "attack now!", color: "purple", note: "The C&amp;C server orders its zombie agents to start." },
      { from: "zom", to: "ref", label: "tiny query", color: "red", note: "Each zombie sends a <b>small</b> DNS query to an open resolver, with the <b>victim's IP as the (spoofed) source</b>." },
      { from: "ref", to: "vic", label: "HUGE answer", color: "amber", note: "The resolver replies to the spoofed address with a much <b>larger</b> response, sent to the victim.", set: { vic: "bandwidth drowning" }, mark: { vic: "bad" } },
      { from: "ref", to: "vic", label: "HUGE answer", color: "amber", note: "Multiply by thousands of zombies and many reflectors. The victim never asked for anything, yet it is overwhelmed." },
      { set: { ref: "inbound from service ports blocked" }, mark: { ref: "good" }, note: "<b>Defence.</b> Among the book's measures: block inbound packets from reflection-server service ports, and prevent fraudulently addressed packets at the ISP level." }
    ]
  };

  D["m07-hijack-flow"] = {
    title: "Session hijacking: sniff, predict, take over",
    icon: "🎣",
    intro: "After login, the session ID is the only proof of who you are. What if someone borrows it?",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "user", label: "Sari (user)", icon: "👩", x: 110, y: 90, sub: "" },
      { id: "srv", label: "Web server", icon: "🏦", x: 650, y: 90, sub: "" },
      { id: "eve", label: "Attacker", icon: "🦹", x: 380, y: 230, sub: "on the same Wi-Fi" }
    ],
    links: [["user", "srv"], ["eve", "user"], ["eve", "srv"]],
    start: "Authentication usually happens only at the start of a session. After that the server trusts the session ID token.",
    steps: [
      { from: "user", to: "srv", label: "login", color: "blue", note: "Sari logs in over an <b>unencrypted</b> connection." },
      { from: "srv", to: "user", label: "Session ID", color: "green", note: "The server answers with a session ID token. From now on that token <i>is</i> Sari." },
      { from: "user", to: "eve", label: "copy of token", color: "red", dashed: true, note: "<b>Tracking.</b> The attacker, sniffing with Wireshark, captures the traffic: the session ID and the TCP sequence/acknowledgment numbers.", set: { eve: "has SID + SEQ numbers" }, mark: { eve: "warn" } },
      { set: { eve: "knocks Sari out of sync" }, note: "<b>Desynchronizing.</b> Sari's SEQ and ACK numbers are pushed out of step with spoofed packets, so she can no longer interfere." },
      { from: "eve", to: "srv", label: "Cookie: SID", color: "red", note: "<b>Injecting.</b> The attacker presents the stolen session ID to the server.", set: { srv: "thinks it is Sari" }, mark: { srv: "bad" } },
      { from: "srv", to: "eve", label: "Sari's account", color: "amber", note: "The server happily returns Sari's data to the attacker." },
      { set: { srv: "HTTPS + HSTS, new SID" }, mark: { srv: "good", eve: "" }, note: "<b>Defence.</b> Encrypt in transit (HTTPS/HSTS), Secure and HttpOnly cookies, long random session IDs, session timeouts." }
    ]
  };

  D["m07-fixation-flow"] = {
    title: "Session fixation: planting the ID first",
    icon: "📌",
    intro: "The book's citibank.com example. The attacker steals nothing; he sets the ID before login.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "atk", label: "Attacker", icon: "🦹", x: 110, y: 150, sub: "" },
      { id: "vic", label: "Victim", icon: "👩", x: 380, y: 60, sub: "" },
      { id: "bank", label: "citibank.com", icon: "🏦", x: 650, y: 150, sub: "" }
    ],
    links: [["atk", "bank"], ["atk", "vic"], ["vic", "bank"]],
    start: "The server hands out a session ID <i>before</i> the user logs in. That is the weakness.",
    steps: [
      { from: "atk", to: "bank", label: "visit site", color: "blue", note: "The attacker opens the bank's site." },
      { from: "bank", to: "atk", label: "SID=0D6441FEA4496C2", color: "green", note: "The bank issues a session ID: <code>0D6441FEA4496C2</code>.", set: { bank: "SID 0D64... (not logged in)" } },
      { from: "atk", to: "vic", label: "link ?SID=0D64...", color: "red", note: "The attacker sends the victim a link: <code>http://citibank.com/?SID=0D6441FEA4496C2</code>." },
      { from: "vic", to: "bank", label: "login with SID", color: "blue", note: "The victim clicks and logs in, <b>using the attacker's session ID</b>.", set: { bank: "SID 0D64... = VICTIM ✔" }, mark: { bank: "warn" } },
      { from: "atk", to: "bank", label: "same URL", color: "red", note: "The attacker uses the very same URL with the same SID." },
      { from: "bank", to: "atk", label: "victim's account", color: "amber", note: "<b>The user logged into the attacker's session.</b> The bank sees one valid, logged-in session and serves it.", mark: { bank: "bad", atk: "bad" } },
      { set: { bank: "new SID issued after login" }, mark: { bank: "good", atk: "" }, note: "<b>Defence.</b> Accept only server-generated session IDs, generate a fresh one after successful login, and never put it in the URL." }
    ]
  };

  /* ---------------- GLOSSARY ---------------- */
  G.push(
    { t: "Packet sniffing", d: "Monitoring and capturing all packets that pass through a network, using software or hardware. Admins use it for troubleshooting, attackers use it secretly.", g: "M07" },
    { t: "Promiscuous mode", d: "A NIC mode in which the card accepts all frames it sees instead of only those addressed to it. Sniffers need it.", g: "M07" },
    { t: "Passive vs active sniffing", d: "Passive sniffing injects no traffic (works on hubs, stealthy); active sniffing injects packets such as ARP into a switched network and is easier to detect.", g: "M07" },
    { t: "CAM table", d: "Content Addressable Memory where a switch stores its fixed-size table of MAC address to port mappings.", g: "M07" },
    { t: "MAC flooding", d: "Filling a switch's MAC table with fake addresses until it enters fail-open mode and broadcasts like a hub. Tool: macof.", g: "M07" },
    { t: "Fail-open mode", d: "What a switch with a full MAC table does: it sends frames out of all ports, behaving like a hub.", g: "M07" },
    { t: "DHCP starvation", d: "Flooding a DHCP server with requests from spoofed MACs to use up its IP pool, so legitimate users cannot get an address. Tools: Yersinia, Dhcpig.", g: "M07" },
    { t: "ARP spoofing", d: "Sending forged ARP replies to poison other hosts' ARP caches, typically to place the attacker between a victim and the gateway (MITM).", g: "M07" },
    { t: "ARP is stateless", d: "ARP does not verify who sent a message, and hosts accept unsolicited replies. This is what makes spoofing possible.", g: "M07" },
    { t: "MAC spoofing", d: "Copying a legitimate device's MAC address to receive its traffic or take on its identity.", g: "M07" },
    { t: "DNS poisoning", d: "Planting forged DNS answers in a DNS cache so that users are sent to a malicious IP address, for example a look-alike of a real site.", g: "M07" },
    { t: "XArp", d: "A tool that detects ARP-based attacks by spotting duplicate IP/MAC anomalies.", g: "M07" },
    { t: "DoS vs DDoS", d: "DoS makes a resource unavailable; DDoS does it in a coordinated way from many compromised machines (a botnet), which makes it harder to mitigate.", g: "M07" },
    { t: "Zombie / C&C", d: "Compromised computers (zombie agents) obey a command-and-control server run by the attacker.", g: "M07" },
    { t: "HTTP flood", d: "A Layer 7 DoS that sends floods of seemingly legitimate web requests. Example: HTTP/2 Rapid Reset.", g: "M07" },
    { t: "SYN flood", d: "Sending many SYN packets and never finishing the handshake, so half-open connections fill the server's listen queue. Countered by SYN cookies.", g: "M07" },
    { t: "DNS amplification", d: "Spoofed small queries to open resolvers cause large responses to be sent to the victim.", g: "M07" },
    { t: "LOIC", d: "Low Orbit Ion Cannon: a tool that floods a target with TCP, UDP or HTTP requests.", g: "M07" },
    { t: "Session hijacking", d: "Taking over a valid, already-authenticated session, typically by stealing, guessing or brute-forcing the session ID.", g: "M07" },
    { t: "Session fixation", d: "The attacker sets the victim's session ID before login, then reuses it once the victim has authenticated.", g: "M07" },
    { t: "Session replay", d: "Capturing an authentication token and sending it again to the server.", g: "M07" },
    { t: "HSTS / HttpOnly / Secure", d: "Header and cookie flags that force HTTPS and keep session cookies away from scripts and plain HTTP.", g: "M07" }
  );
  F.push({ code: "EHE{promiscuous_mode_activated}", m: "m07", title: "Boss loot", hint: "Beat the Packet Phantom in Module 07" });
})();
