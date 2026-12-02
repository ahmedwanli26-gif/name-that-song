// GAME REGISTRY – every game on Dîlan, in one place.
// The Games page, the home page and later matchmaking/leaderboards read from here.
// To add a game: add an entry, set status "live" when it is playable, and point `launch` at the button/element that opens it.
//   kind:    "party" (song game, quiz) or "table" (card & board games)
//   status:  "live" | "soon" | "off"
//   launch:  id of the element whose click opens the game (keeps each game's own start-up code untouched)
window.GAME_REGISTRY = [
  { id:"konkan", kind:"table", icon:"🃏", status:"live", launch:"t-konkan", players:"2–4",
    name:{ en:"Konkan", kmr:"Konkan", ckb:"کۆنکان" },
    desc:{ en:"Make sets and runs, open with 51 points and empty your hand first.",
           kmr:"Kom û rêzan çêke, bi 51 xalan veke û pêşî destê xwe vala bike.",
           ckb:"کۆمەڵ و زنجیرە دروست بکە، بە ٥١ خاڵ بیکەرەوە و یەکەم کەس بە دەستت بەتاڵ بکە." },
    modes:{ en:["1 vs 1", "4 players", "Partners 2v2", "Online", "Vs bots"], kmr:["1 li hember 1", "4 lîstikvan", "Hevpar 2v2", "Serhêl", "Li dijî bot"], ckb:["١ بەرامبەر ١", "٤ یاریزان", "هاوبەش ٢v٢", "ئۆنلاین", "دژی بۆت"] },
    rules:{ en:["Two decks with jokers. Everyone gets 14 cards; the first player gets 15 and only throws.",
                "On your turn: take a card from the deck or the top of the discards, lay down sets (3–4 of the same number) and runs (3+ in a row, same suit), then throw one card.",
                "Your first lay-down must be worth 51 points or more. After that you can add cards to any set or run on the table.",
                "Empty your hand to win the round. The others score the cards left in their hand – or 100 if they never opened. Lowest total wins.",
                "Classic rules add: winner −30, a ✋ Hand (all at once) doubles points, and a 🃏 Konkan in the last round wins the whole game."],
            kmr:["Du deste bi joker. Her kes 14 qertan digire; lîstikvanê yekem 15 digire û tenê davêje.",
                "Di dora xwe de: qertekê ji desteyê an ji ser avêtiyan bigire, kom (3–4 heman hejmar) û rêzan (3+ li pey hev, heman reng) deyne, paşê qertekê bavêje.",
                "Danîna te ya yekem divê 51 xal an zêdetir be. Piştre tu dikarî qertan li her kom û rêzeke li ser maseyê zêde bikî.",
                "Destê xwe vala bike da ku gerê qezenc bikî. Yên din xalên qertên di destê xwe de digirin – an 100 heke qet venekiribin. Kêmtirîn giştî qezenc dike.",
                "Qeydên klasîk: serkevtî −30, ✋ Dest (hemû bi carekê) xalan du qat dike, û 🃏 Konkan di gera dawî de tevahiya lîstikê qezenc dike."],
            ckb:["دوو دەستە کاغەز لەگەڵ جۆکەر. هەموو کەس ١٤ کاغەز وەردەگرێت؛ یەکەم یاریزان ١٥ وەردەگرێت و تەنها فڕێدەدات.",
                "لە نۆرەی خۆتدا: کاغەزێک لە دەستەکە یان لەسەر فڕێدراوەکان هەڵبگرە، کۆمەڵ (٣–٤ هەمان ژمارە) و زنجیرە (٣+ بەدوای یەکدا، هەمان جۆر) دابنێ، پاشان کاغەزێک فڕێ بدە.",
                "یەکەم دانانت دەبێت ٥١ خاڵ یان زیاتر بێت. دواتر دەتوانیت کاغەز بخەیتە سەر هەر کۆمەڵ و زنجیرەیەکی سەر مێزەکە.",
                "دەستت بەتاڵ بکە بۆ بردنەوەی گەڕەکە. ئەوانی تر خاڵی کاغەزەکانی دەستیان وەردەگرن – یان ١٠٠ ئەگەر هەرگیز نەیانکردبێتەوە. کەمترین کۆ دەباتەوە.",
                "یاسا کلاسیکەکان: براوە −٣٠، ✋ دەست (هەمووی بە یەکجار) خاڵەکان دوو هێندە دەکات، و 🃏 کۆنکان لە دوایین گەڕدا هەموو یارییەکە دەباتەوە."] } },

  { id:"songs", kind:"party", icon:"🎵", status:"live", launch:"g-songs", players:"1–8",
    name:{ en:"Name That Song!", kmr:"Stranê Bibîne!", ckb:"گۆرانییەکە بدۆزەرەوە!" },
    desc:{ en:"A Kurdish song plays – run to the circle with the right answer before time runs out.",
           kmr:"Stranek kurdî lê dide – berî ku dem biqede bireve xeleka bersiva rast.",
           ckb:"گۆرانییەکی کوردی لێدەدرێت – پێش تەواوبوونی کات ڕابکە بۆ بازنەی وەڵامی ڕاست." },
    modes:{ en:["Solo", "Family on one Wi-Fi", "TV screen", "Elimination"], kmr:["Bi tenê", "Malbat li ser yek Wi-Fi", "Ekrana TV", "Derxistin"], ckb:["تاک", "خێزان لەسەر یەک Wi-Fi", "شاشەی TV", "دەرکردن"] },
    rules:{ en:["A short clip of a Kurdish song plays.", "Walk your character into the circle with the right song (or singer) before the clock runs out.", "Faster right answers and streaks score more. Most points after all songs wins."],
            kmr:["Perçeyeke kurt ji stranekê kurdî lê dide.", "Karakterê xwe bibe nav xeleka strana (an stranbêjê) rast berî ku dem biqede.", "Bersivên rast ên bilez û li pey hev xalên zêdetir didin. Yê ku piştî hemû stranan herî zêde xal hebe qezenc dike."],
            ckb:["پارچەیەکی کورت لە گۆرانییەکی کوردی لێدەدرێت.", "کارەکتەرەکەت ببە ناو بازنەی گۆرانی (یان گۆرانیبێژی) ڕاست پێش تەواوبوونی کات.", "وەڵامی ڕاستی خێرا و بەدوای یەکدا خاڵی زیاتر دەدەن. ئەوەی دوای هەموو گۆرانییەکان زۆرترین خاڵی هەبێت دەباتەوە."] } },

  { id:"who", kind:"party", icon:"👤", status:"live", launch:"g-who", players:"1",
    name:{ en:"Who is it?", kmr:"Ev kî ye?", ckb:"ئەمە کێیە؟" },
    desc:{ en:"Guess the Kurdish singer, poet or legend from clues – 15 questions, 5 minutes.",
           kmr:"Stranbêj, helbestvan an efsaneya kurd ji nîşanan texmîn bike – 15 pirs, 5 deqe.",
           ckb:"گۆرانیبێژ، شاعیر یان ئەفسانەی کورد لە نیشانەکانەوە بزانە – ١٥ پرسیار، ٥ خولەک." },
    modes:{ en:["Mixed", "Music", "Poets & writers", "History", "Folk tales & film"], kmr:["Tevlihev", "Muzîk", "Helbestvan û nivîskar", "Dîrok", "Çîrok û fîlm"], ckb:["تێکەڵ", "مۆسیقا", "شاعیر و نووسەر", "مێژوو", "چیرۆک و فیلم"] },
    rules:{ en:["Read the first clue and pick one of four names – fewer clues means more points.", "Some questions show a photo, ask who was born first, or which one doesn't belong.", "You have 5 minutes for 15 questions."],
            kmr:["Nîşana yekem bixwîne û yek ji çar navan hilbijêre – nîşanên kêmtir xalên zêdetir.", "Hin pirs wêneyekê nîşan didin, dipirsin kî berê ji dayik bû, an kîjan ne ji wan e.", "5 deqeyên te ji bo 15 pirsan hene."],
            ckb:["یەکەم نیشانە بخوێنەرەوە و یەکێک لە چوار ناو هەڵبژێرە – نیشانەی کەمتر خاڵی زیاتر.", "هەندێک پرسیار وێنەیەک پیشان دەدەن، دەپرسن کێ زووتر لەدایک بووە، یان کامیان جیاوازە.", "٥ خولەکت هەیە بۆ ١٥ پرسیار."] } },

  { id:"trix",   kind:"table", icon:"👑", status:"live", launch:"t-trix",   players:"4",   name:{ en:"Trix", kmr:"Trix", ckb:"تریکس" },
    desc:{ en:"Four kingdoms, five contracts – avoid the King of Hearts, queens and diamonds, then race in the Trix.", kmr:"Çar padîşahî, pênc peyman – xwe ji Şahê Dilan, şahbanûyan û xişt dûr bigire, paşê di Trixê de bilez be.", ckb:"چوار پاشایەتی، پێنج گرێبەست – خۆت لە پاشای دڵ، شاژنەکان و خشت بپارێزە، پاشان لە تریکسدا خێرا بە." },
    modes:{ en:["4 players", "4 kingdoms × 5 contracts", "Doubling"], kmr:["4 lîstikvan", "4 padîşahî × 5 peyman", "Du qat"], ckb:["4 یاریزان", "4 پاشایەتی × 5 گرێبەست", "دووقاتکردن"] },
    rules:{ en:["4 players, each for themselves, 13 cards each. 4 kingdoms: the 7♥ holder owns the first, then it passes to the right.", "The owner picks each of the 5 contracts once and leads. Follow suit if you can; the highest card of the suit led wins.", "👑 King of Hearts −75 · 👸 Queens −25 each · ♦️ Diamonds −10 each · ✋ Ltoosh −15 per trick.", "🃏 Trix: build each suit from the Jack up to the Ace and down to the 2. Play if you can, otherwise pass. Finishing 1st–4th = +200 / 150 / 100 / 50.", "Doubling: show the King of Hearts or a Queen – whoever takes it loses double and you gain its value. Highest total after 4 kingdoms wins."],
            kmr:["4 lîstikvan, her yek ji bo xwe, her yek 13 qert. 4 padîşahî: yê 7♥ heye ya yekem digire, paşê diçe rastê.", "Xwedî her yek ji 5 peymanan carekê hildibijêre û dest pê dike. Heke hebe heman rengî bavêje; qerta herî bilind a rengê destpêkê digire.", "👑 Şahê Dilan −75 · 👸 Şahbanû her yek −25 · ♦️ Xişt her yek −10 · ✋ Lef her yek −15.", "🃏 Trix: her rengî ji Xortî ber bi Asê ve û ber bi 2-yê ve ava bike. Heke dikarî bavêje, wekî din derbas be. Yekem–çarem = +200 / 150 / 100 / 50.", "Du qat: Şahê Dilan an Şahbanûyekê nîşan bide – yê bigire du qat winda dike û tu nirxa wê qezenc dikî. Piştî 4 padîşahiyan yê herî zêde qezenc dike."],
            ckb:["4 یاریزان، هەر یەک بۆ خۆی، هەر یەک 13 کاغەز. 4 پاشایەتی: ئەوەی 7♥ ی هەیە یەکەمیان دەبات، پاشان بۆ ڕاست دەڕوات.", "خاوەنەکە هەر یەک لە 5 گرێبەست جارێک هەڵدەبژێرێت و دەست پێدەکات. ئەگەر هەتبێت هەمان جۆر دابنێ؛ بەرزترین کاغەزی جۆری یەکەم دەبات.", "👑 پاشای دڵ −75 · 👸 شاژن هەر یەک −25 · ♦️ خشت هەر یەک −10 · ✋ دەست هەر یەک −15.", "🃏 تریکس: هەر جۆرێک لە کوڕەوە بەرەو ئاس و بەرەو 2 دروست بکە. ئەگەر توانیت دایبنێ، ئەگەرنا تێپەڕە. یەکەم–چوارەم = +200 / 150 / 100 / 50.", "دووقات: پاشای دڵ یان شاژنێک پیشان بدە – ئەوەی بیبات دووقات دەدۆڕێت و تۆ نرخەکەی دەبەیتەوە. دوای 4 پاشایەتی زۆرترین دەباتەوە."] } },
  { id:"tawle",  kind:"table", icon:"🎲", status:"soon", launch:"t-tawle",  players:"2",   name:{ en:"Tawle", kmr:"Tavle", ckb:"تاوڵە" },
    desc:{ en:"The board game everyone's uncle is unbeatable at.", kmr:"Lîstika ser text ku apê her kesî tê de nayê têkbirin.", ckb:"یاریی سەر تەختە کە مامی هەموو کەسێک تێیدا نابەزێت." } },
  { id:"domino", kind:"table", icon:"🁫", status:"soon", launch:"t-domino", players:"2–4", name:{ en:"Domino", kmr:"Domîno", ckb:"دۆمینۆ" },
    desc:{ en:"Match the ends, empty your hand, first to 100.", kmr:"Seriyan li hev bîne, destê xwe vala bike, yê pêşî bigihîje 100.", ckb:"سەرەکان یەک بخە، دەستت بەتاڵ بکە، یەکەم کەس بگاتە ١٠٠." } },
  { id:"pasra",  kind:"table", icon:"🎴", status:"live", launch:"t-pasra",  players:"2",   name:{ en:"Pasra", kmr:"Pasra", ckb:"پاسرە" },
    desc:{ en:"Capture cards from the table – match the top card, Jacks sweep everything, a Pasra is worth 10.", kmr:"Qertan ji ser maseyê bigire – heman hejmar bîne, Xort her tiştî paqij dike, Pasra 10 xal e.", ckb:"کاغەز لەسەر مێزەکە بگرە – هەمان ژمارە بهێنە، کوڕ هەموو شت پاک دەکاتەوە، پاسرە 10 خاڵە." },
    modes:{ en:["1 vs 1", "Vs bot", "To 51 / 101 / 151"], kmr:["1 li hember 1", "Li dijî bot", "Heta 51 / 101 / 151"], ckb:["١ بەرامبەر ١", "دژی بۆت", "تا 51 / 101 / 151"] },
    rules:{ en:["52 cards. Four go in the middle (only the top one face up) and everyone gets 4. When hands are empty, 4 more each.", "Play one card on the pile. The same number as the top card takes the whole pile. A Jack takes the pile whatever is on top.", "Taking a pile of just one card with the same number is a Pasra: +10 (a Jack on a Jack: +20).", "Points: Aces and Jacks 1, 2♣ 2, 10♦ 3, and 3 for the most cards. The last cards go to whoever took last. First to the target wins."],
            kmr:["52 qert. Çar diçin navê (tenê ya jorîn vekirî) û her kes 4 digire. Gava dest vala bin, her kes 4 din digire.", "Qertekê li ser komê deyne. Heman hejmar bi ya jorîn re hemû komê digire. Xort çi li jor be komê digire.", "Girtina komeke ku tenê yek qert tê de ye bi heman hejmarê Pasra ye: +10 (Xort li ser Xort: +20).", "Xal: As û Xort 1, 2♣ 2, 10♦ 3, û 3 ji bo herî zêde qert. Qertên dawî diçin cem yê dawî girtî. Yê pêşî bigihîje armancê qezenc dike."],
            ckb:["52 کاغەز. چوار دەچنە ناوەڕاست (تەنها سەرەوەکەی ڕووکراوە) و هەر کەس 4 وەردەگرێت. کاتێک دەستەکان بەتاڵ دەبن، هەر کەس 4 ی تر.", "کاغەزێک لەسەر کۆمەڵەکە دابنێ. هەمان ژمارەی کاغەزی سەرەوە هەموو کۆمەڵەکە دەبات. کوڕ هەرچی لە سەرەوە بێت کۆمەڵەکە دەبات.", "بردنی کۆمەڵێک کە تەنها یەک کاغەزی تێدایە بە هەمان ژمارە پاسرەیە: +10 (کوڕ لەسەر کوڕ: +20).", "خاڵ: ئاس و کوڕ 1، 2♣ 2، 10♦ 3، و 3 بۆ زۆرترین کاغەز. دوایین کاغەزەکان بۆ دوایین بردوو دەچن. یەکەم کەس بگاتە ئامانج دەیباتەوە."] } },
  { id:"okey",   kind:"table", icon:"🔢", status:"soon", launch:"t-okey",   players:"4",   name:{ en:"Okey", kmr:"Okey", ckb:"ئۆکەی" },
    desc:{ en:"Tiles instead of cards: build runs and sets, find the joker.", kmr:"Li şûna qertan kevir: rêz û koman çêke, okeyê bibîne.", ckb:"لە جیاتی کاغەز بەرد: زنجیرە و کۆمەڵ دروست بکە، جۆکەرەکە بدۆزەرەوە." } },
  { id:"batak",  kind:"table", icon:"♠️", status:"soon", launch:"t-batak",  players:"4",   name:{ en:"Batak · Hokm", kmr:"Batak · Hokm", ckb:"باتاک · حوکم" },
    desc:{ en:"Bid your tricks, pick trumps, then make your bid.", kmr:"Lefên xwe bibêje, hokmê hilbijêre, paşê soza xwe bîne cih.", ckb:"دەستەکانت بڵێ، حوکم هەڵبژێرە، پاشان بەڵێنەکەت جێبەجێ بکە." } },
  { id:"g41",    kind:"table", icon:"♣️", status:"soon", launch:"t-g41",    players:"4",   name:{ en:"41", kmr:"41", ckb:"٤١" },
    desc:{ en:"Partners bid and play with hearts as trumps – first team to 41.", kmr:"Hevpar soz didin û bi dilan wek hokm dilîzin – tîma yekem a bigihîje 41.", ckb:"هاوبەشەکان بەڵێن دەدەن و بە دڵ وەک حوکم یاری دەکەن – یەکەم تیم بگاتە ٤١." } },
  { id:"dame",   kind:"table", icon:"⚫", status:"soon", launch:"t-dame",   players:"2",   name:{ en:"Dame", kmr:"Dame", ckb:"دامە" },
    desc:{ en:"Draughts on the board – jump and capture.", kmr:"Dame li ser text – biperîne û bigire.", ckb:"دامە لەسەر تەختە – باز بدە و بیگرە." } }
];

