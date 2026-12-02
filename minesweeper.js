// MINESWEEPER – solo game. Rules live in games/minesweeper-rules.js (tested); this file is only the screen.
// Tap = open · long-press, right-click or 🚩 mode = flag · tap an opened number = open its neighbours when the flags match.
(function(){
  const D = window.DILAN, M = window.MINES; if (!D || !M) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ title:"Minesweeper", back:"‹ All games", easy:"Easy", medium:"Medium", hard:"Hard", best:"Best: {t}", noBest:"No best time yet",
      how:"Open every square that has no mine. A number tells you how many mines touch that square. <b>Long-press</b> (or right-click) to put a 🚩 flag on a mine. Tap a number whose flags are all placed to open the squares around it. Your first tap is always safe.",
      flagMode:"🚩 Flag mode", digMode:"⛏️ Open mode", won:"You cleared the field! 🎉", lost:"Boom! 💥 Try again", again:"New game", time:"{t} s", newBest:"New best time! 🏆", coins:"🪙 +{n} coins" },
    kmr:{ title:"Mayînrêj", back:"‹ Hemû lîstik", easy:"Hêsan", medium:"Navîn", hard:"Dijwar", best:"Baştirîn: {t}", noBest:"Hîn demeke baştirîn tune",
      how:"Her çarçoveya bê mayîn veke. Hejmar nîşan dide çend mayîn li dora wê çarçoveyê ne. Ji bo 🚩 alayê li ser mayînekê <b>dirêj bitikîne</b> (an bişkoka rastê). Li hejmareke ku alayên wê hemû hatine danîn bitikîne da ku yên li dorê vebin. Tikandina te ya yekem her tim ewle ye.",
      flagMode:"🚩 Moda alayê", digMode:"⛏️ Moda vekirinê", won:"Te zevî paqij kir! 🎉", lost:"Teqîn! 💥 Dîsa biceribîne", again:"Lîstika nû", time:"{t} çirke", newBest:"Dema baştirîn a nû! 🏆", coins:"🪙 +{n} pere" },
    ckb:{ title:"مینڕێژ", back:"› هەموو یارییەکان", easy:"ئاسان", medium:"مامناوەند", hard:"قورس", best:"باشترین: {t}", noBest:"هێشتا باشترین کات نییە",
      how:"هەموو چوارگۆشەیەکی بێ مین بکەرەوە. ژمارە پیشانی دەدات چەند مین لە دەوری ئەو چوارگۆشەیەن. بۆ دانانی ئاڵای 🚩 لەسەر مینێک <b>درێژ دابگرە</b> (یان کرتەی ڕاست). کرتە لە ژمارەیەک بکە کە هەموو ئاڵاکانی دانراون بۆ کردنەوەی دەوروبەری. یەکەم کرتەت هەمیشە بێ مەترسییە.",
      flagMode:"🚩 دۆخی ئاڵا", digMode:"⛏️ دۆخی کردنەوە", won:"کێڵگەکەت پاک کردەوە! 🎉", lost:"تەقینەوە! 💥 دووبارە هەوڵ بدەرەوە", again:"یاریی نوێ", time:"{t} چرکە", newBest:"باشترین کاتی نوێ! 🏆", coins:"🪙 +{n} پارە" }
  };
  Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => { if (o.mines) TXT[l] = o.mines; });
  const tt = (k, v = {}) => String((TXT[D.getLang()] || TXT.en)[k] ?? TXT.en[k]).replace(/\{(\w)\}/g, (_, x) => v[x] ?? "");
  const store = { get(k, d){ try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch(_){ return d; } }, set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(_){} } };

  let level = store.get("wsi-mines-level", "easy"); if (!M.LEVELS[level]) level = "easy";
  let B = null, flagMode = false, t0 = 0, tEnd = 0, timer = 0;
  const COINS = { easy:5, medium:15, hard:30 };

  const css = document.createElement("style");
  css.textContent = `
  #s-mines .ms-top{display:flex;align-items:center;gap:8px;margin:6px 0}
  #s-mines .ms-pill{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-weight:800;font-size:16px;font-variant-numeric:tabular-nums}
  #s-mines .ms-face{width:46px;height:46px;padding:0;border-radius:50%;font-size:24px;background:var(--card);border:1px solid var(--line);flex:none;transition:transform .12s}
  #s-mines .ms-face:active{transform:scale(.9)}
  #s-mines .grow{flex:1}
  #s-mines .ms-lv{display:flex;gap:8px;margin:4px 0 8px}
  #s-mines .ms-lv button{flex:1;padding:10px;background:transparent;border:2px solid var(--line);color:var(--muted);font-weight:800}
  #s-mines .ms-lv button.on{background:#b2452f;border-color:#b2452f;color:#fff}
  #ms-wrap{display:flex;justify-content:center;touch-action:manipulation;user-select:none;-webkit-user-select:none}
  #ms-board{display:grid;gap:2px;padding:6px;border-radius:14px;background:#5a3a1e;box-shadow:0 0 0 3px #2e2e2e,0 8px 22px rgba(0,0,0,.35);direction:ltr}
  .ms-c{width:var(--s);height:var(--s);border-radius:4px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:calc(var(--s)*.58);line-height:1;cursor:pointer;
    background:linear-gradient(160deg,#3cb54e,#22903a);box-shadow:inset 0 2px 0 rgba(255,255,255,.25),inset 0 -2px 0 rgba(0,0,0,.2);transition:background .15s,transform .1s;font-family:"Nunito",sans-serif}
  .ms-c:nth-child(odd){background:linear-gradient(160deg,#41bd54,#26983f)}
  .ms-c:active:not(.o){transform:scale(.92)}
  .ms-c.o{background:#f1e7cf;box-shadow:none;cursor:default}
  .ms-c.o:nth-child(odd){background:#eadfc3}
  .ms-c.o.pop{animation:msPop .25s ease-out both}
  @keyframes msPop{from{transform:scale(.6);opacity:.3}to{transform:scale(1);opacity:1}}
  .ms-c.boom{background:#e2412f !important}
  .ms-c.f::after{content:"🚩";font-size:calc(var(--s)*.6)}
  .ms-c.wrong{background:#f1e7cf}.ms-c.wrong::after{content:"❌"}
  .n1{color:#1f5fd1}.n2{color:#1c8a3a}.n3{color:#d0222c}.n4{color:#3b2a8c}.n5{color:#8a2a12}.n6{color:#11838a}.n7{color:#222}.n8{color:#666}
  #ms-mode{margin-top:10px}
  #ms-mode.on{background:#c8323a;border-color:#c8323a;color:#fff}
  #ms-msg{text-align:center;font-weight:900;font-size:20px;min-height:28px;margin-top:8px;font-family:"Baloo 2","Vazirmatn",sans-serif}
  #ms-best{text-align:center;color:var(--muted);font-size:13px}
  html.reduce-motion .ms-c.o.pop{animation:none}`;
  document.head.appendChild(css);

  const sec = document.createElement("section");
  sec.className = "screen"; sec.id = "s-mines";
  sec.innerHTML = `
    <button class="back-link" id="ms-back"></button>
    <h1 style="margin:4px 0">💣 <span id="ms-title"></span></h1>
    <div class="ms-lv" id="ms-lv">${Object.keys(M.LEVELS).map(k => `<button data-l="${k}"></button>`).join("")}</div>
    <div class="ms-top"><span class="ms-pill" id="ms-left"></span><span class="grow"></span><button class="ms-face" id="ms-face" aria-label="New game">🙂</button><span class="grow"></span><span class="ms-pill" id="ms-time">0</span></div>
    <div id="ms-wrap"><div id="ms-board"></div></div>
    <div id="ms-msg"></div>
    <button class="btn ghost" id="ms-mode"></button>
    <p id="ms-best"></p>
    <div class="card" style="margin-top:10px"><p class="kk-how" id="ms-how"></p></div>`;
  const home = $("s-home"); home.parentNode.insertBefore(sec, home.nextSibling);

  // ---------- game ----------
  function newGame(){
    const L = M.LEVELS[level];
    // the hard board is tall on phones; on wide screens lay it on its side
    const wide = innerWidth > innerHeight && innerWidth > 700;
    B = wide && L.rows > L.cols ? M.create(L.cols, L.rows, L.mines) : M.create(L.rows, L.cols, L.mines);
    clearInterval(timer); t0 = 0; tEnd = 0; flagMode = false;
    $("ms-msg").textContent = ""; build(); paint();
  }
  function size(){
    const avail = Math.min(innerWidth - 32, 760) - 12, byW = Math.floor((avail - (B.cols - 1)*2)/B.cols);
    const byH = Math.floor((innerHeight*0.62 - (B.rows - 1)*2)/B.rows);
    return Math.max(18, Math.min(42, byW, B.rows > 16 ? Math.max(byH, 18) : 42));
  }
  function build(){
    const el = $("ms-board");
    el.style.gridTemplateColumns = `repeat(${B.cols}, var(--s))`; el.style.setProperty("--s", size() + "px");
    el.innerHTML = B.cells.map((_, i) => `<div class="ms-c" data-i="${i}"></div>`).join("");
  }
  function paint(fresh){
    const els = $("ms-board").children, over = B.state === "won" || B.state === "lost";
    B.cells.forEach((c, i) => {
      const el = els[i]; let cls = "ms-c";
      if (c.open){ cls += " o"; if (c.boom) cls += " boom"; if (!c.mine && c.n) cls += " n" + c.n; if (fresh && fresh.has(i)) cls += " pop"; }
      else if (c.flag) cls += over && B.state === "lost" && !c.mine ? " wrong" : " f";
      if (el.className !== cls) el.className = cls;
      const txt = c.open ? (c.mine ? "💣" : c.n || "") : "";
      if (el.textContent !== String(txt)) el.textContent = txt;
    });
    $("ms-left").textContent = "💣 " + (B.mines - B.flags);
    $("ms-face").textContent = B.state === "won" ? "😎" : B.state === "lost" ? "😵" : "🙂";
    $("ms-mode").textContent = flagMode ? tt("flagMode") : tt("digMode"); $("ms-mode").classList.toggle("on", flagMode);
    const best = store.get("wsi-mines-best", {})[level];
    $("ms-best").textContent = best != null ? tt("best", { t:tt("time", { t:best }) }) : tt("noBest");
  }
  const secs = () => t0 ? Math.floor(((tEnd || Date.now()) - t0)/1000) : 0;
  function tick(){ $("ms-time").textContent = "⏱ " + secs(); }
  function after(opened){
    if (opened.length && !t0){ t0 = Date.now(); timer = setInterval(tick, 500); }
    paint(new Set(opened)); tick();
    if (B.state === "lost"){
      tEnd = Date.now(); clearInterval(timer); $("ms-msg").textContent = tt("lost");
      try { D.beep(false); } catch(_){} try { navigator.vibrate && navigator.vibrate(120); } catch(_){}
      if (D.event) D.event("mines", { won:false, level });
    } else if (B.state === "won"){
      tEnd = Date.now(); clearInterval(timer);
      const t = secs(), bests = store.get("wsi-mines-best", {}), isBest = bests[level] == null || t < bests[level];
      if (isBest){ bests[level] = t; store.set("wsi-mines-best", bests); }
      D.addCoins(COINS[level]);
      $("ms-msg").textContent = tt("won") + " " + tt("coins", { n:COINS[level] }) + (isBest ? " · " + tt("newBest") : "");
      try { D.sfx.fanfare(); } catch(_){} setTimeout(() => { try { D.confettiShower(); } catch(_){} }, 150);
      if (D.event) D.event("mines", { won:true, level });
      paint();
    } else if (opened.length){ try { D.sfx.click(); } catch(_){} }
  }
  function act(i, flag){
    if (B.state === "won" || B.state === "lost") return;
    const c = B.cells[i];
    if (c.open){ after(M.chord(B, i)); return; }
    if (flag){ if (M.toggleFlag(B, i)){ try { navigator.vibrate && navigator.vibrate(25); } catch(_){} try { D.sfx.click(); } catch(_){} paint(); } return; }
    after(M.reveal(B, i));
  }

  // tap, long-press, right-click
  let press = null;
  const board = $("ms-board");
  board.addEventListener("contextmenu", e => { e.preventDefault(); const el = e.target.closest(".ms-c"); if (el) act(+el.dataset.i, true); });
  board.addEventListener("pointerdown", e => {
    if (e.button === 2) return;
    const el = e.target.closest(".ms-c"); if (!el) return;
    const i = +el.dataset.i;
    press = { i, x:e.clientX, y:e.clientY, long:false, t:setTimeout(() => { if (press && press.i === i){ press.long = true; act(i, !flagMode); } }, 420) };
  });
  const cancel = () => { if (press){ clearTimeout(press.t); press = null; } };
  board.addEventListener("pointermove", e => { if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 12) cancel(); });
  board.addEventListener("pointerup", e => {
    if (!press || e.button === 2) return cancel();
    const p = press; clearTimeout(p.t); press = null;
    if (!p.long) act(p.i, flagMode);
  });
  board.addEventListener("pointercancel", cancel);

  function labels(){
    $("ms-back").textContent = tt("back"); $("ms-title").textContent = tt("title"); $("ms-how").innerHTML = tt("how");
    document.querySelectorAll("#ms-lv button").forEach(b => { b.textContent = tt(b.dataset.l); b.classList.toggle("on", b.dataset.l === level); });
    if (B) paint();
  }
  document.querySelectorAll("#ms-lv button").forEach(b => b.onclick = () => { level = b.dataset.l; store.set("wsi-mines-level", level); try { D.sfx.click(); } catch(_){} labels(); newGame(); });
  $("ms-face").onclick = () => { try { D.sfx.click(); } catch(_){} newGame(); };
  $("ms-mode").onclick = () => { flagMode = !flagMode; try { D.sfx.click(); } catch(_){} paint(); };
  $("ms-back").onclick = () => { try { D.sfx.click(); } catch(_){} clearInterval(timer); D.show("s-home"); };
  addEventListener("resize", () => { if (B && document.querySelector("#s-mines.on")) $("ms-board").style.setProperty("--s", size() + "px"); });
  D.langCbs.push(labels);

  // a tile on the home page, next to the table games
  const grid = document.querySelector("#s-home .t-grid");
  if (grid && !$("t-mines")){
    const tile = document.createElement("button"); tile.className = "t-card"; tile.id = "t-mines";
    tile.innerHTML = `<span class="ic">💣</span><b></b>`; grid.appendChild(tile);
    const name = () => { tile.querySelector("b").textContent = tt("title"); }; name(); D.langCbs.push(name);
  }
  $("t-mines").onclick = () => { D.show("s-mines"); window.scrollTo(0, 0); labels(); if (!B || B.state === "won" || B.state === "lost") newGame(); else { build(); paint(); } };
  if (D.isOwner) window.__mines = { get B(){ return B; }, act, newGame };
})();
