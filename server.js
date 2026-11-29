// Name That Song - family multiplayer host.
// Run on the laptop:  node server.js   (or double-click "PLAY ON PHONES.bat")
// Phones on the same Wi-Fi open http://<laptop-address>:8000
// No extra installs needed (plain Node.js).

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const vm = require("vm");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8000;
const ROUNDS = Number(process.env.ROUNDS) || 10;
const MAX_PLAYERS = 8;
const REVEAL_MS = 6500;     // how long the answer stays on screen before the next song
const LEAD_MS = 1200;       // small head start so every phone has loaded the music

// ---------- same rules as the single-player game ----------
const LEVELS = {
  easy:   { pads:2, answer:14, mult:1,   tricky:0 },
  normal: { pads:3, answer:11, mult:1.5, tricky:1 },
  hard:   { pads:4, answer:8,  mult:2,   tricky:3 }
};
const LAYOUTS = {
  2: { r:2.6, pads:[{x:-3.3, z:-3.2}, {x:3.3, z:-3.2}] },
  3: { r:2.2, pads:[{x:-5.3, z:-2.6}, {x:0, z:-3.4}, {x:5.3, z:-2.6}] },
  4: { r:2.05, pads:[{x:-3.4, z:-4.6}, {x:3.4, z:-4.6}, {x:-3.4, z:0.4}, {x:3.4, z:0.4}] }
};
const EXTRA_SINGERS = ["Şivan Perwer","Ciwan Haco","Aynur","Zakaria Abdulla","Naser Razzazi","Hesen Zîrek","Mem Ararat",
  "Koma Amed","Rojda","Xece","Mikail Aslan","Seyda Perinçek","Hozan Dîno","Navid Zardi","Xero Abbas","Beytocan"];
const MODES = ["title", "artist", "mixed"], ROUND_CHOICES = [5, 10, 15, 20];
const EMOTES = ["👏", "😂", "😮", "🔥", "❤️", "😭"];
function cleanLook(l){
  l = l || {};
  const shirt = Math.max(0, Math.min(7, parseInt(l.shirt) || 0)), hat = Math.max(0, Math.min(3, parseInt(l.hat) || 0));
  return { shirt, hat };
}
const EXTRA_TITLES = ["Lawko","Xezal","Delalê","Narînê","Leylê","Gulê","Bilbil","Dayê","Hey Lê","Lorî Lorî",
  "Kine Em","Şev û Roj","Nazê","Zozan","Berfê","Rinda Min","Evîn","Welatê Min","Çavên Reş","Yarê"];

// ---------- song list (songlist.js + songs.js) ----------
function readSingers(){
  try {
    const sandbox = { window:{} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, "singers.js"), "utf8"), sandbox);
    return sandbox.window.SINGERS || {};
  } catch (_) { return {}; }
}
function readSongs(){
  const out = [];
  try {
    const sandbox = { window:{} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, "songlist.js"), "utf8"), sandbox);
    String(sandbox.window.SONG_LIST || "").split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith("#")).forEach(l => {
      let i = l.indexOf(" - "), w = 3;
      if (i < 0){ i = l.indexOf("-"); w = 1; }
      if (i > 0){
        const rest = l.slice(i+w).split("|"), title = rest[0].trim(), album = (rest[1] || "").trim();
        out.push({ artist:l.slice(0,i).trim(), title, album, lookup:true });
      }
    });
  } catch (e) { console.log("Could not read songlist.js:", e.message); }
  try {
    const sandbox = { window:{} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, "songs.js"), "utf8"), sandbox);
    (sandbox.window.SONGS || []).forEach(s => { if (s && s.file && s.artist && s.title) out.push({ artist:s.artist, title:s.title, src:s.file, wrong:s.wrong, via:"" }); });
  } catch (e) { /* songs.js is optional */ }
  return out.filter(s => s.artist && s.title);
}

