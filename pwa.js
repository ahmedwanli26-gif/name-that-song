// THE APP: install Dîlan on a phone/computer, and play the card games sideways on phones.
//  · Registers the service worker (sw.js) so it can be installed and opens fast.
//  · Android/desktop Chrome & Edge: an "Install the app" button (the browser's own install prompt). iPhone: how-to text (Share → Add to Home Screen).
//  · Phones: opening a card game goes full screen and locks to landscape (Android). iPhone can't lock, so it shows "turn your phone sideways".
(function(){
  const D = window.DILAN; if (!D) return;
  const $ = id => document.getElementById(id);
  const TXT = {
    en:{ install:"📲 Install the app", installNote:"Adds Dîlan to your home screen – full screen, no browser bars, opens straight into the games.",
      iosHow:"On iPhone: tap Share ⬆️ in Safari, then “Add to Home Screen”.", installed:"✅ Dîlan is installed on this device.", noInstall:"Your browser can't install apps from here – open the site in Chrome (Android) or Safari (iPhone).",
      rotate:"Turn your phone sideways to play", portrait:"Play upright anyway", sideways:"Card games sideways on phones", app:"App" },
    kmr:{ install:"📲 Sepanê saz bike", installNote:"Dîlan li ser ekrana te ya sereke zêde dike – ekrana tije, bê barên gerokê.",
      iosHow:"Li ser iPhone: di Safari de li Parve bike ⬆️ bitikîne, paşê “Add to Home Screen”.", installed:"✅ Dîlan li ser vê amûrê sazkirî ye.", noInstall:"Geroka te nikare ji vir sepanê saz bike – malperê di Chrome (Android) an Safari (iPhone) de veke.",
      rotate:"Ji bo lîstinê telefona xwe bizivirîne ser alî", portrait:"Dîsa jî rast bilîze", sideways:"Lîstikên qertan li ser telefonê bi alî", app:"Sepan" },
    ckb:{ install:"📲 ئەپەکە دابمەزرێنە", installNote:"دیلان دەخاتە سەر شاشەی سەرەکیت – شاشەی تەواو، بێ شریتی وێبگەڕ.",
      iosHow:"لە iPhone: لە Safari کرتە لە هاوبەشکردن ⬆️ بکە، پاشان «Add to Home Screen».", installed:"✅ دیلان لەسەر ئەم ئامێرە دامەزراوە.", noInstall:"وێبگەڕەکەت ناتوانێت لێرەوە ئەپ دابمەزرێنێت – ماڵپەڕەکە لە Chrome (ئەندرۆید) یان Safari (iPhone) بکەرەوە.",
      rotate:"بۆ یاریکردن مۆبایلەکەت بە لادا بسوڕێنە", portrait:"هەر بە ستوونی یاری بکە", sideways:"یاریی کاغەز بە لادا لەسەر مۆبایل", app:"ئەپ" }
  };
  Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => { if (o.pwa) TXT[l] = o.pwa; });
  const tt = k => (TXT[D.getLang()] || TXT.en)[k] ?? TXT.en[k];
  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch(_){ return d; } };

  // ---------- installing ----------
  const secure = location.protocol === "https:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  if ("serviceWorker" in navigator && secure) addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  let prompt = null;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); prompt = e; if (D.pwa.onChange) D.pwa.onChange(); });
  addEventListener("appinstalled", () => { prompt = null; if (D.pwa.onChange) D.pwa.onChange(); });
  const standalone = () => matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches || navigator.standalone === true;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  D.pwa = {
    tt, isIOS, standalone, canInstall:() => !!prompt,
    async install(){ if (!prompt) return false; prompt.prompt(); const r = await prompt.userChoice.catch(() => null); prompt = null; if (D.pwa.onChange) D.pwa.onChange(); return r && r.outcome === "accepted"; },
    onChange:null
  };

  // ---------- phones: card games are played sideways ----------
  const phone = () => matchMedia("(pointer:coarse)").matches && Math.min(screen.width, screen.height) < 620;
  const wantSideways = () => get("wsi-landscape", "on") === "on";
  let wentFull = false, locked = false, dismissed = false, wasTable = false;
  const hint = document.createElement("div"); hint.id = "tk-rotate"; hint.style.display = "none";
  hint.innerHTML = `<div class="ph">📱</div><b id="tk-rot-t"></b><button id="tk-rot-x"></button>`;
  document.body.appendChild(hint);
  const css = document.createElement("style");
  css.textContent = `#tk-rotate{position:fixed;inset:0;z-index:2000;background:radial-gradient(ellipse at 50% 40%,#1d3a2a,#0f1512 70%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:30px;text-align:center}
  #tk-rotate .ph{font-size:76px;animation:tkRot 2.2s ease-in-out infinite}
  @keyframes tkRot{0%,25%{transform:rotate(0)}55%,85%{transform:rotate(-90deg)}100%{transform:rotate(0)}}
  #tk-rotate b{font-size:22px;font-family:"Baloo 2","Vazirmatn",sans-serif;max-width:320px}
  #tk-rotate button{width:auto;padding:10px 18px;border-radius:999px;background:transparent;border:1px solid rgba(255,255,255,.3);color:rgba(255,255,255,.75);font-size:14px}
  html.reduce-motion #tk-rotate .ph{animation:none}`;
  document.head.appendChild(css);
  $("tk-rot-x").onclick = () => { dismissed = true; paintHint(); };
  function paintHint(){
    const on = D.table && D.table.onTable() && phone() && wantSideways() && innerHeight > innerWidth && !dismissed;
    hint.style.display = on ? "flex" : "none";
    if (on){ $("tk-rot-t").textContent = tt("rotate"); $("tk-rot-x").textContent = tt("portrait"); }
  }
  async function sidewaysOn(){
    if (!phone() || !wantSideways()) return paintHint();
    // full screen first (Android browsers only allow the lock in full screen); an installed app can lock straight away
    try { if (!standalone() && !document.fullscreenElement && document.documentElement.requestFullscreen){ await document.documentElement.requestFullscreen({ navigationUI:"hide" }); wentFull = true; } } catch(_){}
    try { if (screen.orientation && screen.orientation.lock){ await screen.orientation.lock("landscape"); locked = true; } } catch(_){}
    paintHint();
  }
  function sidewaysOff(){
    try { if (locked && screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch(_){}
    try { if (wentFull && document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch(_){}
    wentFull = locked = false; dismissed = false; paintHint();
  }
  D.showCbs.push(() => {
    const table = !!(D.table && D.table.onTable());
    if (table && !wasTable) sidewaysOn(); else if (!table && wasTable) sidewaysOff(); else paintHint();
    wasTable = table;
  });
  addEventListener("resize", paintHint);
  addEventListener("orientationchange", () => setTimeout(paintHint, 200));
  D.langCbs.push(paintHint);
  D.sideways = { on:wantSideways, refresh:paintHint };
})();
