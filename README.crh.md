# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 1.6.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** tecribe · **Oflayn:** esas fonksiyalar içün tam; OCR til malümatı, sesli komandalar ve avtomatik tercime içün internet kerek

Cilbent tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — ekran körünişi](screenshot.en.png)

Er bir kitapnı (EPUB, TXT, HTML, DOCX, PDF, BRF, resimler) soqur-ketsizler içün temas ile oqulğan brayl yazuvına yaki köriciler içün sesli kitapqa çevirir. Bir tek HTML dosyası, 137 til ve kod (1-nci daracalı brayl yazuvı); OCR, sesli komandalar ve tercime fonksiyaları internet talap ete.

**Er bir kitap, temas ile oqulğan brayl yazuvı yaki sesli kitap olaraq — bir tek HTML dosyasından, hesapsız, serversiz.**

*Bir dosyadan ibaret oflayn veb-ilâve: kitapnı temas ekranında brayl yazuvına (titreşim, soqur-ketsiz oquyıcılar içün) yaki TTS sesli kitapqa (köriciler içün) çevirir. 130dan ziyade til, ilk evel rumın tili.*

**Canlı ilâve:** bu vaqıtta tasdiqlanğan açıq adres yoq (GitHub Pages açılmağan yaki adres audit vaqtında tekşerilmegen). `index.html` dosyasını indirip brauzerde açıñız; esas fonksiyalar oflayn çalışa.

## Kim içün
- **Soqur-ketsizler:** kitap temas ekranında brayl yazuvına çevirile. Er bir közde 6 nuqta bar; yüksek nuqtalar barmaq astında titreşim olaraq his etile. Közlerniñ ritmi boyunca avtomatik titreşimler de bar.
- **Köriciler:** kitap cihaznıñ ses sintezi vastasınen sesli kitapqa çevirile; avtomatik devam etüv, ayarlanıp olğan sürat ve uyqu sayğacı bar.

## Ne yapa
- **Kirüv formatları:** EPUB, TXT, HTML, DOCX, PDF (metinli, oflayn), BRF/BRL ve Unicode brayl metinleri, taralğan PDF'ler ve PNG/JPG/WebP resimleri (OCR vastasınen).
- **Brayl yazuvı:** 130dan ziyade til; kendi kodu olğan kenişletilgen rumın tili. Episi içün 1-nci daraca, 10 til içün (en, fr, de, pt, no, da, hu, ga, cy, ur) liblouis vastasınen **2-nci daraca**.
- **Temas ile oquv:** köz, söz, abzas, bap; eki yanaşıq köz; sınavlı öğrenüv rejimi; Perkins usulında yazuv.
- **Aletler:** yer ayratları, qıdıruv, abzasnı tekrarlav, yerli ekstraktiv hulâsa, oqutıcı saifesi (metin + brayl yazuvı, basmaq töymesi ve ayrı basma üslübı ile), acil toqtatuv (sarsıtuv, Esc), yüksek kontrast, büyütilgen metin, sesli komandalar (rumın tilinde).
- **İhraç:** `.brf` (ASCII brayl yazuvı, saifeler saife ötkeriv işareti ile ayırılğan, brayl yazdırğıçları ve ekranları içün) **ayarlanıp olğan saife ölçüsi** ile (satırda köz sayısı 28-42, saifede satır sayısı 20-28; kelişken 40 × 25; saylav hatırlanıla) ve Unicode brayl metni. Aqiqiy yazdırğıçta yaki ekranda daha tekşerilmegen.
- **Katalog:** rumın ve diger tillerde bedava kitap membaları, ayrıca brayl yazuvında azır kitap membaları.
- **Avtomatik tercime** rumın tiline (ihtiyariy, model bir kere indirile, ~700 MB).

## Ne içün internet kerek
OCR (til malümatı bir kere indirile; motor ilâvege kirgen), sesli komandalar (brauzer hızmeti) ve avtomatik tercime. Qalğan er şey oflayn çalışa.

