// TARNEEB RULES – pure logic shared by the screen (and later the server). Tested in tests/tarneeb.test.js.
// Source: Jawaker's own rules page (blog.jawaker.com/en/tarneeb-rules-en, 2020) + pagat.com/boston/tarneeb.html where Jawaker is silent.
//  · 4 players, partners sit opposite (seats 0+2 = team 0, 1+3 = team 1). Play goes counter-clockwise: seat k is followed by k+1.
//  · 52 cards, 13 each, 2 low … A high. Bids 7–13 tricks, each bid higher than the last; a player who passes is out of the bidding.
//    Bidding ends when three have passed after a bid. If all four pass, the cards are dealt again (pagat).
//  · The highest bidder names the trump (Tarneeb) suit and leads. Follow suit if you can, otherwise play anything.
//    Highest trump wins the trick, otherwise the highest card of the suit led. The trick winner leads next (pagat).
//  · Scoring (Jawaker): bid made → the bidding team scores the tricks it took (all 13 without bidding 13 = 16; bid 13 and made = 26),
//    the other team scores nothing (pagat). Bid failed → the bidding team loses its bid (bid 13 failed = −16) and the other team scores its tricks.
//  · First team to the target (31, 41 or 61 – Jawaker) wins; if both teams are level at or past it, another hand is played.
(function(root, make){ if (typeof module === "object" && module.exports) module.exports = make(); else root.TARNEEB = make(); })(typeof self !== "undefined" ? self : this, function(){
  const val = c => c.r === 1 ? 14 : c.r;                 // A high
  const team = seat => seat % 2;
  const SUIT_ORDER = [0, 1, 3, 2];                       // ♠ ♥ ♣ ♦ – colours alternate in the hand
  const TARGETS = [31, 41, 61];

  function deck(shuffle){ const d = []; for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) d.push({ id:s*13 + r - 1, r, s }); return shuffle(d); }
  function deal(shuffle){ const d = deck(shuffle), hands = [[], [], [], []]; d.forEach((c, i) => hands[i % 4].push(c)); return hands.map(h => sortHand(h)); }
  // sorted by suit (trump first once it is known), high to low inside each suit – Tarneeb hands stay in this order
  function sortHand(h, trump){
    const order = trump == null ? SUIT_ORDER : [trump].concat(SUIT_ORDER.filter(s => s !== trump));
    return h.slice().sort((a, b) => order.indexOf(a.s) - order.indexOf(b.s) || val(b) - val(a));
  }

  // ---------- bidding ----------
  // B = { turn, high:{ seat, n } | null, passed:[4 bools], done }
  function newBidding(dealer){ return { turn:(dealer + 1) % 4, high:null, passed:[false, false, false, false], done:false, allPass:false }; }
  function canBid(B, n){ return Number.isInteger(n) && n >= 7 && n <= 13 && (!B.high || n > B.high.n); }
  function bid(B, seat, n){                              // n = 0 means pass. Returns false if not allowed.
    if (B.done || seat !== B.turn || B.passed[seat]) return false;
    if (n){ if (!canBid(B, n)) return false; B.high = { seat, n }; }
    else B.passed[seat] = true;
    const left = [0, 1, 2, 3].filter(s => !B.passed[s]);
    if (B.high && (left.length === 1 || B.high.n === 13) ){ B.done = true; return true; }
    if (!left.length){ B.done = true; B.allPass = true; return true; }
    let k = seat; do { k = (k + 1) % 4; } while (B.passed[k]);
    B.turn = k; return true;
  }

  // ---------- playing ----------
  function legal(hand, trick){
    if (!trick.length) return hand.slice();
    const lead = trick[0].card.s, same = hand.filter(c => c.s === lead);
    return same.length ? same : hand.slice();
  }
  function isLegal(hand, trick, card){ return legal(hand, trick).some(c => c.id === card.id); }
  // index (in trick) of the winning play
  function winner(trick, trump){
    let best = 0;
    for (let i = 1; i < trick.length; i++){
      const a = trick[best].card, b = trick[i].card;
      if (b.s === a.s ? val(b) > val(a) : b.s === trump) best = i;
    }
    return best;
  }

  // ---------- scoring ----------
  function handScore(high, tricks){
    const bt = team(high.seat), ot = 1 - bt, pts = [0, 0], made = tricks[bt] >= high.n;
    if (high.n === 13){ if (made) pts[bt] = 26; else { pts[bt] = -16; pts[ot] = tricks[ot]; } return { pts, made }; }
    if (made) pts[bt] = tricks[bt] === 13 ? 16 : tricks[bt];
    else { pts[bt] = -high.n; pts[ot] = tricks[ot] === 13 ? 16 : tricks[ot]; }
    return { pts, made };
  }
  function gameWinner(scores, target){
    if (Math.max(scores[0], scores[1]) < target || scores[0] === scores[1]) return -1;
    return scores[0] > scores[1] ? 0 : 1;
  }

  // ---------- bots (they only see their own hand and the cards already played) ----------
  function handStrength(hand){
    const by = [0, 1, 2, 3].map(s => hand.filter(c => c.s === s));
    let t = 0;
    by.forEach(cs => { const has = r => cs.some(c => c.r === r);
      if (has(1)) t += 1; if (has(13)) t += cs.length >= 2 ? (has(1) ? 0.9 : 0.6) : 0.2; if (has(12)) t += cs.length >= 3 ? 0.35 : 0; });
    const best = bestSuit(hand), long = by[best].length;
    t += Math.max(0, long - 3)*0.85;                     // long trump suit wins extra tricks
    return t;
  }
  function bestSuit(hand){
    let best = 0, score = -1;
    for (let s = 0; s < 4; s++){ const cs = hand.filter(c => c.s === s), sc = cs.length*10 + cs.reduce((a, c) => a + val(c), 0)/10; if (sc > score){ score = sc; best = s; } }
    return best;
  }
  function botBid(hand, B){
    const est = Math.floor(handStrength(hand) + 3.2);     // + what the partner probably brings
    const min = B.high ? B.high.n + 1 : 7;
    if (B.high && team(B.high.seat) === team(B.turn) && est < B.high.n + 2) return 0;   // don't outbid your partner without a good reason
    return est >= min && min <= 13 ? Math.min(est, 13, Math.max(min, Math.min(est, min + 1))) : 0;
  }
  const botTrump = hand => bestSuit(hand);
  // seen: Set of card ids already played this hand
  function botPlay(hand, trick, trump, seat, seen){
    const ok = legal(hand, trick), low = cs => cs.slice().sort((a, b) => val(a) - val(b))[0], high = cs => cs.slice().sort((a, b) => val(b) - val(a))[0];
    const isTop = c => { for (let v = val(c) + 1; v <= 14; v++){ const id = c.s*13 + (v === 14 ? 0 : v - 1); if (!seen.has(id) && !hand.some(h => h.id === id)) return false; } return true; };
    if (!trick.length){
      const winners = ok.filter(c => c.s !== trump && isTop(c));
      if (winners.length) return high(winners);
      const myTrumps = ok.filter(c => c.s === trump);
      if (myTrumps.length >= 4 && isTop(high(myTrumps))) return high(myTrumps);
      const plain = ok.filter(c => c.s !== trump);
      return low(plain.length ? plain : ok);
    }
    const w = winner(trick, trump), cur = trick[w], partnerWins = team(cur.seat) === team(seat);
    const last = trick.length === 3;
    const beats = c => winner(trick.concat([{ seat, card:c }]), trump) === trick.length;
    if (partnerWins && (last || (cur.card.s !== trump && isTop(cur.card)) || cur.card.s === trump)) return lowDiscard(ok, trump, low);
    const winning = ok.filter(beats);
    if (winning.length){
      // win as cheaply as possible; on the last seat any winner will do
      return low(winning);
    }
    return lowDiscard(ok, trump, low);
  }
  function lowDiscard(ok, trump, low){ const plain = ok.filter(c => c.s !== trump); return low(plain.length ? plain : ok); }

  return { val, team, TARGETS, deck, deal, sortHand, newBidding, canBid, bid, legal, isLegal, winner, handScore, gameWinner, handStrength, botBid, botTrump, botPlay };
});
