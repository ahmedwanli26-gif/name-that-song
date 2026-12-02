// TRIX – 4 players, each for themselves. 4 kingdoms × 5 contracts. Rules: games/trix-rules.js (tested).
// Bots fill the other seats. The hand stays sorted by suit and can't be rearranged (brief §7).
(function(){
  const D = window.DILAN, K = D && D.table, X = window.TRIX; if (!K || !X) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ title:"Trix", back:"‹ All games", start:"▶ Play", botsFill:"Bots take the empty seats. Online tables come next.",
      howText:"Four players, each for themselves. There are <b>4 kingdoms</b>; the holder of the 7♥ owns the first, then it moves to the right. The owner chooses each of <b>5 contracts</b> once:<br>👑 <b>King of Hearts</b> – whoever takes it loses 75 · 👸 <b>Queens</b> – −25 each · ♦️ <b>Diamonds</b> – −10 each · ✋ <b>Ltoosh</b> – −15 per trick · 🃏 <b>Trix</b> – build each suit from the Jack; finishing 1st/2nd/3rd/4th = +200/150/100/50.<br>Follow suit if you can. You can <b>double</b> the King of Hearts or a Queen you hold: whoever takes it loses double and you gain its value. Highest total after 4 kingdoms wins.",
      king:"King of Hearts", queens:"Queens", diamonds:"Diamonds", slaps:"Ltoosh", trix:"Trix", you:"You",
      kingdom:"Kingdom {n}/4", owner:"{n}'s kingdom", yourKingdom:"Your kingdom", choose:"Your kingdom – choose a contract", choosing:"{n} is choosing…", chose:"{n} chose {c}",
      double:"Double a card? Whoever takes it loses double – you gain its value.", dbl:"×2 {c}", ready:"Continue", doubledBy:"{n} doubled {c}",
      yourTurn:"Your turn – play a card", waitTurn:"{n} is playing…", mustFollow:"You must follow suit {s}", tapAgain:"Tap again to play it", noMove:"No card fits – pass", pass:"Pass",
      took:"{n} took the trick", tookMe:"You took the trick", finishedT:"{n} is out of cards!",
      result:"{c} – result", thisC:"This contract", total:"Total", next:"Next contract", gameOver:"Game over", youWin:"You win Trix! 🏆", winner:"{n} wins Trix!", again:"Play again", coins:"🪙 +{n} coins", radio:"Radio" },
    kmr:{ title:"Trix", back:"‹ Hemû lîstik", start:"▶ Bilîze", botsFill:"Bot li cihên vala rûdinin. Maseyên serhêl paşê tên.",
      howText:"Çar lîstikvan, her yek ji bo xwe. <b>4 padîşahî</b> hene; yê 7♥ di destê wî de ye ya yekem digire, paşê ji bo yê rastê diçe. Xwedî her yek ji <b>5 peymanan</b> carekê hildibijêre:<br>👑 <b>Şahê Dilan</b> – yê bigire 75 winda dike · 👸 <b>Şahbanû</b> – her yek −25 · ♦️ <b>Xişt</b> – her yek −10 · ✋ <b>Lef</b> – her lef −15 · 🃏 <b>Trix</b> – her reng ji Xortî ava bike; yekem/duyem/sêyem/çarem = +200/150/100/50.<br>Heke hebe heman rengî bavêje. Tu dikarî Şahê Dilan an Şahbanûyeke di destê xwe de <b>du qat</b> bikî: yê bigire du qat winda dike û tu nirxa wê qezenc dikî. Piştî 4 padîşahiyan yê herî zêde xal qezenc dike.",
      king:"Şahê Dilan", queens:"Şahbanû", diamonds:"Xişt", slaps:"Lef", trix:"Trix", you:"Tu",
      kingdom:"Padîşahî {n}/4", owner:"Padîşahiya {n}", yourKingdom:"Padîşahiya te", choose:"Padîşahiya te – peymanekê hilbijêre", choosing:"{n} hildibijêre…", chose:"{n} {c} hilbijart",
      double:"Qertekê du qat dikî? Yê bigire du qat winda dike – tu nirxa wê qezenc dikî.", dbl:"×2 {c}", ready:"Bidomîne", doubledBy:"{n} {c} du qat kir",
      yourTurn:"Dora te ye – qertekê bavêje", waitTurn:"{n} dilîze…", mustFollow:"Divê tu rengê {s} bavêjî", tapAgain:"Dîsa bitikîne da ku bavêjî", noMove:"Tu qert nayê – derbas be", pass:"Derbas",
      took:"{n} lef girt", tookMe:"Te lef girt", finishedT:"Qertên {n} qediyan!",
      result:"{c} – encam", thisC:"Vê peymanê", total:"Giştî", next:"Peymana din", gameOver:"Lîstik qediya", youWin:"Te Trix qezenc kir! 🏆", winner:"{n} Trix qezenc kir!", again:"Dîsa bilîze", coins:"🪙 +{n} pere", radio:"Radyo" },
    ckb:{ title:"تریکس", back:"› هەموو یارییەکان", start:"▶ یاری بکە", botsFill:"بۆتەکان شوێنە بەتاڵەکان پڕ دەکەنەوە. مێزی ئۆنلاین دواتر دێت.",
      howText:"چوار یاریزان، هەر یەک بۆ خۆی. <b>4 پاشایەتی</b> هەیە؛ ئەوەی 7♥ ی هەیە یەکەمیان دەبات، پاشان بۆ لای ڕاست دەڕوات. خاوەنەکەی هەر یەک لە <b>5 گرێبەست</b> جارێک هەڵدەبژێرێت:<br>👑 <b>پاشای دڵ</b> – ئەوەی بیبات 75 دەدۆڕێت · 👸 <b>شاژنەکان</b> – هەر یەک −25 · ♦️ <b>خشت</b> – هەر یەک −10 · ✋ <b>دەستەکان</b> – هەر دەستێک −15 · 🃏 <b>تریکس</b> – هەر جۆرێک لە کوڕەوە دروست بکە؛ یەکەم/دووەم/سێیەم/چوارەم = +200/150/100/50.<br>ئەگەر هەتبێت هەمان جۆر دابنێ. دەتوانیت پاشای دڵ یان شاژنێکی دەستت <b>دووقات</b> بکەیت: ئەوەی بیبات دووقات دەدۆڕێت و تۆ نرخەکەی دەبەیتەوە. دوای 4 پاشایەتی زۆرترین خاڵ دەباتەوە.",
      king:"پاشای دڵ", queens:"شاژنەکان", diamonds:"خشت", slaps:"دەستەکان", trix:"تریکس", you:"تۆ",
      kingdom:"پاشایەتی {n}/4", owner:"پاشایەتی {n}", yourKingdom:"پاشایەتی تۆ", choose:"پاشایەتی تۆیە – گرێبەستێک هەڵبژێرە", choosing:"{n} هەڵدەبژێرێت…", chose:"{n} {c} ی هەڵبژارد",
      double:"کاغەزێک دووقات دەکەیت؟ ئەوەی بیبات دووقات دەدۆڕێت – تۆ نرخەکەی دەبەیتەوە.", dbl:"×2 {c}", ready:"بەردەوام بە", doubledBy:"{n} {c} ی دووقات کرد",
      yourTurn:"نۆرەی تۆیە – کاغەزێک دابنێ", waitTurn:"{n} یاری دەکات…", mustFollow:"دەبێت جۆری {s} دابنێیت", tapAgain:"دووبارە کرتەی لێ بکە بۆ دانانی", noMove:"هیچ کاغەزێک ناگونجێت – تێپەڕە", pass:"تێپەڕ",
      took:"{n} دەستەکەی برد", tookMe:"دەستەکەت برد", finishedT:"کاغەزەکانی {n} تەواو بوون!",
      result:"{c} – ئەنجام", thisC:"ئەم گرێبەستە", total:"کۆ", next:"گرێبەستی دواتر", gameOver:"یاری تەواو بوو", youWin:"تریکست بردەوە! 🏆", winner:"{n} تریکسی بردەوە!", again:"دووبارە یاری بکە", coins:"🪙 +{n} پارە", radio:"ڕادیۆ" }
  };
  Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => { if (o.trix) TXT[l] = o.trix; });
  const tt = (k, v = {}) => String((TXT[D.getLang()] || TXT.en)[k] ?? TXT.en[k]).replace(/\{(\w)\}/g, (_, x) => v[x] ?? "");
  const ICON = { king:"👑", queens:"👸", diamonds:"♦️", slaps:"✋", trix:"🃏" };
  const TURN_SEC = 30, POS = ["me", "right", "top", "left"];
  let G = null;

  // ---------------- flow ----------------
  function newGame(){
    const bots = []; for (let k = 0; k < 3; k++) bots.push(K.botPlayer(bots.map(b => b.name)));
    G = { players:[K.mePlayer(tt("you"))].concat(bots), scores:[0, 0, 0, 0], kingdom:0, over:false, seq:0 };
    G.hands = X.deal(D.shuffle); G.owner = X.firstOwner(G.hands); G.left = X.CONTRACTS.slice(); G.kingdom = 1;
    startContract(true);
  }
  function startContract(dealt){
    if (!dealt) G.hands = X.deal(D.shuffle);
    Object.assign(G, { phase:"choose", contract:null, trick:[], won:[[], [], [], []], nT:[0, 0, 0, 0], nTricks:0, doubled:{}, seen:new Set(), L:null, order:[], sel:null, busy:false, myDbl:new Set() });
    G.dealT = performance.now(); render();
    // riffle the deck, then deal: the others get card backs, your real cards fly in and turn face-up
    const deck = $("tx-deck"), r = K.riffle(deck);
    K.deal(deck, [1, 2, 3].map(seatEl), 3, r);
    const t = K.dealInto(deck, [...document.querySelectorAll("#tx-hand .kk-card")], { delay:r, step:32 });
    G.dealT = performance.now() + Math.max(0, t - 700);
    const k = G.kingdom, n = G.left.length; setTimeout(() => G && G.kingdom === k && G.left.length === n && step(), Math.max(900, t + 150));
  }
  const seatEl = i => i === 0 ? $("tx-hand") : document.querySelector(`#tx-game .tx-seat[data-s="${i}"] .kk-ring`);
  function step(){
    if (!G || G.over) return;
    G.turnStart = performance.now(); G.nudged = false; render();
    const my = G.seq = (G.seq || 0) + 1, live = () => G && G.seq === my;
    if (G.phase === "choose" && G.owner !== 0) setTimeout(() => live() && choose(X.botContract(G.hands[G.owner], G.left)), 900);
    if (G.phase === "play" && G.turn !== 0 && !G.busy) setTimeout(() => live() && play(G.turn, X.botPlay(G.hands[G.turn], G.trick, G.contract, G.seen)), 600 + Math.random()*450);
    if (G.phase === "trix" && G.turn !== 0) setTimeout(() => live() && trixMove(G.turn, X.botTrix(G.hands[G.turn], G.L)), 550 + Math.random()*400);
  }
  function choose(c){
    if (!G || G.phase !== "choose" || !G.left.includes(c)) return;
    G.contract = c; G.left = G.left.filter(x => x !== c);
    K.toast("tx-toast", G.owner === 0 ? ICON[c] + " " + tt(c) : tt("chose", { n:G.players[G.owner].name, c:ICON[c] + " " + tt(c) }));
    try { D.sfx.click(); } catch(_){}
    // bots decide on doubling straight away; you get a choice if you hold a King of Hearts / Queen
    [1, 2, 3].forEach(s => X.doublable(c, G.hands[s]).forEach(card => { if (X.botDouble(G.hands[s], card)){ G.doubled[card.id] = s;
      setTimeout(() => G && K.toast("tx-toast", tt("doubledBy", { n:G.players[s].name, c:K.cardName(card) })), 700); } }));
    if (X.doublable(c, G.hands[0]).length){ G.phase = "double"; return step(); }
    begin();
  }
  function begin(){
    G.myDbl.forEach(id => G.doubled[id] = 0);
    G.turn = G.owner;
    if (G.contract === "trix"){ G.L = X.newLayout(); G.phase = "trix"; } else G.phase = "play";
    step();
  }
  function play(seat, card){
    if (!G || G.phase !== "play" || G.turn !== seat || G.busy || !card) return false;
    if (!X.isLegal(G.hands[seat], G.trick, card)){
      if (seat === 0){ K.toast("tx-toast", tt("mustFollow", { s:K.SUITS[G.trick[0].card.s] })); try { D.beep(false); } catch(_){} shake(card); }
      return false;
    }
    G.hands[seat] = G.hands[seat].filter(c => c.id !== card.id); G.trick.push({ seat, card }); G.sel = null;
    try { D.sfx.click(); } catch(_){}
    if (G.trick.length < 4){ G.turn = (seat + 1) % 4; step(); return true; }
    G.busy = true; G.seq++; render();
    setTimeout(collect, K.still() ? 300 : 1000);
    return true;
  }
  function shake(card){ K.wobble(document.querySelector(`#tx-hand .kk-card[data-id="${card.id}"]`)); }
  function collect(){
    if (!G) return;
    const w = G.trick[X.winner(G.trick)].seat, pain = G.trick.some(p => (G.contract === "king" && X.isKH(p.card)) || (G.contract === "queens" && X.isQ(p.card)) || (G.contract === "diamonds" && p.card.s === 2));
    const to = (w === 0 ? $("tx-myseat") : seatEl(w)).getBoundingClientRect();
    K.gather(K.cardsOf("#tx-trick .kk-card"), to);
    G.trick.forEach(p => { G.won[w].push(p.card); G.seen.add(p.card.id); }); G.nT[w]++; G.nTricks++;
    K.toast("tx-toast", w === 0 ? tt("tookMe") : tt("took", { n:G.players[w].name }));
    if (pain && w !== 0) K.botReact("tx", w, "bad"); else if (pain) K.botReact("tx", 1 + (Math.random()*3|0), "win");
    G.trick = []; G.busy = false; G.turn = w;
    if (X.finished(G.contract, G.won.flat(), G.nTricks)) return endContract(X.scoreTricks(G.contract, G.won, G.nT, G.doubled));
    step();
  }
  // Trix: play a card next to its neighbour, or pass if nothing fits
  function trixMove(seat, card){
    if (!G || G.phase !== "trix" || G.turn !== seat) return false;
    if (card){
      if (!X.place(G.L, card)){ if (seat === 0){ K.toast("tx-toast", tt("noMove")); shake(card); } return false; }
      G.hands[seat] = G.hands[seat].filter(c => c.id !== card.id); G.sel = null;
      try { D.sfx.click(); } catch(_){}
      if (!G.hands[seat].length){ G.order.push(seat); K.toast("tx-toast", tt("finishedT", { n:G.players[seat].name })); if (seat === 0) try { D.sfx.correct(); } catch(_){} }
    } else if (X.layoutLegal(G.hands[seat], G.L).length) return false;           // you must play if you can
    else K.bubble("tx-bub-" + seat, tt("pass"));
    if (G.order.length >= 3){ const last = [0, 1, 2, 3].find(s => !G.order.includes(s)); G.order.push(last); return endContract(X.trixPoints(G.order)); }
    let k = seat; do { k = (k + 1) % 4; } while (!G.hands[k].length);
    G.turn = k; step(); return true;
  }
  function endContract(pts){
    G.phase = "result"; G.seq++;
    pts.forEach((p, s) => G.scores[s] += p);
    if (D.event) D.event("txContract", { pts:pts[0] });
    const last = !G.left.length && G.kingdom === 4;
    const order = [0, 1, 2, 3].sort((a, b) => G.scores[b] - G.scores[a]);
    let html = `<div class="kk-big">${last ? tt("gameOver") : tt("result", { c:ICON[G.contract] + " " + tt(G.contract) })}</div>`;
    if (last){
      G.over = true; const iWin = order[0] === 0 && G.scores[0] > G.scores[order[1]], coins = iWin ? 40 : order.indexOf(0) === 1 ? 20 : 8;
      D.addCoins(coins); if (D.event) D.event("txGame", { won:iWin }); G.coins = coins;
      html += `<div class="kk-big" style="font-size:22px">${iWin ? tt("youWin") : tt("winner", { n:D.esc(G.players[order[0]].name) })}</div>`;
      if (iWin){ try { D.sfx.fanfare(); } catch(_){} setTimeout(() => { try { D.confettiShower(); } catch(_){} }, 200); } else try { D.beep(false); } catch(_){}
    } else try { D.beep(pts[0] >= Math.max(...pts)); } catch(_){}
    html += `<table class="kk-score"><tr><th></th><th>${tt("thisC")}</th><th>${tt("total")}</th></tr>` +
      order.map(s => `<tr class="${s === 0 ? "me" : ""}"><td>${D.esc(G.players[s].name)}</td><td>${pts[s] > 0 ? "+" + pts[s] : pts[s]}</td><td><b>${G.scores[s]}</b></td></tr>`).join("") + "</table>";
    html += last ? `<p class="kk-coins">${tt("coins", { n:G.coins })}</p><button class="btn primary" id="tx-again">${tt("again")}</button><button class="btn ghost" id="tx-home" style="margin-top:8px">${tt("back")}</button>`
                 : `<button class="btn primary" id="tx-next">${tt("next")}</button>`;
    render();
    { const sg = n => (n > 0 ? "+" : "") + n; [0, 1, 2, 3].forEach(s => pts[s] && K.scorePop(s === 0 ? $("tx-myseat") : seatEl(s), sg(pts[s]))); }
    setTimeout(() => {
      if (!G) return;
      $("tx-over").innerHTML = html; $("tx-over").style.display = "";
      const nx = $("tx-next"); if (nx) nx.onclick = () => { $("tx-over").style.display = "none"; nextContract(); };
      const ag = $("tx-again"); if (ag) ag.onclick = () => { $("tx-over").style.display = "none"; newGame(); };
      const hm = $("tx-home"); if (hm) hm.onclick = () => { $("tx-over").style.display = "none"; quit(); };
    }, K.still() ? 700 : 1600);
  }
  function nextContract(){
    if (!G.left.length){ G.kingdom++; G.owner = (G.owner + 1) % 4; G.left = X.CONTRACTS.slice(); }
    startContract(false);
  }

  // ---------------- drawing ----------------
  function render(){
    if (!G || !document.querySelector("#s-trix.on")) return;
    const before = K.snap("#tx-game .kk-card[data-id]"), seatRects = [1, 2, 3].map(i => { const el = seatEl(i); return el && el.getBoundingClientRect(); });
    renderNow();
    if (performance.now() - (G.dealT || 0) < 700) return;
    document.querySelectorAll("#tx-game .kk-card[data-id]").forEach(el => {
      const onTable = !!el.closest("#tx-trick"), was = before.get(el.dataset.id);
      if (was){ const t = K.glide(el, was, 320); if (onTable && t) K.slap(el, t - 40); return; }
      const p = G.trick.find(x => String(x.card.id) === el.dataset.id); if (p && p.seat){ const t = K.glide(el, seatRects[p.seat - 1], 380); if (t) K.slap(el, t - 40); }
    });
  }
  function renderNow(){
    const P = G.players;
    const bubbles = [...document.querySelectorAll("#tx-game .kk-bubble.on")].map(e => [e.id, e.textContent]);
    setTimeout(() => bubbles.forEach(([id, t]) => { const e = $(id); if (e && !e.classList.contains("on")){ e.textContent = t; e.classList.add("on"); setTimeout(() => e.classList.remove("on"), 1800); } }), 0);
    $("tx-king").textContent = tt("kingdom", { n:G.kingdom }) + " · " + (G.owner === 0 ? tt("yourKingdom") : tt("owner", { n:P[G.owner].name }));
    $("tx-contract").innerHTML = G.contract ? ICON[G.contract] + " " + D.esc(tt(G.contract)) : "";
    $("tx-contract").style.display = G.contract ? "" : "none";
    const dblOf = s => Object.entries(G.doubled).filter(([, by]) => by === s).map(([id]) => { const c = { id:+id, r:+id % 13 + 1, s:Math.floor(+id/13) }; return "×2 " + K.cardName(c); }).join(" ");
    const sub = s => `${G.scores[s]}${G.phase === "play" || G.phase === "result" ? ` · 🂠${G.nT[s]}` : ""}${dblOf(s) ? " · " + dblOf(s) : ""}${G.owner === s ? " 👑" : ""}`;
    const onSeat = s => (G.phase === "choose" && G.owner === s) || ((G.phase === "play" && !G.busy) || G.phase === "trix") && G.turn === s;
    $("tx-seats").innerHTML = [1, 2, 3].map(i => `<div class="tx-seat ${POS[i]}" data-s="${i}">${K.seatHTML(Object.assign({}, P[i], { count:G.hands[i].length, sub:D.esc(sub(i)) }), i, { on:onSeat(i), prefix:"tx" })}</div>`).join("");
    $("tx-myseat").innerHTML = K.seatHTML(Object.assign({}, P[0], { sub:null }), 0, { on:onSeat(0) || (G.phase === "double"), prefix:"tx" });
    $("tx-mine").innerHTML = `<b>${G.scores[0]}</b>${G.phase === "play" ? ` · 🂠 ${G.nT[0]}` : ""}${dblOf(0) ? " · " + dblOf(0) : ""}`;
    // middle: the trick, or the Trix layout
    $("tx-trick").innerHTML = G.phase === "trix" || (G.phase === "result" && G.contract === "trix") ? "" : G.trick.map(p => `<div class="tx-slot ${POS[p.seat]}" style="transform:rotate(${K.tiltOf(p.card.id, 7)}deg)">${K.cardHTML(p.card, "tx-c")}</div>`).join("");
    $("tx-layout").style.display = G.L ? "" : "none";
    if (G.L) $("tx-layout").innerHTML = [0, 1, 3, 2].map(s => { const row = G.L[s];
      if (!row) return `<div class="tx-row"><span class="tx-empty ${K.RED[s] ? "red" : ""}">${K.SUITS[s]}</span></div>`;
      const mk = v => ({ id:s*13 + (v === 14 ? 0 : v - 1), r:v === 14 ? 1 : v, s });
      const cards = [row.lo < 11 ? mk(row.lo) : null, mk(11), row.hi > 11 ? mk(row.hi) : null].filter(Boolean);
      return `<div class="tx-row">${cards.map(c => K.cardHTML(c, "tx-lc")).join("")}<small>${row.lo === 2 && row.hi === 14 ? "✓" : ""}</small></div>`; }).join("");
    $("tx-deck").style.visibility = G.phase === "choose" && performance.now() - G.dealT < 1100 ? "visible" : "hidden";
    // my hand
    const hand = G.hands[0], myPlay = G.phase === "play" && G.turn === 0 && !G.busy, myTrix = G.phase === "trix" && G.turn === 0;
    const ok = myPlay ? new Set(X.legal(hand, G.trick).map(c => c.id)) : myTrix ? new Set(X.layoutLegal(hand, G.L).map(c => c.id)) : null;
    const W = Math.min($("tx-hand").clientWidth || innerWidth - 16, 900), cw = Math.max(40, Math.min(80, W/5.6, innerHeight*0.15))*(D.cardScale ? D.cardScale() : 1);
    const stepX = hand.length > 1 ? Math.min(cw*0.66, (W - cw)/(hand.length - 1)) : 0,   // a fixed overlap, centred – the hand never stretches
    x0 = (W - (cw + stepX*(hand.length - 1)))/2;
    $("tx-hand").style.setProperty("--cw", cw + "px"); $("tx-hand").style.height = (cw*1.45 + 22) + "px";
    $("tx-hand").innerHTML = hand.map((c, k) => K.cardHTML(c, "tx-hc" + (G.sel === c.id ? " sel" : "") + (ok && !ok.has(c.id) ? " no" : "") + (ok && ok.has(c.id) ? " can" : "") + (G.doubled[c.id] === 0 || G.myDbl.has(c.id) ? " dbl" : ""))
      .replace('class="kk-card', `style="left:${x0 + k*stepX}px;z-index:${k}" class="kk-card`)).join("");
    $("tx-hand").querySelectorAll(".kk-card").forEach(wire);
    // tip + panels
    let tip = "";
    if (G.phase === "choose") tip = G.owner === 0 ? tt("choose") : tt("choosing", { n:P[G.owner].name });
    else if (G.phase === "double") tip = tt("double");
    else if (G.phase === "play") tip = G.busy ? "" : G.turn === 0 ? (G.sel != null ? tt("tapAgain") : tt("yourTurn")) : tt("waitTurn", { n:P[G.turn].name });
    else if (G.phase === "trix") tip = G.turn === 0 ? (ok.size ? (G.sel != null ? tt("tapAgain") : tt("yourTurn")) : tt("noMove")) : tt("waitTurn", { n:P[G.turn].name });
    $("tx-tip").textContent = tip;
    const panel = $("tx-panel"); let ph = "";
    if (G.phase === "choose" && G.owner === 0) ph = `<div class="tx-cons">${X.CONTRACTS.map(c => `<button data-c="${c}" ${G.left.includes(c) ? "" : "disabled"}><i>${ICON[c]}</i>${D.esc(tt(c))}</button>`).join("")}</div>`;
    if (G.phase === "double") ph = `<div class="tx-cons">${X.doublable(G.contract, hand).map(c => `<button data-d="${c.id}" class="${G.myDbl.has(c.id) ? "on" : ""}">${D.esc(tt("dbl", { c:K.cardName(c) }))}</button>`).join("")}</div><button class="tx-go" data-go="1">${tt("ready")}</button>`;
    if (myTrix && !ok.size) ph = `<button class="tx-go" data-pass="1">${tt("pass")}</button>`;
    panel.style.display = ph ? "" : "none"; panel.innerHTML = ph;
    panel.querySelectorAll("[data-c]").forEach(b => b.onclick = () => choose(b.dataset.c));
    panel.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const id = +b.dataset.d; G.myDbl.has(id) ? G.myDbl.delete(id) : G.myDbl.add(id); try { D.sfx.click(); } catch(_){} renderNow(); });
    panel.querySelectorAll("[data-go]").forEach(b => b.onclick = () => begin());
    panel.querySelectorAll("[data-pass]").forEach(b => b.onclick = () => trixMove(0, null));
  }
  function act(card){ return G.phase === "trix" ? trixMove(0, card) : play(0, card); }
  function wire(el){
    const id = +el.dataset.id; let sx = 0, sy = 0, moved = false, lastTap = 0;
    const mine = () => G && ((G.phase === "play" && G.turn === 0 && !G.busy) || (G.phase === "trix" && G.turn === 0));
    el.onpointerdown = e => {
      const lean = K.dragger();
      if (!mine()) return;
      sx = e.clientX; sy = e.clientY; moved = false; try { el.setPointerCapture(e.pointerId); } catch(_){}
      el.onpointermove = ev => { const dx = ev.clientX - sx, dy = ev.clientY - sy; if (!moved && Math.hypot(dx, dy) < 10) return;
        moved = true; el.classList.add("drag"); el.style.transform = lean(dx, dy); $("tx-felt").classList.toggle("drop", ev.clientY < $("tx-hand").getBoundingClientRect().top - 10); };
    };
    el.onpointerup = ev => {
      el.onpointermove = null; $("tx-felt").classList.remove("drop");
      const card = G && G.hands[0].find(c => c.id === id); if (!card) return;
      if (moved){ el.classList.remove("drag"); if (ev.clientY < $("tx-hand").getBoundingClientRect().top - 10 && act(card)) return; return K.springBack(el, () => G && renderNow()); }
      if (!mine()) return;
      const now = Date.now();
      if (G.sel === id || now - lastTap < 320){ act(card); return; }
      lastTap = now; G.sel = id; try { D.sfx.click(); } catch(_){} renderNow();
    };
    el.onpointercancel = () => { el.onpointermove = null; el.classList.remove("drag"); el.style.transform = ""; };
  }

  // the clock: 30 s, then the move is made for you
  setInterval(() => {
    if (!G || G.over || !document.querySelector("#s-trix.on")) return;
    const myTurn = (G.phase === "choose" && G.owner === 0) || G.phase === "double" || (G.phase === "play" && G.turn === 0 && !G.busy) || (G.phase === "trix" && G.turn === 0);
    const left = 1 - (performance.now() - (G.turnStart || 0))/1000/(myTurn ? TURN_SEC : 2.5);
    K.ring("#tx-game .kk-seat.on .kk-ring", left, myTurn, TURN_SEC);
    if (!myTurn) return;
    if (left < 0.25 && !G.nudged){ G.nudged = true; K.botReact("tx", 1 + (Math.random()*3|0), "slow"); }
    if (left > 0) return;
    if (G.phase === "choose") choose(X.botContract(G.hands[0], G.left));
    else if (G.phase === "double") begin();
    else if (G.phase === "play") play(0, X.botPlay(G.hands[0], G.trick, G.contract, G.seen));
    else trixMove(0, X.botTrix(G.hands[0], G.L));
  }, 200);

  // ---------------- the screen ----------------
  const css = document.createElement("style");
  css.textContent = `
  #tx-game{position:fixed;inset:0;z-index:40;background:radial-gradient(ellipse at 50% 0%,#2b2725,#171514 70%);display:flex;flex-direction:column;gap:6px;padding:8px 8px calc(8px + env(safe-area-inset-bottom));overflow:hidden}
  #tx-game>*{width:100%;max-width:900px;margin-inline:auto}
  #tx-felt{flex:1;min-height:0;position:relative;border-radius:30px;border:5px solid #d9dde0;box-shadow:0 0 0 3px #2e2e2e,inset 0 0 50px rgba(0,0,0,.28);background:radial-gradient(ellipse at 50% 45%,#3cb54e,#22903a 72%,#1b7a30)}
  html[data-felt=blue] #tx-felt{background:radial-gradient(ellipse at 50% 45%,#3d7fd0,#245fae 72%,#1d4f93)}
  html[data-felt=red] #tx-felt{background:radial-gradient(ellipse at 50% 45%,#a8323e,#86202c 72%,#6f1823)}
  html[data-felt=night] #tx-felt{background:radial-gradient(ellipse at 50% 45%,#34405a,#222b3f 72%,#1a2132)}
  #tx-felt.drop{box-shadow:0 0 0 3px #ffe066,inset 0 0 40px rgba(255,224,102,.35)}
  .tx-seat{position:absolute;z-index:3} .tx-seat.top{top:8px;left:50%;transform:translateX(-50%)} .tx-seat.left{left:6px;top:34%} .tx-seat.right{right:6px;top:34%}
  #tx-game .kk-seat{position:relative;width:76px} #tx-game .kk-ring{position:relative;z-index:1}
  #tx-game .kk-nm{background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:1px 9px}
  #tx-game .kk-info{font-weight:800;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.5);white-space:nowrap}
  #tx-game .kk-seat.on .kk-ring{background:conic-gradient(var(--sun) calc(var(--p)*1%), rgba(255,255,255,.15) 0)}
  #tx-trick{position:absolute;left:50%;top:48%;width:0;height:0;z-index:4}
  /* sideways the table is short: the player across sits just left of the middle so the card they play stays in view */
  @media (orientation:landscape) and (max-height:620px){ .tx-seat.top{left:calc(50% - 140px)} }
  .tx-slot{position:absolute} .tx-slot.me{left:-29px;top:6px} .tx-slot.top{left:-29px;top:-92px} .tx-slot.left{left:-96px;top:-44px} .tx-slot.right{left:38px;top:-44px}
  .kk-card.tx-c{width:58px;height:84px;border-radius:8px;border:1px solid #d8d2c4;box-shadow:0 4px 10px rgba(0,0,0,.4)}
  .kk-card.tx-c span{font-size:23px;top:3px;left:5px} .kk-card.tx-c b{font-size:17px;top:27px;left:6px} .kk-card.tx-c em{font-size:32px}
  #tx-layout{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);display:grid;grid-template-columns:1fr 1fr;gap:10px 14px}
  .tx-row{display:flex;align-items:center;min-width:110px;min-height:66px}
  .tx-row .kk-card.tx-lc{width:44px;height:62px;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,.35)} .tx-row .kk-card.tx-lc+.kk-card.tx-lc{margin-inline-start:-14px}
  .tx-row .kk-card.tx-lc span{font-size:17px;left:3px} .tx-row .kk-card.tx-lc b{font-size:12px;top:19px;left:4px} .tx-row .kk-card.tx-lc em{font-size:22px}
  .tx-row small{color:#7dffaa;font-weight:900;margin-inline-start:6px}
  .tx-empty{width:44px;height:62px;border-radius:6px;border:2px dashed rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:24px;color:rgba(255,255,255,.6)} .tx-empty.red{color:rgba(255,170,170,.8)}
  #tx-deck{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%)}
  #tx-tip{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);white-space:nowrap;max-width:94%;overflow:hidden;text-overflow:ellipsis}
  #tx-panel{position:absolute;left:50%;bottom:52px;transform:translateX(-50%);z-index:8;background:rgba(20,18,17,.94);border:1px solid #3a3533;border-radius:18px;padding:10px;display:flex;flex-direction:column;gap:8px;box-shadow:0 10px 26px rgba(0,0,0,.45);width:min(94%,440px)}
  .tx-cons{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
  .tx-cons button{flex:1 1 30%;min-width:0;padding:8px 4px;border-radius:12px;border:0;font-weight:800;font-size:13px;color:#2a1c00;background:linear-gradient(#e7b93a,#c98d10);display:flex;flex-direction:column;align-items:center;gap:2px}
  .tx-cons button i{font-style:normal;font-size:20px} .tx-cons button:disabled{opacity:.28} .tx-cons button.on{background:linear-gradient(#ff7a6b,#d0222c);color:#fff}
  .tx-go{height:42px;border-radius:12px;border:0;background:#3d5a3a;color:#fff;font-weight:900;font-size:16px}
  #tx-contract{background:linear-gradient(135deg,#ffd54a,#f0a400);color:#3a2600;border:0}
  #tx-king{font-size:12px}
  #tx-hand{position:relative;flex:none;touch-action:none;direction:ltr}
  #tx-hand .kk-card{position:absolute;top:16px;width:var(--cw);height:calc(var(--cw)*1.42);border-radius:9px;border:1px solid #d8d2c4;box-shadow:-2px 2px 6px rgba(0,0,0,.4);transition:transform .2s cubic-bezier(.3,1.4,.5,1),filter .2s,box-shadow .2s}
  #tx-hand .kk-card span{font-size:calc(var(--cw)*.3);top:3px;left:4px;letter-spacing:-1.5px} #tx-hand .kk-card b{font-size:calc(var(--cw)*.24);top:calc(var(--cw)*.34);left:5px} #tx-hand .kk-card em{font-size:calc(var(--cw)*.56);bottom:2px;right:5px}
  #tx-hand .kk-card.no{filter:brightness(.6)} #tx-hand .kk-card.can{box-shadow:-2px 2px 6px rgba(0,0,0,.4),0 0 0 2px rgba(255,224,102,.65)}
  #tx-hand .kk-card.dbl::after{content:"×2";position:absolute;top:-8px;right:-4px;background:#d0222c;color:#fff;font-size:11px;font-weight:900;border-radius:999px;padding:1px 6px}
  @media (hover:hover){ #tx-hand .kk-card.can:not(.sel):hover{transform:translateY(-10px)} }
  #tx-hand .kk-card.sel{transform:translateY(-22px);box-shadow:0 0 0 3px var(--sun),0 10px 16px rgba(0,0,0,.45)} #tx-hand .kk-card.drag{transition:none;z-index:99 !important}
  #tx-game .kk-bottom{display:flex;align-items:center;gap:10px} #tx-game #tx-myseat .kk-seat{width:auto} #tx-game #tx-myseat .kk-ring{width:48px;height:48px}
  #tx-mine{flex:1;text-align:center;font-weight:800;font-size:16px;color:#eee} #tx-mine b{color:var(--sun);font-size:20px}
  #tx-game .kk-emo{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);width:min(94vw,440px);z-index:60;box-shadow:0 8px 24px rgba(0,0,0,.5)}
  #tx-toast{position:fixed;left:50%;top:20%;transform:translateX(-50%) translateY(30px);background:#111;color:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 14px;font-size:14px;opacity:0;transition:.25s;z-index:60;max-width:90vw;text-align:center;pointer-events:none}
  #tx-toast.on{opacity:1;transform:translateX(-50%)}
  #tx-over{position:fixed;inset:0;background:rgba(5,10,8,.95);z-index:55;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;gap:10px}
  #tx-over .btn{max-width:360px} #tx-over .kk-score td:not(:first-child),#tx-over .kk-score th:not(:first-child){text-align:center}
  @media (max-width:420px){ #tx-game .kk-seat{width:64px} #tx-game .kk-seat .kk-ring{width:44px;height:44px} .tx-slot.left{left:-88px} .tx-slot.right{left:30px} .kk-card.tx-c{width:52px;height:76px} .tx-row{min-width:96px} }
  @media (orientation:landscape) and (max-height:620px){ #tx-game{padding-top:4px;gap:3px} #tx-hand .kk-card{top:8px} #tx-game .kk-bottom{padding:3px 10px} #tx-game #tx-myseat .kk-ring{width:34px;height:34px} #tx-game #tx-myseat .kk-nm{display:none} #tx-game .kk-top .kk-x{width:32px;height:32px} #tx-game .kk-seat .kk-ring{width:38px;height:38px} #tx-game .kk-seat .kk-nm{font-size:10px} #tx-game .kk-fan{display:none} }
  @media (orientation:landscape) and (max-height:620px){ #tx-trick{top:52%} .kk-card.tx-c{width:42px;height:60px} .kk-card.tx-c span{font-size:17px} .kk-card.tx-c b{font-size:13px;top:20px} .kk-card.tx-c em{font-size:22px} .tx-slot.me{left:-21px;top:4px} .tx-slot.top{left:-21px;top:-66px} .tx-slot.left{left:-92px;top:-31px} .tx-slot.right{left:50px;top:-31px} #tx-tip{bottom:4px;font-size:12px;padding:4px 10px} }`;
  document.head.appendChild(css);

  const sec = document.createElement("section");
  sec.className = "screen"; sec.id = "s-trix";
  sec.innerHTML = `
    <div id="tx-setup">
      <button class="back-link" id="tx-back0"></button>
      <h1 style="margin:6px 0">👑 <span id="tx-title"></span></h1>
      <div class="card"><p class="kk-how" id="tx-how"></p></div>
      <button class="btn primary" id="tx-start" style="margin-top:14px"></button>
      <p class="level-info" id="tx-note" style="margin-top:8px"></p>
    </div>
    <div id="tx-game" style="display:none">
      <div class="kk-top"><button class="kk-x" id="tx-quit" aria-label="Back">✕</button><span class="kk-pill" id="tx-king"></span><span class="kk-pill" id="tx-contract"></span><span class="grow"></span><button class="kk-x kk-radio" id="tx-radio" aria-label="Radio">📻</button></div>
      <div id="tx-felt"><div id="tx-seats"></div><div id="tx-deck"><div class="kk-card back"></div></div><div id="tx-layout" style="display:none"></div><div id="tx-trick"></div><div id="tx-panel" style="display:none"></div><div id="tx-tip" class="kk-tip"></div></div>
      <div id="tx-hand"></div>
      <div class="kk-bottom"><div id="tx-myseat"></div><button class="kk-emo-btn" id="tx-emo-btn" aria-label="Emotes">💬</button><div id="tx-mine"></div></div>
      <div class="kk-emo" id="tx-emo" style="display:none"></div>
    </div>
    <div id="tx-over" style="display:none"></div>
    <div id="tx-toast"></div>`;
  const home = $("s-home"); home.parentNode.insertBefore(sec, home.nextSibling);
  K.register("s-trix");

  function labels(){
    $("tx-back0").textContent = tt("back"); $("tx-title").textContent = tt("title"); $("tx-how").innerHTML = tt("howText");
    $("tx-start").textContent = tt("start"); $("tx-note").textContent = tt("botsFill"); $("tx-radio").title = tt("radio");
    if (G) renderNow();
  }
  D.langCbs.push(labels); labels();
  const part = on => { $("tx-setup").style.display = on ? "none" : ""; $("tx-game").style.display = on ? "flex" : "none"; };
  $("tx-start").onclick = () => { try { D.sfx.click(); } catch(_){} part(true); try { newGame(); } catch (e){ G = null; part(false); if (window.__report) window.__report("trix.js start: " + (e && (e.stack || e.message) || e)); alert("⚠️ " + (e && e.message || e)); } };
  function quit(){ G = null; $("tx-over").style.display = "none"; $("tx-emo").style.display = "none"; part(false); D.show("s-home"); }
  $("tx-quit").onclick = () => { D.sfx.click(); quit(); };
  $("tx-back0").onclick = () => { D.sfx.click(); D.show("s-home"); };
  $("tx-radio").onclick = () => { if (D.radio) D.radio.open(); };
  $("tx-emo-btn").onclick = () => { const el = $("tx-emo"); if (el.style.display === "none"){ K.emotePanel(el, k => { K.bubble("tx-bub-0", k); if (G && Math.random() < 0.5) K.botReact("tx", 1 + (Math.random()*3|0), "good"); }); el.style.display = ""; } else el.style.display = "none"; };
  addEventListener("resize", () => { if (G) renderNow(); });

  // the home tile already exists (it was "coming soon")
  const card = $("t-trix");
  if (card){ card.disabled = false; card.onclick = () => { D.show("s-trix"); window.scrollTo(0, 0); if (!G) part(false); else render(); }; }
  if (D.isOwner) window.__trix = { get G(){ return G; }, choose, begin, play, trixMove };
})();
