// TRIX RULES – pure logic, tested in tests/trix.test.js.
// Source: Jawaker (blog.jawaker.com/en/trix-rules-en, 2020): 4 players, no partners, 52 cards, 4 kingdoms × 5 contracts.
//   The holder of the 7♥ owns the first kingdom; ownership passes to the right (next seat).
//   King of Hearts −75 · Queens −25 each · Diamonds −10 each · Ltoosh (tricks) −15 each · Trix +200/+150/+100/+50 by finishing order.
//   Doubling (King of Hearts and Queens): the holder may show the card; whoever takes it loses double and the doubler gains the normal value.
//   Trix: suits are built from the Jack up to the Ace and down to the 2; a card may go next to its neighbour; with nothing to play you pass.
// Filled in where Jawaker is silent (standard Lebanese Trix, pagat.com/kingdom/trix.html): 13 cards each, Ace high,
//   the kingdom owner chooses the contracts in any order and leads; follow suit; trick winner leads next;
//   King of Hearts ends once the king is taken, Queens once all four are taken, Diamonds once all 13 are taken;
//   in Trix you must play if you can; if you double a card and take it yourself you lose double and gain nothing.
(function(root, make){ if (typeof module === "object" && module.exports) module.exports = make(); else root.TRIX = make(); })(typeof self !== "undefined" ? self : this, function(){
  const CONTRACTS = ["king", "queens", "diamonds", "slaps", "trix"];
  const val = c => c.r === 1 ? 14 : c.r;
  const SUIT_ORDER = [0, 1, 3, 2];
  const KH = 1*13 + 12;                                   // K♥ id (suit 1, rank 13)
  const isQ = c => c.r === 12, isKH = c => c.id === KH;
  const TRIX_PTS = [200, 150, 100, 50];

  function deck(shuffle){ const d = []; for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) d.push({ id:s*13 + r - 1, r, s }); return shuffle(d); }
  function sortHand(h){ return h.slice().sort((a, b) => SUIT_ORDER.indexOf(a.s) - SUIT_ORDER.indexOf(b.s) || val(b) - val(a)); }
  function deal(shuffle){ const d = deck(shuffle), hands = [[], [], [], []]; d.forEach((c, i) => hands[i % 4].push(c)); return hands.map(sortHand); }
  const firstOwner = hands => hands.findIndex(h => h.some(c => c.s === 1 && c.r === 7));

  // ---------- trick contracts ----------
  function legal(hand, trick){ if (!trick.length) return hand.slice(); const same = hand.filter(c => c.s === trick[0].card.s); return same.length ? same : hand.slice(); }
  const isLegal = (hand, trick, card) => legal(hand, trick).some(c => c.id === card.id);
  function winner(trick){ let b = 0; for (let i = 1; i < trick.length; i++) if (trick[i].card.s === trick[0].card.s && val(trick[i].card) > val(trick[b].card)) b = i; return b; }
  const doublable = (contract, hand) => contract === "king" ? hand.filter(isKH) : contract === "queens" ? hand.filter(isQ) : [];
  // has the contract run its course? taken = array of all cards taken so far, tricks = number of tricks played
  function finished(contract, taken, tricks){
    if (tricks >= 13) return true;
    if (contract === "king") return taken.some(isKH);
    if (contract === "queens") return taken.filter(isQ).length === 4;
    if (contract === "diamonds") return taken.filter(c => c.s === 2).length === 13;
    return false;
  }
  // won[seat] = cards taken by that seat, nTricks[seat] = tricks taken, doubled = { cardId: seat who doubled }
  function scoreTricks(contract, won, nTricks, doubled = {}){
    const pts = [0, 0, 0, 0];
    const penal = (c, base, taker) => { const d = doubled[c.id]; if (d == null){ pts[taker] -= base; return; } pts[taker] -= base*2; if (d !== taker) pts[d] += base; };
    won.forEach((cards, s) => cards.forEach(c => {
      if (contract === "king" && isKH(c)) penal(c, 75, s);
      if (contract === "queens" && isQ(c)) penal(c, 25, s);
      if (contract === "diamonds" && c.s === 2) pts[s] -= 10;
    }));
    if (contract === "slaps") nTricks.forEach((n, s) => pts[s] -= 15*n);
    return pts;
  }

  // ---------- the Trix layout ----------
  const newLayout = () => [null, null, null, null];        // per suit: { lo, hi } in val() terms (J = 11 … A = 14, 2 = 2)
  function canPlace(L, c){ const row = L[c.s]; if (!row) return c.r === 11; const v = val(c); return v === row.lo - 1 || v === row.hi + 1; }
  const layoutLegal = (hand, L) => hand.filter(c => canPlace(L, c));
  function place(L, c){ if (!canPlace(L, c)) return false; const v = val(c), row = L[c.s]; if (!row) L[c.s] = { lo:11, hi:11 }; else if (v < row.lo) row.lo = v; else row.hi = v; return true; }
  const trixPoints = order => { const pts = [0, 0, 0, 0]; order.forEach((s, k) => pts[s] = TRIX_PTS[k]); return pts; };

  // ---------- bots (own hand + cards already played only) ----------
  function botContract(hand, left){
    const n = s => hand.filter(c => c.s === s).length, high = cs => cs.filter(c => val(c) >= 11).length;
    const score = {
      king:  hand.some(isKH) ? (n(1) >= 5 ? 20 : 70) : (n(1) <= 2 ? 15 : 30),
      queens:hand.filter(isQ).reduce((a, q) => a + (n(q.s) >= 5 ? 8 : 25), 0) + 5,
      diamonds: n(2)*6 + high(hand.filter(c => c.s === 2))*8,
      slaps: high(hand)*12 + hand.filter(c => c.r === 1).length*6,
      trix: 40 - hand.filter(c => c.r === 11).length*18 - hand.filter(c => [10, 12].includes(c.r)).length*5
    };
    return left.slice().sort((a, b) => score[a] - score[b])[0];
  }
  const botDouble = (hand, card) => hand.filter(c => c.s === card.s).length >= (isKH(card) ? 5 : 4);
  function botPlay(hand, trick, contract, seen){
    const ok = legal(hand, trick), hi = cs => cs.slice().sort((a, b) => val(b) - val(a))[0], lo = cs => cs.slice().sort((a, b) => val(a) - val(b))[0];
    const danger = c => (contract === "king" && isKH(c)) || (contract === "queens" && isQ(c)) || (contract === "diamonds" && c.s === 2);
    if (!trick.length){
      // lead low from a short suit, never a card that costs points
      const safe = ok.filter(c => !danger(c)), pool = safe.length ? safe : ok;
      const len = s => hand.filter(c => c.s === s).length;
      return pool.slice().sort((a, b) => len(a.s) - len(b.s) || val(a) - val(b))[0];
    }
    const lead = trick[0].card.s, top = val(trick[winner(trick)].card);
    if (ok[0].s === lead){
      const under = ok.filter(c => val(c) < top);
      if (under.length) return hi(under);                  // duck as high as possible
      const last = trick.length === 3, pain = trick.some(p => danger(p.card));
      if (last && !pain) return hi(ok.filter(c => !danger(c)).length ? ok.filter(c => !danger(c)) : ok);
      return lo(ok);
    }
    // can't follow: throw away the worst card
    const bad = ok.filter(danger); if (bad.length) return hi(bad);
    return hi(ok);
  }
  function botTrix(hand, L){
    const ok = layoutLegal(hand, L); if (!ok.length) return null;
    // play where we hold the most cards further out, so our own cards open up
    const further = c => hand.filter(x => x.s === c.s && (val(c) >= 11 ? val(x) > val(c) : val(x) < val(c))).length + (c.r === 11 ? 1 : 0);
    return ok.slice().sort((a, b) => further(b) - further(a))[0];
  }
  return { CONTRACTS, val, KH, isQ, isKH, TRIX_PTS, deck, deal, sortHand, firstOwner, legal, isLegal, winner, doublable, finished, scoreTricks,
           newLayout, canPlace, layoutLegal, place, trixPoints, botContract, botDouble, botPlay, botTrix };
});