window.GAME_REGISTRY.push({ id:"mines", kind:"solo", icon:"💣", status:"live", launch:"t-mines", players:"1",
  name:{ en:"Minesweeper", kmr:"Mayînrêj", ckb:"مینڕێژ" },
  desc:{ en:"Open every square without a mine – the numbers tell you how many mines are next door.", kmr:"Her çarçoveya bê mayîn veke – hejmar dibêjin çend mayîn li cîran in.", ckb:"هەموو چوارگۆشەیەکی بێ مین بکەرەوە – ژمارەکان دەڵێن چەند مین لە تەنیشتن." },
  modes:{ en:["Easy 9×9", "Medium 16×16", "Hard 30×16"], kmr:["Hêsan 9×9", "Navîn 16×16", "Dijwar 30×16"], ckb:["ئاسان 9×9", "مامناوەند 16×16", "قورس 30×16"] },
  rules:{ en:["Tap a square to open it. Your first tap is always safe.", "A number shows how many of the 8 squares around it hide a mine.", "Long-press (or right-click, or use 🚩 mode) to flag a mine.", "Tap an opened number whose flags are all placed to open the squares around it.", "Open every safe square to win. Open a mine and you lose."],
          kmr:["Li çarçoveyekê bitikîne da ku veke. Tikandina yekem her tim ewle ye.", "Hejmar nîşan dide ka di 8 çarçoveyên dorê de çend mayîn hene.", "Ji bo alayê dirêj bitikîne (an bişkoka rastê, an moda 🚩).", "Li hejmareke vekirî ya ku alayên wê temam in bitikîne da ku dora wê vebe.", "Hemû çarçoveyên ewle veke û qezenc bike. Mayînek veke û tu winda dikî."],
          ckb:["کرتە لە چوارگۆشەیەک بکە بۆ کردنەوەی. یەکەم کرتە هەمیشە بێ مەترسییە.", "ژمارە پیشانی دەدات لە 8 چوارگۆشەی دەوروبەر چەند مین هەیە.", "بۆ ئاڵا درێژ دابگرە (یان کرتەی ڕاست، یان دۆخی 🚩).", "کرتە لە ژمارەیەکی کراوە بکە کە ئاڵاکانی تەواون بۆ کردنەوەی دەوروبەری.", "هەموو چوارگۆشە بێ مەترسییەکان بکەرەوە بۆ بردنەوە. مینێک بکەرەوە و دەدۆڕێیت."] } });