// ---------- finding official previews ----------
const norm = s => String(s).trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
const clean = x => norm(String(x).split(/[\(\[\/]| - /)[0]).replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();
function sim(a, b){
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.includes(b) || b.includes(a)) return 0.9;
  const m = a.length, n = b.length, d = Array.from({length:m+1}, (_,i) => [i]);
  for (let j=1;j<=n;j++) d[0][j] = j;
  for (let i=1;i<=m;i++) for (let j=1;j<=n;j++) d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1] + (a[i-1]===b[j-1]?0:1));
  return 1 - d[m][n]/Math.max(m,n);
}
function matchScore(e, artist, title){
  const as = Math.max(...String(artist).split(/,|&| feat\.? | ft\.? | x /i).map(x => sim(clean(e.artist), clean(x))));
  const ts = sim(clean(e.title), clean(title));
  return as >= 0.6 && ts >= 0.65 ? as + ts : 0;
}
async function getJSON(url){
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 9000);
  try { const r = await fetch(url, { signal:ctl.signal }); return await r.json(); } finally { clearTimeout(timer); }
}
function versionScore(e, r){
  // 0..1 bonus/penalty on top of the name match
  const words = /\b(live|canl[ıi]|acoustic|akustik|unplugged|session|sessions|konser|concert|cover|karaoke|instrumental|8d)\b/i;
  const wanted = words.test(e.title) || (e.album && words.test(e.album));
  let v = 0;
  if (!wanted && (words.test(r.title || "") || words.test(r.album || ""))) v -= 0.6;
  if (e.album && r.album && sim(clean(e.album), clean(r.album)) >= 0.7) v += 0.5;
  v += Math.min(0.3, (r.rank || 0) / 1000000);
  return v;
}
const enc = encodeURIComponent;
const SOURCES = [
  async e => ((await getJSON("https://api.deezer.com/search?limit=15&q=" + enc(`artist:"${e.artist}" track:"${e.title}"`))).data || [])
               .map(x => ({ artist:x.artist && x.artist.name, title:x.title, album:x.album && x.album.title, rank:x.rank, src:x.preview, via:"Deezer" })),
  async e => ((await getJSON("https://api.deezer.com/search?limit=25&q=" + enc(e.artist + " " + e.title))).data || [])
               .map(x => ({ artist:x.artist && x.artist.name, title:x.title, album:x.album && x.album.title, rank:x.rank, src:x.preview, via:"Deezer" })),
  async e => ((await getJSON("https://itunes.apple.com/search?media=music&entity=song&limit=25&term=" + enc(e.artist + " " + e.title))).results || [])
               .map(x => ({ artist:x.artistName, title:x.trackName, album:x.collectionName, rank:0, src:x.previewUrl, via:"Apple Music" }))
];
const previewCache = new Map();   // "artist - title" -> {src, via, at}
async function findPreview(e){
  if (!e.lookup) return e;
  const key = norm(e.artist + " - " + e.title + " | " + (e.album || "")), hit = previewCache.get(key);
  if (hit && Date.now() - hit.at < 45*60*1000) return { ...e, src:hit.src, via:hit.via };
  // look in every source and keep the best version (studio > live, the album you asked for, most popular)
  let best = null, bestScore = 0;
  for (const source of SOURCES){
    let found = [];
    try { found = await source(e); } catch (_) { continue; }
    for (const r of found){
      if (!r.src) continue;
      const m = matchScore(e, r.artist, r.title); if (!m) continue;
      const sc = m + versionScore(e, r);
      if (sc > bestScore){ best = r; bestScore = sc; }
    }
    if (best && bestScore >= 2.2 && !e.album) break;      // a clean studio match: no need to look further
  }
  if (best){ previewCache.set(key, { src:best.src, via:best.via, at:Date.now() }); return { ...e, src:best.src, via:best.via }; }
  return null;
}

// ---------- rooms (each has a short join code) ----------
const shuffle = a => { for (let i=a.length-1;i>0;i--){ const j = Math.random()*(i+1)|0; [a[i],a[j]] = [a[j],a[i]]; } return a; };
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";   // no 0/O or 1/I mix-ups
const rooms = new Map();        // code -> room
const playerRoom = new Map();   // player id -> room

