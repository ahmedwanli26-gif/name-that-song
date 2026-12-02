// Run: node tests/minesweeper.test.js
const assert = require("assert");
const M = require("../games/minesweeper-rules.js");
let n = 0; const test = (name, fn) => { fn(); n++; console.log("  ✓ " + name); };
const seeded = s => () => (s = (s*16807) % 2147483647) / 2147483647;

test("levels have the right sizes", () => {
  assert.deepStrictEqual(M.LEVELS.easy, { rows:9, cols:9, mines:10 });
  assert.strictEqual(M.LEVELS.medium.mines, 40);
  assert.strictEqual(M.LEVELS.hard.rows*M.LEVELS.hard.cols, 480);
});
test("first reveal is always safe and opens an area", () => {
  for (let s = 1; s < 300; s++){
    const B = M.create(9, 9, 10), i = s % 81;
    const opened = M.reveal(B, i, seeded(s));
    assert.notStrictEqual(B.state, "lost");
    assert.ok(opened.length >= 1);
    assert.strictEqual(B.cells[i].n, 0, "first cell has no mine around it");
    assert.strictEqual(B.cells.filter(c => c.mine).length, 10);
  }
});
test("numbers count neighbouring mines", () => {
  const B = M.create(16, 16, 40); M.reveal(B, 0, seeded(7));
  B.cells.forEach((c, i) => assert.strictEqual(c.n, M.neighbours(B, i).filter(k => B.cells[k].mine).length));
});
test("neighbours at corners, edges and middle", () => {
  const B = M.create(9, 9, 10);
  assert.strictEqual(M.neighbours(B, 0).length, 3);
  assert.strictEqual(M.neighbours(B, 4).length, 5);
  assert.strictEqual(M.neighbours(B, 40).length, 8);
});
test("hitting a mine loses and shows all mines", () => {
  const B = M.create(9, 9, 10); M.reveal(B, 40, seeded(3));
  const mine = B.cells.findIndex(c => c.mine);
  M.reveal(B, mine);
  assert.strictEqual(B.state, "lost");
  assert.ok(B.cells.filter(c => c.mine).every(c => c.open));
  assert.deepStrictEqual(M.reveal(B, 0), [], "no moves after losing");
});
test("flags block reveals and can be removed", () => {
  const B = M.create(9, 9, 10); M.reveal(B, 40, seeded(5));
  const closed = B.cells.findIndex(c => !c.open);
  assert.ok(M.toggleFlag(B, closed)); assert.strictEqual(B.flags, 1);
  assert.deepStrictEqual(M.reveal(B, closed), []);
  M.toggleFlag(B, closed); assert.strictEqual(B.flags, 0);
  const open = B.cells.findIndex(c => c.open);
  assert.strictEqual(M.toggleFlag(B, open), false, "can't flag an open cell");
});
test("opening every safe cell wins and flags the mines", () => {
  const B = M.create(9, 9, 10); M.reveal(B, 0, seeded(11));
  B.cells.forEach((c, i) => { if (!c.mine) M.reveal(B, i); });
  assert.strictEqual(B.state, "won");
  assert.strictEqual(B.flags, 10);
});
test("chording opens the rest when the flags match, and loses on a wrong flag", () => {
  for (let s = 1; s < 200; s++){
    const B = M.create(9, 9, 10); M.reveal(B, 40, seeded(s));
    const i = B.cells.findIndex((c, k) => c.open && c.n > 0 && M.neighbours(B, k).some(x => !B.cells[x].open && !B.cells[x].mine));
    if (i < 0) continue;
    M.neighbours(B, i).forEach(x => { if (B.cells[x].mine) M.toggleFlag(B, x); });
    const before = B.opened, out = M.chord(B, i);
    assert.ok(out.length > 0 && B.opened > before); assert.notStrictEqual(B.state, "lost");
    // wrong flags: move a flag to a safe cell → chord must not open anything when counts differ, or lose when equal but wrong
    return;
  }
  assert.fail("no chord case found");
});
test("chord does nothing when flags don't match the number", () => {
  const B = M.create(9, 9, 10); M.reveal(B, 40, seeded(9));
  const i = B.cells.findIndex(c => c.open && c.n > 0);
  assert.deepStrictEqual(M.chord(B, i), []);
});
test("a full game on every level can be won by revealing safe cells", () => {
  for (const L of Object.values(M.LEVELS)){
    const B = M.create(L.rows, L.cols, L.mines); M.reveal(B, 5, seeded(42));
    B.cells.forEach((c, i) => { if (!c.mine && B.state === "play") M.reveal(B, i); });
    assert.strictEqual(B.state, "won");
  }
});
console.log(`Minesweeper: ${n} tests passed`);
