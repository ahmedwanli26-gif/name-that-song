// Anonymous error reports: when something breaks on a player's phone, the error text (no names, no personal data)
// goes to the server so it can be fixed. Only: the message, file + line, browser/OS family, screen size, language.
(function(){
  let sent = 0; const seen = new Set();
  function report(msg, src, line){
    window.__lastErr = String(msg || "").slice(0, 200) + (src ? " @" + String(src).split("/").pop() + ":" + (line | 0) : "");
    msg = String(msg || "").slice(0, 400); const key = msg + "|" + line;
    if (!msg || seen.has(key) || sent >= 8) return; seen.add(key); sent++;
    const ua = navigator.userAgent, os = (ua.match(/Android [\d.]+|iPhone OS [\d_]+|iPad; CPU OS [\d_]+|Windows NT [\d.]+|Mac OS X [\d_]+|Linux/) || [""])[0],
          br = (ua.match(/(Edg|SamsungBrowser|CriOS|Chrome|Firefox|Version)\/\d+/) || [""])[0];
    const body = JSON.stringify({ m:msg, s:String(src || "").split("/").pop().slice(0, 60), l:line | 0, ua:(os + " " + br).trim(), w:innerWidth, h:innerHeight,
      lang:document.documentElement.lang || "", app:matchMedia("(display-mode: standalone)").matches ? 1 : 0 });
    try { if (navigator.sendBeacon) navigator.sendBeacon("/err", body); else fetch("/err", { method:"POST", body, keepalive:true }).catch(() => {}); } catch(_){}
  }
  addEventListener("error", e => report(e.message, e.filename, e.lineno));
  addEventListener("unhandledrejection", e => report("promise: " + ((e.reason && (e.reason.stack || e.reason.message)) || e.reason)));
  window.__report = report;
  const ce = console.error; console.error = function(){ try { window.__lastErr = "console: " + [].map.call(arguments, String).join(" ").slice(0, 200); } catch(_){} return ce.apply(console, arguments); };
})();