function newId(){ return Math.random().toString(36).slice(2, 10); }
function newCode(){
  for (;;){
    let c = ""; for (let i=0;i<4;i++) c += CODE_CHARS[Math.random()*CODE_CHARS.length|0];
    if (!rooms.has(c)) return c;
  }
}
function makeRoom(){
  const room = { code:newCode(), players:new Map(), streams:new Map(), hostId:null, phase:"lobby", level:"normal",
                 mode:"title", rounds:ROUNDS, game:null, round:null, timers:[], emptySince:0 };
  rooms.set(room.code, room);
  return room;
}
function send(room, id, msg){ const res = room.streams.get(id); if (res) res.write("data: " + JSON.stringify({ ...msg, now:Date.now() }) + "\n\n"); }
function broadcast(room, msg){ const line = "data: " + JSON.stringify({ ...msg, now:Date.now() }) + "\n\n"; for (const res of room.streams.values()) res.write(line); }
function lobbyMsg(room){
  return { t:"lobby", code:room.code, phase:room.phase, level:room.level, mode:room.mode, rounds:room.rounds, hostId:room.hostId,
    players:[...room.players.values()].map(p => ({ id:p.id, name:p.name, score:p.score, look:p.look, online:room.streams.has(p.id) })) };
}
function sendLobby(room){ broadcast(room, lobbyMsg(room)); }
function clearTimers(room){ room.timers.forEach(clearTimeout); room.timers = []; }
function later(room, fn, ms){ room.timers.push(setTimeout(fn, ms)); }
function pickHost(room){ if (!room.players.has(room.hostId)) room.hostId = room.players.size ? [...room.players.keys()][0] : null; }
function removePlayer(room, id){
  room.players.delete(id); playerRoom.delete(id);
  const s = room.streams.get(id); if (s) s.end(); room.streams.delete(id);
  pickHost(room);
  if (!room.players.size){ clearTimers(room); room.round = null; room.phase = "lobby"; room.emptySince = Date.now(); }
  else sendLobby(room);
}
function addPlayer(room, name, look){
  const id = newId();
  room.players.set(id, { id, name, look:cleanLook(look), lastEmote:0, x:0, z:6.5, face:Math.PI, moving:false, pad:-1, enteredAt:0, score:0, streak:0, correct:0, lastSeen:Date.now() });
  playerRoom.set(id, room); room.emptySince = 0;
  pickHost(room); sendLobby(room);
  return id;
}

function padOf(p, layout){
  for (let i=0;i<layout.pads.length;i++) if (Math.hypot(p.x - layout.pads[i].x, p.z - layout.pads[i].z) < layout.r - 0.15) return i;
  return -1;
}
function pickWrongs(song, pool, count, tricky){
  const used = new Set([norm(song.title)]), out = [];
  const add = t => { const k = norm(t); if (t && !used.has(k) && out.length < count){ used.add(k); out.push(t); } };
  if (song.wrong) add(song.wrong);
  const same = shuffle(pool.filter(s => norm(s.artist) === norm(song.artist)).map(s => s.title));
  for (const t of same){ if (out.length >= Math.min(count, (song.wrong ? 1 : 0) + tricky)) break; add(t); }
  shuffle(pool.map(s => s.title)).forEach(add);
  shuffle(EXTRA_TITLES.slice()).forEach(add);
  return out;
}

function pickWrongArtists(song, pool, count, singers){
  // fair + hard: wrong singers are the same type (female / male / band) and, when possible, the same era
  const info = {};
  Object.entries(singers || {}).forEach(([name, v]) => { info[norm(name)] = v; });
  const me = info[norm(song.artist)] || null, seen = new Set([norm(song.artist)]), cands = [];
  const addC = (a, inPool) => { const k = norm(a); if (!a || seen.has(k)) return; seen.add(k); cands.push({ a, inPool, i:info[k] || null }); };
  pool.forEach(s => addC(s.artist, true));
  if (!song.synth){ Object.keys(singers || {}).forEach(a => addC(a, false)); EXTRA_SINGERS.forEach(a => addC(a, false)); }
  const score = c => {
    let sc = (c.inPool ? 1 : 0) + Math.random()*2;
    if (me){ if (c.i){ if (c.i[0] === me[0]) sc += 10; if (c.i[1] === me[1]) sc += 3; } else sc -= 5; }
    return sc;
  };
  const out = cands.map(c => [score(c), c.a]).sort((x, y) => y[0] - x[0]).slice(0, count).map(x => x[1]);
  while (out.length < count) out.push("?".repeat(out.length + 1));
  return out;
}

