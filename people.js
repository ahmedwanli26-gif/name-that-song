// PEOPLE for the "Who is it?" quiz.
// group: "art" (singers, musicians, film makers) or "legend" (history, poetry, folk tales)
// clues go from hard to easy; each has English (en), Kurmanji (kmr) and Sorani (ckb).
// photo / credit are filled in when a free-to-use photo exists (photos/people/...).

window.PEOPLE = [
  // ---------------- hunermend ----------------
  { id:"sivan", name:"Şivan Perwer", photo:"photos/people/sivan.jpg", credit:"Ridvano · CC BY-SA 4.0 · Wikimedia Commons", group:"art", clues:{
    en:["Spent decades singing in exile in Europe", "Born in Siverek in 1955 and plays the tembûr", "Sang \"Kî ne em?\" – often called the voice of Kurdistan"],
    kmr:["Bi dehan salan li Ewropayê di sirgûnê de stran got", "Sala 1955an li Sêwregê ji dayik bû û tembûrê lê dixe", "\"Kî ne em?\" strand – jê re dibêjin dengê Kurdistanê"],
    ckb:["چەندین دەیە لە ئەورووپا لە دووری وڵات گۆرانیی گوت", "ساڵی ١٩٥٥ لە سێوەرەک لەدایک بووە و تەمبوور لێدەدات", "«کی نە ئەم؟»ی گوتووە – پێی دەڵێن دەنگی کوردستان"] } },
  { id:"ciwan", name:"Ciwan Haco", photo:"photos/people/ciwan.jpg", credit:"Claus Weinberg · CC0 · Wikimedia Commons", group:"art", clues:{
    en:["Mixes Kurdish songs with jazz, rock and pop", "Born in Qamişlo in 1957, lives in Norway", "Sang \"Lawê Min\" and \"Xerîbî\""],
    kmr:["Stranên kurdî bi caz, rock û popê re dike yek", "Sala 1957an li Qamişlo ji dayik bû, li Norwêcê dijî", "\"Lawê Min\" û \"Xerîbî\" strandine"],
    ckb:["گۆرانیی کوردی لەگەڵ جاز و ڕۆک و پۆپ تێکەڵ دەکات", "ساڵی ١٩٥٧ لە قامیشلۆ لەدایک بووە و لە نەرویج دەژی", "«لاوێ من» و «خەریبی»ی گوتووە"] } },
  { id:"aynur", name:"Aynur Doğan", photo:"photos/people/aynur.jpg", credit:"Carlos Fernández San Millán · CC BY-SA 2.0 · Wikimedia Commons", group:"art", clues:{
    en:["A court in Turkey once banned one of her albums", "Comes from Çemişgezek in Dersim and sang in the film \"Crossing the Bridge\"", "Her album \"Keçe Kurdan\" made her famous"],
    kmr:["Carekê dadgehekê li Tirkiyeyê albûmeke wê qedexe kir", "Ji Çemişgezeka Dêrsimê ye û di fîlma \"Crossing the Bridge\" de stran got", "Albûma wê \"Keçe Kurdan\" ew navdar kir"],
    ckb:["جارێک دادگایەک لە تورکیا یەکێک لە ئەلبوومەکانی قەدەغە کرد", "خەڵکی چەمیشگەزەکی دێرسیمە و لە فیلمی «Crossing the Bridge» گۆرانیی گوت", "ئەلبوومی «کچێ کوردان» ناوداری کرد"] } },
  { id:"sexo", name:"Mihemed Şêxo", photo:"photos/people/sexo.jpg", credit:"Brâhîm Şêxo · CC BY-SA 3.0 · Wikimedia Commons", group:"art", clues:{
    en:["Played the buzuq, a long-necked lute", "From near Qamişlo, he died young in 1989", "His song \"Ey Felek\" is a classic"],
    kmr:["Buzuq lê dixist, amûreke bi stûyê dirêj", "Ji nêzî Qamişlo bû, sala 1989an ciwan wefat kir", "Strana wî \"Ey Felek\" klasîk e"],
    ckb:["بوزووقی لێدەدا، ئامێرێکی ملدرێژ", "خەڵکی نزیک قامیشلۆ بوو و ساڵی ١٩٨٩ بە گەنجی کۆچی دوایی کرد", "گۆرانیی «ئەی فەلەک»ی کلاسیکە"] } },
  { id:"cizrawi", name:"Mihemed Arif Cizrawî", group:"art", clues:{
    en:["For decades his voice was heard on Baghdad radio's Kurdish service", "A dengbêj born in 1912", "From Cizîra Botan – sang \"Ez Kevokim\""],
    kmr:["Bi dehan salan dengê wî li beşa kurdî ya radyoya Bexdayê dihat", "Dengbêjek ku sala 1912an ji dayik bû", "Ji Cizîra Botan – \"Ez Kevokim\" strand"],
    ckb:["چەندین دەیە دەنگی لە بەشی کوردیی ڕادیۆی بەغدا دەبیسترا", "دەنگبێژێک کە ساڵی ١٩١٢ لەدایک بووە", "خەڵکی جزیرەی بۆتان – «ئەز کەوۆکم»ی گوت"] } },
  { id:"zirek", name:"Hesen Zîrek", photo:"photos/people/zirek.jpg", credit:"Bukani · Public domain · Wikimedia Commons", group:"art", clues:{
    en:["Travelled from village to village and recorded hundreds of songs", "Lived from 1921 to 1972", "A legend of Sorani song from the Bokan area"],
    kmr:["Gund bi gund geriya û bi sedan stran tomar kirin", "Ji 1921ê heta 1972an jiya", "Efsaneya strana soranî ji herêma Bokanê"],
    ckb:["گوند بە گوند گەڕا و سەدان گۆرانیی تۆمار کرد", "لە ١٩٢١ تا ١٩٧٢ ژیا", "ئەفسانەی گۆرانیی سۆرانی لە ناوچەی بۆکان"] } },
  { id:"razzazi", name:"Naser Razzazi", photo:"photos/people/razzazi.jpg", credit:"NET TV · CC BY 3.0 · Wikimedia Commons", group:"art", clues:{
    en:["Spent many years in exile in Sweden", "A Sorani singer born in Sine (Sanandaj) in 1955", "Sang \"Barane\" and \"Berzî Berzî\""],
    kmr:["Gelek salan li Swêdê di sirgûnê de ma", "Stranbêjekî soranî ye, sala 1955an li Sine ji dayik bû", "\"Barane\" û \"Berzî Berzî\" strandine"],
    ckb:["چەندین ساڵ لە سوید لە دووری وڵات ژیا", "گۆرانیبێژێکی سۆرانییە، ساڵی ١٩٥٥ لە سنە لەدایک بووە", "«بارانە» و «بەرزی بەرزی»ی گوتووە"] } },
  { id:"aysesan", name:"Ayşe Şan", photo:"photos/people/aysesan.jpg", credit:"VOA Kurmanji · Public domain · Wikimedia Commons", group:"art", clues:{
    en:["A woman dengbêj whose father was a dengbêj too", "Born in Amed in 1938, died in Izmir in 1996", "One of the first famous Kurdish women singers – \"Heywax Dayê\""],
    kmr:["Dengbêjeke jin ku bavê wê jî dengbêj bû", "Sala 1938an li Amedê ji dayik bû, sala 1996an li Îzmîrê wefat kir", "Yek ji yekemîn stranbêjên jin ên kurd ên navdar – \"Heywax Dayê\""],
    ckb:["دەنگبێژێکی ژن کە باوکیشی دەنگبێژ بوو", "ساڵی ١٩٣٨ لە ئامەد لەدایک بووە و ساڵی ١٩٩٦ لە ئیزمیر کۆچی دوایی کرد", "یەکێک لە یەکەمین گۆرانیبێژە ژنە ناودارەکانی کورد – «هەیواخ دایێ»"] } },
  { id:"xaco", name:"Karapetê Xaço", group:"art", clues:{
    en:["Lived to be more than 100 years old", "An Armenian who sang in Kurdish on Radio Yerevan", "A legendary dengbêj – \"Lawikê Metînî\""],
    kmr:["Ji 100 salî zêdetir jiya", "Ermeniyek bû ku li radyoya Êrîvanê bi kurdî stran got", "Dengbêjekî efsanewî – \"Lawikê Metînî\""],
    ckb:["زیاتر لە ١٠٠ ساڵ ژیا", "ئەرمەنییەک بوو کە لە ڕادیۆی یەریڤان بە کوردی گۆرانیی گوت", "دەنگبێژێکی ئەفسانەیی – «لاوکێ مەتینی»"] } },
  { id:"kaya", name:"Ahmet Kaya", photo:"photos/people/kaya.jpg", credit:"www.ahmetkaya.com · CC BY-SA 3.0 · Wikimedia Commons", group:"art", clues:{
    en:["Sang mostly in Turkish, but was proud to be Kurdish", "In 1999 he said on stage he would sing in Kurdish – and was attacked for it", "Born in Malatya, died in exile in Paris in 2000"],
    kmr:["Bi piranî bi tirkî stran got, lê bi kurdbûna xwe serbilind bû", "Sala 1999an li ser dikê got ez ê bi kurdî bistiranim – û jê re êrîş kirin", "Li Meletiyê ji dayik bû, sala 2000an li Parîsê di sirgûnê de wefat kir"],
    ckb:["زۆرتر بە تورکی گۆرانیی گوت، بەڵام شانازیی بە کوردبوونی خۆیەوە دەکرد", "ساڵی ١٩٩٩ لەسەر شانۆ گوتی بە کوردی گۆرانی دەڵێم – و هێرشیان کردە سەری", "لە مەلاتیە لەدایک بووە و ساڵی ٢٠٠٠ لە پاریس لە دووری وڵات کۆچی دوایی کرد"] } },
  { id:"aric", name:"Nizamettin Ariç", group:"art", clues:{
    en:["Both a singer and a film director", "Made the film \"Klamek ji bo Beko\" and lives in Germany", "Born in Agirî – sang \"Lorkê Lorkê\""],
    kmr:["Hem stranbêj e hem jî derhênerê fîlman e", "Fîlma \"Klamek ji bo Beko\" çêkir û li Almanyayê dijî", "Li Agiriyê ji dayik bû – \"Lorkê Lorkê\" strand"],
    ckb:["هەم گۆرانیبێژە و هەم دەرهێنەری فیلم", "فیلمی «کلامەک ژ بۆ بەکۆ»ی دروست کرد و لە ئەڵمانیا دەژی", "لە ئاگری لەدایک بووە – «لۆرکێ لۆرکێ»ی گوت"] } },
  { id:"aslan", name:"Mikail Aslan", group:"art", clues:{
    en:["Sings mostly in Zazakî (Kirmanckî)", "A musician from Dersim", "Sang \"Çem Vano\" and \"Dilo Dilo\""],
    kmr:["Bi piranî bi zazakî (kirmanckî) distrê", "Muzîkjenek ji Dêrsimê", "\"Çem Vano\" û \"Dilo Dilo\" strandine"],
    ckb:["زۆرتر بە زازاکی (کرمانجکی) گۆرانی دەڵێت", "مۆسیقاژەنێک لە دێرسیم", "«چەم ڤانۆ» و «دلۆ دلۆ»ی گوتووە"] } },
  { id:"guney", name:"Yılmaz Güney", group:"art", clues:{
    en:["Wrote some of his films while he was in prison", "As an actor he was called the \"Ugly King\"", "His film \"Yol\" won the Palme d'Or at Cannes in 1982"],
    kmr:["Hin fîlmên xwe di girtîgehê de nivîsandin", "Wek lîstikvan jê re digotin \"Qralê Kirêt\"", "Fîlma wî \"Yol\" sala 1982an li Kanê Xelata Palmiya Zêrîn wergirt"],
    ckb:["هەندێک لە فیلمەکانی لە زینداندا نووسی", "وەک ئەکتەر پێیان دەگوت «پاشای ناشیرین»", "فیلمی «یۆل» ساڵی ١٩٨٢ خەڵاتی دارخورمای زێڕینی کانی بردەوە"] } },
  { id:"ghobadi", name:"Bahman Ghobadi", photo:"photos/people/ghobadi.jpg", credit:"Neva Micheva · CC BY 2.5 · Wikimedia Commons", group:"art", clues:{
    en:["Makes films about life on the Iran–Iraq border", "Born in Bane in 1969; made \"Turtles Can Fly\"", "His first film, \"A Time for Drunken Horses\", won a prize at Cannes in 2000"],
    kmr:["Fîlman li ser jiyana li ser sînorê Îran û Iraqê çêdike", "Sala 1969an li Baneyê ji dayik bû; fîlma \"Kûsî jî difirin\" çêkir", "Fîlma wî ya yekem \"Demek ji bo hespên serxweş\" sala 2000an li Kanê xelat wergirt"],
    ckb:["فیلم دەربارەی ژیان لەسەر سنووری ئێران و عێراق دروست دەکات", "ساڵی ١٩٦٩ لە بانە لەدایک بووە؛ فیلمی «کیسەڵەکانیش دەفڕن»ی دروست کرد", "یەکەم فیلمی «کاتێک بۆ مەستیی ئەسپەکان» ساڵی ٢٠٠٠ لە کان خەڵاتی وەرگرت"] } },
  { id:"kamkars", name:"Kamkars", group:"art", clues:{
    en:["Not one person, but a whole family", "Seven brothers and a sister, taught by their father Hassan", "A band from Sine famous for daf, tembûr and folk songs"],
    kmr:["Ne yek kes e, malbatek e", "Heft bira û xwişkek, bavê wan Hesen mamosteyê wan bû", "Komeke ji Sine ku bi def, tembûr û stranên gelêrî navdar e"],
    ckb:["یەک کەس نییە، بەڵکو خێزانێکە", "حەوت برا و خوشکێک، باوکیان حەسەن مامۆستایان بوو", "گرووپێک لە سنە کە بە دەف و تەمبوور و گۆرانیی فۆلکلۆری ناودارە"] } },

  // ---------------- legends ----------------
  { id:"xani", name:"Ehmedê Xanî", photo:"photos/people/xani.jpg", credit:"Diyar Muhammed · CC BY-SA 4.0 · Wikimedia Commons", group:"legend", clues:{
    en:["Wrote that the Kurds needed a ruler of their own", "Lived from 1650 to 1707; his tomb is in Bazîd", "Wrote the epic \"Mem û Zîn\""],
    kmr:["Nivîsand ku pêwîstiya kurdan bi mîrekî ji xwe heye", "Ji 1650ê heta 1707an jiya; gora wî li Bazîdê ye", "Destana \"Mem û Zîn\" nivîsand"],
    ckb:["نووسی کە کورد پێویستی بە فەرمانڕەوایەکی خۆی هەیە", "لە ١٦٥٠ تا ١٧٠٧ ژیا؛ گۆڕەکەی لە بایەزیدە", "داستانی «مەم و زین»ی نووسی"] } },
  { id:"ciziri", name:"Melayê Cizîrî", group:"legend", clues:{
    en:["A Sufi poet who wrote about divine love", "Buried at the Red Madrasa (Medreseya Sor)", "The great classical poet of Cizîr, author of the \"Dîwan\""],
    kmr:["Helbestvanekî sofî ku li ser evîna xwedayî nivîsî", "Li Medreseya Sor hatiye veşartin", "Helbestvanê klasîk ê mezin ê Cizîrê, xwediyê \"Dîwan\"ê"],
    ckb:["شاعیرێکی سۆفی کە دەربارەی خۆشەویستیی خودایی نووسی", "لە مەدرەسەی سوور نێژراوە", "شاعیری کلاسیکی گەورەی جزیرە، خاوەنی «دیوان»"] } },
  { id:"teyran", name:"Feqiyê Teyran", group:"legend", clues:{
    en:["Wrote the long poem \"Şêxê Sen'an\"", "A poet from Miks, near Wan, in the 1600s", "His name means \"the student of the birds\""],
    kmr:["Helbesta dirêj \"Şêxê Sen'an\" nivîsand", "Helbestvanek ji Miksê, li nêzî Wanê, di sedsala 17an de", "Navê wî tê wateya \"feqiyê çûkan\""],
    ckb:["شیعری درێژی «شێخی سەنعان»ی نووسی", "شاعیرێک لە میکس، نزیک وان، لە سەدەی ١٧", "ناوەکەی واتە «فەقێی باڵندەکان»"] } },
  { id:"saladin", name:"Selahaddînê Eyûbî", group:"legend", clues:{
    en:["Founded a dynasty that ruled Egypt and Syria", "Born in Tikrît around 1137", "Won at Hattin and took Jerusalem in 1187"],
    kmr:["Xanedaneke ku li Misir û Sûriyê hukim kir damezrand", "Nêzîkî sala 1137an li Tikrîtê ji dayik bû", "Li Hitînê bi ser ket û sala 1187an Qudsê girt"],
    ckb:["بنەماڵەیەکی دامەزراند کە فەرمانڕەوایی میسر و سووریای کرد", "نزیکەی ساڵی ١١٣٧ لە تکریت لەدایک بووە", "لە حەتین سەرکەوت و ساڵی ١١٨٧ قودسی گرت"] } },
  { id:"qazi", name:"Qazî Mihemed", photo:"photos/people/qazi.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Led a Kurdish state that lasted less than a year", "Executed in Çarçira square on 31 March 1947", "President of the Kurdish Republic of Mehabad (1946)"],
    kmr:["Serokatiya dewleteke kurdî kir ku ji salekê kêmtir dom kir", "Di 31ê Adara 1947an de li meydana Çarçirayê hate darvekirin", "Serokê Komara Kurdistanê ya Mehabadê (1946)"],
    ckb:["سەرۆکایەتیی دەوڵەتێکی کوردیی کرد کە کەمتر لە ساڵێک مایەوە", "لە ٣١ی مارتی ١٩٤٧ لە مەیدانی چوارچرا لە سێدارە درا", "سەرۆکی کۆماری کوردستان لە مەهاباد (١٩٤٦)"] } },
  { id:"barzani", name:"Mistefa Barzanî", photo:"photos/people/barzani.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Spent eleven years in exile in the Soviet Union", "Led the Kurdish movement in Iraq; died in 1979", "Commander of the Mehabad Republic's army – \"Mele Mistefa\""],
    kmr:["Yanzdeh salan li Yekîtiya Sovyetê di sirgûnê de ma", "Serokatiya tevgera kurdî li Iraqê kir; sala 1979an wefat kir", "Fermandarê artêşa Komara Mehabadê – \"Mele Mistefa\""],
    ckb:["یازدە ساڵ لە یەکێتیی سۆڤیەت لە دووری وڵات ژیا", "ڕابەرایەتیی بزووتنەوەی کوردی لە عێراق کرد؛ ساڵی ١٩٧٩ کۆچی دوایی کرد", "فەرماندەی سوپای کۆماری مەهاباد – «مەلا مستەفا»"] } },
  { id:"berzenci", name:"Şêx Mehmûdê Berzencî", photo:"photos/people/berzenci.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Rose up against the British more than once", "A sheikh from Silêmanî who died in 1956", "Declared himself King of Kurdistan in 1922"],
    kmr:["Gelek caran li dijî Brîtanyayê serî hilda", "Şêxek ji Silêmaniyê ku sala 1956an wefat kir", "Sala 1922an xwe kir Qralê Kurdistanê"],
    ckb:["چەند جار دژی بەریتانیا ڕاپەڕی", "شێخێک لە سلێمانی کە ساڵی ١٩٥٦ کۆچی دوایی کرد", "ساڵی ١٩٢٢ خۆی بە پاشای کوردستان ڕاگەیاند"] } },
  { id:"seid", name:"Şêx Seîd", photo:"photos/people/seid.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["A Naqshbandi sheikh and religious scholar from Pîran", "Executed in Amed on 29 June 1925", "Led the great Kurdish uprising of 1925"],
    kmr:["Şêxekî neqşebendî û zanayekî olî ji Pîranê", "Di 29ê Hezîrana 1925an de li Amedê hate darvekirin", "Serokê serhildana mezin a kurdan a 1925an"],
    ckb:["شێخێکی نەقشبەندی و زانایەکی ئایینی لە پیران", "لە ٢٩ی حوزەیرانی ١٩٢٥ لە ئامەد لە سێدارە درا", "ڕابەری ڕاپەڕینی گەورەی کورد لە ١٩٢٥"] } },
  { id:"riza", name:"Seyîd Riza", photo:"photos/people/riza.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Was about 75 years old when he was executed", "Executed in Xarpêt (Elazığ) in November 1937", "Led the Dersim resistance of 1937–38"],
    kmr:["Dema hate darvekirin nêzîkî 75 salî bû", "Di Mijdara 1937an de li Xarpêtê hate darvekirin", "Serokê berxwedana Dêrsimê ya 1937-38an"],
    ckb:["کاتێک لە سێدارە درا نزیکەی ٧٥ ساڵ بوو", "لە تشرینی دووەمی ١٩٣٧ لە خارپێت لە سێدارە درا", "ڕابەری بەرخۆدانی دێرسیم لە ١٩٣٧-٣٨"] } },
  { id:"leyla", name:"Leyla Qasim", photo:"photos/people/leyla.jpg", credit:"Levi Meir Clancy · CC0 · Wikimedia Commons", group:"legend", clues:{
    en:["A statue of her stands in the centre of Hewlêr", "A university student in Baghdad, born in Xaneqîn in 1952", "Executed in 1974 at 22 – the first Kurdish woman executed by the Ba'ath regime"],
    kmr:["Peykerê wê li navenda Hewlêrê ye", "Xwendekara zanîngehê li Bexdayê, sala 1952an li Xaneqînê ji dayik bû", "Sala 1974an di 22 saliya xwe de hate darvekirin – yekemîn jina kurd ku rejîma Baas darve kir"],
    ckb:["پەیکەرەکەی لە ناوەڕاستی هەولێرە", "خوێندکاری زانکۆ لە بەغدا، ساڵی ١٩٥٢ لە خانەقین لەدایک بووە", "ساڵی ١٩٧٤ لە تەمەنی ٢٢ ساڵیدا لە سێدارە درا – یەکەم ژنی کورد کە ڕژێمی بەعس لە سێدارەی دا"] } },
  { id:"celadet", name:"Celadet Bedirxan", photo:"photos/people/celadet.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Published the magazine \"Hawar\" in Damascus from 1932", "A grandson of Mîr Bedirxan Beg", "Created the Latin alphabet used for Kurmanji today"],
    kmr:["Ji sala 1932an ve kovara \"Hawar\" li Şamê weşand", "Neviyê Mîr Bedirxan Beg", "Alfabeya latînî ya kurmancî ya îro afirand"],
    ckb:["لە ساڵی ١٩٣٢ەوە گۆڤاری «هاوار»ی لە شام دەرکرد", "نەوەی میر بەدرخان بەگ", "ئەلفوبێی لاتینیی کورمانجیی ئەمڕۆی داهێنا"] } },
  { id:"seref", name:"Şerefxanê Bidlîsî", photo:"photos/people/seref.jpg", credit:"1582, Nusretname · Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Grew up at the Safavid court", "Prince (mîr) of Bidlîs in the 1500s", "Wrote the \"Şerefname\" (1597), the first big history of the Kurds"],
    kmr:["Li qesra Sefewiyan mezin bû", "Mîrê Bidlîsê di sedsala 16an de", "\"Şerefname\" (1597) nivîsand, yekemîn dîroka mezin a kurdan"],
    ckb:["لە کۆشکی سەفەوییەکان گەورە بوو", "میری بەدلیس لە سەدەی ١٦", "«شەرەفنامە»ی (١٥٩٧) نووسی، یەکەم مێژووی گەورەی کورد"] } },
  { id:"mesture", name:"Mestûre Erdelan", group:"legend", clues:{
    en:["Wrote a history of the Ardalan rulers", "A woman poet born in Sine in 1805", "Called the first woman historian of the Middle East"],
    kmr:["Dîroka mîrên Erdelanê nivîsand", "Helbestvaneke jin ku sala 1805an li Sine ji dayik bû", "Jê re dibêjin yekemîn jina dîroknas a Rojhilata Navîn"],
    ckb:["مێژووی میرانی ئەردەڵانی نووسی", "شاعیرێکی ژن کە ساڵی ١٨٠٥ لە سنە لەدایک بووە", "پێی دەڵێن یەکەم ژنی مێژوونووسی ڕۆژهەڵاتی ناوەڕاست"] } },
  { id:"adela", name:"Adela Xanim", group:"legend", clues:{
    en:["The British gave her the title \"Khan Bahadur\"", "From the Jaff tribe, she lived from 1847 to 1924", "Ruled Helebce – the \"Princess of the Brave\""],
    kmr:["Brîtanyayê navê \"Xan Behadir\" da wê", "Ji eşîra Caf, ji 1847ê heta 1924an jiya", "Li Helebceyê hukim kir – \"Mîra Mêran\""],
    ckb:["بەریتانیا نازناوی «خان بەهادر»ی پێدا", "لە هۆزی جاف، لە ١٨٤٧ تا ١٩٢٤ ژیا", "فەرمانڕەوای هەڵەبجە بوو – «میری بوێران»"] } },
  { id:"hejar", name:"Hejar", photo:"photos/people/hejar.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Wrote the big Kurdish dictionary \"Henbane Borîne\"", "A poet born in Mehabad in 1921", "Translated the Qur'an and the Şerefname into Kurdish"],
    kmr:["Ferhenga mezin \"Henbane Borîne\" nivîsand", "Helbestvanek ku sala 1921an li Mehabadê ji dayik bû", "Quran û Şerefname wergerandin kurdî"],
    ckb:["فەرهەنگی گەورەی «هەنبانە بۆرینە»ی نووسی", "شاعیرێک کە ساڵی ١٩٢١ لە مەهاباد لەدایک بووە", "قورئان و شەرەفنامەی وەرگێڕایە سەر کوردی"] } },
  { id:"cegerxwin", name:"Cegerxwîn", photo:"photos/people/cegerxwin.jpg", credit:"Zheen Archive Center · CC BY-SA 4.0 · Wikimedia Commons", group:"legend", clues:{
    en:["Many of his poems became famous songs", "His pen name means \"bleeding heart\"", "Kurmanji poet, born near Mêrdîn, buried in Qamişlo"],
    kmr:["Gelek helbestên wî bûn stranên navdar", "Navê wî yê helbestê tê wateya \"cegera bi xwîn\"", "Helbestvanê kurmancî, li nêzî Mêrdînê ji dayik bû, li Qamişlo hate veşartin"],
    ckb:["زۆرێک لە شیعرەکانی بوونە گۆرانیی ناودار", "نازناوەکەی واتە «جەرگی خوێناوی»", "شاعیری کورمانجی، لە نزیک ماردین لەدایک بووە و لە قامیشلۆ نێژراوە"] } },
  { id:"goran", name:"Ebdulla Goran", photo:"photos/people/goran.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Broke the old rules of classical verse", "Born in Helebce in 1904", "Called the father of modern Kurdish poetry"],
    kmr:["Qaîdeyên kevn ên helbesta klasîk şikandin", "Sala 1904an li Helebceyê ji dayik bû", "Jê re dibêjin bavê helbesta nûjen a kurdî"],
    ckb:["یاساکانی شیعری کلاسیکی کۆنی شکاند", "ساڵی ١٩٠٤ لە هەڵەبجە لەدایک بووە", "پێی دەڵێن باوکی شیعری نوێی کوردی"] } },
  { id:"piremerd", name:"Piremêrd", photo:"photos/people/piremerd.jpg", credit:"Giwi Mukriyani (journalist) · Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["His name means \"old man\"", "A poet and journalist from Silêmanî (1867–1950)", "Brought back the Newroz fire on Mount Goyje"],
    kmr:["Navê wî tê wateya \"mirovê kal\"", "Helbestvan û rojnamevanek ji Silêmaniyê (1867-1950)", "Agirê Newrozê li çiyayê Goyjeyê vegerand"],
    ckb:["ناوەکەی واتە «پیاوی پیر»", "شاعیر و ڕۆژنامەنووسێک لە سلێمانی (١٨٦٧-١٩٥٠)", "ئاگری نەورۆزی لەسەر چیای گۆیژە زیندوو کردەوە"] } },
  { id:"nali", name:"Nalî", group:"legend", clues:{
    en:["Died far from home, in Istanbul", "One of the three great poets of the Baban court", "Classical Sorani poet from Şarezûr"],
    kmr:["Dûrî welatê xwe, li Stenbolê wefat kir", "Yek ji sê helbestvanên mezin ên qesra Babanan", "Helbestvanê klasîk ê soranî ji Şarezûrê"],
    ckb:["لە دووری وڵات، لە ئەستەنبوڵ کۆچی دوایی کرد", "یەکێک لە سێ شاعیرە گەورەکەی دیوەخانی بابان", "شاعیری کلاسیکی سۆرانی لە شارەزوور"] } },
  { id:"anter", name:"Musa Anter", group:"legend", clues:{
    en:["Wrote the play \"Birîna Reş\"", "A writer and journalist killed in Amed in 1992", "Everyone called him \"Apê Musa\""],
    kmr:["Şanoya \"Birîna Reş\" nivîsand", "Nivîskar û rojnamevanek ku sala 1992an li Amedê hate kuştin", "Her kesî jê re digot \"Apê Musa\""],
    ckb:["شانۆگەریی «برینا ڕەش»ی نووسی", "نووسەر و ڕۆژنامەنووسێک کە ساڵی ١٩٩٢ لە ئامەد کوژرا", "هەمووان پێیان دەگوت «ئاپێ مووسا»"] } },
  { id:"kawa", name:"Kawayê Hesinkar", group:"legend", clues:{
    en:["The hero of a very old Kurdish legend", "Rose up against the cruel king Dehak", "The blacksmith whose victory is celebrated every Newroz"],
    kmr:["Lehengê efsaneyeke kurdî ya gelek kevn", "Li dijî qralê zalim Dehak serî hilda", "Hesinkarê ku serkeftina wî her Newrozê tê pîrozkirin"],
    ckb:["پاڵەوانی ئەفسانەیەکی زۆر کۆنی کوردی", "دژی پاشای ستەمکار زوحاک ڕاپەڕی", "ئاسنگەرێک کە سەرکەوتنەکەی هەموو نەورۆزێک دەگێڕدرێت"] } },
  { id:"memzin", name:"Mem û Zîn", photo:"photos/people/memzin.jpg", credit:"Gomada · CC BY-SA 3.0 · Wikimedia Commons", group:"legend", clues:{
    en:["Beko's lies kept them apart", "Two lovers who first met at a Newroz feast", "Their tragic love story is set in Cizîra Botan"],
    kmr:["Derewên Bekoyî ew ji hev dûr xistin", "Du evîndar ku cara yekem di cejna Newrozê de hev dîtin", "Çîroka evîna wan a trajîk li Cizîra Botan derbas dibe"],
    ckb:["درۆکانی بەکۆ لێکیان دوور خستنەوە", "دوو دڵدار کە یەکەم جار لە جەژنی نەورۆز یەکتریان بینی", "چیرۆکی خۆشەویستیی تراژیدییان لە جزیرەی بۆتان ڕوودەدات"] } },
  { id:"siyabend", name:"Siyabend û Xecê", group:"legend", clues:{
    en:["A love story dengbêjs have sung for centuries", "A deer leads to the hero's fall", "Their story ends on Mount Sîpan"],
    kmr:["Çîrokeke evînê ku dengbêjan bi sedsalan stran pê gotine", "Pezkovîyek dibe sedema ketina lehengî", "Çîroka wan li çiyayê Sîpanê bi dawî dibe"],
    ckb:["چیرۆکێکی خۆشەویستی کە دەنگبێژان سەدان ساڵە دەیڵێنەوە", "ئاسکێک دەبێتە هۆی کەوتنی پاڵەوانەکە", "چیرۆکەکەیان لەسەر چیای سیپان کۆتایی دێت"] } },
  { id:"lepzerin", name:"Xanê Lepzêrîn", group:"legend", clues:{
    en:["Lost a hand and wore one made of gold", "A Kurdish emir of the early 1600s", "Defended the castle of Dimdim against Shah Abbas"],
    kmr:["Destekî xwe winda kir û destekî zêrîn lê kir", "Mîrekî kurd ê destpêka sedsala 17an", "Keleha Dimdimê li dijî Şah Ebas parast"],
    ckb:["دەستێکی لەدەست دا و دەستێکی زێڕینی لێکرد", "میرێکی کورد لە سەرەتای سەدەی ١٧", "قەڵای دمدمی دژی شا عەباس پاراست"] } }
];
