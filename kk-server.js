// Online Konkan tables. The server deals and keeps everyone's cards, so nobody can see another hand.
// Empty seats are filled by bots; if a player drops out for a while, a bot plays for them until they come back.
const R = require("./konkan-rules.js");

const TURN_MS = 45000, BOT_MS = 900, AWAY_MS = 25000, NEXT_ROUND_MS = 12000;
const BOT_NAMES = ["Zana", "Narin", "Kawa", "Roj", "Dilan", "Ronya", "Ari", "Berfîn"];
const PHRASES = ["biji", "dest", "sabas", "bext", "lez", "ax", "wey", "bas", "😂", "😎", "😮", "😤", "🔥", "❤️"];

module.exports = function makeKonkan({ json, readBody, cleanName, cleanLook }){
  const tables = new Map(), seatOf = new Map();     // code -> table, player id -> table
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--){ const j = Math.random()*(i + 1)|0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const newId = () => Math.random().toString(36).slice(2, 10);
  function newCode(){ let c; do { c = Array.from({ length:4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join(""); } while (tables.has(c)); return c; }
  const teamOf = i => i % 2;

  function makeTable(opts){
    const t = { code:newCode(), public:!!opts.public, mode:["duel", "team"].includes(opts.mode) ? opts.mode : "solo", rules:opts.rules === "classic" ? "classic" : "ours", rounds:[1, 3, 5].includes(+opts.rounds) ? +opts.rounds : 3,
      seats:new Array(opts.mode === "duel" ? 2 : 4).fill(null), hostId:null, phase:"lobby", streams:new Map(), timers:[], G:null, createdAt:Date.now(), autoStartAt:0, lastAct:Date.now() };
    tables.set(t.code, t); return t;
  }
  function seatPlayer(t, name, look, lvl){
    const i = t.seats.findIndex(s => !s); if (i < 0) return null;
    const id = newId(); t.seats[i] = { id, name:cleanName(name), look:cleanLook(look), lvl:Math.max(1, Math.min(999, lvl | 0 || 1)), bot:false, away:false, lastSeen:Date.now() };
    if (!t.hostId) t.hostId = id; seatOf.set(id, t); return id;
  }
  const seatIndex = (t, id) => t.seats.findIndex(s => s && s.id === id);
  function later(t, fn, ms){ t.timers.push(setTimeout(() => { try { fn(); } catch (e){ console.log("konkan:", e.message); } }, ms)); }
  function clearTimers(t){ t.timers.forEach(clearTimeout); t.timers = []; }

  // ---------- what each player is allowed to see ----------
  function view(t, i){
    const G = t.G, s = t.seats;
    const v = { t:"kk", code:t.code, phase:t.phase, mode:t.mode, rules:t.rules, rounds:t.rounds, me:i, host:s[i] && s[i].id === t.hostId, public:t.public, autoStartAt:t.autoStartAt,
      seats:s.map(x => x && { name:x.name, look:x.look, lvl:x.lvl, bot:x.bot, away:x.away }) };
    if (G){
      Object.assign(v, { round:G.round, turn:G.turn, tphase:G.tphase, turnEndsAt:G.turnEndsAt, stock:G.stock.length, top:G.pile[G.pile.length - 1] || null,
        melds:G.melds.map(m => ({ id:m.id, owner:m.owner, type:m.type, cards:m.cards })),
        players:G.players.map(p => ({ count:p.hand.length, opened:p.opened, total:p.total })),
        hand:i >= 0 ? G.players[i].hand : [], pending:i >= 0 ? G.players[i].pending : [], mustUse:i >= 0 && G.mustUse && G.turn === i ? G.mustUse.id : null,
        lastDrawn:i === G.turn ? G.lastDrawn : null, result:G.result || null, note:G.note || "" });
    }
    return v;
  }
  function push(t){
    for (const [id, res] of t.streams){ const i = seatIndex(t, id); res.write("data: " + JSON.stringify({ ...view(t, i), now:Date.now() }) + "\n\n"); }
  }
  function say(t, i, k){ const line = "data: " + JSON.stringify({ t:"say", seat:i, k }) + "\n\n"; for (const res of t.streams.values()) res.write(line); }

  // ---------- the game ----------
  function start(t){
    if (t.phase !== "lobby") return;
    clearTimers(t);
    const used = new Set(t.seats.filter(Boolean).map(s => s.name));
    const pool = shuffle(BOT_NAMES.filter(n => !used.has(n)));
    t.seats = t.seats.map(s => s || { id:"bot-" + newId(), name:pool.pop() || "Bot", look:null, bot:true, real:false, away:false });
    t.G = { round:0, dealer:Math.random()*t.seats.length|0, players:t.seats.map(() => ({ total:0, hand:[], opened:false, pending:[] })) };
    t.phase = "play"; newRound(t);
  }
  function newRound(t){
    const G = t.G; G.round++; G.melds = []; G.result = null; G.mustUse = null; G.note = "";
    G.stock = R.newDeck(shuffle, R.rulesOf(t.rules)); G.pile = [];
    G.players.forEach(p => { p.hand = []; p.opened = false; p.pending = []; });
    for (let k = 0; k < 14; k++) G.players.forEach(p => p.hand.push(G.stock.pop()));
    G.dealer = (G.dealer + 1) % t.seats.length; G.turn = G.dealer; G.players[G.turn].hand.push(G.stock.pop());
    t.phase = "play"; beginTurn(t, "play");
  }
  function beginTurn(t, tphase){
    const G = t.G; G.tphase = tphase; G.lastDrawn = null; G.tl = { openedNow:false, added:false, melds:[] }; G.turnEndsAt = Date.now() + TURN_MS; t.lastAct = Date.now();
    clearTimers(t); push(t);
    const s = t.seats[G.turn];
    if (s.bot || s.away) later(t, () => botPlay(t), BOT_MS + Math.random()*500);
    else later(t, () => autoPlay(t, G.turn), TURN_MS + 300);
  }
  function drawStock(t, p){
    const G = t.G;
    if (!G.stock.length){ const top = G.pile.pop(); G.stock = shuffle(G.pile); G.pile = top ? [top] : []; if (!G.stock.length) return null; }
    const c = G.stock.pop(); p.hand.push(c); G.lastDrawn = c.id; return c;
  }
  const remove = (p, cards) => { const ids = new Set(cards.map(c => c.id)); p.hand = p.hand.filter(c => !ids.has(c.id)); };
  function endTurn(t){
    const G = t.G, i = G.turn;
    if (!G.players[i].hand.length) return endRound(t, i);
    G.turn = (i + 1) % t.seats.length; beginTurn(t, "draw");
  }
  function endRound(t, winner){
    clearTimers(t);
    const G = t.G, rules = R.rulesOf(t.rules), kind = winner >= 0 ? R.winKind(rules, G.tl) : "normal";
    const pts = R.roundScores(rules, G.players, winner, t.mode === "team", kind);
    const rows = G.players.map((p, i) => { p.total += pts[i]; return { pts:pts[i], total:p.total, opened:p.opened }; });
    const last = G.round >= t.rounds;
    const oneGo = winner >= 0 && G.tl.openedNow && !G.tl.added;
    G.result = { winner, rows, last, kind, oneGo, concanShape:oneGo && R.isConcan(G.tl.melds), concanWin:kind === "concan" && last ? winner : -1, nextAt:last ? 0 : Date.now() + NEXT_ROUND_MS };
    t.phase = last ? "end" : "roundEnd"; push(t);
    if (winner >= 0) t.seats.forEach((s, i) => { if (s.bot && i !== winner && Math.random() < 0.4) later(t, () => say(t, i, ["biji", "dest", "ax", "bas"][Math.random()*4|0]), 500 + Math.random()*900); });
    if (!last) later(t, () => newRound(t), NEXT_ROUND_MS);
  }
  // out of time: draw from the pile and throw the least useful card
  function autoPlay(t, i){
    const G = t.G; if (!G || G.turn !== i || t.phase !== "play") return;
    const p = G.players[i];
    if (G.mustUse){ remove(p, [G.mustUse]); G.pile.push(G.mustUse); G.mustUse = null; G.tphase = "draw"; }
    if (p.pending.length){ p.pending.forEach(m => p.hand.push(...m.cards)); p.pending = []; }
    if (G.tphase === "draw" && !drawStock(t, p)) return endRound(t, -1);
    const c = R.worstCard(p.hand); remove(p, [c]); G.pile.push(c); endTurn(t);
  }
  function botPlay(t){
    const G = t.G; if (!G || t.phase !== "play") return;
    const i = G.turn, p = G.players[i];
    if (G.tphase === "draw"){
      const top = G.pile[G.pile.length - 1];
      if (R.botTakesDiscard(p.hand, p.opened, top, G.melds, R.rulesOf(t.rules))){ G.pile.pop(); p.hand.push(top); G.note = "take:" + i + ":" + R.cardName(top); }
      else if (!drawStock(t, p)) return endRound(t, -1);
      G.tphase = "play";
    }
    const bm = R.bestMelds(p.hand, true);
    if (bm.melds.length && (p.opened || bm.value >= 51)){
      if (!p.opened){ G.note = "open:" + i + ":" + bm.value; G.tl.openedNow = true; }
      p.opened = true;
      bm.melds.forEach(cards => { const a = R.analyse(cards); remove(p, cards); G.tl.melds.push(a.cards); G.melds.push({ id:Math.random(), owner:i, type:a.type, cards:a.cards, value:a.value }); });
    }
    if (p.opened){
      let added = true;
      while (added && p.hand.length > 1){
        added = false;
        for (const c of p.hand.slice()){
          if (c.j && p.hand.length > 2) continue;
          const m = G.melds.find(m => R.fitsMeld(m, c));
          if (m){ R.addToMeld(m, [c]); remove(p, [c]); added = true; G.tl.added = true; break; }
        }
      }
    }
    if (!p.hand.length) return endRound(t, i);
    const c = R.worstCard(p.hand); remove(p, [c]); G.pile.push(c);
    endTurn(t);
  }

  // ---------- what a player can do ----------
  function act(t, i, b){
    const G = t.G; if (!G || t.phase !== "play" || G.turn !== i) return "notYourTurn";
    const p = G.players[i], byIds = ids => (ids || []).map(id => p.hand.find(c => c.id === id)).filter(Boolean);
    switch (b.a){
      case "draw":
        if (G.tphase !== "draw") return "no";
        if (!drawStock(t, p)) return endRound(t, -1);
        G.tphase = "play"; break;
      case "take": {
        if (G.tphase !== "draw" || !G.pile.length) return "no";
        const c = G.pile.pop(); p.hand.push(c); G.mustUse = c; G.lastDrawn = c.id; G.tphase = "play"; break;
      }
      case "undo":
        if (!G.mustUse || p.pending.length) return "no";
        remove(p, [G.mustUse]); G.pile.push(G.mustUse); G.mustUse = null; G.tphase = "draw"; break;
      case "lay": {
        if (G.tphase !== "play") return "no";
        const cards = byIds(b.cards); if (cards.length !== (b.cards || []).length) return "no";
        const a = R.analyse(cards); if (!a) return "notMeld";
        remove(p, cards);
        if (p.opened){ G.melds.push({ id:Math.random(), owner:i, type:a.type, cards:a.cards, value:a.value }); G.tl.melds.push(a.cards); if (G.mustUse && (cards.includes(G.mustUse) || t.rules === "classic")) G.mustUse = null; }
        else p.pending.push({ type:a.type, cards:a.cards, value:a.value });
        break;
      }
      case "open": {
        const v = p.pending.reduce((s, m) => s + m.value, 0); if (v < 51) return "needOpen";
        p.pending.forEach(m => { G.melds.push({ id:Math.random(), owner:i, type:m.type, cards:m.cards, value:m.value }); G.tl.melds.push(m.cards); if (G.mustUse && (m.cards.includes(G.mustUse) || t.rules === "classic")) G.mustUse = null; });
        p.pending = []; p.opened = true; G.tl.openedNow = true; G.note = "open:" + i + ":" + v; break;
      }
      case "cancel": p.pending.forEach(m => p.hand.push(...m.cards)); p.pending = []; break;
      case "add": {
        if (!p.opened) return "needOpen";
        const cards = byIds(b.cards), m = G.melds.find(x => String(x.id) === String(b.meld));
        if (!m || !cards.length) return "no";
        const r = R.addToMeld(m, cards); if (!r) return "cantAdd";
        remove(p, cards); if (r !== true) p.hand.push(r); G.tl.added = true;
        if (G.mustUse && cards.includes(G.mustUse) && t.rules !== "classic") G.mustUse = null;
        break;
      }
      case "discard": {
        const [c] = byIds(b.cards); if (!c || (b.cards || []).length !== 1 || G.tphase !== "play") return "no";
        if (G.mustUse) return "mustUse";
        if (p.pending.length){ p.pending.forEach(m => p.hand.push(...m.cards)); p.pending = []; }
        remove(p, [c]); G.pile.push(c); endTurn(t); return null;
      }
      default: return "no";
    }
    if (!p.hand.length) return endRound(t, i), null;
    push(t); return null;
  }

  // ---------- leaving, dropping out, coming back ----------
  function leave(t, id){
    const i = seatIndex(t, id); if (i < 0) return;
    seatOf.delete(id); const res = t.streams.get(id); if (res) res.end(); t.streams.delete(id);
    if (t.phase === "lobby") t.seats[i] = null; else Object.assign(t.seats[i], { bot:true, away:false, id:"bot-" + newId(), name:t.seats[i].name });
    if (t.hostId === id){ const h = t.seats.find(s => s && !s.bot); t.hostId = h ? h.id : null; }
    if (!t.seats.some(s => s && !s.bot)){ clearTimers(t); tables.delete(t.code); return; }
    if (t.G && t.phase === "play" && t.G.turn === i) beginTurn(t, t.G.tphase); else push(t);
  }
  setInterval(() => {
    const now = Date.now();
    for (const t of tables.values()){
      t.seats.forEach((s, i) => {
        if (!s || s.bot) return;
        const live = t.streams.has(s.id);
        if (!live && !s.away && now - s.lastSeen > AWAY_MS && t.phase !== "lobby"){ s.away = true; if (t.G && t.G.turn === i && t.phase === "play") beginTurn(t, t.G.tphase); else push(t); }
        if (!live && now - s.lastSeen > 10*60*1000) leave(t, s.id);
      });
      if (t.phase === "lobby" && t.autoStartAt && now >= t.autoStartAt) start(t);
      if (now - t.lastAct > 2*60*60*1000){ clearTimers(t); tables.delete(t.code); }
    }
  }, 1000);

  // ---------- requests ----------
  const handle = async function(req, res, url){
    if (!url.pathname.startsWith("/kk/")) return false;
    if (url.pathname === "/kk/events"){
      const id = url.searchParams.get("id"), t = seatOf.get(id); const i = t ? seatIndex(t, id) : -1;
      if (i < 0){ res.writeHead(404); res.end(); return true; }
      res.writeHead(200, { "Content-Type":"text/event-stream", "Cache-Control":"no-cache, no-transform", "Connection":"keep-alive", "X-Accel-Buffering":"no" });
      res.write("retry: 2000\n\n");
      const old = t.streams.get(id); if (old && old !== res) old.end();
      t.streams.set(id, res); const s = t.seats[i]; s.lastSeen = Date.now();
      if (s.away){ s.away = false; }
      push(t);
      const ping = setInterval(() => res.write(": ping\n\n"), 15000);
      req.on("close", () => { clearInterval(ping); if (t.streams.get(id) === res){ t.streams.delete(id); const s2 = t.seats[seatIndex(t, id)]; if (s2) s2.lastSeen = Date.now(); } });
      return true;
    }
    if (url.pathname === "/kk/online"){
      let players = 0, live = 0;
      for (const t of tables.values()){ if (t.streams.size){ players += t.streams.size; live++; } }
      return json(res, { players, tables:live }), true;
    }
    if (req.method !== "POST"){ res.writeHead(405); res.end(); return true; }
    const b = await readBody(req);
    if (url.pathname === "/kk/create"){
      if (tables.size > 300) return json(res, { error:"busy" }, 503), true;
      const t = makeTable({ mode:b.mode, rules:b.rules, rounds:b.rounds }); const id = seatPlayer(t, b.name, b.look, b.lvl);
      return json(res, { id, code:t.code }), true;
    }
    if (url.pathname === "/kk/join"){
      const t = tables.get(String(b.code || "").toUpperCase());
      if (!t) return json(res, { error:"noroom" }), true;
      if (b.id && seatIndex(t, b.id) >= 0) return json(res, { id:b.id, code:t.code }), true;       // coming back
      if (t.phase !== "lobby"){
        // take over a seat a bot is keeping warm for someone who left
        const i = t.seats.findIndex(s => s && s.bot && s.real !== false);
        if (i < 0) return json(res, { error:"full" }), true;
        const id = newId(); Object.assign(t.seats[i], { id, name:cleanName(b.name), look:cleanLook(b.look), bot:false, away:false, lastSeen:Date.now() }); seatOf.set(id, t); push(t);
        return json(res, { id, code:t.code }), true;
      }
      const id = seatPlayer(t, b.name, b.look, b.lvl); if (!id) return json(res, { error:"full" }), true;
      if (t.seats.every(Boolean) && t.public) start(t); else push(t);
      return json(res, { id, code:t.code }), true;
    }
    if (url.pathname === "/kk/quick"){
      // join a public table that is still filling up, or open one that starts by itself in 20 seconds
      let t = [...tables.values()].find(x => x.public && x.phase === "lobby" && x.seats.some(s => !s) && x.mode === (["duel", "team"].includes(b.mode) ? b.mode : "solo") && x.rules === (b.rules === "classic" ? "classic" : "ours"));
      if (!t){ t = makeTable({ public:true, mode:b.mode, rules:b.rules, rounds:3 }); t.autoStartAt = Date.now() + 20000; }
      const id = seatPlayer(t, b.name, b.look, b.lvl);
      if (t.seats.every(Boolean)) start(t); else push(t);
      return json(res, { id, code:t.code }), true;
    }
    const t = seatOf.get(b.id), i = t ? seatIndex(t, b.id) : -1;
    if (i < 0) return json(res, { error:"gone" }), true;
    t.seats[i].lastSeen = Date.now();
    if (url.pathname === "/kk/act"){ const e = act(t, i, b); return json(res, e ? { error:e } : { ok:1 }), true; }
    if (url.pathname === "/kk/say"){ if (PHRASES.includes(b.k)) say(t, i, b.k); return json(res, { ok:1 }), true; }
    if (url.pathname === "/kk/start"){ if (t.hostId === b.id) start(t); return json(res, { ok:1 }), true; }
    if (url.pathname === "/kk/settings"){
      if (t.hostId === b.id && t.phase === "lobby"){ if (b.mode && (b.mode === "duel") === (t.mode === "duel")) t.mode = b.mode === "team" ? "team" : b.mode === "duel" ? "duel" : "solo"; if (b.rules) t.rules = b.rules === "classic" ? "classic" : "ours"; if ([1, 3, 5].includes(+b.rounds)) t.rounds = +b.rounds; push(t); }
      return json(res, { ok:1 }), true;
    }
    if (url.pathname === "/kk/again"){
      if (t.hostId === b.id && t.phase === "end"){ t.phase = "lobby"; t.G = null; t.seats = t.seats.map(s => s && !s.bot ? s : null); start(t); }
      return json(res, { ok:1 }), true;
    }
    if (url.pathname === "/kk/leave"){ leave(t, b.id); return json(res, { ok:1 }), true; }
    return json(res, { error:"?" }, 404), true;
  };
  handle.online = () => { let n = 0; for (const t of tables.values()) n += t.streams.size; return n; };
  return handle;
};
