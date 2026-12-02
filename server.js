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
  2: { r:2.9, pads:[{x:-3.3, z:-3.2}, {x:3.3, z:-3.2}] },
  3: { r:2.45, pads:[{x:-5.3, z:-2.6}, {x:0, z:-3.4}, {x:5.3, z:-2.6}] },
  4: { r:2.3, pads:[{x:-3.4, z:-4.6}, {x:3.4, z:-4.6}, {x:-3.4, z:0.4}, {x:3.4, z:0.4}] }
};
const EXTRA_SINGERS = ["Şivan Perwer","Ciwan Haco","Aynur","Zakaria Abdulla","Naser Razzazi","Hesen Zîrek","Mem Ararat",
  "Koma Amed","Rojda","Xece","Mikail Aslan","Seyda Perinçek","Hozan Dîno","Navid Zardi","Xero Abbas","Beytocan"];
const MODES = ["title", "artist", "mixed"], ROUND_CHOICES = [5, 10, 15, 20], GTYPES = ["classic", "teams", "elim"];
const EMOTES = ["biji", "bravo", "delal", "wey", "ax", "haha"];
function cleanLook(l){
  l = l || {};
  const n = (v, max) => Math.max(0, Math.min(max, parseInt(v) || 0));
  return { g:n(l.g, 1), o:n(l.o !== undefined ? l.o : l.shirt, 11), h:n(l.h !== undefined ? l.h : l.hat, 2), s:n(l.s, 3), a:n(l.a, 63), hs:n(l.hs, 4), hc:n(l.hc, 6) };
}
const EXTRA_TITLES = ["Lawko","Xezal","Delalê","Narînê","Leylê","Gulê","Bilbil","Dayê","Hey Lê","Lorî Lorî",
  "Kine Em","Şev û Roj","Nazê","Zozan","Berfê","Rinda Min","Evîn","Welatê Min","Çavên Reş","Yarê"];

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
  const words = /\b(live|canl[ıi]|acoustic|akustik|unplugged|session|sessions|konser\w*|konseran|concert\w*|cover|karaoke|instrumental|8d)\b/i;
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
// Deezer clip links stop working ~15 minutes after they are found: how many seconds has this one left?
function linkLeft(src){ const m = /exp=(\d+)/.exec(src || ""); return m ? +m[1] - Date.now()/1000 : Infinity; }
async function findPreview(e){
  if (!e.lookup) return e;
  const key = norm(e.artist + " - " + e.title + " | " + (e.album || "")), hit = previewCache.get(key);
  if (hit && linkLeft(hit.src) > 600 && Date.now() - hit.at < 45*60*1000) return { ...e, src:hit.src, via:hit.via, match:hit.match };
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
  if (best){
    const match = (best.title || "") + (best.album ? " [" + best.album + "]" : "");
    previewCache.set(key, { src:best.src, via:best.via, match, at:Date.now() });
    return { ...e, src:best.src, via:best.via, match };
  }
  return null;
}

// ---------- song data: songlist.js, singers.js, playlists.js ----------
// Loaded from the files (or from GitHub when GITHUB_TOKEN is set) and changed live from the admin page.
const GH = { token:process.env.GITHUB_TOKEN || "", repo:process.env.GITHUB_REPO || "", branch:process.env.GITHUB_BRANCH || "main" };
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const DATA = { songs:[], singers:{}, playlists:{}, source:"files" };
const DATA_FILES = ["songlist.js", "singers.js", "playlists.js"];

