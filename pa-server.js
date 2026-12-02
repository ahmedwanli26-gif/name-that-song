// Online Pasra tables (1 vs 1). The server deals and keeps both hands, so nobody can see the other's cards.
// An empty seat gets a bot; if a player drops out, a bot plays for them until they come back. Same request style as kk-server.js.
const R = require("./pasra-rules.js");

const TURN_MS = 30000, BOT_MS = 1100, AWAY_MS = 25000, NEXT_ROUND_MS = 12000, TAKE_MS = 650;
const BOT_NAMES = ["Zana", "Narin", "Kawa", "Roj", "Dilan", "Ronya", "Ari", "Berfîn", "Şirîn", "Azad"];
const PHRASES = ["biji", "dest", "sabas", "bext", "lez", "ax", "wey", "bas", "😂", "😎", "😮", "😤", "🔥", "❤️"];
const TARGETS = [51, 101, 151];

module.exports = function makePasra({ json, readBody, cleanName, cleanLook }){
  const tables = new Map(), seatOf = new Map();
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--){ const j = Math.random()*(i + 1)|0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const newId = () => Math.random().toString(36).slice(2, 10);
  function newCode(){ let c; do { c = Array.from({ length:4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join(""); } while (tables.has(c)); return c; }

  function makeTable(opts){
    const t = { code:newCode(), public:!!opts.public, target:TARGETS.includes(+opts.target) ? +opts.target : 101, seats:[null, null], hostId:null, phase:"lobby",
      streams:new Map(), timers:[], G:null, autoStartAt:0, lastAct:Date.now() };
    tables.set(t.code, t); return t;
  }
  function seatPlayer(t, name, look, lvl){
    const i = t.seats.findIndex(s => !s); if (i < 0) return null;
    const id = newId(); t.seats[i] = { id, name:cleanName(name), look:cleanLook(look), lvl:Math.max(1, Math.min(999, lvl | 0 || 1)), bot:false, away:false, lastSeen:Date.now() };
    if (!t.hostId) t.hostId = id; seatOf.set(id, t); return id;
  }
  const seatIndex = (t, id) => t.seats.findIndex(s => s && s.id === id);
  function later(t, fn, ms){ t.timers.push(setTimeout(() => { try { fn(); } catch (e){ console.log("pasra:", e.message); } }, ms)); }
  function clearTimers(t){ t.timers.forEach(clearTimeout); t.timers = []; }

  // ---------- what each player may see (face-down cards get a stand-in id) ----------
  function view(t, i){
    const G = t.G, s = t.seats;
    const v = { t:"pa", code:t.code, phase:t.phase, me:i, host:s[i] && s[i].id === t.hostId, public:t.public, autoStartAt:t.autoStartAt, target:t.target,
      seats:s.map(x => x && { name:x.name, look:x.look, lvl:x.lvl, bot:x.bot, away:x.away }) };
    if (G) Object.assign(v, { round:G.round, turn:G.turn, turnEndsAt:G.turnEndsAt, deck:G.deck.length, busy:G.busy,
      pile:G.pile.map((c, k) => c.down ? { id:100 + k, down:true } : c),
      players:G.players.map(p => ({ count:p.hand.length, took:p.took.length, pasra:p.pasra, score:p.score })),
      hand:i >= 0 ? G.players[i].hand : [], ev:G.ev, dealN:G.dealN, result:G.result || null });
    return v;
  }
  function push(t){ for (const [id, res] of t.streams){ const i = seatIndex(t, id); res.write("data: " + JSON.stringify({ ...view(t, i), now:Date.now() }) + "\n\n"); } }
  function say(t, i, k){ const line = "data: " + JSON.stringify({ t:"say", seat:i, k }) + "\n\n"; for (const res of t.streams.values()) res.write(line); }

  // ---------- the game ----------
  function start(t){
    if (t.phase !== "lobby") return;
    clearTimers(t);
    const used = new Set(t.seats.filter(Boolean).map(s => s.name)), pool = shuffle(BOT_NAMES.filter(n => !used.has(n)));
    t.seats = t.seats.map(s => s || { id:"bot-" + newId(), name:pool.pop() || "Bot", look:null, lvl:3 + (Math.random()*20|0), bot:true, real:false, away:false });
    t.G = { round:0, dealer:Math.random() < 0.5 ? 0 : 1, players:t.seats.map(() => ({ score:0, hand:[], took:[], pasra:0 })), ev:{ n:0 }, dealN:0 };
    newRound(t);
  }
  function newRound(t){
    const G = t.G; G.round++; G.dealer = 1 - G.dealer; G.result = null; G.busy = false;
    R.newRound(G, shuffle); G.turn = 1 - G.dealer; t.phase = "play";
    deal(t);
  }
  function deal(t){ const G = t.G; R.dealHands(G); G.dealN++; beginTurn(t, 900); }
  function beginTurn(t, extra = 0){
    const G = t.G; G.turnEndsAt = Date.now() + TURN_MS + extra; t.lastAct = Date.now();
    clearTimers(t); push(t);
    const s = t.seats[G.turn];
    if (s.bot || s.away) later(t, () => play(t, G.turn, R.choose(G.players[G.turn].hand, G.pile, G.seen, G.deck.length)), BOT_MS + extra + Math.random()*700);
    else later(t, () => play(t, G.turn, R.choose(G.players[G.turn].hand, G.pile, G.seen, G.deck.length)), TURN_MS + extra + 300);
  }
  function play(t, i, card){
    const G = t.G; if (!G || t.phase !== "play" || G.turn !== i || G.busy) return "notYourTurn";
    const p = G.players[i]; card = card && p.hand.find(c => c.id === card.id); if (!card) return "no";
    clearTimers(t);
    p.hand = p.hand.filter(c => c.id !== card.id); G.pile.push(card); G.seen[card.r]++;
    const bonus = R.takes(G.pile);
    G.busy = true; push(t);                       // everyone sees the card land before anything else happens
    if (bonus >= 0) later(t, () => {
      R.takePile(G, i, bonus); G.busy = false; G.ev = { n:G.ev.n + 1, kind:bonus ? "pasra" : "take", seat:i, bonus };
      if (bonus) t.seats.forEach((s, k) => { if (s.bot && Math.random() < 0.5) later(t, () => say(t, k, k === i ? ["biji", "bas"][Math.random()*2|0] : ["ax", "wey"][Math.random()*2|0]), 500 + Math.random()*700); });
      next(t);
    }, TAKE_MS);
    else { G.busy = false; next(t); }
    return null;
  }
  function next(t){
    const G = t.G; G.turn = 1 - G.turn;
    if (G.players.every(p => !p.hand.length)){ if (G.deck.length) return deal(t); return endRound(t); }
    beginTurn(t);
  }
  function endRound(t){
    clearTimers(t);
    const G = t.G, rows = R.score(G), P = G.players;
    const over = P.some(p => p.score >= t.target) && P[0].score !== P[1].score;
    G.result = { rows, scores:P.map(p => p.score), lastTake:G.lastTake, over, winner:over ? (P[0].score > P[1].score ? 0 : 1) : -1, nextAt:over ? 0 : Date.now() + NEXT_ROUND_MS };
    t.phase = over ? "end" : "roundEnd"; push(t);
    if (!over) later(t, () => newRound(t), NEXT_ROUND_MS);
  }

  // ---------- leaving, dropping out, coming back ----------
  function leave(t, id){
    const i = seatIndex(t, id); if (i < 0) return;
    seatOf.delete(id); const res = t.streams.get(id); if (res) res.end(); t.streams.delete(id);
    if (t.phase === "lobby") t.seats[i] = null; else Object.assign(t.seats[i], { bot:true, away:false, id:"bot-" + newId() });
    if (t.hostId === id){ const h = t.seats.find(s => s && !s.bot); t.hostId = h ? h.id : null; }
    if (!t.seats.some(s => s && !s.bot)){ clearTimers(t); tables.delete(t.code); return; }
    if (t.G && t.phase === "play" && t.G.turn === i && !t.G.busy) beginTurn(t); else push(t);
  }
  setInterval(() => {
    const now = Date.now();
    for (const t of tables.values()){
      t.seats.forEach((s, i) => {
        if (!s || s.bot) return;
        const live = t.streams.has(s.id);
        if (!live && !s.away && now - s.lastSeen > AWAY_MS && t.phase !== "lobby"){ s.away = true; if (t.G && t.G.turn === i && t.phase === "play" && !t.G.busy) beginTurn(t); else push(t); }
        if (!live && now - s.lastSeen > 10*60*1000) leave(t, s.id);
      });
      if (t.phase === "lobby" && t.autoStartAt && now >= t.autoStartAt) start(t);
      if (now - t.lastAct > 2*60*60*1000){ clearTimers(t); tables.delete(t.code); }
    }
  }, 1000);

  // ---------- requests ----------
  const handle = async function(req, res, url){
    if (!url.pathname.startsWith("/pa/")) return false;
    if (url.pathname === "/pa/events"){
      const id = url.searchParams.get("id"), t = seatOf.get(id), i = t ? seatIndex(t, id) : -1;
      if (i < 0){ res.writeHead(404); res.end(); return true; }
      res.writeHead(200, { "Content-Type":"text/event-stream", "Cache-Control":"no-cache, no-transform", "Connection":"keep-alive", "X-Accel-Buffering":"no" });
      res.write("retry: 2000\n\n");
      const old = t.streams.get(id); if (old && old !== res) old.end();
      t.streams.set(id, res); const s = t.seats[i]; s.lastSeen = Date.now(); s.away = false;
      push(t);
      const ping = setInterval(() => res.write(": ping\n\n"), 15000);
      req.on("close", () => { clearInterval(ping); if (t.streams.get(id) === res){ t.streams.delete(id); const s2 = t.seats[seatIndex(t, id)]; if (s2) s2.lastSeen = Date.now(); } });
      return true;
    }
    if (req.method !== "POST"){ res.writeHead(405); res.end(); return true; }
    const b = await readBody(req);
    if (url.pathname === "/pa/create"){
      if (tables.size > 300) return json(res, { error:"busy" }, 503), true;
      const t = makeTable({ target:b.target }); return json(res, { id:seatPlayer(t, b.name, b.look, b.lvl), code:t.code }), true;
    }
    if (url.pathname === "/pa/join"){
      const t = tables.get(String(b.code || "").toUpperCase());
      if (!t) return json(res, { error:"noroom" }), true;
      if (b.id && seatIndex(t, b.id) >= 0) return json(res, { id:b.id, code:t.code }), true;
      if (t.phase !== "lobby"){
        const i = t.seats.findIndex(s => s && s.bot && s.real !== false);
        if (i < 0) return json(res, { error:"full" }), true;
        const id = newId(); Object.assign(t.seats[i], { id, name:cleanName(b.name), look:cleanLook(b.look), bot:false, away:false, lastSeen:Date.now() }); seatOf.set(id, t); push(t);
        return json(res, { id, code:t.code }), true;
      }
      const id = seatPlayer(t, b.name, b.look, b.lvl); if (!id) return json(res, { error:"full" }), true;
      if (t.seats.every(Boolean) && t.public) start(t); else push(t);
      return json(res, { id, code:t.code }), true;
    }
    if (url.pathname === "/pa/quick"){
      let t = [...tables.values()].find(x => x.public && x.phase === "lobby" && x.seats.some(s => !s));
      if (!t){ t = makeTable({ public:true, target:101 }); t.autoStartAt = Date.now() + 20000; }
      const id = seatPlayer(t, b.name, b.look, b.lvl);
      if (t.seats.every(Boolean)) start(t); else push(t);
      return json(res, { id, code:t.code }), true;
    }
    const t = seatOf.get(b.id), i = t ? seatIndex(t, b.id) : -1;
    if (i < 0) return json(res, { error:"gone" }), true;
    t.seats[i].lastSeen = Date.now();
    if (url.pathname === "/pa/act"){ const e = b.a === "play" ? play(t, i, { id:+b.card }) : "no"; return json(res, e ? { error:e } : { ok:1 }), true; }
    if (url.pathname === "/pa/say"){ if (PHRASES.includes(b.k)) say(t, i, b.k); return json(res, { ok:1 }), true; }
    if (url.pathname === "/pa/start"){ if (t.hostId === b.id) start(t); return json(res, { ok:1 }), true; }
    if (url.pathname === "/pa/settings"){ if (t.hostId === b.id && t.phase === "lobby" && TARGETS.includes(+b.target)){ t.target = +b.target; push(t); } return json(res, { ok:1 }), true; }
    if (url.pathname === "/pa/again"){
      if (t.hostId === b.id && t.phase === "end"){ t.phase = "lobby"; t.G = null; t.seats = t.seats.map(s => s && !s.bot ? s : null); start(t); }
      return json(res, { ok:1 }), true;
    }
    if (url.pathname === "/pa/leave"){ leave(t, b.id); return json(res, { ok:1 }), true; }
    return json(res, { error:"?" }, 404), true;
  };
  // players connected right now (for the home page counter)
  handle.online = () => { let n = 0; for (const t of tables.values()) n += t.streams.size; return n; };
  return handle;
};
