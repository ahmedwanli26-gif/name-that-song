// DÎLAN RADIO – real Kurdish radio stations, live, while you play the table games.
// These are the stations' own public internet streams (found through the radio-browser.info directory).
// If a station doesn't answer, the radio says so and you can flick to the next one.
(function(){
  const D = window.DILAN; if (!D) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ title:"📻 Dîlan Radio", station:"Station", vol:"Volume", tuning:"Tuning in…", live:"Live", off:"Radio is off", dead:"This station isn't answering – try the next one",
         note:"Live Kurdish radio stations from around the world", tap:"Tap ⏻ to listen" },
    kmr:{ title:"📻 Radyoya Dîlan", station:"Qanal", vol:"Deng", tuning:"Tê vegirtin…", live:"Zindî", off:"Radyo girtî ye", dead:"Ev qanal bersiv nade – ya din biceribîne",
         note:"Radyoyên kurdî yên zindî ji çar aliyên cîhanê", tap:"Ji bo guhdariyê ⏻ bitikîne" },
    ckb:{ title:"📻 ڕادیۆی دیلان", station:"کەناڵ", vol:"دەنگ", tuning:"دەگیرێت…", live:"ڕاستەوخۆ", off:"ڕادیۆ کوژاوەتەوە", dead:"ئەم کەناڵە وەڵام ناداتەوە – دانەیەکی تر تاقی بکەرەوە",
         note:"ڕادیۆی کوردیی ڕاستەوخۆ لە سەرانسەری جیهان", tap:"بۆ گوێگرتن ⏻ دابگرە" }
  };
  const tt = k => (TXT[D.getLang()] || TXT.en)[k] ?? TXT.en[k];
  const hls = (() => { try { return !!document.createElement("audio").canPlayType("application/vnd.apple.mpegurl"); } catch(_){ return false; } })();
  const STATIONS = [
    { name:"Kurd1 Radyo",       tag:"🎻 Folk & songs", url:"https://listen.radioking.com/radio/119251/stream/158701" },
    { name:"Govend Radyo",      tag:"💃 Govend",       url:"https://stream.zeno.fm/xzzu8kynq2zuv" },
    { name:"Radyo Şivan Perwer",tag:"🎤 Şivan",        url:"https://stream.zeno.fm/x0xhw6c6g2zuv" },
    { name:"Dengê Cûdî",        tag:"🎶 Music",        url:"https://denge-cudi.stream.laut.fm/denge-cudi" },
    { name:"Axa Rojava",        tag:"🎶 Music",        url:"https://stream.zeno.fm/h6mn2c8ha8zuv" },
    { name:"Azadî FM",          tag:"📡 Amed",         url:"https://amed.ozelip.com/8040/;" },
    { name:"Radyo Mezopotamya", tag:"📡 Radio",        url:"https://anadolu.liderhost.com.tr/9404/stream" }
  ].concat(hls ? [{ name:"TRT Radyo Kurdî", tag:"📡 Radio", url:"https://radio-trtradyo6.medya.trt.com.tr/master.m3u8" }] : []);

  const R = { on:false, st:0, vol:0.6, state:"off", token:0 };
  try { const v = JSON.parse(localStorage.getItem("wsi-radio2") || "null"); if (v){ R.st = Math.min(STATIONS.length - 1, v.st | 0); R.vol = typeof v.vol === "number" ? v.vol : 0.6; } } catch(_){}
  const keep = () => { try { localStorage.setItem("wsi-radio2", JSON.stringify({ st:R.st, vol:R.vol })); } catch(_){} };
  const audio = new Audio(); audio.preload = "none";
  audio.addEventListener("playing", () => { if (R.on){ R.state = "live"; paint(); } });
  audio.addEventListener("error", () => { if (R.on && audio.src){ R.state = "dead"; paint(); } });
  audio.addEventListener("stalled", () => { if (R.on) setTimeout(() => { if (R.on && audio.paused && R.state !== "live") { R.state = "dead"; paint(); } }, 8000); });

  function tune(){
    const my = ++R.token, st = STATIONS[R.st];
    R.state = "tuning"; paint();
    audio.src = st.url; audio.volume = R.vol;
    const p = audio.play(); if (p) p.catch(() => { if (my === R.token && R.on){ R.state = "dead"; paint(); } });
    setTimeout(() => { if (my === R.token && R.on && R.state === "tuning"){ R.state = "dead"; paint(); } }, 12000);
  }
  function setOn(v){
    R.on = v;
    if (v) tune(); else { R.token++; audio.pause(); audio.removeAttribute("src"); try { audio.load(); } catch(_){} R.state = "off"; }
    paint(); const b = $("kk-radio-btn"); if (b) b.classList.toggle("on", R.on);
  }
  function station(d){ R.st = (R.st + d + STATIONS.length) % STATIONS.length; keep(); if (R.on) tune(); else paint(); }

  const css = document.createElement("style");
  css.textContent = `
  #rd-pop{position:fixed;inset:0;z-index:58;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:16px}
  .rd-box{width:min(340px,92vw);background:#23201f;border:1px solid #3a3533;border-radius:18px;padding:16px;color:#eee;box-shadow:0 12px 40px rgba(0,0,0,.6)}
  .rd-head{display:flex;align-items:center;justify-content:space-between;font-weight:900;font-size:20px;font-family:"Baloo 2","Vazirmatn",sans-serif}
  .rd-x{width:36px;height:36px;padding:0;border-radius:50%;background:transparent;border:0;color:#ccc;font-size:20px}
  .rd-sec{background:#1a1817;border-radius:14px;padding:12px;margin-top:12px;text-align:center}
  .rd-lbl{font-size:13px;color:#aaa;font-weight:700}
  .rd-st{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px}
  .rd-st div{flex:1;min-width:0}
  .rd-st b{display:block;font-size:19px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .rd-st small{display:block;font-size:12px;color:#aaa;margin-top:2px}
  .rd-st button{flex:none;width:40px;height:40px;padding:0;border-radius:50%;background:#2c2928;border:0;color:#ddd;font-size:16px}
  .rd-now{font-size:14px;min-height:20px;margin-top:8px;color:#ccc}
  .rd-now.live{color:#ff6b6b;font-weight:800}
  .rd-now.dead{color:#ffb36b}
  .rd-dots{font-size:12px;color:#666;margin-top:6px;letter-spacing:3px}
  .rd-dots i{font-style:normal}.rd-dots i.on{color:#3ddc84}
  .rd-box input[type=range]{width:100%;accent-color:#3ddc84;margin-top:6px}
  .rd-pow{display:block;margin:14px auto 2px;width:64px;height:64px;padding:0;border-radius:50%;font-size:28px;border:0;color:#fff;background:radial-gradient(circle at 50% 35%,#ff6b6b,#c62828);box-shadow:0 4px 14px rgba(0,0,0,.5)}
  .rd-pow.on{background:radial-gradient(circle at 50% 35%,#5be38a,#1f9d55)}
  .rd-note{font-size:11px;color:#888;text-align:center;margin-top:6px}
  .kk-radio.on{background:#1f9d55 !important;border-color:#1f9d55 !important}
  .rd-bars{display:inline-flex;gap:2px;align-items:flex-end;height:14px;margin-inline-start:6px;vertical-align:middle}
  .rd-bars i{width:3px;background:#ff6b6b;animation:rdB .9s ease-in-out infinite}
  .rd-bars i:nth-child(2){animation-delay:.2s}.rd-bars i:nth-child(3){animation-delay:.4s}
  @keyframes rdB{0%,100%{height:3px}50%{height:14px}}`;
  document.head.appendChild(css);
  const pop = document.createElement("div"); pop.id = "rd-pop"; document.body.appendChild(pop);
  pop.addEventListener("click", e => { if (e.target === pop) close(); });

  function paint(){
    if (pop.style.display !== "flex") return;
    const st = STATIONS[R.st];
    const now = R.state === "live" ? `<span class="rd-now live">● ${D.esc(tt("live"))}<span class="rd-bars"><i></i><i></i><i></i></span></span>`
      : R.state === "tuning" ? D.esc(tt("tuning")) : R.state === "dead" ? D.esc(tt("dead")) : D.esc(tt("tap"));
    pop.innerHTML = `<div class="rd-box">
      <div class="rd-head"><span>${tt("title")}</span><button class="rd-x" id="rd-x" aria-label="Close">✕</button></div>
      <div class="rd-sec"><div class="rd-lbl">${tt("station")}</div>
        <div class="rd-st"><button id="rd-prev" aria-label="Previous station">⏮</button><div><b>${D.esc(st.name)}</b><small>${D.esc(st.tag)}</small></div><button id="rd-next" aria-label="Next station">⏭</button></div>
        <div class="rd-now ${R.state}">${now}</div>
        <div class="rd-dots">${STATIONS.map((_, i) => `<i class="${i === R.st ? "on" : ""}">●</i>`).join("")}</div>
        <div class="rd-lbl" style="margin-top:10px">${tt("vol")}</div><input type="range" id="rd-vol" min="0" max="1" step="0.05" value="${R.vol}"></div>
      <button class="rd-pow ${R.on ? "on" : ""}" id="rd-pow" aria-label="On / off">⏻</button>
      <div class="rd-note">${D.esc(tt("note"))}</div></div>`;
    $("rd-x").onclick = close; $("rd-prev").onclick = () => station(-1); $("rd-next").onclick = () => station(1);
    $("rd-pow").onclick = () => setOn(!R.on);
    $("rd-vol").oninput = e => { R.vol = +e.target.value; audio.volume = R.vol; keep(); };
  }
  function open(){ pop.style.display = "flex"; paint(); }
  function close(){ pop.style.display = "none"; }
  D.radio = { open, close, off:() => setOn(false), isOn:() => R.on };
  // the radio belongs to the table games: it stops when you leave them
  setInterval(() => { if (R.on && !document.querySelector("#s-konkan.on")) setOn(false); }, 1500);
  D.langCbs.push(() => paint());
})();