function runJs(code){ const sb = { window:{} }; vm.runInNewContext(String(code || ""), sb, { timeout:1000 }); return sb.window; }
function parseSongList(text){
  const out = [];
  String(text || "").split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith("#")).forEach(l => {
    let i = l.indexOf(" - "), w = 3;
    if (i < 0){ i = l.indexOf("-"); w = 1; }
    if (i > 0){
      const rest = l.slice(i+w).split("|"), title = rest[0].trim(), album = (rest[1] || "").trim();
      if (title) out.push({ artist:l.slice(0,i).trim(), title, album });
    }
  });
  return out;
}
function loadData(files){
  try { if (files.songlist != null) DATA.songs = parseSongList(runJs(files.songlist).SONG_LIST); } catch (e) { console.log("songlist.js:", e.message); }
  try { if (files.singers != null) DATA.singers = runJs(files.singers).SINGERS || {}; } catch (e) { console.log("singers.js:", e.message); }
  try { if (files.playlists != null) DATA.playlists = runJs(files.playlists).PLAYLISTS || {}; } catch (e) { console.log("playlists.js:", e.message); }
}
const readLocal = n => { try { return fs.readFileSync(path.join(ROOT, n), "utf8"); } catch (_) { return null; } };
loadData({ songlist:readLocal("songlist.js"), singers:readLocal("singers.js"), playlists:readLocal("playlists.js") });

