// TARNEEB – 4 players, you + partner (opposite) against two others. Rules: games/tarneeb-rules.js (tested).
// Bots fill the three other seats automatically. Hand stays sorted by suit (trump first) – Tarneeb hands are not rearranged by hand.
// Play a card: tap it twice, double-tap it, or drag it onto the table. Only legal cards can be played.
(function(){
  const D = window.DILAN, K = D && D.table, T = window.TARNEEB; if (!K || !T) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ title:"Tarneeb", back:"‹ All games", target:"Play to", start:"▶ Play", botsFill:"Bots take the empty seats.",
      howText:"Four players, two teams – your partner sits opposite you. Everyone gets 13 cards.<br><b>Bid</b> how many tricks your team will take (7–13), or pass. The highest bidder picks the <b>trump suit (Tarneeb)</b> and leads.<br>You must <b>follow suit</b> if you can. The highest trump wins the trick, otherwise the highest card of the suit led.<br><b>Bid made:</b> your team scores the tricks it took (all 13 = 16; bid 13 and made = 26). <b>Bid failed:</b> you lose your bid (bid 13 failed = −16) and the other team scores its tricks.",
      you:"You", partner:"partner", bidTurn:"Your bid – how many tricks will your team take?", pass:"Pass", bidding:"{n} is bidding…", allPass:"Everyone passed – new deal",
      pickTrump:"You won the bid – choose the trump suit", declare:"{n} bid {b} – trump {s}", youDeclare:"You bid {b} – trump {s}",
      yourTurn:"Your turn – play a card", waitTurn:"{n} is playing…", mustFollow:"You must follow suit {s}", tapAgain:"Tap again to play it", took:"{n} took the trick", tookMe:"You took the trick",
      us:"Us", them:"Them", tricks:"Tricks", hand:"Hand {n}", bidLine:"{t} bid {b}", made:"Bid made ✅", failed:"Bid failed ❌", pts:"Points", total:"Total",
      nextHand:"Next hand", gameOver:"Game over", youWin:"Your team wins Tarneeb! 🏆", theyWin:"The other team wins Tarneeb", again:"Play again", coins:"🪙 +{n} coins", goal:"to {n}", radio:"Radio" },
    kmr:{ title:"Tarnîb", back:"‹ Hemû lîstik", target:"Heta", start:"▶ Bilîze", botsFill:"Bot li cihên vala rûdinin.",
      howText:"Çar lîstikvan, du kom – hevpişkê te li hember te rûdine. Her kes 13 qertan digire.<br><b>Bibêje</b> koma te dê çend lef bigire (7–13), an derbas bibe. Yê herî bilind <b>rengê hokmê (Tarnîb)</b> hildibijêre û dest pê dike.<br>Heke hebe divê <b>heman rengî</b> bavêjî. Hokma herî bilind lefê digire, wekî din qerta herî bilind a rengê destpêkê.<br><b>Soz hat cih:</b> koma te lefên xwe digire (hemû 13 = 16; 13 got û anî = 26). <b>Soz neçû cih:</b> tu soza xwe winda dikî (13 got û neanî = −16) û koma din lefên xwe digire.",
      you:"Tu", partner:"hevpişk", bidTurn:"Dora te ye – koma te dê çend lef bigire?", pass:"Derbas", bidding:"{n} soz dide…", allPass:"Her kes derbas bû – belavkirina nû",
      pickTrump:"Te soz bir – rengê hokmê hilbijêre", declare:"{n} {b} got – hokm {s}", youDeclare:"Te {b} got – hokm {s}",
      yourTurn:"Dora te ye – qertekê bavêje", waitTurn:"{n} dilîze…", mustFollow:"Divê tu rengê {s} bavêjî", tapAgain:"Dîsa bitikîne da ku bavêjî", took:"{n} lef girt", tookMe:"Te lef girt",
      us:"Em", them:"Ew", tricks:"Lef", hand:"Dest {n}", bidLine:"{t} {b} got", made:"Soz hat cih ✅", failed:"Soz neçû cih ❌", pts:"Xal", total:"Giştî",
      nextHand:"Destê din", gameOver:"Lîstik qediya", youWin:"Koma te Tarnîb qezenc kir! 🏆", theyWin:"Koma din Tarnîb qezenc kir", again:"Dîsa bilîze", coins:"🪙 +{n} pere", goal:"heta {n}", radio:"Radyo" },
    ckb:{ title:"تەرنیب", back:"› هەموو یارییەکان", target:"تا", start:"▶ یاری بکە", botsFill:"بۆتەکان شوێنە بەتاڵەکان پڕ دەکەنەوە.",
      howText:"چوار یاریزان، دوو تیم – هاوبەشەکەت بەرامبەرت دادەنیشێت. هەر کەس 13 کاغەز وەردەگرێت.<br><b>بڵێ</b> تیمەکەت چەند دەست دەبات (7–13)، یان تێپەڕە. بەرزترین کەس <b>جۆری حوکم (تەرنیب)</b> هەڵدەبژێرێت و دەست پێدەکات.<br>ئەگەر هەتبێت دەبێت <b>هەمان جۆر</b> دابنێیت. بەرزترین حوکم دەستەکە دەبات، ئەگەرنا بەرزترین کاغەزی جۆری یەکەم.<br><b>بەڵێن جێبەجێ بوو:</b> تیمەکەت دەستەکانی خۆی دەبات (هەموو 13 = 16؛ 13 گوت و بردی = 26). <b>بەڵێن نەچووە سەر:</b> بەڵێنەکەت لێ کەم دەکرێتەوە (13 گوت و نەیبرد = −16) و تیمەکەی تر دەستەکانی خۆی دەبات.",
      you:"تۆ", partner:"هاوبەش", bidTurn:"نۆرەی تۆیە – تیمەکەت چەند دەست دەبات؟", pass:"تێپەڕ", bidding:"{n} بەڵێن دەدات…", allPass:"هەموو تێپەڕین – دابەشکردنی نوێ",
      pickTrump:"بەڵێنەکەت برد – جۆری حوکم هەڵبژێرە", declare:"{n} {b} ی گوت – حوکم {s}", youDeclare:"{b} ت گوت – حوکم {s}",
      yourTurn:"نۆرەی تۆیە – کاغەزێک دابنێ", waitTurn:"{n} یاری دەکات…", mustFollow:"دەبێت جۆری {s} دابنێیت", tapAgain:"دووبارە کرتەی لێ بکە بۆ دانانی", took:"{n} دەستەکەی برد", tookMe:"دەستەکەت برد",
      us:"ئێمە", them:"ئەوان", tricks:"دەست", hand:"گەڕی {n}", bidLine:"{t} {b} ی گوت", made:"بەڵێن جێبەجێ بوو ✅", failed:"بەڵێن نەچووە سەر ❌", pts:"خاڵ", total:"کۆ",
      nextHand:"گەڕی دواتر", gameOver:"یاری تەواو بوو", youWin:"تیمەکەت تەرنیبی بردەوە! 🏆", theyWin:"تیمەکەی تر تەرنیبی بردەوە", again:"دووبارە یاری بکە", coins:"🪙 +{n} پارە", goal:"تا {n}", radio:"ڕادیۆ" }
  };
  Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => { if (o.tarneeb) TXT[l] = o.tarneeb; });
  const tt = (k, v = {}) => { const s = (TXT[D.getLang()] || TXT.en)[k] ?? TXT.en[k]; if (s == null) return D.kkT ? D.kkT(k, v) : k; return String(s).replace(/\{(\w)\}/g, (_, x) => v[x] ?? ""); };
  const SUIT = s => `<span class="tn-suit ${K.RED[s] ? "red" : ""}">${K.SUITS[s]}</span>`;
  const TURN_SEC = 30, POS = ["me", "right", "top", "left"];
  let target = 41; try { const v = +localStorage.getItem("wsi-tn-target"); if (T.TARGETS.includes(v)) target = v; } catch(_){}
  let G = null;

  // ---------------- game flow ----------------
  function newGame(){
    const bots = []; for (let k = 0; k < 3; k++) bots.push(K.botPlayer(bots.map(b => b.name)));
    G = { players:[K.mePlayer(tt("you"))].concat(bots), scores:[0, 0], target, dealer:Math.random()*4|0, hand:0, over:false };
    newHand();
  }
  function newHand(){
    G.hand++; G.dealer = (G.dealer + 1) % 4;
    G.hands = T.deal(D.shuffle); G.B = T.newBidding(G.dealer); G.bids = [null, null, null, null];
    G.phase = "bid"; G.trump = null; G.high = null; G.trick = []; G.tricks = [0, 0]; G.seen = new Set(); G.sel = null; G.busy = false; G.last = null;
    G.dealT = performance.now(); render();
    // riffle the deck, then deal: the others get card backs, your real cards fly in and turn face-up
    const deck = $("tn-deck"), r = K.riffle(deck);
    K.deal(deck, [1, 2, 3].map(seatEl), 3, r);
    const t = K.dealInto(deck, [...document.querySelectorAll("#tn-hand .kk-card")], { delay:r, step:32 });
    G.dealT = performance.now() + Math.max(0, t - 700);
    const h = G.hand; setTimeout(() => G && G.hand === h && step(), Math.max(900, t + 150));
  }
  const seatEl = i => i === 0 ? $("tn-hand") : document.querySelector(`#tn-game .tn-seat[data-s="${i}"] .kk-ring`);
  function step(){
    if (!G || G.over) return;
    if (G.online){ render(); return; }
    G.turnStart = performance.now(); G.nudged = false; render();
    const my = G.seq = (G.seq || 0) + 1, live = () => G && G.seq === my;     // a newer step cancels older bot timers
    if (G.phase === "bid" && G.B.turn !== 0) setTimeout(() => live() && G.phase === "bid" && onBid(G.B.turn, T.botBid(G.hands[G.B.turn], G.B)), 650 + Math.random()*500);
    if (G.phase === "trump" && G.high.seat !== 0) setTimeout(() => live() && G.phase === "trump" && setTrump(T.botTrump(G.hands[G.high.seat])), 700);
    if (G.phase === "play" && G.turn !== 0 && !G.busy) setTimeout(() => live() && G.phase === "play" && G.turn !== 0 && !G.busy && play(G.turn, T.botPlay(G.hands[G.turn], G.trick, G.trump, G.turn, G.seen)), 600 + Math.random()*500);
  }
  function onBid(seat, n){
    if (G && G.online){ if (seat === 0 && G.phase === "bid" && G.B.turn === 0) act({ a:"bid", n }); return; }
    if (!G || G.phase !== "bid" || !T.bid(G.B, seat, n)) return;
    G.bids[seat] = n || "pass";
    K.bubble("tn-bub-" + seat, n ? String(n) : tt("pass"));
    try { D.sfx.click(); } catch(_){}
    if (!G.B.done) return step();
    if (G.B.allPass){ K.toast("tn-toast", tt("allPass")); render(); G.seq++; const h = G.hand; return setTimeout(() => G && G.hand === h && newHand(), 1400); }
    G.high = G.B.high; G.phase = "trump"; step();
  }
  function setTrump(s){
    if (G && G.online){ if (G.phase === "trump" && G.high && G.high.seat === 0) act({ a:"trump", s }); return; }
    if (!G || G.phase !== "trump") return;
    G.trump = s; G.hands = G.hands.map(h => T.sortHand(h, s));
    const P = G.players[G.high.seat];
    K.toast("tn-toast", G.high.seat === 0 ? stripTags(tt("youDeclare", { b:G.high.n, s:K.SUITS[s] })) : stripTags(tt("declare", { n:P.name, b:G.high.n, s:K.SUITS[s] })));
    G.phase = "play"; G.turn = G.high.seat; step();
  }
  const stripTags = s => s.replace(/<[^>]+>/g, "");
  function play(seat, card){
    if (!G || G.phase !== "play" || G.turn !== seat || G.busy || !card) return false;
    if (!T.isLegal(G.hands[seat], G.trick, card)){
      if (seat === 0){ K.toast("tn-toast", tt("mustFollow", { s:K.SUITS[G.trick[0].card.s] })); try { D.beep(false); } catch(_){}
        K.wobble(document.querySelector(`#tn-hand .kk-card[data-id="${card.id}"]`)); }
      return false;
    }
    if (G.online){ if (seat !== 0) return false; G.busy = true; G.sel = null; act({ a:"play", card:card.id }); return true; }
    G.hands[seat] = G.hands[seat].filter(c => c.id !== card.id); G.trick.push({ seat, card }); G.sel = null;
    try { D.sfx.click(); } catch(_){}
    if (G.trick.length < 4){ G.turn = (seat + 1) % 4; step(); return true; }
    G.busy = true; render();
    setTimeout(() => collect(), K.still() ? 300 : 1000);
    return true;
  }
  function collect(){
    if (!G) return;
    const w = G.trick[T.winner(G.trick, G.trump)].seat;
    G.tricks[T.team(w)]++; G.trick.forEach(p => G.seen.add(p.card.id));
    const to = seatEl(w === 0 ? -1 : w) || $("tn-myseat");
    K.gather(K.cardsOf("#tn-trick .kk-card"), (w === 0 ? $("tn-myseat") : to).getBoundingClientRect());
    K.toast("tn-toast", w === 0 ? tt("tookMe") : tt("took", { n:G.players[w].name }));
    setTimeout(() => G && K.scorePop(w === 0 ? $("tn-myseat") : seatEl(w), "+1", T.team(w) === 0 ? "good" : "info"), 420);
    if (T.team(w) === 0 && w !== 0 && Math.random() < 0.15) K.botReact("tn", w, "good");
    G.last = G.trick; G.trick = []; G.busy = false; G.turn = w;
    if (G.hands.every(h => !h.length)) return endHand();
    step();
  }
  function endHand(){
    const res = T.handScore(G.high, G.tricks); G.scores[0] += res.pts[0]; G.scores[1] += res.pts[1];
    const win = T.gameWinner(G.scores, G.target);
    render();
    showHandResult({ pts:res.pts, made:res.made, high:G.high, trump:G.trump, tricks:G.tricks.slice(), scores:G.scores.slice(), over:win >= 0, winner:win, handNo:G.hand });
  }
  // r: { pts, tricks, scores (all [us, them]), made, high:{ seat, n }, trump, over, winner (0 us / 1 them / -1), handNo }
  function showHandResult(r){
    G.phase = "over";
    const first = G.shownHand !== r.handNo; G.shownHand = r.handNo;
    const bt = T.team(r.high.seat), usWon = r.pts[0] > r.pts[1];
    if (first){
      if (D.event) D.event("tnHand", { won:usWon });
      if (r.over){ G.over = true; G.coins = r.winner === 0 ? 40 : 10; D.addCoins(G.coins); if (D.event) D.event("tnGame", { won:r.winner === 0, online:!!G.online });
        if (r.winner === 0){ try { D.sfx.fanfare(); } catch(_){} setTimeout(() => { try { D.confettiShower(); } catch(_){} }, 200); } else try { D.beep(false); } catch(_){} }
      else try { D.beep(usWon); } catch(_){}
      // the hand's points float up from each player first, then the results screen
      const sg = n => (n > 0 ? "+" : "") + n; [0, 1, 2, 3].forEach(s2 => K.scorePop(s2 === 0 ? $("tn-myseat") : seatEl(s2), sg(r.pts[T.team(s2)])));
    }
    let html = `<div class="kk-big">${r.over ? tt("gameOver") : tt("hand", { n:r.handNo })}</div>`;
    if (r.over) html += `<div class="kk-big" style="font-size:22px">${r.winner === 0 ? tt("youWin") : tt("theyWin")}</div>`;
    html += `<div class="kk-kind">${tt("bidLine", { t:tt(bt === 0 ? "us" : "them"), b:r.high.n })} ${SUIT(r.trump)} · ${r.made ? tt("made") : tt("failed")}</div>
      <table class="kk-score"><tr><th></th><th>${tt("us")}</th><th>${tt("them")}</th></tr>
      <tr><td>${tt("tricks")}</td><td>${r.tricks[0]}</td><td>${r.tricks[1]}</td></tr>
      <tr><td>${tt("pts")}</td><td>${signed(r.pts[0])}</td><td>${signed(r.pts[1])}</td></tr>
      <tr class="me"><td><b>${tt("total")}</b> <small>${tt("goal", { n:G.target })}</small></td><td><b>${r.scores[0]}</b></td><td><b>${r.scores[1]}</b></td></tr></table>`;
    if (r.over){
      html += `<p class="kk-coins">${tt("coins", { n:G.coins || 0 })}</p>`;
      html += G.online ? (ON.v && ON.v.host ? `<button class="btn primary" id="tn-again">${tt("again")}</button>` : `<p class="level-info">${tt("waitHost")}</p>`) + `<button class="btn ghost" id="tn-home" style="margin-top:8px">${tt("leave")}</button>`
                       : `<button class="btn primary" id="tn-again">${tt("again")}</button><button class="btn ghost" id="tn-home" style="margin-top:8px">${tt("back")}</button>`;
    } else html += G.online ? `<p class="level-info" id="tn-nextin"></p>` : `<button class="btn primary" id="tn-next">${tt("nextHand")}</button>`;
    const showIt = () => {
      if (!G) return;
      $("tn-over").innerHTML = html; $("tn-over").style.display = "";
      const nx = $("tn-next"); if (nx) nx.onclick = () => { $("tn-over").style.display = "none"; newHand(); };
      const ag = $("tn-again"); if (ag) ag.onclick = () => { $("tn-over").style.display = "none"; if (G.online) api("again", { id:ON.id }); else newGame(); };
      const hm = $("tn-home"); if (hm) hm.onclick = () => { $("tn-over").style.display = "none"; quit(); };
    };
    if (first && !K.still()) setTimeout(showIt, 1500); else showIt();
  }
  // ---------------- online tables (the server deals, checks every move and keeps the score) ----------------
  const ON = { id:null, code:null, es:null, v:null, skew:0, lastEv:0, lastDeal:-1, looks:{} };
  async function api(path, body){
    try { const r = await fetch("/tn/" + path, { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify(body) }); return await r.json(); }
    catch(_){ return { error:"no" }; }
  }
  function onlineReset(){ if (ON.es) ON.es.close(); Object.assign(ON, { id:null, code:null, es:null, v:null, lastEv:0, lastDeal:-1 }); }
  function myName(){ const v = ($("tn-name").value || "").trim(); if (v) try { localStorage.setItem("wsi-name", v); } catch(_){} return v; }
  async function onlineGo(path, extra){
    const name = myName(); if (!name){ K.toast("tn-toast", tt("needName")); $("tn-name").focus(); return; }
    try { D.sfxCtx(); } catch(_){}
    const r = await api(path, Object.assign({ name, look:D.myLookRaw(), lvl:D.level ? D.level() : 1, target }, extra || {}));
    if (r.error || !r.id){ K.toast("tn-toast", tt(r.error === "full" ? "full" : "noroom")); return; }
    connect(r.id, r.code);
  }
  function connect(id, code){
    onlineReset(); G = null; ON.id = id; ON.code = code;
    try { sessionStorage.setItem("wsi-tn", JSON.stringify({ id, code })); } catch(_){}
    ON.es = new EventSource("/tn/events?id=" + encodeURIComponent(id));
    ON.es.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch(_){ return; } if (m.now) ON.skew = m.now - Date.now(); if (m.t === "tn") onView(m); else if (m.t === "say") onSay(m); };
    ON.es.onerror = () => {};
  }
  function onlineLeave(){ if (ON.id) api("leave", { id:ON.id }); onlineReset(); try { sessionStorage.removeItem("wsi-tn"); } catch(_){} }
  async function act(body){
    const r = await api("act", Object.assign({ id:ON.id }, body));
    if (r.error){ if (G){ G.busy = false; renderNow(); } K.toast("tn-toast", tt(r.error === "mustFollow" ? "notYourTurn" : r.error === "gone" ? "gone" : "notYourTurn")); try { D.beep(false); } catch(_){} }
    return r;
  }
  function onSay(m){ if (!ON.v || m.seat === ON.v.me) return; K.bubble("tn-bub-" + ((m.seat - ON.v.me + 4) % 4), m.k); }
  const lookOf = s => s.look ? D.lookToChar(s.look) : (ON.looks[s.name] = ON.looks[s.name] || D.randomLook());
  function dealFx(){
    G.dealT = performance.now(); render();
    const deck = $("tn-deck"), r = K.riffle(deck);
    K.deal(deck, [1, 2, 3].map(seatEl), 3, r);
    const t = K.dealInto(deck, [...document.querySelectorAll("#tn-hand .kk-card")], { delay:r, step:32 });
    G.dealT = performance.now() + Math.max(0, t - 700);
  }
  function onView(v){
    const prev = ON.v, prevG = G; ON.v = v;
    if (v.phase === "lobby"){ G = null; $("tn-over").style.display = "none"; part("lobby"); return showLobby(v); }
    part("game");
    const me = v.me, S = v.seats, myTeam = T.team(me), rot = s => s == null || s < 0 ? -1 : (s - me + 4) % 4;
    const order = [0, 1, 2, 3].map(k => (k + me) % 4);                    // my seat first, then counter-clockwise
    const tm = a => [a[myTeam], a[1 - myTeam]];                            // [our team, their team]
    const pl = abs => ({ name:abs === me ? tt("you") : S[abs].name + (S[abs].away ? " 💤" : ""), me:abs === me, look:abs === me ? D.myLook() : lookOf(S[abs]),
      key:abs === me ? "me:" + JSON.stringify(D.myLookRaw()) : "tn:" + S[abs].name, lvl:abs === me && D.level ? D.level() : S[abs].lvl });
    const ev = v.ev || { n:0 }, newEv = !!prev && ev.n > ON.lastEv; ON.lastEv = ev.n;
    const trickCards = newEv && ev.kind === "trick" ? K.cardsOf("#tn-trick .kk-card") : null;
    const same = prevG && prevG.online && prevG.hand === v.hand, highNow = v.high ? { seat:rot(v.high.seat), n:v.high.n } : null;
    G = { online:true, target:v.target, hand:v.hand, players:order.map(pl), scores:tm(v.scores), dealer:rot(v.dealer),
      hands:order.map(abs => abs === me ? v.cards : new Array(v.counts[abs]).fill(0)),
      B:{ turn:rot(v.bidTurn), high:highNow, passed:order.map(abs => v.bids[abs] === "pass"), done:v.stage !== "bid" },
      bids:order.map(abs => v.bids[abs]), phase:v.phase === "play" ? v.stage : "over", high:v.stage === "bid" ? null : highNow, trump:v.trump,
      trick:v.trick.map(p => ({ seat:rot(p.seat), card:p.card })), tricks:tm(v.tricks), turn:rot(v.turn), busy:!!v.busy, turnEndsAt:v.turnEndsAt, seen:new Set(),
      sel:same && v.cards.some(c => c.id === prevG.sel) ? prevG.sel : null, shownHand:prevG && prevG.online ? prevG.shownHand : 0, coins:prevG && prevG.coins,
      dealT:prevG && prevG.dealT, over:v.phase === "end" };
    if (v.dealN !== ON.lastDeal){ ON.lastDeal = v.dealN; if (v.phase === "play") dealFx(); else render(); } else render();
    // other players' bids appear as speech bubbles
    if (prev && prev.hand === v.hand) order.forEach((abs, rel) => { if (rel && v.bids[abs] != null && v.bids[abs] !== prev.bids[abs]) K.bubble("tn-bub-" + rel, v.bids[abs] === "pass" ? tt("pass") : String(v.bids[abs])); });
    if (newEv){
      if (ev.kind === "trick"){ const w = rot(ev.seat); if (trickCards) K.gather(trickCards, (w === 0 ? $("tn-myseat") : seatEl(w)).getBoundingClientRect());
        K.toast("tn-toast", w === 0 ? tt("tookMe") : tt("took", { n:G.players[w].name })); setTimeout(() => G && K.scorePop(w === 0 ? $("tn-myseat") : seatEl(w), "+1", T.team(w) === 0 ? "good" : "info"), 420); }
      else if (ev.kind === "allPass") K.toast("tn-toast", tt("allPass"));
      else if (ev.kind === "trump"){ const w = rot(ev.seat); K.toast("tn-toast", stripTags(w === 0 ? tt("youDeclare", { b:G.high.n, s:K.SUITS[ev.s] }) : tt("declare", { n:G.players[w].name, b:G.high.n, s:K.SUITS[ev.s] }))); }
    }
    if (v.result && v.phase !== "play"){
      const r = v.result;
      showHandResult({ pts:tm(r.pts), made:r.made, high:{ seat:rot(r.high.seat), n:r.high.n }, trump:r.trump, tricks:tm(r.tricks), scores:tm(r.scores), over:r.over, winner:r.winner < 0 ? -1 : r.winner === myTeam ? 0 : 1, handNo:r.handNo });
    } else $("tn-over").style.display = "none";
  }
  function showLobby(v){
    $("tn-lb-title").textContent = tt("lobby", { c:v.code });
    $("tn-lb-share").textContent = v.public ? "" : tt("share", { c:v.code });
    $("tn-lb-seats").innerHTML = v.seats.map((s, i) => `<div class="kk-lb-seat">${i % 2 === 0 ? "🔵" : "🔴"} ${s ? (i === v.me ? "⭐ " : "") + D.esc(s.name) : `<span>${D.esc(tt("emptySeat"))}</span>`}</div>`).join("");
    $("tn-lb-targets").style.display = v.host && !v.public ? "" : "none";
    document.querySelectorAll("#tn-lb-targets button").forEach(b => b.classList.toggle("on", +b.dataset.n === v.target));
    $("tn-lb-start").style.display = v.host && !v.public ? "" : "none";
    lobbyTick();
  }
  function lobbyTick(){
    const v = ON.v; if (!v || v.phase !== "lobby") return;
    const left = v.autoStartAt ? Math.max(0, Math.ceil((v.autoStartAt - (Date.now() + ON.skew))/1000)) : 0;
    $("tn-lb-wait").textContent = left ? tt("startsIn", { n:left }) : v.host ? tt("goal", { n:v.target }) : tt("waitHost");
  }

  const signed = n => n > 0 ? "+" + n : String(n);

  // ---------------- drawing ----------------
  function render(){
    if (!G || !document.querySelector("#s-tarneeb.on")) return;
    const before = K.snap("#tn-game .kk-card[data-id]");
    const seatRects = [1, 2, 3].map(i => { const el = seatEl(i); return el && el.getBoundingClientRect(); });
    renderNow();
    if (performance.now() - (G.dealT || 0) < 700) return;
    document.querySelectorAll("#tn-game .kk-card[data-id]").forEach(el => {
      const was = before.get(el.dataset.id);
      const onTable = !!el.closest("#tn-trick");
      if (was){ const t = K.glide(el, was, 320); if (onTable && t) K.slap(el, t - 40); return; }
      const p = G.trick.find(x => String(x.card.id) === el.dataset.id);
      if (p && p.seat){ const t = K.glide(el, seatRects[p.seat - 1], 380); if (t) K.slap(el, t - 40); }
    });
  }
  function renderNow(){
    const P = G.players, mine = G.phase === "play" && G.turn === 0 && !G.busy;
    const bubbles = [...document.querySelectorAll("#tn-game .kk-bubble.on")].map(e => [e.id, e.textContent]);   // keep speech bubbles through a redraw
    setTimeout(() => bubbles.forEach(([id, t]) => { const e = $(id); if (e && !e.classList.contains("on")){ e.textContent = t; e.classList.add("on"); setTimeout(() => e.classList.remove("on"), 1800); } }), 0);
    $("tn-score").innerHTML = `${tt("us")} <b>${G.scores[0]}</b> · ${tt("them")} <b>${G.scores[1]}</b> <small style="opacity:.7">${tt("goal", { n:G.target })}</small>`;
    $("tn-contract").innerHTML = G.high ? `🎯 ${G.high.n}${G.trump != null ? " " + SUIT(G.trump) : ""} <small>(${tt(T.team(G.high.seat) === 0 ? "us" : "them")})</small>` : "";
    $("tn-contract").style.display = G.high ? "" : "none";
    // other players
    $("tn-seats").innerHTML = [1, 2, 3].map(i => {
      const b = G.bids[i], sub = (G.high && G.high.seat === i ? "🎯 " : "") + (b == null ? "" : b === "pass" ? tt("pass") : b) + (i === 2 ? ` · 🤝` : "");
      const on = (G.phase === "bid" && G.B.turn === i) || (G.phase === "trump" && G.high.seat === i) || (G.phase === "play" && G.turn === i && !G.busy);
      return `<div class="tn-seat ${POS[i]} ${T.team(i) === 0 ? "us" : "them"}" data-s="${i}">${K.seatHTML(Object.assign({}, P[i], { count:G.hands[i].length, sub:D.esc(sub) || "&nbsp;" }), i, { on, prefix:"tn" })}</div>`;
    }).join("");
    const myOn = (G.phase === "bid" && G.B.turn === 0) || (G.phase === "trump" && G.high && G.high.seat === 0) || mine;
    $("tn-myseat").innerHTML = K.seatHTML(Object.assign({}, P[0], { sub:null }), 0, { on:myOn, prefix:"tn" });
    $("tn-tricks").innerHTML = `${tt("tricks")}: <b class="us">${G.tricks[0]}</b> – <b class="them">${G.tricks[1]}</b>`;
    // the trick in the middle
    $("tn-trick").innerHTML = G.trick.map(p => `<div class="tn-slot ${POS[p.seat]}" style="transform:rotate(${K.tiltOf(p.card.id, 7)}deg)">${K.cardHTML(p.card, "tn-c")}</div>`).join("");
    $("tn-deck").style.visibility = G.phase === "bid" && performance.now() - G.dealT < 1100 ? "visible" : "hidden";
    // my hand: always sorted, no gaps – cards slide together when one leaves
    const hand = G.hands[0], ok = mine ? new Set(T.legal(hand, G.trick).map(c => c.id)) : null;
    const W = Math.min($("tn-hand").clientWidth || innerWidth - 16, 900), cw = Math.max(40, Math.min(80, W/5.6, innerHeight*0.15)) * (D.cardScale ? D.cardScale() : 1);
    const stepX = hand.length > 1 ? Math.min(cw*0.66, (W - cw)/(hand.length - 1)) : 0,   // a fixed overlap, centred – the hand never stretches
    x0 = (W - (cw + stepX*(hand.length - 1)))/2;
    $("tn-hand").style.setProperty("--cw", cw + "px"); $("tn-hand").style.height = (cw*1.45 + 22) + "px";
    $("tn-hand").innerHTML = hand.map((c, k) => K.cardHTML(c, "tn-hc" + (G.sel === c.id ? " sel" : "") + (ok && !ok.has(c.id) ? " no" : "") + (ok && ok.has(c.id) ? " can" : ""))
      .replace('class="kk-card', `style="left:${x0 + k*stepX}px;z-index:${k}" class="kk-card`)).join("");
    $("tn-hand").querySelectorAll(".kk-card").forEach(wire);
    // tip + bidding / trump panels
    let tip = "";
    if (G.phase === "bid") tip = G.B.turn === 0 ? tt("bidTurn") : tt("bidding", { n:P[G.B.turn].name });
    else if (G.phase === "trump") tip = G.high.seat === 0 ? tt("pickTrump") : "";
    else if (G.phase === "play") tip = G.busy ? "" : G.turn === 0 ? (G.sel != null ? tt("tapAgain") : tt("yourTurn")) : tt("waitTurn", { n:P[G.turn].name });
    $("tn-tip").textContent = tip;
    const bidOn = G.phase === "bid" && G.B.turn === 0, trumpOn = G.phase === "trump" && G.high.seat === 0;
    $("tn-panel").style.display = bidOn || trumpOn ? "" : "none";
    if (bidOn) $("tn-panel").innerHTML = `<div class="tn-bids">${[7, 8, 9, 10, 11, 12, 13].map(n => `<button data-b="${n}" ${T.canBid(G.B, n) ? "" : "disabled"}>${n}</button>`).join("")}</div><button class="tn-pass" data-b="0">${tt("pass")}</button>`;
    if (trumpOn) $("tn-panel").innerHTML = `<div class="tn-bids tn-trumps">${[0, 1, 3, 2].map(s => `<button data-t="${s}" class="${K.RED[s] ? "red" : ""}">${K.SUITS[s]}<small>${hand.filter(c => c.s === s).length}</small></button>`).join("")}</div>`;
    $("tn-panel").querySelectorAll("[data-b]").forEach(b => b.onclick = () => onBid(0, +b.dataset.b));
    $("tn-panel").querySelectorAll("[data-t]").forEach(b => b.onclick = () => setTrump(+b.dataset.t));
  }
  // tap → pick, tap again / double-tap / drag onto the table → play
  function wire(el){
    const id = +el.dataset.id; let sx = 0, sy = 0, moved = false, lastTap = 0;
    el.onpointerdown = e => {
      const lean = K.dragger();
      if (!G || G.phase !== "play" || G.turn !== 0 || G.busy) return;
      sx = e.clientX; sy = e.clientY; moved = false; try { el.setPointerCapture(e.pointerId); } catch(_){}
      el.onpointermove = ev => {
        const dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!moved && Math.hypot(dx, dy) < 10) return;
        moved = true; el.classList.add("drag"); el.style.transform = lean(dx, dy);
        $("tn-felt").classList.toggle("drop", ev.clientY < $("tn-hand").getBoundingClientRect().top - 10);
      };
    };
    el.onpointerup = ev => {
      el.onpointermove = null; $("tn-felt").classList.remove("drop");
      const card = G && G.hands[0].find(c => c.id === id); if (!card) return;
      if (moved){ el.classList.remove("drag");
        if (ev.clientY < $("tn-hand").getBoundingClientRect().top - 10 && play(0, card)) return;
        return K.springBack(el, () => G && renderNow()); }
      if (G.phase !== "play" || G.turn !== 0 || G.busy) return;
      const now = Date.now();
      if (G.sel === id || now - lastTap < 320){ play(0, card); return; }
      lastTap = now; G.sel = id; try { D.sfx.click(); } catch(_){} renderNow();
    };
    el.onpointercancel = () => { el.onpointermove = null; el.classList.remove("drag"); el.style.transform = ""; };
  }

  // the clock: 30 seconds, then the move is made for you (pass / best suit / a legal card)
  setInterval(() => {
    lobbyTick();
    const ni = $("tn-nextin"); if (ni && ON.v && ON.v.result && ON.v.result.nextAt) ni.textContent = tt("nextIn", { n:Math.max(0, Math.ceil((ON.v.result.nextAt - (Date.now() + ON.skew))/1000)) });
    if (!G || G.over || !document.querySelector("#s-tarneeb.on")) return;
    const myTurn = (G.phase === "bid" && G.B.turn === 0) || (G.phase === "trump" && G.high && G.high.seat === 0) || (G.phase === "play" && G.turn === 0 && !G.busy);
    if (G.online){ K.ring("#tn-game .kk-seat.on .kk-ring", (G.turnEndsAt - (Date.now() + ON.skew))/(TURN_SEC*1000), myTurn, TURN_SEC); return; }
    const left = 1 - (performance.now() - (G.turnStart || 0))/1000/(myTurn ? TURN_SEC : 2.5);
    K.ring("#tn-game .kk-seat.on .kk-ring", left, myTurn, TURN_SEC);
    if (!myTurn) return;
    if (left < 0.25 && !G.nudged){ G.nudged = true; K.botReact("tn", 2, "slow"); }
    if (left > 0) return;
    if (G.phase === "bid") onBid(0, 0);
    else if (G.phase === "trump") setTrump(T.botTrump(G.hands[0]));
    else play(0, T.botPlay(G.hands[0], G.trick, G.trump, 0, G.seen));
  }, 200);

  // ---------------- the screen ----------------
  const css = document.createElement("style");
  css.textContent = `
  #tn-game{position:fixed;inset:0;z-index:40;background:radial-gradient(ellipse at 50% 0%,#2b2725,#171514 70%);display:flex;flex-direction:column;gap:6px;padding:8px 8px calc(8px + env(safe-area-inset-bottom));overflow:hidden}
  #tn-game>*{width:100%;max-width:900px;margin-inline:auto}
  #tn-felt{flex:1;min-height:0;position:relative;border-radius:30px;border:5px solid #d9dde0;box-shadow:0 0 0 3px #2e2e2e,inset 0 0 50px rgba(0,0,0,.28);background:radial-gradient(ellipse at 50% 45%,#3cb54e,#22903a 72%,#1b7a30);transition:box-shadow .2s}
  html[data-felt=blue] #tn-felt{background:radial-gradient(ellipse at 50% 45%,#3d7fd0,#245fae 72%,#1d4f93)}
  html[data-felt=red] #tn-felt{background:radial-gradient(ellipse at 50% 45%,#a8323e,#86202c 72%,#6f1823)}
  html[data-felt=night] #tn-felt{background:radial-gradient(ellipse at 50% 45%,#34405a,#222b3f 72%,#1a2132)}
  #tn-felt.drop{box-shadow:0 0 0 3px #ffe066,inset 0 0 40px rgba(255,224,102,.35)}
  .tn-seat{position:absolute;z-index:3}
  .tn-seat.top{top:8px;left:50%;transform:translateX(-50%)} .tn-seat.left{left:6px;top:36%} .tn-seat.right{right:6px;top:36%}
  #tn-game .kk-seat{position:relative;width:74px}
  #tn-game .kk-ring{position:relative;z-index:1}
  #tn-game .kk-nm{background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:1px 9px}
  #tn-game .kk-info{font-weight:800;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.5);min-height:15px}
  .tn-seat.us .kk-ring{background:rgba(61,220,132,.55)} .tn-seat.them .kk-ring{background:rgba(255,107,107,.55)}
  #tn-game .kk-seat.on .kk-ring{background:conic-gradient(var(--sun) calc(var(--p)*1%), rgba(255,255,255,.15) 0)}
  #tn-trick{position:absolute;left:50%;top:47%;width:0;height:0}
  .tn-slot{position:absolute}
  .tn-slot.me{left:-29px;top:6px} .tn-slot.top{left:-29px;top:-92px} .tn-slot.left{left:-96px;top:-44px} .tn-slot.right{left:38px;top:-44px}
  .kk-card.tn-c{width:58px;height:84px;border-radius:8px;border:1px solid #d8d2c4;box-shadow:0 4px 10px rgba(0,0,0,.4)}
  .kk-card.tn-c span{font-size:23px;top:3px;left:5px} .kk-card.tn-c b{font-size:17px;top:27px;left:6px} .kk-card.tn-c em{font-size:32px}
  #tn-deck{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%)}
  #tn-tip{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);white-space:nowrap;max-width:94%;overflow:hidden;text-overflow:ellipsis}
  #tn-panel{position:absolute;left:50%;bottom:52px;transform:translateX(-50%);z-index:8;background:rgba(20,18,17,.92);border:1px solid #3a3533;border-radius:18px;padding:10px;display:flex;flex-direction:column;gap:8px;box-shadow:0 10px 26px rgba(0,0,0,.45);width:min(94%,420px)}
  .tn-bids{display:flex;gap:6px;justify-content:center}
  .tn-bids button{flex:1;min-width:0;height:46px;padding:0;border-radius:12px;font-size:20px;font-weight:900;border:0;color:#2a1c00;background:linear-gradient(#e7b93a,#c98d10)}
  .tn-bids button:disabled{opacity:.3}
  .tn-trumps button{height:62px;font-size:32px;background:#fffdf6;color:#1b1b1b;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
  .tn-trumps button.red{color:#d0222c} .tn-trumps small{font-size:11px;color:#666;margin-top:2px}
  .tn-pass{height:40px;border-radius:12px;border:0;background:#3a3533;color:#fff;font-weight:800}
  .tn-suit{font-size:1.1em} .tn-suit.red{color:#ff6b6b}
  #tn-contract{background:linear-gradient(135deg,#ffd54a,#f0a400);color:#3a2600;border:0}
  #tn-contract .tn-suit.red{color:#c0121c}
  #tn-hand{position:relative;flex:none;touch-action:none;direction:ltr}
  #tn-hand .kk-card{position:absolute;top:16px;width:var(--cw);height:calc(var(--cw)*1.42);border-radius:9px;border:1px solid #d8d2c4;box-shadow:-2px 2px 6px rgba(0,0,0,.4);
    transition:transform .2s cubic-bezier(.3,1.4,.5,1),filter .2s,box-shadow .2s}
  #tn-hand .kk-card span{font-size:calc(var(--cw)*.3);top:3px;left:4px;letter-spacing:-1.5px} #tn-hand .kk-card b{font-size:calc(var(--cw)*.24);top:calc(var(--cw)*.34);left:5px} #tn-hand .kk-card em{font-size:calc(var(--cw)*.56);bottom:2px;right:5px}
  #tn-hand .kk-card.no{filter:brightness(.6)}
  #tn-hand .kk-card.can{box-shadow:-2px 2px 6px rgba(0,0,0,.4),0 0 0 2px rgba(255,224,102,.65)}
  @media (hover:hover){ #tn-hand .kk-card.can:not(.sel):hover{transform:translateY(-10px)} }
  #tn-hand .kk-card.sel{transform:translateY(-22px);box-shadow:0 0 0 3px var(--sun),0 10px 16px rgba(0,0,0,.45)}
  #tn-hand .kk-card.drag{transition:none;z-index:99 !important}
  #tn-game .kk-bottom{display:flex;align-items:center;gap:10px}
  #tn-game #tn-myseat .kk-seat{width:auto}
  #tn-game #tn-myseat .kk-ring{width:48px;height:48px}
  #tn-tricks{flex:1;text-align:center;font-weight:800;font-size:16px;color:#eee}
  #tn-tricks .us{color:#7dffaa} #tn-tricks .them{color:#ff9a9a}
  #tn-game .kk-emo{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);width:min(94vw,440px);z-index:60;box-shadow:0 8px 24px rgba(0,0,0,.5)}
  #tn-toast{position:fixed;left:50%;top:20%;transform:translateX(-50%) translateY(30px);background:#111;color:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 14px;font-size:14px;opacity:0;transition:.25s;z-index:60;max-width:90vw;text-align:center;pointer-events:none}
  #tn-toast.on{opacity:1;transform:translateX(-50%)}
  #tn-over{position:fixed;inset:0;background:rgba(5,10,8,.95);z-index:55;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;gap:10px}
  #tn-over .btn{max-width:360px} #tn-over .kk-score td:not(:first-child),#tn-over .kk-score th:not(:first-child){text-align:center}
  .tn-setup .rounds{display:flex;gap:8px} .tn-setup .rounds button{flex:1;padding:12px;background:transparent;border:2px solid var(--line);color:var(--muted)} .tn-setup .rounds button.on{background:#b2452f;border-color:#b2452f;color:#fff}
  @media (max-width:420px){ #tn-game .kk-seat{width:62px} #tn-game .kk-seat .kk-ring{width:44px;height:44px} .tn-slot.left{left:-88px} .tn-slot.right{left:30px} .kk-card.tn-c{width:52px;height:76px} }
  @media (orientation:landscape) and (max-height:620px){ #tn-hand .kk-card{top:8px} .tn-seat.left,.tn-seat.right{top:30%} #tn-trick{top:50%} }
  /* sideways the table is short: the partner sits just left of the middle so the card he plays stays in view */
  #tn-trick{z-index:4}
  @media (orientation:landscape) and (max-height:620px){ .tn-seat.top{left:calc(50% - 140px)} }
  @media (orientation:landscape) and (max-height:620px){ #tn-game{padding-top:4px;gap:3px} #tn-hand .kk-card{top:8px} #tn-game .kk-bottom{padding:3px 10px} #tn-game #tn-myseat .kk-ring{width:34px;height:34px} #tn-game #tn-myseat .kk-nm{display:none} #tn-game .kk-top .kk-x{width:32px;height:32px} #tn-game .kk-seat .kk-ring{width:38px;height:38px} #tn-game .kk-seat .kk-nm{font-size:10px} #tn-game .kk-fan{display:none} }
  @media (orientation:landscape) and (max-height:620px){ #tn-trick{top:52%} .kk-card.tn-c{width:42px;height:60px} .kk-card.tn-c span{font-size:17px} .kk-card.tn-c b{font-size:13px;top:20px} .kk-card.tn-c em{font-size:22px} .tn-slot.me{left:-21px;top:4px} .tn-slot.top{left:-21px;top:-66px} .tn-slot.left{left:-92px;top:-31px} .tn-slot.right{left:50px;top:-31px} #tn-tip{bottom:4px;font-size:12px;padding:4px 10px} }`;
  document.head.appendChild(css);

  const sec = document.createElement("section");
  sec.className = "screen"; sec.id = "s-tarneeb";
  sec.innerHTML = `
    <div id="tn-setup" class="tn-setup">
      <button class="back-link" id="tn-back0"></button>
      <h1 style="margin:6px 0">♠️ <span id="tn-title"></span></h1>
      <div class="card"><p class="kk-how" id="tn-how"></p></div>
      <p class="mini-lbl" id="tn-tlbl"></p>
      <div class="rounds" id="tn-targets">${T.TARGETS.map(n => `<button data-n="${n}">${n}</button>`).join("")}</div>
      <button class="btn primary" id="tn-start" style="margin-top:14px"></button>
      <p class="level-info" id="tn-note" style="margin-top:8px"></p>
      <div class="card" style="margin-top:16px">
        <h3 id="tn-onl-title"></h3>
        <input class="kk-in" id="tn-name" maxlength="14" autocomplete="off">
        <div class="kk-row" style="margin-top:8px"><button class="btn kk-b" id="tn-quick" style="background:#2c4d7a"></button><button class="btn kk-b" id="tn-create" style="background:#3d5a3a"></button></div>
        <div class="kk-row" style="margin-top:8px"><input class="kk-in" id="tn-code" maxlength="4" autocomplete="off" style="flex:1;text-transform:uppercase"><button class="btn ghost kk-b" id="tn-join" style="flex:1"></button></div>
      </div>
    </div>
    <div id="tn-lobby" class="tn-setup" style="display:none">
      <h1 style="margin:6px 0" id="tn-lb-title"></h1>
      <p class="sub" id="tn-lb-share"></p>
      <div class="card" id="tn-lb-seats"></div>
      <div class="rounds" id="tn-lb-targets" style="margin-top:10px">${T.TARGETS.map(n => `<button data-n="${n}">${n}</button>`).join("")}</div>
      <p class="level-info" id="tn-lb-wait"></p>
      <button class="btn primary" id="tn-lb-start"></button>
      <button class="btn ghost" id="tn-lb-leave" style="margin-top:8px"></button>
    </div>
    <div id="tn-game" style="display:none">
      <div class="kk-top"><button class="kk-x" id="tn-quit" aria-label="Back">✕</button><span class="kk-pill" id="tn-score"></span><span class="kk-pill" id="tn-contract"></span><span class="grow"></span><button class="kk-x kk-radio" id="tn-radio" aria-label="Radio">📻</button></div>
      <div id="tn-felt"><div id="tn-seats"></div><div id="tn-deck"><div class="kk-card back"></div></div><div id="tn-trick"></div><div id="tn-panel" style="display:none"></div><div id="tn-tip" class="kk-tip"></div></div>
      <div id="tn-hand"></div>
      <div class="kk-bottom"><div id="tn-myseat"></div><button class="kk-emo-btn" id="tn-emo-btn" aria-label="Emotes">💬</button><div id="tn-tricks"></div></div>
      <div class="kk-emo" id="tn-emo" style="display:none"></div>
    </div>
    <div id="tn-over" style="display:none"></div>
    <div id="tn-toast"></div>`;
  const home = $("s-home"); home.parentNode.insertBefore(sec, home.nextSibling);
  K.register("s-tarneeb");

  function labels(){
    $("tn-back0").textContent = tt("back"); $("tn-title").textContent = tt("title"); $("tn-how").innerHTML = tt("howText");
    $("tn-tlbl").textContent = tt("target"); $("tn-start").textContent = tt("start"); $("tn-note").textContent = tt("botsFill"); $("tn-radio").title = tt("radio");
    $("tn-onl-title").textContent = tt("online"); $("tn-name").placeholder = tt("namePh"); $("tn-code").placeholder = tt("codePh");
    $("tn-quick").textContent = tt("quick"); $("tn-create").textContent = tt("create"); $("tn-join").textContent = tt("joinBtn");
    $("tn-lb-start").textContent = tt("startNow"); $("tn-lb-leave").textContent = tt("leave"); if (ON.v && ON.v.phase === "lobby") showLobby(ON.v);
    document.querySelectorAll("#tn-targets button").forEach(b => b.classList.toggle("on", +b.dataset.n === target));
    if (G) renderNow();
  }
  D.langCbs.push(labels); labels();
  document.querySelectorAll("#tn-targets button").forEach(b => b.onclick = () => { target = +b.dataset.n; try { localStorage.setItem("wsi-tn-target", target); } catch(_){} D.sfx.click(); labels(); });
  const part = w => { w = w === true ? "game" : w === false ? "setup" : w;
    $("tn-setup").style.display = w === "setup" ? "" : "none"; $("tn-lobby").style.display = w === "lobby" ? "" : "none"; $("tn-game").style.display = w === "game" ? "flex" : "none"; };
  try { $("tn-name").value = localStorage.getItem("wsi-name") || ""; } catch(_){}
  $("tn-code").addEventListener("input", () => { $("tn-code").value = $("tn-code").value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4); });
  $("tn-quick").onclick = () => onlineGo("quick");
  $("tn-create").onclick = () => onlineGo("create");
  $("tn-join").onclick = () => { const c = ($("tn-code").value || "").trim().toUpperCase(); if (c.length !== 4){ $("tn-code").focus(); return; } onlineGo("join", { code:c }); };
  $("tn-lb-start").onclick = () => { try { D.sfx.click(); } catch(_){} api("start", { id:ON.id }); };
  $("tn-lb-leave").onclick = () => { try { D.sfx.click(); } catch(_){} onlineLeave(); G = null; part("setup"); };
  document.querySelectorAll("#tn-lb-targets button").forEach(b => b.onclick = () => { try { D.sfx.click(); } catch(_){} api("settings", { id:ON.id, target:+b.dataset.n }); });
  $("tn-start").onclick = () => { try { D.sfx.click(); } catch(_){} part(true); try { newGame(); } catch (e){ G = null; part(false); if (window.__report) window.__report("tarneeb.js start: " + (e && (e.stack || e.message) || e)); alert("⚠️ " + (e && e.message || e)); } };
  function quit(){ if (ON.id) onlineLeave(); G = null; $("tn-over").style.display = "none"; $("tn-emo").style.display = "none"; part(false); D.show("s-home"); }
  $("tn-quit").onclick = () => { D.sfx.click(); quit(); };
  $("tn-back0").onclick = () => { D.sfx.click(); D.show("s-home"); };
  $("tn-radio").onclick = () => { if (D.radio) D.radio.open(); };
  $("tn-emo-btn").onclick = () => { const el = $("tn-emo"); if (el.style.display === "none"){ K.emotePanel(el, k => { K.bubble("tn-bub-0", k); if (G && G.online) api("say", { id:ON.id, k }); else if (G && Math.random() < 0.5) K.botReact("tn", 2, "good"); }); el.style.display = ""; } else el.style.display = "none"; };
  addEventListener("resize", () => { if (G) renderNow(); });

  // home tile (the "Trix" area of the grid lists table games; Tarneeb gets its own tile)
  const grid = document.querySelector("#s-home .t-grid");
  if (grid && !$("t-tarneeb")){
    const tile = document.createElement("button"); tile.className = "t-card"; tile.id = "t-tarneeb";
    tile.innerHTML = `<span class="ic">♠️</span><b></b>`; grid.insertBefore(tile, grid.children[1] || null);
    const name = () => { tile.querySelector("b").textContent = tt("title"); }; name(); D.langCbs.push(name);
  }
  $("t-tarneeb").onclick = () => { D.show("s-tarneeb"); window.scrollTo(0, 0); if (G) return render(); if (ON.id) return; part("setup");
    let sv = null; try { sv = JSON.parse(sessionStorage.getItem("wsi-tn") || "null"); } catch(_){}
    if (sv && sv.id) api("join", { code:sv.code, id:sv.id }).then(r => { if (r && r.id === sv.id) connect(sv.id, sv.code); else try { sessionStorage.removeItem("wsi-tn"); } catch(_){} }); };
  if (D.isOwner) window.__tarneeb = { get G(){ return G; }, get ON(){ return ON; }, play, onBid, setTrump };
})();
