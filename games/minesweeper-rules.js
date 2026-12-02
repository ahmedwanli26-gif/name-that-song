// MINESWEEPER RULES – pure logic, no screen code, so it can be tested with node (tests/minesweeper.test.js).
// Board: rows × cols cells, `mines` of them hidden. Mines are placed on the first reveal, never on that cell or its neighbours.
(function(root, make){ if (typeof module === "object" && module.exports) module.exports = make(); else root.MINES = make(); })(typeof self !== "undefined" ? self : this, function(){
  const LEVELS = { easy:{ rows:9, cols:9, mines:10 }, medium:{ rows:16, cols:16, mines:40 }, hard:{ rows:30, cols:16, mines:99 } };

  function create(rows, cols, mines){
    mines = Math.max(1, Math.min(mines, rows*cols - 1));
    return { rows, cols, mines, state:"ready", opened:0, flags:0, cells:Array.from({ length:rows*cols }, () => ({ mine:false, n:0, open:false, flag:false })) };
  }
  function neighbours(B, i){
    const r = Math.floor(i / B.cols), c = i % B.cols, out = [];
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++){
      if (!dr && !dc) continue;
      const rr = r + dr, cc = c + dc;
      if (rr >= 0 && rr < B.rows && cc >= 0 && cc < B.cols) out.push(rr*B.cols + cc);
    }
    return out;
  }
  // place the mines: keep the first cell (and, when there is room, its neighbours) safe
  function place(B, safe, rnd = Math.random){
    const total = B.rows*B.cols, keep = new Set([safe]);
    if (total - B.mines >= 9) neighbours(B, safe).forEach(n => keep.add(n));
    const spots = []; for (let i = 0; i < total; i++) if (!keep.has(i)) spots.push(i);
    for (let k = spots.length - 1; k > 0; k--){ const j = Math.floor(rnd()*(k + 1)); [spots[k], spots[j]] = [spots[j], spots[k]]; }
    spots.slice(0, B.mines).forEach(i => B.cells[i].mine = true);
    B.cells.forEach((c, i) => { c.n = neighbours(B, i).filter(n => B.cells[n].mine).length; });
    B.state = "play";
  }
  // open a cell. Returns the list of cells that opened (for animation). Hitting a mine loses; opening every safe cell wins.
  function reveal(B, i, rnd){
    if (B.state === "ready") place(B, i, rnd);
    if (B.state !== "play") return [];
    const c = B.cells[i]; if (!c || c.open || c.flag) return [];
    if (c.mine){ c.open = true; c.boom = true; B.state = "lost"; B.cells.forEach(x => { if (x.mine) x.open = true; }); return [i]; }
    const opened = [], stack = [i];
    while (stack.length){
      const k = stack.pop(), x = B.cells[k];
      if (x.open || x.flag || x.mine) continue;
      x.open = true; B.opened++; opened.push(k);
      if (x.n === 0) neighbours(B, k).forEach(n => { if (!B.cells[n].open) stack.push(n); });
    }
    if (B.opened === B.rows*B.cols - B.mines){ B.state = "won"; B.cells.forEach(x => { if (x.mine && !x.flag){ x.flag = true; B.flags++; } }); }
    return opened;
  }
  function toggleFlag(B, i){
    if (B.state !== "play" && B.state !== "ready") return false;
    const c = B.cells[i]; if (!c || c.open) return false;
    c.flag = !c.flag; B.flags += c.flag ? 1 : -1; return true;
  }
  // tapping an opened number whose flags are all placed opens the rest of its neighbours
  function chord(B, i){
    const c = B.cells[i]; if (B.state !== "play" || !c || !c.open || !c.n) return [];
    const ns = neighbours(B, i);
    if (ns.filter(n => B.cells[n].flag).length !== c.n) return [];
    let out = [];
    for (const n of ns){ if (!B.cells[n].open && !B.cells[n].flag){ out = out.concat(reveal(B, n)); if (B.state === "lost") break; } }
    return out;
  }
  return { LEVELS, create, neighbours, place, reveal, toggleFlag, chord };
});