## Çekler — cidiy qullanuvdan evel oqıñız
(Aşağıdaki ihtar ilâvenıñ ilk ekranında da kösterile.)
- Brayl yazuv cedvelleri **anadili brayl yazuvı olğan oquyıcılar tarafından tasdiqlanmağan** ve ilâve **aqiqiy temas cihazlarında** (titreşim, ekran) ya da ekran oquyıcıları ile **sınalmağan**. Avtomatik sınavlar metinniñ oquyıcı içün doğru olğanını degil, tutarlılığını tekşerele.
- Çin, kanton, yapon ve koreya tilleri içün brayl yazuvı yaqınlaştırma ile, telaffuzdan alına; bazı oqulışlar yañlış ola bilir.
- 2-nci daraca liblouis 3.2.0 (eski cedvelller) kaynağından kele. Rumın tili içün standartlaşqan 2-nci daraca yoq; 1-nci daraca qullanıla.
- iPhone/iPad brauzerden titreşimge izin bermeyler. Android + Chrome qullanıñız yaki `.brf` ihraç etiñiz.
- Sesli komandalar ve OCR simulâtsiyalarla tekşerildi, aqiqiy ses yaki internet üzerinden taramalarla degil.
- Kerçekleştirilmegen: apparat brayl ekranı (WebHID), oflayn neyron ses, quruluvı mümkün ilâve (PWA).

## Tasdiqlav kerek (yapılmağan)
Brayl yazuv cedvelleri brayl oquyıcıları tarafından **tasdiqlanmağan** ve ilâveni ne bir teşkilât tasdiqlağan, ne de tasdiq etken. **Bu vaqıtta Rumıniya Soqurlar Cemiyeti (Asociația Nevăzătorilor din România) yaki diger bir cemiyet ile hızmetdaşlıq yoq**; soqur ve soqur-ketsiz oquyıcılar, brayl oqutıcıları ve oyle teşkilâtlar tarafından tasdiqlav istenile ve qarşılana („Hata raportları“ bölümine baqıñız). Bu olğanğa qadar çıqışnı tekşerilmegen dep sayıñız.

## 2-nci daraca brayl yazuvı ve BRF: vaziyet
- 2-nci daraca 10 til içün (en, fr, de, pt, no, da, hu, ga, cy, ur) liblouis 3.2.0 vastasınen bar; rumın tili dahil, diger episi tiller içün ilâve 1-nci daraca çıqara. Rumın tili içün 2-nci daraca kerçekleştirilmegen: müellifke standartlaşqan rumın qısqartılğan kodu belli degil (brayl cemaatı ile tekşerilmeli).
- `.brf` ihracı: satırda köz sayısı ve saifede satır sayısı ayarlana (yuqarıya baqıñız). 1.4.0 versiyasından berli ihtiyariy **sol qıyı** (0-6 boş köz) ve ihtiyariy **brayl saife numerası** (⠼ ve onıñ arqasından a-j arifleri ile yazılğan raqamlar, sağğa tizilgen, saifeniñ yuqarısında yaki aşağısında; saifedeki satır sayısına kire) da bar. İkisi de kelişken olaraq ögünmiş (o vaqıt dosya evelkisi bilen aynı) ve ayarlarda hatırlana. Qağıt ölçüsi, eki taraflı (interpoint) tertip, tek ve çift saifelerde almaşqan cilt qıyıları ve menba kitapnıñ basılğan saife numeraları ilâve tarafından işlenmey; olarnı yazdırğıç yazılımında ayarlañız. Bu ihtiyarlar yalıñız avtomatik sınavlarla (1-nci saife içün ⠼⠁ köstergen Unicode ihracı da kirip), aqiqiy yazdırğıçta yaki ekranda degil, tekşerildi.

## Hata raportları
Bir söz yañlış brayl yazuvı ile körünse, ilâvede **⋯ → Report a braille error** (Brayl hatasını bildir) qullanıñız, soñra dosyanı *Issue*'ge ekleñiz. En faydalı raport — anadili brayl yazuvı olğan oquyıcıdan, til, söz ve doğru şekil ile.