async function startGame(room, lv){
  if (room.phase !== "lobby" && room.phase !== "end") return;
  clearTimers(room);
  room.level = LEVELS[lv] ? lv : "normal";
  room.phase = "loading"; sendLobby(room);
  broadcast(room, { t:"loading" });
  const pool = readSongs(), want = Number(process.env.ROUNDS) || room.rounds;
  const cands = shuffle(pool.slice()), songs = [];
  for (let i=0; i<cands.length && songs.length < want; ){
    const batch = cands.slice(i, i + Math.min(5, want - songs.length)); i += batch.length;
    const found = await Promise.all(batch.map(findPreview));
    found.forEach(s => { if (s && s.src) songs.push(s); });
    broadcast(room, { t:"loading", n:songs.length, m:Math.min(want, cands.length) });
  }
  if (!rooms.has(room.code)) return;
  if (!songs.length){ room.phase = "lobby"; sendLobby(room); broadcast(room, { t:"error", key:"needNet" }); return; }
  room.game = { songs, pool, i:0, lv:room.level, mode:room.mode, singers:readSingers() };
  for (const p of room.players.values()){ p.score = 0; p.streak = 0; p.correct = 0; }
  startRound(room);
}

function startRound(room){
  const game = room.game, L = LEVELS[game.lv], layout = LAYOUTS[L.pads], song = game.songs[game.i];
  // what to guess this round: the song's name or the singer
  const kind = game.mode === "mixed" ? (Math.random() < 0.5 ? "title" : "artist") : game.mode;
  const answer = kind === "artist" ? song.artist : song.title;
  const wrongs = kind === "artist" ? pickWrongArtists(song, game.pool, L.pads - 1, game.singers) : pickWrongs(song, game.pool, L.pads - 1, L.tricky);
  const opts = shuffle([answer, ...wrongs]);
  const right = opts.indexOf(answer);
  const ids = shuffle([...room.players.keys()]), slots = {};
  ids.forEach((id, k) => {
    const side = k % 2 ? 1 : -1, step = Math.ceil(k/2), a = side * step * 0.24;
    slots[id] = [Math.sin(a)*7.2, Math.cos(a)*7.2*0.9];
    const p = room.players.get(id); p.x = slots[id][0]; p.z = slots[id][1]; p.pad = -1; p.enteredAt = 0;
  });
  const startsAt = Date.now() + LEAD_MS;
  room.round = { i:game.i, song, opts, right, layout, startsAt, endsAt:startsAt + L.answer*1000, ffwd:false, startAt:Math.random(), revealed:false };
  room.phase = "choose";
  broadcast(room, { t:"round", i:game.i, total:game.songs.length, level:game.lv, kind,
    song:{ title:song.title, artist:song.artist, src:song.src, via:song.via || "" },
    opts, startAt:room.round.startAt, startsAt, endsAt:room.round.endsAt, slots });
}

function reveal(room){
  const round = room.round, game = room.game;
  if (!round || round.revealed) return;
  round.revealed = true; room.phase = "reveal";
  const L = LEVELS[game.lv], results = {};
  for (const p of room.players.values()){
    const pad = padOf(p, round.layout), ok = pad === round.right;
    let pts = 0;
    if (ok){
      p.streak++; p.correct++;
      const took = Math.max(0, (p.enteredAt - round.startsAt)/1000);
      pts = Math.round((100 + Math.max(0, L.answer - took)*8 + (p.streak-1)*20) * L.mult);
      p.score += pts;
    } else p.streak = 0;
    results[p.id] = { pad, ok, pts, score:p.score, streak:p.streak };
  }
  const last = game.i + 1 >= game.songs.length;
  broadcast(room, { t:"reveal", right:round.right, results, nextAt: Date.now() + REVEAL_MS, last,
    scores:[...room.players.values()].map(p => ({ id:p.id, name:p.name, score:p.score })) });
  later(room, () => {
    if (last){ endGame(room); return; }
    game.i++; startRound(room);
  }, REVEAL_MS);
}

function endGame(room){
  room.phase = "end"; room.round = null;
  const ranking = [...room.players.values()].sort((a,b) => b.score - a.score)
    .map(p => ({ id:p.id, name:p.name, score:p.score, correct:p.correct }));
  broadcast(room, { t:"end", ranking, total: room.game ? room.game.songs.length : 0 });
  sendLobby(room);
}

