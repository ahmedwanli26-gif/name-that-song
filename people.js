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
    ckb:["دەستێکی لەدەست دا و دەستێکی زێڕینی لێکرد", "میرێکی کورد لە سەرەتای سەدەی ١٧", "قەڵای دمدمی دژی شا عەباس پاراست"] } },

  // ---------------- added December 2026 ----------------
  { id:"mamle", name:"Mihemed Mamle", group:"art", clues:{
    en:["A favourite voice on Kurdish radio in Iran for decades", "Born in Mahabad in 1925", "A master of the folk songs of Mukriyan"],
    kmr:["Bi dehan salan dengekî hezkirî yê radyoya kurdî li Îranê bû", "Sala 1925an li Mehabadê ji dayik bû", "Hostayê stranên gelêrî yên Mukriyanê"],
    ckb:["بۆ چەندین دەیە دەنگێکی خۆشەویستی ڕادیۆی کوردی لە ئێران بوو", "ساڵی ١٩٢٥ لە مەهاباد لەدایک بووە", "وەستای گۆرانیی فۆلکلۆریی موکریان"] } },
  { id:"tahsin", name:"Tehsîn Teha", group:"art", clues:{
    en:["Died in 1995 but is still loved all over Kurdistan", "Born in 1941 in the Duhok region", "The best-known voice of Badînî song"],
    kmr:["Sala 1995an wefat kir lê hîn jî li seranserê Kurdistanê tê hezkirin", "Sala 1941ê li herêma Dihokê ji dayik bû", "Dengê herî navdar ê strana behdînî"],
    ckb:["ساڵی ١٩٩٥ کۆچی دوایی کرد بەڵام هێشتا لە سەرانسەری کوردستان خۆشەویستە", "ساڵی ١٩٤١ لە ناوچەی دهۆک لەدایک بووە", "ناودارترین دەنگی گۆرانیی بادینی"] } },
  { id:"alimerdan", name:"Elî Merdan", group:"art", clues:{
    en:["Knew dozens of maqams by heart", "Born in Kirkuk in 1904", "A great master of the Kurdish maqam, heard on Baghdad radio"],
    kmr:["Bi dehan meqam ji ber dizanîn", "Sala 1904an li Kerkûkê ji dayik bû", "Hostayekî mezin ê meqamên kurdî, li radyoya Bexdayê dihat bihîstin"],
    ckb:["دەیان مەقامی لەبەر بوو", "ساڵی ١٩٠٤ لە کەرکووک لەدایک بووە", "وەستایەکی گەورەی مەقامی کوردی، لە ڕادیۆی بەغدا دەنگی دەهات"] } },
  { id:"aramtigran", name:"Aram Tîgran", photo:"photos/people/aramtigran.jpg", credit:"MikaelF · CC BY-SA 3.0 · Wikimedia Commons", group:"art", clues:{
    en:["Wished to be buried in Amed (Diyarbakır)", "Born in Qamişlo in 1934 and played the oud", "An Armenian who sang most of his songs in Kurdish"],
    kmr:["Xwest ku li Amedê were veşartin", "Sala 1934an li Qamişloyê ji dayik bû û ûd lê dixist", "Ermeniyek ku piraniya stranên xwe bi kurdî gotin"],
    ckb:["ویستی لە ئامەد بنێژرێت", "ساڵی ١٩٣٤ لە قامیشلۆ لەدایک بووە و عوودی لێدەدا", "ئەرمەنییەک کە زۆربەی گۆرانییەکانی بە کوردی گوت"] } },
  { id:"nazeri", name:"Şehram Nazirî", photo:"photos/people/nazeri.jpg", credit:"Romissa Mofidi · CC BY-SA 3.0 · Wikimedia Commons", group:"art", clues:{
    en:["Sings the poems of Rumi", "Born in Kermanshah in 1950", "A star of Persian classical music who also sings in Kurdish"],
    kmr:["Helbestên Mewlana distrê", "Sala 1950an li Kirmaşanê ji dayik bû", "Stêrkeke muzîka klasîk a farisî ku bi kurdî jî distrê"],
    ckb:["هۆنراوەکانی مەولانا دەڵێتەوە", "ساڵی ١٩٥٠ لە کرماشان لەدایک بووە", "ئەستێرەیەکی مۆسیقای کلاسیکی فارسی کە بە کوردیش گۆرانی دەڵێت"] } },
  { id:"kalhor", name:"Keyhan Kelhur", photo:"photos/people/kalhor.jpg", credit:"Iman Hamikhah · CC BY 4.0 · Wikimedia Commons", group:"art", clues:{
    en:["Plays with musicians from all over the world in the Silk Road Ensemble", "Born in 1963 to a Kurdish family from Kermanshah", "A master of the kamançe, the bowed fiddle"],
    kmr:["Di koma Silk Road Ensemble de bi muzîkjenên ji hemû cîhanê re dilîze", "Sala 1963an di malbateke kurd a Kirmaşanî de ji dayik bû", "Hostayê kemançeyê"],
    ckb:["لە گرووپی «سیلک ڕۆد» لەگەڵ مۆسیقاژەنانی هەموو جیهان دەژەنێت", "ساڵی ١٩٦٣ لە خێزانێکی کوردی کرماشانی لەدایک بووە", "وەستای کەمانچە"] } },
  { id:"tatlises", name:"Îbrahîm Tatlises", photo:"photos/people/tatlises.jpg", credit:"Tacirci · CC BY 3.0 · Wikimedia Commons", group:"art", clues:{
    en:["Worked on building sites as a child", "Born in Riha (Urfa) in 1952; fans call him \"İbo\"", "One of Turkey's biggest arabesk stars – and he has sung in Kurdish too"],
    kmr:["Di zarokatiya xwe de li avahiyan kar kir", "Sala 1952an li Rihayê ji dayik bû; jê re dibêjin \"Îbo\"", "Yek ji stêrkên herî mezin ên arabeskê li Tirkiyê – bi kurdî jî strandiye"],
    ckb:["لە منداڵیدا لە بیناسازی کاری کرد", "ساڵی ١٩٥٢ لە ڕوها لەدایک بووە؛ پێی دەڵێن «ئیبۆ»", "یەکێک لە گەورەترین ئەستێرەکانی ئەرابێسک لە تورکیا – بە کوردیش گۆرانیی گوتووە"] } },
  { id:"hellyluv", name:"Helly Luv", photo:"photos/people/hellyluv.jpg", credit:"Hellyluvofficial · CC0 · Wikimedia Commons", group:"art", clues:{
    en:["Grew up in Finland", "Born in 1988; her real name is Helan Abdulla", "Pop star who filmed \"Revolution\" near the front line in 2015"],
    kmr:["Li Fînlandayê mezin bû", "Sala 1988an ji dayik bû; navê wê yê rastî Helan Ebdulla ye", "Stêrka popê ku sala 2015an klîba \"Revolution\" li nêzî eniya şer kişand"],
    ckb:["لە فینلاند گەورە بوو", "ساڵی ١٩٨٨ لەدایک بووە؛ ناوی ڕاستەقینەی هێلان عەبدوڵڵایە", "ئەستێرەی پۆپ کە ساڵی ٢٠١٥ کلیپی «ڕێڤۆلووشن»ی لە نزیک بەرەی شەڕ وێنە گرت"] } },
  { id:"hiner", name:"Hiner Saleem", photo:"photos/people/hiner.jpg", credit:"VOA · Public domain · Wikimedia Commons", group:"art", clues:{
    en:["Wrote a book about his childhood called \"My Father's Rifle\"", "Born in Akrê in 1964 and lives in France", "Film director of \"Vodka Lemon\" and \"My Sweet Pepper Land\""],
    kmr:["Pirtûkek li ser zarokatiya xwe nivîsand: \"Tivinga bavê min\"", "Sala 1964an li Akrê ji dayik bû û li Fransayê dijî", "Derhênerê fîlmên \"Vodka Lemon\" û \"My Sweet Pepper Land\""],
    ckb:["کتێبێکی لەسەر منداڵیی خۆی نووسی بە ناوی «تفەنگەکەی باوکم»", "ساڵی ١٩٦٤ لە ئاکرێ لەدایک بووە و لە فەرەنسا دەژی", "دەرهێنەری فیلمەکانی «ڤۆدکا لیمۆن» و «وڵاتی بیبەری شیرینم»"] } },

  { id:"koyi", name:"Hacî Qadirê Koyî", photo:"photos/people/koyi.jpg", credit:"Min.neel · CC BY-SA 4.0 · Wikimedia Commons", group:"legend", clues:{
    en:["Died in Istanbul in 1897", "Urged Kurds to read and write in their own language", "Poet from Koya, one of the first voices of Kurdish nationalism"],
    kmr:["Sala 1897an li Stenbolê wefat kir", "Gazî kurdan kir ku bi zimanê xwe bixwînin û binivîsin", "Helbestvanê ji Koyê, yek ji dengên pêşîn ên neteweperweriya kurdî"],
    ckb:["ساڵی ١٨٩٧ لە ئەستەنبوڵ کۆچی دوایی کرد", "بانگی کوردی کرد بە زمانی خۆیان بخوێنن و بنووسن", "شاعیرێک لە کۆیە، یەکێک لە یەکەم دەنگەکانی نەتەوەییی کورد"] } },
  { id:"sherko", name:"Şêrko Bêkes", group:"legend", clues:{
    en:["His father Fayeq Bêkes was also a poet", "Won Sweden's Tucholsky Prize in 1987", "Modern poet from Sulaymaniyah (1940–2013)"],
    kmr:["Bavê wî Faîq Bêkes jî helbestvan bû", "Sala 1987an Xelata Tucholsky ya Swêdê wergirt", "Helbestvanê nûjen ji Silêmaniyê (1940-2013)"],
    ckb:["باوکی، فایەق بێکەس، ئەویش شاعیر بوو", "ساڵی ١٩٨٧ خەڵاتی توخۆلسکیی سوێدی وەرگرت", "شاعیری نوێخواز لە سلێمانی (١٩٤٠-٢٠١٣)"] } },
  { id:"pashew", name:"Ebdulla Peşêw", photo:"photos/people/pashew.jpg", credit:"VOA · Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Studied in Moscow", "Born in Erbil in 1946, later lived in Finland", "One of the best-loved modern Sorani poets"],
    kmr:["Li Moskovayê xwend", "Sala 1946an li Hewlêrê ji dayik bû, paşê li Fînlandayê jiya", "Yek ji helbestvanên soranî yên nûjen ên herî hezkirî"],
    ckb:["لە مۆسکۆ خوێندی", "ساڵی ١٩٤٦ لە هەولێر لەدایک بووە، دواتر لە فینلاند ژیا", "یەکێک لە خۆشەویستترین شاعیرە نوێخوازەکانی سۆرانی"] } },
  { id:"uzun", name:"Mehmed Uzun", group:"legend", clues:{
    en:["Lived in exile in Sweden for almost 30 years", "Born in Siverek in 1953, died in Amed in 2007", "Novelist who wrote \"Siya Evînê\" in Kurmanji"],
    kmr:["Nêzî 30 salan li Swêdê di sirgûnê de jiya", "Sala 1953an li Sêwregê ji dayik bû, sala 2007an li Amedê wefat kir", "Romannivîsê ku \"Siya Evînê\" bi kurmancî nivîsand"],
    ckb:["نزیکەی ٣٠ ساڵ لە سوێد لە دووری وڵات ژیا", "ساڵی ١٩٥٣ لە سێوەرەک لەدایک بووە، ساڵی ٢٠٠٧ لە ئامەد کۆچی دوایی کرد", "ڕۆماننووسێک کە «سیا ئەڤینێ»ی بە کورمانجی نووسی"] } },
  { id:"kemal", name:"Yaşar Kemal", group:"legend", clues:{
    en:["Was put forward for the Nobel Prize many times", "Born in 1923 to Kurdish parents near Osmaniye", "Wrote \"Memed, My Hawk\" (İnce Memed) in Turkish"],
    kmr:["Gelek caran ji bo Xelata Nobelê hate berbijarkirin", "Sala 1923an li nêzî Osmaniyeyê ji dê û bavekî kurd ji dayik bû", "\"İnce Memed\" (Memedê Zirav) bi tirkî nivîsand"],
    ckb:["چەندین جار بۆ خەڵاتی نۆبڵ کاندید کرا", "ساڵی ١٩٢٣ لە نزیک عوسمانیە لە دایک و باوکێکی کورد لەدایک بووە", "«ئینجە مەمەد»ی بە تورکی نووسی"] } },
  { id:"bachtyar", name:"Bextiyar Elî", photo:"photos/people/bachtyar.jpg", credit:"Udoweier · CC BY-SA 4.0 · Wikimedia Commons", group:"legend", clues:{
    en:["Won Germany's Nelly Sachs Prize in 2017", "Born in Sulaymaniyah in 1966, lives in Germany", "Novelist of \"Ghazalnus\" and \"The City of White Musicians\""],
    kmr:["Sala 2017an Xelata Nelly Sachs a Almanyayê wergirt", "Sala 1966an li Silêmaniyê ji dayik bû, li Almanyayê dijî", "Romannivîsê \"Xezelnûs\" û \"Bajarê Muzîkjenên Spî\""],
    ckb:["ساڵی ٢٠١٧ خەڵاتی نێلی زاکسی ئەڵمانی وەرگرت", "ساڵی ١٩٦٦ لە سلێمانی لەدایک بووە، لە ئەڵمانیا دەژی", "ڕۆماننووسی «غەزەلنووس» و «شاری مۆسیقارە سپییەکان»"] } },
  { id:"semo", name:"Erebê Şemo", group:"legend", clues:{
    en:["A Yazidi Kurd who lived in Soviet Armenia", "Was a shepherd as a boy; born near Kars in 1897", "Wrote \"Şivanê Kurmanca\" (1935), the first Kurdish novel"],
    kmr:["Kurdekî êzdî ku li Ermenistana Sovyetê jiya", "Di zarokatiyê de şivan bû; sala 1897an li nêzî Qersê ji dayik bû", "\"Şivanê Kurmanca\" (1935) nivîsand, romana kurdî ya yekem"],
    ckb:["کوردێکی ئێزدی کە لە ئەرمەنستانی سۆڤیەت ژیا", "لە منداڵیدا شوان بوو؛ ساڵی ١٨٩٧ لە نزیک قارس لەدایک بووە", "«شوانی کورمانجان»ی (١٩٣٥) نووسی، یەکەم ڕۆمانی کوردی"] } },
  { id:"hemin", name:"Hêmin Mukriyanî", photo:"photos/people/hemin.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Worked side by side with Hejar – their names often go together", "Born near Mahabad in 1921, died in 1986", "National poet of the 1946 Republic of Mahabad"],
    kmr:["Li gel Hejar xebitî – navê wan pir caran bi hev re tê gotin", "Sala 1921ê li nêzî Mehabadê ji dayik bû, sala 1986an wefat kir", "Helbestvanê neteweyî yê Komara Mehabadê ya 1946an"],
    ckb:["لەگەڵ هەژار کاری کرد – ناوی هەردووکیان زۆر جار پێکەوە دێت", "ساڵی ١٩٢١ لە نزیک مەهاباد لەدایک بووە، ساڵی ١٩٨٦ کۆچی دوایی کرد", "شاعیری نیشتمانیی کۆماری مەهابادی ١٩٤٦"] } },
  { id:"mewlewi", name:"Mewlewî", group:"legend", clues:{
    en:["Wrote in the Hewramî (Goranî) dialect", "A Sufi poet who lived from 1806 to 1882", "Known as Mewlewî Tawgozî, from the Hewraman region"],
    kmr:["Bi zaravayê hewramî (goranî) nivîsand", "Helbestvanekî sofî yê ku ji 1806an heta 1882an jiya", "Wek Mewlewî Tawgozî tê nasîn, ji herêma Hewramanê"],
    ckb:["بە شێوەزاری هەورامی (گۆرانی) نووسی", "شاعیرێکی سۆفی کە لە ١٨٠٦ تا ١٨٨٢ ژیا", "بە مەولەوی تاوگۆزی ناسراوە، لە ناوچەی هەورامان"] } },

  { id:"bedirxan", name:"Bedirxan Beg", group:"legend", clues:{
    en:["Celadet and Kamuran Bedirxan were his grandsons", "Was beaten by the Ottomans in 1847 and sent into exile", "The last great emir of Botan, ruling from Cizre"],
    kmr:["Celadet û Kamuran Bedirxan neviyên wî bûn", "Sala 1847an ji aliyê Osmaniyan ve hate têkbirin û sirgûn kirin", "Mîrê mezin ê dawî yê Botanê, ji Cizîrê hukm dikir"],
    ckb:["جەلادەت و کامەران بەدرخان نەوەی ئەو بوون", "ساڵی ١٨٤٧ عوسمانییەکان شکستیان پێهێنا و دووریان خستەوە", "دوایین میری گەورەی بۆتان، لە جزیرەوە حوکمی دەکرد"] } },
  { id:"ubeydullah", name:"Şêx Ubeydullahê Nehrî", group:"legend", clues:{
    en:["Wrote that the Kurds are a nation of their own, with their own ways", "His uprising of 1880 crossed into Iran", "A Naqshbandi sheikh from Nehrî (Şemdînan)"],
    kmr:["Nivîsand ku kurd miletekî cuda ne, bi rê û rêbazên xwe", "Serhildana wî ya 1880an derbasî Îranê bû", "Şêxekî neqşebendî ji Nehriyê (Şemdînan)"],
    ckb:["نووسی کە کورد نەتەوەیەکی جیاوازە و نەریتی خۆی هەیە", "ڕاپەڕینەکەی ساڵی ١٨٨٠ پەڕییەوە ناو ئێران", "شێخێکی نەقشبەندی لە نەهری (شەمزینان)"] } },
  { id:"simko", name:"Simkoyê Şikak", photo:"photos/people/simko.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Ruled much of the land around Lake Urmia in the early 1920s", "Chief of the Şikak tribe; his castle was at Çarî", "Kurdish leader killed in Şino (Oshnavieh) in 1930"],
    kmr:["Di destpêka salên 1920î de li dora gola Urmiyê hukm kir", "Serokê eşîra Şikak; keleha wî li Çarî bû", "Serokê kurd ku sala 1930î li Şinoyê hate kuştin"],
    ckb:["لە سەرەتای ساڵانی ١٩٢٠ زۆربەی دەوروبەری دەریاچەی ورمێی بەڕێوە برد", "سەرۆکی هۆزی شکاک؛ قەڵاکەی لە چاری بوو", "سەرکردەیەکی کورد کە ساڵی ١٩٣٠ لە شنۆ کوژرا"] } },
  { id:"ihsannuri", name:"Îhsan Nûrî Paşa", photo:"photos/people/ihsannuri.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Had been an officer in the Ottoman army", "Born in Bedlîs in 1893; died in Tehran in 1976", "Military leader of the Ararat (Agirî) uprising, 1927–1930"],
    kmr:["Berê efserê artêşa osmanî bû", "Sala 1893an li Bedlîsê ji dayik bû; sala 1976an li Tehranê wefat kir", "Fermandarê leşkerî yê serhildana Agiriyê (1927-1930)"],
    ckb:["پێشتر ئەفسەری سوپای عوسمانی بوو", "ساڵی ١٨٩٣ لە بەدلیس لەدایک بووە؛ ساڵی ١٩٧٦ لە تاران کۆچی دوایی کرد", "فەرماندەی سەربازیی ڕاپەڕینی ئاگری (١٩٢٧-١٩٣٠)"] } },
  { id:"mirekor", name:"Mîrê Kor", group:"legend", clues:{
    en:["Had his own cannons made in a workshop in Rewandiz", "Ruled the Soran emirate in the 1820s and 1830s", "Mihemed Paşa of Rewandiz, nicknamed \"the blind emir\""],
    kmr:["Topên xwe li kargehekê li Rewandizê dan çêkirin", "Di salên 1820 û 1830an de mîrnişîna Soranê bi rê ve bir", "Mihemed Paşayê Rewandizê, bi nasnava \"mîrê kor\""],
    ckb:["تۆپی خۆی لە کارگەیەک لە ڕەواندز دروست کرد", "لە ساڵانی ١٨٢٠ و ١٨٣٠ میرنشینی سۆرانی بەڕێوە برد", "محەممەد پاشای ڕەواندز، ناسراو بە «میری کۆرە»"] } },
  { id:"qasimlo", name:"Ebdulrehman Qasimlo", group:"legend", clues:{
    en:["Spoke many languages and taught economics in Prague and Paris", "Born in Urmia in 1930; killed in Vienna in 1989 during talks", "Led the Democratic Party of Iranian Kurdistan (KDPI)"],
    kmr:["Gelek ziman dizanîn û li Pragê û Parîsê dersa aboriyê dida", "Sala 1930î li Urmiyê ji dayik bû; sala 1989an li Viyanayê di dema danûstandinan de hate kuştin", "Serokê Partiya Demokrat a Kurdistana Îranê (PDKÎ)"],
    ckb:["چەندین زمانی دەزانی و لە پراگ و پاریس وانەی ئابووریی دەگوتەوە", "ساڵی ١٩٣٠ لە ورمێ لەدایک بووە؛ ساڵی ١٩٨٩ لە ڤیەننا لە کاتی دانوستاندا کوژرا", "سکرتێری گشتیی حیزبی دیموکراتی کوردستانی ئێران"] } },
  { id:"sharafkandi", name:"Sadiq Şerefkendî", group:"legend", clues:{
    en:["Studied chemistry in Paris", "Born in Bokan in 1938", "Kurdish leader killed at the Mykonos restaurant in Berlin in 1992"],
    kmr:["Li Parîsê kîmya xwend", "Sala 1938an li Bokanê ji dayik bû", "Serokê kurd ku sala 1992an li xwaringeha Mykonosê li Berlînê hate kuştin"],
    ckb:["لە پاریس کیمیای خوێند", "ساڵی ١٩٣٨ لە بۆکان لەدایک بووە", "سەرکردەیەکی کورد کە ساڵی ١٩٩٢ لە چێشتخانەی میکۆنۆس لە بەرلین کوژرا"] } },
  { id:"talabani", name:"Celal Talebanî", photo:"photos/people/talabani.jpg", credit:"Public domain · Wikimedia Commons", group:"legend", clues:{
    en:["Founded the PUK in 1975", "Everyone called him \"Mam Celal\"", "The first Kurd to become President of Iraq (2005–2014)"],
    kmr:["Sala 1975an YNK damezrand", "Her kesî jê re digot \"Mam Celal\"", "Kurdê yekem ku bû Serokkomarê Iraqê (2005-2014)"],
    ckb:["ساڵی ١٩٧٥ یەکێتیی نیشتمانیی کوردستانی دامەزراند", "هەمووان پێیان دەگوت «مام جەلال»", "یەکەم کورد کە بووە سەرۆک کۆماری عێراق (٢٠٠٥-٢٠١٤)"] } },
  { id:"hapsa", name:"Hepsa Xan", group:"legend", clues:{
    en:["Lived from 1891 to 1953", "Opened one of the first girls' schools in Sulaymaniyah", "A pioneer of women's rights, known as Hepsa Xanê Neqîb"],
    kmr:["Ji 1891ê heta 1953an jiya", "Yek ji dibistanên keçan ên pêşîn li Silêmaniyê vekir", "Pêşenga mafên jinan, wek Hepsa Xanê Neqîb tê nasîn"],
    ckb:["لە ١٨٩١ تا ١٩٥٣ ژیا", "یەکێک لە یەکەم قوتابخانەکانی کچانی لە سلێمانی کردەوە", "پێشەنگی مافی ئافرەتان، ناسراو بە حەپسە خانی نەقیب"] } },
  { id:"zana", name:"Leyla Zana", photo:"photos/people/zana.jpg", credit:"jan kurdistani · CC BY-SA 2.0 · Wikimedia Commons", group:"legend", clues:{
    en:["Won the European Parliament's Sakharov Prize in 1995", "Spent ten years in prison", "In 1991 she spoke Kurdish while taking her oath in Turkey's parliament"],
    kmr:["Sala 1995an Xelata Saxarov a Parlamena Ewropayê wergirt", "Deh salan di girtîgehê de ma", "Sala 1991ê dema sond dixwar di parlamena Tirkiyê de bi kurdî axivî"],
    ckb:["ساڵی ١٩٩٥ خەڵاتی ساخارۆڤی پەرلەمانی ئەورووپای وەرگرت", "دە ساڵ لە زیندان مایەوە", "ساڵی ١٩٩١ لە کاتی سوێندخواردن لە پەرلەمانی تورکیا بە کوردی قسەی کرد"] } },

  { id:"zembilfiros", name:"Zembîlfiroş", group:"legend", clues:{
    en:["A prince who left his palace for a simple life", "The emir's wife fell in love with him, but he turned her down", "The basket seller of a famous Kurdish tale"],
    kmr:["Mîrzadeyek ku qesra xwe hişt ji bo jiyaneke sade", "Jina mîr evîndarê wî bû, lê wî ew red kir", "Zembîlfiroşê çîroka navdar a kurdî"],
    ckb:["میرزادەیەک کە کۆشکەکەی بەجێهێشت بۆ ژیانێکی سادە", "ژنی میر دڵی پێ بەست، بەڵام ئەو ڕەتی کردەوە", "زەمبیلفرۆشی چیرۆکە ناودارەکەی کوردی"] } },
  { id:"sahmaran", name:"Şahmaran", photo:"photos/people/sahmaran.jpg", credit:"MikaelF derivative work:Gomada · CC BY-SA 2.0 · Wikimedia Commons", group:"legend", clues:{
    en:["Was betrayed by Camasb, a young man she trusted", "Lived in a hidden garden under the ground", "Queen of the snakes – half woman, half snake"],
    kmr:["Ji aliyê Camasb, xortekî ku pê bawer dikir, ve hate xapandin", "Di baxçeyekî veşartî yê binê erdê de dijiya", "Şahbanûya maran – nîvê wê jin, nîvê wê mar"],
    ckb:["لەلایەن جاماسب، گەنجێک کە متمانەی پێی هەبوو، فریو درا", "لە باخچەیەکی شاراوەی ژێر زەویدا دەژیا", "شاژنی مارەکان – نیوەی ژن و نیوەی مار"] } },
  { id:"derwes", name:"Derwêşê Evdî", group:"legend", clues:{
    en:["Rode into a battle he knew he could not survive", "Loved Edûlê, the daughter of a powerful pasha", "Yazidi hero of one of the longest dengbêj epics"],
    kmr:["Çû şerekî ku dizanî jê xilas nabe", "Evîndarê Edûlê, keça paşayekî bi hêz bû", "Lehengê êzdî yê yek ji destanên dengbêjan ên herî dirêj"],
    ckb:["چووە شەڕێک کە دەیزانی لێی ڕزگار نابێت", "دڵداری ئەدوولێ، کچی پاشایەکی بەهێز بوو", "پاڵەوانی ئێزدیی یەکێک لە درێژترین داستانەکانی دەنگبێژان"] } }
];