## Mahremiyet
İlâvenıñ öz serveri, hesabı, statistikası yaki izlemesi yoq; kitaplar brauzerde qala, ilerleyiş ve yer ayratları yerli saqlana. **Lâkin bazı ihtiyariy fonksiyalar üçünci taraflarğa muracaat etele:**
- **OCR** (resimler/taralğan PDF): motor (`tesseract.js`) depoğa kire (`vendor/`, SRI ile yüklene); tilni ilk qullanğanda onıñ malümatı `raw.githubusercontent.com` adresinden indirile (sabitlengen commit, qullanuvdan evel SHA-256 tekşerile); bu server IP adresini köre, kitap metnini degil.
- **Avtomatik tercime** (ihtiyariy): kütüphane (`transformers.js`) `vendor/` içinde; ONNX Runtime `.wasm` (~22 MB) `cdn.jsdelivr.net` üzerinde aniq yoldan indirile (sabitlengen versiya, SHA-256 tekşerile, aksi halde red etile), model (~700 MB) ise `huggingface.co` adresinden; tercime yerli işleyi.
- **Sesli komandalar**: brauzerniñ nutuq tanıvını (`SpeechRecognition`) qullanalar; mesele, Chrome'da ses brauzer yapıcısınıñ ses hızmetine yibere.
- Kitap kataloğındaki bağlantılar tışqı saytlarğa alıp bara, yalıñız basqanda.
Bu fonksiyalarsız ilâve hiç bir tarmaq soravı yapmay.

## Lisenziya
Öz kod: MIT ([LICENSE](LICENSE) dosyasına baqıñız). Üçünci taraf komponentleri (liblouis, pdf.js ve digerleri) öz lisenziyalarına saip; [NOTICE.md](NOTICE.md) dosyasına baqıñız. Orada bazı yazılar „tekşerilmeli“ dep işaretlengen (pykakasi'den türegen kanci cedveli, belki GPL-3.0; menbası belgilenmegen Çin/Kanton cedvelleri; talap üzerine indirilgen NLLB-200 modeli, CC-BY-NC) ve MIT lisenziyası aqiqiy sayılmazdan evel müellif tarafından aydınlatılmalı.

**Lisenziya vaziyeti (çezilmekte).** Kanci → hiragana cedveli (yapon tili) pykakasi'den (GPL-3.0) türegen, pinyin (Çin tili) ve jyutping (Kanton tili) cedvelleriniñ menbası ise belgilenmegen; olarnıñ MIT lisenziyası ile uyumlı olğanı daha belli degil ve **lisenziya deñiştirilmedi**. Bu çezilgenge qadar, o cedvellerni Ayarlarda ögündirmek mümkün (ilâvenıñ qalğanı, kana ve hangıl dahil, tesirlenmey). Müellif içün ihtiyarlar: (1) bütün proyektni GPL-3.0 altında lisenziyalamaq; (2) cedvellerni serbest yaki ümümiy mülk malümat ile deñiştirmek (mes., menbası belgilengen CC0 / Unicode Unihan'dan türegen malümat); (3) tesirlengen tillerni çıqarmaq.

