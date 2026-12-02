// Run: node tests/tarneeb.test.js
const assert = require("assert");
const T = require("../games/tarneeb-rules.js");
let n = 0; const test = (name, fn) => { fn(); n++; console.log("  ✓ " + name); };
const seeded = s => a => { for (let i = a.length - 1; i > 0; i--){ s = (s*16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const C = (r, s) => ({ id:s*13 + r - 1, r, s });   // s: 0 ♠ 1 ♥ 2 ♦ 3 ♣

test("deal: 4 hands of 13, every card once", () => {
  const h = T.deal(seeded(1)); assert.deepStrictEqual(h.map(x => x.length), [13, 13, 13, 13]);
  assert.strictEqual(new Set(h.flat().map(c => c.id)).size, 52);
});
test("hands are sorted by suit, high to low", () => {
  const h = T.sortHand([C(2, 1), C(1, 0), C(13, 1), C(5, 0)]);
  assert.deepStrictEqual(h.map(c => [c.r, c.s]), [[1, 0], [5, 0], [13, 1], [2, 1]]);
  assert.strictEqual(T.sortHand([C(2, 1), C(1, 0)], 1)[0].s, 1, "trump suit first");
});
test("bidding: 7–13 only, must go higher, passers are out, ends when three pass", () => {
  const B = T.newBidding(3);                 // dealer 3 → seat 0 starts
  assert.strictEqual(B.turn, 0);
  assert.strictEqual(T.bid(B, 1, 7), false, "not your turn");
  assert.strictEqual(T.bid(B, 0, 6), false, "below 7");
  assert.ok(T.bid(B, 0, 7)); assert.strictEqual(B.turn, 1);
  assert.strictEqual(T.bid(B, 1, 7), false, "must be higher");
  assert.ok(T.bid(B, 1, 0)); assert.ok(T.bid(B, 2, 8)); assert.ok(T.bid(B, 3, 0));
  assert.strictEqual(B.turn, 0, "seat 1 and 3 passed, back to 0");
  assert.ok(T.bid(B, 0, 0));
  assert.ok(B.done); assert.deepStrictEqual(B.high, { seat:2, n:8 });
});
test("bidding: 13 ends the bidding at once; all pass = redeal", () => {
  const B = T.newBidding(0); T.bid(B, 1, 13); assert.ok(B.done); assert.strictEqual(B.high.n, 13);
  const A = T.newBidding(0); [1, 2, 3, 0].forEach(s => T.bid(A, s, 0)); assert.ok(A.done && A.allPass && !A.high);
});
test("must follow suit when you can", () => {
  const hand = [C(2, 1), C(9, 0), C(1, 3)], trick = [{ seat:0, card:C(5, 1) }];
  assert.deepStrictEqual(T.legal(hand, trick).map(c => c.id), [C(2, 1).id]);
  assert.strictEqual(T.isLegal(hand, trick, C(9, 0)), false);
  assert.strictEqual(T.legal([C(9, 0), C(1, 3)], trick).length, 2, "void: anything goes");
});
test("trick winner: highest of suit led, trump beats it, ace is high", () => {
  const t = (cards) => cards.map((c, i) => ({ seat:i, card:c }));
  assert.strictEqual(T.winner(t([C(5, 1), C(13, 1), C(1, 1), C(2, 1)]), 0), 2);
  assert.strictEqual(T.winner(t([C(5, 1), C(1, 0), C(2, 3), C(9, 1)]), 3), 2, "low trump wins");
  assert.strictEqual(T.winner(t([C(5, 1), C(1, 0), C(2, 3), C(3, 3)]), 3), 3, "higher trump wins");
  assert.strictEqual(T.winner(t([C(5, 1), C(1, 0), C(2, 2)]), 3), 0, "off-suit non-trump never wins");
});
test("scoring follows Jawaker's numbers", () => {
  assert.deepStrictEqual(T.handScore({ seat:0, n:8 }, [9, 4]).pts, [9, 0], "made: tricks taken, other team nothing");
  assert.deepStrictEqual(T.handScore({ seat:1, n:9 }, [6, 7]).pts, [6, -9], "failed: minus the bid, defenders score their tricks");
  assert.deepStrictEqual(T.handScore({ seat:0, n:10 }, [13, 0]).pts, [16, 0], "all 13 without bidding 13 = 16");
  assert.deepStrictEqual(T.handScore({ seat:2, n:13 }, [13, 0]).pts, [26, 0], "bid 13 and made = 26");
  assert.deepStrictEqual(T.handScore({ seat:3, n:13 }, [1, 12]).pts, [1, -16], "bid 13 failed = −16");
  assert.deepStrictEqual(T.handScore({ seat:1, n:7 }, [13, 0]).pts, [16, -7], "defenders take all 13 = 16");
});
test("game end: first to the target, ties play on", () => {
  assert.strictEqual(T.gameWinner([40, 12], 41), -1);
  assert.strictEqual(T.gameWinner([42, 12], 41), 0);
  assert.strictEqual(T.gameWinner([45, 47], 41), 1);
  assert.strictEqual(T.gameWinner([41, 41], 41), -1);
});
test("1,000 bot hands: always legal, 13 tricks, scores add up", () => {
  for (let g = 1; g <= 1000; g++){
    const sh = seeded(g), hands = T.deal(sh), dealer = g % 4;
    const B = T.newBidding(dealer);
    while (!B.done){ const s = B.turn; assert.ok(T.bid(B, s, T.botBid(hands[s], B)), "bot bid allowed"); }
    if (B.allPass) continue;
    const trump = T.botTrump(hands[B.high.seat]); let lead = B.high.seat; const tricks = [0, 0], seen = new Set();
    for (let k = 0; k < 13; k++){
      const trick = [];
      for (let j = 0; j < 4; j++){
        const s = (lead + j) % 4, c = T.botPlay(hands[s], trick, trump, s, seen);
        assert.ok(T.isLegal(hands[s], trick, c), "bot played a legal card");
        hands[s] = hands[s].filter(x => x.id !== c.id); trick.push({ seat:s, card:c });
      }
      trick.forEach(p => seen.add(p.card.id));
      lead = trick[T.winner(trick, trump)].seat; tricks[T.team(lead)]++;
    }
    assert.strictEqual(tricks[0] + tricks[1], 13);
    assert.ok(hands.every(h => !h.length));
    T.handScore(B.high, tricks);
  }
});
test("bots bid sensibly: strong hands bid, weak hands pass", () => {
  const strong = [1, 13, 12, 11, 10, 9].map(r => C(r, 0)).concat([C(1, 1), C(13, 1), C(1, 2), C(13, 2), C(1, 3), C(2, 3), C(3, 3)]);
  const weak = [2, 3, 4].map(r => C(r, 0)).concat([2, 3, 4].map(r => C(r, 1)), [2, 3, 4].map(r => C(r, 2)), [2, 3, 4, 5].map(r => C(r, 3)));
  assert.ok(T.botBid(strong, T.newBidding(3)) >= 7, "opens");
  const B = T.newBidding(3); T.bid(B, 0, 9);              // an opponent (seat 0) bid 9; seat 1 has the strong hand
  assert.ok(T.botBid(strong, B) > 9, "outbids an opponent's 9");
  assert.strictEqual(T.botBid(weak, T.newBidding(3)), 0);
  assert.strictEqual(T.botTrump(strong), 0);
});
console.log(`Tarneeb: ${n} tests passed`);
