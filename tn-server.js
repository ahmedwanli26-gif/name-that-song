// Online Tarneeb tables (4 players, partners opposite: seats 0+2 vs 1+3). The server deals and keeps every hand,
// checks each bid and card with games/tarneeb-rules.js (the same tested rules as the bots game), and keeps score.
// Bots fill empty seats; a bot plays for anyone who drops out until they come back. Same request style as kk-server / pa-server.
const T = require("./games/tarneeb-rules.js");

const TURN_MS = 30000, BOT_MS = 900, AWAY_MS = 25000, NEXT_HAND_MS = 12000, TRICK_MS = 1100;
const BOT_NAMES = ["Zana", "Narin", "Kawa", "Roj", "Dilan", "Ronya", "Ari", "Berfîn", "Şirîn", "Azad"];
const PHRASES = ["biji", "dest", "sabas", "bext", "lez", "ax", "wey", "bas", "😂", "😎", "😮", "😤", "🔥", "❤️"];

module.exports = function makeTarneeb({ json, readBody, cleanName, cleanLook }){
  const tables = new Map(), seatOf = new Map();
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--){ const j = Math.random()*(i + 1)|0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const newId = () => Math.random().toString(36).slice(2, 10);
  function newCode(){ let c; do { c = Array.from({ length:4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join(""); } while (tables.has(c)); return c; }

  function makeTable(opts){
    const t = { code:newCode(), public:!!opts.public, target:T.TARGETS.includes(+opts.target) ? +opts.target : 41, seats:[null, null, null, null], hostId:null, phase:"lobby",
      streams:new Map(), timers:[], G:null, autoStartAt:0, lastAct:Date.now() };
    tables.set(t.code, t); return t;
  }
  function seatPlayer(t, name, look, lvl){
    const i = t.seats.findIndex(s => !s); if (i < 0) return null;
    const id = newId(); t.seats[i] = { id, name:cleanName(name), look:cleanLook(look), lvl:Math.max(1, Math.min(999, lvl | 0 || 1)), bot:false, away:false, lastSeen:Date.now() };
    if (!t.hostId) t.hostId = id; seatOf.set(id, t); return id;
  }
  const seatIndex = (t, id) => t.seats.findIndex(s => s && s.id === id);
  function later(t, fn, ms){ t.timers.push(setTimeout(() => { try { fn(); } catch (e){ console.log("tarneeb:", e.message); } }, ms)); }
  function clearTimers(t){ t.timers.forEach(clearTimeout); t.timers = []; }

  // ---------- what each player may see: only their own hand ----------
  function view(t, i){
    const G = t.G, s = t.seats;
    const v = { t:"tn", code:t.code, phase:t.phase, me:i, host:s[i] && s[i].id === t.hostId, public:t.public, autoStartAt:t.autoStartAt, target:t.target,
      seats:s.map(x => x && { name:x.name, look:x.look, lvl:x.lvl, bot:x.bot, away:x.away }) };
    if (G) Object.assign(v, { hand:G.handNo, dealer:G.dealer, stage:G.stage, turn:G.turn, turnEndsAt:G.turnEndsAt, busy:G.busy,
      bids:G.bids, bidTurn:G.B ? G.B.turn : -1, high:G.B ? G.B.high : null, trump:G.trump, trick:G.trick, tricks:G.tricks, scores:G.scores,
      counts:G.hands.map(h => h.length), cards:i >= 0 ? G.hands[i] : [], ev:G.ev, dealN:G.dealN, result:G.result || null });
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
    t.G = { handNo:0, dealer:Math.random()*4|0, scores:[0, 0], ev:{ n:0 }, dealN:0 };
    newHand(t);
  }
  function newHand(t){
    const G = t.G; G.handNo++; G.dealer = (G.dealer + 1) % 4;
    G.hands = T.deal(shuffle); G.B = T.newBidding(G.dealer); G.bids = [null, null, null, null];
    G.stage = "bid"; G.trump = null; G.trick = []; G.tricks = [0, 0]; G.seen = []; G.busy = false; G.result = null; G.turn = G.B.turn;
    G.dealN++; t.phase = "play"; beginTurn(t, 1200);
  }
  // whose move it is now, and the clock for it (a bot or an away player moves by itself)
  function beginTurn(t, extra = 0){
    const G = t.G; G.turn = G.stage === "bid" ? G.B.turn : G.stage === "trump" ? G.B.high.seat : G.turn;
    G.turnEndsAt = Date.now() + TURN_MS + extra; t.lastAct = Date.now();
    clearTimers(t); push(t);
    const s = t.seats[G.turn];
    later(t, () => autoMove(t), (s.bot || s.away) ? BOT_MS + extra + Math.random()*600 : TURN_MS + extra + 300);
  }
  function autoMove(t){
    const G = t.G; if (!G || t.phase !== "play" || G.busy) return;
    const i = G.turn, h = G.hands[i];
    if (G.stage === "bid") return bid(t, i, T.botBid(h, G.B));
    if (G.stage === "trump") return pickTrump(t, i, T.botTrump(h));
    play(t, i, T.botPlay(h, G.trick, G.trump, i, new Set(G.seen)));
  }
  function bid(t, i, n){
    const G = t.G; if (!G || t.phase !== "play" || G.stage !== "bid" || G.turn !== i) return "notYourTurn";
    n = n | 0; if (n && !T.canBid(G.B, n)) return "no";
    if (!T.bid(G.B, i, n)) return "no";
    G.bids[i] = n || "pass";
    if (!G.B.done) return beginTurn(t), null;
    if (G.B.allPass){ G.ev = { n:G.ev.n + 1, kind:"allPass" }; push(t); clearTimers(t); later(t, () => newHand(t), 1600); return null; }
    G.stage = "trump"; beginTurn(t); return null;
  }
  function pickTrump(t, i, s){
    const G = t.G; if (!G || G.stage !== "trump" || G.turn !== i || ![0, 1, 2, 3].includes(+s)) return "no";
    G.trump = +s; G.hands = G.hands.map(h => T.sortHand(h, G.trump)); G.stage = "play"; G.turn = G.B.high.seat; G.ev = { n:G.ev.n + 1, kind:"trump", seat:i, s:+s };
    beginTurn(t); return null;
  }
  function play(t, i, card){
    const G = t.G; if (!G || t.phase !== "play" || G.stage !== "play" || G.turn !== i || G.busy) return "notYourTurn";
    const c = card && G.hands[i].find(x => x.id === card.id); if (!c) return "no";
    if (!T.isLegal(G.hands[i], G.trick, c)) return "mustFollow";
    G.hands[i] = G.hands[i].filter(x => x.id !== c.id); G.trick.push({ seat:i, card:c });
    if (G.trick.length < 4){ G.turn = (i + 1) % 4; beginTurn(t); return null; }
    G.busy = true; clearTimers(t); push(t);
    later(t, () => {
      const w = G.trick[T.winner(G.trick, G.trump)].seat;
      G.tricks[T.team(w)]++; G.trick.forEach(p => G.seen.push(p.card.id));
      G.ev = { n:G.ev.n + 1, kind:"trick", seat:w }; G.trick = []; G.busy = false; G.turn = w;
      if (G.hands.every(h => !h.length)) return endHand(t);
      beginTurn(t);
    }, TRICK_MS);
    return null;
  }
  function endHand(t){
    clearTimers(t);
    const G = t.G, res = T.handScore(G.B.high, G.tricks);
    G.scores[0] += res.pts[0]; G.scores[1] += res.pts[1];
    const win = T.gameWinner(G.scores, t.target);
    G.result = { pts:res.pts, made:res.made, high:G.B.high, trump:G.trump, tricks:G.tricks.slice(), scores:G.scores.slice(), over:win >= 0, winner:win, nextAt:win >= 0 ? 0 : Date.now() + NEXT_HAND_MS, handNo:G.handNo };
    t.phase = win >= 0 ? "end" : "handEnd"; push(t);
    if (win < 0) later(t, () => newHand(t), NEXT_HAND_MS);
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
    if (!url.pathname.startsWith("/tn/")) return false;
    if (url.pathname === "/tn/events"){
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
    if (url.pathname === "/tn/create"){
      if (tables.size > 300) return json(res, { error:"busy" }, 503), true;
      const t = makeTable({ target:b.target }); return json(res, { id:seatPlayer(t, b.name, b.look, b.lvl), code:t.code }), true;
    }
    if (url.pathname === "/tn/join"){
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
    if (url.pathname === "/tn/quick"){
      let t = [...tables.values()].find(x => x.public && x.phase === "lobby" && x.seats.some(s => !s));
      if (!t){ t = makeTable({ public:true, target:41 }); t.autoStartAt = Date.now() + 20000; }
      const id = seatPlayer(t, b.name, b.look, b.lvl);
      if (t.seats.every(Boolean)) start(t); else push(t);
      return json(res, { id, code:t.code }), true;
    }
    const t = seatOf.get(b.id), i = t ? seatIndex(t, b.id) : -1;
    if (i < 0) return json(res, { error:"gone" }), true;
    t.seats[i].lastSeen = Date.now();
    if (url.pathname === "/tn/act"){
      const e = b.a === "bid" ? bid(t, i, +b.n) : b.a === "trump" ? pickTrump(t, i, +b.s) : b.a === "play" ? play(t, i, { id:+b.card }) : "no";
      return json(res, e ? { error:e } : { ok:1 }), true;
    }
    if (url.pathname === "/tn/say"){ if (PHRASES.includes(b.k)) say(t, i, b.k); return json(res, { ok:1 }), true; }
    if (url.pathname === "/tn/start"){ if (t.hostId === b.id) start(t); return json(res, { ok:1 }), true; }
    if (url.pathname === "/tn/settings"){ if (t.hostId === b.id && t.phase === "lobby" && T.TARGETS.includes(+b.target)){ t.target = +b.target; push(t); } return json(res, { ok:1 }), true; }
    if (url.pathname === "/tn/again"){
      if (t.hostId === b.id && t.phase === "end"){ t.phase = "lobby"; t.G = null; t.seats = t.seats.map(s => s && !s.bot ? s : null); start(t); }
      return json(res, { ok:1 }), true;
    }
    if (url.pathname === "/tn/leave"){ leave(t, b.id); return json(res, { ok:1 }), true; }
    return json(res, { error:"?" }, 404), true;
  };
  handle.online = () => { let n = 0; for (const t of tables.values()) n += t.streams.size; return n; };
  return handle;
};