Audit: 2026-10-10; 2-nci devir (2026-10-11): ilk ekranda tasdiqlav ihtarı; MIT lisenziyası ve NOTICE.md deñiştirilmey qaldı (pykakasi/GPL, liblouis/LGPL ve NLLB/CC-BY-NC ihtilâfları müellif tarafından aydınlatılmağa qaldı); jsDelivr skriptleri içün SRI ekleñmedi (hash'lerni esaplamaq içün tarmaq yoq edi).

## Yañı fonksiyalar (v1.1.0)

- **Şeffaflıq etiketi** (altlıqta `v 1.1.0 · 2026-10-14` yazısına basıñız, ortaq set): ilâvenıñ qaysı yerli saqlamanı qullanğanını (ilerleyiş, yer ayratları, ayarlar) ve esas fonksiyalarnıñ tarmaq soravı yapmağanını kösterir.
- Oquv ilerleyişiniñ, yer ayratlarınıñ ve ayarlarnıñ **`.fff.json` yedegi** (ihraç/ithal, ihtiyariy olaraq parol ile şifrelengen; kitaplarnıñ özü kirmey).
- **Brayl yazuvına çevirüv, temas ile oquv ve sesli kitap deñişmedi**: 1.0.0 ile qıyaslağanda yalıñız set blokı ve versiya eklendi. CSP deñiştirilmedi (tarihtaki sebeplerden `script-src`siz qala). Brayl cedvellerine tesir etken hiç bir şey eklenmedi.
- Yañı metinler ro, en, fr, it, es, pt, hu, de tillerinde; tercimeler maşina ile yaratılğan ve anadilli olğanlar tarafından tekşerilmegen.
- Sınavlar: `tests/fff-r8.test.mjs` (tarmaq bloklanğan, 1280 ve 360 px, yañı diyalogda axe 0 qaide bozuv). Çek: ilâve, evelki kibi, aqiqiy temas cihazlarında sınalmağan.

## Tarih / Deñişiklikler jurnalı

### 1.2.7 — 2026-10-22
- Emniyet: işleme vaqtında CDN'den hiç bir koda añartılmay. `tesseract.js` 5.1.1 (`tesseract.js-core` 5.1.0 ile, SIMD yapısı) ve `transformers.js` 3.8.1 endi `vendor/` içinde (aynı menbadan SRI ile yüklene ve service worker tarafından evelden keşlene). OCR til malümatı sabitlengen `tessdata_fast` commit'inden, ONNX Runtime `.wasm` ise sabitlengen npm yolundan kele; ikisi de qullanuvdan evel SHA-256 ile tekşerile (aksi halde red etile). CSP: `cdn.jsdelivr.net` `script-src`den çıqarıldı, `connect-src` aniq yollarğa sıñırlandı. Depoğa taqriben 5 MB eklendi (`NOTICE.md` dosyasına baqıñız).
- OCR WebAssembly SIMD talap ete; `file://` üzerinden OCR ve tercime kütüphaneleri yüklenip olmay (https yaki yerli server qullanıñız).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: temas yerleri ve eñ az metin ölçüsi; temas yerleri/metin tüzetildi

### 1.2.5 — 2026-10-22
- Emniyet: tam Content-Security-Policy (`default-src 'none'`; skriptler yalıñız hash'ler ve `cdn.jsdelivr.net` adresinden; bağlantılar yalıñız `cdn.jsdelivr.net`, `raw.githubusercontent.com` ve `huggingface.co`/`hf.co` adreslerine). `'unsafe-eval'` qala, liblouis (2-nci daraca) içün kerek; `blob:` qala, quruluvlı pdf.js içün kerek. Tekşerildi: 2-nci daraca, PDF, OCR ve listede olmağan hostlarnıñ bloklanuvı.
- Şeffaflıq: ilân etilgen tışqı hostlar endi aqiqiylerine toğru kele (OCR til malümatı içün `raw.githubusercontent.com` ve tercime modeli içün `huggingface.co` eksik edi).
- Lisenziyalar: Çin, Kanton ve Yapon (kanci) oqıluv cedvellerini ögündüren Ayarlarda yañı ihtiyar ve ilâvede „Lisenziyalar ve ukuqıy vaziyet“ añdırması (8 tilge tercime etilgen). Vaziyet: müellif tarafından **çezilmekte**, aşağıya baqıñız.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking'ge qarşı qorçalav

### 1.2.3 — 2026-10-22
- Erişilebilirlik: ekran başına bir tek H1 (diger başlıqlar aynı körünişli H2); metin yapıştırma saası endi erişilebilir ada saip.
- „Brayl hatasını bildir“ adımı endi brauzerniñ bloklağan soravını qullanmay: ilâve içinde diyalog açıla (8 tilniñ episine tercime etilgen).
- Mobil: kiçik yazılar eñ az 12 px'ge büyütildi; menba listelerindeki bağlantılarnıñ basuv yeri büyütildi.

### 1.2.2 — 2026-10-22
- rumın cilbentiniñ astında kösterilgen eki kere tekrarlanğan inglizce tasdiqlav haberi çıqarıldı (rumınca haber onsuz da aynı şeyni ayta).

### 1.2.1 — 2026-10-22
- Kitap membaları katalogı (adlar, baha añdırmaları ve tarifler) ve saife başlığı endi rumınca qalmay, cilbent tilini ñe tabi ola.

### 1.1.1 — 2026-10-18
- Tüzetildi: til añlav endi er bir orta nuqta „·“ içün katalan tili demey (başlıqlarda qullanıla, mes., Nota Zero); yalıñız „l·l“ geminatası qala. „·“ olğan rumın .md dosyaları endi `ro` olaraq tanıla.

### 1.1.0 — 2026-10-14
- Yañı: şeffaflıq etiketi ve `.fff.json` yedegi (ortaq set). Brayl yazuvına çevirüv deñişmedi.

### 1.0.0 — 2026-10-12
- Versiya ve soñki yañartma tarihı ilâvede kösterile (altlıq).

### 2026 senesi 11 oktâbr (7-nci devir)
- Tüzetildi: .BRF/.txt ihracı endi hatalarnı tuta („İhraç muvafaqiyetsiz“ haberi, sessiz muvafaqiyetsizlik yerine) ve işlegen vaqıtta töymelerni ögündire, eki indirüv bir vaqıtta başlamasın dep; indirüv muvafaqiyetsizligi Chromium'da tekrarlanıp olmadı (indirüvler çalışa), sebeple bildirilgen sebep tasdiqlanmağan qala.
- Yahşılaştırıldı: ilk ekrandaki ihtar rumınca qısqa, „English“ panelinde inglizce versiya (`lang="en"` ile işaretlengen) ile; .BRF ihracınıñ ASCII brayl kodlamasına dair añdırma.
- Deñişmedi: CSP'de `script-src` yoq ve SRI yoq (liblouis/`new Function`, workers ve jsDelivr'den WASM; tarmaqsız tekşerilip olmay); lisenziyalar müellifniñ qararı olaraq qala.

### 2026 senesi 11 oktâbr (6-ncı devir)
- Eklendi: oqutıcı saifesinde „Bastır“ töymesi, yalıñız brayl yazuvını ve abzas metnini qaldıruvçı basma üslübı ile; `prefers-reduced-motion` ve `prefers-contrast: more` ihtiramğa alına.
- Deñişmedi: CSP'de `script-src` yoq (OCR ve tercime içün liblouis'ke `unsafe-eval`, jsDelivr'den workers/WASM kerek olur edi; tarmaqsız tekşerip olmaz).

### 2026 senesi 11 oktâbr
- Tüzetildi: ihraç töymeleri (.BRF ve Unicode brayl metni) endi qapalı bölümde degil, doğrudan baş ekranda (3-nci adım) körüne.
- Tüzetildi: til qıdıruv saası aq fonlı ve açıq renkli metinli edi (kontrast yetersiz); Brayl, Ses, Öğrenüv ve Yazuv ekranları endi 1-nci daraca başlıqqa saip (1280 ve 360 px'te axe-core 0 qaide bozuv, metin yüklengennen soñ da).
- Deñişmedi (müellifniñ qararı): pykakasi/NLLB/liblouis komponentleriniñ lisenziyaları aydınlatılmağa qala; `new Function` (liblouis yüklemesi) saqlandı, 2-nci daraca brayl yazuvı içün kerek.

### 1.3.0 — 2026-10-27
- Yañı: `.brf` ihracı saife ölçüsini saylamağa imkân bere (satırda köz sayısı 28-42, saifede satır sayısı 20-28; kelişken 40 × 25), ayarlarda hatırlana; Perkins yazuvınıñ `.brf` dosyası da onı qullana. 8 tilge tercime etildi.
- Vesiqa: „Tasdiqlav kerek (yapılmağan)“ ve „2-nci daraca brayl yazuvı ve BRF: vaziyet“ bölümleri; „Vaziyet / Oflayn“ satırları.
