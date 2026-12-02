// HOME – header (coins, language, settings), daily reward, players online, "play again" row.
// Reads games from window.GAME_REGISTRY; everything else stays in index.html.
(function(){
  const D = window.DILAN; if (!D) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ daily:"Daily reward", day:"Day {n} of 7", claim:"Claim +{n} 🪙", tomorrow:"✅ Come back tomorrow for +{n} 🪙", got:"🪙 +{n} coins!",
         online:"{n} playing online now", onlineOne:"1 playing online now", onlineGo:"Join a table ›", recent:"Play again", lang:"Language", settings:"Settings", coins:"Coins" },
    kmr:{ daily:"Diyariya rojane", day:"Roja {n} ji 7", claim:"+{n} 🪙 bigire", tomorrow:"✅ Sibê were ji bo +{n} 🪙", got:"🪙 +{n} pere!",
         online:"{n} niha serhêl dilîzin", onlineOne:"1 niha serhêl dilîze", onlineGo:"Tevlî maseyekê bibe ›", recent:"Dîsa bilîze", lang:"Ziman", settings:"Mîheng", coins:"Pere" },
    ckb:{ daily:"دیاریی ڕۆژانە", day:"ڕۆژی {n} لە ٧", claim:"+{n} 🪙 وەربگرە", tomorrow:"✅ سبەی وەرەوە بۆ +{n} 🪙", got:"🪙 +{n} پارە!",
         online:"{n} ئێستا ئۆنلاین یاری دەکەن", onlineOne:"١ ئێستا ئۆنلاین یاری دەکات", onlineGo:"بچۆ سەر مێزێک ›", recent:"دووبارە یاری بکە", lang:"زمان", settings:"ڕێکخستن", coins:"پارە" }
  };
  Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => { if (o.home) TXT[l] = o.home; });
  const L = () => D.getLang();
  const tt = (k, v = {}) => String((TXT[L()] || TXT.en)[k] ?? TXT.en[k]).replace(/\{(\w)\}/g, (_, x) => v[x] ?? "");
  const pick = o => o ? (o[L()] ?? o.en) : "";
  const store = { get(k, d){ try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch(_){ return d; } },
                  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(_){} } };
  const click = () => { try { D.sfx.click(); } catch(_){} };

  const css = document.createElement("style");
  css.textContent = `
  #s-home .h-head{position:relative}
  #s-home .h-head > div:not(.hh-act){flex:1;min-width:0}
  .hh-act{display:flex;align-items:center;gap:6px;flex:none}
  .hh-act button{width:auto;min-width:40px;height:40px;padding:0 10px;border-radius:999px;background:var(--card);border:1px solid var(--line);color:inherit;font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:4px;cursor:pointer}
  .hh-act .hh-coins{color:#ffe27a}
  .hh-act button.on{background:var(--sun);border-color:var(--sun);color:#1a1a1a}
  #s-home #langs{display:none;margin:4px 0 8px}
  #s-home.langs-open #langs{display:flex;animation:kidIn .25s ease both}
  .hm-box{display:flex;align-items:center;gap:12px;width:100%;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px 12px;margin:8px 0 0;text-align:start}
  .hm-daily{background:linear-gradient(135deg,rgba(246,180,14,.18),rgba(246,180,14,.05));border-color:rgba(246,180,14,.45)}
  .hm-daily .hm-ic{font-size:28px;flex:none}
  .hm-daily .mid{flex:1;min-width:0}
  .hm-daily b{display:block;font-size:15px}
  .hm-dots{display:flex;gap:4px;margin-top:6px}
  .hm-dots i{width:16px;height:6px;border-radius:3px;background:rgba(255,255,255,.14)}
  .hm-dots i.on{background:#f6b40e}
  .hm-daily .claim{width:auto;flex:none;padding:9px 14px;border-radius:12px;background:var(--sun);color:#1a1a1a;border:0;font-weight:900;font-size:14px;cursor:pointer;animation:hmPulse 1.6s ease-in-out infinite}
  @keyframes hmPulse{50%{transform:scale(1.06)}}
  .hm-daily.done{background:var(--card);border-color:var(--line)}
  .hm-daily.done .mid span{color:var(--muted);font-size:14px}
  .hm-online{cursor:pointer;font-weight:700;font-size:14px}
  .hm-online .dot{width:10px;height:10px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 0 rgba(61,220,132,.6);animation:hmPing 1.8s infinite;flex:none}
  @keyframes hmPing{70%{box-shadow:0 0 0 8px rgba(61,220,132,0)}100%{box-shadow:0 0 0 0 rgba(61,220,132,0)}}
  .hm-online .go{margin-inline-start:auto;color:#ffe27a;white-space:nowrap}
  .hm-recent{margin-top:14px}
  .hm-recent .row{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
  .hm-recent .row::-webkit-scrollbar{display:none}
  .hm-recent .row button{width:auto;flex:none;display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;background:var(--card);border:1px solid var(--line);color:inherit;font-weight:800;font-size:14px;cursor:pointer}
  .hm-recent .row button span{font-size:18px}
  html.reduce-motion .hm-daily .claim,html.reduce-motion .hm-online .dot{animation:none}
  `;
  document.head.appendChild(css);

  // ---------- layout: header first, language row hidden behind 🌐 ----------
  const home = $("s-home"), head = home.querySelector(".h-head"), langs = $("langs");
  home.prepend(head);
  if (langs) head.after(langs);
  const act = document.createElement("div"); act.className = "hh-act";
  act.innerHTML = `<button class="hh-coins" id="hh-coins"></button><button id="hh-lang">🌐</button><button id="hh-set">⚙️</button>`;
  head.appendChild(act);
  const extra = document.createElement("div"); extra.id = "hm-extra";
  extra.innerHTML = `<div id="hm-daily"></div><div id="hm-online"></div><div id="hm-recent" class="hm-recent"></div>`;
  const chip = $("pg-chip");
  (chip || langs || head).after(extra);

  let firstVisit = false; try { firstVisit = !localStorage.getItem("wsi-lang"); } catch(_){}
  if (firstVisit) home.classList.add("langs-open");
  $("hh-lang").onclick = () => { click(); home.classList.toggle("langs-open"); paintHead(); };
  if (langs) langs.addEventListener("click", e => { if (e.target.closest("button")) setTimeout(() => { home.classList.remove("langs-open"); paintHead(); }, 150); });
  $("hh-set").onclick = () => { click(); D.go ? D.go("s-settings") : D.show("s-settings"); };
  $("hh-coins").onclick = () => { click(); const g = $("g-songs"), c = $("look-card"); if (g) g.click(); if (c) setTimeout(() => c.scrollIntoView({ behavior:"smooth", block:"start" }), 350); };

  function paintHead(){
    $("hh-coins").textContent = "🪙 " + (D.coins ? D.coins() : 0);
    $("hh-coins").title = tt("coins"); $("hh-lang").title = tt("lang"); $("hh-set").title = tt("settings");
    $("hh-lang").classList.toggle("on", home.classList.contains("langs-open"));
  }

  // ---------- daily reward (saved on this phone, like coins) ----------
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  const dayDiff = (a, b) => Math.round((new Date(b.replace(/-/g, "/")) - new Date(a.replace(/-/g, "/"))) / 864e5);
  const REWARD = n => 20 + 10 * (Math.min(n, 7) - 1);                       // 20, 30 … 80 on day 7+
  function dailyState(){
    const s = store.get("wsi-daily", { last:"", streak:0 });
    const t = today();
    if (s.last === t) return { claimed:true, streak:s.streak, next:REWARD(s.streak + 1) };
    const streak = s.last && dayDiff(s.last, t) === 1 ? s.streak + 1 : 1;
    return { claimed:false, streak, reward:REWARD(streak) };
  }
  function paintDaily(){
    const s = dailyState(), box = $("hm-daily");
    const dots = n => `<span class="hm-dots">${[1,2,3,4,5,6,7].map(i => `<i class="${i <= ((n - 1) % 7) + 1 ? "on" : ""}"></i>`).join("")}</span>`;
    if (s.claimed){
      box.innerHTML = `<div class="hm-box hm-daily done"><span class="hm-ic">🎁</span><span class="mid"><span>${D.esc(tt("tomorrow", { n:s.next }))}</span>${dots(s.streak)}</span></div>`;
      return;
    }
    box.innerHTML = `<div class="hm-box hm-daily"><span class="hm-ic">🎁</span><span class="mid"><b>${D.esc(tt("daily"))}</b><span style="font-size:13px;color:var(--muted)">${D.esc(tt("day", { n:Math.min(s.streak, 7) }))}</span>${dots(s.streak)}</span><button class="claim" id="hm-claim">${D.esc(tt("claim", { n:s.reward }))}</button></div>`;
    $("hm-claim").onclick = () => {
      const st = dailyState(); if (st.claimed) return paintDaily();
      store.set("wsi-daily", { last:today(), streak:st.streak });
      D.addCoins(st.reward);
      try { D.sfx.correct(); } catch(_){}
      try { D.confettiShower(); } catch(_){}
      flash(tt("got", { n:st.reward }));
      paintDaily(); paintHead();
    };
  }
  function flash(msg){
    const f = document.createElement("div");
    f.textContent = msg;
    f.style.cssText = "position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:1200;background:#1d2a22;border:2px solid #f6b40e;color:#ffe27a;font-weight:900;font-size:22px;padding:14px 22px;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.5);pointer-events:none";
    document.body.appendChild(f);
    f.animate([{ opacity:0, transform:"translate(-50%,-30%) scale(.8)" }, { opacity:1, transform:"translate(-50%,-50%) scale(1)", offset:.2 }, { opacity:1, offset:.8 }, { opacity:0, transform:"translate(-50%,-70%)" }], { duration:1600, easing:"ease-out" }).onfinish = () => f.remove();
  }

  // ---------- players online (Konkan tables on the server) ----------
  let online = 0, onlineGame = "konkan", onlineAt = 0;
  async function fetchOnline(){
    if (location.protocol === "file:" || Date.now() - onlineAt < 15000) return;
    onlineAt = Date.now();
    try { const r = await fetch("/online", { cache:"no-store" }); if (r.ok){ const j = await r.json(); online = j.players || 0; const g = j.games || {}; onlineGame = Object.keys(g).sort((a, b) => (g[b] || 0) - (g[a] || 0))[0] || "konkan"; paintOnline(); } } catch(_){}
  }
  const regGame = () => (window.GAME_REGISTRY || []).find(x => x.id === onlineGame) || { icon:"🃏", name:{ en:"Konkan" }, launch:"t-konkan" };
  function paintOnline(){
    const box = $("hm-online");
    if (!online){ box.innerHTML = ""; return; }
    box.innerHTML = `<button class="hm-box hm-online"><span class="dot"></span><span>${D.esc(online === 1 ? tt("onlineOne") : tt("online", { n:online }))} · ${regGame().icon} ${D.esc(pick(regGame().name))}</span><span class="go">${D.esc(tt("onlineGo"))}</span></button>`;
    box.querySelector("button").onclick = () => { click(); const b = $(regGame().launch); if (b) b.click(); };
  }

  // ---------- recently played ----------
  const SCREEN_GAME = { "s-konkan":"konkan", "s-pasra":"pasra", "s-mines":"mines", "s-tarneeb":"tarneeb", "s-trix":"trix", "s-start":"songs", "s-who":"who" };
  function paintRecent(){
    const ids = store.get("wsi-recent", []), reg = window.GAME_REGISTRY || [];
    const games = ids.map(id => reg.find(g => g.id === id && g.status === "live")).filter(Boolean);
    const box = $("hm-recent");
    if (!games.length){ box.innerHTML = ""; return; }
    box.innerHTML = `<p class="mini-lbl">${D.esc(tt("recent"))}</p><div class="row">${games.map(g => `<button data-l="${g.launch}"><span>${g.icon}</span>${D.esc(pick(g.name))}</button>`).join("")}</div>`;
    box.querySelectorAll("button").forEach(b => b.onclick = () => { click(); const el = $(b.dataset.l); if (el) el.click(); });
  }

  function paint(){ paintHead(); paintDaily(); paintOnline(); paintRecent(); }
  let timer = 0;
  D.showCbs.push(id => {
    const g = SCREEN_GAME[id];
    if (g){ const r = store.get("wsi-recent", []).filter(x => x !== g); r.unshift(g); store.set("wsi-recent", r.slice(0, 4)); }
    clearInterval(timer);
    if (id === "s-home"){ paint(); fetchOnline(); timer = setInterval(fetchOnline, 20000); }
  });
  (D.langCbs || []).push(() => { if (home.classList.contains("on")) paint(); });
  paint();
  if (home.classList.contains("on")) fetchOnline();
})();
