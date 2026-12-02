// PASRA RULES – shared by the browser (solo games) and the server (online tables), like konkan-rules.js.
(function(root, make){ if (typeof module === "object" && module.exports) module.exports = make(); else root.PASRA = make(); })(typeof self !== "undefined" ? self : this, function(){
  // points a card is worth at the end of a round: Aces and Jacks 1, 2♣ 2, 10♦ 3 (suits: 0 ♠, 1 ♥, 2 ♦, 3 ♣)
  const pts = c => (c.r === 1 || c.r === 11 ? 1 : 0) + (c.r === 2 && c.s === 3 ? 2 : 0) + (c.r === 10 && c.s === 2 ? 3 : 0);
  function deck52(shuffle){ const d = []; for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) d.push({ id:s*13 + r - 1, r, s }); return shuffle(d); }

  // a new round: three cards face down, the fourth face up (never a Jack), four cards each
  function newRound(G, shuffle){
    G.deck = deck52(shuffle); G.pile = []; G.lastTake = -1; G.seen = new Array(14).fill(0);
    G.players.forEach(p => { p.hand = []; p.took = []; p.pasra = 0; });
    for (let i = 0; i < 3; i++) G.pile.push(Object.assign(G.deck.pop(), { down:true }));
    let up = G.deck.findIndex((c, i) => i >= G.deck.length - 20 && c.r !== 11); if (up < 0) up = G.deck.findIndex(c => c.r !== 11);
    const top = G.deck.splice(up, 1)[0]; G.pile.push(top); G.seen[top.r]++;
  }
  function dealHands(G){ for (let k = 0; k < 4; k++) G.players.forEach(p => { if (G.deck.length) p.hand.push(G.deck.pop()); }); }

  // the card just played is on top of the pile: does it take the pile? → -1 no, otherwise the Pasra bonus (0, 10 or 20)
  function takes(pile){
    const card = pile[pile.length - 1], top = pile[pile.length - 2];
    if (!top || !(top.r === card.r || card.r === 11)) return -1;
    const single = pile.length === 2 && !top.down;
    return single && top.r === card.r ? (card.r === 11 ? 20 : 10) : 0;
  }
  // whoever takes gets the pile; face-down cards are turned over (and counted as seen)
  function takePile(G, pi, bonus){
    G.pile.forEach(c => { if (c.down){ c.down = false; G.seen[c.r]++; } });
    const p = G.players[pi]; p.took.push(...G.pile); p.pasra += bonus; G.pile = []; G.lastTake = pi;
  }

  // a sensible bot: take when it can (Pasra first), keep Jacks for big piles, otherwise throw the safest card
  function choose(hand, pile, seen, deckLeft){
    const top = pile[pile.length - 1], n = pile.length;
    const pileVal = pile.reduce((s, c) => s + (c.down ? 0.4 : pts(c)) + 0.25, 0);
    if (top){
      const match = hand.filter(c => c.r === top.r && c.r !== 11);
      if (match.length) return match.sort((a, b) => pts(a) - pts(b))[0];
      const jack = hand.find(c => c.r === 11);
      if (top.r === 11 && jack) return jack;
      if (jack && (pileVal >= 2.5 || n >= 5 || (!deckLeft && hand.length <= 2))) return jack;
    }
    const unseen = c => Math.max(0, 4 - seen[c.r] - hand.filter(x => x.r === c.r).length);
    const risk = c => c.r === 11 ? 99 : unseen(c)*(n ? 0.6 + pileVal*0.4 : 2.5) + pts(c)*1.5;
    return hand.slice().sort((a, b) => risk(a) - risk(b))[0];
  }

  // end of a round: last cards go to whoever took last, then count points (2 players)
  function score(G){
    if (G.pile.length && G.lastTake >= 0){ G.pile.forEach(c => c.down = false); G.players[G.lastTake].took.push(...G.pile); G.pile = []; }
    const P = G.players, n = P.map(p => p.took.length);
    return P.map((p, i) => { const card = p.took.reduce((s, c) => s + pts(c), 0), most = n[i] > n[1 - i] ? 3 : 0;
      const r = card + most + p.pasra; p.score += r; return { card, most, pasra:p.pasra, r, n:n[i] }; });
  }
  return { pts, deck52, newRound, dealHands, takes, takePile, choose, score };
});
