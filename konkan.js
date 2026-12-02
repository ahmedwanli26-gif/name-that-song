// KONKAN – the rummy card game played across South Kurdistan.
// 2 decks + 4 jokers, 14 cards each (the first player gets 15 and starts by discarding).
// Make sets (3–4 of a rank, different suits) and runs (3+ in a row, same suit); jokers stand in for any card.
// Your first lay-down must be worth at least 51 points; after that you can add to any meld on the table.
// Empty your hand to win the round. Others score what is left in their hand (100 if they never opened). Lowest total wins.
(function(){
  const D = window.DILAN; if (!D) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ title:"Konkan", rounds:"Rounds", start:"Deal the cards", how:"How to play", back:"‹ All games",
      howText:"Make <b>sets</b> (3–4 cards of the same number, different suits) and <b>runs</b> (3+ cards in a row, same suit). Jokers can be any card.<br>On your turn: <b>draw</b> a card (from the pile or the top of the discards), lay down melds, then <b>discard</b> one card.<br>Your <b>first lay-down must be worth 51 points</b> or more. After that you can add cards to any meld on the table.<br>Empty your hand to win the round. Everyone else scores the cards left in their hand – or 100 if they never opened. <b>Lowest total wins.</b>",
      you:"You", yourTurn:"Your turn – draw a card", yourPlay:"Lay down melds, add to the table, then discard one card", waitTurn:"{n} is playing…",
      draw:"Pile", discardPile:"Discards", lay:"Lay down", discard:"Discard", sort:"Sort", undo:"Put back", konkanBtn:"Konkan!", throwBtn:"Throw", canKonkan:"You can finish – press Konkan!", tipDbl:"Tip: double-tap a card to throw it", sortedBy:"Sorted: {s}", sGroups:"sets & runs", sSuit:"suit", sRank:"number", open:"Open ({p})", cancel:"Cancel",
      needOpen:"Your first lay-down must be 51+ points (now {p})", notMeld:"Those cards don't make a set or a run", pickOne:"Pick one card to discard",
      mustUse:"You took that card from the discards – use it in a meld first", opened:"opened", cards:"{n} cards", tapMeld:"Tap a meld on the table to add the selected card(s)",
      cantAdd:"That doesn't fit that meld", roundWin:"{n} wins the round!", youWinRound:"You win the round! 🎉", nextRound:"Next round", score:"Score",
      gameOver:"Game over", winner:"{n} wins Konkan!", youWin:"You win Konkan! 🏆", again:"Play again", total:"Total", left:"left in hand",
      notOpened:"not opened",
      rulesLbl:"Rules", r_ours:"Our rules", r_classic:"Classic",
      r_oursNote:"4 jokers (25 points if left in your hand). The winner scores 0. If you take from the discards you must use that card.",
      r_classicNote:"2 jokers (15 in hand). The winner scores −30. Take from the discards = lay a set or run that turn. Lay your whole hand at once = ✋ Hand: everyone's points ×2. In the last round, a 10-card run + 4-card set (or 11 + 3) laid at once = 🃏 Konkan – you win the whole game!",
      mustLay:"You took from the discards – lay down a set or run this turn", kHand:"✋ Hand! Everyone's points are doubled", kConcan:"🃏 KONKAN! {n} wins the whole game!", kConcanMe:"🃏 KONKAN! You win the whole game!", kConcanEarly:"🃏 Konkan! Counts as a Hand – points doubled", stockEmpty:"The pile ran out – the discards were shuffled back in", round:"Round {r}/{n}", coins:"🪙 +{n} coins",
      took:"{n} took the {c}", laid:"{n} laid down {k} meld(s)", opensWith:"{n} opened with {p} points", went:"{n} went out!",
      modeLbl:"How to play", solo:"👤 Every player alone", team:"🤝 Partners (2 vs 2)", teamNote:"You play with the player opposite you. When one of you goes out, you both score 0.",
      online:"🌐 Play online", vsBots:"🤖 Play against bots", quick:"⚡ Quick play", create:"➕ New table", joinBtn:"Join", codePh:"Code", namePh:"Your name",
      needName:"Type your name first", noroom:"No table with that code", full:"That table is full", lobby:"Table {c}", share:"Send this code to your friends: {c}",
      emptySeat:"empty – a bot will sit here", startNow:"Start the game", waitHost:"Waiting for the host to start…", startsIn:"Starts in {n}s – bots fill empty seats",
      leave:"Leave", nextIn:"Next round in {n}s", hostOnly:"Only the host can do that", away:"away – a bot is playing", copied:"Copied!", bot:"bot",
      notYourTurn:"Wait for your turn", no:"You can't do that now", gone:"You left the table",
      usTeam:"Us", themTeam:"Them", teamWinsRound:"Your team wins the round! 🎉", teamLosesRound:"The other team wins the round", youTeamWin:"Your team wins Konkan! 🏆", themTeamWin:"The other team wins Konkan", partner:"partner" },
    kmr:{ title:"Konkan", rounds:"Ger", start:"Qertan belav bike", how:"Çawa tê lîstin", back:"‹ Hemû lîstik",
      howText:"<b>Kom</b> (3–4 qertên heman hejmarê, rengên cuda) û <b>rêz</b> (3+ qertên li pey hev, heman reng) çêke. Joker dikare her qert be.<br>Di dora xwe de: qertekê <b>bikişîne</b> (ji desteyê an ya herî jor a qertên avêtî), kom û rêzan deyne, paşê qertekê <b>bavêje</b>.<br><b>Danîna te ya yekem divê herî kêm 51 xal be.</b> Paşê tu dikarî qertan li her kom û rêzê li ser maseyê zêde bikî.<br>Destê xwe vala bike û gerê bibe. Yên din xalên qertên di destê xwe de dinivîsin – an 100 heke venekiribin. <b>Kêmtirîn kom qezenc dike.</b>",
      you:"Tu", yourTurn:"Dora te ye – qertekê bikişîne", yourPlay:"Kom û rêzan deyne, li maseyê zêde bike, paşê qertekê bavêje", waitTurn:"{n} dilîze…",
      draw:"Deste", discardPile:"Avêtî", lay:"Deyne", discard:"Bavêje", sort:"Rêz bike", undo:"Vegerîne", konkanBtn:"Konkan!", throwBtn:"Bavêje", canKonkan:"Tu dikarî biqedînî – Konkan! bitikîne", tipDbl:"Şîret: du caran li kartekê bixe da ku bavêjî", sortedBy:"Rêz: {s}", sGroups:"kom û rêzik", sSuit:"cure", sRank:"hejmar", open:"Veke ({p})", cancel:"Betal",
      needOpen:"Danîna yekem divê 51+ xal be (niha {p})", notMeld:"Ev qert ne kom in ne jî rêz", pickOne:"Qertekê ji bo avêtinê hilbijêre",
      mustUse:"Te ev qert ji avêtiyan girt – pêşî wê di komekê de bikar bîne", opened:"vekir", cards:"{n} qert", tapMeld:"Li komeke li ser maseyê bitikîne da ku qertên hilbijartî lê zêde bikî",
      cantAdd:"Ev li wê komê nayê", roundWin:"{n} ger qezenc kir!", youWinRound:"Te ger qezenc kir! 🎉", nextRound:"Gera din", score:"Xal",
      gameOver:"Lîstik qediya", winner:"{n} Konkan qezenc kir!", youWin:"Te Konkan qezenc kir! 🏆", again:"Dîsa bilîze", total:"Giştî", left:"di dest de ma",
      notOpened:"venekir",
      rulesLbl:"Qeyd", r_ours:"Qeydên me", r_classic:"Klasîk",
      r_oursNote:"4 joker (25 xal heke di destê te de bimîne). Yê ku biqedîne 0 digire. Heke tu ji avêtiyan bigirî, divê tu wê qertê bikar bînî.",
      r_classicNote:"2 joker (15 di dest de). Yê ku biqedîne −30 digire. Ji avêtiyan girtin = di wê dorê de kom an rêzekê deyne. Hemû destê xwe bi carekê deyne = ✋ Dest: xalên her kesî ×2. Di gera dawî de rêzeke 10 qertî + komeke 4 qertî (an 11 + 3) bi carekê = 🃏 Konkan – tu tevahiya lîstikê qezenc dikî!",
      mustLay:"Te ji avêtiyan girt – di vê dorê de kom an rêzekê deyne", kHand:"✋ Dest! Xalên her kesî du qat in", kConcan:"🃏 KONKAN! {n} tevahiya lîstikê qezenc dike!", kConcanMe:"🃏 KONKAN! Tu tevahiya lîstikê qezenc dikî!", kConcanEarly:"🃏 Konkan! Wek Dest tê hesibandin – xal du qat", stockEmpty:"Deste qediya – qertên avêtî dîsa hatin tevlihevkirin", round:"Ger {r}/{n}", coins:"🪙 +{n} pere",
      took:"{n} {c} girt", laid:"{n} {k} kom danî", opensWith:"{n} bi {p} xalan vekir", went:"{n} destê xwe vala kir!",
      modeLbl:"Çawa bilîzî", solo:"👤 Her kes bi tenê", team:"🤝 Hevpar (2 li hember 2)", teamNote:"Tu bi lîstikvanê hemberî xwe re dilîzî. Dema yek ji we destê xwe vala bike, her du jî 0 xal digirin.",
      online:"🌐 Serhêl bilîze", vsBots:"🤖 Li dijî botan", quick:"⚡ Lîstika bilez", create:"➕ Maseya nû", joinBtn:"Tevlî bibe", codePh:"Kod", namePh:"Navê te",
      needName:"Pêşî navê xwe binivîse", noroom:"Maseyek bi vî kodî tune", full:"Ew mase tije ye", lobby:"Mase {c}", share:"Vî kodî ji hevalên xwe re bişîne: {c}",
      emptySeat:"vala – bot dê li vir rûne", startNow:"Lîstikê dest pê bike", waitHost:"Li benda xwediyê maseyê…", startsIn:"Di {n} çirkeyan de dest pê dike – bot cihên vala tijî dikin",
      leave:"Derkeve", nextIn:"Gera din di {n} çirkeyan de", hostOnly:"Tenê xwediyê maseyê dikare", away:"ne li vir e – bot dilîze", copied:"Hat kopîkirin!", bot:"bot",
      notYourTurn:"Li benda dora xwe be", no:"Niha nabe", gone:"Te mase berda",
      usTeam:"Em", themTeam:"Ew", teamWinsRound:"Tîma te ger qezenc kir! 🎉", teamLosesRound:"Tîma din ger qezenc kir", youTeamWin:"Tîma te Konkan qezenc kir! 🏆", themTeamWin:"Tîma din Konkan qezenc kir", partner:"hevpar" },
    ckb:{ title:"کۆنکان", rounds:"گەڕ", start:"کاغەزەکان دابەش بکە", how:"چۆن یاری دەکرێت", back:"› هەموو یارییەکان",
      howText:"<b>کۆمەڵ</b> (٣–٤ کاغەزی هەمان ژمارە، جۆری جیاواز) و <b>زنجیرە</b> (٣+ کاغەزی بەدوای یەکدا، هەمان جۆر) دروست بکە. جۆکەر دەتوانێت هەر کاغەزێک بێت.<br>لە نۆرەی خۆتدا: کاغەزێک <b>هەڵبگرە</b> (لە دەستە یان سەرەوەی فڕێدراوەکان)، کۆمەڵ و زنجیرە دابنێ، پاشان کاغەزێک <b>فڕێ بدە</b>.<br><b>یەکەم دانانت دەبێت لانیکەم ٥١ خاڵ بێت.</b> دواتر دەتوانیت کاغەز بخەیتە سەر هەر کۆمەڵێکی سەر مێز.<br>دەستت بەتاڵ بکە و گەڕەکە بیبەرەوە. ئەوانی تر خاڵی کاغەزەکانی دەستیان دەنووسن – یان ١٠٠ ئەگەر نەیانکردبێتەوە. <b>کەمترین کۆ دەیباتەوە.</b>",
      you:"تۆ", yourTurn:"نۆرەی تۆیە – کاغەزێک هەڵبگرە", yourPlay:"کۆمەڵ دابنێ، بخەرە سەر مێز، پاشان کاغەزێک فڕێ بدە", waitTurn:"{n} یاری دەکات…",
      draw:"دەستە", discardPile:"فڕێدراو", lay:"دابنێ", discard:"فڕێی بدە", sort:"ڕێکی بخە", undo:"بیگەڕێنەوە", konkanBtn:"کۆنکان!", throwBtn:"فڕێی بدە", canKonkan:"دەتوانیت تەواوی بکەیت – کۆنکان! دابگرە", tipDbl:"ئامۆژگاری: دوو جار لە کارتێک بدە بۆ فڕێدانی", sortedBy:"ڕیزکردن: {s}", sGroups:"کۆمەڵ و زنجیرە", sSuit:"جۆر", sRank:"ژمارە", open:"بیکەرەوە ({p})", cancel:"پاشگەزبوونەوە",
      needOpen:"یەکەم دانان دەبێت ٥١+ خاڵ بێت (ئێستا {p})", notMeld:"ئەم کاغەزانە نە کۆمەڵن نە زنجیرە", pickOne:"یەک کاغەز بۆ فڕێدان هەڵبژێرە",
      mustUse:"ئەم کاغەزەت لە فڕێدراوەکان هەڵگرت – سەرەتا لە کۆمەڵێکدا بەکاری بهێنە", opened:"کردیەوە", cards:"{n} کاغەز", tapMeld:"کرتە لە کۆمەڵێکی سەر مێز بکە بۆ زیادکردنی کاغەزە هەڵبژێردراوەکان",
      cantAdd:"ئەمە لەگەڵ ئەو کۆمەڵە ناگونجێت", roundWin:"{n} گەڕەکەی بردەوە!", youWinRound:"تۆ گەڕەکەت بردەوە! 🎉", nextRound:"گەڕی دواتر", score:"خاڵ",
      gameOver:"یاری تەواو بوو", winner:"{n} کۆنکانی بردەوە!", youWin:"تۆ کۆنکانت بردەوە! 🏆", again:"دووبارە یاری بکە", total:"کۆ", left:"لە دەستدا ماوە",
      notOpened:"نەیکردەوە",
      rulesLbl:"یاسا", r_ours:"یاساکانی خۆمان", r_classic:"کلاسیک",
      r_oursNote:"٤ جۆکەر (٢٥ خاڵ ئەگەر لە دەستتدا بمێنێتەوە). براوە ٠ وەردەگرێت. ئەگەر لە فڕێدراوەکان هەڵبگریت، دەبێت ئەو کاغەزە بەکاربهێنیت.",
      r_classicNote:"٢ جۆکەر (١٥ لە دەستدا). براوە −٣٠ وەردەگرێت. هەڵگرتن لە فڕێدراوەکان = لەو نۆرەیەدا کۆمەڵ یان زنجیرەیەک دابنێ. هەموو دەستت بە یەکجار دابنێ = ✋ دەست: خاڵی هەمووان ×٢. لە دوایین گەڕدا زنجیرەیەکی ١٠ کاغەزی + کۆمەڵێکی ٤ کاغەزی (یان ١١ + ٣) بە یەکجار = 🃏 کۆنکان – هەموو یارییەکە دەبەیتەوە!",
      mustLay:"لە فڕێدراوەکان هەڵتگرت – لەم نۆرەیەدا کۆمەڵ یان زنجیرەیەک دابنێ", kHand:"✋ دەست! خاڵی هەمووان دوو هێندە دەبێت", kConcan:"🃏 کۆنکان! {n} هەموو یارییەکە دەباتەوە!", kConcanMe:"🃏 کۆنکان! تۆ هەموو یارییەکە دەبەیتەوە!", kConcanEarly:"🃏 کۆنکان! وەک دەست حیساب دەکرێت – خاڵ دوو هێندە", stockEmpty:"دەستە تەواو بوو – فڕێدراوەکان دووبارە تێکەڵ کران", round:"گەڕ {r}/{n}", coins:"🪙 +{n} پارە",
      took:"{n} {c}ی هەڵگرت", laid:"{n} {k} کۆمەڵی دانا", opensWith:"{n} بە {p} خاڵ کردیەوە", went:"{n} دەستی بەتاڵ کرد!",
      modeLbl:"چۆن یاری بکەیت", solo:"👤 هەر کەس بە تەنیا", team:"🤝 هاوبەش (٢ بەرامبەر ٢)", teamNote:"تۆ لەگەڵ یاریزانی بەرامبەرت یاری دەکەیت. کاتێک یەکێکتان دەستی بەتاڵ کرد، هەردووکتان ٠ خاڵ وەردەگرن.",
      online:"🌐 یاریی ئۆنلاین", vsBots:"🤖 دژی بۆتەکان", quick:"⚡ یاریی خێرا", create:"➕ مێزی نوێ", joinBtn:"بەشداربە", codePh:"کۆد", namePh:"ناوت",
      needName:"سەرەتا ناوت بنووسە", noroom:"مێزێک بەم کۆدە نییە", full:"ئەو مێزە پڕە", lobby:"مێز {c}", share:"ئەم کۆدە بۆ هاوڕێکانت بنێرە: {c}",
      emptySeat:"بەتاڵ – بۆتێک لێرە دادەنیشێت", startNow:"یارییەکە دەست پێبکە", waitHost:"چاوەڕێی خاوەنی مێز…", startsIn:"لە {n} چرکەدا دەست پێدەکات – بۆتەکان شوێنە بەتاڵەکان پڕ دەکەنەوە",
      leave:"دەرچوون", nextIn:"گەڕی دواتر لە {n} چرکەدا", hostOnly:"تەنها خاوەنی مێز دەتوانێت", away:"لێرە نییە – بۆت یاری دەکات", copied:"کۆپی کرا!", bot:"بۆت",
      notYourTurn:"چاوەڕێی نۆرەی خۆت بکە", no:"ئێستا ناکرێت", gone:"مێزەکەت بەجێهێشت",
      usTeam:"ئێمە", themTeam:"ئەوان", teamWinsRound:"تیمەکەت گەڕەکەی بردەوە! 🎉", teamLosesRound:"تیمەکەی تر گەڕەکەی بردەوە", youTeamWin:"تیمەکەت کۆنکانی بردەوە! 🏆", themTeamWin:"تیمەکەی تر کۆنکانی بردەوە", partner:"هاوبەش" }
  };
  const tt = (k, v = {}) => ((TXT[D.getLang()] || TXT.en)[k] ?? TXT.en[k]).replace(/\{(\w)\}/g, (_, x) => v[x] ?? "");

  // ---------------- cards and rules (konkan-rules.js, shared with the server) ----------------
  const KR = window.KonkanRules; if (!KR) return;
  const { SUITS, RANKS, handValue, cardName, analyse, bestMelds, addToMeld, keepScore } = KR;
  const RED = [false, true, true, false];
  const newDeck = () => KR.newDeck(D.shuffle, RS());

  // ---------------- game state ----------------
  const BOTS = ["Zana", "Narin", "Kawa", "Roj", "Dilan", "Ronya", "Ari", "Berfîn"];
  let G = null, nRounds = 3, kkMode = "solo", kkRules = "ours";
  try { kkRules = localStorage.getItem("wsi-konkan-rules") === "classic" ? "classic" : "ours"; } catch(_){}
  const RS = () => KR.rulesOf(G && G.rulesName);
  const classic = () => !!(G && G.rulesName === "classic");
  const freshTurn = () => { G.tl = { openedNow:false, added:false, melds:[] }; };
  const ON = { id:null, code:null, es:null, v:null, order:[], skew:0, awarded:false, sortBy:"groups", botLooks:{} };   // online table state
  try { nRounds = +localStorage.getItem("wsi-konkan-rounds") || 3; kkMode = localStorage.getItem("wsi-konkan-mode") === "team" ? "team" : "solo"; } catch(_){}
  const teamOf = i => i % 2;                 // partners sit opposite: you + top, right + left
  function newGame(){
    const names = D.shuffle(BOTS.slice()).slice(0, 3);
    G = { players:[{ name:tt("you"), me:true, look:D.myLook(), key:"me:" + JSON.stringify(D.myLookRaw()) }, ...names.map(n => ({ name:n, look:D.randomLook(), key:"bot:" + n + Math.random() }))]
            .map(p => Object.assign(p, { total:0, hand:[], opened:false, lvl:p.me ? (D.level ? D.level() : 1) : (D.botLevel ? D.botLevel(p.name) : 5) })),
          round:0, rounds:nRounds, teams:kkMode === "team", rulesName:kkRules, dealer:Math.floor(Math.random()*4), melds:[], stock:[], pile:[], turn:0, phase:"draw", sel:new Set(), pending:[], mustUse:null, sortBy:"groups", log:"", busy:false, over:false };
    newRound();
  }
  function newRound(){
    G.round++; G.melds = []; G.pending = []; G.mustUse = null; G.sel.clear(); G.roundOver = false;
    const deck = newDeck(); G.stock = deck; G.pile = [];
    G.players.forEach(p => { p.hand = []; p.opened = false; });
    for (let k = 0; k < 14; k++) G.players.forEach(p => p.hand.push(G.stock.pop()));
    G.dealer = (G.dealer + 1) % 4; G.turn = G.dealer;
    G.players[G.turn].hand.push(G.stock.pop());          // the first player starts with 15 and only discards
    G.phase = "play"; G.firstTurn = true; G.turnStart = performance.now(); freshTurn();
    sortHand(G.players[0]);
    render(); if (G.turn !== 0) botTurn(); else msg(tt("yourPlay"));
  }
  const suitKey = c => c.j ? 999 : c.s*20 + c.r, rankKey = c => c.j ? 999 : c.r*4 + c.s;
  // the sets and runs hidden in a hand (remembered, because it is asked for on every redraw)
  let groupMemo = { k:"", g:[] };
  function handGroups(hand){
    const k = hand.map(c => c.id).sort((a, b) => a - b).join(",");
    if (k !== groupMemo.k) groupMemo = { k, g:hand.length >= 3 ? bestMelds(hand, false).melds : [] };
    return groupMemo.g;
  }
  function groupOrder(hand){
    const groups = handGroups(hand), used = new Set(groups.flat().map(c => c.id));
    return groups.map(m => (analyse(m) || { cards:m }).cards).flat().concat(hand.filter(c => !used.has(c.id)).sort((a, b) => suitKey(a) - suitKey(b)));
  }
  function sortHand(p){
    if (G.sortBy === "groups"){ p.hand = groupOrder(p.hand); return; }
    const key = G.sortBy === "suit" ? suitKey : rankKey;
    p.hand.sort((a, b) => key(a) - key(b));
  }
  // can you lay everything down and throw the last card right now?
  function finishPlan(){
    if (!G || G.turn !== 0 || G.phase !== "play" || G.roundOver || G.pending.length) return null;
    const hand = me().hand; if (hand.length < 4) return null;
    const bm = bestMelds(hand, true), used = new Set(bm.melds.flat().map(c => c.id)), left = hand.filter(c => !used.has(c.id));
    if (left.length !== 1 || (G.mustUse && !used.has(G.mustUse.id)) || (!me().opened && bm.value < 51)) return null;
    return { melds:bm.melds, last:left[0] };
  }
  async function doKonkan(){
    const plan = finishPlan(); if (!plan) return;
    if (G.online){
      for (const m of plan.melds) await send({ a:"lay", cards:m.map(c => c.id) });
      if (!ON.v || !ON.v.players[ON.v.me].opened) await send({ a:"open" });
      await send({ a:"discard", cards:[plan.last.id] }); G.sel.clear(); return;
    }
    for (const m of plan.melds){ G.sel = new Set(m.map(c => c.id)); onLay(); if (!G || G.roundOver) return; }
    if (!me().opened) onOpen();
    if (!G || G.roundOver) return;
    G.sel = new Set([plan.last.id]); onDiscard();
  }
  function drawStock(p){
    if (!G.stock.length){
      const top = G.pile.pop(); G.stock = D.shuffle(G.pile); G.pile = top ? [top] : []; note(tt("stockEmpty"));
      if (!G.stock.length){ endRound(-1); return null; }
    }
    const c = G.stock.pop(); p.hand.push(c); return c;
  }
  function removeFromHand(p, cards){ const ids = new Set(cards.map(c => c.id)); p.hand = p.hand.filter(c => !ids.has(c.id)); }
  function checkOut(pi){ if (!G.players[pi].hand.length){ endRound(pi); return true; } return false; }

  // ---------------- the human player ----------------
  const me = () => G.players[0];
  const selCards = () => me().hand.filter(c => G.sel.has(c.id));
  function onDrawStock(){
    if (G && G.online){ if (G.turn === 0 && G.phase === "draw") send({ a:"draw" }); return; }
    if (!G || G.turn !== 0 || G.phase !== "draw" || G.busy) return;
    const c = drawStock(me()); if (!c) return; G.lastDrawn = c.id;
    G.phase = "play"; D.sfx.click(); msg(tt("yourPlay")); render();
  }
  function onTakePile(){
    if (G && G.online){ if (G.turn === 0 && G.phase === "draw" && G.pile.length){ ON.selectTaken = true; send({ a:"take" }); } return; }
    if (!G || G.turn !== 0 || G.phase !== "draw" || G.busy || !G.pile.length) return;
    const c = G.pile.pop(); me().hand.push(c); G.mustUse = c; G.lastDrawn = c.id;
    G.phase = "play"; G.sel.clear(); G.sel.add(c.id); D.sfx.click(); msg(tt("mustUse")); render();
  }
  function onUndoTake(){
    if (G && G.online){ send({ a:"undo" }); return; }
    if (!G.mustUse || G.pending.length) return;
    removeFromHand(me(), [G.mustUse]); G.pile.push(G.mustUse); G.mustUse = null; G.phase = "draw"; G.sel.clear(); msg(tt("yourTurn")); render();
  }
  function onLay(){
    if (!G || G.turn !== 0 || G.phase !== "play") return;
    const cards = selCards(), a = analyse(cards);
    if (G.online){ if (!a){ toast(tt("notMeld")); D.beep(false); return; } send({ a:"lay", cards:cards.map(c => c.id) }); G.sel.clear(); return; }
    if (!a){ toast(tt("notMeld")); D.beep(false); return; }
    removeFromHand(me(), cards); G.sel.clear();
    if (me().opened){ G.melds.push({ id:Math.random(), owner:0, type:a.type, cards:a.cards, value:a.value }); G.tl.melds.push(a.cards); if (G.mustUse && (cards.includes(G.mustUse) || classic())) G.mustUse = null; D.sfx.click(); if (checkOut(0)) return; }
    else { G.pending.push({ type:a.type, cards:a.cards, value:a.value }); }
    render();
  }
  function pendingValue(){ return G.pending.reduce((s, m) => s + m.value, 0); }
  function onOpen(){
    if (G.online){ if (pendingValue() < 51) toast(tt("needOpen", { p:pendingValue() })); else { send({ a:"open" }); D.beep(true); } return; }
    if (pendingValue() < 51){ toast(tt("needOpen", { p:pendingValue() })); return; }
    G.pending.forEach(m => { G.melds.push({ id:Math.random(), owner:0, type:m.type, cards:m.cards, value:m.value }); G.tl.melds.push(m.cards); if (G.mustUse && (m.cards.includes(G.mustUse) || classic())) G.mustUse = null; });
    G.pending = []; me().opened = true; G.tl.openedNow = true; D.beep(true); botReact("open", 0); if (checkOut(0)) return; render();
  }
  function onCancelPending(){ if (G.online){ send({ a:"cancel" }); return; } G.pending.forEach(m => me().hand.push(...m.cards)); G.pending = []; render(); }
  function onMeldTap(m){
    if (!G || G.turn !== 0 || G.phase !== "play") return;
    const cards = selCards(); if (!cards.length){ toast(tt("tapMeld")); return; }
    if (!me().opened){ toast(tt("needOpen", { p:pendingValue() })); return; }
    if (G.online){ send({ a:"add", cards:cards.map(c => c.id), meld:m.id }); G.sel.clear(); return; }
    const r = addToMeld(m, cards);
    if (!r){ toast(tt("cantAdd")); D.beep(false); return; }
    removeFromHand(me(), cards); if (r !== true) me().hand.push(r); G.tl.added = true;
    if (G.mustUse && cards.includes(G.mustUse) && !classic()) G.mustUse = null;
    G.sel.clear(); D.sfx.click(); if (checkOut(0)) return; render();
  }
  function onDiscard(){
    if (!G || G.turn !== 0 || G.phase !== "play") return;
    const cards = selCards(); if (cards.length !== 1){ toast(tt("pickOne")); return; }
    if (G.mustUse){ toast(tt(classic() ? "mustLay" : "mustUse")); return; }
    if (G.online){ send({ a:"discard", cards:[cards[0].id] }); G.sel.clear(); return; }
    if (G.pending.length) onCancelPending();
    removeFromHand(me(), cards); G.pile.push(cards[0]); G.sel.clear(); G.firstTurn = false; D.sfx.click();
    if (checkOut(0)) return;
    nextTurn();
  }
  function nextTurn(){
    G.turn = (G.turn + 1) % 4; G.phase = "draw"; G.lastDrawn = null; G.turnStart = performance.now(); G.nudged = false; freshTurn(); render();
    if (G.turn === 0) msg(tt("yourTurn")); else botTurn();
  }

  // ---------------- emotes and Kurdish phrases ----------------
  const PHRASES = [
    { k:"biji",   kmr:"Biji! 🎉",          ckb:"بژی! 🎉" },
    { k:"dest",   kmr:"Dest xweş! 👏",     ckb:"دەستخۆش! 👏" },
    { k:"sabas",  kmr:"Şabaş! 🌟",         ckb:"شاباش! 🌟" },
    { k:"bext",   kmr:"Bextê te xweş be! 🍀", ckb:"بەختت خۆش بێت! 🍀" },
    { k:"lez",    kmr:"Lez bike! ⏰",       ckb:"خێرا بکە! ⏰" },
    { k:"ax",     kmr:"Ax! 😩",            ckb:"ئاخ! 😩" },
    { k:"wey",    kmr:"Wey! 😮",           ckb:"وەی! 😮" },
    { k:"bas",    kmr:"Baş bû! 🤝",        ckb:"باش بوو! 🤝" } ];
  const EMOJIS = ["😂", "😎", "😮", "😤", "🔥", "❤️"];
  const phraseText = k => { const ph = PHRASES.find(x => x.k === k); return ph ? (D.getLang() === "ckb" ? ph.ckb : ph.kmr) : k; };
  const bubT = {};
  function bubble(i, text){
    const el = $("kk-bub-" + i); if (!el) return;
    G.bub = G.bub || {}; G.bub[i] = { text, until:performance.now() + 2600 };
    el.textContent = text; el.classList.add("on"); clearTimeout(bubT[i]); bubT[i] = setTimeout(() => { const e2 = $("kk-bub-" + i); if (e2) e2.classList.remove("on"); }, 2600);
  }
  function say(i, k){ G && (G.lastSay = G.lastSay || {}); bubble(i, PHRASES.some(x => x.k === k) ? phraseText(k) : k); }
  // the bots sometimes react to what happens at the table
  function botReact(kind, who){
    if (!G || G.online) return;
    const pool = { open:["dest", "sabas", "wey"], out:["biji", "dest", "ax", "bas"], take:["wey", "ax"], slow:["lez"] }[kind] || [];
    G.players.forEach((p, i) => { if (i === 0 || i === who || Math.random() > 0.3 || !pool.length) return;
      setTimeout(() => say(i, pool[(Math.random()*pool.length)|0]), 300 + Math.random()*900); });
  }

  // ---------------- the turn clock ----------------
  const TURN_SEC = 45;
  function autoPlay(){
    if (!G || G.turn !== 0 || G.roundOver) return;
    if (G.mustUse && !G.pending.length) onUndoTake();
    if (G.pending.length) onCancelPending();
    if (G.phase === "draw") onDrawStock();
    if (!G || G.turn !== 0 || G.phase !== "play") return;
    const h = me().hand, pick = h.slice().sort((a, b) => keepScore(a, h) - keepScore(b, h))[0];
    G.sel.clear(); G.sel.add(pick.id); G.mustUse = null; onDiscard();
  }
  setInterval(() => {
    if (!G || G.roundOver || !document.querySelector("#s-konkan.on")) return;
    const el = document.querySelector(".kk-seat.on .kk-ring");
    if (G.online){ const left = Math.max(0, (G.turnEndsAt - (Date.now() + ON.skew))/(TURN_SEC*1000)); if (el) el.style.setProperty("--p", (left*100).toFixed(1)); return; }
    const limit = G.turn === 0 ? TURN_SEC : 6, left = Math.max(0, 1 - (performance.now() - (G.turnStart || 0))/1000/limit);
    if (el) el.style.setProperty("--p", (left*100).toFixed(1));
    if (G.turn === 0 && left < 0.25 && !G.nudged){ G.nudged = true; botReact("slow", 0); }
    if (G.turn === 0 && left <= 0) autoPlay();
  }, 200);

  // ---------------- the bots ----------------
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function tableFits(c){ return G.melds.some(m => analyse(m.cards.concat([c])) ); }
  async function botTurn(){
    const pi = G.turn, p = G.players[pi]; G.busy = true; msg(tt("waitTurn", { n:p.name })); render();
    const alive = () => G && G.players[pi] === p && !G.roundOver;
    await wait(650);
    if (!alive()) return;
    // draw: take the discard only when it helps right now
    if (G.phase === "draw"){
      const top = G.pile[G.pile.length - 1]; let took = false;
      if (top){
        const bm = bestMelds(p.hand.concat([top]), true), usesTop = bm.melds.some(m => m.includes(top));
        if (classic() ? usesTop && (p.opened || bm.value >= 51) : (p.opened && (usesTop || tableFits(top))) || (!p.opened && usesTop && bm.value >= 51)){
          G.pile.pop(); p.hand.push(top); took = true; note(tt("took", { n:p.name, c:cardName(top) })); if (Math.random() < 0.5) botReact("take", pi);
        }
      }
      if (!took){ if (!drawStock(p)) return; }
      G.phase = "play"; render(); await wait(450);
      if (!alive()) return;
    }
    // lay down
    const bm = bestMelds(p.hand, true);
    if (bm.melds.length && (p.opened || bm.value >= 51)){
      if (!p.opened){ note(tt("opensWith", { n:p.name, p:bm.value })); botReact("open", pi); G.tl.openedNow = true; }
      else note(tt("laid", { n:p.name, k:bm.melds.length }));
      p.opened = true;
      bm.melds.forEach(cards => { const a = analyse(cards); removeFromHand(p, cards); G.tl.melds.push(a.cards); G.melds.push({ id:Math.random(), owner:pi, type:a.type, cards:a.cards, value:a.value }); });
      D.sfx.click(); render(); await wait(450);
      if (!alive()) return;
    }
    // add single cards to melds on the table (keep at least one card to discard)
    if (p.opened){
      let added = true;
      while (added && p.hand.length > 1){
        added = false;
        for (const c of p.hand.slice()){
          if (c.j && p.hand.length > 2) continue;
          const m = G.melds.find(m => { const a = analyse(m.cards.concat([c])); return a && a.type === m.type; });
          if (m && p.hand.length > 1){ addToMeld(m, [c]); removeFromHand(p, [c]); added = true; G.tl.added = true; break; }
        }
      }
      render();
    }
    if (checkOut(pi)) return;
    // discard the least useful card
    const pick = p.hand.slice().sort((a, b) => keepScore(a, p.hand) - keepScore(b, p.hand))[0];
    removeFromHand(p, [pick]); G.pile.push(pick); D.sfx.click();
    G.busy = false;
    if (checkOut(pi)) return;
    await wait(300);
    if (!alive()) return;
    nextTurn();
  }

  // ---------------- end of a round / the game ----------------
  function endRound(winner){
    G.roundOver = true; G.busy = false;
    if (winner >= 0) botReact("out", winner);
    const kind = winner >= 0 ? KR.winKind(RS(), G.tl) : "normal";
    const pts = KR.roundScores(RS(), G.players, winner, G.teams, kind);
    const rows = G.players.map((p, i) => { p.total += pts[i]; return { p, pts:pts[i], i }; });
    if (D.event){ const one = winner === 0 && G.tl.openedNow && !G.tl.added;
      D.event("kkRound", { won:winner >= 0 && (winner === 0 || (G.teams && teamOf(winner) === 0)), wonMe:winner === 0, oneGo:one, concan:one && KR.isConcan(G.tl.melds) }); }
    const teamTotal = t => G.players.filter((_, i) => teamOf(i) === t).reduce((s, p) => s + p.total, 0);
    const last = G.round >= G.rounds, concanWin = kind === "concan" && last;
    if (winner === 0) D.beep(true); else if (winner > 0) D.beep(false);
    let ranking = G.players.slice().sort((a, b) => a.total - b.total);
    if (concanWin) ranking = [G.players[winner]].concat(ranking.filter(p => p !== G.players[winner]));
    let html = `<div class="kk-big">${winner === 0 ? tt("youWinRound") : winner > 0 ? (G.teams && teamOf(winner) === 0 ? tt("teamWinsRound") : tt("roundWin", { n:D.esc(G.players[winner].name) })) : tt("stockEmpty")}</div>` + kindLine(kind, last, winner >= 0 ? G.players[winner].name : "", winner === 0);
    if (G.teams) html += `<div class="kk-teams"><span class="us">${tt("usTeam")}: <b>${teamTotal(0)}</b></span><span class="them">${tt("themTeam")}: <b>${teamTotal(1)}</b></span></div>`;
    html += `<table class="kk-score"><tr><th></th><th>${tt("score")}</th><th>${tt("total")}</th></tr>` +
      rows.map(r => `<tr class="${r.p.me ? "me" : ""}"><td>${D.esc(r.p.name)}${r.i === winner ? " 🏆" : !r.p.opened ? ` <small>${tt("notOpened")}</small>` : ""}</td><td>${signed(r.pts)}</td><td><b>${r.p.total}</b></td></tr>`).join("") + "</table>";
    if (last){
      G.over = true;
      const win = ranking[0];
      let myRank = ranking.indexOf(me()) + 1;
      if (G.teams) myRank = concanWin ? (teamOf(winner) === 0 ? 1 : 3) : teamTotal(0) <= teamTotal(1) ? 1 : 3;
      const coins = myRank === 1 ? 40 : myRank === 2 ? 20 : 8;
      D.addCoins(coins); if (D.event) D.event("kkGame", { won:myRank === 1, team:G.teams, online:false });
      const headline = G.teams ? (myRank === 1 ? tt("youTeamWin") : tt("themTeamWin")) : win.me ? tt("youWin") : tt("winner", { n:D.esc(win.name) });
      html = `<div class="kk-big">${tt("gameOver")}</div><div class="kk-big" style="font-size:22px">${headline}</div>` + html.replace(/^<div class="kk-big">[^<]*<\/div>/, "") +
        `<p class="kk-coins">${tt("coins", { n:coins })}</p><button class="btn primary" id="kk-again">${tt("again")}</button><button class="btn ghost" id="kk-home" style="margin-top:8px">${tt("back")}</button>`;
      if (myRank === 1){ D.sfx.fanfare(); setTimeout(D.confettiShower, 200); }
    } else html += `<button class="btn primary" id="kk-next">${tt("nextRound")}</button>`;
    $("kk-over").innerHTML = html; $("kk-over").style.display = "";
    const n = $("kk-next"); if (n) n.onclick = () => { $("kk-over").style.display = "none"; newRound(); };
    const a = $("kk-again"); if (a) a.onclick = () => { $("kk-over").style.display = "none"; newGame(); };
    const h = $("kk-home"); if (h) h.onclick = () => { $("kk-over").style.display = "none"; G = null; D.show("s-home"); };
    render();
  }

  const signed = n => n > 0 ? "+" + n : String(n);
  function kindLine(kind, last, name, isMe){
    if (kind === "concan" && last && isMe) return `<div class="kk-kind gold">${tt("kConcanMe")}</div>`;
    if (kind === "hand") return `<div class="kk-kind">${tt("kHand")}</div>`;
    if (kind === "concan") return `<div class="kk-kind gold">${last ? tt("kConcan", { n:D.esc(name) }) : tt("kConcanEarly")}</div>`;
    return "";
  }
  // ---------------- drawing the table ----------------
  function cardHTML(c, extra = ""){
    if (c.j) return `<div class="kk-card joker ${extra}" data-id="${c.id}"><span>🃏</span><i>JOKER</i></div>`;
    return `<div class="kk-card ${RED[c.s] ? "red" : ""} ${extra}" data-id="${c.id}"><span>${RANKS[c.r]}</span><b>${SUITS[c.s]}</b><em>${SUITS[c.s]}</em></div>`;
  }
  let toastT = 0;
  function toast(t){ const el = $("kk-toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 2200); }
  function msg(t){ G.log = t; const el = $("kk-msg"); if (el) el.textContent = t; }
  function note(t){ toast(t); }
  // seats: you at the bottom, then counter-clockwise: right, top, left
  const SEAT_POS = ["me", "right", "top", "left"];
  function fanHTML(n){
    const k = Math.min(n, 9); let h = "";
    for (let j = 0; j < k; j++) h += `<i style="transform:rotate(${k > 1 ? -38 + j*76/(k - 1) : 0}deg)"></i>`;
    return h;
  }
  function seatHTML(p, i){
    const pic = D.portrait(p.look, p.key);
    return `<div class="kk-seat ${SEAT_POS[i]} ${G.turn === i && !G.roundOver ? "on" : ""} ${G.teams ? (teamOf(i) === 0 ? "us" : "them") : ""}" data-seat="${i}">
      ${p.me ? "" : `<div class="kk-fan">${fanHTML(p.hand.length)}</div>`}
      <div class="kk-ring"><div class="kk-av">${pic ? `<img src="${pic}" alt="">` : "👤"}</div>${p.lvl ? `<b class="kk-lv">${p.lvl}</b>` : ""}</div>
      <div class="kk-nm">${D.esc(p.name)}${G.teams && i === 2 ? ` <small>🤝</small>` : ""}</div>
      <div class="kk-info">${p.me ? "" : `🂠 ${p.hand.length}`}${p.opened ? ` <span class="ok">✓</span>` : ""} <span class="tot">${p.total}</span></div>
      <div class="kk-bubble${G.bub && G.bub[i] && G.bub[i].until > performance.now() ? " on" : ""}" id="kk-bub-${i}">${G.bub && G.bub[i] ? D.esc(G.bub[i].text) : ""}</div>
    </div>`;
  }
  function render(){
    if (!G) return;
    const P = G.players;
    $("kk-round").textContent = tt("round", { r:G.round, n:G.rounds });
    const tsc = $("kk-teamscore");
    if (G.teams){ const tot = t => P.filter((_, i) => teamOf(i) === t).reduce((s, p) => s + p.total, 0);
      tsc.style.display = ""; tsc.innerHTML = `<span class="us">${tt("usTeam")} ${tot(0)}</span> · <span class="them">${tt("themTeam")} ${tot(1)}</span>`; }
    else tsc.style.display = "none";
    $("kk-seats").innerHTML = [1, 2, 3].map(i => seatHTML(P[i], i)).join("");
    $("kk-myseat").innerHTML = seatHTML(P[0], 0);
    // melds on the table
    $("kk-table").innerHTML = G.melds.length ? G.melds.map(m => `<div class="kk-meld" data-m="${m.id}"><small>${D.esc(P[m.owner].name)}</small><div>${m.cards.map(c => cardHTML(c, "mini")).join("")}</div></div>`).join("") : "";
    document.querySelectorAll("#kk-table .kk-meld").forEach(el => el.onclick = () => { const m = G.melds.find(x => String(x.id) === el.dataset.m); if (m) onMeldTap(m); });
    // piles
    const top = G.pile[G.pile.length - 1];
    $("kk-stock").innerHTML = `<div class="kk-deck"><div class="kk-card back"></div><div class="kk-card back"></div><div class="kk-card back"></div></div><b class="kk-cnt">${G.stock.length}</b>`;
    $("kk-pile").innerHTML = top ? cardHTML(top) : `<div class="kk-card empty"></div>`;
    const myTurn = G.turn === 0 && !G.roundOver;
    $("kk-stock").classList.toggle("glow", myTurn && G.phase === "draw");
    $("kk-pile").classList.toggle("glow", myTurn && G.phase === "draw" && !!top);
    // pending (opening) melds
    const pv = G.pending.reduce((s, m) => s + m.value, 0);
    $("kk-pending").innerHTML = G.pending.length ? `<div class="kk-pend">${G.pending.map(m => `<div class="kk-meld">${m.cards.map(c => cardHTML(c, "mini")).join("")}</div>`).join("")}</div>
      <div class="kk-row"><button class="btn primary kk-b" id="kk-open" ${pv < 51 ? "disabled" : ""}>${tt("open", { p:pv })}</button><button class="btn ghost kk-b" id="kk-cancel">${tt("cancel")}</button></div>` : "";
    if ($("kk-open")) $("kk-open").onclick = onOpen;
    if ($("kk-cancel")) $("kk-cancel").onclick = onCancelPending;
    renderHand();
    $("kk-b-undo").style.display = myTurn && G.mustUse && !G.pending.length ? "" : "none";
    // the big button does what makes sense right now: lay the picked cards, throw the picked card, or finish (Konkan!)
    const sel = selCards(), play = myTurn && G.phase === "play", fin = play && finishPlan();
    let label = tt("konkanBtn"), act = null, cls = "";
    if (play && sel.length >= 3 && analyse(sel)){ label = tt("lay"); act = onLay; cls = "go"; }
    else if (play && sel.length === 1 && !G.mustUse){ label = tt("throwBtn") + " " + cardName(sel[0]); act = onDiscard; cls = "go"; }
    else if (fin){ act = doKonkan; cls = "hot"; }
    const mb = $("kk-b-main"); mb.textContent = label; mb.className = "kk-main " + cls; mb.disabled = !act; mb.onclick = act;
    $("kk-msg").textContent = G.turn === 0 ? (G.phase === "draw" ? tt("yourTurn") : fin ? tt("canKonkan") : G.mustUse ? tt(classic() ? "mustLay" : "mustUse") : G.round === 1 && !G.sel.size && me().hand.length >= 14 ? tt("tipDbl") : tt("yourPlay")) : tt("waitTurn", { n:P[G.turn].name });
    $("kk-msg").classList.toggle("hot", !!fin);
  }
  // the hand: one overlapping fan; tap a card to pick it, drag it sideways to move it
  const TAGS = ["#e53935", "#43a047", "#1e88e5", "#8e24aa", "#fb8c00", "#00897b"];
  let HL = null;                                  // where each hand card sits, for dragging
  function renderHand(){
    const hand = me().hand, box = $("kk-hand"), W = Math.max(280, box.clientWidth || 340), n = hand.length;
    // card size: as big as the width allows, but the hand never takes more than about a third of the screen height
    const H = window.innerHeight || 800, cap = W > 600 ? 92 : 72;
    const one = Math.min(cap, (H*0.22 - 20)/1.4), oneFits = n <= 8 || (n - 1)*one*0.6 + one <= W - 8;
    const perRow = oneFits ? Math.max(1, n) : Math.ceil(n/2), rows = oneFits ? 1 : 2;
    const cw = Math.max(44, rows === 1 ? Math.min(one, (W - 8)/Math.max(4.2, 1 + (n - 1)*0.6)) : Math.min(cap, (H*0.34 - 20)/(1.4*1.62), (W - 8)/Math.max(4.2, perRow*0.62))), ch = Math.round(cw*1.4);
    const step = perRow > 1 ? Math.min(cw*0.86, (W - cw - 6)/(perRow - 1)) : 0, gap = Math.round(ch*0.62), top0 = 16;
    const rowLen = r => r === 0 ? Math.min(perRow, n) : n - perRow;
    const start = r => (W - (cw + step*(rowLen(r) - 1)))/2;
    HL = { perRow, rows, step, gap, top0, start, rowLen, n };
    box.style.height = (top0 + ch + (rows - 1)*gap + 4) + "px";
    box.style.setProperty("--cw", cw + "px"); box.style.setProperty("--ch", ch + "px");
    const tag = {}; handGroups(hand).forEach((m, k) => m.forEach(c => tag[c.id] = TAGS[k % TAGS.length]));
    box.innerHTML = hand.map((c, i) => { const r = i < perRow ? 0 : 1, col = r ? i - perRow : i;
      return cardHTML(c, "hc " + (G.sel.has(c.id) ? "sel " : "") + (c.id === G.lastDrawn ? "new" : ""))
        .replace('class="kk-card', `style="left:${start(r) + col*step}px;top:${top0 + r*gap}px;z-index:${i + 1}" class="kk-card`)
        .replace(/<\/div>$/, (tag[c.id] ? `<s class="tag" style="--tc:${tag[c.id]}"></s>` : "") + "</div>"); }).join("");
    box.querySelectorAll(".kk-card").forEach(el => el.addEventListener("pointerdown", e => startDrag(e, el)));
  }
  let drag = null;
  let lastTap = { id:null, at:0 };
  function startDrag(e, el){
    e.preventDefault();
    const id = +el.dataset.id, x0 = e.clientX, y0 = e.clientY, left0 = parseFloat(el.style.left), top0 = parseFloat(el.style.top);
    drag = { id, el, x0, left0, moved:false };
    el.setPointerCapture && el.setPointerCapture(e.pointerId);
    const move = ev => {
      const dx = ev.clientX - x0, dy = ev.clientY - y0; if (Math.abs(dx) > 6 || Math.abs(dy) > 10) drag.moved = true;
      if (drag.moved){ el.style.left = (left0 + dx) + "px"; el.style.top = (top0 + dy) + "px"; el.style.zIndex = 99; el.classList.add("drag"); }
    };
    const up = ev => {
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
      const d = drag; drag = null; if (!G) return;
      if (!d.moved){
        const now = performance.now(), dbl = lastTap.id === id && now - lastTap.at < 350; lastTap = { id, at:now };
        if (dbl && G.turn === 0 && G.phase === "play" && !G.mustUse){ G.sel = new Set([id]); onDiscard(); return; }
        if (G.sel.has(id)) G.sel.delete(id); else G.sel.add(id); D.sfx.click(); render(); return;
      }
      // drop: work out which row and which place the card landed on
      const hand = me().hand, from = hand.findIndex(c => c.id === id), L = HL;
      const x = left0 + (ev.clientX - x0), y = top0 + (ev.clientY - y0);
      const r = L.rows > 1 && y > L.top0 + L.gap/2 ? 1 : 0;
      const col = L.step ? Math.round((x - L.start(r))/L.step) : 0;
      const to = Math.max(0, Math.min(hand.length - 1, r*L.perRow + Math.max(0, Math.min(L.rowLen(r) - (r ? 0 : 1), col))));
      const [c] = hand.splice(from, 1); hand.splice(to, 0, c);
      if (G.online) ON.order = hand.map(x => x.id); render();
    };
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  }

  // ---------------- the screen ----------------
  const css = document.createElement("style");
  css.textContent = `
  #s-konkan{gap:8px}
  .kk-top{display:flex;align-items:center;gap:8px}
  .kk-top .grow{flex:1}
  .kk-pill{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-weight:700;font-size:14px}
  .kk-x{width:38px;height:38px;padding:0;border-radius:50%;font-size:17px;background:var(--card);border:1px solid var(--line);flex:none}
  .kk-felt{background:radial-gradient(ellipse at 50% 30%,#1f6b45,#134a30 70%);border:6px solid #5a3a1e;border-radius:22px;padding:10px;box-shadow:inset 0 0 30px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:10px}
  #kk-seats .kk-seat{position:absolute}
  .kk-seat{display:flex;flex-direction:column;align-items:center;width:78px;color:#eef5f0;text-align:center}
  .kk-seat.top{top:6px;left:50%;transform:translateX(-50%)}
  .kk-seat.left{left:4px;top:42%}
  .kk-seat.right{right:4px;top:42%}
  .kk-ring{--p:100;width:54px;height:54px;border-radius:50%;padding:3px;background:rgba(255,255,255,.18)}
  .kk-seat.us .kk-ring{background:rgba(61,220,132,.55)}
  .kk-seat.them .kk-ring{background:rgba(255,107,107,.55)}
  .us{color:#7dffaa} .them{color:#ff9a9a}
  .kk-teams{display:flex;gap:18px;font-size:18px}
  .kk-seat.on .kk-ring{background:conic-gradient(var(--sun) calc(var(--p)*1%), rgba(255,255,255,.15) 0)}
  .kk-av{width:100%;height:100%;border-radius:50%;overflow:hidden;background:#2a3f35;display:flex;align-items:center;justify-content:center;font-size:24px}
  .kk-av img{width:100%;height:100%;object-fit:cover}
  .kk-nm{font-weight:800;font-size:13px;margin-top:3px;max-width:78px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .kk-info{font-size:11.5px;opacity:.9}
  .kk-info .ok{color:#7dffaa}
  .kk-info .tot{color:var(--sun);font-weight:800}
  .kk-bubble{position:absolute;top:-6px;left:50%;transform:translate(-50%,-100%) scale(.6);background:#fffdf6;color:#1b1b1b;border-radius:14px;padding:5px 9px;
    font-weight:800;font-size:13px;white-space:nowrap;opacity:0;transition:.2s;pointer-events:none;box-shadow:0 3px 8px rgba(0,0,0,.35);z-index:5}
  .kk-bubble.on{opacity:1;transform:translate(-50%,-100%) scale(1)}
  .kk-seat.left .kk-bubble,.kk-seat.right .kk-bubble{top:-4px}
  #kk-myseat{display:flex;justify-content:center}
  .kk-merow{display:flex;align-items:center;justify-content:center;gap:10px}
  .kk-emo-btn{width:42px;height:42px;padding:0;border-radius:50%;font-size:20px;background:var(--card);border:1px solid var(--line)}
  .kk-emo{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px}
  .kk-emo button{width:auto;padding:8px 11px;font-size:15px;border-radius:999px;background:#24342b;border:1px solid var(--line)}
  .kk-emo button.e{font-size:22px;padding:4px 8px;background:transparent;border:0}
  #kk-myseat .kk-seat{flex-direction:row;width:auto;gap:8px;position:relative}
  #kk-myseat .kk-ring{width:44px;height:44px}
  #kk-myseat .kk-nm{margin:0}
  #kk-table{display:flex;flex-wrap:wrap;gap:6px;min-height:64px;max-height:34vh;overflow:auto}
  .kk-meld{background:rgba(0,0,0,.2);border-radius:10px;padding:4px 6px;cursor:pointer}
  .kk-meld small{display:block;font-size:10px;color:#cfe3d6;margin-bottom:2px}
  .kk-meld>div{display:flex}
  .kk-meld .kk-card.mini+.kk-card.mini{margin-inline-start:-14px}
  .kk-piles{display:flex;justify-content:center;gap:22px}
  #kk-stock,#kk-pile{display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;color:#e7efe9}
  #kk-stock small,#kk-pile small{font-size:11px}
  .glow .kk-card{box-shadow:0 0 0 3px var(--sun),0 0 18px rgba(246,192,38,.7)}
  .kk-card{width:46px;height:66px;border-radius:7px;background:#fffdf6;color:#1b1b1b;position:relative;flex:none;box-shadow:0 2px 4px rgba(0,0,0,.35);
    font-family:"Nunito",sans-serif;cursor:pointer;transition:transform .15s}
  .kk-card span{position:absolute;top:2px;left:5px;font-weight:900;font-size:15px;line-height:1}
  .kk-card b{position:absolute;top:17px;left:5px;font-size:12px}
  .kk-card em{position:absolute;bottom:3px;right:5px;font-style:normal;font-size:24px;line-height:1}
  .kk-card.red{color:#d0222c}
  .kk-card.joker{background:linear-gradient(160deg,#fff6d6,#ffd98a)}
  .kk-card.joker span{font-size:20px;top:6px;left:12px}
  .kk-card.joker i{position:absolute;bottom:5px;left:0;right:0;text-align:center;font-size:8px;font-weight:900;font-style:normal;color:#8a2a2a}
  .kk-card.back{background:repeating-linear-gradient(45deg,#9b2b2b 0 6px,#7c1f1f 6px 12px);border:3px solid #fffdf6}
  .kk-card.empty{background:rgba(255,255,255,.12);box-shadow:none;border:2px dashed rgba(255,255,255,.3)}
  .kk-card.mini{width:32px;height:46px;border-radius:5px}
  .kk-card.mini span{font-size:12px;left:3px}
  .kk-card.mini b{top:14px;left:3px;font-size:10px}
  .kk-card.mini em{font-size:15px;right:3px}
  .kk-card.mini.joker span{font-size:14px;left:7px;top:5px}
  .kk-card.mini.joker i{font-size:6px}
  #kk-hand{position:relative;margin-top:14px;touch-action:none;direction:ltr}
  #kk-hand .kk-card{position:absolute;top:12px;transition:left .15s, transform .15s}
  #kk-hand .kk-card.drag{transition:none;transform:translateY(-8px) scale(1.06)}
  #kk-hand .kk-card.sel{transform:translateY(-14px);box-shadow:0 0 0 3px var(--sun),0 6px 10px rgba(0,0,0,.4)}
  #kk-hand .kk-card.new{outline:2px solid #3ddc84}
  .kk-row{display:flex;gap:8px}
  .kk-b{padding:12px 8px !important;font-size:15px !important}
  #kk-msg{text-align:center;color:#e7efe9;font-size:14px;min-height:20px}
  #kk-me{text-align:center;color:var(--muted);font-size:13px}
  .kk-pend{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;background:rgba(246,192,38,.12);border:1px dashed var(--sun);border-radius:12px;padding:6px;margin-bottom:6px}
  #kk-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(30px);background:#111;color:#fff;border:1px solid var(--line);border-radius:12px;
    padding:10px 14px;font-size:14px;opacity:0;transition:.25s;z-index:60;max-width:90vw;text-align:center;pointer-events:none}
  #kk-toast.on{opacity:1;transform:translateX(-50%)}
  #kk-over{position:fixed;inset:0;background:rgba(5,10,8,.95);z-index:55;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;gap:10px}
  #kk-over .btn{max-width:360px}
  .kk-big{font-size:28px;font-weight:900;text-align:center;font-family:"Baloo 2","Vazirmatn",sans-serif}
  .kk-score{width:100%;max-width:360px;border-collapse:collapse;font-size:16px}
  .kk-score td,.kk-score th{padding:6px 8px;border-bottom:1px solid var(--line);text-align:start}
  .kk-score tr.me td{color:var(--sun)}
  .kk-coins{color:var(--sun);font-weight:800}
  .kk-kind{font-size:18px;font-weight:900;color:#ffe9a8;background:rgba(255,255,255,.07);border-radius:12px;padding:6px 12px;text-align:center}
  .kk-kind.gold{background:linear-gradient(135deg,#ffd54a,#f0a400);color:#3a2600}
  .kk-setup .rounds{display:flex;gap:8px}
  .kk-setup .kk-modes button{font-size:14px}
  .kk-setup .rounds button{flex:1;padding:12px;background:transparent;border:2px solid var(--line);color:var(--muted)}
  .kk-setup .rounds button.on{background:#b2452f;border-color:#b2452f;color:#fff}
  .kk-how{font-size:14px;line-height:1.55;color:var(--muted)}
  .kk-in{width:100%;font:inherit;font-size:16px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:#0f1512;color:var(--text)}
  .kk-lb-seat{padding:10px 4px;border-bottom:1px solid var(--line);font-size:16px}
  .kk-lb-seat:last-child{border-bottom:0}
  .kk-lb-seat span{color:var(--muted);font-size:14px}
  /* ---- full-screen table ---- */
  #kk-game{position:fixed;inset:0;z-index:40;background:radial-gradient(ellipse at 50% 0%,#2b2725,#171514 70%);flex-direction:column;gap:6px;
    padding:8px 8px calc(8px + env(safe-area-inset-bottom));overflow:hidden}
  #kk-game>*{width:100%;max-width:980px;margin-inline:auto}
  #kk-game .kk-felt{flex:1;min-height:0;position:relative;border-radius:30px;border:5px solid #d9dde0;box-shadow:0 0 0 3px #2e2e2e,inset 0 0 50px rgba(0,0,0,.28);
    background:radial-gradient(ellipse at 50% 42%,#3cb54e,#22903a 72%,#1b7a30);padding:100px 72px 12px;display:flex;flex-direction:column;gap:8px;justify-content:flex-end}
  #kk-game #kk-table{flex:1;min-height:0;max-height:none;align-content:flex-start;justify-content:center}
  .kk-mid{display:flex;flex-direction:column;align-items:center;gap:8px}
  .kk-tray{display:flex;align-items:center;gap:10px;background:#174a22;border:3px solid #0d2f15;border-radius:14px;padding:7px 12px;box-shadow:0 4px 10px rgba(0,0,0,.3)}
  .kk-tray #kk-stock,.kk-tray #kk-pile{position:relative;flex-direction:row}
  .kk-deck{position:relative;width:52px;height:72px}
  .kk-deck .kk-card{position:absolute;top:0;width:52px;height:72px}
  .kk-deck .kk-card:nth-child(1){left:0}.kk-deck .kk-card:nth-child(2){left:-4px}.kk-deck .kk-card:nth-child(3){left:-8px}
  .kk-tray #kk-pile .kk-card{width:52px;height:72px}
  .kk-cnt{position:absolute;bottom:-8px;right:-8px;background:#111;color:#fff;font-size:11px;border-radius:999px;padding:1px 6px;border:1px solid #444}
  .kk-tip{background:#2c2945;color:#fff;border-radius:16px;padding:8px 14px;font-weight:700;font-size:14px;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,.35);max-width:92%;min-height:0}
  .kk-tip:empty{display:none}
  .kk-tip.hot{background:linear-gradient(135deg,#ffd54a,#f0a400);color:#3a2600}
  #kk-pending{display:flex;flex-direction:column;align-items:center}
  #kk-pending .kk-row{width:100%;max-width:360px}
  /* opponents: picture with a fan of card backs behind it */
  #kk-game .kk-seat{z-index:2}
  #kk-game .kk-seat.top{top:10px}
  #kk-game .kk-seat.left,#kk-game .kk-seat.right{top:34%}
  .kk-fan{position:absolute;top:22px;left:50%;width:0;height:0;z-index:-1}
  .kk-fan i{position:absolute;left:-12px;top:-30px;width:24px;height:34px;border-radius:3px;border:1.5px solid #fff;
    background:repeating-linear-gradient(45deg,#b3262e 0 4px,#8e1c23 4px 8px);transform-origin:50% 130%;box-shadow:0 1px 2px rgba(0,0,0,.3)}
  #kk-game .kk-ring{position:relative;z-index:1}
  #kk-game .kk-nm{background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:1px 9px}
  /* my hand: big cards in two rows */
  #kk-game #kk-hand{margin:0;flex:none}
  #kk-hand .kk-card.hc{width:var(--cw);height:var(--ch);border-radius:9px;box-shadow:0 2px 6px rgba(0,0,0,.45);border:1px solid #d8d2c4}
  #kk-hand .kk-card.hc span{font-size:calc(var(--cw)*.42);top:3px;left:5px;letter-spacing:-1px}
  #kk-hand .kk-card.hc b{font-size:calc(var(--cw)*.3);top:calc(var(--cw)*.44);left:6px}
  #kk-hand .kk-card.hc em{font-size:calc(var(--cw)*.6);bottom:2px;right:5px}
  #kk-hand .kk-card.hc.joker span{font-size:calc(var(--cw)*.5);left:calc(var(--cw)*.22);top:calc(var(--cw)*.2)}
  #kk-hand .kk-card.hc.joker i{font-size:calc(var(--cw)*.15)}
  #kk-hand .kk-card.hc.sel{transform:translateY(-16px)}
  #kk-hand .kk-card.hc.new{outline:3px solid #3ddc84;outline-offset:-3px}
  #kk-hand .kk-card.hc.drag{transform:scale(1.08);box-shadow:0 10px 20px rgba(0,0,0,.5)}
  .kk-card .tag{position:absolute;top:-1px;left:-1px;width:0;height:0;border-top:calc(var(--cw)*.26) solid var(--tc);border-right:calc(var(--cw)*.26) solid transparent;border-top-left-radius:9px;text-decoration:none}
  /* bottom bar: me, chat, sort, the big button */
  .kk-bottom{display:flex;align-items:center;gap:8px;background:#1f1c1b;border-radius:22px 22px 14px 14px;padding:8px 10px;flex:none}
  #kk-game #kk-myseat .kk-seat{position:relative;flex-direction:column;width:auto;gap:2px}
  #kk-game #kk-myseat .kk-ring{width:52px;height:52px;background:conic-gradient(#f2b632 0 100%, transparent 0)}
  #kk-game #kk-myseat .kk-info{display:none}
  #kk-game #kk-myseat .kk-nm{font-size:11px}
  .kk-main{flex:1;height:56px;border-radius:12px;font-size:21px;font-weight:900;letter-spacing:.3px;border:0;color:#d8c48a;
    background:linear-gradient(#6f5718,#5a4612);box-shadow:inset 0 2px 0 rgba(255,255,255,.12);font-family:"Baloo 2","Vazirmatn",sans-serif}
  .kk-main.go{background:linear-gradient(#e7b93a,#c98d10);color:#2a1c00}
  .kk-main.hot{background:linear-gradient(#ffe066,#f5a300);color:#3a2600;animation:kkPulse 1s ease-in-out infinite}
  .kk-main:disabled{opacity:.85;cursor:default}
  @keyframes kkPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,200,40,.0)}50%{box-shadow:0 0 22px 4px rgba(255,200,40,.75)}}
  #kk-game .kk-emo{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);width:min(94vw,440px);z-index:45;box-shadow:0 8px 24px rgba(0,0,0,.5)}
  #kk-toast{bottom:auto;top:22%}
  @media (max-width:480px){ #kk-game .kk-felt{padding:94px 64px 10px} .kk-seat{width:64px} .kk-seat .kk-ring{width:46px;height:46px} .kk-seat.left{left:2px} .kk-seat.right{right:2px} .kk-nm{font-size:11px;max-width:64px} }
  @media (min-width:700px){ .kk-card{width:52px;height:74px} .kk-card em{font-size:28px} #kk-game .kk-felt{padding:110px 110px 14px} }
  @media (max-height:700px){ #kk-game .kk-felt{padding-top:84px} .kk-main{height:48px;font-size:18px} }`;
  document.head.appendChild(css);
  const sec = document.createElement("section");
  sec.className = "screen"; sec.id = "s-konkan";
  sec.innerHTML = `
    <div id="kk-setup" class="kk-setup">
      <button class="back-link" id="kk-back0"></button>
      <h1 style="margin:6px 0">🃏 <span id="kk-title"></span></h1>
      <div class="card"><p class="kk-how" id="kk-how"></p></div>
      <p class="mini-lbl" id="kk-mlbl"></p>
      <div class="rounds kk-modes" id="kk-modes"><button data-m="solo"></button><button data-m="team"></button></div>
      <p class="level-info" id="kk-mnote"></p>
      <p class="mini-lbl" id="kk-rulelbl"></p>
      <div class="rounds kk-modes" id="kk-rulesel"><button data-r="ours"></button><button data-r="classic"></button></div>
      <p class="level-info" id="kk-rnote"></p>
      <p class="mini-lbl" id="kk-rlbl"></p>
      <div class="rounds" id="kk-rounds">${[1, 3, 5].map(n => `<button data-n="${n}">${n}</button>`).join("")}</div>
      <button class="btn primary" id="kk-start" style="margin-top:14px"></button>
      <div class="card kk-onl" style="margin-top:16px">
        <h3 id="kk-onl-title"></h3>
        <input class="kk-in" id="kk-name" maxlength="14" autocomplete="off">
        <div class="kk-row" style="margin-top:8px"><button class="btn kk-b" id="kk-quick" style="background:#2c4d7a"></button><button class="btn kk-b" id="kk-create" style="background:#3d5a3a"></button></div>
        <div class="kk-row" style="margin-top:8px"><input class="kk-in" id="kk-code" maxlength="4" autocomplete="off" style="flex:1;text-transform:uppercase"><button class="btn ghost kk-b" id="kk-join" style="flex:1"></button></div>
      </div>
    </div>
    <div id="kk-lobby" style="display:none">
      <h1 style="margin:6px 0" id="kk-lb-title"></h1>
      <p class="sub" id="kk-lb-share"></p>
      <p class="level-info" id="kk-lb-mode" style="text-align:start"></p>
      <div class="card" id="kk-lb-seats"></div>
      <p class="level-info" id="kk-lb-wait"></p>
      <button class="btn primary" id="kk-lb-start"></button>
      <button class="btn ghost" id="kk-lb-leave" style="margin-top:8px"></button>
    </div>
    <div id="kk-game" style="display:none">
      <div class="kk-top"><button class="kk-x" id="kk-quit" aria-label="Back">✕</button><span class="kk-pill" id="kk-round"></span><span class="grow"></span><span class="kk-pill" id="kk-teamscore" style="display:none"></span></div>
      <div class="kk-felt">
        <div id="kk-seats"></div>
        <div id="kk-table"></div>
        <div id="kk-pending"></div>
        <div class="kk-mid"><div class="kk-tray"><div id="kk-stock"></div><div id="kk-pile"></div></div><div id="kk-msg" class="kk-tip"></div></div>
      </div>
      <div id="kk-hand"></div>
      <div class="kk-bottom">
        <div id="kk-myseat"></div>
        <button class="kk-emo-btn" id="kk-emo-btn" aria-label="Emotes">💬</button>
        <button class="kk-emo-btn" id="kk-b-sort" aria-label="Sort">⇅</button>
        <button class="kk-emo-btn" id="kk-b-undo" style="display:none" aria-label="Put back">↩</button>
        <button class="kk-main" id="kk-b-main" disabled></button>
      </div>
      <div class="kk-emo" id="kk-emo" style="display:none"></div>
    </div>
    <div id="kk-over" style="display:none"></div>
    <div id="kk-toast"></div>`;
  const home = document.getElementById("s-home"); home.parentNode.insertBefore(sec, home.nextSibling);
  function labels(){
    $("kk-back0").textContent = tt("back"); $("kk-title").textContent = tt("title"); $("kk-how").innerHTML = tt("howText");
    $("kk-rlbl").textContent = tt("rounds"); $("kk-start").textContent = tt("start");
    $("kk-onl-title").textContent = tt("online"); $("kk-name").placeholder = tt("namePh"); $("kk-code").placeholder = tt("codePh");
    $("kk-quick").textContent = tt("quick"); $("kk-create").textContent = tt("create"); $("kk-join").textContent = tt("joinBtn");
    $("kk-lb-start").textContent = tt("startNow"); $("kk-lb-leave").textContent = tt("leave"); $("kk-start").textContent = tt("vsBots");
    if (ON.v && ON.v.phase === "lobby") showLobby(ON.v);
    $("kk-mlbl").textContent = tt("modeLbl"); $("kk-mnote").textContent = kkMode === "team" ? tt("teamNote") : "";
    document.querySelectorAll("#kk-modes button").forEach(b => { b.textContent = tt(b.dataset.m); b.classList.toggle("on", b.dataset.m === kkMode); });
    $("kk-rulelbl").textContent = tt("rulesLbl"); $("kk-rnote").textContent = tt("r_" + kkRules + "Note");
    document.querySelectorAll("#kk-rulesel button").forEach(b => { b.textContent = tt("r_" + b.dataset.r); b.classList.toggle("on", b.dataset.r === kkRules); });
    $("kk-b-sort").title = tt("sort"); $("kk-b-undo").title = tt("undo");
    document.querySelectorAll("#kk-rounds button").forEach(b => b.classList.toggle("on", +b.dataset.n === nRounds));
    if (G) render();
  }
  D.langCbs.push(labels); labels();
  document.querySelectorAll("#kk-rounds button").forEach(b => b.onclick = () => { nRounds = +b.dataset.n; try { localStorage.setItem("wsi-konkan-rounds", nRounds); } catch(_){} labels(); });
  $("kk-back0").onclick = () => D.show("s-home");
  document.querySelectorAll("#kk-rulesel button").forEach(b => b.onclick = () => { kkRules = b.dataset.r; try { localStorage.setItem("wsi-konkan-rules", kkRules); } catch(_){} labels(); });
  document.querySelectorAll("#kk-modes button").forEach(b => b.onclick = () => { kkMode = b.dataset.m; try { localStorage.setItem("wsi-konkan-mode", kkMode); } catch(_){} labels(); });
  $("kk-start").onclick = () => { D.sfxCtx(); $("kk-setup").style.display = "none"; $("kk-game").style.display = "flex"; newGame(); };
  $("kk-quit").onclick = () => { if (ON.id) onlineLeave(); G = null; $("kk-over").style.display = "none"; $("kk-game").style.display = "none"; $("kk-setup").style.display = ""; };
  $("kk-stock").onclick = onDrawStock; $("kk-pile").onclick = onTakePile;
  try { $("kk-name").value = D.myName(); } catch(_){}
  $("kk-code").addEventListener("input", () => { $("kk-code").value = $("kk-code").value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4); });
  $("kk-quick").onclick = () => onlineGo("/kk/quick");
  $("kk-create").onclick = () => onlineGo("/kk/create");
  $("kk-join").onclick = () => { const c = $("kk-code").value.trim(); if (c.length !== 4){ $("kk-code").focus(); return; } onlineGo("/kk/join", { code:c }); };
  $("kk-lb-start").onclick = () => api("/kk/start", { id:ON.id });
  $("kk-lb-leave").onclick = () => onlineLeave();
  // a ?kk=CODE link opens Konkan with the code filled in; a refresh puts you back at your table
  try {
    const q = new URLSearchParams(location.search).get("kk"); if (q){ $("kk-code").value = q.toUpperCase().slice(0, 4); }
    const saved = JSON.parse(sessionStorage.getItem("wsi-kk") || "null");
    if (saved && saved.id){ ON.id = saved.id; ON.code = saved.code; setTimeout(() => { D.show("s-konkan"); connect(); }, 600); }
    else if (q) setTimeout(() => D.show("s-konkan"), 600);
  } catch(_){}
  function emoPanel(){
    $("kk-emo").innerHTML = EMOJIS.map(e => `<button class="e" data-k="${e}">${e}</button>`).join("") + PHRASES.map(ph => `<button data-k="${ph.k}">${D.esc(phraseText(ph.k))}</button>`).join("");
    $("kk-emo").querySelectorAll("button").forEach(b => b.onclick = () => { if (!G) return; say(0, b.dataset.k); $("kk-emo").style.display = "none"; if (D.event) D.event("say"); if (window.__kkSend) window.__kkSend(b.dataset.k); });
  }
  $("kk-emo-btn").onclick = () => { const el = $("kk-emo"); if (el.style.display === "none"){ emoPanel(); el.style.display = ""; } else el.style.display = "none"; };
  $("kk-b-undo").onclick = onUndoTake;
  const SORTS = ["groups", "suit", "rank"];
  $("kk-b-sort").onclick = () => { if (!G) return;
    G.sortBy = SORTS[(SORTS.indexOf(G.sortBy) + 1) % SORTS.length]; sortHand(me());
    if (G.online){ ON.order = me().hand.map(c => c.id); ON.sortBy = G.sortBy; }
    toast(tt("sortedBy", { s:tt({ groups:"sGroups", suit:"sSuit", rank:"sRank" }[G.sortBy]) })); D.sfx.click(); render(); };
  // =============== ONLINE TABLES ===============
  const lookFor = (seat, i) => seat.look ? D.lookToChar(seat.look) : (ON.botLooks[seat.name] = ON.botLooks[seat.name] || D.randomLook());
  async function api(path, body){
    try { const r = await fetch(path, { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify(body) }); return await r.json(); }
    catch(_){ return { error:"no" }; }
  }
  async function send(body){
    const r = await api("/kk/act", Object.assign({ id:ON.id }, body));
    if (r.error){ toast(tt(r.error, { p:pendingValue() })); D.beep(false); } else D.sfx.click();
  }
  window.__kkSend = k => { if (ON.id) api("/kk/say", { id:ON.id, k }); };
  function myName(){ const v = ($("kk-name").value || "").trim(); if (v) try { localStorage.setItem("wsi-name", v); } catch(_){} return v; }
  async function onlineGo(path, extra){
    const name = myName(); if (!name){ toast(tt("needName")); $("kk-name").focus(); return; }
    D.sfxCtx();
    const r = await api(path, Object.assign({ name, look:D.myLookRaw(), lvl:D.level ? D.level() : 1, mode:kkMode, rules:kkRules, rounds:nRounds }, extra || {}));
    if (r.error || !r.id){ toast(tt(r.error || "noroom")); return; }
    ON.id = r.id; ON.code = r.code; ON.awarded = false; ON.order = [];
    try { sessionStorage.setItem("wsi-kk", JSON.stringify({ id:r.id, code:r.code })); } catch(_){}
    connect();
  }
  function connect(){
    if (ON.es) ON.es.close();
    ON.es = new EventSource("/kk/events?id=" + ON.id);
    ON.es.onmessage = e => { const m = JSON.parse(e.data); if (m.now) ON.skew = m.now - Date.now(); if (m.t === "kk") onView(m); else if (m.t === "say") onSay(m); };
    ON.es.onerror = () => {};
  }
  function onlineLeave(){
    if (ON.id) api("/kk/leave", { id:ON.id });
    if (ON.es) ON.es.close();
    Object.assign(ON, { id:null, code:null, es:null, v:null });
    try { sessionStorage.removeItem("wsi-kk"); } catch(_){}
    $("kk-over").style.display = "none"; $("kk-lobby").style.display = "none"; $("kk-game").style.display = "none"; $("kk-setup").style.display = "";
  }
  const rot = (v, s) => (s - v.me + 4) % 4, unrot = (v, l) => (l + v.me) % 4;
  function onSay(m){ if (!ON.v || m.seat === ON.v.me) return; if (G) say(rot(ON.v, m.seat), m.k); }
  function onView(v){
    ON.v = v;
    if (v.phase === "lobby"){ G = null; showLobby(v); return; }
    $("kk-setup").style.display = "none"; $("kk-lobby").style.display = "none"; $("kk-game").style.display = "flex";
    // keep the order you arranged your hand in; new cards go on the end
    const ids = new Set(v.hand.map(c => c.id));
    if (!ON.order.length || !ON.order.some(id => ids.has(id))){ ON.order = groupOrder(v.hand).map(c => c.id); }
    ON.order = ON.order.filter(id => ids.has(id)).concat(v.hand.filter(c => !ON.order.includes(c.id)).map(c => c.id));
    const hand = ON.order.map(id => v.hand.find(c => c.id === id));
    const players = [0, 1, 2, 3].map(l => { const sI = unrot(v, l), seat = v.seats[sI], pl = v.players[sI];
      return { name:l === 0 ? tt("you") : seat.name + (seat.away ? " 💤" : seat.bot ? " 🤖" : ""), me:l === 0, look:lookFor(seat, sI), key:"kk:" + seat.name + JSON.stringify(seat.look),
               lvl:l === 0 && D.level ? D.level() : seat.lvl || (D.botLevel ? D.botLevel(seat.name) : 5), total:pl.total, opened:pl.opened, hand:l === 0 ? hand : new Array(pl.count).fill(0) }; });
    const sel = G && G.sel ? G.sel : new Set();
    G = { online:true, players, round:v.round, rounds:v.rounds, teams:v.mode === "team", rulesName:v.rules, tl:{ openedNow:false, added:false, melds:[] }, melds:v.melds.map(m => Object.assign({}, m, { owner:rot(v, m.owner) })),
          pile:v.top ? [v.top] : [], stock:{ length:v.stock }, turn:rot(v, v.turn), phase:v.tphase, pending:v.pending, lastDrawn:v.lastDrawn,
          mustUse:v.mustUse != null ? hand.find(c => c.id === v.mustUse) || null : null, sel:new Set([...sel].filter(id => ids.has(id))), sortBy:ON.sortBy,
          roundOver:v.phase !== "play", turnEndsAt:v.turnEndsAt, bub:G && G.bub, busy:false };
    if (ON.selectTaken && G.mustUse){ G.sel = new Set([G.mustUse.id]); ON.selectTaken = false; }
    render();
    if (v.result && v.phase !== "play") showResult(v); else $("kk-over").style.display = "none";
  }
  function showResult(v){
    const R0 = v.result, last = R0.last, rk = v.code + ":" + v.round;
    if (ON.roundSeen !== rk && D.event){ ON.roundSeen = rk; const meWon = R0.winner === v.me;
      D.event("kkRound", { won:R0.winner >= 0 && (meWon || (v.mode === "team" && rot(v, R0.winner) % 2 === 0)), wonMe:meWon, oneGo:meWon && !!R0.oneGo, concan:meWon && !!R0.concanShape }); }
    const rows = R0.rows.map((r, sI) => ({ r, sI, l:rot(v, sI) }));
    const teamTotal = t => rows.filter(x => x.l % 2 === t).reduce((s, x) => s + x.r.total, 0);
    const wl = R0.winner >= 0 ? rot(v, R0.winner) : -1;
    let html = `<div class="kk-big">${wl === 0 ? tt("youWinRound") : wl > 0 ? (v.mode === "team" && wl % 2 === 0 ? tt("teamWinsRound") : tt("roundWin", { n:D.esc(v.seats[R0.winner].name) })) : tt("stockEmpty")}</div>` + kindLine(R0.kind || "normal", last, R0.winner >= 0 ? v.seats[R0.winner].name : "", R0.winner === v.me);
    if (v.mode === "team") html += `<div class="kk-teams"><span class="us">${tt("usTeam")}: <b>${teamTotal(0)}</b></span><span class="them">${tt("themTeam")}: <b>${teamTotal(1)}</b></span></div>`;
    html += `<table class="kk-score"><tr><th></th><th>${tt("score")}</th><th>${tt("total")}</th></tr>` + rows.sort((a, b) => a.l - b.l).map(x =>
      `<tr class="${x.l === 0 ? "me" : ""}"><td>${x.l === 0 ? tt("you") : D.esc(v.seats[x.sI].name)}${x.sI === R0.winner ? " 🏆" : !x.r.opened ? ` <small>${tt("notOpened")}</small>` : ""}</td><td>${signed(x.r.pts)}</td><td><b>${x.r.total}</b></td></tr>`).join("") + "</table>";
    if (last){
      const myTotal = R0.rows[v.me].total, best = Math.min(...R0.rows.map(r => r.total));
      const cw = R0.concanWin != null && R0.concanWin >= 0 ? R0.concanWin : -1;
      const won = cw >= 0 ? (v.mode === "team" ? rot(v, cw) % 2 === 0 : cw === v.me) : v.mode === "team" ? teamTotal(0) <= teamTotal(1) : myTotal === best;
      const coins = won ? 40 : 10;
      if (!ON.awarded){ ON.awarded = true; D.addCoins(coins); if (D.event) D.event("kkGame", { won, team:v.mode === "team", online:true }); if (won){ D.sfx.fanfare(); setTimeout(D.confettiShower, 200); } }
      html = `<div class="kk-big">${tt("gameOver")}</div><div class="kk-big" style="font-size:22px">${won ? (v.mode === "team" ? tt("youTeamWin") : tt("youWin")) : v.mode === "team" ? tt("themTeamWin") : tt("winner", { n:D.esc(v.seats[cw >= 0 ? cw : R0.rows.findIndex(r => r.total === best)].name) })}</div>` + html.replace(/^<div class="kk-big">[^<]*<\/div>/, "") +
        `<p class="kk-coins">${tt("coins", { n:coins })}</p>` + (v.host ? `<button class="btn primary" id="kk-again">${tt("again")}</button>` : `<p class="level-info">${tt("waitHost")}</p>`) +
        `<button class="btn ghost" id="kk-home" style="margin-top:8px">${tt("leave")}</button>`;
    } else html += `<p class="level-info" id="kk-nextin"></p>`;
    $("kk-over").innerHTML = html; $("kk-over").style.display = "";
    const a = $("kk-again"); if (a) a.onclick = () => { ON.awarded = false; api("/kk/again", { id:ON.id }); };
    const h = $("kk-home"); if (h) h.onclick = () => { onlineLeave(); G = null; D.show("s-home"); };
    clearInterval(ON.cd);
    if (!last) ON.cd = setInterval(() => { const el = $("kk-nextin"); if (!el){ clearInterval(ON.cd); return; } el.textContent = tt("nextIn", { n:Math.max(0, Math.ceil((R0.nextAt - Date.now() - ON.skew)/1000)) }); }, 300);
  }
  function showLobby(v){
    $("kk-setup").style.display = "none"; $("kk-game").style.display = "none"; $("kk-over").style.display = "none"; $("kk-lobby").style.display = "";
    $("kk-lb-title").textContent = tt("lobby", { c:v.code });
    $("kk-lb-share").textContent = tt("share", { c:v.code });
    $("kk-lb-seats").innerHTML = v.seats.map((s, i) => `<div class="kk-lb-seat">${s ? `<b>${D.esc(s.name)}</b>${i === v.me ? ` <small>(${tt("you")})</small>` : ""}` : `<span>${tt("emptySeat")}</span>`}</div>`).join("");
    $("kk-lb-start").style.display = v.host && !v.public ? "" : "none";
    $("kk-lb-wait").textContent = v.public && v.autoStartAt ? "" : v.host ? "" : tt("waitHost");
    clearInterval(ON.lcd);
    if (v.public && v.autoStartAt) ON.lcd = setInterval(() => { const n = Math.max(0, Math.ceil((v.autoStartAt - Date.now() - ON.skew)/1000)); $("kk-lb-wait").textContent = tt("startsIn", { n }); if (!n) clearInterval(ON.lcd); }, 300);
    $("kk-lb-mode").textContent = (v.mode === "team" ? tt("team") : tt("solo")) + " · " + tt("r_" + (v.rules || "ours")) + " · " + v.rounds + " × " + tt("rounds").toLowerCase();
  }

  // open Konkan from the home page
  const card = $("t-konkan");
  if (card){ card.disabled = false; card.onclick = () => { D.show("s-konkan"); window.scrollTo(0, 0); if (!G){ $("kk-setup").style.display = ""; $("kk-game").style.display = "none"; } }; }
  if (D.isOwner) window.__konkan = { analyse, bestMelds, get G(){ return G; } };
})();