// every 100 ms: share positions, check timers, tidy up
setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()){
    for (const p of room.players.values()){
      if (!room.streams.has(p.id) && now - p.lastSeen > 30000) removePlayer(room, p.id);
    }
    if (!room.players.size){
      if (room.emptySince && now - room.emptySince > 10*60*1000) rooms.delete(room.code);
      continue;
    }
    const round = room.round;
    if (room.phase === "choose" && round){
      if (!round.ffwd && now - round.startsAt > 3000 && round.endsAt - now > 1500 &&
          [...room.players.values()].every(p => p.pad >= 0)){
        round.ffwd = true; round.endsAt = now + 1500;
        broadcast(room, { t:"endsAt", endsAt:round.endsAt });
      }
      if (now >= round.endsAt) reveal(room);
    }
    if (room.phase === "choose" || room.phase === "reveal"){
      broadcast(room, { t:"pos", p:[...room.players.values()].map(p => [p.id, +p.x.toFixed(2), +p.z.toFixed(2), +p.face.toFixed(2), p.moving ? 1 : 0]) });
    }
  }
}, 100);

// ---------- HTTP ----------
const MIME = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".css":"text/css; charset=utf-8",
  ".txt":"text/plain; charset=utf-8", ".json":"application/json", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg",
  ".webp":"image/webp", ".svg":"image/svg+xml", ".mp3":"audio/mpeg", ".m4a":"audio/mp4", ".wav":"audio/wav", ".ogg":"audio/ogg" };

function readBody(req){
  return new Promise(resolve => {
    let data = ""; req.on("data", c => { data += c; if (data.length > 1e5) req.destroy(); });
    req.on("end", () => { try { resolve(JSON.parse(data || "{}")); } catch (_) { resolve({}); } });
  });
}
function json(res, obj, code=200){ res.writeHead(code, { "Content-Type":"application/json", "Cache-Control":"no-store" }); res.end(JSON.stringify(obj)); }

const PRIVATE = new Set(["server.js", "package.json", "render.yaml", ".gitignore"]);
function serveStatic(req, res){
  let rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (rel === "/") rel = "/index.html";
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT + path.sep) || PRIVATE.has(path.basename(file)) || /\.(bat|md|txt)$/i.test(file) || file.includes(path.sep + ".")){ res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()){ res.writeHead(404); return res.end("Not found"); }
    const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
    const range = req.headers.range && /bytes=(\d*)-(\d*)/.exec(req.headers.range);
    if (range){
      const start = range[1] ? +range[1] : 0, end = range[2] ? +range[2] : st.size - 1;
      res.writeHead(206, { "Content-Type":type, "Content-Range":`bytes ${start}-${end}/${st.size}`, "Accept-Ranges":"bytes", "Content-Length":end-start+1 });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { "Content-Type":type, "Content-Length":st.size, "Accept-Ranges":"bytes", "Cache-Control":"no-cache" });
    fs.createReadStream(file).pipe(res);
  });
}

