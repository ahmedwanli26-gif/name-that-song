// Run: node tests/trix.test.js
const assert = require("assert");
const X = require("../games/trix-rules.js");
let n = 0; const test = (name, fn) => { fn(); n++; console.log("  ✓ " + name); };
const seeded = s => a => { for (let i = a.length - 1; i > 0; i--){ s = (s*16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const C = (r, s) => ({ id:s*13 + r - 1, r, s });

// play one whole contract with bots; returns points per seat
function playContract(contract, hands, owner, doubled = {}){
  hands = hands.map(h => h.slice());
  if (contract === "trix"){
    const L = X.newLayout(), order = []; let s = owner, guard = 0;
    while (order.length < 4 && guard++ < 1000){
      if (!hands[s].length){ s = (s + 1) % 4; continue; }
      const c = X.botTrix(hands[s], L);
      if (c){ assert.ok(X.place(L, c)); hands[s] = hands[s].filter(x => x.id !== c.id); if (!hands[s].length) order.push(s); }
      else assert.strictEqual(X.layoutLegal(hands[s], L).length, 0, "only pass with nothing to play");
      s = (s + 1) % 4;
    }
    assert.strictEqual(order.length, 4, "everyone finished");
    return X.trixPoints(order);
  }
  const won = [[], [], [], []], nT = [0, 0, 0, 0], seen = new Set(); let lead = owner, tricks = 0;
  while (!X.finished(contract, won.flat(), tricks)){
    const trick = [];
    for (let j = 0; j < 4; j++){ const s = (lead + j) % 4, c = X.botPlay(hands[s], trick, contract, seen);
      assert.ok(X.isLegal(hands[s], trick, c), "legal"); hands[s] = hands[s].filter(x => x.id !== c.id); trick.push({ seat:s, card:c }); }
    const w = trick[X.winner(trick)].seat; trick.forEach(p => { won[w].push(p.card); seen.add(p.card.id); }); nT[w]++; tricks++; lead = w;
  }
  return X.scoreTricks(contract, won, nT, doubled);
}
const sum = a => a.reduce((x, y) => x + y, 0);

test("deal 13 each; the 7♥ holder owns the first kingdom", () => {
  const h = X.deal(seeded(4)); assert.deepStrictEqual(h.map(x => x.length), [13, 13, 13, 13]);
  const o = X.firstOwner(h); assert.ok(h[o].some(c => c.s === 1 && c.r === 7));
});
test("follow suit; highest of the suit led wins (no trumps)", () => {
  assert.deepStrictEqual(X.legal([C(2, 1), C(9, 0)], [{ seat:0, card:C(5, 1) }]).map(c => c.id), [C(2, 1).id]);
  assert.strictEqual(X.winner([{ seat:0, card:C(5, 1) }, { seat:1, card:C(1, 0) }, { seat:2, card:C(13, 1) }, { seat:3, card:C(1, 1) }]), 3);
});
test("contracts end early when the penalty cards are gone", () => {
  assert.ok(X.finished("king", [C(13, 1)], 1));
  assert.ok(!X.finished("queens", [C(12, 0), C(12, 1), C(12, 2)], 3));
  assert.ok(X.finished("queens", [C(12, 0), C(12, 1), C(12, 2), C(12, 3)], 4));
  assert.ok(!X.finished("slaps", [], 12) && X.finished("slaps", [], 13));
});
test("Jawaker points: K♥ −75, queens −25, diamonds −10, tricks −15", () => {
  const won = [[C(13, 1)], [C(12, 0), C(12, 2)], [C(5, 2), C(6, 2)], []];
  assert.deepStrictEqual(X.scoreTricks("king", won, [1, 0, 0, 0]), [-75, 0, 0, 0]);
  assert.deepStrictEqual(X.scoreTricks("queens", won, [0, 0, 0, 0]), [0, -50, 0, 0]);
  assert.deepStrictEqual(X.scoreTricks("diamonds", won, [0, 0, 0, 0]), [0, -10, -20, 0]);
  assert.deepStrictEqual(X.scoreTricks("slaps", won, [3, 4, 6, 0]), [-45, -60, -90, 0]);
});
test("doubling: taker loses double, doubler gains; doubling your own taken card costs double", () => {
  assert.deepStrictEqual(X.scoreTricks("king", [[C(13, 1)], [], [], []], [1, 0, 0, 0], { [C(13, 1).id]:2 }), [-150, 0, 75, 0]);
  assert.deepStrictEqual(X.scoreTricks("king", [[], [], [C(13, 1)], []], [0, 0, 1, 0], { [C(13, 1).id]:2 }), [0, 0, -150, 0]);
  assert.deepStrictEqual(X.scoreTricks("queens", [[], [C(12, 3)], [], []], [0, 1, 0, 0], { [C(12, 3).id]:0 }), [25, -50, 0, 0]);
  assert.deepStrictEqual(X.doublable("king", [C(13, 1), C(12, 0)]).length, 1);
  assert.deepStrictEqual(X.doublable("diamonds", [C(13, 1), C(12, 0)]).length, 0);
});
test("Trix layout: Jack first, then neighbours up to the Ace and down to the 2", () => {
  const L = X.newLayout();
  assert.ok(!X.canPlace(L, C(10, 0)), "nothing before the Jack");
  assert.ok(X.place(L, C(11, 0)));
  assert.ok(X.canPlace(L, C(12, 0)) && X.canPlace(L, C(10, 0)) && !X.canPlace(L, C(13, 0)) && !X.canPlace(L, C(9, 0)));
  X.place(L, C(12, 0)); X.place(L, C(13, 0)); assert.ok(X.canPlace(L, C(1, 0)), "Ace on top of the King");
  X.place(L, C(1, 0)); assert.strictEqual(L[0].hi, 14);
  [10, 9, 8, 7, 6, 5, 4, 3, 2].forEach(r => assert.ok(X.place(L, C(r, 0))));
  assert.strictEqual(L[0].lo, 2);
  assert.deepStrictEqual(X.trixPoints([2, 0, 3, 1]), [150, 50, 200, 100]);
});
test("every contract adds up: K −75, Q −100, ♦ −130, tricks −195, Trix +500 (500 deals with bots)", () => {
  for (let g = 1; g <= 500; g++){
    const hands = X.deal(seeded(g)), owner = g % 4;
    assert.strictEqual(sum(playContract("king", hands, owner)), -75);
    assert.strictEqual(sum(playContract("queens", hands, owner)), -100);
    assert.strictEqual(sum(playContract("diamonds", hands, owner)), -130);
    assert.strictEqual(sum(playContract("slaps", hands, owner)), -195);
    assert.strictEqual(sum(playContract("trix", hands, owner)), 500);
  }
});
test("a doubled King of Hearts still costs the table 75 in total (or 150 if the doubler takes it)", () => {
  for (let g = 1; g <= 200; g++){
    const hands = X.deal(seeded(g)), holder = hands.findIndex(h => h.some(X.isKH));
    const s = sum(playContract("king", hands, g % 4, { [X.KH]:holder }));
    assert.ok(s === -75 || s === -150);
  }
});
test("bots choose a contract that is still left", () => {
  const h = X.deal(seeded(9))[0];
  for (let k = 0; k < 5; k++){ const left = X.CONTRACTS.slice(k); assert.ok(left.includes(X.botContract(h, left))); }
});
console.log(`Trix: ${n} tests passed`);