// topic (cat) and year of birth (y, only where it is well known – used for "who was born first?")
// cat: music · words (poets & writers) · history (leaders & history) · tales (folk tales & film)
(function(){
  const META = {
    sivan:["music",1955], ciwan:["music",1957], aynur:["music",1975], sexo:["music",1948], cizrawi:["music",1912], zirek:["music",1921],
    razzazi:["music",1955], aysesan:["music",1938], xaco:["music"], kaya:["music",1957], aric:["music",1956], aslan:["music",1972],
    kamkars:["music"], mamle:["music",1925], tahsin:["music",1941], alimerdan:["music",1904], aramtigran:["music",1934], nazeri:["music",1950],
    kalhor:["music",1963], tatlises:["music",1952], hellyluv:["music",1988],
    guney:["tales",1937], ghobadi:["tales",1969], hiner:["tales",1964],
    kawa:["tales"], memzin:["tales"], siyabend:["tales"], lepzerin:["tales"], zembilfiros:["tales"], sahmaran:["tales"], derwes:["tales"],
    xani:["words",1650], ciziri:["words"], teyran:["words"], hejar:["words",1921], cegerxwin:["words",1903], goran:["words",1904],
    piremerd:["words",1867], nali:["words",1800], anter:["words",1920], celadet:["words",1893], seref:["words",1543], mesture:["words",1805],
    koyi:["words",1817], sherko:["words",1940], pashew:["words",1946], uzun:["words",1953], kemal:["words",1923], bachtyar:["words",1966],
    semo:["words",1897], hemin:["words",1921], mewlewi:["words",1806],
    saladin:["history",1137], qazi:["history",1893], barzani:["history",1903], berzenci:["history",1878], seid:["history",1865], riza:["history",1863],
    leyla:["history",1952], adela:["history",1847], bedirxan:["history",1802], ubeydullah:["history"], simko:["history",1887],
    ihsannuri:["history",1893], mirekor:["history"], qasimlo:["history",1930], sharafkandi:["history",1938], talabani:["history",1933],
    hapsa:["history",1891], zana:["history",1961]
  };
  window.PEOPLE.forEach(p => { const m = META[p.id] || []; p.cat = m[0] || (p.group === "art" ? "music" : "history"); if (m[1]) p.y = m[1]; });
})();