const seen = new Set();
const cleanName = n => String(n || "").replace(/[<>&"]/g, "").trim().slice(0, 14) || "Player";
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].replace("::ffff:", "").trim();
  if (!seen.has(ip) && seen.size < 500){ seen.add(ip); console.log("  >> A device connected: " + ip + (ip === "127.0.0.1" || ip === "::1" ? " (this laptop)" : "")); }
  if (url.pathname === "/healthz") return json(res, { ok:1, rooms:rooms.size });
  if (!url.pathname.startsWith("/mp/")) return serveStatic(req, res);

  if (url.pathname === "/mp/events"){
    const id = url.searchParams.get("id"), room = playerRoom.get(id), p = room && room.players.get(id);
    if (!p){ res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type":"text/event-stream", "Cache-Control":"no-cache, no-transform", "Connection":"keep-alive", "X-Accel-Buffering":"no" });
    res.write("retry: 2000\n\n");
    const old = room.streams.get(id); if (old && old !== res) old.end();
    room.streams.set(id, res); p.lastSeen = Date.now();
    sendLobby(room);
    const ping = setInterval(() => res.write(": ping\n\n"), 15000);
    req.on("close", () => { clearInterval(ping); if (room.streams.get(id) === res){ room.streams.delete(id); p.lastSeen = Date.now(); if (rooms.has(room.code)) sendLobby(room); } });
    return;
  }
  if (req.method !== "POST"){ res.writeHead(405); return res.end(); }
  const body = await readBody(req);

  if (url.pathname === "/mp/create"){
    if (rooms.size > 300) return json(res, { error:"busy" }, 503);
    const room = makeRoom();
    const id = addPlayer(room, cleanName(body.name), body.look);
    return json(res, { id, code:room.code });
  }
  if (url.pathname === "/mp/join"){
    const code = String(body.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    // coming back after a refresh keeps your place and score
    if (body.id && playerRoom.has(body.id)){
      const room = playerRoom.get(body.id), p = room.players.get(body.id);
      if (!code || code === room.code){ p.name = cleanName(body.name); if (body.look) p.look = cleanLook(body.look); p.lastSeen = Date.now(); sendLobby(room); return json(res, { id:p.id, code:room.code }); }
    }
    const room = rooms.get(code);
    if (!room) return json(res, { error:"noroom" }, 404);
    if (room.players.size >= MAX_PLAYERS) return json(res, { error:"full" }, 409);
    return json(res, { id:addPlayer(room, cleanName(body.name), body.look), code:room.code });
  }
  const room = playerRoom.get(body.id), p = room && room.players.get(body.id);
  if (!p) return json(res, { error:"unknown" }, 404);
  p.lastSeen = Date.now();
  const isHost = p.id === room.hostId;

  if (url.pathname === "/mp/pos"){
    const round = room.round;
    if (room.phase === "choose" && round && Date.now() < round.endsAt){
      p.x = +body.x || 0; p.z = +body.z || 0; p.face = +body.face || 0; p.moving = !!body.moving;
      const pad = padOf(p, round.layout);
      if (pad !== p.pad){ p.pad = pad; p.enteredAt = Date.now(); }
    }
    return json(res, { ok:1 });
  }
  if (url.pathname === "/mp/level"){ if (isHost && LEVELS[body.level]){ room.level = body.level; sendLobby(room); } return json(res, { ok:1 }); }
  if (url.pathname === "/mp/settings"){
    if (isHost && (room.phase === "lobby" || room.phase === "end")){
      if (LEVELS[body.level]) room.level = body.level;
      if (MODES.includes(body.mode)) room.mode = body.mode;
      if (ROUND_CHOICES.includes(+body.rounds)) room.rounds = +body.rounds;
      sendLobby(room);
    }
    return json(res, { ok:1 });
  }
  if (url.pathname === "/mp/look"){ p.look = cleanLook(body.look); sendLobby(room); return json(res, { ok:1 }); }
  if (url.pathname === "/mp/kick"){
    const target = room.players.get(body.target);
    if (isHost && target && target.id !== p.id){ send(room, target.id, { t:"kicked" }); removePlayer(room, target.id); }
    return json(res, { ok:1 });
  }
  if (url.pathname === "/mp/emote"){
    const now = Date.now();
    if (EMOTES.includes(body.e) && now - p.lastEmote > 700){ p.lastEmote = now; broadcast(room, { t:"emote", id:p.id, e:body.e }); }
    return json(res, { ok:1 });
  }
  if (url.pathname === "/mp/start"){
    if (isHost){
      if (MODES.includes(body.mode)) room.mode = body.mode;
      if (ROUND_CHOICES.includes(+body.rounds)) room.rounds = +body.rounds;
      startGame(room, body.level || room.level);
    }
    return json(res, { ok:1 });
  }
  if (url.pathname === "/mp/lobby"){ if (isHost && room.phase === "end"){ room.phase = "lobby"; sendLobby(room); } return json(res, { ok:1 }); }
  if (url.pathname === "/mp/stop"){ if (isHost){ clearTimers(room); room.round = null; room.phase = "lobby"; broadcast(room, { t:"stopped" }); sendLobby(room); } return json(res, { ok:1 }); }
  if (url.pathname === "/mp/leave"){ removePlayer(room, p.id); return json(res, { ok:1 }); }
  json(res, { error:"?" }, 404);
});

server.listen(PORT, "0.0.0.0", () => {
  const addrs = Object.values(os.networkInterfaces()).flat()
    .filter(a => a && a.family === "IPv4" && !a.internal && !a.address.startsWith("169.254")).map(a => a.address);
  console.log("");
  console.log("  NAME THAT SONG is running!");
  console.log("");
  console.log("  On this laptop:   http://localhost:" + PORT);
  addrs.forEach(a => console.log("  On the phones:    http://" + a + ":" + PORT));
  console.log("");
  console.log("  Keep this window open while you play.");
  console.log("");
});
