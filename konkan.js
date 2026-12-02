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
      draw:"Pile", discardPile:"Discards", lay:"Lay down", discard:"Discard", sort:"Sort", undo:"Put back", konkanBtn:"Konkan!", throwBtn:"Throw", layAll:"Lay down · {p}", meldBtn:"Drop a meld", tipGroup:"Tap a coloured card to pick its whole set – or press Lay down to put them all on the table", canKonkan:"You can finish – press Konkan!", tipDbl:"Tip: double-tap a card to throw it", sortedBy:"Sorted: {s}", sGroups:"sets & runs", sSuit:"suit", sRank:"number", open:"Open ({p})", cancel:"Cancel",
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
      modeLbl:"How to play", duel:"⚔️ 1 vs 1", duelNote:"Just you and one other player – quick games, your turn comes round fast.", sumLbl:"Sum", dropHere:"Drop here", radio:"Radio", solo:"👤 4 players, each alone", team:"🤝 Partners (2 vs 2)", teamNote:"You play with the player opposite you. When one of you goes out, you both score 0.",
      online:"🌐 Play online", vsBots:"🤖 Play against bots", quick:"⚡ Quick play", create:"➕ New table", joinBtn:"Join", codePh:"Code", namePh:"Your name",
      needName:"Type your name first", noroom:"No table with that code", full:"That table is full", lobby:"Table {c}", share:"Send this code to your friends: {c}",
      emptySeat:"empty – a bot will sit here", startNow:"Start the game", waitHost:"Waiting for the host to start…", startsIn:"Starts in {n}s – bots fill empty seats",
      leave:"Leave", nextIn:"Next round in {n}s", hostOnly:"Only the host can do that", away:"away – a bot is playing", copied:"Copied!", bot:"bot",
      notYourTurn:"Wait for your turn", no:"You can't do that now", gone:"You left the table",
      usTeam:"Us", themTeam:"Them", teamWinsRound:"Your team wins the round! 🎉", teamLosesRound:"The other team wins the round", youTeamWin:"Your team wins Konkan! 🏆", themTeamWin:"The other team wins Konkan", partner:"partner" },
    kmr:{ title:"Konkan", rounds:"Ger", start:"Qertan belav bike", how:"Çawa tê lîstin", back:"‹ Hemû lîstik",
      howText:"<b>Kom</b> (3–4 qertên heman hejmarê, rengên cuda) û <b>rêz</b> (3+ qertên li pey hev, heman reng) çêke. Joker dikare her qert be.<br>Di dora xwe de: qertekê <b>bikişîne</b> (ji desteyê an ya herî jor a qertên avêtî), kom û rêzan deyne, paşê qertekê <b>bavêje</b>.<br><b>Danîna te ya yekem divê herî kêm 51 xal be.</b> Paşê tu dikarî qertan li her kom û rêzê li ser maseyê zêde bikî.<br>Destê xwe vala bike û gerê bibe. Yên din xalên qertên di destê xwe de dinivîsin – an 100 heke venekiribin. <b>Kêmtirîn kom qezenc dike.</b>",
      you:"Tu", yourTurn:"Dora te ye – qertekê bikişîne", yourPlay:"Kom û rêzan deyne, li maseyê zêde bike, paşê qertekê bavêje", waitTurn:"{n} dilîze…",
      draw:"Deste", discardPile:"Avêtî", lay:"Deyne", discard:"Bavêje", sort:"Rêz bike", undo:"Vegerîne", konkanBtn:"Konkan!", throwBtn:"Bavêje", layAll:"Deyne · {p}", meldBtn:"Komê deyne", tipGroup:"Li qerteke rengîn bixe da ku hemû koma wê bê hilbijartin – an Deyne bixe da ku hemûyan deynî", canKonkan:"Tu dikarî biqedînî – Konkan! bitikîne", tipDbl:"Şîret: du caran li kartekê bixe da ku bavêjî", sortedBy:"Rêz: {s}", sGroups:"kom û rêzik", sSuit:"cure", sRank:"hejmar", open:"Veke ({p})", cancel:"Betal",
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
      modeLbl:"Çawa bilîzî", duel:"⚔️ 1 li hember 1", duelNote:"Tenê tu û lîstikvanekî din – lîstikên bilez, dora te zû tê.", sumLbl:"Giştî", dropHere:"Li vir berde", radio:"Radyo", solo:"👤 4 lîstikvan, her yek bi tenê", team:"🤝 Hevpar (2 li hember 2)", teamNote:"Tu bi lîstikvanê hemberî xwe re dilîzî. Dema yek ji we destê xwe vala bike, her du jî 0 xal digirin.",
      online:"🌐 Serhêl bilîze", vsBots:"🤖 Li dijî botan", quick:"⚡ Lîstika bilez", create:"➕ Maseya nû", joinBtn:"Tevlî bibe", codePh:"Kod", namePh:"Navê te",
      needName:"Pêşî navê xwe binivîse", noroom:"Maseyek bi vî kodî tune", full:"Ew mase tije ye", lobby:"Mase {c}", share:"Vî kodî ji hevalên xwe re bişîne: {c}",
      emptySeat:"vala – bot dê li vir rûne", startNow:"Lîstikê dest pê bike", waitHost:"Li benda xwediyê maseyê…", startsIn:"Di {n} çirkeyan de dest pê dike – bot cihên vala tijî dikin",
      leave:"Derkeve", nextIn:"Gera din di {n} çirkeyan de", hostOnly:"Tenê xwediyê maseyê dikare", away:"ne li vir e – bot dilîze", copied:"Hat kopîkirin!", bot:"bot",
      notYourTurn:"Li benda dora xwe be", no:"Niha nabe", gone:"Te mase berda",
      usTeam:"Em", themTeam:"Ew", teamWinsRound:"Tîma te ger qezenc kir! 🎉", teamLosesRound:"Tîma din ger qezenc kir", youTeamWin:"Tîma te Konkan qezenc kir! 🏆", themTeamWin:"Tîma din Konkan qezenc kir", partner:"hevpar" },
    ckb:{ title:"کۆنکان", rounds:"گەڕ", start:"کاغەزەکان دابەش بکە", how:"چۆن یاری دەکرێت", back:"› هەموو یارییەکان",
      howText:"<b>کۆمەڵ</b> (٣–٤ کاغەزی هەمان ژمارە، جۆری جیاواز) و <b>زنجیرە</b> (٣+ کاغەزی بەدوای یەکدا، هەمان جۆر) دروست بکە. جۆکەر دەتوانێت هەر کاغەزێک بێت.<br>لە نۆرەی خۆتدا: کاغەزێک <b>هەڵبگرە</b> (لە دەستە یان سەرەوەی فڕێدراوەکان)، کۆمەڵ و زنجیرە دابنێ، پاشان کاغەزێک <b>فڕێ بدە</b>.<br><b>یەکەم دانانت دەبێت لانیکەم ٥١ خاڵ بێت.</b> دواتر دەتوانیت کاغەز بخەیتە سەر هەر کۆمەڵێکی سەر مێز.<br>دەستت بەتاڵ بکە و گەڕەکە بیبەرەوە. ئەوانی تر خاڵی کاغەزەکانی دەستیان دەنووسن – یان ١٠٠ ئەگەر نەیانکردبێتەوە. <b>کەمترین کۆ دەیباتەوە.</b>",
      you:"تۆ", yourTurn:"نۆرەی تۆیە – کاغەزێک هەڵبگرە", yourPlay:"کۆمەڵ دابنێ، بخەرە سەر مێز، پاشان کاغەزێک فڕێ بدە", waitTurn:"{n} یاری دەکات…",
      draw:"دەستە", discardPile:"فڕێدراو", lay:"دابنێ", discard:"فڕێی بدە", sort:"ڕێکی بخە", undo:"بیگەڕێنەوە", konkanBtn:"کۆنکان!", layAll:"دابنێ · {p}", meldBtn:"کۆمەڵ دابنێ", tipGroup:"لە کاغەزێکی ڕەنگاوڕەنگ بدە بۆ هەڵبژاردنی هەموو کۆمەڵەکەی – یان دابنێ دابگرە بۆ دانانی هەموویان", throwBtn:"فڕێی بدە", canKonkan:"دەتوانیت تەواوی بکەیت – کۆنکان! دابگرە", tipDbl:"ئامۆژگاری: دوو جار لە کارتێک بدە بۆ فڕێدانی", sortedBy:"ڕیزکردن: {s}", sGroups:"کۆمەڵ و زنجیرە", sSuit:"جۆر", sRank:"ژمارە", open:"بیکەرەوە ({p})", cancel:"پاشگەزبوونەوە",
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
      modeLbl:"چۆن یاری بکەیت", duel:"⚔️ ١ بەرامبەر ١", duelNote:"تەنها تۆ و یاریزانێکی تر – یاریی خێرا، نۆرەت زوو دێتەوە.", sumLbl:"کۆ", dropHere:"لێرە دایبنێ", radio:"ڕادیۆ", solo:"👤 ٤ یاریزان، هەر یەک بە تەنیا", team:"🤝 هاوبەش (٢ بەرامبەر ٢)", teamNote:"تۆ لەگەڵ یاریزانی بەرامبەرت یاری دەکەیت. کاتێک یەکێکتان دەستی بەتاڵ کرد، هەردووکتان ٠ خاڵ وەردەگرن.",
      online:"🌐 یاریی ئۆنلاین", vsBots:"🤖 دژی بۆتەکان", quick:"⚡ یاریی خێرا", create:"➕ مێزی نوێ", joinBtn:"بەشداربە", codePh:"کۆد", namePh:"ناوت",
      needName:"سەرەتا ناوت بنووسە", noroom:"مێزێک بەم کۆدە نییە", full:"ئەو مێزە پڕە", lobby:"مێز {c}", share:"ئەم کۆدە بۆ هاوڕێکانت بنێرە: {c}",
      emptySeat:"بەتاڵ – بۆتێک لێرە دادەنیشێت", startNow:"یارییەکە دەست پێبکە", waitHost:"چاوەڕێی خاوەنی مێز…", startsIn:"لە {n} چرکەدا دەست پێدەکات – بۆتەکان شوێنە بەتاڵەکان پڕ دەکەنەوە",
      leave:"دەرچوون", nextIn:"گەڕی دواتر لە {n} چرکەدا", hostOnly:"تەنها خاوەنی مێز دەتوانێت", away:"لێرە نییە – بۆت یاری دەکات", copied:"کۆپی کرا!", bot:"بۆت",
      notYourTurn:"چاوەڕێی نۆرەی خۆت بکە", no:"ئێستا ناکرێت", gone:"مێزەکەت بەجێهێشت",
      usTeam:"ئێمە", themTeam:"ئەوان", teamWinsRound:"تیمەکەت گەڕەکەی بردەوە! 🎉", teamLosesRound:"تیمەکەی تر گەڕەکەی بردەوە", youTeamWin:"تیمەکەت کۆنکانی بردەوە! 🏆", themTeamWin:"تیمەکەی تر کۆنکانی بردەوە", partner:"هاوبەش" }
  };
  Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => { if (o.konkan) TXT[l] = o.konkan; });

  const tt = (k, v = {}) => ((TXT[D.getLang()] || TXT.en)[k] ?? TXT.en[k]).replace(/\{(\w)\}/g, (_, x) => v[x] ?? "");
  D.kkT = (k, v) => TXT.en[k] != null ? tt(k, v) : k;   // other table games borrow the online-table words

  // ---------------- cards and rules (konkan-rules.js, shared with the server) ----------------
  const KR = window.KonkanRules; if (!KR) return;
  const { SUITS, RANKS, handValue, cardName, analyse, bestMelds, addToMeld, keepScore } = KR;
  const RED = [false, true, true, false];
  const newDeck = () => KR.newDeck(D.shuffle, RS());

  // ---------------- game state ----------------
  const BOTS = ["Zana", "Narin", "Kawa", "Roj", "Dilan", "Ronya", "Ari", "Berfîn"];
  let G = null, nRounds = 3, kkMode = "duel", kkRules = "ours";
  try { kkRules = localStorage.getItem("wsi-konkan-rules") === "classic" ? "classic" : "ours"; } catch(_){}
  const RS = () => KR.rulesOf(G && G.rulesName);
  const classic = () => !!(G && G.rulesName === "classic");
  const freshTurn = () => { G.tl = { openedNow:false, added:false, melds:[] }; };
  const ON = { id:null, code:null, es:null, v:null, order:[], skew:0, awarded:false, sortBy:"groups", botLooks:{} };   // online table state
  try { nRounds = +localStorage.getItem("wsi-konkan-rounds") || 3; const m = localStorage.getItem("wsi-konkan-mode"); kkMode = ["duel", "solo", "team"].includes(m) ? m : "duel"; } catch(_){}
  const teamOf = i => i % 2;                 // partners sit opposite: you + top, right + left
  function newGame(){
    const NP = kkMode === "duel" ? 2 : 4, names = D.shuffle(BOTS.slice()).slice(0, NP - 1);
    G = { players:[{ name:tt("you"), me:true, look:D.myLook(), key:"me:" + JSON.stringify(D.myLookRaw()) }, ...names.map(n => ({ name:n, look:D.randomLook(), key:"bot:" + n + Math.random() }))]
            .map(p => Object.assign(p, { total:0, hand:[], opened:false, lvl:p.me ? (D.level ? D.level() : 1) : (D.botLevel ? D.botLevel(p.name) : 5) })),
          round:0, rounds:nRounds, teams:kkMode === "team", rulesName:kkRules, dealer:Math.floor(Math.random()*NP), melds:[], stock:[], pile:[], turn:0, phase:"draw", sel:new Set(), pending:[], mustUse:null, sortBy:"groups", log:"", busy:false, over:false };
    newRound();
  }
  function newRound(){
    G.round++; G.melds = []; G.pending = []; G.mustUse = null; G.sel.clear(); G.roundOver = false;
    const deck = newDeck(); G.stock = deck; G.pile = [];
    G.players.forEach(p => { p.hand = []; p.opened = false; });
    for (let k = 0; k < 14; k++) G.players.forEach(p => p.hand.push(G.stock.pop()));
    G.dealer = (G.dealer + 1) % G.players.length; G.turn = G.dealer;
    G.players[G.turn].hand.push(G.stock.pop());          // the first player starts with 15 and only discards
    G.phase = "play"; G.firstTurn = true; G.turnStart = performance.now(); freshTurn();
    sortHand(G.players[0]);
    render(); if (G.turn !== 0){ const g = G; setTimeout(() => { if (G === g && G.turn !== 0 && !G.roundOver) botTurn(); }, D.table && !D.table.still() ? 1500 : 0); } else msg(tt("yourPlay"));
  }
  const suitKey = c => c.j ? 999 : c.s*20 + c.r, rankKey = c => c.j ? 999 : c.r*4 + c.s;
  // the sets and runs hidden in a hand (remembered, because it is asked for on every redraw)
  let groupMemo = { k:"", g:[] };
  // a run only counts when its cards lie in sequence (up or down) – 8 7 9 is not a meld until it is 7 8 9
  function inOrder(cards, a){
    if (a.type !== "run") return true;
    const seq = a.cards, same = (x, y) => (x.j && y.j) || x.id === y.id;
    return cards.every((c, i) => same(c, seq[i])) || cards.every((c, i) => same(c, seq[seq.length - 1 - i]));
  }
  // left to right, the longest valid meld starting at each card
  let rowMemo = { k:"", m:[] };
  function rowMelds(hand){
    const k = hand.map(c => c.id).join(","); if (k === rowMemo.k) return rowMemo.m;
    const out = [], n = hand.length; let i = 0;
    while (i < n){
      let best = null;
      for (let j = Math.min(n, i + 14) - 1; j >= i + 2; j--){ const seg = hand.slice(i, j + 1), a = analyse(seg); if (a && inOrder(seg, a)){ best = { i, j, cards:seg, a }; break; } }
      if (best){ out.push(best); i = best.j + 1; } else i++;
    }
    rowMemo = { k, m:out }; return out;
  }
  // "Drop a meld": put down every meld you have built in your hand (opening needs 51 together)
  function onDropRow(){
    if (!G || G.turn !== 0 || G.phase !== "play") return;
    const ms = rowMelds(me().hand); if (!ms.length){ toast(tt("notMeld")); D.beep(false); return; }
    const total = ms.reduce((t, m) => t + m.a.value, 0);
    if (!me().opened && pendingValue() + total < 51){ toast(tt("needOpen", { p:pendingValue() + total })); D.beep(false); return; }
    if (G.online){ const opened = me().opened; G.sel.clear();
      (async () => { for (const m of ms) await send({ a:"lay", cards:m.cards.map(c => c.id) }); if (!opened) await send({ a:"open" }); })(); return; }
    for (const m of ms){ if (!G || G.roundOver) return; G.sel = new Set(m.cards.map(c => c.id)); onLay(); }
    if (G && !G.roundOver) render();
  }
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
  // the sets and runs the coloured tags show, as you could lay them right now
  function groupOf(id){ const g = handGroups(me().hand).find(m => m.some(c => c.id === id)); return g && analyse(g) ? g : null; }
  function layAllPlan(){
    if (!G || G.turn !== 0 || G.phase !== "play" || G.roundOver) return null;
    const groups = handGroups(me().hand).filter(g => analyse(g));
    if (!groups.length) return null;
    const value = groups.reduce((t, g) => t + analyse(g).value, 0), pv = G.pending.reduce((t, m) => t + m.value, 0);
    if (!me().opened && value + pv < 51) return { groups, value, short:true };
    return { groups, value };
  }
  async function layAll(){
    const plan = layAllPlan(); if (!plan || plan.short) return;
    if (G.online){
      for (const g of plan.groups) await send({ a:"lay", cards:g.map(c => c.id) });
      if (!ON.v || !ON.v.players[ON.v.me].opened) await send({ a:"open" });
      G.sel.clear(); return;
    }
    for (const g of plan.groups){ G.sel = new Set(g.map(c => c.id)); onLay(); if (!G || G.roundOver) return; }
    if (G && !G.roundOver && !me().opened && G.pending.length) onOpen();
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
    if (G.online){ if (!a){ toast(tt("notMeld")); D.beep(false); return; }
      const opensNow = !me().opened && pendingValue() + a.value >= 51;
      send({ a:"lay", cards:cards.map(c => c.id) }).then(() => { if (opensNow){ send({ a:"open" }); D.beep(true); } }); G.sel.clear(); return; }
    if (!a){ toast(tt("notMeld")); D.beep(false); return; }
    removeFromHand(me(), cards); G.sel.clear();
    if (me().opened){ G.melds.push({ id:Math.random(), owner:0, type:a.type, cards:a.cards, value:a.value }); G.tl.melds.push(a.cards); if (G.mustUse && (cards.includes(G.mustUse) || classic())) G.mustUse = null; D.sfx.click(); if (checkOut(0)) return; }
    else { G.pending.push({ type:a.type, cards:a.cards, value:a.value }); D.sfx.click(); if (pendingValue() >= 51){ onOpen(); return; } }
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
    G.turn = (G.turn + 1) % G.players.length; G.phase = "draw"; G.lastDrawn = null; G.turnStart = performance.now(); G.nudged = false; freshTurn(); render();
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
  const phraseText = k => { const ph = PHRASES.find(x => x.k === k); return ph ? (["ckb", "ar"].includes(D.getLang()) ? ph.ckb : ph.kmr) : k; };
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
    const el = document.querySelector("#kk-game .kk-seat.on .kk-ring");
    if (G.online){ const left = Math.max(0, (G.turnEndsAt - (Date.now() + ON.skew))/(TURN_SEC*1000)); if (D.table) D.table.ring("#kk-game .kk-seat.on .kk-ring", left, G.turn === 0, TURN_SEC); else if (el) el.style.setProperty("--p", (left*100).toFixed(1)); return; }
    const limit = G.turn === 0 ? TURN_SEC : 6, left = Math.max(0, 1 - (performance.now() - (G.turnStart || 0))/1000/limit);
    if (D.table) D.table.ring("#kk-game .kk-seat.on .kk-ring", left, G.turn === 0, TURN_SEC); else if (el) el.style.setProperty("--p", (left*100).toFixed(1));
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
    $("kk-over").innerHTML = html;
    // the round's points float up from each player first, then the results screen
    if (D.table && !D.table.still()){ const g = G; setTimeout(() => { if (G !== g) return; rows.forEach(r => D.table.scorePop(document.querySelector(r.i === 0 ? "#kk-myseat .kk-ring" : `#kk-seats .kk-seat[data-seat="${r.i}"] .kk-ring`), (r.pts > 0 ? "+" : "") + r.pts, r.pts <= 0 ? "good" : "bad")); }, 60);
      setTimeout(() => { if (G === g) $("kk-over").style.display = ""; }, 1500); }
    else $("kk-over").style.display = "";
    // next round: everything left on the table and in your hand sweeps face-down into the middle first
    const n = $("kk-next"); if (n) n.onclick = () => { $("kk-over").style.display = "none"; const ms = D.table ? D.table.sweep("#kk-table .kk-zone .kk-card, #kk-pile .kk-card, #kk-hand .kk-card", $("kk-stock")) : 0; setTimeout(() => { if (G) newRound(); }, ms ? ms + 250 : 0); };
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
  const seenCards = new Set(), freshAt = new Map();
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
  const seatPos = i => G && G.players.length === 2 ? (i ? "top" : "me") : SEAT_POS[i];
  function fanHTML(n){
    const k = Math.min(n, 9); let h = "";
    for (let j = 0; j < k; j++) h += `<i style="transform:rotate(${k > 1 ? -38 + j*76/(k - 1) : 0}deg)"></i>`;
    return h;
  }
  function seatHTML(p, i){
    const pic = D.portrait(p.look, p.key);
    return `<div class="kk-seat ${seatPos(i)} ${G.turn === i && !G.roundOver ? "on" : ""} ${G.teams ? (teamOf(i) === 0 ? "us" : "them") : ""}" data-seat="${i}">
      ${p.me ? "" : `<div class="kk-fan">${fanHTML(p.hand.length)}</div>`}
      <div class="kk-ring"><div class="kk-av">${pic ? `<img src="${pic}" alt="">` : "👤"}</div>${p.lvl ? `<b class="kk-lv">${p.lvl}</b>` : ""}</div>
      <div class="kk-nm">${D.esc(p.name)}${G.teams && i === 2 ? ` <small>🤝</small>` : ""}</div>
      <div class="kk-info">${p.me ? "" : `🂠 ${p.hand.length}`}${p.opened ? ` <span class="ok">✓</span>` : ""} <span class="tot">${p.total}</span></div>
      <div class="kk-bubble${G.bub && G.bub[i] && G.bub[i].until > performance.now() ? " on" : ""}" id="kk-bub-${i}">${G.bub && G.bub[i] ? D.esc(G.bub[i].text) : ""}</div>
    </div>`;
  }
  let lastDeal = "", lastHandKey = null;
  // cards flying from the deck to every player when a round starts
  function dealFx(){
    if (D.table && $("kk-stock") && document.querySelector("#s-konkan.on")){
      // riffle the deck, card backs fly to the others, your real cards fly in and turn face-up
      const T = D.table, from = $("kk-stock"), r = T.riffle(from);
      T.deal(from, [...document.querySelectorAll("#kk-seats .kk-seat .kk-ring")], 4, r);
      const t = T.dealInto(from, [...document.querySelectorAll("#kk-hand .kk-card")], { delay:r, step:28 });
      if (G) G.dealT = performance.now() + Math.max(0, t - 900);
      return;
    }
    const from = $("kk-stock"); if (!from || !document.querySelector("#s-konkan.on") || (D.reducedMotion && D.reducedMotion())) return;
    const a = from.getBoundingClientRect(), targets = [...document.querySelectorAll("#kk-seats .kk-seat .kk-ring"), $("kk-hand")];
    targets.forEach((t, k) => { const b = t.getBoundingClientRect();
      for (let j = 0; j < 5; j++){
        const c = document.createElement("div"); c.className = "kk-card back kk-fly"; document.body.appendChild(c);
        c.style.left = (a.left + a.width/2 - 18) + "px"; c.style.top = (a.top + a.height/2 - 25) + "px";
        const dx = b.left + b.width/2 - (a.left + a.width/2), dy = b.top + b.height/2 - (a.top + a.height/2);
        const an = c.animate([{ transform:"translate(0,0) rotate(0deg)", opacity:1 }, { transform:`translate(${dx}px,${dy}px) rotate(${(j - 2)*14}deg) scale(.8)`, opacity:.15 }],
          { duration:420, delay:(j*targets.length + k)*45, easing:"cubic-bezier(.3,.7,.4,1)", fill:"both" });
        an.onfinish = () => c.remove(); setTimeout(() => c.remove(), 3000);
      } });
    try { D.sfx.click(); } catch(_){}
  }
  // ---------- smooth motion ----------
  const EASE = "cubic-bezier(.22,.9,.3,1.04)";
  const reduceMotion = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch(_){ return false; } })();
  function seatRect(i){
    const el = i === 0 ? document.querySelector("#kk-myseat .kk-ring") : document.querySelector(`#kk-seats .kk-seat[data-seat="${i}"] .kk-ring`);
    return el ? el.getBoundingClientRect() : null;
  }
  function snapCards(){
    const m = new Map();
    if (!document.querySelector("#s-konkan.on") || $("kk-game").style.display === "none") return null;
    document.querySelectorAll("#kk-game .kk-card[data-id]").forEach(el => { const r = el.getBoundingClientRect(); if (r.width) m.set(el.dataset.id, r); });
    const top = G && G.pile[G.pile.length - 1];
    return { m, turn:G ? G.turn : -1, stock:G ? G.stock.length : 0, top:top ? String(top.id) : null, pileRect:$("kk-pile").getBoundingClientRect(), stockRect:$("kk-stock").getBoundingClientRect(), round:G && G.round };
  }
  function glide(el, from, ms, delay){
    if (D.table) return D.table.glide(el, from, ms, delay);        // shared card physics (table-kit.js)
    const to = el.getBoundingClientRect(); if (!to.width || !from) return;
    const dx = from.left - to.left, dy = from.top - to.top, sc = from.width/to.width;
    if (Math.abs(dx) < 2 && Math.abs(dy) < 2 && Math.abs(sc - 1) < 0.02) return;
    const end = getComputedStyle(el).transform, endT = end && end !== "none" ? end : "translate(0,0)";
    el.animate([{ transform:`translate(${dx}px,${dy}px) scale(${sc})`, zIndex:2000 }, { transform:endT, zIndex:2000 }],
      { duration:ms || 340, delay:delay || 0, easing:EASE, fill:"backwards" });
  }
  // a card back (or face) flying between two spots, for things you can't see, like an opponent drawing from the deck
  function flyGhost(from, to, html, ms){
    if (D.table) return D.table.fly(from, to, html, { ms });
    if (!from || !to) return;
    const w = document.createElement("div"); w.innerHTML = html; const c = w.firstElementChild; if (!c) return;
    c.classList.add("kk-fly"); document.body.appendChild(c);
    c.style.left = (from.left + from.width/2 - 18) + "px"; c.style.top = (from.top + from.height/2 - 25) + "px";
    const dx = to.left + to.width/2 - (from.left + from.width/2), dy = to.top + to.height/2 - (from.top + from.height/2);
    const an = c.animate([{ transform:"translate(0,0) scale(1)", opacity:1 }, { transform:`translate(${dx}px,${dy}px) scale(.75)`, opacity:.2 }], { duration:ms || 380, easing:EASE, fill:"both" });
    an.onfinish = () => c.remove(); setTimeout(() => c.remove(), 2000);
  }
  function flipCards(S){
    if (!S || reduceMotion || (D.reducedMotion && D.reducedMotion()) || !G || S.round !== G.round) return;
    const dealing = performance.now() - (G.dealT || 0) < 900;
    const top = G.pile[G.pile.length - 1], topId = top ? String(top.id) : null;
    let k = 0;
    // let cards fly in and out of the meld corners without being cut off at their edges
    const clip = [...document.querySelectorAll("#kk-game .kk-zone, #kk-game #kk-table")]; clip.forEach(z => z.style.overflow = "visible");
    clearTimeout(flipCards.t); flipCards.t = setTimeout(() => clip.forEach(z => z.style.overflow = ""), 800);
    document.querySelectorAll("#kk-game .kk-card[data-id]").forEach(el => {
      const id = el.dataset.id, was = S.m.get(id);
      if (was){ const t = glide(el, was, 340); if (t && el.closest("#kk-pile") && D.table) D.table.slap(el, t - 40); return; }
      if (dealing) return;
      // a card nobody could see before: where did it come from?
      const inHand = !!el.closest("#kk-hand"), inPile = !!el.closest("#kk-pile"), zone = el.closest(".kk-zone");
      if (inHand && String(G.lastDrawn) === id){ glide(el, S.stockRect); if (D.table) D.table.flip(el, 40); return; }   // a drawn card turns over as it arrives
      if (inPile && id === topId && S.turn !== 0){ const t = glide(el, seatRect(S.turn), 420); if (t && D.table) D.table.slap(el, t - 40); return; }
      if (zone){ const m = G.melds.find(x => x.cards.some(c => String(c.id) === id)); if (m && m.owner !== 0) glide(el, seatRect(m.owner), 420, (k++)*40); }
    });
    // someone else drew: a card back flies from the deck (or the top discard) to their seat
    const who = G.turn;
    if (who !== 0 && S.turn === who){
      if (G.stock.length === S.stock - 1) flyGhost(S.stockRect, seatRect(who), `<div class="kk-card back"></div>`);
      else if (S.top && S.top !== topId && !document.querySelector(`#kk-game .kk-card[data-id="${S.top}"]`)) flyGhost(S.pileRect, seatRect(who), `<div class="kk-card back"></div>`);
    }
  }
  function render(){
    try { renderSafe(); } catch (e){ if (window.__report) window.__report("konkan render: " + (e && (e.stack || e.message) || e)); }
  }
  function renderSafe(){
    const S = G ? snapCards() : null;
    renderNow();
    try { flipCards(S); } catch(_){}
  }
  function renderNow(){
    if (!G) return;
    const P = G.players;
    $("kk-round").textContent = tt("round", { r:G.round, n:G.rounds });
    const tsc = $("kk-teamscore");
    if (G.teams){ const tot = t => P.filter((_, i) => teamOf(i) === t).reduce((s, p) => s + p.total, 0);
      tsc.style.display = ""; tsc.innerHTML = `<span class="us">${tt("usTeam")} ${tot(0)}</span> · <span class="them">${tt("themTeam")} ${tot(1)}</span>`; }
    else tsc.style.display = "none";
    $("kk-seats").innerHTML = P.slice(1).map((p, k) => seatHTML(p, k + 1)).join("");
    $("s-konkan").classList.toggle("kk-duel", P.length === 2);
    $("kk-myseat").innerHTML = seatHTML(P[0], 0);
    // melds on the table
    const now = performance.now();
    if (!G.melds.length) seenCards.clear();
    G.melds.forEach(m => m.cards.forEach(c => { if (!seenCards.has(c.id)){ if (seenCards.size || G.melds.length > 1) freshAt.set(c.id, now); seenCards.add(c.id); } }));
    let anyFresh = false;
    ["top", "left", "right", "me"].forEach(pos => {
      const z = $("kk-z-" + pos); if (!z) return;
      z.innerHTML = G.melds.filter(m => seatPos(m.owner) === pos).map(m => `<div class="kk-meld" data-m="${m.id}">${m.cards.map(c => {
        const f = now - (freshAt.get(c.id) || -1e9) < 1800; if (f) anyFresh = true; return cardHTML(c, "mini" + (f ? " fresh" : "")); }).join("")}</div>`).join("");
    });
    if (anyFresh){ clearTimeout(render.ft); render.ft = setTimeout(render, 1900); }
    document.querySelectorAll("#kk-table .kk-meld").forEach(el => el.onclick = () => { const m = G.melds.find(x => String(x.id) === el.dataset.m); if (m) onMeldTap(m); });
    // piles
    const top = G.pile[G.pile.length - 1];
    $("kk-stock").innerHTML = `<div class="kk-deck"><div class="kk-card back"></div><div class="kk-card back"></div><div class="kk-card back"></div></div><b class="kk-cnt">${G.stock.length}</b>`;
    $("kk-pile").innerHTML = top ? cardHTML(top) : `<div class="kk-card empty"></div>`;
    const myTurn = G.turn === 0 && !G.roundOver;
    $("kk-stock").classList.toggle("glow", myTurn && G.phase === "draw");
    $("kk-pile").classList.toggle("glow", myTurn && G.phase === "draw" && !!top);
    $("kk-arrow").dataset.dir = G.roundOver ? "" : seatPos(G.turn);
    const dk = (G.online ? ON.code : "solo") + ":" + G.round + ":" + (G.dealer ?? "");
    if (dk !== lastDeal && !G.roundOver){ lastDeal = dk; G.dealT = performance.now(); setTimeout(dealFx, 30); }
    // pending (opening) melds
    const pv = G.pending.reduce((s, m) => s + m.value, 0);
    $("kk-pending").innerHTML = G.pending.length ? `<div class="kk-pend">${G.pending.map(m => `<div class="kk-meld">${m.cards.map(c => cardHTML(c, "mini")).join("")}</div>`).join("")}</div>
      <div class="kk-row"><button class="btn primary kk-b" id="kk-open" ${pv < 51 ? "disabled" : ""}>${tt("open", { p:pv })}</button><button class="btn ghost kk-b" id="kk-cancel">${tt("cancel")}</button></div>` : "";
    if ($("kk-open")) $("kk-open").onclick = onOpen;
    if ($("kk-cancel")) $("kk-cancel").onclick = onCancelPending;
    // the hand tidies itself whenever cards come in or go out (you can still move cards around in between)
    const hk = me().hand.map(c => c.id).sort((a, b) => a - b).join(",");
    if (hk !== lastHandKey){
      const prev = new Set((lastHandKey || "").split(",").filter(Boolean).map(Number)), kept = me().hand.filter(c => prev.has(c.id)).length;
      if (lastHandKey !== null && kept < me().hand.length/2){ sortHand(me()); if (G.online) ON.order = me().hand.map(c => c.id); }   // a new deal: start sorted
      lastHandKey = hk; }
    renderHand();
    $("kk-b-undo").style.display = myTurn && G.mustUse && !G.pending.length ? "" : "none";
    // the big button does what makes sense right now: lay the picked cards, throw the picked card, or finish (Konkan!)
    const sel = selCards(), play = myTurn && G.phase === "play", fin = play && finishPlan();
    let label = tt("konkanBtn"), act = null, cls = "";
    if (play && sel.length === 1 && !G.mustUse){ label = tt("throwBtn") + " " + cardName(sel[0]); act = onDiscard; cls = "go"; }
    else if (fin){ act = doKonkan; cls = "hot"; }
    const pvS = G.pending.reduce((s2, m) => s2 + m.value, 0), aS = sel.length >= 3 ? analyse(sel) : null;
    const rm = rowMelds(me().hand), rv = rm.reduce((t, m) => t + m.a.value, 0), sv = aS ? aS.value : rv;
    const sumEl = $("kk-sum"); sumEl.textContent = me().opened ? String(sv) : (pvS + sv) + "/51";
    sumEl.className = (me().opened ? sv > 0 : pvS + sv >= 51) ? "ok" : sel.length >= 3 && !aS ? "bad" : "";
    const meldB = $("kk-b-meld"), canMeld = play && (!!aS || (rm.length > 0 && (me().opened || pvS + rv >= 51)));
    meldB.disabled = !canMeld; meldB.classList.toggle("go", canMeld);
    meldB.onclick = () => { if (aS) { onLay(); render(); } else onDropRow(); };
    const mb = $("kk-b-main"); mb.textContent = label; mb.className = "kk-main " + cls; mb.disabled = !act; mb.onclick = act;
    $("kk-msg").textContent = G.turn === 0 ? (G.phase === "draw" ? tt("yourTurn") : fin ? tt("canKonkan") : G.mustUse ? tt(classic() ? "mustLay" : "mustUse") : G.round === 1 && !G.sel.size && me().hand.length >= 14 ? tt("tipDbl") : tt("yourPlay")) : tt("waitTurn", { n:P[G.turn].name });
    $("kk-msg").classList.toggle("hot", !!fin);
  }
  // the hand: one overlapping fan; tap a card to pick it, drag it sideways to move it
  const TAGS = ["#e53935", "#43a047", "#1e88e5", "#8e24aa", "#fb8c00", "#00897b"];
  let HL = null;                                  // where each hand card sits, for dragging
  // cards you've moved by hand keep their own spot (as a share of the hand area, so it works on any screen size)
  const soloPos = new Map();
  const handPos = () => G && G.online ? (ON.pos = ON.pos || new Map()) : soloPos;
  function renderHand(){
    const hand = me().hand, box = $("kk-hand"), W = Math.max(280, box.clientWidth || 340), n = hand.length;
    const H = window.innerHeight || 800, scale = D.cardScale ? D.cardScale() : 1, cap = (W > 600 ? 92 : 72)*scale;
    const land = W > H*1.25 && H < 620;
    let perRow, rows, cw;
    if (land){
      // sideways phone (like the big card apps): ONE row of big cards across the whole screen, running a little off the bottom edge
      rows = 1; perRow = Math.max(1, n);
      cw = Math.max(46, Math.min(H*0.205*scale, 104, (W - 8)/Math.max(3.2, 1 + (n - 1)*0.42)));
    } else {
      const one = Math.min(cap, (H*0.22 - 20)/1.4), oneFits = n <= 8 || (n - 1)*one*0.6 + one <= W - 8;
      perRow = oneFits ? Math.max(1, n) : Math.ceil(n/2); rows = oneFits ? 1 : 2;
      cw = Math.max(44, rows === 1 ? Math.min(one, (W - 8)/Math.max(4.2, 1 + (n - 1)*0.6)) : Math.min(cap, (H*0.34 - 20)/(1.4*1.62), (W - 8)/Math.max(4.2, perRow*0.62)));
    }
    const ch = Math.round(cw*1.4);
    const step = perRow > 1 ? Math.min(cw*(land ? 0.84 : 0.86), (W - cw - 8)/(perRow - 1)) : 0, gap = Math.round(ch*0.62), top0 = land ? 10 : 16;
    const rowLen = (r, cnt) => r === 0 ? Math.min(perRow, cnt) : cnt - perRow;
    // the spot of the i-th card (cards are always one neat, ordered row – or two rows on an upright phone)
    const slot = (i, cnt = n) => { const r = i < perRow ? 0 : 1, col = r ? i - perRow : i; return { x:(W - (cw + step*(rowLen(r, cnt) - 1)))/2 + col*step, y:top0 + r*gap }; };
    HL = { perRow, rows, step, gap, top0, n, cw, ch, slot, land };
    box.style.height = (land ? top0 + Math.round(ch*0.86) : top0 + ch + (rows - 1)*gap + 4) + "px";
    box.style.setProperty("--cw", cw + "px"); box.style.setProperty("--ch", ch + "px");
    const dealing = !D.table && performance.now() - (G.dealT || 0) < 700;
    const tag = {}; rowMelds(hand).forEach((m, k) => m.cards.forEach(c => tag[c.id] = TAGS[k % TAGS.length]));
    box.innerHTML = hand.map((c, i) => { const p = slot(i);
      return cardHTML(c, "hc " + (G.sel.has(c.id) ? "sel " : "") + (c.id === G.lastDrawn ? "new" : ""))
        .replace('class="kk-card', `style="left:${p.x}px;top:${p.y}px;z-index:${i + 1}${dealing ? `;animation-delay:${300 + i*35}ms` : ""}" class="kk-card${dealing ? " dealt" : ""}`)
        .replace(/<\/div>$/, (tag[c.id] ? `<s class="tag" style="--tc:${tag[c.id]}"></s>` : "") + "</div>"); }).join("");
    box.querySelectorAll(".kk-card").forEach(el => el.addEventListener("pointerdown", e => startDrag(e, el)));
  }
  let drag = null;
  // what's under the finger while dragging a card
  function dropTarget(ev, el){
    const els = document.elementsFromPoint(ev.clientX, ev.clientY).filter(x => x !== el && !el.contains(x));
    for (const x of els){
      if (x.closest("#kk-pile")) return { kind:"pile", el:$("kk-pile") };
      const m = x.closest("#kk-table .kk-meld[data-m]"); if (m) return { kind:"meld", id:m.dataset.m, el:m };
      if (x.closest("#kk-hand")) return null;
      if (x.closest(".kk-felt")) return { kind:"table", el:null };
    }
    return null;
  }
  let lastTap = { id:null, at:0 };
  // the hand order if the dragged card is let go at (x, y) inside the hand: it slots in between the two cards under the finger
  function orderWith(dragId, x, y){
    const ids = me().hand.map(c => c.id).filter(k => k !== dragId), n = ids.length + 1;
    let best = 0, bd = Infinity;
    for (let i = 0; i < n; i++){ const p = HL.slot(i, n), d = Math.abs(p.x + HL.cw/2 - x) + Math.abs(p.y + HL.ch/2 - y)*0.6; if (d < bd){ bd = d; best = i; } }
    ids.splice(best, 0, dragId); return ids;
  }
  function startDrag(e, el){
    e.preventDefault();
    const id = +el.dataset.id, x0 = e.clientX, y0 = e.clientY, left0 = parseFloat(el.style.left), top0 = parseFloat(el.style.top);
    const hb0 = $("kk-hand").getBoundingClientRect();
    drag = { id, el, x0, left0, moved:false };
    // the other cards slide apart to show where it will go
    const preview = order => { const at = order ? order.indexOf(id) : -1, extra = Math.max(0, HL.cw - HL.step)/2;
      document.querySelectorAll("#kk-hand .kk-card[data-id]").forEach(c => { const k = +c.dataset.id; if (k === id) return;
        const i = order ? order.indexOf(k) : me().hand.findIndex(x => x.id === k), p = HL.slot(i);
        const sameRow = order && HL.slot(at).y === p.y, push = !sameRow ? 0 : i < at ? -extra : extra;
        c.style.left = (p.x + push) + "px"; c.style.top = p.y + "px"; c.style.zIndex = i + 1; }); };
    try { el.setPointerCapture && el.setPointerCapture(e.pointerId); } catch(_){}
    const move = ev => {
      const dx = ev.clientX - x0, dy = ev.clientY - y0; if (Math.abs(dx) > 6 || Math.abs(dy) > 10) drag.moved = true;
      if (!drag.moved) return;
      el.style.left = (left0 + dx) + "px"; el.style.top = (top0 + dy) + "px"; el.style.zIndex = 999; el.classList.add("drag");
      const vx = ev.clientX - (drag.lx ?? ev.clientX); drag.lx = ev.clientX; drag.tilt = Math.max(-14, Math.min(14, (drag.tilt || 0)*0.7 + vx*0.7)); el.style.setProperty("--tilt", drag.tilt.toFixed(1) + "deg");
      const tg = dropTarget(ev, el); document.querySelectorAll(".kk-drop").forEach(x => x.classList.remove("kk-drop")); if (tg && tg.el) tg.el.classList.add("kk-drop");
      const hb = $("kk-hand").getBoundingClientRect(), inHand = ev.clientY > hb.top - 24;
      preview(inHand ? orderWith(id, ev.clientX - hb.left, Math.min(ev.clientY, hb.bottom - 4) - hb.top) : null);
    };
    const up = ev => {
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
      const d = drag; drag = null; if (!G) return;
      if (!d.moved){
        const now = performance.now(), dbl = lastTap.id === id && now - lastTap.at < 350; lastTap = { id, at:now };
        if (dbl && G.turn === 0 && G.phase === "play" && !G.mustUse){ G.sel = new Set([id]); onDiscard(); return; }
        if (G.sel.has(id)) G.sel.delete(id); else G.sel.add(id);
        D.sfx.click(); render(); return;
      }
      document.querySelectorAll(".kk-drop").forEach(x => x.classList.remove("kk-drop"));
      const tg = dropTarget(ev, el), play = G.turn === 0 && G.phase === "play" && !G.roundOver;
      if (tg && tg.kind === "pile"){
        if (play && !G.mustUse){ G.sel = new Set([id]); onDiscard(); return; }
        toast(tt(G.turn !== 0 ? "waitTurn" : G.phase === "draw" ? "yourTurn" : classic() ? "mustLay" : "mustUse", { n:G.players[G.turn].name })); render(); return;
      }
      if (tg && tg.kind === "meld"){
        const m = G.melds.find(x => String(x.id) === tg.id);
        if (m && play){ if (!G.sel.has(id)) G.sel = new Set([id]); onMeldTap(m); render(); return; }
      }
      if (tg && tg.kind === "table" && play){
        if (!G.sel.has(id)) G.sel.add(id);
        if (G.sel.size >= 3){ onLay(); render(); return; }
      }
      // let go in (or near) the hand: the card slots in where you dropped it; anywhere else it goes back to its place
      const hb = $("kk-hand").getBoundingClientRect();
      if (ev.clientY > hb.top - 40){
        const order = orderWith(id, ev.clientX - hb.left, Math.min(ev.clientY, hb.bottom - 4) - hb.top), hand = me().hand;
        hand.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
        if (G.online) ON.order = hand.map(x => x.id);
        try { D.sfx.flick ? D.sfx.flick() : D.sfx.click(); } catch(_){}
      }
      render();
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
  .kk-seat.on .kk-ring{background:conic-gradient(var(--sun) calc(var(--p)*1%), rgba(255,255,255,.15) 0);animation:kkTurn 1.6s ease-in-out infinite}
  @keyframes kkTurn{0%,100%{box-shadow:0 0 0 0 rgba(246,192,38,.0)}50%{box-shadow:0 0 16px 3px rgba(246,192,38,.55)}}
  .kk-seat{transition:transform .3s}
  .kk-seat.on{transform:scale(1.06)}
  .kk-seat.top.on{transform:translateX(-50%) scale(1.06)}
  .kk-main,.kk-emo-btn,.kk-x,#kk-stock,#kk-pile{transition:transform .12s ease,background .25s,box-shadow .25s,opacity .25s}
  .kk-main:not(:disabled):active,.kk-emo-btn:active,.kk-x:active{transform:scale(.94)}
  #kk-stock:active,#kk-pile:active{transform:scale(.96)}
  .kk-tip{transition:background .3s,color .3s}
  .kk-meld{transition:outline-color .15s,box-shadow .15s}
  .kk-av{width:100%;height:100%;border-radius:50%;overflow:hidden;background:#2a3f35;display:flex;align-items:center;justify-content:center;font-size:24px}
  .kk-av img{width:100%;height:100%;object-fit:cover}
  .kk-nm{font-weight:800;font-size:13px;margin-top:3px;max-width:78px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .kk-info{font-size:11.5px;opacity:.9}
  .kk-info .ok{color:#7dffaa}
  .kk-info .tot{color:var(--sun);font-weight:800}
  .kk-bubble{z-index:70 !important;position:absolute;top:-6px;left:50%;transform:translate(-50%,-100%) scale(.6);background:#fffdf6;color:#1b1b1b;border-radius:14px;padding:5px 9px;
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
  /* ---- v2: zones for each player's melds, compact strips, glow for new cards ---- */
  #kk-game #kk-table{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr auto;grid-template-areas:"top top" "left right" "mid mid" "me me";gap:6px;align-items:center;overflow:hidden}
  .kk-duel #kk-game #kk-table{grid-template-columns:1fr;grid-template-rows:auto 1fr auto;grid-template-areas:"top" "mid" "me"}
  #kk-game .kk-mid{justify-self:center}
  #kk-z-top{grid-area:top}#kk-z-left{grid-area:left}#kk-z-right{grid-area:right}#kk-z-me{grid-area:me}
  #kk-game .kk-mid{grid-area:mid}
  .kk-zone{display:flex;flex-wrap:wrap;gap:5px;align-content:flex-start;justify-content:center;min-height:0;max-height:100%;overflow:auto;scrollbar-width:none}
  .kk-zone::-webkit-scrollbar{display:none}
  #kk-z-left{justify-content:flex-start}#kk-z-right{justify-content:flex-end}
  .kk-duel #kk-z-top{justify-content:flex-start}.kk-duel #kk-z-me{justify-content:flex-end}
  #kk-game .kk-zone .kk-meld{background:transparent;padding:0;display:flex;border-radius:5px}
  #kk-game .kk-zone .kk-meld.kk-drop,#kk-pile.kk-drop .kk-card{outline:3px solid #ffe066;outline-offset:2px;box-shadow:0 0 14px rgba(255,224,102,.8)}
  #kk-game .kk-zone .kk-card.mini{width:24px;height:34px;border-radius:3px;box-shadow:0 1px 2px rgba(0,0,0,.35)}
  #kk-game .kk-zone .kk-card.mini+.kk-card.mini{margin-inline-start:-6px}
  #kk-game .kk-zone .kk-card.mini span{font-size:11px;left:2px;top:1px}
  #kk-game .kk-zone .kk-card.mini b{font-size:9px;top:13px;left:2px}
  #kk-game .kk-zone .kk-card.mini em{display:none}
  #kk-game .kk-zone .kk-card.mini.joker span{font-size:12px;left:4px;top:6px}
  #kk-game .kk-zone .kk-card.mini.joker i{display:none}
  .kk-card.fresh{background:#fff3a6 !important;box-shadow:0 0 0 2px #ffd400,0 0 10px rgba(255,212,0,.8) !important}
  .kk-tray{position:relative}
  .kk-arrow{position:absolute;font-style:normal;color:#fff;font-size:15px;text-shadow:0 1px 3px rgba(0,0,0,.6);pointer-events:none;opacity:0;transition:opacity .2s}
  .kk-arrow[data-dir=me]{opacity:1;bottom:-20px;left:50%;transform:translateX(-50%)}.kk-arrow[data-dir=me]::before{content:"▼"}
  .kk-arrow[data-dir=top]{opacity:1;top:-20px;left:50%;transform:translateX(-50%)}.kk-arrow[data-dir=top]::before{content:"▲"}
  .kk-arrow[data-dir=left]{opacity:1;left:-18px;top:50%;transform:translateY(-50%)}.kk-arrow[data-dir=left]::before{content:"◀"}
  .kk-arrow[data-dir=right]{opacity:1;right:-18px;top:50%;transform:translateY(-50%)}.kk-arrow[data-dir=right]::before{content:"▶"}
  .kk-meldcol{display:flex;flex-direction:column;gap:4px;flex:none}
  .kk-sumbox{display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:8px;background:#141211;border:1px solid #3a3533;border-radius:8px;padding:3px 8px;min-width:96px}
  .kk-meldbtn{height:30px;padding:0 10px;border-radius:8px;border:0;font-weight:800;font-size:13.5px;white-space:nowrap;color:#d8c48a;background:linear-gradient(#6f5718,#5a4612);opacity:.75}
  .kk-meldbtn.go{opacity:1;color:#2a1c00;background:linear-gradient(#e7b93a,#c98d10);box-shadow:0 0 12px rgba(231,185,58,.45)}
  .kk-sumbox small{font-size:11px;color:#aaa}
  .kk-sumbox b{font-size:17px;color:#fff;font-variant-numeric:tabular-nums}
  .kk-sumbox b.ok{color:#7dffaa}.kk-sumbox b.bad{color:#ff8a7a}
  .kk-fly{position:fixed;z-index:50;width:36px;height:50px;pointer-events:none}
  #kk-hand .kk-card.dealt{animation:kkDeal .35s both}
  @keyframes kkDeal{from{opacity:0;transform:translateY(-60px) scale(.6)}to{opacity:1}}
  .kk-x.kk-radio{margin-inline-start:6px}
  .kk-m3 button{padding:10px 6px !important;font-size:13.5px !important}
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
  #kk-hand .kk-card.hc{transition:transform .22s cubic-bezier(.3,1.4,.5,1),box-shadow .2s,filter .2s,left .24s cubic-bezier(.22,.9,.3,1),top .24s cubic-bezier(.22,.9,.3,1)}
  #kk-hand .kk-card.hc.drag{transition:box-shadow .15s !important}
  #kk-hand .kk-card.hc.sel{transform:translateY(-18px);box-shadow:0 0 0 3px var(--sun),0 10px 16px rgba(0,0,0,.45)}
  @media (hover:hover){ #kk-hand .kk-card.hc:not(.sel):not(.drag):hover{transform:translateY(-6px)} }
  #kk-hand .kk-card.hc:active{filter:brightness(.97)}
  #kk-hand .kk-card.hc.new{outline:3px solid #3ddc84;outline-offset:-3px}
  #kk-hand .kk-card.hc.new:not(.sel):not(.drag){transform:translateY(-9px);box-shadow:0 0 14px rgba(61,220,132,.55),0 8px 14px rgba(0,0,0,.4)}
  #kk-hand .kk-card.hc.drag{transition:box-shadow .15s;transform:scale(1.1) rotate(var(--tilt,0deg));box-shadow:0 16px 28px rgba(0,0,0,.55);cursor:grabbing;opacity:.86}
  .kk-card .tag{position:absolute;top:-1px;left:-1px;width:0;height:0;border-top:calc(var(--cw)*.26) solid var(--tc);border-right:calc(var(--cw)*.26) solid transparent;border-top-left-radius:9px;text-decoration:none}
  /* bottom bar: me, chat, sort, the big button */
  #kk-game #kk-hand{position:relative;z-index:2}
  .kk-lft,.kk-rgt,.kk-btns{display:contents}
  .kk-bottom{position:relative;z-index:5;display:flex;align-items:center;gap:8px;background:#1f1c1b;border-radius:22px 22px 14px 14px;padding:8px 10px;flex:none}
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
  #kk-game .kk-emo{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);width:min(94vw,440px);z-index:60;box-shadow:0 8px 24px rgba(0,0,0,.5)}
  #kk-toast{bottom:auto;top:22%}
  @media (max-width:480px){ #kk-game .kk-felt{padding:94px 64px 10px} .kk-seat{width:64px} .kk-seat .kk-ring{width:46px;height:46px} .kk-seat.left{left:2px} .kk-seat.right{right:2px} .kk-nm{font-size:11px;max-width:64px} }
  @media (min-width:700px){ .kk-card{width:52px;height:74px} .kk-card em{font-size:28px} #kk-game .kk-felt{padding:110px 110px 14px} }
  @media (max-height:700px){ #kk-game .kk-felt{padding-top:84px} .kk-main{height:48px;font-size:18px} }
  .kk-duel #kk-game .kk-felt{padding-left:12px;padding-right:12px}
  /* phone held sideways: table on the left, buttons on the right, one long row of cards along the bottom (like the big card apps) */
  @media (orientation:landscape) and (max-height:620px){
    /* the start button stays in view at the bottom of the start screen (sideways phones are short) */
    #kk-start{position:sticky;bottom:8px;z-index:5;box-shadow:0 6px 18px rgba(0,0,0,.55)}
    /* only while the table is actually showing – it must never cover the start screen */
    #kk-game:not([style*="none"]){display:grid !important}
    #kk-game{grid-template-columns:96px minmax(0,1fr) 150px;grid-template-rows:auto minmax(0,1fr) auto;grid-template-areas:"top top top" "left felt right" "hand hand hand";gap:4px 6px;padding:4px 6px 0;overflow:hidden}
    #kk-game>*{max-width:none}
    #kk-game .kk-top{grid-area:top}
    #kk-game .kk-felt{grid-area:felt;padding:54px 60px 6px;border-width:4px;border-radius:22px;min-height:0;overflow:hidden}
    #kk-game #kk-table{grid-template-columns:1fr auto 1fr;grid-template-rows:auto 1fr auto;grid-template-areas:"top top top" "left mid right" "me me me"}
    /* the meld areas must never shrink to nothing (they did: melds only flashed into view while cards moved) */
    #kk-game #kk-table{grid-template-rows:minmax(36px,auto) minmax(0,1fr) minmax(36px,auto)}
    #kk-game .kk-zone{min-height:0}
    /* 1 vs 1: the other side's melds on the left, yours on the right, the deck in the middle - each side gets the whole height */
    .kk-duel #kk-game #kk-table{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);grid-template-rows:minmax(0,1fr);grid-template-areas:"top mid me"}
    .kk-duel #kk-game #kk-z-top,.kk-duel #kk-game #kk-z-me{height:100%;align-content:center}
    .kk-duel #kk-game #kk-z-top{justify-content:flex-start}.kk-duel #kk-game #kk-z-me{justify-content:flex-end}
    /* the tip floats at the bottom of the table instead of taking space */
    #kk-game #kk-msg{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);z-index:3;pointer-events:none;max-width:70%}
    .kk-duel #kk-game .kk-felt{padding:54px 10px 6px}
    #kk-game #kk-hand{grid-area:hand;margin:0 -6px;z-index:6}
    #kk-game .kk-bottom{display:contents}
    #kk-game .kk-lft{grid-area:left;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;padding-bottom:4px;min-height:0}
    #kk-game .kk-lft .kk-btns{display:flex;flex-direction:column;gap:8px}
    #kk-game .kk-rgt{grid-area:right;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding-bottom:4px;min-height:0}
    #kk-game .kk-rgt .kk-main{flex:none;width:100%;height:46px;font-size:17px}
    #kk-game .kk-rgt .kk-meldcol{width:100%;gap:8px}
    #kk-game .kk-rgt .kk-sumbox{width:100%;padding:8px 12px}
    #kk-game .kk-rgt .kk-meldbtn{width:100%;height:42px;font-size:16px}
    #kk-game .kk-top .kk-x{width:32px;height:32px;font-size:14px}
    #kk-game .kk-top .kk-pill{padding:3px 10px;font-size:12px}
    #kk-game .kk-seat .kk-ring{width:40px;height:40px}
    #kk-game .kk-seat.top{top:4px}
    #kk-game #kk-myseat .kk-ring{width:58px;height:58px}
    #kk-game #kk-myseat .kk-nm{display:block;font-size:11px}
    #kk-game .kk-tip{font-size:12px;padding:5px 10px}
    #kk-hand .kk-card.hc{box-shadow:-3px 0 6px rgba(0,0,0,.35)}
    .kk-deck,.kk-deck .kk-card,.kk-tray #kk-pile .kk-card{width:42px;height:58px}
    }`;
  document.head.appendChild(css);
  const sec = document.createElement("section");
  sec.className = "screen"; sec.id = "s-konkan";
  sec.innerHTML = `
    <div id="kk-setup" class="kk-setup">
      <button class="back-link" id="kk-back0"></button>
      <h1 style="margin:6px 0">🃏 <span id="kk-title"></span></h1>
      <div class="card"><p class="kk-how" id="kk-how"></p></div>
      <p class="mini-lbl" id="kk-mlbl"></p>
      <div class="rounds kk-modes kk-m3" id="kk-modes"><button data-m="duel"></button><button data-m="solo"></button><button data-m="team"></button></div>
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
      <div class="kk-top"><button class="kk-x" id="kk-quit" aria-label="Back">✕</button><span class="kk-pill" id="kk-round"></span><span class="grow"></span><span class="kk-pill" id="kk-teamscore" style="display:none"></span><button class="kk-x kk-radio" id="kk-radio-btn" aria-label="Radio">📻</button></div>
      <div class="kk-felt">
        <div id="kk-seats"></div>
        <div id="kk-table">
          <div class="kk-zone" id="kk-z-top"></div><div class="kk-zone" id="kk-z-left"></div>
          <div class="kk-mid"><div class="kk-tray"><div id="kk-stock"></div><div id="kk-pile"></div><i class="kk-arrow" id="kk-arrow"></i></div><div id="kk-msg" class="kk-tip"></div></div>
          <div class="kk-zone" id="kk-z-right"></div><div class="kk-zone" id="kk-z-me"></div>
        </div>
        <div id="kk-pending"></div>
      </div>
      <div id="kk-hand"></div>
      <div class="kk-bottom">
        <div class="kk-lft"><div id="kk-myseat"></div><div class="kk-btns"><button class="kk-emo-btn" id="kk-emo-btn" aria-label="Emotes">💬</button>
        <button class="kk-emo-btn" id="kk-b-sort" aria-label="Sort">⇅</button>
        <button class="kk-emo-btn" id="kk-b-undo" style="display:none" aria-label="Put back">↩</button></div></div>
        <div class="kk-rgt"><div class="kk-meldcol"><div class="kk-sumbox"><small id="kk-sumlbl"></small><b id="kk-sum">0/51</b></div><button class="kk-meldbtn" id="kk-b-meld" disabled></button></div>
        <button class="kk-main" id="kk-b-main" disabled></button></div>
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
    $("kk-mlbl").textContent = tt("modeLbl"); $("kk-mnote").textContent = kkMode === "team" ? tt("teamNote") : kkMode === "duel" ? tt("duelNote") : "";
    document.querySelectorAll("#kk-modes button").forEach(b => { b.textContent = tt(b.dataset.m); b.classList.toggle("on", b.dataset.m === kkMode); });
    $("kk-rulelbl").textContent = tt("rulesLbl"); $("kk-rnote").textContent = tt("r_" + kkRules + "Note");
    document.querySelectorAll("#kk-rulesel button").forEach(b => { b.textContent = tt("r_" + b.dataset.r); b.classList.toggle("on", b.dataset.r === kkRules); });
    $("kk-b-sort").title = tt("sort"); $("kk-sumlbl").textContent = tt("sumLbl"); $("kk-b-meld").textContent = tt("meldBtn"); $("kk-radio-btn").title = tt("radio"); $("kk-b-undo").title = tt("undo");
    document.querySelectorAll("#kk-rounds button").forEach(b => b.classList.toggle("on", +b.dataset.n === nRounds));
    if (G) render();
  }
  D.langCbs.push(labels); labels();
  document.querySelectorAll("#kk-rounds button").forEach(b => b.onclick = () => { nRounds = +b.dataset.n; try { localStorage.setItem("wsi-konkan-rounds", nRounds); } catch(_){} labels(); });
  $("kk-back0").onclick = () => D.show("s-home");
  document.querySelectorAll("#kk-rulesel button").forEach(b => b.onclick = () => { kkRules = b.dataset.r; try { localStorage.setItem("wsi-konkan-rules", kkRules); } catch(_){} labels(); });
  document.querySelectorAll("#kk-modes button").forEach(b => b.onclick = () => { kkMode = b.dataset.m; try { localStorage.setItem("wsi-konkan-mode", kkMode); } catch(_){} labels(); });
  $("kk-start").onclick = () => { try { D.sfxCtx(); } catch(_){} $("kk-setup").style.display = "none"; $("kk-game").style.display = "flex";
    try { newGame(); } catch (e){ G = null; $("kk-game").style.display = "none"; $("kk-setup").style.display = ""; toast("⚠️ " + (e && e.message || e)); if (window.__report) window.__report("konkan start: " + (e && (e.stack || e.message) || e)); } };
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
  // (Drop a meld's action is set on every redraw: the picked cards, or every meld built in the row)
  $("kk-radio-btn").onclick = () => { if (D.radio) D.radio.open(); };
  const SORTS = ["groups", "suit", "rank"];
  $("kk-b-sort").onclick = () => { if (!G) return;
    G.sortBy = SORTS[(SORTS.indexOf(G.sortBy) + 1) % SORTS.length]; sortHand(me()); handPos().clear();
    if (G.online){ ON.order = me().hand.map(c => c.id); ON.sortBy = G.sortBy; }
    toast(tt("sortedBy", { s:tt({ groups:"sGroups", suit:"sSuit", rank:"sRank" }[G.sortBy]) })); (D.sfx.fan || D.sfx.click)(); render(); };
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
  const NS = v => v.seats.length;
  const rot = (v, s) => (s - v.me + NS(v)) % NS(v), unrot = (v, l) => (l + v.me) % NS(v);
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
    const players = v.seats.map((_, l) => { const sI = unrot(v, l), seat = v.seats[sI], pl = v.players[sI];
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
    $("kk-lb-mode").textContent = tt(v.mode === "team" ? "team" : v.mode === "duel" ? "duel" : "solo") + " · " + tt("r_" + (v.rules || "ours")) + " · " + v.rounds + " × " + tt("rounds").toLowerCase();
  }

  // the phone turned, went full screen or the address bar hid: draw the table again for the new size
  let rzT = 0;
  const redraw = () => { clearTimeout(rzT); rzT = setTimeout(() => { if (G && document.querySelector("#s-konkan.on")) renderNow(); }, 120); };
  addEventListener("resize", redraw); addEventListener("orientationchange", redraw); document.addEventListener("fullscreenchange", redraw);
  window.__debugState = () => "konkan: screen=" + !!document.querySelector("#s-konkan.on") + " setup=" + $("kk-setup").style.display + " game=" + $("kk-game").style.display
    + " G=" + !!G + (G ? " online=" + !!G.online + " round=" + G.round + " turn=" + G.turn + " phase=" + G.phase + " hand=" + (G.players && G.players[0].hand.length) : "") + " ON.id=" + !!ON.id + " round-text=" + JSON.stringify($("kk-round").textContent);
  // WATCHDOG: the table is showing but nothing was drawn (seen on one phone, sideways). Record what state we are in,
  // report it (anonymous), and repair: draw again, or go back to the start screen if there is no game.
  let emptyTicks = 0, watchReported = 0;
  setInterval(() => {
    const shown = document.querySelector("#s-konkan.on") && $("kk-game").style.display !== "none";
    const empty = shown && !$("kk-round").textContent;
    emptyTicks = empty ? emptyTicks + 1 : 0;
    if (emptyTicks < 2) return;
    emptyTicks = 0;
    const info = "konkan empty table: G=" + !!G + " online=" + !!(G && G.online) + " ON.id=" + !!ON.id + " ON.phase=" + (ON.v ? ON.v.phase : "-")
      + " hand=" + (G && G.players ? G.players[0].hand.length : "-") + " mode=" + kkMode + " rules=" + kkRules + " screen=" + innerWidth + "x" + innerHeight
      + " full=" + !!document.fullscreenElement + " ua=" + (navigator.userAgent.match(/Android [\d.]+|iPhone OS [\d_]+/) || ["-"])[0] + " last=" + (window.__lastErr || "-");
    if (watchReported < 3 && window.__report){ watchReported++; window.__report(info + " #" + watchReported, "konkan.js", watchReported); }
    try { if (G){ renderNow(); return; } } catch (e){ if (window.__report) window.__report("konkan redraw: " + (e && (e.stack || e.message) || e)); }
    if (!G && !ON.id){ $("kk-game").style.display = "none"; $("kk-setup").style.display = ""; toast("⚠️ Konkan could not start – please try again"); }
  }, 1000);
  // open Konkan from the home page
  const card = $("t-konkan");
  if (card){ card.disabled = false; card.onclick = () => { D.show("s-konkan"); window.scrollTo(0, 0); if (!G){ $("kk-setup").style.display = ""; $("kk-game").style.display = "none"; } }; }
  if (D.isOwner) window.__konkan = { analyse, bestMelds, rowMelds, onDropRow, render, get G(){ return G; } };
})();
