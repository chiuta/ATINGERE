# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 1.6.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** eksperimental · **Jashtë linje:** i plotë për funksionet bazë; kërkon internet për të dhënat gjuhësore të OCR-së, komandat zanore dhe përkthimin automatik

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Drejtpërdrejt / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — pamje e ekranit](screenshot.en.png)

Shndërron çdo libër (EPUB, TXT, HTML, DOCX, PDF, BRF, imazhe) në brajl të prekshëm për persona të shurdhër-verbër ose në audiolibër për persona të verbër. Një skedar i vetëm HTML, 137 gjuhë dhe kode (brajl i shkallës 1); funksionet e OCR-së, të komandave zanore dhe të përkthimit kërkojnë internet.

**Çdo libër, si brajl i prekshëm ose si audiolibër — nga një skedar i vetëm HTML, pa llogari, pa server.**

*Aplikacion uebi me një skedar të vetëm, jashtë linje, që e shndërron një libër në brajl në ekran me prekje (dridhje, për lexues të shurdhër-verbër) ose në audiolibër TTS (për lexues të verbër). Mbi 130 gjuhë, rumanishtja në radhë të parë.*

**Aplikacioni drejtpërdrejt:** aktualisht nuk ka adresë publike të konfirmuar (GitHub Pages nuk është aktivizuar ose adresa nuk u verifikua gjatë auditimit). Shkarkoni `index.html` dhe hapeni në një shfletues; funksionet bazë punojnë jashtë linje.

## Për kë është
- **Persona të shurdhër-verbër:** libri shndërrohet në brajl në ekranin me prekje. Çdo qelizë ka 6 pika; pikat e ngritura ndjehen si dridhje nën gisht. Ka edhe dridhje automatike, në ritmin e qelizave.
- **Persona të verbër:** libri shndërrohet në audiolibër me sintezën e të folurit të pajisjes, me rinisje automatike, shpejtësi të rregullueshme dhe kohëmatës gjumi.

## Çfarë bën
- **Formatet e hyrjes:** EPUB, TXT, HTML, DOCX, PDF (me tekst, jashtë linje), tekste BRF/BRL dhe brajl Unicode, PDF të skanuara dhe imazhe PNG/JPG/WebP (përmes OCR-së).
- **Brajl:** mbi 130 gjuhë; rumanishte e zgjeruar, me kod të vetin. Shkalla 1 për të gjitha, **shkalla 2** për 10 gjuhë (en, fr, de, pt, no, da, hu, ga, cy, ur) përmes liblouis.
- **Leximi me prekje:** qelizë, fjalë, paragraf, kapitull; dy qeliza ngjitur; mënyrë mësimi me teste; shkrim Perkins.
- **Mjete:** shenjues faqesh, kërkim, përsëritje paragrafi, përmbledhje lokale ekstraktive, faqja e mësuesit (tekst + brajl, me buton shtypjeje dhe stil të posaçëm shtypjeje), ndalim urgjent (tundje, Esc), kontrast i lartë, tekst i zmadhuar, komanda zanore (në rumanisht).
- **Eksport:** `.brf` (brajl ASCII, faqet ndahen me shenjën e ndërrimit të faqes, për printerë dhe ekrane brajli) me **madhësi faqeje të konfigurueshme** (qeliza për rresht 28-42, rreshta për faqe 20-28; parazgjedhja 40 × 25; zgjedhja mbahet mend) dhe tekst brajl Unicode. Ende i pa kontrolluar në një printer ose ekran real.
- **Katalogu:** burime falas librash në rumanisht dhe në gjuhë të tjera, si dhe burime librash që janë tashmë në brajl.
- **Përkthim automatik** në rumanisht (opsional, modeli shkarkohet një herë, ~700 MB).

## Çfarë kërkon internet
OCR (të dhënat gjuhësore shkarkohen një herë; motori përfshihet), komandat zanore (shërbimi i shfletuesit) dhe përkthimi automatik. Gjithçka tjetër punon jashtë linje.

