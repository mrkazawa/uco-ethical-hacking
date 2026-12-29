/* EHE Cyber Range — page-level widgets: home module map, glossary deck, CTF flagbook, profile */
(function () {
  "use strict";
  const EHE = window.EHE, h = EHE.h;

  const MODULES = [
    ["01", "Information Security", "🛡️", ["m01-quiz", "m01-cipher", "m01-hash", "m01-did"]],
    ["02", "Ethical Hacking Basics", "🎩", ["m02-quiz"]],
    ["03", "Malware", "🦠", ["m03-quiz", "m03-outbreak", "m03-av"]],
    ["04", "Hacking Phases", "🔭", ["m04-quiz", "m04-recon", "m04-nmap", "m04-logs"]],
    ["05", "Password Cracking", "🔑", ["m05-quiz", "m05-pw", "m05-crack"]],
    ["06", "Social Engineering", "🎭", ["m06-quiz", "m06-inbox"]],
    ["07", "Network Attacks", "🕸️", ["m07-quiz", "m07-syn", "m07-sniff"]],
    ["08", "Web App Attacks", "🧩", ["m08-quiz", "m08-sqli", "m08-xss", "m08-trav"]],
    ["09", "Wireless Attacks", "📶", ["m09-quiz", "m09-wifi", "m09-air"]],
    ["10", "Mobile, IoT & OT", "📱", ["m10-quiz", "m10-perm", "m10-iot"]],
    ["11", "Cloud & Containers", "☁️", ["m11-quiz", "m11-cloud", "m11-docker"]],
    ["12", "Penetration Testing", "🥷", ["m12-quiz", "m12-engagement"]],
  ];

  /* how many activities are done in a module (quiz + bespoke labs as a rough "key" set) */
  function modProgress(ids) {
    const done = ids.filter((x) => EHE.isDone(x)).length;
    return { done, total: ids.length, pct: Math.round((done / ids.length) * 100) };
  }

  EHE.register("home", function (el) {
    const base = EHE.siteBase();
    const map = h("div", { class: "ehe-map" });
    MODULES.forEach(([n, t, icon, ids]) => {
      const p = modProgress(ids);
      map.appendChild(h("a", { class: "ehe-mod", href: base + "modules/m" + n + "/" },
        h("div", { class: "ehe-mod__ring", style: { "--p": p.pct } }, h("span", { text: icon })),
        h("div", null, h("div", { class: "ehe-mod__n", text: "Module " + n }), h("div", { class: "ehe-mod__t", text: t }),
          h("div", { class: "ehe-mod__p", text: p.done + "/" + p.total + " key activities · " + p.pct + "%" }))));
    });
    el.appendChild(map);
    document.addEventListener("ehe:progress", () => EHE.mountAll && setTimeout(() => { /* rings refresh on reload */ }, 0));
  });

  EHE.register("glossary", function (el) {
    const terms = (EHE.glossary || []).slice().sort((a, b) => a.t.localeCompare(b.t));
    if (!terms.length) { el.textContent = "Glossary loads with the module data."; return; }
    EHE.data["__glossary"] = { cards: terms.map((x) => ({ t: x.t, d: x.d, g: x.g })), groups: [...new Set(terms.map((x) => x.g))].sort(), xp: 60, title: "EHE flashcards" };
    const holder = h("div", { "data-widget": "flashcards", "data-id": "__glossary" });
    el.appendChild(holder);
    EHE.widgets.flashcards(holder, EHE.data["__glossary"]);
    el.appendChild(h("details", { class: "ehe-noprint", style: { marginTop: "1rem" } },
      h("summary", { text: "📖 Browse all " + terms.length + " terms as a list" }),
      h("div", { class: "ehe-grid" }, terms.map((x) => h("div", { class: "ehe-tile" }, h("h4", { text: x.t }), h("p", { html: x.d }), h("span", { class: "ehe-pill", text: x.g }))))));
  });

  EHE.register("ctf", function (el) {
    const flags = (EHE.flagbook || []).slice();
    const captured = EHE.progress.flags || {};
    const board = h("div");
    function draw() {
      const got = flags.filter((f) => captured[f.code]).length;
      board.innerHTML = "";
      board.append(h("div", { class: "ehe-stat" },
        h("div", null, h("b", { text: got + "/" + flags.length }), h("small", { text: "flags captured" })),
        h("div", null, h("b", { text: Math.round((got / flags.length) * 100) + "%" }), h("small", { text: "of the range cleared" }))));
      const byMod = {};
      flags.forEach((f) => { (byMod[f.m] = byMod[f.m] || []).push(f); });
      Object.keys(byMod).sort().forEach((m) => {
        board.appendChild(h("h3", { text: "Module " + m.slice(1) }));
        const grid = h("div", { class: "ehe-badges" });
        byMod[m].forEach((f) => {
          const on = !!captured[f.code];
          grid.appendChild(h("div", { class: "ehe-badge" + (on ? " on" : ""), title: on ? f.code : "Locked — " + f.hint },
            h("div", { text: on ? "🚩" : "🔒" }), h("div", { text: f.title }), h("small", { text: on ? f.code : f.hint })));
        });
        board.appendChild(grid);
      });
    }
    const inp = h("input", { class: "ehe-input", placeholder: "paste a flag: EHE{...}", style: { minWidth: "16rem" } });
    function submit() {
      const v = inp.value.trim();
      const f = flags.find((x) => x.code === v);
      if (!f) return EHE.toast("Not a valid flag for this range.", "bad");
      if (captured[v]) return EHE.toast("Already captured 🚩", "info");
      EHE.progress.flags[v] = Date.now();
      if (!EHE.isDone("ctf-" + v)) { EHE.progress.done["ctf-" + v] = { xp: 25, at: Date.now() }; EHE.progress.xp += 25; }
      EHE.save(); EHE.confetti(); EHE.toast("Flag captured! +25 XP", "win"); inp.value = ""; draw();
    }
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
    el.append(h("p", { html: "Clear the labs and boss fights to reveal flags, then paste them here. Each flag is worth a bonus 25 XP. Flags you've already found are filled in automatically." }),
      h("div", { class: "ehe-controls" }, inp, h("button", { class: "md-button md-button--primary", text: "Submit flag", onclick: submit })), board);
    draw();
    document.addEventListener("ehe:progress", draw);
  });

  EHE.register("profile", function (el) {
    const nameInp = h("input", { class: "ehe-input", placeholder: "your agent handle", value: EHE.progress.name || "" });
    nameInp.oninput = () => { EHE.progress.name = nameInp.value; EHE.save(); };
    const body = h("div");
    function draw() {
      const p = EHE.progress, r = EHE.rankOf(p.xp);
      const pct = r.next ? Math.round(((p.xp - r.min) / (r.next - r.min)) * 100) : 100;
      const totalFlags = (EHE.flagbook || []).length, gotFlags = Object.keys(p.flags || {}).length;
      const allDone = MODULES.every(([n, t, i, ids]) => modProgress(ids).done === ids.length);
      body.innerHTML = "";
      body.append(
        h("div", { class: "ehe-hero" },
          h("div", { style: { fontSize: "2.4rem" }, text: r.icon }),
          h("h2", { style: { margin: ".2rem 0" }, text: (p.name || "Anonymous Agent") }),
          h("div", { html: "<b>" + r.name + "</b> · <b>" + p.xp + " XP</b>" }),
          h("div", { class: "ehe-hud__bar", style: { width: "100%", maxWidth: "340px", height: "10px", marginTop: ".4rem" } }, h("span", { style: { width: pct + "%", display: "block", height: "100%", background: "linear-gradient(90deg,#10b981,#06b6d4)" } })),
          h("small", { text: r.next ? (r.next - p.xp) + " XP to " + r.nextName : "Max rank reached — legend. 🏆" })),
        h("div", { class: "ehe-stat", style: { margin: "1rem 0" } },
          h("div", null, h("b", { text: Object.keys(p.done).filter((k) => !k.startsWith("ctf-")).length }), h("small", { text: "activities cleared" })),
          h("div", null, h("b", { text: gotFlags + "/" + totalFlags }), h("small", { text: "flags captured" })),
          h("div", null, h("b", { text: p.xp }), h("small", { text: "total XP" }))));
      // rank ladder
      const ladder = h("div", { class: "ehe-badges" });
      EHE.ranks.forEach((rr) => ladder.appendChild(h("div", { class: "ehe-badge" + (p.xp >= rr[0] ? " on" : ""), title: rr[0] + " XP" }, h("div", { text: rr[2] }), h("div", { text: rr[1] }), h("small", { text: rr[0] + " XP" }))));
      body.append(h("h3", { text: "Rank ladder" }), ladder);
      // module completion
      body.append(h("h3", { text: "Module completion" }));
      const mg = h("div", { class: "ehe-map" });
      MODULES.forEach(([n, t, icon, ids]) => { const mp = modProgress(ids); mg.appendChild(h("div", { class: "ehe-mod" }, h("div", { class: "ehe-mod__ring", style: { "--p": mp.pct } }, h("span", { text: icon })), h("div", null, h("div", { class: "ehe-mod__t", text: t }), h("div", { class: "ehe-mod__p", text: mp.done + "/" + mp.total } )))); });
      body.append(mg);
      if (allDone && gotFlags === totalFlags) {
        body.append(h("div", { class: "ehe-cert", style: { marginTop: "1rem" } },
          h("div", { style: { fontSize: "2rem" }, text: "🎓" }),
          h("h2", { text: "Certificate of Completion" }),
          h("p", { html: "This certifies that <b>" + EHE.esc(p.name || "Anonymous Agent") + "</b> completed the <b>EHE Cyber Range</b> — all 12 modules and " + totalFlags + " flags — earning the rank of <b>" + r.name + "</b>." }),
          h("small", { text: "Ethical Hacking Essentials companion · Universitas Ciputra · earned " + new Date().toLocaleDateString() }),
          h("div", { class: "ehe-controls ehe-noprint" }, h("button", { class: "md-button md-button--primary", text: "🖨️ Print / save as PDF", onclick: () => window.print() }))));
      }
    }
    el.append(h("div", { class: "ehe-controls" }, h("span", { text: "Handle:" }), nameInp,
      h("button", { class: "md-button ehe-noprint", text: "🗑️ Reset all progress", onclick: () => { if (confirm("Erase all XP, flags and progress on this device?")) EHE.reset(); } })), body);
    draw();
    document.addEventListener("ehe:progress", draw);
  });
})();
