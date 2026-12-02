// KONKAN RULES – shared by the game page and the server, so both play by exactly the same rules.
(function(root){
  const SUITS = ["♠", "♥", "♦", "♣"], RANKS = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  // two ways to play: "ours" (the house rules Dîlan started with) and "classic" (the rules most apps use)
  const RULESETS = {
    ours:    { jokers:4, joker:25, win:0,   hand:false, concan:false, takeLay:false },
    classic: { jokers:2, joker:15, win:-30, hand:true,  concan:true,  takeLay:true }
  };
  const rulesOf = name => RULESETS[name] || RULESETS.ours;
  function newDeck(shuffle, rules){
    const d = []; let id = 0, J = (rules || RULESETS.ours).jokers;
    for (let k = 0; k < 2; k++) for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) d.push({ id:id++, r, s, j:false });
    for (let k = 0; k < J; k++) d.push({ id:id++, j:true });
    return shuffle(d);
  }
  const handValue = (c, rules) => c.j ? (rules || RULESETS.ours).joker : c.r === 1 ? 11 : c.r >= 10 ? 10 : c.r;   // what a card left in your hand costs
  const posValue = p => p === 1 ? 1 : p === 14 ? 11 : p >= 10 ? 10 : p;              // a card's worth inside a run (A low = 1, A high = 11)
  const setValue = r => r === 1 ? 11 : r >= 10 ? 10 : r;
  const cardName = c => c.j ? "🃏" : RANKS[c.r] + SUITS[c.s];

  // is this group of cards a set or a run? returns { type, value, cards (in order) } or null
  function analyse(cards){
    if (cards.length < 3) return null;
    const nat = cards.filter(c => !c.j), jok = cards.filter(c => c.j);
    if (!nat.length) return null;
    let best = null;
    if (cards.length <= 4 && nat.every(c => c.r === nat[0].r) && new Set(nat.map(c => c.s)).size === nat.length)
      best = { type:"set", rank:nat[0].r, value:setValue(nat[0].r)*cards.length, cards:nat.concat(jok) };
    if (nat.every(c => c.s === nat[0].s)){
      for (const aceHigh of [false, true]){
        const rk = nat.map(c => c.r === 1 && aceHigh ? 14 : c.r);
        if (new Set(rk).size !== rk.length) continue;
        const mn = Math.min(...rk), mx = Math.max(...rk), span = mx - mn + 1, extra = cards.length - span;
        if (extra < 0 || cards.length > 14) continue;
        let start = mn, end = mx, left = extra;
        while (left > 0 && end < 14){ end++; left--; }
        while (left > 0 && start > 1){ start--; left--; }
        if (left > 0) continue;
        const order = [], js = jok.slice(); let v = 0;
        for (let p = start; p <= end; p++){ const i = rk.indexOf(p); order.push(i >= 0 ? nat[i] : js.pop()); v += posValue(p); }
        const cand = { type:"run", suit:nat[0].s, start, value:v, cards:order };
        if (!best || cand.value > best.value) best = cand;
      }
    }
    return best;
  }
  function candidates(hand){
    const out = [], nat = hand.filter(c => !c.j), jok = hand.filter(c => c.j), J = Math.min(2, jok.length);
    for (let r = 1; r <= 13; r++){
      const bySuit = [0, 1, 2, 3].map(s => nat.find(c => c.r === r && c.s === s)).filter(Boolean), n = bySuit.length;
      for (let m = 1; m < (1 << n); m++){
        const pick = bySuit.filter((_, i) => m & (1 << i));
        for (let j = 0; j <= J; j++){ const g = pick.concat(jok.slice(0, j)); if (g.length >= 3 && g.length <= 4 && pick.length >= 2) out.push(g); }
      }
    }
    for (let s = 0; s < 4; s++){
      for (const [aceHigh, second] of [[false, false], [true, false], [false, true], [true, true]]){
        const byPos = {};
        nat.filter(c => c.s === s).forEach(c => { const p = c.r === 1 && aceHigh ? 14 : c.r; if (!byPos[p] || second) byPos[p] = c; });
        for (let a = 1; a <= 14; a++){
          if (!byPos[a]) continue;
          let used = 0; const g = [];
          for (let p = a; p <= 14; p++){
            if (byPos[p]) g.push(byPos[p]); else { if (used >= J) break; g.push(jok[used]); used++; }
            if (g.length >= 3 && byPos[p]) out.push(g.slice());
          }
        }
      }
    }
    return out.filter(g => analyse(g)).map(g => ({ cards:g, value:analyse(g).value }));
  }
  // the best way to lay down a hand: disjoint melds with the most points (keepOne: leave a card to discard)
  function bestMelds(hand, keepOne){
    const cands = candidates(hand).sort((a, b) => b.value - a.value).slice(0, 120);
    let best = { value:0, melds:[] };
    (function go(i, used, melds, value){
      if (value > best.value && (!keepOne || hand.length - used.size >= 1)) best = { value, melds:melds.slice() };
      for (let k = i; k < cands.length; k++){
        const c = cands[k]; if (c.cards.some(x => used.has(x.id))) continue;
        c.cards.forEach(x => used.add(x.id)); melds.push(c.cards);
        go(k + 1, used, melds, value + c.value);
        melds.pop(); c.cards.forEach(x => used.delete(x.id));
      }
    })(0, new Set(), [], 0);
    return best;
  }
  // add cards to a meld on the table: true, a joker that came back (a real card took its place), or false
  function addToMeld(m, cards){
    const a = analyse(m.cards.concat(cards));
    if (a && a.type === m.type){ m.cards = a.cards; m.value = a.value; return true; }
    if (cards.length === 1 && !cards[0].j){
      const ji = m.cards.findIndex(c => c.j);
      if (ji >= 0){
        const rest = m.cards.filter((_, i) => i !== ji).concat(cards), b = analyse(rest);
        if (b && b.type === m.type){ const jk = m.cards[ji]; m.cards = b.cards; m.value = b.value; return jk; }
      }
    }
    return false;
  }
  // how useful a card is to keep (higher = keep)
  function keepScore(c, hand){
    if (c.j) return 1000;
    let s = 0;
    hand.forEach(o => { if (o === c || o.j) return;
      if (o.r === c.r && o.s !== c.s) s += 3;
      if (o.s === c.s && Math.abs(o.r - c.r) === 1) s += 3;
      if (o.s === c.s && Math.abs(o.r - c.r) === 2) s += 1.5; });
    return s - handValue(c)*0.12;
  }
  const fitsMeld = (m, c) => { const a = analyse(m.cards.concat([c])); return !!(a && a.type === m.type); };
  // bot decisions (used by the server's bots)
  function botTakesDiscard(hand, opened, top, melds, rules){
    if (!top) return false;
    const bm = bestMelds(hand.concat([top]), true), usesTop = bm.melds.some(m => m.includes(top));
    if (rules && rules.takeLay) return usesTop && (opened || bm.value >= 51);       // classic: taking it means laying a meld this turn
    return (opened && (usesTop || melds.some(m => fitsMeld(m, top)))) || (!opened && usesTop && bm.value >= 51);
  }
  // a Konkan: laid all at once as a 10-card run + 4-card set, or an 11-card run + 3-card set
  function isConcan(melds){
    if (melds.length !== 2) return false;
    const a = melds.map(m => analyse(m)); if (a.some(x => !x)) return false;
    const run = a.find(x => x.type === "run"), set = a.find(x => x.type === "set");
    return !!(run && set && ((run.cards.length === 10 && set.cards.length === 4) || (run.cards.length >= 11 && set.cards.length === 3)));
  }
  // what kind of win it was. turn = what the winner did on the winning turn: { openedNow, added, melds }
  function winKind(rules, turn){
    if (!rules.hand || !turn || !turn.openedNow || turn.added) return "normal";
    return rules.concan && isConcan(turn.melds) ? "concan" : "hand";
  }
  // points for one round (lowest total wins). players: [{ hand, opened }]
  function roundScores(rules, players, winner, teams, kind){
    const x = kind === "normal" ? 1 : 2;
    return players.map((p, i) => {
      if (winner >= 0 && i === winner) return rules.win*x;
      if (winner >= 0 && teams && i % 2 === winner % 2) return 0;
      return (!p.opened ? 100 : p.hand.reduce((s, c) => s + handValue(c, rules), 0))*x;
    });
  }
  function worstCard(hand){ return hand.slice().sort((a, b) => keepScore(a, hand) - keepScore(b, hand))[0]; }

  const api = { RULESETS, rulesOf, isConcan, winKind, roundScores, SUITS, RANKS, newDeck, handValue, cardName, analyse, bestMelds, addToMeld, keepScore, fitsMeld, botTakesDiscard, worstCard };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.KonkanRules = api;
})(this);
