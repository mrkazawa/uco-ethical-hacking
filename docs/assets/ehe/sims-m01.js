/* Module 01 simulations: cipher wheel, hash lab, defense-in-depth */
(function () {
  "use strict";
  const EHE = window.EHE, h = EHE.h, s = EHE.svg;
  const F = (EHE.flagbook = EHE.flagbook || []);
  F.push({ code: "EHE{brute_force_beats_tiny_keyspace}", m: "m01", title: "Caesar's secret", hint: "Decrypt the intercepted message in the cipher lab" });
  F.push({ code: "EHE{one_bit_changes_everything}", m: "m01", title: "Avalanche", hint: "Spot the tampered download in the hash lab" });
  F.push({ code: "EHE{seven_layers_no_single_point}", m: "m01", title: "Castle keeper", hint: "Survive every wave in the Defense-in-Depth game" });

  const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const caesar = (t, k) => t.toUpperCase().replace(/[A-Z]/g, (c) => ABC[(ABC.indexOf(c) + k + 26) % 26]);

  /* ======================= CIPHER WHEEL ======================= */
  EHE.register("cipher", function (el) {
    const id = el.dataset.id;
    EHE.header(el, "🔐", "Caesar cipher wheel", "Symmetric encryption in its most ancient form: the same key (the shift) locks and unlocks.");
    const obj = EHE.objectives(el, [
      { id: "enc", t: "Encrypt your own name with any shift other than 0" },
      { id: "dec", t: "Decrypt the intercepted message from the attacker crew" },
    ], () => { EHE.complete(id, 80, "Caesar cipher lab"); });

    // wheel
    const R1 = 140, R2 = 104, C = 150;
    const svg = s("svg", { viewBox: "0 0 300 300", class: "ehe-wheel" });
    const outer = s("g"), inner = s("g", { style: "transition: transform .45s cubic-bezier(.3,1.3,.6,1); transform-origin: 150px 150px" });
    svg.append(s("circle", { cx: C, cy: C, r: 146, fill: "none", stroke: "currentColor", "stroke-opacity": ".25" }),
      s("circle", { cx: C, cy: C, r: 120, fill: "rgba(16,185,129,.12)", stroke: "#10b981" }), outer, inner,
      s("circle", { cx: C, cy: C, r: 82, fill: "none", stroke: "currentColor", "stroke-opacity": ".15" }));
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 - Math.PI / 2;
      outer.appendChild(s("text", { x: C + R1 * Math.cos(a) * 0.93, y: C + R1 * Math.sin(a) * 0.93 + 5, "text-anchor": "middle", "font-size": "13", "font-weight": "700", fill: "currentColor" }, ABC[i]));
      inner.appendChild(s("text", { x: C + R2 * Math.cos(a), y: C + R2 * Math.sin(a) + 5, "text-anchor": "middle", "font-size": "13", "font-weight": "700", fill: "#10b981" }, ABC[i]));
    }
    const keyTxt = s("text", { x: C, y: C + 8, "text-anchor": "middle", "font-size": "26", "font-weight": "800", fill: "currentColor" }, "k=3");
    svg.appendChild(keyTxt);
    svg.appendChild(s("path", { d: "M150 4 l-7 -0 l7 14 l7 -14 z", fill: "#ef4444" }));

    const shift = h("input", { type: "range", min: 0, max: 25, value: 3 });
    const plain = h("input", { class: "ehe-input", value: "MEET ME AT THE LIBRARY", "aria-label": "plaintext" });
    const out = h("div", { class: "ehe-code" });
    const mode = h("select", { class: "ehe-select" }, h("option", { value: "e", text: "Encrypt ➜" }), h("option", { value: "d", text: "⬅ Decrypt" }));
    function upd() {
      const k = +shift.value;
      inner.style.transform = "rotate(" + (-k * 360 / 26) + "deg)";
      keyTxt.textContent = "k=" + k;
      const res = caesar(plain.value, mode.value === "e" ? k : -k);
      out.textContent = res;
      if (mode.value === "e" && k !== 0 && /[A-Za-z]{3,}/.test(plain.value) && plain.value.toUpperCase() !== "MEET ME AT THE LIBRARY") obj.hit("enc");
    }
    shift.oninput = upd; plain.oninput = upd; mode.onchange = upd;

    // challenge
    const secretK = 5 + Math.floor(Math.random() * 17);
    const secretMsg = "THE SERVER ROOM KEY IS UNDER THE PLANT POT";
    const cipherText = caesar(secretMsg, secretK);
    const guesses = h("div", { class: "ehe-pkts", style: { maxHeight: "210px" } });
    const bfBtn = h("button", { class: "md-button md-button--primary", text: "⚡ Brute-force all 25 keys" });
    bfBtn.onclick = async () => {
      bfBtn.disabled = true; guesses.innerHTML = "";
      const t = h("table", { class: "ehe-table" }); guesses.appendChild(t);
      for (let k = 1; k < 26; k++) {
        const tr = h("tr", { class: "clickable" }, h("td", { text: "k=" + k }), h("td", { class: "ehe-mono", text: caesar(cipherText, -k) }));
        tr.onclick = () => {
          if (k === secretK) {
            tr.classList.add("sel");
            if (!obj.has("dec")) { obj.hit("dec"); EHE.flagReveal(chal, "EHE{brute_force_beats_tiny_keyspace}"); }
          } else { EHE.toast("That's gibberish — keep looking.", "bad"); }
        };
        t.appendChild(tr); guesses.scrollTop = guesses.scrollHeight;
        await EHE.sleep(70);
      }
      bfBtn.disabled = false;
    };
    const chal = h("div", { class: "ehe-panel" },
      h("h5", { text: "📨 Intercepted transmission" }),
      h("div", { class: "ehe-code", text: cipherText }),
      h("p", { html: "Your team sniffed this ciphertext. A Caesar cipher has only <b>25 useful keys</b>. Try keys on the wheel, or launch a brute-force attack and click the line that reads like English." }),
      bfBtn, guesses,
      h("p", { html: "<small>💡 Compare: AES-128 has 2<sup>128</sup> ≈ 3.4×10<sup>38</sup> keys. At a trillion guesses per second that is ~10<sup>19</sup> years — longer than the age of the universe. Key length matters.</small>" }));

    el.appendChild(h("div", { class: "ehe-split" },
      h("div", { class: "ehe-panel" }, svg,
        h("div", { class: "ehe-range" }, h("span", { text: "Shift key" }), shift),
        h("div", { class: "ehe-controls" }, mode, plain), out),
      chal));
    el.appendChild(obj.el);
    upd();
  });

  /* ======================= HASH LAB ======================= */
  EHE.register("hashlab", function (el) {
    const id = el.dataset.id;
    EHE.header(el, "🧬", "Hash lab: fingerprints for data", "A hash function turns any input into a fixed-length digest. It is one-way — and one tiny change scrambles everything.");
    const obj = EHE.objectives(el, [
      { id: "aval", t: "Make B differ from A by one character and get ≥ 40% of the bits to flip" },
      { id: "integ", t: "Find which downloaded installer was tampered with" },
    ], () => EHE.complete(id, 80, "Hash lab"));
    const alg = h("select", { class: "ehe-select" }, ["sha256", "sha1", "md5"].map((a) => h("option", { value: a, text: a.toUpperCase().replace("SHA", "SHA-") })));
    const A = h("input", { class: "ehe-input", value: "Transfer Rp 100.000 to Budi" });
    const B = h("input", { class: "ehe-input", value: "Transfer Rp 900.000 to Budi" });
    const dA = h("div", { class: "ehe-code" }), dB = h("div", { class: "ehe-code" });
    const bits = h("div", { class: "ehe-bits" }), stat = h("div");
    function toBits(hx) { return hx.split("").map((c) => parseInt(c, 16).toString(2).padStart(4, "0")).join(""); }
    function lev1(a, b) { // exactly one char edit?
      if (a === b) return false;
      if (a.length === b.length) { let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d === 1; }
      const [x, y] = a.length < b.length ? [a, b] : [b, a];
      if (y.length - x.length !== 1) return false;
      for (let i = 0; i < y.length; i++) if (y.slice(0, i) + y.slice(i + 1) === x) return true;
      return false;
    }
    function upd() {
      const f = EHE.hash[alg.value];
      const ha = f(A.value), hb = f(B.value);
      dA.textContent = ha; dB.textContent = hb;
      const ba = toBits(ha), bb = toBits(hb);
      let diff = 0; let html = "";
      for (let i = 0; i < ba.length; i++) { const d = ba[i] !== bb[i]; if (d) diff++; html += d ? '<span class="d">' + bb[i] + "</span>" : bb[i]; }
      bits.innerHTML = html;
      const pct = Math.round((diff / ba.length) * 100);
      stat.innerHTML = "<b>" + diff + " / " + ba.length + "</b> bits differ (<b>" + pct + "%</b>). Digest length is always " + ha.length * 4 + " bits, whatever the input size." + (A.value === B.value ? " Inputs identical → identical digest ✔ (that's how integrity checks work)." : "");
      if (lev1(A.value, B.value) && pct >= 40) obj.hit("aval");
    }
    [A, B].forEach((x) => (x.oninput = upd)); alg.onchange = upd;

    // integrity challenge
    const genuine = "SuperEditor-setup v2.4.1 :: signed build :: payload=OK";
    const files = EHE.shuffle([
      { n: "SuperEditor-setup.exe (mirror A)", c: genuine },
      { n: "SuperEditor-setup.exe (mirror B)", c: genuine.replace("payload=OK", "payload=OK;dropper=1") },
      { n: "SuperEditor-setup.exe (mirror C)", c: genuine },
    ]);
    const published = EHE.hash.sha256(genuine);
    const tbl = h("table", { class: "ehe-table" }, h("tr", null, h("th", { text: "Download" }), h("th", { text: "SHA-256 you computed" }), h("th", { text: "" })));
    files.forEach((f) => {
      const cell = h("td", { class: "ehe-mono", text: "— not computed —" });
      const btn = h("button", { class: "md-button ehe-btn-sm", text: "Compute" });
      const flagBtn = h("button", { class: "md-button ehe-btn-sm", text: "🚨 Tampered!" });
      btn.onclick = () => { const v = EHE.hash.sha256(f.c); cell.textContent = v.slice(0, 20) + "…" + v.slice(-6); cell.title = v; };
      flagBtn.onclick = () => {
        if (f.c !== genuine) {
          if (!obj.has("integ")) { obj.hit("integ"); EHE.flagReveal(integ, "EHE{one_bit_changes_everything}"); }
          flagBtn.closest("tr").classList.add("sel");
        } else EHE.toast("Its hash matches the publisher's — that file is fine.", "bad");
      };
      tbl.appendChild(h("tr", null, h("td", { text: f.n }), cell, h("td", null, btn, " ", flagBtn)));
    });
    const integ = h("div", { class: "ehe-panel" }, h("h5", { text: "🛡️ Integrity check" }),
      h("p", { html: "The vendor publishes the SHA-256 of the real installer:<br><code>" + published.slice(0, 20) + "…" + published.slice(-6) + "</code>. Three mirrors serve the file. Which one was modified?" }), tbl);

    el.appendChild(h("div", { class: "ehe-panel" },
      h("div", { class: "ehe-controls" }, h("span", { text: "Algorithm" }), alg),
      h("p", { html: "<b>Input A</b>" }), A, dA, h("p", { html: "<b>Input B</b>" }), B, dB,
      h("p", { html: "<b>Bits of B's digest</b> (red = differs from A)" }), bits, stat));
    el.appendChild(integ);
    el.appendChild(obj.el);
    upd();
  });

  /* ======================= DEFENSE IN DEPTH ======================= */
  const LAYERS = [
    { id: "pol", n: "Policies, procedures & awareness", i: "📜" },
    { id: "phy", n: "Physical", i: "🚪" },
    { id: "per", n: "Perimeter", i: "🧱" },
    { id: "int", n: "Internal network", i: "🔀" },
    { id: "hst", n: "Host", i: "🖥️" },
    { id: "app", n: "Application", i: "🧩" },
    { id: "dat", n: "Data", i: "💾" },
  ];
  const CONTROLS = [
    { id: "train", n: "Security awareness training", l: "pol", c: 2 },
    { id: "guard", n: "Locks, fences & guards", l: "phy", c: 2 },
    { id: "fw", n: "Firewall + VPN", l: "per", c: 3 },
    { id: "ids", n: "Segmentation + NIDS", l: "int", c: 3 },
    { id: "patch", n: "Patching + anti-malware", l: "hst", c: 2 },
    { id: "waf", n: "Input validation + WAF", l: "app", c: 3 },
    { id: "enc", n: "Encryption + DLP + backups", l: "dat", c: 3 },
  ];
  // each attack is stopped by ANY of the listed controls
  const WAVES = [
    [{ n: "Phishing email", stop: ["train"] }, { n: "Tailgating intruder", stop: ["guard"] }],
    [{ n: "Port scan + exploit", stop: ["fw"] }, { n: "Worm spreading laterally", stop: ["ids", "patch"] }],
    [{ n: "SQL injection", stop: ["waf"] }, { n: "Ransomware on laptop", stop: ["patch", "enc"] }],
    [{ n: "Insider copies customer DB", stop: ["enc"] }, { n: "USB dropped in parking lot", stop: ["train", "patch"] }],
  ];
  EHE.register("did", function (el) {
    const id = el.dataset.id;
    EHE.header(el, "🏰", "Defense in Depth: hold the castle", "Budget: 15 credits — not enough for everything. Arm the layers, then launch the attack waves. One control never stops everything; layers do.");
    let budget = 15;
    const armed = new Set();
    const layersBox = h("div");
    const layerEls = {};
    LAYERS.forEach((L) => {
      const slots = h("span", { class: "ehe-layer__slots" });
      const row = h("div", { class: "ehe-layer" }, h("span", { text: L.i }), h("span", { class: "ehe-layer__name", text: L.n }), slots);
      layerEls[L.id] = { row, slots }; layersBox.appendChild(row);
    });
    const budgetEl = h("b");
    const shop = h("div", { class: "ehe-shop" });
    const log = h("div", { class: "ehe-panel ehe-mono", style: { minHeight: "5rem", fontSize: ".66rem" } });
    function draw() {
      budgetEl.textContent = budget + " credits";
      shop.innerHTML = "";
      CONTROLS.forEach((c) => {
        const on = armed.has(c.id);
        const b = h("button", { class: on ? "armed" : "", disabled: !on && c.c > budget, html: "<span>" + (on ? "✅ " : "") + c.n + "</span><span>" + c.c + "💰</span>" });
        b.onclick = () => { if (on) { armed.delete(c.id); budget += c.c; } else { armed.add(c.id); budget -= c.c; } draw(); };
        shop.appendChild(b);
      });
      LAYERS.forEach((L) => {
        const sl = layerEls[L.id].slots; sl.innerHTML = "";
        CONTROLS.filter((c) => c.l === L.id && armed.has(c.id)).forEach((c) => sl.appendChild(h("span", { class: "ehe-chip", text: c.n })));
      });
    }
    let running = false;
    async function launch() {
      if (running) return; running = true; log.innerHTML = "";
      let breaches = 0;
      for (let w = 0; w < WAVES.length; w++) {
        log.appendChild(h("div", { html: "<b>🌊 Wave " + (w + 1) + "</b>" }));
        for (const atk of WAVES[w]) {
          const stopper = atk.stop.find((x) => armed.has(x));
          const ctl = CONTROLS.find((c) => c.id === stopper);
          // walk the attack down the layers
          for (const L of LAYERS) {
            const r = layerEls[L.id].row;
            r.classList.add("flash"); await EHE.sleep(110); r.classList.remove("flash");
            if (ctl && ctl.l === L.id) { r.classList.add("block"); await EHE.sleep(350); r.classList.remove("block"); break; }
          }
          if (ctl) log.appendChild(h("div", { html: "🛡️ <span class='ehe-attack' style='background:#16a34a'>" + atk.n + "</span> stopped by <i>" + ctl.n + "</i>" }));
          else { breaches++; log.appendChild(h("div", { html: "💥 <span class='ehe-attack'>" + atk.n + "</span> got through! (would be stopped by: " + atk.stop.map((x) => CONTROLS.find((c) => c.id === x).n).join(" or ") + ")" })); }
          await EHE.sleep(250);
        }
      }
      const r = EHE.result(el, breaches <= 1, breaches === 0 ? "🏆 Castle held — zero breaches with a limited budget. You used overlapping layers so one control covers another's gap." :
        breaches === 1 ? "🙂 Only one breach. Good layering! Can you rearrange your budget for a perfect defense?" : "💥 " + breaches + " breaches. Look at which layer each attack crossed and rebalance your budget.");
      if (breaches <= 1) EHE.complete(id, 90, "Defense in Depth");
      if (breaches === 0) EHE.flagReveal(r, "EHE{seven_layers_no_single_point}");
      running = false;
    }
    el.appendChild(h("div", { class: "ehe-did" },
      h("div", null, layersBox, h("div", { class: "ehe-controls" }, h("button", { class: "md-button md-button--primary", text: "🚀 Launch attack waves", onclick: launch })), log),
      h("div", { class: "ehe-panel" }, h("h5", null, "Shop · ", budgetEl), shop)));
    draw();
  });
})();