## Kufizime — lexojini para përdorimit serioz
(Paralajmërimi më poshtë shfaqet edhe në ekranin e parë të aplikacionit.)
- Tabelat e brajlit **nuk janë validuar nga lexues amtarë të brajlit** dhe aplikacioni **nuk është testuar në pajisje reale me prekje** (dridhje, ekran) as me lexues ekrani. Testet automatike kontrollojnë konsistencën, jo nëse teksti është i saktë për lexuesin.
- Për kinezishten, kantonezishten, japonezishten dhe koreanishten brajli merret përafërsisht, nga shqiptimi; disa lexime mund të jenë të gabuara.
- Shkalla 2 vjen nga liblouis 3.2.0 (tabela të vjetra). Nuk ka shkallë 2 të standardizuar për rumanishten; përdoret shkalla 1.
- iPhone/iPad nuk lejojnë dridhje nga shfletuesi. Përdorni Android + Chrome ose eksportoni `.brf`.
- Komandat zanore dhe OCR u verifikuan me simulime, jo me zë real ose me skanime reale përmes internetit.
- Të paimplementuara: ekran brajli harduerik (WebHID), zë nervor jashtë linje, aplikacion i instalueshëm (PWA).

## Kërkohet validim (i pa bërë)
Tabelat e brajlit **nuk** janë validuar nga lexues të brajlit dhe asnjë organizatë nuk e ka validuar ose miratuar aplikacionin. **Aktualisht nuk ka bashkëpunim me Shoqatën e të Verbërve të Rumanisë (Asociația Nevăzătorilor din România) ose me ndonjë shoqatë tjetër**; validimi nga lexues të verbër dhe të shurdhër-verbër, mësues të brajlit dhe organizata të tilla kërkohet dhe mirëpritet (shihni "Raportet e gabimeve" më poshtë). Deri sa të ndodhë kjo, rezultatin trajtojeni si të paverifikuar.