window.GAME_REGISTRY.splice(1, 0, { id:"tarneeb", kind:"table", icon:"♠️", status:"live", launch:"t-tarneeb", players:"4 (2v2)",
  name:{ en:"Tarneeb", kmr:"Tarnîb", ckb:"تەرنیب" },
  desc:{ en:"Bid for tricks with your partner, pick the trump suit and make your bid.", kmr:"Bi hevpişkê xwe re li ser lefan soz bide, hokmê hilbijêre û soza xwe bîne cih.", ckb:"لەگەڵ هاوبەشەکەت بەڵێن لەسەر دەستەکان بدە، حوکم هەڵبژێرە و بەڵێنەکەت جێبەجێ بکە." },
  modes:{ en:["2 vs 2 partners", "To 31 / 41 / 61"], kmr:["2 li hember 2", "Heta 31 / 41 / 61"], ckb:["٢ بەرامبەر ٢", "تا 31 / 41 / 61"] },
  rules:{ en:["4 players, partners sit opposite. 13 cards each; play goes counter-clockwise.", "Bid 7–13 tricks or pass; each bid must be higher, and a player who passes is out of the bidding. If everyone passes, the cards are dealt again.", "The highest bidder chooses the trump suit and leads. Follow suit if you can. The highest trump wins, otherwise the highest card of the suit led. The trick winner leads next.", "Bid made: your team scores the tricks it took (all 13 = 16, bid 13 and made = 26); the other team scores nothing.", "Bid failed: your team loses the bid (bid 13 failed = −16) and the other team scores its tricks. First team to the target wins."],
          kmr:["4 lîstikvan, hevpişk li hember hev rûdinin. Her yek 13 qert; lîstik berevajî saetê diçe.", "7–13 lef soz bide an derbas bibe; her soz divê bilindtir be, yê derbas bû ji sozdanê derdikeve. Heke her kes derbas bibe, qert ji nû ve tên belavkirin.", "Yê herî bilind hokmê hildibijêre û dest pê dike. Heke hebe heman rengî bavêje. Hokma herî bilind digire, wekî din qerta herî bilind a rengê destpêkê. Yê lef girt dest pê dike.", "Soz hat cih: koma te lefên xwe digire (hemû 13 = 16, 13 got û anî = 26); koma din tiştekî nagire.", "Soz neçû cih: koma te soza xwe winda dike (13 neanî = −16) û koma din lefên xwe digire. Koma pêşî bigihîje armancê qezenc dike."],
          ckb:["4 یاریزان، هاوبەشەکان بەرامبەر یەک دادەنیشن. هەر یەک 13 کاغەز؛ یاری پێچەوانەی کاتژمێر دەڕوات.", "7–13 دەست بەڵێن بدە یان تێپەڕە؛ هەر بەڵێنێک دەبێت بەرزتر بێت، ئەوەی تێپەڕی لە بەڵێندان دەردەچێت. ئەگەر هەموو تێپەڕین، کاغەزەکان دووبارە دابەش دەکرێنەوە.", "بەرزترین کەس حوکم هەڵدەبژێرێت و دەست پێدەکات. ئەگەر هەتبێت هەمان جۆر دابنێ. بەرزترین حوکم دەبات، ئەگەرنا بەرزترین کاغەزی جۆری یەکەم. براوەی دەست دەست پێدەکات.", "بەڵێن جێبەجێ بوو: تیمەکەت دەستەکانی دەبات (هەموو 13 = 16، 13 گوت و بردی = 26)؛ تیمەکەی تر هیچ نابات.", "بەڵێن نەچووە سەر: تیمەکەت بەڵێنەکەی لێ کەم دەکرێتەوە (13 نەبرد = −16) و تیمەکەی تر دەستەکانی دەبات. یەکەم تیم بگاتە ئامانج دەیباتەوە."] } });

// Extra (temporary) languages from i18n/*.js fill in name, desc, modes and rules.
Object.entries(window.DILAN_I18N || {}).forEach(([l, o]) => {
  const gs = o.games || {};
  window.GAME_REGISTRY.forEach(g => { const x = gs[g.id]; if (!x) return; ["name", "desc", "modes", "rules"].forEach(f => { if (x[f]) { g[f] = g[f] || {}; g[f][l] = x[f]; } }); });
});
