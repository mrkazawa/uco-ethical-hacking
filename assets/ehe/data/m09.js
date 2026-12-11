/* Module 09 — Wireless Attacks and Countermeasures : activity data */
(function () {
  const D = window.EHE.data;
  const G = (window.EHE.glossary = window.EHE.glossary || []);
  const F = (window.EHE.flagbook = window.EHE.flagbook || []);

  /* ---------------- BOSS QUIZ ---------------- */
  D["m09-quiz"] = {
    title: "Boss fight: The Evil Twin",
    boss: "The Evil Twin 👯",
    bossIcon: "👯",
    xp: 120, pick: 10, hearts: 4,
    flag: "EHE{evil_twin_unmasked}",
    questions: [
      { q: "How long can an SSID be, according to the book?", a: ["32 alphanumeric characters", "16 characters", "64 characters", "8 characters"], why: "An SSID is a unique identifier of up to 32 alphanumeric characters." },
      { q: "What is the BSSID?", a: ["The MAC address of the access point of the BSS", "The network name", "The IP address of the router", "The WPA passphrase"], why: "SSID is the name; BSSID is the AP's MAC address." },
      { q: "Which spread-spectrum technique rapidly switches the carrier among frequency channels in a pseudorandom sequence?", a: ["FHSS", "DSSS", "OFDM", "MIMO"], why: "FHSS (also called FH-CDMA) hops frequencies; DSSS multiplies data with a pseudo-random noise code." },
      { q: "Which wireless network type covers roughly 10 metres (Bluetooth, Zigbee)?", a: ["WPAN", "WLAN", "WMAN", "WWAN"], why: "Personal area networks are the smallest." },
      { q: "Which technology is associated with WMAN?", a: ["WiMAX", "Zigbee", "Bluetooth", "Wi-Fi"], why: "WiMAX (802.16) covers cities, several kilometres." },
      { q: "Which Windows command shows details of the wireless interface?", a: ["netsh wlan show interfaces", "ipconfig /wifi", "iwconfig", "netstat -w"], why: "It is the command the book names for wireless terminology." },
      { q: "Which 802.11 amendment works at 5 GHz with OFDM and up to 54 Mbps?", a: ["802.11a", "802.11b", "802.11g", "802.11n"], why: "802.11b and g use 2.4 GHz; 802.11n uses MIMO-OFDM." },
      { q: "Which standard is marketed as Wi-Fi 4?", a: ["802.11n", "802.11ac", "802.11g", "802.11ax"], why: "Wi-Fi 5 is 802.11ac and Wi-Fi 6 is 802.11ax." },
      { q: "Which standard is Wi-Fi 6, and what is its maximum speed in the book?", a: ["802.11ax, up to 9.6 Gbps", "802.11ac, up to 1 Gbps", "802.11n, up to 600 Mbps", "802.11be, up to 40 Gbps"], why: "P802.11be (Wi-Fi 7) was still under development with up to 40 Gbps." },
      { q: "What is Wi-Fi HaLow?", a: ["802.11ah, 900 MHz for IoT", "802.11ad, 60 GHz", "802.11ac", "802.11d"], why: "HaLow targets low-power, long-range IoT devices." },
      { q: "Which 802.11 amendment provides quality of service for voice and video?", a: ["802.11e", "802.11d", "802.11i", "802.11g"], why: "802.11i is the security one (TKIP and AES)." },
      { q: "Which amendment introduced TKIP and AES security?", a: ["802.11i", "802.11e", "802.11d", "802.11ah"], why: "802.11i defines WPA2-Enterprise and Personal." },
      { q: "Which standard number is Zigbee?", a: ["802.15.4", "802.15.1", "802.16", "802.11b"], why: "802.15.1 is Bluetooth and 802.16 is WiMAX." },
      { q: "Which cipher does WEP use?", a: ["RC4", "AES", "3DES", "Blowfish"], why: "WEP XORs the plaintext with an RC4 keystream." },
      { q: "How large is the WEP initialization vector (IV)?", a: ["24 bits", "48 bits", "128 bits", "12 bits"], why: "A short 24-bit IV repeats quickly." },
      { q: "What is the real key size of '64-bit WEP'?", a: ["40 bits", "24 bits", "64 bits", "104 bits"], why: "The 24-bit IV makes up the rest. 128-bit WEP has a 104-bit key." },
      { q: "Which integrity check does WEP use?", a: ["CRC-32 (the ICV)", "Michael", "CBC-MAC", "HMAC-SHA-384"], why: "CRC-32 is not a cryptographic integrity check." },
      { q: "In which year was WEP deprecated, per the book?", a: ["2004", "1997", "2001", "2006"], why: "WEP was introduced in 1997 and deprecated in 2004." },
      { q: "Which tools does the book name for recovering WEP keys from traffic?", a: ["AirSnort and WEPCrack", "Reaver and Wifiphisher", "BluetoothView", "Ettercap and Kismet"], why: "They exploit WEP's weak IVs and key scheduling." },
      { q: "Which encryption protocol does WPA use?", a: ["TKIP (RC4-based)", "CCMP", "GCMP", "SAE"], why: "TKIP replaced WEP's key handling while still using RC4." },
      { q: "What integrity algorithm does WPA use?", a: ["Michael (64-bit MIC)", "CBC-MAC", "128-bit CMAC", "CRC-32 only"], why: "WPA uses a 64-bit MIC from the Michael algorithm." },
      { q: "How often does TKIP rekey?", a: ["Every 10,000 packets", "Every packet", "Every million packets", "Every hour"], why: "Automatic rekeying is one of the TKIP improvements." },
      { q: "In the four-way handshake, what does the AP send first?", a: ["ANonce", "SNonce", "GTK", "The PMK"], why: "Then the client replies with SNonce and a MIC." },
      { q: "Is the PMK transmitted during the four-way handshake?", a: ["No, both sides already have it or compute it", "Yes, inside the ANonce", "Yes, encrypted inside a beacon", "Only in WPA3"], why: "The handshake derives the PTK (which includes the TK) without sending the PMK." },
      { q: "Which pair provides WPA2 encryption and integrity?", a: ["AES-CCMP", "RC4-TKIP", "AES-GCMP", "RC4-CRC32"], why: "CCMP means Counter Mode CBC-MAC Protocol." },
      { q: "How long may a WPA2-Personal passphrase be?", a: ["8 to 63 ASCII characters", "1 to 32 characters", "6 to 16 characters", "12 to 128 characters"], why: "The passphrase is combined with the SSID to form a 256-bit PMK." },
      { q: "In which year was WPA2 introduced, per the book?", a: ["2006", "2004", "2018", "1999"], why: "WPA3 was announced in January 2018." },
      { q: "What does WPA2-Enterprise use for authentication?", a: ["EAP with a RADIUS server", "SAE", "OWE", "A shared PSK"], why: "Enterprise mode gives each system a unique key and centralizes credentials." },
      { q: "What replaced the PSK exchange in WPA3-Personal?", a: ["SAE (Dragonfly key exchange)", "OWE", "DPP", "PMF"], why: "SAE resists offline dictionary attacks." },
      { q: "What does OWE (Opportunistic Wireless Encryption) provide?", a: ["Encryption for open networks", "Stronger passwords", "QR-code provisioning", "Radio jamming protection"], why: "The book calls it unauthenticated encryption for open networks." },
      { q: "What does Wi-Fi Easy Connect (DPP) use to onboard IoT devices?", a: ["A QR code (or password)", "MAC filtering", "A captive portal", "EAP-TLS"], why: "DPP stands for Device Provisioning Protocol." },
      { q: "Which protocol provides authenticated encryption in WPA3-Enterprise?", a: ["GCMP-256", "CCMP", "TKIP", "RC4"], why: "Key derivation uses HMAC-SHA-384 and frame protection uses BIP-GMAC-256." },
      { q: "Which suite can WPA3-Enterprise use for government and military networks?", a: ["SuiteB-192 (CNSA)", "SuiteA-128", "FIPS-64", "CNSA-256 only"], why: "It is the 192-bit security suite." },
      { q: "Which attack uses the same SSID as a trusted network and a stronger beacon signal?", a: ["Honeypot AP / evil twin", "Jamming", "Bluesnarfing", "Ad-hoc attack"], why: "NICs prefer the strongest signal, so victims connect to the attacker's AP." },
      { q: "What does SSLstrip do in the book's Starbucks scenario?", a: ["Monitors and modifies the victim's traffic", "Jams the radio", "Cracks WEP", "Maps Bluetooth devices"], why: "It can alter data, inject malware or redirect to phishing pages." },
      { q: "What is a 'soft AP' in a malicious association?", a: ["A fake AP made from the attacker's own Wi-Fi NIC", "A hardware jammer", "A hidden SSID", "A Bluetooth hub"], why: "Client devices then associate with the attacker's laptop." },
      { q: "Why does a jamming attack work against 802.11?", a: ["CSMA/CA requires silence before a station may transmit", "WEP's IV is reused", "ARP is stateless", "TKIP rekeys too often"], why: "Constant noise means stations never see a quiet channel." },
      { q: "Which Aircrack-ng tool puts the card into monitor mode?", a: ["Airmon-ng", "Airodump-ng", "Aireplay-ng", "Airdecap-ng"], why: "Airmon-ng toggles managed/monitor mode." },
      { q: "Which Aircrack-ng tool captures raw 802.11 frames and gathers WEP IVs?", a: ["Airodump-ng", "Airmon-ng", "Airtun-ng", "Airolib-ng"], why: "Aireplay-ng collects IVs and handshakes; Aircrack-ng does the cracking." },
      { q: "Which Bluetooth attack sends unsolicited messages (via the device name)?", a: ["Bluejacking", "Bluesnarfing", "Bluebugging", "BluePrinting"], why: "It is annoying but largely harmless." },
      { q: "Which Bluetooth attack steals data, for example by asking for /pb.vcf over OBEX?", a: ["Bluesnarfing", "Bluejacking", "Bluebugging", "BlueSniff"], why: "/pb.vcf is the phonebook and /cal.vcs the calendar." },
      { q: "Which Bluetooth attack gives remote access to intercept or forward calls and texts?", a: ["Bluebugging", "Bluejacking", "BluePrinting", "Bluesnarfing"], why: "The attacker effectively takes control of the phone." },
      { q: "Which Bluetooth attack footprints the make and model of a device?", a: ["BluePrinting", "BlueSniff", "Bluebugging", "MAC spoofing"], why: "It is reconnaissance for later attacks." },
      { q: "Which Bluetooth protocol emulates a serial port?", a: ["RFCOMM", "L2CAP", "SDP", "OBEX"], why: "L2CAP, RFCOMM, SDP and TCS sit in the middleware layer." },
      { q: "Which layer sets up authentication and encryption in the Bluetooth transport protocol group?", a: ["Link Manager Protocol (LMP)", "Baseband", "SDP", "HCI"], why: "LMP handles link setup, authentication and encryption." },
      { q: "Which authentication approach does the book recommend for wireless networks?", a: ["WPA2/WPA3-Enterprise with 802.1X", "WEP with a long key", "WPA with TKIP", "Open network with MAC filtering"], why: "It also recommends verifying the server on the client to stop MITM." },
      { q: "Which Cisco product does the book list as a wireless security tool?", a: ["Cisco Adaptive Wireless IPS", "Cisco ASA", "Cisco AnyConnect", "Cisco Umbrella"], why: "It is integrated with the Cisco Unified Wireless Network." }
    ]
  };

  /* ---------------- CLASSIFY ---------------- */
  D["m09-nettypes"] = {
    title: "Wireless network sizes",
    icon: "📶",
    prompt: "From your desk to the whole planet: sort the technologies and descriptions into the right network type.",
    cols: 4, xp: 60, pass: 0.8,
    buckets: [
      { id: "wpan", label: "WPAN", icon: "🎧", desc: "~10 m" },
      { id: "wlan", label: "WLAN", icon: "🏠", desc: "home, office, campus" },
      { id: "wman", label: "WMAN", icon: "🏙️", desc: "city, several km" },
      { id: "wwan", label: "WWAN", icon: "🌍", desc: "countries, global" }
    ],
    items: [
      { t: "Bluetooth", b: "wpan", why: "Personal area network technology." },
      { t: "Zigbee", b: "wpan", why: "A WPAN technology (802.15.4)." },
      { t: "Wi-Fi (IEEE 802.11)", b: "wlan", why: "The WLAN technology." },
      { t: "Campus network", b: "wlan", why: "WLANs cover homes, offices and campuses." },
      { t: "WiMAX (802.16)", b: "wman", why: "Metropolitan area, several km." },
      { t: "Wireless coverage across a whole city", b: "wman", why: "That is MAN scale." },
      { t: "Cellular 4G", b: "wwan", why: "Cellular networks are WWAN." },
      { t: "Cellular 5G", b: "wwan", why: "Cellular networks are WWAN." }
    ]
  };

  D["m09-protocols"] = {
    title: "WEP, WPA, WPA2 or WPA3?",
    icon: "🔐",
    prompt: "The four generations of Wi-Fi security. Match each fact to the protocol it describes.",
    cols: 4, xp: 60, pass: 0.8,
    buckets: [
      { id: "wep", label: "WEP", icon: "💀" },
      { id: "wpa", label: "WPA", icon: "🩹" },
      { id: "wpa2", label: "WPA2", icon: "🔒" },
      { id: "wpa3", label: "WPA3", icon: "🛡️" }
    ],
    items: [
      { t: "RC4 with a 24-bit IV and CRC-32 integrity", b: "wep", why: "The classic WEP design." },
      { t: "Deprecated in 2004", b: "wep", why: "Introduced in 1997, deprecated in 2004." },
      { t: "64-bit version really has a 40-bit key", b: "wep", why: "The IV takes 24 bits." },
      { t: "TKIP with a 64-bit Michael MIC", b: "wpa", why: "WPA = TKIP + MIC." },
      { t: "Rekeys automatically every 10,000 packets", b: "wpa", why: "A TKIP feature." },
      { t: "Per-packet key mixing on top of RC4", b: "wpa", why: "TKIP mixes a 128-bit temporal key with the MAC and IV." },
      { t: "AES-CCMP with CBC-MAC integrity", b: "wpa2", why: "WPA2 = AES + CCMP." },
      { t: "Personal mode uses a PSK of 8 to 63 ASCII characters", b: "wpa2", why: "Combined with the SSID into a 256-bit PMK." },
      { t: "Introduced in 2006 under IEEE 802.11i", b: "wpa2", why: "WPA2 year." },
      { t: "SAE (Dragonfly) replaces the PSK exchange", b: "wpa3", why: "Resists offline dictionary attacks." },
      { t: "OWE gives encryption on open networks", b: "wpa3", why: "A WPA3 enhancement." },
      { t: "GCMP-256 and BIP-GMAC-256 in Enterprise mode", b: "wpa3", why: "WPA3-Enterprise algorithms." },
      { t: "Announced by the Wi-Fi Alliance in January 2018", b: "wpa3", why: "WPA3 date." }
    ]
  };

  D["m09-attacks"] = {
    title: "Which wireless attack is it?",
    icon: "📡",
    prompt: "Read the symptom, name the attack.",
    cols: 3, xp: 60, pass: 0.8,
    buckets: [
      { id: "twin", label: "Honeypot / evil twin AP", icon: "👯" },
      { id: "rogue", label: "Rogue AP", icon: "🕳️" },
      { id: "misassoc", label: "Client mis-association", icon: "🚗" },
      { id: "macspoof", label: "AP MAC spoofing", icon: "🎭" },
      { id: "adhoc", label: "Ad-hoc connection", icon: "🤝" },
      { id: "jam", label: "Jamming", icon: "📻" }
    ],
    items: [
      { t: "Same SSID as the legitimate AP, with a high-gain antenna and a stronger beacon", b: "twin", why: "NICs pick the strongest signal." },
      { t: "'Starbucks_WiFi_Free' appears next to the real network", b: ["twin", "rogue"], why: "The book uses this as its rogue AP / SSLstrip example." },
      { t: "An unauthorized AP set up with an SSID similar to authorized ones", b: "rogue", why: "Unauthorized AP." },
      { t: "Attacker in a car outside the building; staff laptops auto-connect to the corporate-looking SSID", b: "misassoc", why: "Clients associate with an AP outside the perimeter." },
      { t: "Rogue AP copies the MAC and SSID of a legitimate AP to beat MAC filtering", b: "macspoof", why: "Spoofing the AP's MAC." },
      { t: "Laptops connect directly to each other without an AP and without strong authentication", b: "adhoc", why: "Ad-hoc mode needs no AP." },
      { t: "Nobody can transmit because noise covers the channel", b: "jam", why: "DoS by interference." },
      { t: "Works because 802.11 stations wait for silence (CSMA/CA)", b: "jam", why: "Jamming exploits CSMA/CA." }
    ]
  };

  D["m09-bluetooth"] = {
    title: "Bluetooth bad guys",
    icon: "🦷",
    prompt: "Which Bluetooth attack matches the behaviour?",
    cols: 4, xp: 60, pass: 0.8,
    buckets: [
      { id: "jack", label: "Bluejacking", icon: "💬" },
      { id: "snarf", label: "Bluesnarfing", icon: "📒" },
      { id: "bug", label: "Bluebugging", icon: "🎧" },
      { id: "print", label: "BluePrinting", icon: "🔍" }
    ],
    items: [
      { t: "Unsolicited messages shown through the device name", b: "jack", why: "Annoying but harmless." },
      { t: "Sends a business-card style message to strangers nearby", b: "jack", why: "Bluejacking is unsolicited messaging." },
      { t: "Requests /pb.vcf and /cal.vcs over OBEX", b: "snarf", why: "Phonebook and calendar theft." },
      { t: "Steals the contact list without the owner knowing", b: "snarf", why: "Data theft." },
      { t: "Remote access to intercept or forward calls and texts", b: "bug", why: "Takes control of the device." },
      { t: "Silently listens to the victim's phone calls", b: "bug", why: "Call interception." },
      { t: "Footprints the make and model of a device", b: "print", why: "Reconnaissance." },
      { t: "Identifies a phone's manufacturer from its Bluetooth behaviour", b: "print", why: "Same: fingerprinting." }
    ]
  };

  /* ---------------- ORDER ---------------- */
  D["m09-handshake-order"] = {
    title: "WPA four-way handshake",
    icon: "🪜",
    prompt: "Put the messages of the four-way handshake in order.",
    xp: 50,
    items: [
      "AP sends an ANonce to the client",
      "Client replies with its SNonce and a MIC",
      "AP sends the GTK (group temporal key), a sequence number and a MIC",
      "Client confirms that the keys are installed"
    ],
    notes: [
      "Both sides already hold the PMK, which is never transmitted.",
      "With both nonces the client can derive the PTK (including the TK).",
      "Group traffic key and replay-protection counter.",
      "Now encrypted data can flow."
    ]
  };

  D["m09-aircrack-order"] = {
    title: "The Aircrack-ng assembly line",
    icon: "🛠️",
    prompt: "In a lab against your own network, in which order do the tools of the suite do their jobs for a WPA handshake attack?",
    xp: 50,
    items: [
      "Airmon-ng: switch the card to monitor mode",
      "Airodump-ng: capture raw 802.11 frames and discover the target",
      "Aireplay-ng: collect the WPA handshake (with de-authentication)",
      "Aircrack-ng: run the captured handshake against a wordlist"
    ],
    notes: [
      "Managed/monitor mode switching.",
      "Capture raw frames, gather WEP IVs.",
      "Collects WEP IVs and WPA handshakes.",
      "Cracks WEP and WPA/WPA2 PSK keys."
    ]
  };

  /* ---------------- SCENARIO ---------------- */
  D["m09-scenario"] = {
    title: "Mission: The Airport Hotspot",
    icon: "✈️",
    intro: "You are Maya, a sales executive at <b>PT Nusantara Retail</b>, stuck at Juanda Airport for two hours. Your phone sees several Wi-Fi networks...",
    meter: "Wi-Fi safety",
    xp: 80,
    start: "s1",
    nodes: {
      s1: {
        who: "📱 Your phone",
        text: "Two networks look nearly identical: <b>Airport_Free_WiFi</b> (full bars, no password) and <b>Airport_WiFi_Official</b> (one bar, listed on the information board). You need to send a contract.",
        choices: [
          { t: "Ask airport staff which SSID is official and compare the BSSID if possible", next: "s2", score: 15, fb: "Verifying the network is the right instinct: the strongest signal wins by default, which is exactly what an evil twin abuses." },
          { t: "Join the strongest signal, obviously", next: "s2b", score: -20, fb: "NICs prefer the strongest signal, and attackers know it." }
        ]
      },
      s2: {
        who: "🧑‍💼 Airport staff",
        text: "The official one is the one-bar network. Another passenger says <i>Airport_Free_WiFi</i> started appearing this morning. You are now on the official network. What about your files?",
        choices: [
          { t: "Turn on the company VPN before sending anything", next: "s3", score: 20, fb: "A VPN protects data even if the Wi-Fi is hostile." },
          { t: "Send the contract directly, it is a legit network", next: "s3", score: -10, fb: "Public hotspots are still shared air; encrypt your traffic." }
        ]
      },
      s2b: {
        who: "📱 Your phone",
        text: "A page asks you to log in to your email again 'to continue'. The padlock is missing. Hmm.",
        choices: [
          { t: "Stop, disconnect and switch to mobile data", next: "s3", score: 15, fb: "Good catch: SSLstrip-type attacks strip the padlock and redirect to phishing pages." },
          { t: "Type the password, you are in a hurry", next: "endLose", score: -30, fb: "The rogue AP just collected your credentials." }
        ]
      },
      s3: {
        who: "🔧 Budi from IT (chat)",
        text: "Maya, your phone keeps auto-joining any network named like one you used before. Should we change that?",
        choices: [
          { t: "Yes: disable auto-connect to open networks and 'forget' old hotspots", next: "s4", score: 15, fb: "Auto-connect is what makes mis-association and accidental association work." },
          { t: "No, auto-connect is convenient", next: "s4", score: -15, fb: "Convenient for you and for the attacker's soft AP." }
        ]
      },
      s4: {
        who: "🧑‍💻 Budi",
        text: "Back at the office we want to avoid this kind of mess in our own Wi-Fi. What should the company deploy?",
        choices: [
          { t: "WPA2/WPA3-Enterprise with 802.1X, server verification on clients, and rogue AP detection (WIPS)", next: "endWin", score: 20, fb: "Exactly the book's recommendation: enterprise authentication, client-side server verification and WIPS." },
          { t: "Hide the SSID and use MAC filtering only", next: "endMeh", score: -10, fb: "SSID cloaking and MAC filtering are extra layers, but MAC spoofing and rogue APs get around them." }
        ]
      },
      endWin: { who: "🏆 Pak Hendra", text: "No leaked credentials, a protected contract and a stronger corporate Wi-Fi. Maya gets a free coffee at the airport (paid with her own mobile data).", end: "win" },
      endMeh: { who: "😐 Pak Hendra", text: "Nothing disastrous happened, but the Wi-Fi is still not hardened enough.", end: "meh" },
      endLose: { who: "💀 Pak Hendra", text: "Your email password is now in the hands of whoever runs that fake hotspot.", end: "lose" }
    }
  };

  /* ---------------- FLOWS ---------------- */
  D["m09-handshake-flow"] = {
    title: "WPA/WPA2 four-way handshake",
    icon: "🤝",
    intro: "How a client and an AP prove they know the key without ever sending it.",
    w: 760, h: 280, xp: 20,
    nodes: [
      { id: "cl", label: "Client", icon: "📱", x: 120, y: 140, sub: "knows PMK (not sent)" },
      { id: "ap", label: "Access point", icon: "📡", x: 640, y: 140, sub: "knows PMK (not sent)" }
    ],
    links: [["cl", "ap"]],
    start: "Both sides already hold the <b>PMK</b> (Pairwise Master Key). It never travels over the air.",
    steps: [
      { from: "ap", to: "cl", label: "1: ANonce", color: "blue", note: "<b>Message 1.</b> The AP sends a random number, the <b>ANonce</b>.", set: { cl: "has ANonce" } },
      { from: "cl", to: "ap", label: "2: SNonce + MIC", color: "green", note: "<b>Message 2.</b> The client answers with its own <b>SNonce</b> and a MIC. It can now derive the <b>PTK</b>.", set: { cl: "derived PTK", ap: "derives PTK, checks MIC" } },
      { from: "ap", to: "cl", label: "3: GTK + MIC", color: "blue", note: "<b>Message 3.</b> The AP sends the <b>GTK</b> (group temporal key), a sequence number and a MIC." },
      { from: "cl", to: "ap", label: "4: keys installed", color: "green", note: "<b>Message 4.</b> The client confirms the keys are installed.", set: { cl: "TK installed ✔", ap: "TK installed ✔" }, mark: { cl: "good", ap: "good" } },
      { from: "cl", to: "ap", label: "encrypted data", color: "purple", note: "Data now flows encrypted with the temporal key (TK) that is part of the PTK." }
    ]
  };

  D["m09-eviltwin-flow"] = {
    title: "Evil twin: the stronger signal wins",
    icon: "👯",
    intro: "The book's 'Starbucks_WiFi_Free' story as an animation.",
    w: 760, h: 320, xp: 20,
    nodes: [
      { id: "ph", label: "Your phone", icon: "📱", x: 110, y: 160, sub: "looking for Wi-Fi" },
      { id: "real", label: "Real AP", icon: "📡", x: 600, y: 60, sub: "weak signal" },
      { id: "evil", label: "Evil twin", icon: "👯", x: 600, y: 260, sub: "strong signal" }
    ],
    links: [["ph", "real"], ["ph", "evil"]],
    start: "The attacker's AP uses a similar SSID and a high-gain antenna, so its beacons look stronger.",
    steps: [
      { from: "real", to: "ph", label: "beacon (weak)", color: "gray", dashed: true, note: "The real AP advertises itself with a weak beacon." },
      { from: "evil", to: "ph", label: "beacon (STRONG)", color: "red", note: "The evil twin advertises the same kind of SSID with a <b>stronger</b> signal. Devices prefer the strongest.", mark: { evil: "warn" } },
      { from: "ph", to: "evil", label: "connect!", color: "blue", note: "The phone auto-connects to the attacker's AP.", set: { ph: "connected (to the wrong AP)" }, mark: { ph: "warn" } },
      { from: "ph", to: "evil", label: "email, logins", color: "red", note: "Credentials, emails and chats pass through the attacker's AP, where tools such as <b>SSLstrip</b> can monitor and modify them.", set: { evil: "reading + modifying traffic" }, mark: { evil: "bad", ph: "bad" } },
      { from: "evil", to: "real", label: "forwarded", color: "amber", note: "The attacker may relay the traffic so everything still works, which makes the attack hard to notice." },
      { set: { ph: "802.1X server check + VPN" }, mark: { ph: "good", evil: "bad" }, note: "<b>Defence.</b> WPA2/WPA3-Enterprise with 802.1X, <b>server verification on the client</b> (prevents MITM), a VPN, and WIPS / rogue-AP detection." }
    ]
  };

  D["m09-deauth-flow"] = {
    title: "Capturing a WPA handshake (lab view)",
    icon: "✂️",
    intro: "Why 'de-authentication' shows up in the Aircrack-ng toolbox, and why a strong passphrase matters.",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "cl", label: "Client", icon: "📱", x: 110, y: 90, sub: "connected" },
      { id: "ap", label: "Access point", icon: "📡", x: 650, y: 90, sub: "WPA2-PSK" },
      { id: "atk", label: "Tester laptop", icon: "💻", x: 380, y: 230, sub: "monitor mode" }
    ],
    links: [["cl", "ap"], ["atk", "cl"], ["atk", "ap"]],
    start: "In an authorized test, the card is first put into monitor mode (Airmon-ng) and frames are captured (Airodump-ng).",
    steps: [
      { from: "cl", to: "ap", label: "normal data", color: "blue", note: "The client is already connected, so there is no handshake to capture." },
      { from: "atk", to: "cl", label: "de-auth", color: "red", note: "The tool (Aireplay-ng or Airdrop-ng) sends a <b>de-authentication</b> to knock the client off.", set: { cl: "disconnected" }, mark: { cl: "warn" } },
      { from: "cl", to: "ap", label: "reconnect: 4-way", color: "green", note: "The client reconnects automatically and runs the four-way handshake again." },
      { from: "ap", to: "atk", label: "copy of handshake", color: "amber", dashed: true, note: "The tester's laptop captures the handshake from the air.", set: { atk: "handshake captured" }, mark: { atk: "warn", cl: "" } },
      { set: { atk: "offline dictionary attack" }, note: "The handshake is then attacked <b>offline</b> with a wordlist (Aircrack-ng). A weak passphrase falls, a long random one does not." },
      { set: { ap: "WPA3: SAE resists this" }, mark: { ap: "good" }, note: "<b>Defence.</b> WPA3-Personal replaces the PSK exchange with <b>SAE</b>, which resists offline dictionary attacks; WPA2-Enterprise uses 802.1X instead of one shared passphrase." }
    ]
  };

  D["m09-jam-flow"] = {
    title: "Jamming: noise beats politeness",
    icon: "📻",
    intro: "802.11 uses CSMA/CA: stations wait for a quiet channel before talking. What if it is never quiet?",
    w: 760, h: 300, xp: 20,
    nodes: [
      { id: "s1", label: "Laptop", icon: "💻", x: 110, y: 80, sub: "wants to send" },
      { id: "s2", label: "Phone", icon: "📱", x: 110, y: 220, sub: "wants to send" },
      { id: "ap", label: "Access point", icon: "📡", x: 400, y: 150, sub: "" },
      { id: "jam", label: "Jammer", icon: "📻", x: 670, y: 150, sub: "off" }
    ],
    links: [["s1", "ap"], ["s2", "ap"], ["jam", "ap"]],
    start: "Normally each station listens, waits for silence, then transmits.",
    steps: [
      { from: "s1", to: "ap", label: "data", color: "blue", note: "The channel is quiet, so the laptop transmits." },
      { from: "jam", to: "ap", label: "NOISE", color: "red", note: "A jammer (specialized hardware or a high-gain amplifier) floods the band with interference.", set: { jam: "transmitting noise" }, mark: { jam: "bad" } },
      { set: { s1: "waiting for silence...", s2: "waiting for silence..." }, mark: { s1: "warn", s2: "warn" }, note: "Because of <b>CSMA/CA</b>, the stations keep waiting for a quiet channel. It never comes." },
      { from: "s2", to: "ap", label: "data", color: "blue", drop: true, note: "Even if they try, the frames are lost in the noise.", set: { ap: "network unusable" }, mark: { ap: "bad" } },
      { set: { jam: "found and removed" }, mark: { jam: "", s1: "good", s2: "good", ap: "" }, note: "<b>Defence.</b> It is a denial of service at the radio level. Spread-spectrum designs (DSSS, FHSS) resist interference, and regular site checks help locate the source." }
    ]
  };

  /* ---------------- GLOSSARY ---------------- */
  G.push(
    { t: "SSID", d: "The unique name of a WLAN, up to 32 alphanumeric characters.", g: "M09" },
    { t: "BSSID", d: "The MAC address of the access point (base station) of a basic service set.", g: "M09" },
    { t: "Access point (AP)", d: "Device that connects wireless clients to a wired or wireless network; it works like a switch or hub between WLAN and LAN.", g: "M09" },
    { t: "DSSS / FHSS", d: "Spread-spectrum techniques: DSSS multiplies data with a pseudo-random noise code; FHSS hops between channels in a pseudorandom sequence.", g: "M09" },
    { t: "WPAN / WLAN / WMAN / WWAN", d: "Personal (~10 m, Bluetooth), local (Wi-Fi), metropolitan (WiMAX) and wide-area (4G/5G) wireless networks.", g: "M09" },
    { t: "802.11i", d: "The security amendment that introduced TKIP and AES, defining WPA2-Personal and -Enterprise.", g: "M09" },
    { t: "WEP", d: "Wired Equivalent Privacy: RC4 with a 24-bit IV and CRC-32, introduced in 1997 and deprecated in 2004.", g: "M09" },
    { t: "IV (initialization vector)", d: "A short per-packet value mixed with the key. WEP's 24-bit IV repeats quickly, which is its fatal flaw.", g: "M09" },
    { t: "WPA / TKIP", d: "A WEP fix using RC4 with per-packet key mixing, a 64-bit Michael MIC and rekeying every 10,000 packets.", g: "M09" },
    { t: "WPA2 / CCMP", d: "Introduced in 2006: AES encryption with the CCMP protocol. Personal mode uses a PSK of 8 to 63 ASCII characters.", g: "M09" },
    { t: "WPA3", d: "Announced in January 2018: SAE instead of PSK, OWE for open networks, PMF, stronger Enterprise suites.", g: "M09" },
    { t: "SAE (Dragonfly)", d: "Simultaneous Authentication of Equals: WPA3's handshake that resists offline dictionary attacks.", g: "M09" },
    { t: "OWE", d: "Opportunistic Wireless Encryption: encryption for open networks without authentication.", g: "M09" },
    { t: "Four-way handshake", d: "ANonce, SNonce + MIC, GTK + MIC, confirmation: derives the PTK from the PMK without sending the PMK.", g: "M09" },
    { t: "PMK / PTK", d: "Pairwise Master Key (never transmitted) and Pairwise Transient Key (derived in the handshake, includes the temporal key).", g: "M09" },
    { t: "RADIUS / 802.1X", d: "Centralized authentication used by WPA2/WPA3-Enterprise, giving each user or system its own credentials.", g: "M09" },
    { t: "Rogue AP", d: "An unauthorized access point, often with an SSID similar to a real one, used to sniff or redirect traffic.", g: "M09" },
    { t: "Evil twin (honeypot AP)", d: "A rogue AP using the same SSID and a stronger signal so devices connect to it.", g: "M09" },
    { t: "Client mis-association", d: "A client automatically joins a neighbouring or attacker's AP that carries a trusted-looking SSID.", g: "M09" },
    { t: "Soft AP", d: "A fake access point created in software from an attacker's Wi-Fi card (malicious association).", g: "M09" },
    { t: "Jamming", d: "Denial of service by radio interference. It works because 802.11 uses CSMA/CA and waits for silence.", g: "M09" },
    { t: "Aircrack-ng suite", d: "Wireless audit tools: Airmon-ng (monitor mode), Airodump-ng (capture), Aireplay-ng (inject/handshakes), Aircrack-ng (crack), and more.", g: "M09" },
    { t: "Bluejacking / snarfing / bugging", d: "Bluetooth attacks: unsolicited messages; data theft via OBEX; remote control to intercept calls and texts.", g: "M09" },
    { t: "WIPS", d: "Wireless intrusion prevention, e.g. Cisco Adaptive Wireless IPS, which detects rogue APs and wireless attacks.", g: "M09" }
  );
  F.push({ code: "EHE{evil_twin_unmasked}", m: "m09", title: "Boss loot", hint: "Beat the Evil Twin in Module 09" });
})();