## Brajli i shkallës 2 dhe BRF: statusi
- Shkalla 2 ekziston për 10 gjuhë (en, fr, de, pt, no, da, hu, ga, cy, ur) përmes liblouis 3.2.0; për të gjitha gjuhët e tjera, përfshirë rumanishten, aplikacioni prodhon shkallën 1. Shkalla 2 për rumanishten nuk është implementuar: autori nuk njeh asnjë kod të standardizuar rumun të shkurtuar (për t'u verifikuar me komunitetin e brajlit).
- Eksporti `.brf`: qeliza për rresht dhe rreshta për faqe të konfigurueshme (shihni më sipër). Që nga 1.4.0 ka edhe një **margjinë të majtë** opsionale (0-6 qeliza bosh) dhe një **numër faqeje brajli** opsional (⠼ ndjekur nga shifrat e shkruara me shkronjat a-j, e rreshtuar djathtas, në krye ose në fund të faqes; llogaritet brenda rreshtave për faqe). Të dyja janë të çaktivizuara si parazgjedhje (skedari është atëherë identik me më parë) dhe mbahen mend në cilësime. Madhësia e letrës, paraqitja dypalëshe (interpoint), margjinat e lidhjes që alternojnë mes faqeve tek dhe çift, dhe numrat e faqeve të shtypura të librit burim nuk trajtohen nga aplikacioni; caktojini në softuerin e printerit. Këto opsione janë kontrolluar vetëm me teste automatike (përfshirë eksportin Unicode, që shfaq ⠼⠁ për faqen 1), jo në një printer ose ekran real.

## Raportet e gabimeve
Nëse një fjalë shfaqet me brajl të gabuar, përdorni **⋯ → Report a braille error** në aplikacion, pastaj bashkëngjitni skedarin në një *Issue*. Raporti më i dobishëm është ai nga një lexues amtar i brajlit, me gjuhën, fjalën dhe formën e saktë.

## Privatësia
Aplikacioni nuk ka server të vetin, llogari, statistika apo gjurmim; librat qëndrojnë në shfletues, ndërsa progresi dhe shenjuesit ruhen lokalisht. **Por disa funksione opsionale kontaktojnë palë të treta:**
- **OCR** (imazhe/PDF të skanuara): motori (`tesseract.js`) është pjesë e depozitës (`vendor/`, ngarkohet me SRI); në përdorimin e parë të një gjuhe, të dhënat e saj shkarkohen nga `raw.githubusercontent.com` (commit i fiksuar, SHA-256 i verifikuar para përdorimit); ai server sheh adresën IP, jo tekstin e librit.
- **Përkthim automatik** (opsional): biblioteka (`transformers.js`) është në `vendor/`; `.wasm` i ONNX Runtime (~22 MB) shkarkohet nga një shteg i saktë në `cdn.jsdelivr.net` (version i fiksuar, SHA-256 i verifikuar, përndryshe refuzohet) dhe modeli (~700 MB) nga `huggingface.co`; përkthimi ekzekutohet lokalisht.
- **Komandat zanore:** përdorin njohjen e të folurit të shfletuesit (`SpeechRecognition`); në Chrome, për shembull, audioja dërgohet te shërbimi zanor i prodhuesit të shfletuesit.
- Lidhjet në katalogun e librave çojnë te faqe të jashtme, vetëm me klikim.
Pa këto funksione, aplikacioni nuk bën asnjë kërkesë rrjeti.

## Licenca
Kodi i vetë: MIT (shihni [LICENSE](LICENSE)). Komponentët e palëve të treta (liblouis, pdf.js dhe të tjerë) kanë licencat e tyre; shihni [NOTICE.md](NOTICE.md). Disa shënime atje janë shënuar "për t'u verifikuar" (tabela e kanxhit e derivuar nga pykakasi, ndoshta GPL-3.0; tabelat kineze/kantoneze me burim të padokumentuar; modeli NLLB-200, CC-BY-NC, i shkarkuar me kërkesë) dhe duhet të sqarohen nga autori para se licenca MIT të konsiderohet përfundimtare.

**Statusi i licencës (në zgjidhje).** Tabela kanxhi → hiragana (japonisht) është e derivuar nga pykakasi (GPL-3.0) dhe burimi i tabelave pinyin (kinezisht) dhe jyutping (kantonezisht) nuk është i dokumentuar; nëse janë të pajtueshme me licencën MIT nuk është zgjidhur ende dhe **licenca nuk është ndryshuar**. Deri në zgjidhje, ato tabela mund të çaktivizohen te Cilësimet (pjesa tjetër e aplikacionit, përfshirë kanën dhe hangulin, nuk preket). Opsionet për autorin: (1) licencimi i të gjithë projektit nën GPL-3.0; (2) zëvendësimi i tabelave me të dhëna lejuese ose në pronësi publike (p.sh. të dhëna CC0 / të derivuara nga Unicode Unihan me burim të dokumentuar); (3) heqja e gjuhëve të prekura.

Auditimi: 2026-10-10; raundi 2 (2026-10-11): paralajmërim validimi në ekranin e parë; licenca MIT dhe NOTICE.md mbetën të pandryshuara (konfliktet pykakasi/GPL, liblouis/LGPL dhe NLLB/CC-BY-NC mbeten për t'u sqaruar nga autori); SRI për skriptet jsDelivr nuk u shtua dot (pa rrjet për llogaritjen e hash-eve).

## Funksione të reja (v1.1.0)

- **Etiketa e transparencës** (klikoni `v 1.1.0 · 2026-10-14` në fund të faqes, paketë e përbashkët): tregon çfarë ruajtjeje lokale përdor aplikacioni (progres, shenjues, cilësime) dhe që funksionet bazë nuk bëjnë kërkesa rrjeti.
- **Kopje rezervë `.fff.json`** e progresit të leximit, shenjuesve dhe cilësimeve (eksport/import, opsionalisht e enkriptuar me fjalëkalim; vetë librat nuk përfshihen).
- **Shndërrimi në brajl, leximi me prekje dhe audiolibri janë të pandryshuar**: krahasuar me 1.0.0, u shtuan vetëm blloku i paketës dhe versioni. CSP nuk u modifikua (mbetet pa `script-src`, për arsyet në histori). Nuk u shtua asgjë që prek tabelat e brajlit.
- Tekstet e reja janë në ro, en, fr, it, es, pt, hu, de; përkthimet janë të gjeneruara automatikisht dhe nuk janë kontrolluar nga folës amtarë.
- Teste: `tests/fff-r8.test.mjs` (rrjeti i bllokuar, 1280 dhe 360 px, axe 0 shkelje në dialogun e ri). Kufizim: aplikacioni nuk është testuar në pajisje reale me prekje, si më parë.

## Historia / Regjistri i ndryshimeve

### 1.2.7 — 2026-10-22
- Siguria: asnjë kod nuk besohet më nga një CDN gjatë ekzekutimit. `tesseract.js` 5.1.1 (me `tesseract.js-core` 5.1.0, ndërtim SIMD) dhe `transformers.js` 3.8.1 janë tani në `vendor/` (ngarkohen nga i njëjti origjinë me SRI dhe parangarkohen nga service worker). Të dhënat gjuhësore të OCR-së vijnë nga një commit i fiksuar `tessdata_fast` dhe `.wasm` i ONNX Runtime nga një shteg npm i fiksuar; të dyja verifikohen me SHA-256 para përdorimit (përndryshe refuzohen). CSP: `cdn.jsdelivr.net` u hoq nga `script-src`, `connect-src` u kufizua në shtigje të sakta. Rreth 5 MB u shtuan në depozitë (shihni `NOTICE.md`).
- OCR kërkon WebAssembly SIMD; nga `file://` bibliotekat e OCR-së dhe të përkthimit nuk mund të ngarkohen (përdorni https ose një server lokal).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes/teksti u rregulluan

### 1.2.5 — 2026-10-22
- Siguria: Content-Security-Policy i plotë (`default-src 'none'`; skripte vetëm nga hash-e dhe `cdn.jsdelivr.net`; lidhje vetëm me `cdn.jsdelivr.net`, `raw.githubusercontent.com` dhe `huggingface.co`/`hf.co`). `'unsafe-eval'` mbetet, i nevojshëm për liblouis (shkalla 2); `blob:` mbetet, i nevojshëm për pdf.js të integruar. Verifikuar: shkalla 2, PDF, OCR dhe bllokimi i hosteve të palistuara.
- Transparenca: hostet e jashtme të deklaruara tani përputhen me ato reale (`raw.githubusercontent.com` për të dhënat gjuhësore të OCR-së dhe `huggingface.co` për modelin e përkthimit mungonin).
- Licencat: opsion i ri te Cilësimet që çaktivizon tabelat e leximit kineze, kantoneze dhe japoneze (kanxhi), dhe një shënim "Licencat dhe statusi ligjor" në aplikacion (përkthyer në 8 gjuhë). Statusi: **në zgjidhje** nga autori, shihni më poshtë.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking

### 1.2.3 — 2026-10-22
- Qasshmëria: një H1 i vetëm për ekran (titujt e tjerë janë H2 me të njëjtën pamje); fusha e ngjitjes së tekstit tani ka emër të qasshëm.
- Hapi "Report a braille mistake" nuk përdor më prompt bllokues të shfletuesit: hap një dialog brenda aplikacionit (përkthyer në të 8 gjuhët).
- Celular: mbishkrimet e vogla u ngritën në të paktën 12 px; lidhjet në listat e burimeve kanë zonë më të madhe prekjeje.

### 1.2.2 — 2026-10-22
- u hoq njoftimi i dyfishtë anglisht i validimit që shfaqej nën ndërfaqen rumune (njoftimi rumun e thotë tashmë të njëjtën gjë).

### 1.2.1 — 2026-10-22
- Katalogu i burimeve të librave (emrat, shënimet e çmimit dhe përshkrimet) dhe titulli i faqes tani ndjekin gjuhën e ndërfaqes në vend që të mbeten rumanisht.

### 1.1.1 — 2026-10-18
- Rregulluar: zbulimi i gjuhës nuk voton më katalanisht për çdo pikë të mesme "·" (përdoret në tituj, p.sh. Nota Zero); mbetet vetëm gjeminata "l·l". Skedarët .md rumunë që përmbajnë "·" tani njihen si `ro`.

### 1.1.0 — 2026-10-14
- E re: etiketa e transparencës dhe kopja rezervë `.fff.json` (paketë e përbashkët). Shndërrimi në brajl i pandryshuar.

### 1.0.0 — 2026-10-12
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fund i faqes).

### 11 tetor 2026 (raundi 7)
- Rregulluar: eksporti .BRF/.txt tani kap gabimet (mesazh "Export failed" në vend të dështimit të heshtur) dhe çaktivizon butonat gjatë ekzekutimit, që dy shkarkime të mos nisin njëkohësisht; një dështim shkarkimi nuk u riprodhua dot në Chromium (shkarkimet punojnë), prandaj shkaku i raportuar mbetet i pakonfirmuar.
- Përmirësuar: paralajmërimi në ekranin e parë është i shkurtër në rumanisht, me versionin anglisht (shënuar `lang="en"`) në një panel "English"; një shënim për kodimin ASCII të brajlit të eksportit .BRF.
- Pa ndryshim: pa `script-src` në CSP dhe pa SRI (liblouis/`new Function`, workers dhe WASM nga jsDelivr; nuk mund të verifikohen pa rrjet); licencat mbeten vendim i autorit.

### 11 tetor 2026 (raundi 6)
- Shtuar: një buton "Print" në faqen e mësuesit, me stil shtypjeje që ruan vetëm brajlin dhe tekstin e paragrafit; respekton `prefers-reduced-motion` dhe `prefers-contrast: more`.
- Pa ndryshim: pa `script-src` në CSP (do të duhej `unsafe-eval` për liblouis, workers/WASM nga jsDelivr për OCR dhe përkthim, e pamundur për t'u verifikuar pa rrjet).

### 11 tetor 2026
- Rregulluar: butonat e eksportit (.BRF dhe tekst brajl Unicode) tani janë të dukshëm drejtpërdrejt në ekranin kryesor (hapi 3), jo në një seksion të palosur.
- Rregulluar: fusha e kërkimit të gjuhës kishte sfond të bardhë me tekst të çelët (kontrast i pamjaftueshëm); ekranet Braille, Audio, Learn dhe Write kanë tani titull të nivelit 1 (0 shkelje axe-core në 1280 dhe 360 px, edhe pas ngarkimit të tekstit).
- Pa ndryshim (vendim i autorit): licencat e komponentëve pykakasi/NLLB/liblouis mbeten për t'u sqaruar; `new Function` (ngarkimi i liblouis) mbahet, i nevojshëm për brajlin e shkallës 2.

### 1.3.0 — 2026-10-27
- E re: eksporti `.brf` lejon zgjedhjen e madhësisë së faqes (qeliza për rresht 28-42, rreshta për faqe 20-28; parazgjedhja 40 × 25), e mbajtur mend në cilësime; `.brf` i shkrimit Perkins e përdor gjithashtu. Përkthyer në 8 gjuhë.
- Dokumentacioni: seksionet "Kërkohet validim (i pa bërë)" dhe "Brajli i shkallës 2 dhe BRF: statusi"; rreshtat "Statusi / Jashtë linje".