function serializeSongList(songs){
  return "// SONG LIST - managed from the admin page (/admin). You can also edit it by hand.\n" +
    "// One song per line:  Singer - Song   (add  | Album  to pick an exact version)\n" +
    "// Lines starting with # are ignored.\n\nwindow.SONG_LIST = `\n" +
    songs.map(s => `${s.artist} - ${s.title}${s.album ? " | " + s.album : ""}`.replace(/`/g, "'")).join("\n") + "\n`;\n";
}
function serializeSingers(singers){
  const rows = Object.entries(singers).sort((a,b) => a[0].localeCompare(b[0]))
    .map(([n, v]) => `  ${JSON.stringify(n)}: ${JSON.stringify(v)}`);
  return "// SINGER INFO - managed from the admin page (/admin).\n" +
    "// [type, era]  type: \"f\" female, \"m\" male, \"g\" band   era: \"classic\" or \"modern\"\n" +
    "// Wrong answers in 'guess the singer' are picked from the same type and era.\n\nwindow.SINGERS = {\n" + rows.join(",\n") + "\n};\n";
}
function serializePlaylists(p){
  return "// PLAYLISTS - managed from the admin page (/admin).\n// Each playlist is a list of \"Singer - Song\".\n\nwindow.PLAYLISTS = " + JSON.stringify(p, null, 2) + ";\n";
}
function dataFileText(name){
  if (name === "songlist.js") return serializeSongList(DATA.songs);
  if (name === "singers.js") return serializeSingers(DATA.singers);
  if (name === "playlists.js") return serializePlaylists(DATA.playlists);
  return null;
}

// GitHub keeps the song list safe (the free server forgets files when it restarts)
async function gh(method, file, body){
  const url = `https://api.github.com/repos/${GH.repo}/contents/${encodeURIComponent(file)}` + (method === "GET" ? `?ref=${GH.branch}` : "");
  const r = await fetch(url, { method, headers:{ "Authorization":"Bearer " + GH.token, "Accept":"application/vnd.github+json",
    "User-Agent":"name-that-song", "Content-Type":"application/json" }, body: body ? JSON.stringify(body) : undefined });
  if (method === "GET" && r.status === 404) return null;
  if (!r.ok) throw new Error("GitHub " + r.status + " " + (await r.text()).slice(0, 120));
  return r.json();
}
async function loadFromGitHub(){
  if (!GH.token || !GH.repo) return;
  try {
    const got = await Promise.all(DATA_FILES.map(f => gh("GET", f)));
    const txt = got.map(g => g ? Buffer.from(g.content, "base64").toString("utf8") : null);
    loadData({ songlist:txt[0], singers:txt[1], playlists:txt[2] });
    DATA.source = "github";
    console.log("  Loaded the song list from GitHub (" + DATA.songs.length + " songs).");
  } catch (e) { console.log("  Could not load from GitHub, using the local files:", e.message); }
}
loadFromGitHub();
async function saveData(note){
  const texts = Object.fromEntries(DATA_FILES.map(f => [f, dataFileText(f)]));
  DATA_FILES.forEach(f => { try { fs.writeFileSync(path.join(ROOT, f), texts[f]); } catch (_) {} });
  if (!GH.token || !GH.repo) return { where:"server" };
  for (const f of DATA_FILES){
    const cur = await gh("GET", f);
    const old = cur ? Buffer.from(cur.content, "base64").toString("utf8") : null;
    if (old === texts[f]) continue;
    // "[skip render]" stops Render from restarting the game for a song-list change
    await gh("PUT", f, { message:`Admin: ${note} (${f}) [skip render]`, content:Buffer.from(texts[f]).toString("base64"), sha:cur ? cur.sha : undefined, branch:GH.branch });
  }
  DATA.source = "github";
  return { where:"github" };
}

function readSingers(){ return DATA.singers; }
function readSongs(){
  const out = DATA.songs.map(s => ({ ...s, lookup:true }));
  try {
    const w = runJs(readLocal("songs.js"));
    (w.SONGS || []).forEach(s => { if (s && s.file && s.artist && s.title) out.push({ artist:s.artist, title:s.title, src:s.file, wrong:s.wrong, via:"" }); });
  } catch (_) { /* songs.js is optional */ }
  return out.filter(s => s.artist && s.title);
}

// ---------- playlists (automatic ones + your own) ----------
function playlistSongs(songs, id, room){
  if (!id || id === "all") return songs;
  if (id === "pick"){                                   // the host's own choice of singers / songs
    const pk = (room && room.pick) || { singers:[], songs:[] }, sg = new Set(pk.singers), so = new Set(pk.songs);
    return songs.filter(s => sg.has(norm(s.artist)) || so.has(norm(s.artist + " - " + s.title)));
  }
  const info = {}; Object.entries(DATA.singers).forEach(([n, v]) => { info[norm(n)] = v; });
  const typeOf = a => (info[norm(a)] || [])[0], eraOf = a => (info[norm(a)] || [])[1];
  if (id === "classic" || id === "modern") return songs.filter(s => eraOf(s.artist) === id);
  if (id === "female") return songs.filter(s => typeOf(s.artist) === "f");
  if (id === "male") return songs.filter(s => typeOf(s.artist) === "m");
  if (id === "band") return songs.filter(s => typeOf(s.artist) === "g");
  if (id.startsWith("singer:")) return songs.filter(s => norm(s.artist) === norm(id.slice(7)));
  if (id.startsWith("custom:")){
    const keys = new Set((DATA.playlists[id.slice(7)] || []).map(x => norm(x)));
    return songs.filter(s => keys.has(norm(s.artist + " - " + s.title)));
  }
  return songs;
}
function playlistOptions(){
  const songs = readSongs(), opts = [];
  const add = id => { const n = playlistSongs(songs, id).length; if (id === "all" || n >= 3) opts.push({ id, n }); };
  ["all", "classic", "modern", "female", "male", "band"].forEach(add);
  const counts = {}; songs.forEach(s => { counts[s.artist] = (counts[s.artist] || 0) + 1; });
  Object.entries(counts).filter(([, n]) => n >= 5).sort((a,b) => b[1] - a[1]).forEach(([a]) => add("singer:" + a));
  Object.keys(DATA.playlists).forEach(name => add("custom:" + name));
  return opts;
}

// ---------- rooms (each has a short join code) ----------
const shuffle = a => { for (let i=a.length-1;i>0;i--){ const j = Math.random()*(i+1)|0; [a[i],a[j]] = [a[j],a[i]]; } return a; };
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";   // no 0/O or 1/I mix-ups
const rooms = new Map();        // code -> room
const playerRoom = new Map();   // player id -> room
const tvRoom = new Map();       // TV screen id -> room (TVs watch and play the music, they don't play the game)

function newId(){ return Math.random().toString(36).slice(2, 10); }
function newCode(){
  for (;;){
    let c = ""; for (let i=0;i<4;i++) c += CODE_CHARS[Math.random()*CODE_CHARS.length|0];
    if (!rooms.has(c)) return c;
  }
}
function makeRoom(){
  const room = { code:newCode(), players:new Map(), streams:new Map(), hostId:null, phase:"lobby", level:"normal",
                 mode:"title", gtype:"classic", rounds:ROUNDS, playlist:"all", world:"village", game:null, round:null, timers:[], emptySince:0 };
  rooms.set(room.code, room);
  return room;
}
function send(room, id, msg){ const res = room.streams.get(id); if (res) res.write("data: " + JSON.stringify({ ...msg, now:Date.now() }) + "\n\n"); }
function broadcast(room, msg){ const line = "data: " + JSON.stringify({ ...msg, now:Date.now() }) + "\n\n"; for (const res of room.streams.values()) res.write(line); }
function lobbyMsg(room){
  return { t:"lobby", code:room.code, phase:room.phase, level:room.level, mode:room.mode, gtype:room.gtype, rounds:room.rounds, hostId:room.hostId,
    playlist:room.playlist, playlists:playlistOptions(), world:room.world,
    pickCount: room.playlist === "pick" ? playlistSongs(readSongs(), "pick", room).length : 0,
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
  const picked = playlistSongs(pool, room.playlist, room);
  const cands = shuffle((picked.length ? picked : pool).slice()), songs = [];
  for (let i=0; i<cands.length && songs.length < want; ){
    const batch = cands.slice(i, i + Math.min(5, want - songs.length)); i += batch.length;
    const found = await Promise.all(batch.map(findPreview));
    found.forEach(s => { if (s && s.src) songs.push(s); });
    broadcast(room, { t:"loading", n:songs.length, m:Math.min(want, cands.length) });
  }
  if (!rooms.has(room.code)) return;
  if (!songs.length){ room.phase = "lobby"; sendLobby(room); broadcast(room, { t:"error", key:"needNet" }); return; }
  room.game = { songs, pool, i:0, lv:room.level, mode:room.mode, gtype:room.gtype, singers:readSingers() };
  for (const p of room.players.values()){ p.score = 0; p.streak = 0; p.correct = 0; p.out = false; p.outAt = null; p.team = null; }
  if (room.gtype === "teams") shuffle([...room.players.values()]).forEach((p, k) => { p.team = k % 2; });     // balanced red / green
  startRound(room);
}

function startRound(room){
  const game = room.game, L = LEVELS[game.lv], layout = LAYOUTS[L.pads], song = game.songs[game.i];
  // long games: get a new link for the next song before its old one stops working
  const ni = game.i + 1, next = game.songs[ni];
  if (next && next.lookup && linkLeft(next.src) < 300)
    findPreview({ ...next, src:undefined }).then(f => { if (f && f.src && room.game === game) game.songs[ni] = f; }).catch(() => {});
  // what to guess this round: the song's name or the singer
  const kind = game.mode === "mixed" ? (Math.random() < 0.5 ? "title" : "artist") : game.mode;
  const answer = kind === "artist" ? song.artist : song.title;
  const wrongs = kind === "artist" ? pickWrongArtists(song, game.pool, L.pads - 1, game.singers) : pickWrongs(song, game.pool, L.pads - 1, L.tricky);
  const opts = shuffle([answer, ...wrongs]);
  const right = opts.indexOf(answer);
  const ids = shuffle([...room.players.values()].filter(p => !p.out).map(p => p.id)), slots = {};
  ids.forEach((id, k) => {
    const side = k % 2 ? 1 : -1, step = Math.ceil(k/2), a = side * step * 0.24;
    slots[id] = [Math.sin(a)*7.2, Math.cos(a)*7.2*0.9];
    const p = room.players.get(id); p.x = slots[id][0]; p.z = slots[id][1]; p.pad = -1; p.enteredAt = 0;
  });
  const startsAt = Date.now() + LEAD_MS;
  const final = game.songs.length > 2 && game.i === game.songs.length - 1;      // last song = bonus round
  room.round = { i:game.i, song, opts, right, layout, startsAt, endsAt:startsAt + L.answer*1000, ffwd:false, startAt:Math.random(), revealed:false, final };
  room.phase = "choose";
  const out = [...room.players.values()].filter(p => p.out).map(p => p.id), teams = {};
  for (const p of room.players.values()) if (p.team != null) teams[p.id] = p.team;
  broadcast(room, { t:"round", i:game.i, total:game.songs.length, level:game.lv, kind, final, world:room.world, gtype:game.gtype, out, teams,
    song:{ title:song.title, artist:song.artist, src:song.src, via:song.via || "" },
    opts, startAt:room.round.startAt, startsAt, endsAt:room.round.endsAt, slots });
}

function reveal(room){
  const round = room.round, game = room.game;
  if (!round || round.revealed) return;
  round.revealed = true; room.phase = "reveal";
  const L = LEVELS[game.lv], results = {};
  for (const p of room.players.values()){
    if (p.out){ results[p.id] = { pad:-1, ok:false, pts:0, score:p.score, streak:0, out:true }; continue; }
    const pad = padOf(p, round.layout), ok = pad === round.right;
    let pts = 0, justOut = false;
    if (ok){
      p.streak++; p.correct++;
      const took = Math.max(0, (p.enteredAt - round.startsAt)/1000);
      pts = round.final ? Math.round((100 + Math.max(0, L.answer - took)*30) * L.mult)           // speed round: being fast is what counts
                        : Math.round((100 + Math.max(0, L.answer - took)*8 + (p.streak-1)*20) * L.mult);
      p.score += pts;
    } else {
      p.streak = 0;
      if (game.gtype === "elim"){ p.out = true; p.outAt = game.i; justOut = true; }
    }
    results[p.id] = { pad, ok, pts, score:p.score, streak:p.streak, out:p.out, justOut };
  }
  const active = [...room.players.values()].filter(p => !p.out).length;
  const elimOver = game.gtype === "elim" && (active === 0 || (active <= 1 && room.players.size > 1));
  const last = game.i + 1 >= game.songs.length || elimOver;
  broadcast(room, { t:"reveal", right:round.right, results, nextAt: Date.now() + REVEAL_MS, last,
    scores:[...room.players.values()].map(p => ({ id:p.id, name:p.name, score:p.score, team:p.team, out:!!p.out })) });
  later(room, () => {
    if (last){ endGame(room); return; }
    game.i++; startRound(room);
  }, REVEAL_MS);
}

function endGame(room){
  room.phase = "end"; room.round = null;
  const gtype = room.game ? room.game.gtype : "classic", outRank = p => p.out ? p.outAt : 1e9;
  const ranking = [...room.players.values()].sort((a,b) => gtype === "elim" ? (outRank(b) - outRank(a)) || (b.score - a.score) : b.score - a.score)
    .map(p => ({ id:p.id, name:p.name, score:p.score, correct:p.correct, team:p.team }));
  const teamScores = [0, 0]; for (const p of room.players.values()) if (p.team != null) teamScores[p.team] += p.score;
  broadcast(room, { t:"end", ranking, gtype, teamScores, total: room.game ? room.game.songs.length : 0 });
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
      if (room.emptySince && now - room.emptySince > 10*60*1000){ rooms.delete(room.code); for (const [id, r] of tvRoom) if (r === room) tvRoom.delete(id); }
      continue;
    }
    const round = room.round;
    if (room.phase === "choose" && round){
      if (!round.ffwd && now - round.startsAt > 3000 && round.endsAt - now > 1500 &&
          [...room.players.values()].every(p => p.out || p.pad >= 0)){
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
  ".webp":"image/webp", ".svg":"image/svg+xml", ".mp3":"audio/mpeg", ".m4a":"audio/mp4", ".wav":"audio/wav", ".ogg":"audio/ogg", ".glb":"model/gltf-binary" };

function readBody(req){
  return new Promise(resolve => {
    let data = ""; req.on("data", c => { data += c; if (data.length > 1e5) req.destroy(); });
    req.on("end", () => { try { resolve(JSON.parse(data || "{}")); } catch (_) { resolve({}); } });
  });
}
function json(res, obj, code=200){ res.writeHead(code, { "Content-Type":"application/json", "Cache-Control":"no-store" }); res.end(JSON.stringify(obj)); }

const PRIVATE = new Set(["server.js", "kk-server.js", "pa-server.js", "tn-server.js", "package.json", "render.yaml", ".gitignore"]);
function serveStatic(req, res){
  let rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (rel === "/") rel = "/index.html";
  if (rel === "/admin") rel = "/admin.html";
  const live = dataFileText(rel.slice(1));
  if (live !== null){ res.writeHead(200, { "Content-Type":"text/javascript; charset=utf-8", "Cache-Control":"no-cache" }); return res.end(live); }
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT + path.sep) || PRIVATE.has(path.basename(file)) || file.includes(path.sep + "tests" + path.sep) || /\.(bat|md|txt)$/i.test(file) || file.includes(path.sep + ".")){ res.writeHead(403); return res.end(); }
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

// ---------- admin (password protected) ----------
const adminSessions = new Map();   // token -> expires
const loginTries = new Map();      // ip -> [times]
const clip = (v, n) => String(v == null ? "" : v).replace(/[\r\n`]/g, " ").trim().slice(0, n);
async function adminApi(req, res, url, ip){
  if (req.method !== "POST"){ res.writeHead(405); return res.end(); }
  const body = await readBody(req);
  if (url.pathname === "/admin/login"){
    if (!ADMIN_PASSWORD) return json(res, { error:"nopassword" }, 403);
    const tries = (loginTries.get(ip) || []).filter(t => Date.now() - t < 10*60*1000);
    if (tries.length >= 8) return json(res, { error:"wait" }, 429);
    tries.push(Date.now()); loginTries.set(ip, tries);
    const a = Buffer.from(String(body.password || "")), b = Buffer.from(ADMIN_PASSWORD);
    if (a.length !== b.length || !require("crypto").timingSafeEqual(a, b)) return json(res, { error:"wrong" }, 401);
    const token = require("crypto").randomBytes(24).toString("hex");
    adminSessions.set(token, Date.now() + 12*3600*1000);
    return json(res, { token });
  }
  const exp = adminSessions.get(body.token);
  if (!exp || exp < Date.now()) return json(res, { error:"login" }, 401);

  if (url.pathname === "/admin/data"){
    return json(res, { songs:DATA.songs, singers:DATA.singers, playlists:DATA.playlists, source:DATA.source,
                       github:!!(GH.token && GH.repo), options:playlistOptions() });
  }
  if (url.pathname === "/admin/check"){
    const lines = (Array.isArray(body.lines) ? body.lines : []).slice(0, 40);
    const items = lines.map(l => parseSongList(String(l))[0]).filter(Boolean);
    const results = [];
    for (let i=0; i<items.length; i+=4){
      const found = await Promise.all(items.slice(i, i+4).map(e => findPreview({ ...e, lookup:true })));
      found.forEach((f, k) => { const e = items[i+k]; results.push({ artist:e.artist, title:e.title, album:e.album || "", found:!!(f && f.src), src:f ? f.src : "", via:f ? f.via : "", match:f ? f.match : "" }); });
    }
    return json(res, { results });
  }
  if (url.pathname === "/admin/save"){
    const songs = (Array.isArray(body.songs) ? body.songs : []).slice(0, 3000)
      .map(s => ({ artist:clip(s.artist, 80), title:clip(s.title, 120).replace(/\|/g, "/"), album:clip(s.album, 120).replace(/\|/g, "/") }))
      .filter(s => s.artist && s.title);
    const singers = {};
    Object.entries(body.singers || {}).slice(0, 2000).forEach(([n, v]) => {
      const name = clip(n, 80); if (!name || !Array.isArray(v)) return;
      const type = ["f","m","g"].includes(v[0]) ? v[0] : "m", era = v[1] === "classic" ? "classic" : "modern";
      singers[name] = v[2] && v[2].extra ? [type, era, { extra:true }] : [type, era];
    });
    const playlists = {};
    Object.entries(body.playlists || {}).slice(0, 100).forEach(([n, list]) => {
      const name = clip(n, 40); if (!name || !Array.isArray(list)) return;
      playlists[name] = list.slice(0, 1000).map(x => clip(x, 200)).filter(Boolean);
    });
    if (!songs.length) return json(res, { error:"empty" }, 400);
    Object.assign(DATA, { songs, singers, playlists });
    try {
      const r = await saveData(clip(body.note, 60) || "update songs");
      for (const room of rooms.values()) if (room.phase === "lobby" || room.phase === "end") sendLobby(room);
      return json(res, { ok:1, where:r.where, songs:songs.length });
    } catch (e) { return json(res, { ok:1, where:"server", warning:String(e.message).slice(0, 200), songs:songs.length }); }
  }
  json(res, { error:"?" }, 404);
}

const seen = new Set();
// names: Latin letters only (English + Kurdish Latin: ç ê î û ş ...), numbers, spaces and - _ . '
const cleanName = n => String(n || "").normalize("NFC").replace(/[^\p{Script=Latin}0-9 _.'\-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 14) || "Player";
const kkHandle = require("./kk-server.js")({ json, readBody, cleanName, cleanLook });   // online Konkan tables
const ERRS = [];
const paHandle = require("./pa-server.js")({ json, readBody, cleanName, cleanLook });   // online Pasra tables
const tnHandle = require("./tn-server.js")({ json, readBody, cleanName, cleanLook });   // online Tarneeb tables
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname.startsWith("/kk/")) return kkHandle(req, res, url);
  if (url.pathname.startsWith("/pa/")) return paHandle(req, res, url);
  if (url.pathname.startsWith("/tn/")) return tnHandle(req, res, url);
  // anonymous error reports from players' phones (report.js) – newest 200 kept in memory; GET /err lists them
  if (url.pathname === "/err"){
    if (req.method === "POST"){ const b = await readBody(req); if (b && b.m){ const s = (v, n) => String(v == null ? "" : v).slice(0, n);
      ERRS.push({ t:new Date().toISOString(), m:s(b.m, 400), s:s(b.s, 60), l:+b.l || 0, ua:s(b.ua, 60), w:+b.w || 0, h:+b.h || 0, lang:s(b.lang, 5), app:b.app ? 1 : 0 }); if (ERRS.length > 200) ERRS.shift(); }
      res.writeHead(204); return res.end(); }
    return json(res, ERRS.slice(-100).reverse());
  }
  if (url.pathname === "/online"){ const konkan = kkHandle.online(), pasra = paHandle.online(), tarneeb = tnHandle.online(); return json(res, { players:konkan + pasra + tarneeb, games:{ konkan, pasra, tarneeb } }); }
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].replace("::ffff:", "").trim();
  if (!seen.has(ip) && seen.size < 500){ seen.add(ip); console.log("  >> A device connected: " + ip + (ip === "127.0.0.1" || ip === "::1" ? " (this laptop)" : "")); }
  if (url.pathname === "/healthz") return json(res, { ok:1, rooms:rooms.size });
  if (url.pathname.startsWith("/admin/")) return adminApi(req, res, url, ip);
  if (!url.pathname.startsWith("/mp/")) return serveStatic(req, res);

  if (url.pathname === "/mp/events"){
    const id = url.searchParams.get("id"), room = playerRoom.get(id) || tvRoom.get(id);
    const p = room && (room.players.get(id) || (tvRoom.has(id) ? { tv:true } : null));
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
  if (url.pathname === "/mp/tv"){
    const code = String(body.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    const room = rooms.get(code);
    if (!room) return json(res, { error:"noroom" }, 404);
    const id = "tv_" + newId(); tvRoom.set(id, room);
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
      if (GTYPES.includes(body.gtype)) room.gtype = body.gtype;
      if (typeof body.playlist === "string" && playlistOptions().some(o => o.id === body.playlist)) room.playlist = body.playlist;
      if (body.pick && typeof body.pick === "object"){
        const clean = a => (Array.isArray(a) ? a : []).slice(0, 400).map(x => norm(String(x).slice(0, 160))).filter(Boolean);
        room.pick = { singers:clean(body.pick.singers), songs:clean(body.pick.songs) };
        if (playlistSongs(readSongs(), "pick", room).length) room.playlist = "pick";
      }
      // only the Mountain village world for now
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
      if (GTYPES.includes(body.gtype)) room.gtype = body.gtype;
      startGame(room, body.level || room.level);
    }
    return json(res, { ok:1 });
  }
  if (url.pathname === "/mp/rematch"){ if (isHost && room.phase === "end") startGame(room, room.level); return json(res, { ok:1 }); }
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
