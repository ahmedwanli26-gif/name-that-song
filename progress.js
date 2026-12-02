// PROGRESS – XP, levels and badges (bronze → silver → gold → ruby), saved on this phone.
// Games report what happened with DILAN.event(type, data); this file turns that into XP, levels and badges.
(function(){
  const D = window.DILAN; if (!D) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ lv:"Level {n}", xp:"{a} / {b} XP", toNext:"{n} XP to level {l}", profile:"My profile", back:"‹ Back", badges:"Badges",
         levelUp:"Level up!", levelUpTx:"You reached level {n}", coins:"🪙 +{n} coins", ok:"Biji! 🎉", newBadge:"🏅 {b} – {t}!",
         stats:"Your numbers", sGames:"Games played", sDays:"Days in a row", sBest:"Best streak", tiers:["Bronze", "Silver", "Gold", "Ruby"],
         next:"Next: {n}", done:"All done!", howXp:"Earn XP by playing anything – winning gives more. Higher levels need more XP." },
    kmr:{ lv:"Ast {n}", xp:"{a} / {b} XP", toNext:"{n} XP heta asta {l}", profile:"Profîla min", back:"‹ Vegere", badges:"Nîşan",
         levelUp:"Ast bilind bû!", levelUpTx:"Tu gihîştî asta {n}", coins:"🪙 +{n} pere", ok:"Biji! 🎉", newBadge:"🏅 {b} – {t}!",
         stats:"Hejmarên te", sGames:"Lîstikên lîstî", sDays:"Roj li pey hev", sBest:"Rêza herî dirêj", tiers:["Bronz", "Zîv", "Zêr", "Yaqût"],
         next:"Paşê: {n}", done:"Hemû qediyan!", howXp:"Bi lîstina her tiştî XP qezenc bike – serkeftin bêtir dide. Astên bilindtir XP-ya bêtir dixwazin." },
    ckb:{ lv:"ئاستی {n}", xp:"{a} / {b} XP", toNext:"{n} XP بۆ ئاستی {l}", profile:"پرۆفایلەکەم", back:"‹ گەڕانەوە", badges:"نیشانەکان",
         levelUp:"ئاستت بەرز بووەوە!", levelUpTx:"گەیشتیتە ئاستی {n}", coins:"🪙 +{n} پارە", ok:"بژی! 🎉", newBadge:"🏅 {b} – {t}!",
         stats:"ژمارەکانت", sGames:"یارییە کراوەکان", sDays:"ڕۆژ لە دوای یەک", sBest:"درێژترین زنجیرە", tiers:["برۆنز", "زیو", "زێڕ", "یاقووت"],
         next:"دواتر: {n}", done:"هەمووی تەواو!", howXp:"بە یاریکردنی هەر شتێک XP کۆبکەرەوە – بردنەوە زیاتر دەدات. ئاستی بەرزتر XP ی زیاتری دەوێت." }
  };

  Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => { if (o.progress) TXT[l] = o.progress; });
  const L = () => Object.assign({}, TXT.en, TXT[D.getLang()] || {});
  const tiers = () => L().tiers || TXT.en.tiers;
  const tt = (k, v = {}) => String(L()[k] ?? TXT.en[k]).replace(/\{(\w)\}/g, (_, x) => v[x] ?? "");

  // ---------- badges: each has a counter and four goals ----------
  const BADGES = [
    { id:"songRight", i:"🎵", goal:[10, 100, 500, 2000], n:{ en:"Song Master", kmr:"Mamosteyê Stranan", ckb:"مامۆستای گۆرانی" }, d:{ en:"Right answers in the song game", kmr:"Bersivên rast di lîstika stranan de", ckb:"وەڵامی ڕاست لە یاریی گۆرانیدا" } },
    { id:"songWin",   i:"🥇", goal:[1, 10, 50, 200],     n:{ en:"Champion", kmr:"Şampiyon", ckb:"پاڵەوان" }, d:{ en:"Song games won", kmr:"Lîstikên stranan ên qezenckirî", ckb:"یاریی گۆرانیی بردراوە" } },
    { id:"quizRight", i:"📜", goal:[25, 100, 500, 2000], n:{ en:"History Buff", kmr:"Dîroknas", ckb:"مێژووناس" }, d:{ en:"Right answers in Who is it?", kmr:"Bersivên rast di Ev kî ye? de", ckb:"وەڵامی ڕاست لە ئەمە کێیە؟" } },
    { id:"quizPerfect", i:"💯", goal:[1, 3, 10, 25],     n:{ en:"Know-it-all", kmr:"Her tiştî dizane", ckb:"هەموو شت زان" }, d:{ en:"Who is it? games with every answer right", kmr:"Ev kî ye? bê şaşî", ckb:"ئەمە کێیە؟ بێ هەڵە" } },
    { id:"kkWin",     i:"🃏", goal:[1, 10, 50, 200],     n:{ en:"Konkan Winner", kmr:"Serkevtiyê Konkanê", ckb:"براوەی کۆنکان" }, d:{ en:"Konkan rounds won", kmr:"Gerên Konkanê yên qezenckirî", ckb:"گەڕی کۆنکانی بردراوە" } },
    { id:"kkOneGo",   i:"✋", goal:[1, 5, 20, 50],       n:{ en:"All in One", kmr:"Hemû bi carekê", ckb:"هەمووی بە یەکجار" }, d:{ en:"Konkan rounds won by laying your whole hand at once", kmr:"Gerên ku te hemû dest bi carekê danî", ckb:"گەڕی کە هەموو دەستت بە یەکجار دانا" } },
    { id:"kkConcan",  i:"👑", goal:[1, 3, 10, 25],       n:{ en:"Konkan!", kmr:"Konkan!", ckb:"کۆنکان!" }, d:{ en:"Win with a real Konkan (10-run + 4-set, or 11 + 3)", kmr:"Bi Konkaneke rastî qezenc bike (rêza 10 + koma 4, an 11 + 3)", ckb:"بە کۆنکانێکی ڕاستەقینە ببەرەوە (زنجیرەی ١٠ + کۆمەڵی ٤، یان ١١ + ٣)" } },
    { id:"pasra",     i:"🎴", goal:[1, 10, 50, 200],     n:{ en:"Pasra!", kmr:"Pasra!", ckb:"پاسرە!" }, d:{ en:"Pasras made (one card taken with the same number)", kmr:"Pasrayên ku te kirin", ckb:"ئەو پاسرانەی کردووتە" } },
    { id:"paWin",     i:"🧹", goal:[1, 10, 50, 200],     n:{ en:"Table Sweeper", kmr:"Paqijkerê Maseyê", ckb:"پاککەرەوەی مێز" }, d:{ en:"Pasra games won", kmr:"Lîstikên Pasrayê yên qezenckirî", ckb:"یاریی پاسرەی بردراوە" } },
    { id:"team",      i:"🤝", goal:[1, 10, 50, 200],     n:{ en:"Best Partners", kmr:"Hevalên Baştirîn", ckb:"باشترین هاوبەش" }, d:{ en:"Partner games won", kmr:"Lîstikên hevaltiyê yên qezenckirî", ckb:"یاریی هاوبەشی بردراوە" } },
    { id:"online",    i:"🌍", goal:[1, 10, 50, 200],     n:{ en:"Online Player", kmr:"Lîstikvanê Serhêl", ckb:"یاریزانی ئۆنلاین" }, d:{ en:"Online games finished", kmr:"Lîstikên serhêl ên qedandî", ckb:"یاریی ئۆنلاینی تەواوکراو" } },
    { id:"days",      i:"📅", goal:[3, 7, 30, 100],      n:{ en:"Every Day", kmr:"Her Roj", ckb:"هەموو ڕۆژێک" }, d:{ en:"Days in a row you played", kmr:"Rojên li pey hev ku te lîst", ckb:"ڕۆژی لە دوای یەک کە یاریت کرد" } },
    { id:"games",     i:"🎮", goal:[10, 50, 200, 1000],  n:{ en:"Regular", kmr:"Lîstikvanê Domdar", ckb:"یاریزانی بەردەوام" }, d:{ en:"Games played (all games)", kmr:"Lîstikên lîstî (hemû)", ckb:"یاریی کراو (هەمووی)" } },
    { id:"chat",      i:"💬", goal:[10, 50, 200, 1000],  n:{ en:"Biji!", kmr:"Biji!", ckb:"بژی!" }, d:{ en:"Kurdish phrases and emotes sent at the table", kmr:"Gotin û emojiyên ku li ser maseyê şandin", ckb:"وتە و ئیمۆجی نێردراو لەسەر مێز" } }
  ];
  const TIER_COL = ["#cd7f32", "#c9d1d9", "#f6c026", "#e0115f"], TIER_COINS = [10, 25, 50, 100];
  const bx = b => ((TXT[D.getLang()] || {}).badges_ || {})[b.id];
  const bName = b => b.n[D.getLang()] || (bx(b) || [])[0] || b.n.en, bDesc = b => b.d[D.getLang()] || (bx(b) || [])[1] || b.d.en;

  // ---------- saved progress ----------
  let P = { xp:0, c:{}, tier:{}, day:"", streak:0, best:0 };
  try { const v = JSON.parse(localStorage.getItem("wsi-prog") || "null"); if (v) P = Object.assign(P, v); } catch(_){}
  const save = () => { try { localStorage.setItem("wsi-prog", JSON.stringify(P)); } catch(_){} };

  // levels: reaching level n needs 50·n·(n−1) XP in total (100, 300, 600, 1000, …) – each level a bit longer than the last
  const xpFor = n => 50*n*(n - 1);
  const levelOf = xp => { let n = 1; while (xp >= xpFor(n + 1)) n++; return n; };

  // days in a row
  (function(){
    const today = new Date().toISOString().slice(0, 10), y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    if (P.day === today) return;
    P.streak = P.day === y ? P.streak + 1 : 1; P.best = Math.max(P.best || 0, P.streak); P.day = today;
    P.c.days = Math.max(P.c.days || 0, P.streak); save();
    setTimeout(() => checkBadge("days"), 1500);
  })();

  const queue = []; let showing = false;
  function popup(html, fx){ queue.push({ html, fx }); if (!showing) nextPopup(); }
  function nextPopup(){
    const it = queue.shift(); if (!it){ showing = false; return; }
    showing = true; const el = $("pg-pop");
    el.innerHTML = `<div class="pg-box">${it.html}<button class="btn primary" id="pg-ok">${tt("ok")}</button></div>`; el.style.display = "flex";
    if (it.fx) try { D.sfx.fanfare(); setTimeout(D.confettiShower, 150); } catch(_){}
    $("pg-ok").onclick = () => { el.style.display = "none"; setTimeout(nextPopup, 250); };
  }
  function addXp(n){
    if (!(n > 0)) return;
    const before = levelOf(P.xp); P.xp += Math.round(n); const after = levelOf(P.xp); save();
    for (let l = before + 1; l <= after; l++){
      const coins = l*10; D.addCoins(coins);
      popup(`<div class="pg-big">⭐ ${tt("levelUp")}</div><div class="pg-lv">${l}</div><div>${tt("levelUpTx", { n:l })}</div><div class="pg-coins">${tt("coins", { n:coins })}</div>`, true);
    }
    chip();
  }
  function checkBadge(id){
    const b = BADGES.find(x => x.id === id); if (!b) return;
    const have = P.tier[id] || 0, n = P.c[id] || 0;
    let now = have; while (now < 4 && n >= b.goal[now]) now++;
    if (now <= have) return;
    P.tier[id] = now; save();
    let coins = 0; for (let k = have; k < now; k++) coins += TIER_COINS[k];
    D.addCoins(coins);
    popup(`<div class="pg-medal" style="--tc:${TIER_COL[now - 1]}">${b.i}</div><div class="pg-big">${D.esc(bName(b))}</div><div class="pg-tier" style="color:${TIER_COL[now - 1]}">${tiers()[now - 1]}</div><div>${D.esc(bDesc(b))}: <b>${n}</b></div><div class="pg-coins">${tt("coins", { n:coins })}</div>`, now >= 3);
  }
  function count(id, by = 1){ P.c[id] = (P.c[id] || 0) + by; save(); checkBadge(id); }

  // ---------- what the games tell us ----------
  D.event = function(type, o = {}){
    try {
      switch (type){
        case "songRight": count("songRight"); addXp(2); break;
        case "songGame":  count("games"); if (o.won) count("songWin"); if (o.online) count("online"); addXp(10 + (o.won ? 25 : 0)); break;
        case "quiz":      count("games"); count("quizRight", o.right || 0); if (o.n >= 5 && o.right === o.n) count("quizPerfect"); addXp(10 + 3*(o.right || 0)); break;
        case "kkRound":   addXp(15 + (o.won ? 20 : 0)); if (o.wonMe) count("kkWin"); if (o.wonMe && o.oneGo) count("kkOneGo"); if (o.wonMe && o.concan) count("kkConcan"); break;
        case "kkGame":    count("games"); if (o.online) count("online"); if (o.team && o.won) count("team"); addXp(o.won ? 40 : 10); break;
        case "paRound":   addXp(10 + (o.won ? 15 : 0)); if (o.pasras) count("pasra", o.pasras); break;
        case "paGame":    count("games"); if (o.online) count("online"); if (o.won) count("paWin"); addXp(o.won ? 35 : 10); break;
        case "mines":     count("games"); addXp(o.won ? ({ easy:10, medium:25, hard:50 }[o.level] || 10) : 3); break;
        case "tnHand":    addXp(o.won ? 12 : 5); break;
        case "tnGame":    count("games"); addXp(o.won ? 40 : 10); break;
        case "txContract": addXp(o.pts > 0 ? 8 : 4); break;
        case "txGame":    count("games"); addXp(o.won ? 40 : 10); break;
        case "say":       count("chat"); break;
      }
    } catch(e){ console.log("progress:", e.message); }
  };
  D.level = () => levelOf(P.xp);
  // bots get a steady made-up level from their name, so the table looks lived-in
  D.botLevel = name => { let h = 0; for (const ch of String(name)) h = (h*31 + ch.charCodeAt(0)) | 0; return 3 + Math.abs(h) % 22; };

  // ---------- screen and home-page chip ----------
  const css = document.createElement("style");
  css.textContent = `
  .pg-chip{display:flex;align-items:center;gap:10px;width:100%;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px 12px;margin:8px 0 2px;text-align:start;cursor:pointer}
  .pg-chip img,.pg-chip .ph{width:42px;height:42px;border-radius:50%;object-fit:cover;background:#26332c;flex:none;display:flex;align-items:center;justify-content:center}
  .pg-chip .mid{flex:1;min-width:0}
  .pg-chip .top{display:flex;align-items:center;gap:8px;font-weight:800;font-size:15px}
  .pg-chip .bar,.pg-bar{height:7px;border-radius:4px;background:rgba(255,255,255,.1);overflow:hidden;margin-top:5px}
  .pg-chip .bar i,.pg-bar i{display:block;height:100%;background:linear-gradient(90deg,#f6b40e,#ffe27a);border-radius:4px}
  .pg-chip .meds{font-size:15px;white-space:nowrap}
  .lv-b{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:linear-gradient(#ffe27a,#f0a400);color:#3a2600;font-weight:900;font-size:13px;box-shadow:0 1px 3px rgba(0,0,0,.4)}
  #s-prof .pg-head{display:flex;align-items:center;gap:14px;margin:8px 0 12px}
  #s-prof .pg-head img,#s-prof .pg-head .ph{width:84px;height:84px;border-radius:50%;object-fit:cover;border:4px solid #f6c026;background:#26332c;display:flex;align-items:center;justify-content:center;font-size:40px}
  #s-prof .pg-name{font-size:24px;font-weight:900;font-family:"Baloo 2","Vazirmatn",sans-serif}
  #s-prof .pg-sub{color:var(--muted);font-size:13px;margin-top:4px}
  .pg-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}
  .pg-stats div{background:rgba(255,255,255,.05);border-radius:12px;padding:10px 4px}
  .pg-stats b{display:block;font-size:22px;color:var(--sun)}
  .pg-stats span{font-size:12px;color:var(--muted)}
  .pg-badges{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
  .pg-badge{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.05);border:1px solid var(--line);border-radius:14px;padding:10px}
  .pg-badge .md{flex:none;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;background:#222c33;border:3px solid var(--tc,#3a454d)}
  .pg-badge.off .md{filter:grayscale(1);opacity:.5}
  .pg-badge .nm{font-weight:800;font-size:14px}
  .pg-badge .tr{font-size:12px;font-weight:800}
  .pg-badge .ds{font-size:11.5px;color:var(--muted);line-height:1.3;margin-top:2px}
  .pg-badge .pg-bar{height:5px}
  @media (max-width:420px){ .pg-badges{grid-template-columns:1fr} }
  #pg-pop{position:fixed;inset:0;z-index:1000;background:rgba(5,8,10,.78);display:none;align-items:center;justify-content:center;padding:20px}
  .pg-box{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:22px 20px;max-width:340px;width:100%;text-align:center;display:flex;flex-direction:column;gap:8px;animation:wIn .35s ease}
  .pg-big{font-size:22px;font-weight:900;font-family:"Baloo 2","Vazirmatn",sans-serif}
  .pg-lv{font-size:64px;font-weight:900;color:var(--sun);line-height:1}
  .pg-coins{color:var(--sun);font-weight:800}
  .pg-medal{width:96px;height:96px;margin:0 auto;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:48px;background:#222c33;border:6px solid var(--tc);box-shadow:0 0 24px var(--tc)}
  .pg-tier{font-weight:900;font-size:18px}
  .kk-lv{position:absolute;right:-4px;bottom:-4px;z-index:3;min-width:20px;height:20px;padding:0 4px;border-radius:10px;background:linear-gradient(#ffe27a,#f0a400);color:#3a2600;font-weight:900;font-size:11px;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,0,.5);border:1.5px solid #1b1b1b}`;
  document.head.appendChild(css);
  const pop = document.createElement("div"); pop.id = "pg-pop"; document.body.appendChild(pop);

  const sec = document.createElement("section");
  sec.className = "screen"; sec.id = "s-prof";
  sec.innerHTML = `<button class="back-link" id="pg-back"></button><div id="pg-body"></div>`;
  const home = $("s-home"); home.parentNode.insertBefore(sec, home.nextSibling);
  $("pg-back").onclick = () => D.show("s-home");

  const chipEl = document.createElement("button"); chipEl.className = "pg-chip"; chipEl.id = "pg-chip";
  const langs = $("langs"); if (langs) langs.parentNode.insertBefore(chipEl, langs.nextSibling); else home.prepend(chipEl);
  chipEl.onclick = () => { try { D.sfx.click(); } catch(_){} openProfile(); };

  function face(){ try { const p = D.portrait(D.myLook(), "me:" + JSON.stringify(D.myLookRaw())); return p ? `<img src="${p}" alt="">` : `<span class="ph">👤</span>`; } catch(_){ return `<span class="ph">👤</span>`; } }
  function xpBar(){
    const lv = levelOf(P.xp), a = P.xp - xpFor(lv), b = xpFor(lv + 1) - xpFor(lv);
    return { lv, a, b, pct:Math.min(100, a/b*100) };
  }
  function medals(){ return BADGES.filter(b => P.tier[b.id]).sort((x, y) => P.tier[y.id] - P.tier[x.id]).slice(0, 4).map(b => b.i).join(""); }
  function chip(){
    const x = xpBar();
    chipEl.innerHTML = `${face()}<span class="mid"><span class="top"><span class="lv-b">${x.lv}</span>${D.esc(tt("lv", { n:x.lv }))}</span><span class="bar"><i style="width:${x.pct}%"></i></span></span><span class="meds">${medals() || "🏅"}</span>`;
  }
  function openProfile(){
    const x = xpBar(), name = D.myName() || tt("profile");
    $("pg-back").textContent = tt("back");
    $("pg-body").innerHTML = `
      <div class="pg-head">${face()}<div style="flex:1"><div class="pg-name">${D.esc(name)}</div>
        <div class="top" style="display:flex;align-items:center;gap:8px;margin-top:4px"><span class="lv-b">${x.lv}</span><b>${D.esc(tt("lv", { n:x.lv }))}</b></div>
        <div class="pg-bar"><i style="width:${x.pct}%"></i></div>
        <div class="pg-sub">${D.esc(tt("xp", { a:x.a, b:x.b }))} · ${D.esc(tt("toNext", { n:x.b - x.a, l:x.lv + 1 }))}</div></div></div>
      <p class="level-info" style="text-align:start">${D.esc(tt("howXp"))}</p>
      <div class="card"><h3>${D.esc(tt("stats"))}</h3><div class="pg-stats">
        <div><b>${P.c.games || 0}</b><span>${D.esc(tt("sGames"))}</span></div><div><b>${P.streak || 1}</b><span>${D.esc(tt("sDays"))}</span></div><div><b>${P.best || 1}</b><span>${D.esc(tt("sBest"))}</span></div></div></div>
      <div class="card"><h3>🏅 ${D.esc(tt("badges"))} <span class="badge-count">${BADGES.filter(b => P.tier[b.id]).length}/${BADGES.length}</span></h3><div class="pg-badges">${BADGES.slice().sort((x, y) => (P.tier[y.id] || 0) - (P.tier[x.id] || 0)).map(b => {
        const tr = P.tier[b.id] || 0, n = P.c[b.id] || 0, goal = b.goal[Math.min(tr, 3)], pct = tr >= 4 ? 100 : Math.min(100, n/goal*100);
        return `<div class="pg-badge ${tr ? "" : "off"}"><div class="md" style="--tc:${tr ? TIER_COL[tr - 1] : "#3a454d"}">${b.i}</div><div style="flex:1;min-width:0">
          <div class="nm">${D.esc(bName(b))}</div><div class="tr" style="color:${tr ? TIER_COL[tr - 1] : "var(--muted)"}">${tr ? tiers()[tr - 1] : "–"}</div>
          <div class="ds">${D.esc(bDesc(b))} · ${n}${tr < 4 ? " / " + goal : ""}</div><div class="pg-bar"><i style="width:${pct}%"></i></div>
          <div class="ds">${tr >= 4 ? tt("done") : tt("next", { n:tiers()[tr] })}</div></div></div>`; }).join("")}</div></div>`;
    D.show("s-prof"); window.scrollTo(0, 0);
  }
  D.openProfile = openProfile;
  D.langCbs.push(() => { chip(); if (document.querySelector("#s-prof.on")) openProfile(); });
  chip();
  // the face on the chip changes when you change your look
  setInterval(() => { if (document.querySelector("#s-home.on")) chip(); }, 4000);
})();
