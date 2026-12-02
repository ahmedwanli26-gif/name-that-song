// APP SHELL – bottom navigation, the Games page (built from games/registry.js) and the Settings page.
// Every button here does something real; sections that don't exist yet are simply not shown.
(function(){
  const D = window.DILAN; if (!D) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ nHome:"Home", nGames:"Games", nProfile:"Profile", nSettings:"Settings",
         games:"Games", all:"All", party:"Party games", solo:"Solo games", table:"Card & table games", play:"Play", rules:"How to play", soon:"Coming soon", live:"Live",
         players:"{n} players", player1:"1 player", modes:"Modes", close:"Close",
         settings:"Settings", language:"Language", sound:"Sound", sfx:"Sound effects", music:"Menu music", on:"On", off:"Off",
         game:"Game", cardSize:"Card size", small:"Small", normal:"Normal", large:"Large", felt:"Table colour",
         fGreen:"Green", fBlue:"Blue", fRed:"Burgundy", fNight:"Night",
         access:"Accessibility", motion:"Animations", full:"Full", reduced:"Reduced",
         about:"About", aboutTx:"Dîlan – Kurdish party & card games. Made with love for Kurdish families everywhere.",
         langNote:"Arabic and Turkish are temporary and may still show some English." },
    kmr:{ nHome:"Mal", nGames:"Lîstik", nProfile:"Profîl", nSettings:"Mîheng",
         games:"Lîstik", all:"Hemû", party:"Lîstikên şahiyê", solo:"Lîstikên bi tenê", table:"Lîstikên qert û text", play:"Bilîze", rules:"Çawa tê lîstin", soon:"Di nêzîk de", live:"Amade",
         players:"{n} lîstikvan", player1:"1 lîstikvan", modes:"Awa", close:"Bigire",
         settings:"Mîheng", language:"Ziman", sound:"Deng", sfx:"Dengên lîstikê", music:"Muzîka menûyê", on:"Vekirî", off:"Girtî",
         game:"Lîstik", cardSize:"Mezinahiya qertan", small:"Biçûk", normal:"Asayî", large:"Mezin", felt:"Rengê maseyê",
         fGreen:"Kesk", fBlue:"Şîn", fRed:"Mor-sor", fNight:"Şev",
         access:"Gihîştin", motion:"Livîn", full:"Tije", reduced:"Kêm",
         about:"Derbarê", aboutTx:"Dîlan – lîstikên şahî û qertan ên kurdî. Bi hezkirin ji bo malbatên kurd li her derê hatiye çêkirin.",
         langNote:"Erebî û tirkî demkî ne û dibe ku hin îngilîzî hîn xuya bibe." },
    ckb:{ nHome:"سەرەکی", nGames:"یارییەکان", nProfile:"پرۆفایل", nSettings:"ڕێکخستن",
         games:"یارییەکان", all:"هەموو", party:"یاریی ئاهەنگ", solo:"یاریی تاکەکەسی", table:"یاریی کاغەز و تەختە", play:"یاری بکە", rules:"چۆن یاری دەکرێت", soon:"بەم زووانە", live:"ئامادە",
         players:"{n} یاریزان", player1:"١ یاریزان", modes:"شێوازەکان", close:"داخستن",
         settings:"ڕێکخستن", language:"زمان", sound:"دەنگ", sfx:"دەنگی یاری", music:"مۆسیقای لیست", on:"کراوە", off:"داخراو",
         game:"یاری", cardSize:"قەبارەی کاغەز", small:"بچووک", normal:"ئاسایی", large:"گەورە", felt:"ڕەنگی مێز",
         fGreen:"سەوز", fBlue:"شین", fRed:"مۆری سوور", fNight:"شەو",
         access:"دەستگەیشتن", motion:"جووڵە", full:"تەواو", reduced:"کەم",
         about:"دەربارە", aboutTx:"دیلان – یاریی ئاهەنگ و کاغەزی کوردی. بە خۆشەویستییەوە بۆ خێزانە کوردەکان لە هەموو شوێنێک دروستکراوە.",
         langNote:"عەرەبی و تورکی کاتین و لەوانەیە هێشتا هەندێک ئینگلیزی پیشان بدەن." }
  };
  const L = () => D.getLang();

  Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => { if (o.app) TXT[l] = o.app; });
  const tt = (k, v = {}) => String((TXT[L()] || TXT.en)[k] ?? TXT.en[k]).replace(/\{(\w)\}/g, (_, x) => v[x] ?? "");
  const pick = o => o ? (o[L()] ?? o.en) : "";
  const LANG_NAMES = { en:"English", kmr:"Kurmancî", ckb:"کوردی (سۆرانی)", ar:"العربية", tr:"Türkçe" };
  const GAMES = window.GAME_REGISTRY || [];

  // ---------- saved settings ----------
  const get = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch(_){ return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch(_){} };
  function applySettings(){
    const h = document.documentElement;
    h.dataset.felt = get("wsi-felt", "green");
    h.dataset.cards = get("wsi-cardsize", "normal");
    h.classList.toggle("reduce-motion", get("wsi-motion", "full") === "reduced");
  }
  applySettings();

  // ---------- styles ----------
  const css = document.createElement("style");
  css.textContent = `
  .nav-bar{position:fixed;left:0;right:0;bottom:0;z-index:35;display:none;justify-content:center;background:rgba(18,22,20,.94);backdrop-filter:blur(10px);
    border-top:1px solid var(--line);padding:6px 8px calc(6px + env(safe-area-inset-bottom))}
  .nav-bar.on{display:flex}
  .nav-bar .in{display:flex;gap:4px;width:100%;max-width:560px}
  .nav-bar button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:12px;background:transparent;border:0;color:var(--muted);font-size:11.5px;font-weight:700}
  .nav-bar button i{font-style:normal;font-size:21px;line-height:1.1;transition:transform .2s cubic-bezier(.3,1.5,.5,1)}
  .nav-bar button.on{color:var(--sun);background:rgba(246,192,38,.1)}
  .nav-bar button.on i{transform:translateY(-2px) scale(1.12)}
  body.has-nav{padding-bottom:76px}
  #s-games h1,#s-settings h1{margin:8px 0 4px;font-family:"Baloo 2","Vazirmatn",sans-serif}
  .gm-filter{display:flex;gap:6px;margin:8px 0 6px;flex-wrap:wrap}
  .gm-filter button{width:auto;padding:8px 14px;border-radius:999px;font-size:14px;background:var(--card);border:1px solid var(--line);color:var(--muted);font-weight:700}
  .gm-filter button.on{background:#c8323a;border-color:#c8323a;color:#fff}
  .gm-sec{margin:14px 0 6px;font-size:13px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:.6px}
  .gm-card{display:flex;gap:12px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px;margin-bottom:10px}
  .gm-card .ic{flex:none;width:58px;height:58px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:32px;background:linear-gradient(160deg,#2a3a33,#1b2420)}
  .gm-card.live .ic{background:linear-gradient(160deg,#b2452f,#7c2a1f)}
  .gm-card .bd{flex:1;min-width:0}
  .gm-card .nm{display:flex;align-items:center;gap:8px;font-weight:800;font-size:18px;font-family:"Baloo 2","Vazirmatn",sans-serif}
  .gm-st{font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;background:#2b3238;color:var(--muted);font-family:"Nunito",sans-serif}
  .gm-st.live{background:rgba(61,220,132,.15);color:#7dffaa}
  .gm-card .ds{color:var(--muted);font-size:14px;line-height:1.4;margin-top:3px}
  .gm-meta{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
  .gm-meta span{font-size:12px;background:rgba(255,255,255,.06);border-radius:8px;padding:3px 8px;color:#cfd8d3}
  .gm-btns{display:flex;gap:8px;margin-top:10px}
  .gm-btns button{width:auto;padding:9px 16px;font-size:14px;border-radius:12px}
  .gm-btns .play{background:#3d8b4f;color:#fff;border:0;font-weight:800}
  .gm-btns .play:disabled{background:#2b3238;color:var(--muted)}
  .gm-btns .rul{background:transparent;border:1px solid var(--line);color:var(--text)}
  #gm-rules{position:fixed;inset:0;z-index:65;background:rgba(0,0,0,.6);display:none;align-items:flex-end;justify-content:center}
  #gm-rules .box{width:min(560px,100%);max-height:82vh;overflow:auto;background:var(--card);border-radius:22px 22px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));animation:kidIn .3s cubic-bezier(.22,.9,.3,1)}
  #gm-rules h2{margin:0 0 10px;display:flex;align-items:center;gap:10px;font-family:"Baloo 2","Vazirmatn",sans-serif}
  #gm-rules ol{padding-inline-start:20px;margin:0 0 14px;line-height:1.55;color:#dfe7e2}
  #gm-rules li{margin-bottom:6px}
  .st-group{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:6px 14px;margin-bottom:12px}
  .st-group h3{margin:10px 0 4px;font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.6px}
  .st-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-top:1px solid rgba(255,255,255,.06)}
  .st-row:first-of-type{border-top:0}
  .st-row>span{font-weight:700}
  .seg{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}
  .seg button{width:auto;padding:7px 11px;font-size:13px;border-radius:10px;background:#1b2420;border:1px solid var(--line);color:var(--muted);font-weight:700}
  .seg button.on{background:#c8323a;border-color:#c8323a;color:#fff}
  .st-note{font-size:12px;color:var(--muted);margin:2px 0 8px}
  .felt-dot{display:inline-block;width:12px;height:12px;border-radius:50%;margin-inline-end:5px;vertical-align:-1px}
  /* table colours (Konkan and future table games) */
  html[data-felt=blue] #kk-game .kk-felt{background:radial-gradient(ellipse at 50% 42%,#3a86c8,#1f5f98 72%,#174b7a)}
  html[data-felt=red] #kk-game .kk-felt{background:radial-gradient(ellipse at 50% 42%,#a3344a,#7a2034 72%,#5e1828)}
  html[data-felt=night] #kk-game .kk-felt{background:radial-gradient(ellipse at 50% 42%,#2f3b45,#1d252c 72%,#151b20)}
  /* reduced motion chosen in Settings */
  html.reduce-motion *,html.reduce-motion *::before,html.reduce-motion *::after{animation-duration:.01ms !important;animation-delay:0s !important;transition-duration:.01ms !important}`;
  document.head.appendChild(css);

  // ---------- bottom navigation ----------
  const TABS = [{ id:"s-home", i:"🏠", k:"nHome" }, { id:"s-games", i:"🃏", k:"nGames" }, { id:"s-prof", i:"👤", k:"nProfile" }, { id:"s-settings", i:"⚙️", k:"nSettings" }];
  const nav = document.createElement("nav"); nav.className = "nav-bar"; nav.setAttribute("aria-label", "Main");
  document.body.appendChild(nav);
  function paintNav(cur){
    nav.innerHTML = `<div class="in">${TABS.map(t => `<button data-s="${t.id}" class="${t.id === cur ? "on" : ""}"><i>${t.i}</i>${tt(t.k)}</button>`).join("")}</div>`;
    nav.querySelectorAll("button").forEach(b => b.onclick = () => { try { D.sfx.click(); } catch(_){} go(b.dataset.s); });
  }
  function go(id){
    if (id === "s-prof" && D.openProfile) return D.openProfile();
    if (id === "s-games") renderGames();
    if (id === "s-settings") renderSettings();
    D.show(id); window.scrollTo(0, 0);
  }
  let current = "";
  D.showCbs.push(id => {
    current = id;
    const on = TABS.some(t => t.id === id);
    nav.classList.toggle("on", on); document.body.classList.toggle("has-nav", on);
    if (on) paintNav(id);
  });

  // ---------- Games page ----------
  const home = $("s-home");
  const sg = document.createElement("section"); sg.className = "screen"; sg.id = "s-games";
  const ss = document.createElement("section"); ss.className = "screen"; ss.id = "s-settings";
  home.parentNode.insertBefore(ss, home.nextSibling); home.parentNode.insertBefore(sg, home.nextSibling);
  let filter = "all";
  function gameCard(g){
    const live = g.status === "live", modes = pick(g.modes) || [];
    return `<div class="gm-card ${live ? "live" : ""}">
      <div class="ic">${g.icon}</div>
      <div class="bd"><div class="nm">${D.esc(pick(g.name))}<span class="gm-st ${live ? "live" : ""}">${tt(live ? "live" : "soon")}</span></div>
        <div class="ds">${D.esc(pick(g.desc))}</div>
        <div class="gm-meta"><span>👥 ${g.players === "1" ? tt("player1") : D.esc(tt("players", { n:g.players }))}</span>${modes.map(m => `<span>${D.esc(m)}</span>`).join("")}</div>
        <div class="gm-btns"><button class="play" data-play="${g.id}" ${live ? "" : "disabled"}>${live ? "▶ " + tt("play") : tt("soon")}</button>${g.rules ? `<button class="rul" data-rules="${g.id}">📖 ${tt("rules")}</button>` : ""}</div>
      </div></div>`;
  }
  function renderGames(){
    const list = k => GAMES.filter(g => g.kind === k && g.status !== "off").sort((a, b) => (a.status === "live" ? 0 : 1) - (b.status === "live" ? 0 : 1));
    const sec = (k, title) => (filter === "all" || filter === k) && list(k).length ? `<div class="gm-sec">${tt(title)}</div>` + list(k).map(gameCard).join("") : "";
    sg.innerHTML = `<h1>🃏 ${tt("games")}</h1>
      <div class="gm-filter">${["all", "table", "solo", "party"].map(f => `<button data-f="${f}" class="${f === filter ? "on" : ""}">${tt(f)}</button>`).join("")}</div>
      ${sec("table", "table")}${sec("solo", "solo")}${sec("party", "party")}
      <div id="gm-rules"></div>`;
    sg.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filter = b.dataset.f; renderGames(); });
    sg.querySelectorAll("[data-play]").forEach(b => b.onclick = () => { const g = GAMES.find(x => x.id === b.dataset.play); const el = g && $(g.launch); if (el && !el.disabled){ try { D.sfxCtx(); } catch(_){} el.click(); } });
    sg.querySelectorAll("[data-rules]").forEach(b => b.onclick = () => showRules(b.dataset.rules));
  }
  function showRules(id){
    const g = GAMES.find(x => x.id === id); if (!g) return;
    const box = $("gm-rules"), live = g.status === "live";
    box.innerHTML = `<div class="box"><h2><span>${g.icon}</span>${D.esc(pick(g.name))}</h2><ol>${(pick(g.rules) || []).map(r => `<li>${D.esc(r)}</li>`).join("")}</ol>
      <div class="gm-btns">${live ? `<button class="play" id="gm-r-play">▶ ${tt("play")}</button>` : ""}<button class="rul" id="gm-r-close">${tt("close")}</button></div></div>`;
    box.style.display = "flex";
    box.onclick = e => { if (e.target === box) box.style.display = "none"; };
    $("gm-r-close").onclick = () => box.style.display = "none";
    if ($("gm-r-play")) $("gm-r-play").onclick = () => { box.style.display = "none"; const el = $(g.launch); if (el) el.click(); };
  }

  // ---------- Settings page ----------
  function seg(key, opts, cur){ return `<div class="seg" data-k="${key}">${opts.map(o => `<button data-v="${o.v}" class="${o.v === cur ? "on" : ""}">${o.html}</button>`).join("")}</div>`; }
  function renderSettings(){
    const langs = D.langs ? D.langs() : ["en", "kmr", "ckb"];
    const felt = get("wsi-felt", "green"), cs = get("wsi-cardsize", "normal"), mo = get("wsi-motion", "full");
    const dots = { green:"#2e9a43", blue:"#2a72b4", red:"#8e2a40", night:"#26313a" };
    ss.innerHTML = `<h1>⚙️ ${tt("settings")}</h1>
      <div class="st-group"><h3>${tt("language")}</h3>
        <div class="st-row"><span>🌐</span>${seg("lang", langs.map(l => ({ v:l, html:LANG_NAMES[l] || l })), L())}</div>
        ${langs.some(l => l === "ar" || l === "tr") ? `<p class="st-note">${tt("langNote")}</p>` : ""}</div>
      <div class="st-group"><h3>${tt("sound")}</h3>
        <div class="st-row"><span>🔊 ${tt("sfx")}</span>${seg("sfx", [{ v:"on", html:tt("on") }, { v:"off", html:tt("off") }], D.sound() ? "on" : "off")}</div>
        <div class="st-row"><span>🎵 ${tt("music")}</span>${seg("music", [{ v:"on", html:tt("on") }, { v:"off", html:tt("off") }], D.music() ? "on" : "off")}</div></div>
      <div class="st-group"><h3>${tt("game")}</h3>
        <div class="st-row"><span>🂡 ${tt("cardSize")}</span>${seg("cards", [{ v:"small", html:tt("small") }, { v:"normal", html:tt("normal") }, { v:"large", html:tt("large") }], cs)}</div>
        <div class="st-row"><span>🟩 ${tt("felt")}</span>${seg("felt", ["green", "blue", "red", "night"].map(v => ({ v, html:`<span class="felt-dot" style="background:${dots[v]}"></span>${tt("f" + v[0].toUpperCase() + v.slice(1))}` })), felt)}</div>
        ${D.pwa ? `<div class="st-row"><span>📱 ${D.pwa.tt("sideways")}</span>${seg("side", [{ v:"on", html:tt("on") }, { v:"off", html:tt("off") }], get("wsi-landscape", "on"))}</div>` : ""}</div>
      <div class="st-group"><h3>${tt("access")}</h3>
        <div class="st-row"><span>✨ ${tt("motion")}</span>${seg("motion", [{ v:"full", html:tt("full") }, { v:"reduced", html:tt("reduced") }], mo)}</div></div>
      ${D.pwa ? `<div class="st-group"><h3>${D.pwa.tt("app")}</h3>${D.pwa.standalone() ? `<p class="st-note" style="margin:8px 0">${D.pwa.tt("installed")}</p>`
        : `<button class="btn primary" id="st-install" style="margin:10px 0 6px"${D.pwa.canInstall() || D.pwa.isIOS ? "" : " disabled"}>${D.pwa.tt("install")}</button><p class="st-note" style="margin:0 0 10px">${D.pwa.isIOS ? D.pwa.tt("iosHow") : D.pwa.canInstall() ? D.pwa.tt("installNote") : D.pwa.tt("noInstall")}</p>`}</div>` : ""}
      <div class="st-group"><h3>${tt("about")}</h3><p class="st-note" style="margin:8px 0 10px">${tt("aboutTx")}</p><p class="st-note" style="margin:0 0 10px;opacity:.7">v${window.DILAN_VERSION || "?"}</p></div>`;
    ss.querySelectorAll(".seg").forEach(sg2 => sg2.querySelectorAll("button").forEach(b => b.onclick = () => {
      const k = sg2.dataset.k, v = b.dataset.v;
      if (k === "lang") D.setLang(v);
      if (k === "sfx" && (v === "on") !== D.sound()) $("b-sound").click();
      if (k === "music" && (v === "on") !== D.music()) $("b-music").click();
      if (k === "cards") set("wsi-cardsize", v);
      if (k === "felt") set("wsi-felt", v);
      if (k === "motion") set("wsi-motion", v);
      if (k === "side"){ set("wsi-landscape", v); if (D.sideways) D.sideways.refresh(); }
      applySettings(); try { D.sfx.click(); } catch(_){} renderSettings();
    }));
  }
  // the install button: Chrome/Edge show their own install window; iPhone gets the how-to text
  document.addEventListener("click", async e => { if (e.target && e.target.id === "st-install" && D.pwa){ if (D.pwa.canInstall()) await D.pwa.install(); renderSettings(); } });
  setTimeout(() => { if (D.pwa) D.pwa.onChange = () => { if (current === "s-settings") renderSettings(); }; }, 0);
  D.langCbs.push(() => { if (current === "s-games") renderGames(); if (current === "s-settings") renderSettings(); if (TABS.some(t => t.id === current)) paintNav(current); });
  D.cardScale = () => ({ small:0.86, normal:1, large:1.14 })[get("wsi-cardsize", "normal")] || 1;
  D.reducedMotion = () => get("wsi-motion", "full") === "reduced";
  D.go = go;
  // the page might already be on the home screen when this file loads
  if (document.querySelector("#s-home.on")) D.showCbs.forEach(f => f("s-home"));
})();
