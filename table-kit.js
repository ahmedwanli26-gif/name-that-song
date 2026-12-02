// TABLE KIT – the shared parts every card/table game uses (brief §4: one engine, many games).
// Cards, seats with the turn ring, Kurdish phrases + emotes, toasts, flying cards, result screens, bot names, radio.
// Konkan still has its own copies of these; new games (Pasra, …) use this kit. Styles reuse Konkan's .kk-* classes.
(function(){
  const D = window.DILAN; if (!D) return;
  const SUITS = ["♠", "♥", "♦", "♣"], RANKS = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"], RED = [false, true, true, false];
  const BOTS = ["Zana", "Narin", "Kawa", "Roj", "Dilan", "Ronya", "Ari", "Berfîn", "Şirîn", "Azad"];
  const still = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches || (D.reducedMotion && D.reducedMotion()); } catch(_){ return false; } };

  // ---------- cards ----------
  function deck52(){ const d = []; for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) d.push({ id:s*13 + r - 1, r, s }); return D.shuffle(d); }
  function cardHTML(c, extra = ""){
    if (!c || c.down) return `<div class="kk-card back ${extra}"${c ? ` data-id="${c.id}"` : ""}></div>`;
    return `<div class="kk-card ${RED[c.s] ? "red" : ""} ${extra}" data-id="${c.id}"><span>${RANKS[c.r]}</span><b>${SUITS[c.s]}</b><em>${SUITS[c.s]}</em></div>`;
  }
  const cardName = c => RANKS[c.r] + SUITS[c.s];
  function fanHTML(n){ const k = Math.min(n, 9); let h = ""; for (let j = 0; j < k; j++) h += `<i style="transform:rotate(${k > 1 ? -38 + j*76/(k - 1) : 0}deg)"></i>`; return h; }

  // ---------- seats ----------
  // p: { name, look, key, lvl, me, count (cards in hand), score, sub (small extra text) }
  function seatHTML(p, i, o = {}){
    const pic = D.portrait(p.look, p.key);
    return `<div class="kk-seat ${o.pos || ""} ${o.on ? "on" : ""}" data-seat="${i}">
      ${!p.me && p.count != null ? `<div class="kk-fan">${fanHTML(p.count)}</div>` : ""}
      <div class="kk-ring"><div class="kk-av">${pic ? `<img src="${pic}" alt="">` : "👤"}</div>${p.lvl ? `<b class="kk-lv">${p.lvl}</b>` : ""}</div>
      <div class="kk-nm">${D.esc(p.name)}</div>
      ${p.sub != null ? `<div class="kk-info">${p.sub}</div>` : ""}
      <div class="kk-bubble" id="${o.prefix || "tk"}-bub-${i}"></div>
    </div>`;
  }
  // the yellow ring that runs down while someone thinks. In the last quarter it turns red and pulses;
  // on YOUR turn it also ticks once a second for the last 5 seconds, and a chime plays when your turn begins.
  const clockState = {};
  function ring(sel, left, mine, total){
    left = Math.max(0, Math.min(1, left));
    const el = document.querySelector(sel); if (el) el.style.setProperty("--p", (left*100).toFixed(1));
    document.querySelectorAll(".kk-seat.tk-low").forEach(s => { if (!el || s !== el.closest(".kk-seat")) s.classList.remove("tk-low"); });
    if (el){ const seat = el.closest(".kk-seat"); if (seat) seat.classList.toggle("tk-low", left > 0 && left < 0.25); }
    if (mine == null) return;
    const st = clockState[sel] = clockState[sel] || { mine:false, tick:-1 };
    if (mine && !st.mine) yourTurn();
    st.mine = !!mine;
    if (mine && total){ const secs = Math.ceil(left*total); if (secs <= 5 && secs > 0 && secs !== st.tick){ st.tick = secs; try { D.sfx.tick(secs); } catch(_){} } if (secs > 5) st.tick = -1; }
  }
  function yourTurn(){ try { D.sfx.chime && D.sfx.chime(); } catch(_){} try { navigator.vibrate && navigator.vibrate(30); } catch(_){} }
  // points floating up from a player's picture (round results, a trick taken, a capture)
  function scorePop(target, text, kind){
    if (!target) return;
    const r = target.getBoundingClientRect ? target.getBoundingClientRect() : target; if (!r || !r.width) return;
    const p = document.createElement("div"); p.className = "tk-pop " + (kind || (String(text).trim().startsWith("-") || String(text).trim().startsWith("−") ? "bad" : "good"));
    p.textContent = text; document.body.appendChild(p);
    p.style.left = (r.left + r.width/2) + "px"; p.style.top = (r.top + r.height*0.2) + "px";
    if (still()){ setTimeout(() => p.remove(), 1600); return; }
    p.animate([{ translate:"-50% 0", scale:"0.5", opacity:0 }, { translate:"-50% -14px", scale:"1.15", opacity:1, offset:0.18 }, { translate:"-50% -26px", scale:"1", opacity:1, offset:0.7 }, { translate:"-50% -48px", scale:"0.95", opacity:0 }],
      { duration:1700, easing:"ease-out", fill:"both" }).onfinish = () => p.remove();
    setTimeout(() => p.remove(), 2500);
  }

  // ---------- Kurdish phrases and emotes ----------
  const PHRASES = [
    { k:"biji",  kmr:"Biji! 🎉",          ckb:"بژی! 🎉" },
    { k:"dest",  kmr:"Dest xweş! 👏",     ckb:"دەستخۆش! 👏" },
    { k:"sabas", kmr:"Şabaş! 🌟",         ckb:"شاباش! 🌟" },
    { k:"bext",  kmr:"Bextê te xweş be! 🍀", ckb:"بەختت خۆش بێت! 🍀" },
    { k:"lez",   kmr:"Lez bike! ⏰",       ckb:"خێرا بکە! ⏰" },
    { k:"ax",    kmr:"Ax! 😩",            ckb:"ئاخ! 😩" },
    { k:"wey",   kmr:"Wey! 😮",           ckb:"وەی! 😮" },
    { k:"bas",   kmr:"Baş bû! 🤝",        ckb:"باش بوو! 🤝" } ];
  const EMOJIS = ["😂", "😎", "😮", "😤", "🔥", "❤️"];
  // phrases stay Kurdish in every language: Sorani script for Sorani/Arabic readers, Kurmanji otherwise
  const phraseText = k => { const ph = PHRASES.find(x => x.k === k); return ph ? (["ckb", "ar"].includes(D.getLang()) ? ph.ckb : ph.kmr) : k; };
  const bubT = {};
  function bubble(id, k){
    const el = document.getElementById(id); if (!el) return;
    el.textContent = phraseText(k); el.classList.add("on");
    clearTimeout(bubT[id]); bubT[id] = setTimeout(() => { const e2 = document.getElementById(id); if (e2) e2.classList.remove("on"); }, 2600);
  }
  function emotePanel(box, onPick){
    box.innerHTML = EMOJIS.map(e => `<button class="e" data-k="${e}">${e}</button>`).join("") + PHRASES.map(ph => `<button data-k="${ph.k}">${D.esc(phraseText(ph.k))}</button>`).join("");
    box.querySelectorAll("button").forEach(b => b.onclick = () => { box.style.display = "none"; if (D.event) D.event("say"); onPick(b.dataset.k); });
  }
  function botReact(prefix, seat, kind){
    const pool = { good:["dest", "sabas", "wey"], win:["biji", "bas"], bad:["ax", "wey"], slow:["lez"] }[kind] || [];
    if (!pool.length || Math.random() > 0.35) return;
    setTimeout(() => bubble(prefix + "-bub-" + seat, pool[(Math.random()*pool.length)|0]), 300 + Math.random()*800);
  }

  // ---------- messages ----------
  const toastT = {};
  function toast(id, t){ const el = document.getElementById(id); if (!el) return; el.textContent = t; el.classList.add("on"); clearTimeout(toastT[id]); toastT[id] = setTimeout(() => el.classList.remove("on"), 2200); }
  function flash(text, gold){
    const f = document.createElement("div"); f.textContent = text;
    f.style.cssText = `position:fixed;left:50%;top:40%;z-index:1200;font:900 34px "Baloo 2","Vazirmatn",sans-serif;padding:12px 26px;border-radius:20px;pointer-events:none;white-space:nowrap;
      ${gold ? "background:linear-gradient(135deg,#ffd54a,#f0a400);color:#3a2600" : "background:#1d2a22;color:#ffe27a;border:2px solid #f6b40e"};box-shadow:0 10px 30px rgba(0,0,0,.5)`;
    document.body.appendChild(f);
    if (still()){ f.style.transform = "translate(-50%,-50%)"; setTimeout(() => f.remove(), 1200); return; }
    f.animate([{ opacity:0, transform:"translate(-50%,-50%) scale(.4) rotate(-8deg)" }, { opacity:1, transform:"translate(-50%,-50%) scale(1.1) rotate(2deg)", offset:.25 },
      { opacity:1, transform:"translate(-50%,-50%) scale(1)", offset:.7 }, { opacity:0, transform:"translate(-50%,-90%) scale(.9)" }], { duration:1500, easing:"ease-out", fill:"both" }).onfinish = () => f.remove();
  }

  // ---------- motion: cards that arc, turn, land and settle (like a real table) ----------
  // Every move uses the separate `translate` / `rotate` / `scale` properties, so it stacks on top of whatever
  // `transform` a card already has (lifted, tilted on the table, dragged) instead of fighting it.
  const SETTLE = "cubic-bezier(.22,.8,.3,1)";
  // a small, fixed tilt per card so table cards look hand-placed and don't wobble when the screen redraws
  const tiltOf = (id, max = 6) => { const h = Math.sin((+id + 1)*12.9898)*43758.5453; return +(((h - Math.floor(h))*2 - 1)*max).toFixed(2); };
  function snap(sel){ const m = new Map(); document.querySelectorAll(sel).forEach(el => { const r = el.getBoundingClientRect(); if (r.width) m.set(el.dataset.id, r); }); return m; }
  // the rotation of the card's parents (e.g. a tilted pile slot), so the flight starts exactly where the card was
  function parentAngle(el){
    let a = 0, p = el.parentElement;
    for (let k = 0; p && k < 3; k++, p = p.parentElement){ const t = getComputedStyle(p).transform; if (t && t !== "none"){ const m = t.match(/matrix\(([^)]+)\)/); if (m){ const [ma, mb] = m[1].split(",").map(Number); a += Math.atan2(mb, ma); } } }
    return a;
  }
  // a card moved from `from` (old screen rect) to where it is now: it lifts in an arc, turns a little in the air, and lands with a soft bounce
  function glide(el, from, ms, delay){
    if (!from || still()) return 0;
    const to = el.getBoundingClientRect(); if (!to.width) return 0;
    let dx = (from.left + from.width/2) - (to.left + to.width/2), dy = (from.top + from.height/2) - (to.top + to.height/2);
    const dist = Math.hypot(dx, dy), sc = from.width/to.width;
    if (dist < 2 && Math.abs(sc - 1) < 0.02) return 0;
    const pa = parentAngle(el); if (pa){ const c = Math.cos(-pa), s = Math.sin(-pa); [dx, dy] = [dx*c - dy*s, dx*s + dy*c]; }
    const short = dist < 60;                                       // little shuffles inside a hand: no arc, no spin
    const lift = short ? 0 : Math.min(70, dist*0.18), spin = short ? 0 : Math.max(-14, Math.min(14, -dx/30));
    const dur = ms || (short ? 220 : Math.min(520, 300 + dist*0.35));
    el.animate([
      { translate:`${dx}px ${dy}px`, rotate:`${spin*0.4}deg`, scale:`${sc}`, zIndex:2000, offset:0 },
      { translate:`${dx*0.45}px ${dy*0.45 - lift}px`, rotate:`${spin}deg`, scale:`${short ? 1 : Math.max(sc, 1.06)}`, zIndex:2000, offset:0.5 },
      { translate:"0px 0px", rotate:`${short ? 0 : -spin*0.12}deg`, scale:`${short ? 1 : 0.97}`, zIndex:2000, offset:0.86 },
      { translate:"0px 0px", rotate:"0deg", scale:"1", zIndex:2000, offset:1 }
    ], { duration:dur, delay:delay || 0, easing:SETTLE, fill:"backwards" });
    return dur + (delay || 0);
  }
  // a stand-in card flying between two places (things you can't see: an opponent's draw, a trick going to its winner)
  function fly(from, to, html, o = {}){
    if (!from || !to || still()) return;
    const w = document.createElement("div"); w.innerHTML = html; const c = w.firstElementChild; if (!c) return;
    c.classList.add("kk-fly"); document.body.appendChild(c);
    c.style.left = (from.left + from.width/2 - 18) + "px"; c.style.top = (from.top + from.height/2 - 25) + "px";
    const dx = to.left + to.width/2 - (from.left + from.width/2), dy = to.top + to.height/2 - (from.top + from.height/2);
    const dist = Math.hypot(dx, dy), lift = Math.min(60, dist*0.16), r0 = o.rot || 0, r1 = o.endRot != null ? o.endRot : tiltOf(Math.random()*999, 10);
    const an = c.animate([
      { translate:"0px 0px", rotate:`${r0}deg`, scale:"1", opacity:1, offset:0 },
      { translate:`${dx*0.5}px ${dy*0.5 - lift}px`, rotate:`${(r0 + r1)/2 + (dx > 0 ? 8 : -8)}deg`, scale:"1.05", opacity:1, offset:0.5 },
      { translate:`${dx}px ${dy}px`, rotate:`${r1}deg`, scale:`${o.scale || .7}`, opacity:o.fade == null ? .3 : o.fade, offset:1 }
    ], { duration:o.ms || Math.min(560, 320 + dist*0.3), delay:o.delay || 0, easing:SETTLE, fill:"both" });
    an.onfinish = () => c.remove(); setTimeout(() => c.remove(), 4000);
  }
  // turn a card over (back → face): it squeezes flat, the back disappears, it opens up again
  function flip(el, delay = 0){
    if (!el || still()) return;
    const back = document.createElement("i"); back.className = "tk-back"; el.appendChild(back);
    el.animate([{ scale:"1 1" }, { scale:"0.04 1.04", offset:0.5 }, { scale:"1 1" }], { duration:320, delay, easing:"ease-in-out", fill:"backwards" });
    back.animate([{ opacity:1 }, { opacity:1, offset:0.49 }, { opacity:0, offset:0.5 }, { opacity:0 }], { duration:320, delay, fill:"both" }).onfinish = () => back.remove();
    setTimeout(() => back.remove(), delay + 1000);
  }
  // a quick bounce where a card has just landed (no movement – e.g. it appeared in place)
  function land(el, delay = 0){
    if (!el || still()) return;
    el.animate([{ scale:"1.12", offset:0 }, { scale:"0.96", offset:0.6 }, { scale:"1", offset:1 }], { duration:260, delay, easing:"ease-out" });
  }
  // a played card hitting the table: a quick squash and settle, a little dust of shadow, and a slap – right when it touches down
  function slap(el, delay = 0){
    if (!el || still()) return;
    el.animate([{ scale:"1.14", offset:0 }, { scale:"0.93", offset:0.35 }, { scale:"1.03", offset:0.7 }, { scale:"1", offset:1 }], { duration:230, delay, easing:"ease-out" });
    el.animate([{ boxShadow:"0 0 0 rgba(0,0,0,0)" }, { boxShadow:"0 0 0 7px rgba(0,0,0,.18), 0 6px 14px rgba(0,0,0,.45)", offset:0.3 }, { boxShadow:"0 2px 6px rgba(0,0,0,.35)" }], { duration:320, delay });
    setTimeout(() => { try { D.sfx.slap && D.sfx.slap(); } catch(_){} }, delay);
  }
  // a trick / captured pile: the cards slide together into a neat stack, then the stack slides to whoever took it
  // items: [{ r:rect, html }] (the cards as they are now)
  function gather(items, to, o = {}){
    if (!items.length || !to || still()) return;
    const cx = items.reduce((s, it) => s + it.r.left + it.r.width/2, 0)/items.length, cy = items.reduce((s, it) => s + it.r.top + it.r.height/2, 0)/items.length;
    const tx = to.left + to.width/2, ty = to.top + to.height/2;
    items.forEach((it, k) => {
      const g = ghost(it.r, "kk-card kk-fly"); g.outerHTML; const w = document.createElement("div"); w.innerHTML = it.html; const face = w.firstElementChild;
      if (face){ g.className = face.className + " kk-fly"; g.innerHTML = face.innerHTML; }
      g.style.zIndex = 70 + k;
      const sx = cx - (it.r.left + it.r.width/2) + k*1.5, sy = cy - (it.r.top + it.r.height/2) - k*1.5;
      const ex = tx - (it.r.left + it.r.width/2), ey = ty - (it.r.top + it.r.height/2);
      g.animate([
        { translate:"0px 0px", rotate:`${getRot(it)}deg`, scale:"1", opacity:1 },
        { translate:`${sx}px ${sy}px`, rotate:`${tiltOf(k + 3, 4)}deg`, scale:"1", opacity:1, offset:0.42 },
        { translate:`${sx}px ${sy}px`, rotate:`${tiltOf(k + 3, 4)}deg`, scale:"1", opacity:1, offset:0.55 },
        { translate:`${ex}px ${ey}px`, rotate:"0deg", scale:`${o.scale || 0.45}`, opacity:0.15 }
      ], { duration:o.ms || 640, delay:o.delay || 0, easing:"cubic-bezier(.4,.1,.3,1)", fill:"both" }).onfinish = () => g.remove();
      setTimeout(() => g.remove(), 3000);
    });
    setTimeout(() => { try { D.sfx.sweep && D.sfx.sweep(); } catch(_){} }, (o.delay || 0) + (o.ms || 640)*0.5);
  }
  const getRot = it => it.rot || 0;
  // the cards inside a container as gather() items, including how they are turned on the table
  function cardsOf(sel){ return [...document.querySelectorAll(sel)].map(el => { const p = el.parentElement, t = p && getComputedStyle(p).transform, m = t && t !== "none" && t.match(/matrix\(([^)]+)\)/);
    const rot = m ? Math.atan2(+m[1].split(",")[1], +m[1].split(",")[0])*180/Math.PI : 0; return { r:el.getBoundingClientRect(), html:el.outerHTML, rot }; }); }
  // cards fly from a deck to each target when a round is dealt – one at a time, round the table, each in a small arc
  function deal(fromEl, targets, n, delay = 0){
    if (!fromEl || still()) return;
    const a = fromEl.getBoundingClientRect();
    targets.forEach((t, k) => { if (!t) return; const b = t.getBoundingClientRect();
      for (let j = 0; j < n; j++) fly(a, b, `<div class="kk-card back"></div>`, { delay:delay + (j*targets.length + k)*55, ms:360, rot:tiltOf(j*7 + k, 12), fade:.25 }); });
    try { D.sfx.click(); } catch(_){}
  }
  // ---------- the hand: dragging, dropping in the wrong place, illegal cards ----------
  // while dragging, the card leans the way you move it (and straightens when you stop), lifted with a deep shadow
  function dragger(){
    let tilt = 0, lx = 0;
    return (dx, dy) => { const v = dx - lx; lx = dx; tilt = tilt*0.72 + Math.max(-16, Math.min(16, v*1.8))*0.28;
      return `translate(${dx}px,${dy}px) scale(1.1) rotate(${tilt.toFixed(1)}deg)`; };
  }
  // a card let go somewhere it can't go springs back to its place with a little wobble
  function springBack(el, done){
    const cur = el.style.transform; el.style.transform = "";
    if (!cur || still()){ if (done) done(); return; }
    el.style.zIndex = "99";
    el.animate([{ transform:cur }, { transform:"translate(0,0) rotate(-5deg) scale(1.03)", offset:0.58 }, { transform:"rotate(3deg)", offset:0.76 }, { transform:"rotate(-1.2deg)", offset:0.9 }, { transform:"none" }],
      { duration:460, easing:"cubic-bezier(.3,.7,.4,1)" }).onfinish = () => { el.style.zIndex = ""; if (done) done(); };
  }
  // "no": a quick side-to-side wobble (an illegal card, a move that isn't allowed)
  function wobble(el){
    if (!el || still()) return;
    el.animate([{ rotate:"0deg", translate:"0 0" }, { rotate:"-7deg", translate:"-4px 0", offset:0.2 }, { rotate:"6deg", translate:"4px 0", offset:0.45 }, { rotate:"-3deg", translate:"-2px 0", offset:0.7 }, { rotate:"0deg", translate:"0 0" }], { duration:380, easing:"ease-out" });
    try { navigator.vibrate && navigator.vibrate(40); } catch(_){}
  }
  // ---------- round change: sweep → riffle → deal (like the end of a round on the big card apps) ----------
  const ghost = (r, cls = "kk-card back kk-fly") => { const g = document.createElement("div"); g.className = cls;
    Object.assign(g.style, { left:r.left + "px", top:r.top + "px", width:r.width + "px", height:r.height + "px" }); document.body.appendChild(g); return g; };
  // every card still showing turns face-down and flies into a messy pile on `target`. Returns how long it takes (ms).
  function sweep(sel, target){
    if (!target || still()) return 0;
    const t = target.getBoundingClientRect(), els = [...document.querySelectorAll(sel)].filter(el => el.getBoundingClientRect().width).slice(0, 70);
    if (!els.length) return 0;
    const ghosts = els.map((el, k) => {
      const r = el.getBoundingClientRect(), g = ghost(r); el.style.visibility = "hidden";
      const dx = t.left + t.width/2 - (r.left + r.width/2) + tiltOf(k*3 + 1, 9), dy = t.top + t.height/2 - (r.top + r.height/2) + tiltOf(k*5 + 2, 6);
      g.animate([{ translate:"0px 0px", rotate:"0deg", scale:"1" },
                 { translate:`${dx*0.5}px ${dy*0.5 - 24}px`, rotate:`${tiltOf(k*11, 40)}deg`, scale:"1", offset:0.5 },
                 { translate:`${dx}px ${dy}px`, rotate:`${tiltOf(k*13 + 5, 26)}deg`, scale:`${Math.min(1.1, 54/r.width)}` }],
        { duration:340, delay:k*7, easing:SETTLE, fill:"forwards" });
      return g; });
    const total = 340 + els.length*7;
    try { D.sfx.sweep && D.sfx.sweep(); } catch(_){}
    setTimeout(() => ghosts.forEach(g => { const a = g.animate([{ opacity:1 }, { opacity:0 }], { duration:220, fill:"forwards" }); a.onfinish = () => g.remove(); }), total + 380);
    setTimeout(() => ghosts.forEach(g => g.remove()), total + 2500);
    return total;
  }
  // a quick riffle shuffle on the deck: it splits in two, the halves lean out, then fall back together card by card
  function riffle(target){
    if (!target || still()) return 0;
    const t = target.getBoundingClientRect(), W = 50, H = 72, r = { left:t.left + t.width/2 - W/2, top:t.top + t.height/2 - H/2, width:W, height:H };
    for (let k = 0; k < 10; k++){
      const g = ghost(r), side = k % 2 ? 1 : -1, j = k >> 1;
      g.style.zIndex = 60 + k;
      g.animate([
        { translate:"0px 0px", rotate:"0deg" },
        { translate:`${side*40}px ${-j*1.5}px`, rotate:`${side*12}deg`, offset:0.3 },
        { translate:`${side*40}px ${-j*1.5}px`, rotate:`${side*12}deg`, offset:0.46 + j*0.06 },
        { translate:`0px ${-k*0.9}px`, rotate:`${tiltOf(k, 3)}deg`, offset:0.56 + j*0.07 },
        { translate:`0px ${-k*0.9}px`, rotate:"0deg" }
      ], { duration:720, easing:"ease-in-out", fill:"forwards" }).onfinish = () => g.remove();
      setTimeout(() => g.remove(), 2000);
    }
    try { D.sfx.riffle && D.sfx.riffle(); } catch(_){}
    return 720;
  }
  // the real cards of your new hand fly out of the deck one by one and turn face-up as they land
  function dealInto(fromEl, els, o = {}){
    if (!fromEl || still()) return 0;
    const a = fromEl.getBoundingClientRect(), from = { left:a.left, top:a.top, width:a.width || 50, height:a.height || 72 };
    const step = o.step || 40, start = o.delay || 0;
    els.forEach((el, k) => {
      glide(el, from, 380, start + k*step);
      if (o.flip !== false && !el.classList.contains("back")) flip(el, start + k*step + 190);
    });
    if (D.sfx && D.sfx.flick) els.forEach((_, k) => setTimeout(() => { try { D.sfx.flick(); } catch(_){} }, start + k*step));
    return start + els.length*step + 380;
  }
  const css = document.createElement("style");
  css.textContent = `.kk-card .tk-back{position:absolute;inset:-1px;border-radius:inherit;background:repeating-linear-gradient(45deg,#9b2b2b 0 6px,#7c1f1f 6px 12px);border:3px solid #fffdf6;pointer-events:none;z-index:5}
  .kk-fly{will-change:transform,translate,rotate,opacity}
  .kk-seat.on.tk-low .kk-ring{background:conic-gradient(#ff5340 calc(var(--p)*1%), rgba(255,255,255,.15) 0) !important;animation:tkLow .5s ease-in-out infinite alternate !important}
  @keyframes tkLow{from{box-shadow:0 0 0 0 rgba(255,83,64,.0)}to{box-shadow:0 0 16px 4px rgba(255,83,64,.75)}}
  .tk-pop{position:fixed;z-index:1100;pointer-events:none;font:900 20px "Baloo 2","Vazirmatn",sans-serif;padding:3px 12px;border-radius:999px;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.45);translate:-50% 0}
  .tk-pop.good{background:linear-gradient(135deg,#ffe066,#f5a300);color:#3a2600}
  .tk-pop.bad{background:#2b1414;color:#ff8a7a;border:1px solid rgba(255,120,100,.5)}
  .tk-pop.info{background:rgba(20,20,20,.88);color:#fff;border:1px solid rgba(255,255,255,.25)}
  .kk-card.drag{box-shadow:0 20px 34px rgba(0,0,0,.55) !important;cursor:grabbing}`;
  document.head.appendChild(css);
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // ---------- screens and the radio ----------
  // every table screen id: the radio keeps playing while one of these is open
  const screens = new Set(["s-konkan"]);
  function register(screenId){ screens.add(screenId); }
  const onTable = () => [...screens].some(id => document.querySelector("#" + id + ".on"));
  function botPlayer(taken = []){ const n = D.shuffle(BOTS.filter(b => !taken.includes(b)))[0] || "Bot";
    return { name:n, look:D.randomLook(), key:"bot:" + n + Math.random(), lvl:D.botLevel ? D.botLevel(n) : 5 }; }
  function mePlayer(name){ return { name, me:true, look:D.myLook(), key:"me:" + JSON.stringify(D.myLookRaw()), lvl:D.level ? D.level() : 1 }; }

  D.table = { SUITS, RANKS, RED, BOTS, deck52, cardHTML, cardName, fanHTML, seatHTML, ring, PHRASES, EMOJIS, phraseText, bubble, emotePanel, botReact,
              toast, flash, snap, glide, fly, flip, land, slap, gather, scorePop, yourTurn, cardsOf, tiltOf, deal, sweep, riffle, dealInto, dragger, springBack, wobble, wait, still, register, onTable, botPlayer, mePlayer };
})();
