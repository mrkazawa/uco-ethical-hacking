/* EHE Cyber Range — core runtime
 * Progress (XP, completed activities, captured flags) lives in localStorage.
 * Widgets are declared in Markdown as <div data-widget="name" data-id="..."></div>
 * and mounted on every page load (also after Zensical's instant navigation). */
(function () {
  "use strict";
  const KEY = "ehe-progress-v1";
  const SCRIPT_URL = document.currentScript ? document.currentScript.src : location.href;

  const EHE = (window.EHE = window.EHE || {});
  EHE.data = EHE.data || {};
  EHE.widgets = EHE.widgets || {};
  EHE.assetUrl = (rel) => new URL(rel, SCRIPT_URL).href;

  /* ---------- tiny DOM helper ---------- */
  EHE.h = function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === "class") el.className = v;
        else if (k === "html") el.innerHTML = v;
        else if (k === "text") el.textContent = v;
        else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
        else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
        else el.setAttribute(k, v === true ? "" : v);
      }
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      el.appendChild(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    }
    return el;
  };
  const h = EHE.h;

  EHE.shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  EHE.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  EHE.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- progress store ---------- */
  function load() {
    try {
      const p = JSON.parse(localStorage.getItem(KEY));
      if (p && typeof p === "object") return Object.assign({ xp: 0, done: {}, flags: {}, name: "" }, p);
    } catch (e) { /* ignore */ }
    return { xp: 0, done: {}, flags: {}, name: "" };
  }
  EHE.progress = load();
  EHE.save = function () {
    localStorage.setItem(KEY, JSON.stringify(EHE.progress));
    EHE.renderHud();
    document.dispatchEvent(new CustomEvent("ehe:progress"));
  };
  EHE.reset = function () {
    EHE.progress = { xp: 0, done: {}, flags: {}, name: EHE.progress.name || "" };
    EHE.save();
  };

  /* Award XP once per activity id. Returns true the first time. */
  EHE.complete = function (id, xp, label) {
    const p = EHE.progress;
    if (p.done[id]) {
      EHE.toast("Already cleared: " + (label || id) + " (no extra XP)", "info");
      return false;
    }
    p.done[id] = { xp, at: Date.now() };
    p.xp += xp;
    EHE.save();
    EHE.toast("+" + xp + " XP — " + (label || "activity cleared"), "win");
    EHE.confetti();
    return true;
  };
  EHE.isDone = (id) => !!EHE.progress.done[id];

  /* ---------- flags ---------- */
  EHE.flagOf = (id) => "EHE{" + id + "}";
  EHE.flagReveal = function (container, flagText, hint) {
    const box = h("div", { class: "ehe-flag" },
      h("span", { class: "ehe-flag__icon", text: "🚩" }),
      h("div", null,
        h("div", { class: "ehe-flag__label", text: "Flag captured" + (hint ? " · " + hint : "") }),
        h("code", { class: "ehe-flag__code", text: flagText })),
      h("button", {
        class: "md-button ehe-btn-sm", text: "Copy", onclick: (e) => {
          navigator.clipboard && navigator.clipboard.writeText(flagText);
          e.target.textContent = "Copied!";
        }
      }));
    container.appendChild(box);
    return box;
  };

  /* ---------- ranks ---------- */
  EHE.ranks = [
    [0, "Script Kiddie (reformed)", "🐣"],
    [150, "Packet Padawan", "📡"],
    [400, "Recon Rookie", "🔭"],
    [800, "Exploit Apprentice", "🧪"],
    [1300, "Blue-Team Guardian", "🛡️"],
    [1900, "Red-Team Operator", "🎯"],
    [2600, "Ethical Hacking Essential", "🏆"],
  ];
  EHE.rankOf = function (xp) {
    let r = EHE.ranks[0];
    for (const x of EHE.ranks) if (xp >= x[0]) r = x;
    const i = EHE.ranks.indexOf(r);
    const next = EHE.ranks[i + 1];
    return { min: r[0], name: r[1], icon: r[2], next: next ? next[0] : null, nextName: next ? next[1] : null };
  };

  /* ---------- HUD ---------- */
  EHE.renderHud = function () {
    let hud = document.getElementById("ehe-hud");
    if (!hud) {
      hud = h("a", { id: "ehe-hud", class: "ehe-hud", title: "Your agent profile" });
      document.body.appendChild(hud);
    }
    const base = EHE.siteBase();
    hud.href = base + "profile/";
    const r = EHE.rankOf(EHE.progress.xp);
    const pct = r.next ? Math.round(((EHE.progress.xp - r.min) / (r.next - r.min)) * 100) : 100;
    hud.innerHTML = "";
    hud.append(
      h("span", { class: "ehe-hud__icon", text: r.icon }),
      h("span", { class: "ehe-hud__txt" },
        h("strong", { text: EHE.progress.xp + " XP" }),
        h("small", { text: r.name })),
      h("span", { class: "ehe-hud__bar" }, h("span", { style: { width: pct + "%" } })));
  };

  EHE.siteBase = function () {
    const cfg = document.getElementById("__config");
    let base = ".";
    try { base = JSON.parse(cfg.textContent).base || "."; } catch (e) { /* ignore */ }
    return new URL(base + "/", location.href).href;
  };

  /* ---------- toast + confetti ---------- */
  EHE.toast = function (msg, kind) {
    let wrap = document.getElementById("ehe-toasts");
    if (!wrap) { wrap = h("div", { id: "ehe-toasts" }); document.body.appendChild(wrap); }
    const t = h("div", { class: "ehe-toast ehe-toast--" + (kind || "info"), text: msg });
    wrap.appendChild(t);
    setTimeout(() => t.classList.add("out"), 3200);
    setTimeout(() => t.remove(), 3800);
  };

  EHE.confetti = function () {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = h("canvas", { class: "ehe-confetti" });
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    c.width = innerWidth; c.height = innerHeight;
    const colors = ["#22c55e", "#06b6d4", "#a855f7", "#f59e0b", "#ef4444"];
    const parts = Array.from({ length: 120 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 12 - 4,
      s: 4 + Math.random() * 5, c: colors[(Math.random() * colors.length) | 0], r: Math.random() * 6,
    }));
    let frame = 0;
    (function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of parts) {
        p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += 0.2;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); ctx.restore();
      }
      if (++frame < 110) requestAnimationFrame(tick); else c.remove();
    })();
  };

  /* ---------- result banner used by many widgets ---------- */
  EHE.result = function (container, ok, html) {
    let r = container.querySelector(":scope > .ehe-result");
    if (!r) { r = h("div", { class: "ehe-result" }); container.appendChild(r); }
    r.className = "ehe-result " + (ok ? "ok" : "bad");
    r.innerHTML = html;
    return r;
  };

  /* ---------- widget mounting ---------- */
  EHE.register = function (name, fn) { EHE.widgets[name] = fn; };

  EHE.getData = function (el) {
    const id = el.dataset.id;
    if (id && EHE.data[id]) return EHE.data[id];
    return null;
  };

  EHE.mountAll = function (root) {
    (root || document).querySelectorAll("[data-widget]").forEach((el) => {
      if (el.dataset.mounted) return;
      const fn = EHE.widgets[el.dataset.widget];
      if (!fn) {
        el.textContent = "⚠ Unknown widget: " + el.dataset.widget;
        return;
      }
      el.dataset.mounted = "1";
      el.classList.add("ehe-widget", "ehe-w-" + el.dataset.widget);
      try {
        fn(el, EHE.getData(el));
      } catch (err) {
        console.error(err);
        el.textContent = "⚠ This activity failed to load: " + err.message;
      }
    });
    EHE.renderHud();
  };

  function boot() { EHE.mountAll(document); }
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(() => setTimeout(boot, 0));
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    setTimeout(boot, 0);
  }
  // Fallback: if the theme's observable appears late, still mount.
  window.addEventListener("load", () => setTimeout(boot, 50));
})();
