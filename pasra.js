// PASRA – the capture card game (Turkish: Pişti), 1 vs 1 against a bot. Built on table-kit.js.
// Rules: 52 cards. 4 on the table (3 face down, 1 up), 4 in each hand, 4 more each time hands run out.
// Play one card on the pile: same number as the top card, or a Jack, takes the whole pile.
// Taking a single card with the same number = Pasra (+10, Jack on Jack +20).
// Points: Aces and Jacks 1, 2♣ 2, 10♦ 3, most cards 3. Last cards on the table go to whoever took last.
(function(){
  const D = window.DILAN, K = D && D.table; if (!K) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ title:"Pasra", back:"‹ All games", target:"Play to", start:"🤖 Play against a bot", you:"You",
      howText:"Play one card at a time onto the middle. A card with the <b>same number as the top card</b> takes the whole pile. A <b>Jack</b> takes the pile whatever is on top.<br>Take a pile of just <b>one</b> card with the same number = <b>Pasra! +10</b> (Jack on a Jack = +20).<br>Points: every Ace and Jack 1, <b>2♣</b> 2, <b>10♦</b> 3, and 3 for whoever has the most cards. First to the target wins.",
      yourTurn:"Your turn – play a card", waitTurn:"{n} is playing…", tapAgain:"Tap it again – or press Play", play:"Play", playC:"Play {c}",
      took:"{n} took the pile", tookMe:"You took the pile!", pasra:"PASRA! +{p}", lastDeal:"Last cards!", left:"{n} left", cards:"{n} cards",
      roundOver:"Round {r}", rPts:"Point cards", rMost:"Most cards", rPasra:"Pasras", rRound:"This round", rTotal:"Total", lastTo:"Last cards on the table go to {n}",
      nextRound:"Next round", gameOver:"Game over", youWin:"You win Pasra! 🏆", winner:"{n} wins Pasra!", again:"Play again", coins:"🪙 +{n} coins",
      score:"{a} – {b}", goal:"to {n}", onlineSoon:"Online tables for Pasra are coming soon.", radio:"Radio" },
    kmr:{ title:"Pasra", back:"‹ Hemû lîstik", target:"Heta", start:"🤖 Li dijî bot bilîze", you:"Tu",
      howText:"Her car qertekê deyne navê. Qerta ku <b>heman hejmar</b> bi ya jorîn re be hemû komê digire. <b>Xort</b> (J) çi li jor be komê digire.<br>Heke li ser maseyê tenê <b>yek</b> qert hebe û tu bi heman hejmarê bigirî = <b>Pasra! +10</b> (Xort li ser Xort = +20).<br>Xal: her As û Xort 1, <b>2♣</b> 2, <b>10♦</b> 3, û 3 ji bo yê herî zêde qert. Yê pêşî bigihîje armancê qezenc dike.",
      yourTurn:"Dora te ye – qertekê bavêje", waitTurn:"{n} dilîze…", tapAgain:"Dîsa bitikîne – an Bilîze bitikîne", play:"Bilîze", playC:"{c} bilîze",
      took:"{n} kom girt", tookMe:"Te kom girt!", pasra:"PASRA! +{p}", lastDeal:"Qertên dawî!", left:"{n} man", cards:"{n} qert",
      roundOver:"Gera {r}", rPts:"Qertên xalan", rMost:"Herî zêde qert", rPasra:"Pasra", rRound:"Vê gerê", rTotal:"Giştî", lastTo:"Qertên dawî yên ser maseyê diçin cem {n}",
      nextRound:"Gera din", gameOver:"Lîstik qediya", youWin:"Te Pasra qezenc kir! 🏆", winner:"{n} Pasra qezenc kir!", again:"Dîsa bilîze", coins:"🪙 +{n} pere",
      score:"{a} – {b}", goal:"heta {n}", onlineSoon:"Maseyên serhêl ên Pasrayê di nêzîk de tên.", radio:"Radyo" },
    ckb:{ title:"پاسرە", back:"› هەموو یارییەکان", target:"تا", start:"🤖 دژی بۆت یاری بکە", you:"تۆ",
      howText:"هەر جارێک کاغەزێک لە ناوەڕاست دابنێ. کاغەزێک کە <b>هەمان ژمارەی</b> کاغەزی سەرەوەی هەبێت هەموو کۆمەڵەکە دەبات. <b>کوڕ</b> (J) هەرچی لە سەرەوە بێت کۆمەڵەکە دەبات.<br>ئەگەر تەنها <b>یەک</b> کاغەز لەسەر مێز بێت و بە هەمان ژمارە بیبەیت = <b>پاسرە! +10</b> (کوڕ لەسەر کوڕ = +20).<br>خاڵ: هەر ئاس و کوڕێک 1، <b>2♣</b> 2، <b>10♦</b> 3، و 3 بۆ ئەوەی زۆرترین کاغەزی هەیە. یەکەم کەس بگاتە ئامانج دەیباتەوە.",
      yourTurn:"نۆرەی تۆیە – کاغەزێک دابنێ", waitTurn:"{n} یاری دەکات…", tapAgain:"دووبارە کرتەی لێ بکە – یان یاری بکە دابگرە", play:"یاری بکە", playC:"{c} دابنێ",
      took:"{n} کۆمەڵەکەی برد", tookMe:"کۆمەڵەکەت برد!", pasra:"پاسرە! +{p}", lastDeal:"دوایین کاغەزەکان!", left:"{n} ماوە", cards:"{n} کاغەز",
      roundOver:"گەڕی {r}", rPts:"کاغەزی خاڵدار", rMost:"زۆرترین کاغەز", rPasra:"پاسرەکان", rRound:"ئەم گەڕە", rTotal:"کۆ", lastTo:"دوایین کاغەزەکانی سەر مێز بۆ {n} دەچن",
      nextRound:"گەڕی دواتر", gameOver:"یاری تەواو بوو", youWin:"پاسرەت بردەوە! 🏆", winner:"{n} پاسرەی بردەوە!", again:"دووبارە یاری بکە", coins:"🪙 +{n} پارە",
      score:"{a} – {b}", goal:"تا {n}", onlineSoon:"مێزی ئۆنلاینی پاسرە بەم زووانە دێت.", radio:"ڕادیۆ" }
  };
  Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => { if (o.pasra) TXT[l] = o.pasra; });
  const tt = (k, v = {}) => { const s = (TXT[D.getLang()] || TXT.en)[k] ?? TXT.en[k]; if (s == null) return D.kkT ? D.kkT(k, v) : k; return String(s).replace(/\{(\w)\}/g, (_, x) => v[x] ?? ""); };

  const TURN_SEC = 30, TARGETS = [51, 101, 151];
  let target = 101; try { const v = +localStorage.getItem("wsi-pa-target"); if (TARGETS.includes(v)) target = v; } catch(_){}
  let G = null;

  // ---------------- game state (solo games run here; online games come from the server) ----------------
  const PR = window.PASRA;
  function newGame(){
    onlineReset();
    G = { players:[K.mePlayer(tt("you")), K.botPlayer()].map(p => Object.assign(p, { score:0, hand:[], took:[], pasra:0 })),
          round:0, dealer:Math.random() < 0.5 ? 0 : 1, target, over:false };
    newRound();
  }
  function newRound(){
    G.round++; G.dealer = 1 - G.dealer; G.sel = null; G.busy = false; G.roundOver = false;
    PR.newRound(G, D.shuffle); G.turn = 1 - G.dealer;
    dealHands(true);
  }
  function dealHands(first){ PR.dealHands(G); const t = dealFx(first); setTimeout(startTurn, Math.max(first ? 900 : 700, t + 150)); }
  // a new deal: (first time) riffle and put the four table cards down, then four each – yours fly in and turn face-up
  function dealFx(first){
    G.dealT = performance.now(); render();
    if (!G.deck.length) setTimeout(() => G && K.toast("pa-toast", tt("lastDeal")), 400);
    const deck = $("pa-deck"); let t = first ? K.riffle(deck) : 0;
    if (first) t = Math.max(t, K.dealInto(deck, [...document.querySelectorAll("#pa-pile .kk-card")], { delay:t, step:90 }));
    K.deal(deck, [document.querySelector("#pa-opp .kk-ring")], 4, first ? t - 250 : 0);
    t = Math.max(t, K.dealInto(deck, [...document.querySelectorAll("#pa-hand .kk-card")], { delay:first ? t - 150 : 60, step:70 }));
    G.dealT = performance.now() + Math.max(0, t - 700);
    return t;
  }
  function startTurn(){ if (!G || G.roundOver) return; G.turnStart = performance.now(); G.nudged = false; render(); if (G.turn === 1) botTurn(); }

  // ---------------- playing a card ----------------
  async function play(pi, card){
    if (!G || !card || G.busy || G.turn !== pi || G.roundOver) return;
    if (G.online){ if (pi === 0) onlinePlay(card); return; }
    const p = G.players[pi]; if (!p.hand.some(c => c.id === card.id)) return;
    G.busy = true; G.sel = null;
    p.hand = p.hand.filter(c => c.id !== card.id); G.pile.push(card); G.seen[card.r]++;
    try { D.sfx.click(); } catch(_){}
    render();
    await K.wait(K.still() ? 150 : 520);
    if (!G || G.players[pi] !== p) return;
    const bonus = PR.takes(G.pile);
    if (bonus >= 0){
      const rects = pileRects(); PR.takePile(G, pi, bonus); takeFx(pi, bonus, rects); render();
      await K.wait(K.still() ? 150 : 650);
      if (!G || G.players[pi] !== p) return;
    }
    G.busy = false; nextTurn();
  }
  const pileRects = () => K.cardsOf("#pa-pile .kk-card");
  // the pile flies to whoever took it; a Pasra gets a big gold flash
  function takeFx(pi, bonus, rects){
    const to = pi === 0 ? $("pa-mytook") : $("pa-opptook"), name = G.players[pi].name;
    if (to) K.gather(rects, to.getBoundingClientRect(), { ms:700 });
    const seat = pi === 0 ? document.querySelector("#pa-myseat .kk-ring") : document.querySelector("#pa-opp .kk-ring");
    setTimeout(() => G && K.scorePop(seat, "🂠 +" + rects.length, pi === 0 ? "good" : "info"), 450);
    if (bonus){
      K.flash(tt("pasra", { p:bonus }), true);
      try { D.sfx.correct(); } catch(_){}
      if (pi === 0 && !K.still()) setTimeout(() => { try { D.confettiShower(); } catch(_){} }, 150);
      if (!G.online) K.botReact("pa", 1, pi === 0 ? "bad" : "win");
    } else {
      K.toast("pa-toast", pi === 0 ? tt("tookMe") : tt("took", { n:name }));
      if (!G.online && pi !== 0 && Math.random() < 0.3) K.botReact("pa", 1, "win");
    }
  }
  function nextTurn(){
    if (!G) return;
    G.turn = 1 - G.turn;
    if (G.players.every(p => !p.hand.length)){ if (G.deck.length) return dealHands(false); return endRound(); }
    startTurn();
  }
  const choose = pi => PR.choose(G.players[pi].hand, G.pile, G.seen || new Array(14).fill(0), G.deck.length);
  async function botTurn(){
    const p = G.players[1];
    await K.wait(700 + Math.random()*700);
    if (!G || G.turn !== 1 || G.players[1] !== p || G.roundOver) return;
    play(1, choose(1));
  }

  // ---------------- end of a round ----------------
  function endRound(){
    G.roundOver = true;
    const rows = PR.score(G), P = G.players, over = P.some(p => p.score >= G.target) && P[0].score !== P[1].score;
    [0, 1].forEach(i => K.scorePop(document.querySelector(i === 0 ? "#pa-myseat .kk-ring" : "#pa-opp .kk-ring"), "+" + rows[i].r));
    setTimeout(() => G && showResult({ rows, scores:P.map(p => p.score), lastTake:G.lastTake, over, winner:over ? (P[0].score > P[1].score ? 0 : 1) : -1 }), K.still() ? 500 : 1500);
    render();
  }
  // the round / game screen, for solo and online games (rows[0] is always you)
  function showResult(res){
    const P = G.players, rows = res.rows, iWin = res.over && res.winner === 0, first = G.shownRound !== G.round;
    G.shownRound = G.round; G.over = res.over;
    if (first){
      if (D.event) D.event("paRound", { won:rows[0].r > rows[1].r, pasras:Math.round(rows[0].pasra/10) });
      if (res.over){ G.coins = iWin ? 30 : 8; D.addCoins(G.coins); if (D.event) D.event("paGame", { won:iWin, online:!!G.online });
        if (iWin){ try { D.sfx.fanfare(); } catch(_){} setTimeout(() => { try { D.confettiShower(); } catch(_){} }, 200); } else try { D.beep(false); } catch(_){} }
      else try { D.beep(rows[0].r > rows[1].r); } catch(_){}
    }
    const td = (a, b) => `<td>${a}</td><td>${b}</td>`, sc = res.scores;
    let html = `<div class="kk-big">${res.over ? tt("gameOver") : tt("roundOver", { r:G.round })}</div>`;
    if (res.over) html += `<div class="kk-big" style="font-size:22px">${iWin ? tt("youWin") : tt("winner", { n:D.esc(P[1].name) })}</div>`;
    html += `<table class="kk-score"><tr><th></th><th>${D.esc(P[0].name)}</th><th>${D.esc(P[1].name)}</th></tr>
      <tr><td>${tt("rPts")}</td>${td(rows[0].card, rows[1].card)}</tr>
      <tr><td>${tt("rMost")} <small>(${rows[0].n} / ${rows[1].n})</small></td>${td(rows[0].most, rows[1].most)}</tr>
      <tr><td>${tt("rPasra")}</td>${td(rows[0].pasra, rows[1].pasra)}</tr>
      <tr><td><b>${tt("rRound")}</b></td>${td("<b>+" + rows[0].r + "</b>", "<b>+" + rows[1].r + "</b>")}</tr>
      <tr class="me"><td><b>${tt("rTotal")}</b> <small>${tt("goal", { n:G.target })}</small></td>${td("<b>" + sc[0] + "</b>", "<b>" + sc[1] + "</b>")}</tr></table>`;
    if (res.lastTake >= 0) html += `<p class="level-info">${D.esc(tt("lastTo", { n:P[res.lastTake].name }))}</p>`;
    if (res.over){
      html += `<p class="kk-coins">${tt("coins", { n:G.coins || 0 })}</p>`;
      html += G.online ? (ON.v && ON.v.host ? `<button class="btn primary" id="pa-again">${tt("again")}</button>` : `<p class="level-info">${tt("waitHost")}</p>`) + `<button class="btn ghost" id="pa-home" style="margin-top:8px">${tt("leave")}</button>`
                       : `<button class="btn primary" id="pa-again">${tt("again")}</button><button class="btn ghost" id="pa-home" style="margin-top:8px">${tt("back")}</button>`;
    } else html += G.online ? `<p class="level-info" id="pa-nextin"></p>` : `<button class="btn primary" id="pa-next">${tt("nextRound")}</button>`;
    $("pa-over").innerHTML = html; $("pa-over").style.display = "";
    const nx = $("pa-next"); if (nx) nx.onclick = () => { $("pa-over").style.display = "none"; newRound(); };
    const ag = $("pa-again"); if (ag) ag.onclick = () => { $("pa-over").style.display = "none"; if (G.online) api("again", { id:ON.id }); else newGame(); };
    const hm = $("pa-home"); if (hm) hm.onclick = () => { $("pa-over").style.display = "none"; quit(); };
  }

  // ---------------- online tables ----------------
  const ON = { id:null, code:null, es:null, v:null, skew:0, lastEv:0, lastDeal:-1, looks:{} };
  async function api(path, body){
    try { const r = await fetch("/pa/" + path, { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify(body) }); return await r.json(); }
    catch(_){ return { error:"no" }; }
  }
  function onlineReset(){ if (ON.es) ON.es.close(); Object.assign(ON, { id:null, code:null, es:null, v:null, lastEv:0, lastDeal:-1 }); }
  function myName(){ const v = ($("pa-name").value || "").trim(); if (v) try { localStorage.setItem("wsi-name", v); } catch(_){} return v; }
  async function onlineGo(path, extra){
    const name = myName(); if (!name){ K.toast("pa-toast", tt("needName")); $("pa-name").focus(); return; }
    try { D.sfxCtx(); } catch(_){}
    const r = await api(path, Object.assign({ name, look:D.myLookRaw(), lvl:D.level ? D.level() : 1, target }, extra || {}));
    if (r.error || !r.id){ K.toast("pa-toast", tt(r.error === "full" ? "full" : "noroom")); return; }
    connect(r.id, r.code);
  }
  function connect(id, code){
    onlineReset(); G = null; ON.id = id; ON.code = code;
    try { sessionStorage.setItem("wsi-pa", JSON.stringify({ id, code })); } catch(_){}
    ON.es = new EventSource("/pa/events?id=" + encodeURIComponent(id));
    ON.es.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch(_){ return; } if (m.now) ON.skew = m.now - Date.now(); if (m.t === "pa") onView(m); else if (m.t === "say") onSay(m); };
    ON.es.onerror = () => {};
  }
  function onlineLeave(){ if (ON.id) api("leave", { id:ON.id }); onlineReset(); try { sessionStorage.removeItem("wsi-pa"); } catch(_){} }
  async function onlinePlay(card){
    G.sel = null; G.busy = true; renderNow();
    const r = await api("act", { id:ON.id, a:"play", card:card.id });
    if (r.error){ if (G){ G.busy = false; render(); } if (r.error === "gone"){ onlineReset(); G = null; part("setup"); } K.toast("pa-toast", tt(r.error === "gone" ? "gone" : "notYourTurn")); }
    else try { D.sfx.click(); } catch(_){}
  }
  function onSay(m){ if (!ON.v || m.seat === ON.v.me) return; K.bubble("pa-bub-1", m.k); }
  const lookOf = s => s.look ? D.lookToChar(s.look) : (ON.looks[s.name] = ON.looks[s.name] || D.randomLook());
  function onView(v){
    const prev = ON.v; ON.v = v;
    if (v.phase === "lobby"){ G = null; $("pa-over").style.display = "none"; part("lobby"); return showLobby(v); }
    part("game");
    const me = v.me, op = 1 - me, S = v.seats, P = v.players;
    const pl = i => ({ name:i === me ? tt("you") : S[i].name, me:i === me, look:i === me ? D.myLook() : lookOf(S[i]), key:i === me ? "me:" + JSON.stringify(D.myLookRaw()) : "pa:" + S[i].name,
      lvl:S[i].lvl, sub:S[i].away ? "💤 " + D.esc(tt("away")) : null,
      hand:i === me ? v.hand : new Array(P[i].count).fill(0), took:{ length:P[i].took }, pasra:P[i].pasra, score:P[i].score });
    const keep = !!(G && G.online && G.round === v.round);
    const rot = s => s < 0 ? -1 : (s - me + 2) % 2;
    const ev = v.ev || { n:0 }, newEv = !!prev && ev.n > ON.lastEv;
    const rects = newEv ? pileRects() : null; ON.lastEv = ev.n;
    G = { online:true, target:v.target, round:v.round, turn:rot(v.turn), busy:!!v.busy, roundOver:v.phase !== "play",
      deck:{ length:v.deck }, pile:v.pile, players:[pl(me), pl(op)], turnEndsAt:v.turnEndsAt,
      sel:keep && v.hand.some(c => c.id === G.sel) ? G.sel : null, shownRound:G && G.online ? G.shownRound : 0, coins:G && G.coins, dealT:G && G.dealT };
    if (v.dealN !== ON.lastDeal){ const firstDeal = ON.lastDeal < 0; ON.lastDeal = v.dealN; if (v.phase === "play") dealFx(firstDeal); else render(); }
    else render();
    if (newEv) takeFx(rot(ev.seat), ev.bonus, rects);
    if (v.result && v.phase !== "play"){
      const r = v.result;
      showResult({ rows:[r.rows[me], r.rows[op]], scores:[r.scores[me], r.scores[op]], lastTake:rot(r.lastTake), over:r.over, winner:rot(r.winner) });
    } else $("pa-over").style.display = "none";
  }
  function showLobby(v){
    $("pa-lb-title").textContent = tt("lobby", { c:v.code });
    $("pa-lb-share").textContent = v.public ? "" : tt("share", { c:v.code });
    $("pa-lb-seats").innerHTML = v.seats.map((s, i) => `<div class="kk-lb-seat">${s ? `${i === v.me ? "⭐ " : "👤 "}${D.esc(s.name)}` : `<span>${D.esc(tt("emptySeat"))}</span>`}</div>`).join("");
    $("pa-lb-targets").style.display = v.host && !v.public ? "" : "none";
    document.querySelectorAll("#pa-lb-targets button").forEach(b => b.classList.toggle("on", +b.dataset.n === v.target));
    $("pa-lb-start").style.display = v.host && !v.public ? "" : "none";
    lobbyTick();
  }
  function lobbyTick(){
    const v = ON.v; if (!v || v.phase !== "lobby") return;
    const left = v.autoStartAt ? Math.max(0, Math.ceil((v.autoStartAt - (Date.now() + ON.skew))/1000)) : 0;
    $("pa-lb-wait").textContent = left ? tt("startsIn", { n:left }) : v.host ? tt("goal", { n:v.target }) : tt("waitHost");
  }

  // ---------------- drawing ----------------
  const tilt = c => ({ r:((c.id*37) % 26) - 13, x:((c.id*53) % 18) - 9, y:((c.id*29) % 10) - 5 });
  function render(){
    if (!G || !document.querySelector("#s-pasra.on")) return;
    const before = K.snap("#pa-game .kk-card[data-id]");
    const oppRect = (() => { const el = document.querySelector("#pa-opp .kk-ring"); return el && el.getBoundingClientRect(); })();
    renderNow();
    if (performance.now() - (G.dealT || 0) < 700) return;
    document.querySelectorAll("#pa-game .kk-card[data-id]").forEach(el => {
      const was = before.get(el.dataset.id);
      const onPile = !!el.closest("#pa-pile");
      if (was){ const t = K.glide(el, was, 380); if (onPile && t) K.slap(el, t - 40); }
      else if (onPile && G.turn === 1){ const t = K.glide(el, oppRect, 420); if (t) K.slap(el, t - 40); }
    });
  }
  function renderNow(){
    const P = G.players, me = P[0], op = P[1];
    $("pa-score").innerHTML = `${D.esc(tt("score", { a:me.score, b:op.score }))} <small style="opacity:.7">${D.esc(tt("goal", { n:G.target }))}</small>`;
    $("pa-opp").innerHTML = K.seatHTML(Object.assign({}, op, { count:op.hand.length }), 1, { on:G.turn === 1 && !G.roundOver, prefix:"pa" });
    $("pa-myseat").innerHTML = K.seatHTML(me, 0, { on:G.turn === 0 && !G.roundOver, prefix:"pa" });
    const took = p => `🂠 ${p.took.length}${p.pasra ? ` · ⭐ ${p.pasra}` : ""}`;
    $("pa-opptook").innerHTML = took(op); $("pa-mytook").innerHTML = took(me);
    $("pa-opptook").classList.toggle("has", !!op.took.length); $("pa-mytook").classList.toggle("has", !!me.took.length);
    // the deck
    const d = G.deck.length;
    $("pa-deck").innerHTML = d ? `<div class="pa-stack">${d > 8 ? `<div class="kk-card back"></div>` : ""}${d > 2 ? `<div class="kk-card back"></div>` : ""}<div class="kk-card back"></div></div><span class="kk-cnt">${d}</span>` : "";
    // the pile in the middle: the last cards, a little messy like a real table
    const show = G.pile.slice(-9);
    $("pa-pile").innerHTML = show.map((c, k) => { const t = tilt(c), topCard = k === show.length - 1;
      return `<div class="pa-pc${topCard ? " top" : ""}" style="transform:translate(${t.x}px,${t.y}px) rotate(${t.r}deg);z-index:${k}">${K.cardHTML(c, "pa-big")}</div>`; }).join("")
      + (G.pile.length ? `<span class="kk-cnt">${G.pile.length}</span>` : "");
    // my hand
    const mine = G.turn === 0 && !G.busy && !G.roundOver;
    $("pa-hand").innerHTML = me.hand.map(c => K.cardHTML(c, "pa-big hc" + (G.sel === c.id ? " sel" : "") + (mine ? " can" : ""))).join("");
    $("pa-hand").querySelectorAll(".kk-card").forEach(el => wireCard(el));
    // message + button
    const top = G.pile[G.pile.length - 1], sel = me.hand.find(c => c.id === G.sel);
    let tip = G.roundOver ? "" : G.turn === 0 ? (sel ? tt("tapAgain") : tt("yourTurn")) : tt("waitTurn", { n:op.name });
    $("pa-tip").textContent = tip; $("pa-tip").classList.toggle("hot", !!sel && !!top && (top.r === sel.r || sel.r === 11));
    const b = $("pa-play"); b.disabled = !(mine && sel);
    b.textContent = sel ? tt("playC", { c:K.cardName(sel) }) : tt("play");
    b.classList.toggle("go", !!(mine && sel));
    b.classList.toggle("hot", !!(mine && sel && top && top.r === sel.r && G.pile.length === 1));
  }
  // tap to pick, tap again (or drag onto the pile, or press Play) to play
  function wireCard(el){
    const id = +el.dataset.id;
    let sx = 0, sy = 0, drag = null, moved = false;
    el.onpointerdown = e => {
      if (G.turn !== 0 || G.busy || G.roundOver) return;
      sx = e.clientX; sy = e.clientY; moved = false; const lean = K.dragger();
      try { el.setPointerCapture(e.pointerId); } catch(_){}
      el.onpointermove = ev => {
        const dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!moved && Math.hypot(dx, dy) < 10) return;
        moved = true; drag = drag || (el.classList.add("drag"), true);
        el.style.transform = lean(dx, dy);
        $("pa-pile").classList.toggle("drop", overPile(ev));
      };
    };
    el.onpointerup = ev => {
      el.onpointermove = null;
      $("pa-pile").classList.remove("drop");
      if (moved){
        el.classList.remove("drag");
        if (overPile(ev)){ play(0, G.players[0].hand.find(x => x.id === id)); }
        else K.springBack(el, () => G && render());
        return;
      }
      if (G.turn !== 0 || G.busy || G.roundOver) return;
      if (G.sel === id){ play(0, G.players[0].hand.find(x => x.id === id)); return; }
      G.sel = id; try { D.sfx.click(); } catch(_){} renderNow();
    };
    el.onpointercancel = () => { el.onpointermove = null; el.classList.remove("drag"); el.style.transform = ""; };
  }
  function overPile(ev){ const r = $("pa-pile").getBoundingClientRect(); return ev.clientX > r.left - 30 && ev.clientX < r.right + 30 && ev.clientY > r.top - 30 && ev.clientY < r.bottom + 30; }

  // the clock: 30 seconds for you, then a card is played for you
  setInterval(() => {
    lobbyTick();
    const ni = $("pa-nextin"); if (ni && ON.v && ON.v.result && ON.v.result.nextAt) ni.textContent = tt("nextIn", { n:Math.max(0, Math.ceil((ON.v.result.nextAt - (Date.now() + ON.skew))/1000)) });
    if (!G || G.roundOver || !document.querySelector("#s-pasra.on")) return;
    if (G.online){ K.ring("#pa-game .kk-seat.on .kk-ring", (G.turnEndsAt - (Date.now() + ON.skew))/(TURN_SEC*1000), G.turn === 0 && !G.busy, TURN_SEC); return; }
    const limit = G.turn === 0 ? TURN_SEC : 3, left = 1 - (performance.now() - (G.turnStart || 0))/1000/limit;
    K.ring("#pa-game .kk-seat.on .kk-ring", left, G.turn === 0 && !G.busy, TURN_SEC);
    if (G.turn === 0 && !G.busy){
      if (left < 0.25 && !G.nudged){ G.nudged = true; K.botReact("pa", 1, "slow"); }
      if (left <= 0) play(0, choose(0));
    }
  }, 200);

  // ---------------- the screen ----------------
  const css = document.createElement("style");
  css.textContent = `
  #pa-game{position:fixed;inset:0;z-index:40;background:radial-gradient(ellipse at 50% 0%,#2b2725,#171514 70%);display:flex;flex-direction:column;gap:6px;
    padding:8px 8px calc(8px + env(safe-area-inset-bottom));overflow:hidden}
  #pa-game>*{width:100%;max-width:760px;margin-inline:auto}
  .pa-felt{flex:1;min-height:0;position:relative;border-radius:30px;border:5px solid #d9dde0;box-shadow:0 0 0 3px #2e2e2e,inset 0 0 50px rgba(0,0,0,.28);
    background:radial-gradient(ellipse at 50% 45%,#3cb54e,#22903a 72%,#1b7a30);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:10px 10px 12px}
  html[data-felt=blue] .pa-felt{background:radial-gradient(ellipse at 50% 45%,#3d7fd0,#245fae 72%,#1d4f93)}
  html[data-felt=red] .pa-felt{background:radial-gradient(ellipse at 50% 45%,#a8323e,#86202c 72%,#6f1823)}
  html[data-felt=night] .pa-felt{background:radial-gradient(ellipse at 50% 45%,#34405a,#222b3f 72%,#1a2132)}
  #pa-game .kk-seat{position:relative;z-index:2}
  #pa-game .kk-ring{position:relative;z-index:1}
  #pa-game .kk-nm{background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:1px 9px}
  .pa-oppwrap{display:flex;align-items:center;gap:14px;padding-top:26px}
  .pa-took{min-width:64px;text-align:center;font-size:13px;font-weight:800;color:#e9f5ec;background:rgba(0,0,0,.25);border-radius:999px;padding:4px 10px;opacity:.55;transition:opacity .3s,transform .3s}
  .pa-took.has{opacity:1}
  .pa-mid{display:flex;align-items:center;justify-content:center;gap:28px;width:100%}
  #pa-deck{position:relative;width:52px;height:74px}
  .pa-stack{position:relative;width:52px;height:74px}
  .pa-stack .kk-card{position:absolute;top:0;left:0;width:52px;height:74px}
  .pa-stack .kk-card:nth-child(2){left:-3px;top:-2px}.pa-stack .kk-card:nth-child(3){left:-6px;top:-4px}
  #pa-pile{position:relative;width:128px;height:150px;border-radius:18px;transition:box-shadow .2s,background .2s}
  #pa-pile:empty{background:rgba(255,255,255,.08);border:2px dashed rgba(255,255,255,.25)}
  #pa-pile.drop{background:rgba(255,224,102,.18);box-shadow:0 0 0 3px #ffe066,0 0 22px rgba(255,224,102,.6)}
  #pa-pile .kk-cnt{z-index:20}
  .pa-pc{position:absolute;left:calc(50% - 39px);top:calc(50% - 56px)}
  .pa-pc.top .kk-card{box-shadow:0 0 0 2px rgba(255,255,255,.9),0 6px 14px rgba(0,0,0,.45)}
  .kk-card.pa-big{--cw:78px;width:78px;height:112px;border-radius:9px;box-shadow:0 2px 6px rgba(0,0,0,.45);border:1px solid #d8d2c4}
  .kk-card.pa-big span{font-size:32px;top:3px;left:6px;letter-spacing:-1px}
  .kk-card.pa-big b{font-size:23px;top:36px;left:7px}
  .kk-card.pa-big em{font-size:46px;bottom:3px;right:6px}
  .kk-card.pa-big.back{border:4px solid #fffdf6}
  #pa-tip{min-height:0}
  #pa-hand{display:flex;justify-content:center;gap:10px;padding:18px 0 4px;flex:none;touch-action:none;direction:ltr;min-height:136px}
  #pa-hand .kk-card{position:relative;transition:transform .22s cubic-bezier(.3,1.4,.5,1),box-shadow .2s,filter .2s;filter:brightness(.88)}
  #pa-hand .kk-card.can{filter:none}
  @media (hover:hover){ #pa-hand .kk-card.can:not(.sel):not(.drag):hover{transform:translateY(-8px)} }
  #pa-hand .kk-card.sel{transform:translateY(-20px);box-shadow:0 0 0 3px var(--sun),0 10px 16px rgba(0,0,0,.45)}
  #pa-hand .kk-card.drag{transition:none;z-index:50;box-shadow:0 16px 28px rgba(0,0,0,.55);cursor:grabbing}
  #pa-game .kk-bottom .kk-main{font-size:18px}
  #pa-game .kk-main.hot{background:linear-gradient(#ffe066,#f5a300);color:#3a2600;animation:kkPulse 1s ease-in-out infinite}
  #pa-game #pa-myseat .kk-seat{flex-direction:column;width:auto;gap:2px}
  #pa-game #pa-myseat .kk-ring{width:52px;height:52px}
  #pa-game #pa-myseat .kk-nm{font-size:11px}
  #pa-game .kk-emo{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);width:min(94vw,440px);z-index:60;box-shadow:0 8px 24px rgba(0,0,0,.5)}
  #pa-toast{position:fixed;left:50%;top:22%;transform:translateX(-50%) translateY(30px);background:#111;color:#fff;border:1px solid var(--line);border-radius:12px;
    padding:10px 14px;font-size:14px;opacity:0;transition:.25s;z-index:60;max-width:90vw;text-align:center;pointer-events:none}
  #pa-toast.on{opacity:1;transform:translateX(-50%)}
  #pa-over{position:fixed;inset:0;background:rgba(5,10,8,.95);z-index:55;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;gap:10px}
  #pa-over .btn{max-width:360px}
  #pa-over .kk-score td:not(:first-child),#pa-over .kk-score th:not(:first-child){text-align:center}
  .pa-setup .rounds{display:flex;gap:8px}
  .pa-setup .rounds button{flex:1;padding:12px;background:transparent;border:2px solid var(--line);color:var(--muted)}
  .pa-setup .rounds button.on{background:#b2452f;border-color:#b2452f;color:#fff}
  @media (max-width:380px){ .kk-card.pa-big{--cw:66px;width:66px;height:96px} .kk-card.pa-big span{font-size:27px} .kk-card.pa-big b{font-size:19px;top:31px} .kk-card.pa-big em{font-size:38px} .pa-pc{left:calc(50% - 33px);top:calc(50% - 48px)} #pa-hand{min-height:118px} }
  @media (max-height:680px){ .kk-card.pa-big{width:62px;height:90px} .kk-card.pa-big span{font-size:25px} .kk-card.pa-big b{font-size:18px;top:29px} .kk-card.pa-big em{font-size:34px} .pa-pc{left:calc(50% - 31px);top:calc(50% - 45px)} #pa-pile{height:120px} #pa-hand{min-height:110px;padding-top:14px} .pa-oppwrap{padding-top:18px} }
  @media (orientation:landscape) and (max-height:620px){
    #pa-game{display:grid;grid-template-columns:1fr 150px;grid-template-rows:auto 1fr auto;grid-template-areas:"top top" "felt side" "hand hand";gap:4px}
    #pa-game>*{max-width:none}
    #pa-game .kk-top{grid-area:top} .pa-felt{grid-area:felt;flex-direction:row;padding:8px 14px} #pa-hand{grid-area:hand;min-height:0;padding-top:8px}
    #pa-game .kk-bottom{grid-area:side;flex-direction:column;justify-content:center;border-radius:14px;padding:6px;gap:6px}
    #pa-game .kk-bottom .kk-main{flex:none;width:100%;height:46px;font-size:16px}
    .pa-oppwrap{padding-top:0;flex-direction:column}
  }`;
  document.head.appendChild(css);

  const sec = document.createElement("section");
  sec.className = "screen"; sec.id = "s-pasra";
  sec.innerHTML = `
    <div id="pa-setup" class="pa-setup">
      <button class="back-link" id="pa-back0"></button>
      <h1 style="margin:6px 0">🎴 <span id="pa-title"></span></h1>
      <div class="card"><p class="kk-how" id="pa-how"></p></div>
      <p class="mini-lbl" id="pa-tlbl"></p>
      <div class="rounds" id="pa-targets">${TARGETS.map(n => `<button data-n="${n}">${n}</button>`).join("")}</div>
      <button class="btn primary" id="pa-start" style="margin-top:14px"></button>
      <div class="card" style="margin-top:16px">
        <h3 id="pa-onl-title"></h3>
        <input class="kk-in" id="pa-name" maxlength="14" autocomplete="off">
        <div class="kk-row" style="margin-top:8px"><button class="btn kk-b" id="pa-quick" style="background:#2c4d7a"></button><button class="btn kk-b" id="pa-create" style="background:#3d5a3a"></button></div>
        <div class="kk-row" style="margin-top:8px"><input class="kk-in" id="pa-code" maxlength="4" autocomplete="off" style="flex:1;text-transform:uppercase"><button class="btn ghost kk-b" id="pa-join" style="flex:1"></button></div>
      </div>
    </div>
    <div id="pa-lobby" class="pa-setup" style="display:none">
      <h1 style="margin:6px 0" id="pa-lb-title"></h1>
      <p class="sub" id="pa-lb-share"></p>
      <div class="card" id="pa-lb-seats"></div>
      <div class="rounds" id="pa-lb-targets" style="margin-top:10px">${TARGETS.map(n => `<button data-n="${n}">${n}</button>`).join("")}</div>
      <p class="level-info" id="pa-lb-wait"></p>
      <button class="btn primary" id="pa-lb-start"></button>
      <button class="btn ghost" id="pa-lb-leave" style="margin-top:8px"></button>
    </div>
    <div id="pa-game" style="display:none">
      <div class="kk-top"><button class="kk-x" id="pa-quit" aria-label="Back">✕</button><span class="kk-pill" id="pa-score"></span><span class="grow"></span><button class="kk-x kk-radio" id="pa-radio" aria-label="Radio">📻</button></div>
      <div class="pa-felt">
        <div class="pa-oppwrap"><div id="pa-opp"></div><div class="pa-took" id="pa-opptook"></div></div>
        <div class="pa-mid"><div id="pa-deck"></div><div id="pa-pile"></div></div>
        <div id="pa-tip" class="kk-tip"></div>
        <div class="pa-took" id="pa-mytook"></div>
      </div>
      <div id="pa-hand"></div>
      <div class="kk-bottom">
        <div id="pa-myseat"></div>
        <button class="kk-emo-btn" id="pa-emo-btn" aria-label="Emotes">💬</button>
        <button class="kk-main" id="pa-play" disabled></button>
      </div>
      <div class="kk-emo" id="pa-emo" style="display:none"></div>
    </div>
    <div id="pa-over" style="display:none"></div>
    <div id="pa-toast"></div>`;
  const home = $("s-home"); home.parentNode.insertBefore(sec, home.nextSibling);
  K.register("s-pasra");

  function labels(){
    $("pa-back0").textContent = tt("back"); $("pa-title").textContent = tt("title"); $("pa-how").innerHTML = tt("howText");
    $("pa-tlbl").textContent = tt("target"); $("pa-start").textContent = tt("start");
    $("pa-onl-title").textContent = tt("online"); $("pa-name").placeholder = tt("namePh"); $("pa-code").placeholder = tt("codePh");
    $("pa-quick").textContent = tt("quick"); $("pa-create").textContent = tt("create"); $("pa-join").textContent = tt("joinBtn");
    $("pa-lb-start").textContent = tt("startNow"); $("pa-lb-leave").textContent = tt("leave"); if (ON.v && ON.v.phase === "lobby") showLobby(ON.v);
    $("pa-radio").title = tt("radio");
    document.querySelectorAll("#pa-targets button").forEach(b => b.classList.toggle("on", +b.dataset.n === target));
    if (G) renderNow();
  }
  D.langCbs.push(labels); labels();
  document.querySelectorAll("#pa-targets button").forEach(b => b.onclick = () => { target = +b.dataset.n; try { localStorage.setItem("wsi-pa-target", target); } catch(_){} D.sfx.click(); labels(); });
  function part(w){ $("pa-setup").style.display = w === "setup" ? "" : "none"; $("pa-lobby").style.display = w === "lobby" ? "" : "none"; $("pa-game").style.display = w === "game" ? "flex" : "none"; }
  const showGame = on => part(on ? "game" : "setup");
  try { $("pa-name").value = localStorage.getItem("wsi-name") || ""; } catch(_){}
  $("pa-quick").onclick = () => onlineGo("quick");
  $("pa-create").onclick = () => onlineGo("create");
  $("pa-join").onclick = () => { const c = ($("pa-code").value || "").trim().toUpperCase(); if (c.length !== 4){ K.toast("pa-toast", tt("noroom")); return; } onlineGo("join", { code:c }); };
  $("pa-lb-start").onclick = () => { D.sfx.click(); api("start", { id:ON.id }); };
  $("pa-lb-leave").onclick = () => { D.sfx.click(); onlineLeave(); G = null; part("setup"); };
  document.querySelectorAll("#pa-lb-targets button").forEach(b => b.onclick = () => { D.sfx.click(); api("settings", { id:ON.id, target:+b.dataset.n }); });
  $("pa-start").onclick = () => { try { D.sfx.click(); } catch(_){} showGame(true); try { newGame(); } catch (e){ G = null; showGame(false); if (window.__report) window.__report("pasra.js start: " + (e && (e.stack || e.message) || e)); alert("⚠️ " + (e && e.message || e)); } };
  function quit(){ if (ON.id) onlineLeave(); G = null; $("pa-over").style.display = "none"; $("pa-emo").style.display = "none"; showGame(false); D.show("s-home"); }
  $("pa-quit").onclick = () => { D.sfx.click(); quit(); };
  $("pa-back0").onclick = () => { D.sfx.click(); D.show("s-home"); };
  $("pa-play").onclick = () => { if (!G || G.sel == null) return; play(0, G.players[0].hand.find(c => c.id === G.sel)); };
  $("pa-radio").onclick = () => { if (D.radio) D.radio.open(); };
  $("pa-emo-btn").onclick = () => { const el = $("pa-emo"); if (el.style.display === "none"){ K.emotePanel(el, k => { K.bubble("pa-bub-0", k); if (G && G.online) api("say", { id:ON.id, k }); else if (G && Math.random() < 0.5) K.botReact("pa", 1, "good"); }); el.style.display = ""; } else el.style.display = "none"; };
  addEventListener("resize", () => { if (G) renderNow(); });

  // open Pasra from the home page / Games page
  const card = $("t-pasra");
  if (card){ card.disabled = false; card.onclick = () => { D.show("s-pasra"); window.scrollTo(0, 0); if (G) return render(); if (ON.id) return;
    showGame(false);
    // back after a reload: rejoin the online table you were at
    let s = null; try { s = JSON.parse(sessionStorage.getItem("wsi-pa") || "null"); } catch(_){}
    if (s && s.id) api("join", { code:s.code, id:s.id }).then(r => { if (r && r.id === s.id) connect(s.id, s.code); else try { sessionStorage.removeItem("wsi-pa"); } catch(_){} }); }; }
  if (D.isOwner) window.__pasra = { get G(){ return G; }, get ON(){ return ON; }, choose, play };
})();
