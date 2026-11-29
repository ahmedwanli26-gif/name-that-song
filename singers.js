// SINGER INFO - used to make "guess the singer" fair and harder.
// For each singer:  [ type, era ]
//   type: "f" = female, "m" = male, "g" = band / group
//   era:  "classic" (older / traditional) or "modern" (newer)
// Wrong answers are picked from singers of the SAME type, and the same era when possible,
// so a woman's voice never gives the answer away.
// "extra: true" means the singer is only used as a wrong answer (no songs in the game).

window.SINGERS = {
  // ---- female ----
  "Aynur":            ["f", "modern"],
  "Rojda":            ["f", "modern"],
  "Xece":             ["f", "modern"],
  "Ruken":            ["f", "modern"],
  "Ayşe Şan":         ["f", "classic", { extra:true }],
  "Meryem Xan":       ["f", "classic", { extra:true }],
  "Gulîstan Perwer":  ["f", "classic", { extra:true }],
  "Dashni Morad":     ["f", "modern",  { extra:true }],
  "Zara":             ["f", "modern",  { extra:true }],
  "Nûdem Durak":      ["f", "modern",  { extra:true }],

  // ---- male ----
  "Şivan Perwer":     ["m", "classic"],
  "Ciwan Haco":       ["m", "classic"],
  "Naser Razzazi":    ["m", "classic"],
  "Hesen Zîrek":      ["m", "classic"],
  "Beytocan":         ["m", "classic"],
  "Tahsin Taha":      ["m", "classic"],
  "Huseyne Omerî":    ["m", "classic"],
  "Kasım Taşdoğan":   ["m", "classic"],
  "Hozan Serhad":     ["m", "classic"],
  "Nizamettin Ariç":  ["m", "classic"],
  "Ferhat Tunç":      ["m", "classic"],
  "Hozan Aydîn":      ["m", "classic"],
  "Zakaria Abdulla":  ["m", "modern"],
  "Mem Ararat":       ["m", "modern"],
  "Mehmet Atlı":      ["m", "modern"],
  "Navid Zardi":      ["m", "modern"],
  "Xero Abbas":       ["m", "modern"],
  "Yahhya":           ["m", "modern"],
  "Hozan Dîno":       ["m", "modern"],
  "Hejar Seyda":      ["m", "modern"],
  "Hesen Şerîf":      ["m", "modern"],
  "Mikail Aslan":     ["m", "modern"],
  "Seyda Perinçek":   ["m", "modern"],
  "Diyar":            ["m", "modern"],

  // ---- bands / groups ----
  "Koma Amed":        ["g", "classic"],
  "Koma Wetan":       ["g", "classic"],
  "Koma Çiya":        ["g", "classic"],
  "Koma Nurhak":      ["g", "classic"],
  "Koma Berxwedan":   ["g", "classic"],
  "Çar Newa":         ["g", "modern"]
};
