# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 1.6.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** eksperimenta · **Senrete:** plene por la bazaj funkcioj; bezonas interreton por la lingvaj datumoj de OCR, voĉaj komandoj kaj aŭtomata traduko

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Rekte / demonstraĵo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — ekrankopio](screenshot.en.png)

Konvertas ajnan libron (EPUB, TXT, HTML, DOCX, PDF, BRF, bildoj) en palpeblan brajlon por surdblinduloj aŭ en aŭdlibron por blinduloj. Unu sola HTML-dosiero, 137 lingvoj kaj kodoj (brajlo de grado 1); la funkcioj de OCR, voĉaj komandoj kaj traduko bezonas interreton.

**Ajna libro, kiel palpebla brajlo aŭ kiel aŭdlibro — el unu sola HTML-dosiero, sen konto, sen servilo.**

*Senreta TTT-aplikaĵo el unu dosiero, kiu konvertas libron en brajlon sur tuŝekrano (vibrado, por surdblindaj legantoj) aŭ en TTS-aŭdlibron (por blindaj legantoj). Pli ol 130 lingvoj, la rumana unue.*

**Rekta aplikaĵo:** nuntempe ne ekzistas konfirmita publika adreso (GitHub Pages ne estas ŝaltita aŭ la adreso ne estis kontrolita dum la revizio). Elŝutu `index.html` kaj malfermu ĝin en foliumilo; la bazaj funkcioj laboras senrete.

## Por kiu ĝi estas
- **Surdblinduloj:** la libro fariĝas brajlo sur la tuŝekrano. Ĉiu ĉelo havas 6 punktojn; la altigitaj punktoj sentiĝas kiel vibrado sub la fingro. Ekzistas ankaŭ aŭtomataj vibradoj, laŭ la ritmo de la ĉeloj.
- **Blinduloj:** la libro fariĝas aŭdlibro per la parolsintezilo de la aparato, kun aŭtomata daŭrigo, ĝustigebla rapideco kaj dormtempigilo.

## Kion ĝi faras
- **Enigaj formatoj:** EPUB, TXT, HTML, DOCX, PDF (kun teksto, senrete), BRF/BRL kaj Unikodaj brajlaj tekstoj, skanitaj PDF-dosieroj kaj PNG/JPG/WebP-bildoj (per OCR).
- **Brajlo:** pli ol 130 lingvoj; vastigita rumana, kun propra kodo. Grado 1 por ĉiuj, **grado 2** por 10 lingvoj (en, fr, de, pt, no, da, hu, ga, cy, ur) per liblouis.
- **Palpebla legado:** ĉelo, vorto, alineo, ĉapitro; du apudaj ĉeloj; lerna reĝimo kun testoj; skribado laŭ Perkins.
- **Iloj:** legosignoj, serĉo, ripeto de alineo, loka ekstraktiva resumo, instruista paĝo (teksto + brajlo, kun presa butono kaj speciala presa stilo), urĝa haltigo (skuado, Esc), alta kontrasto, pligrandigita teksto, voĉaj komandoj (en la rumana).
- **Eksporto:** `.brf` (ASCII-brajlo, paĝoj apartigitaj per paĝoforĵeto, por brajlaj presiloj kaj ekranoj) kun **agordebla paĝgrandeco** (ĉeloj por linio 28-42, linioj por paĝo 20-28; implicite 40 × 25; la elekto estas memorata) kaj Unikoda brajla teksto. Ankoraŭ ne kontrolita per vera presilo aŭ ekrano.
- **Katalogo:** senpagaj fontoj de libroj en la rumana kaj aliaj lingvoj, kaj ankaŭ fontoj de libroj jam en brajlo.
- **Aŭtomata traduko** en la rumanan (nedeviga, la modelo elŝutiĝas unufoje, ~700 MB).

## Kio bezonas interreton
OCR (la lingvaj datumoj elŝutiĝas unufoje; la motoro estas inkluzivita), voĉaj komandoj (servo de la foliumilo) kaj aŭtomata traduko. Ĉio alia laboras senrete.

## Limigoj — legu antaŭ serioza uzo
(La suba averto aperas ankaŭ sur la unua ekrano de la aplikaĵo.)
- La brajlaj tabeloj **ne estis validigitaj de denaskaj legantoj de brajlo** kaj la aplikaĵo **ne estis testita per veraj tuŝaj aparatoj** (vibrado, ekrano) nek per ekranlegiloj. La aŭtomataj testoj kontrolas koherecon, ne ĉu la teksto estas ĝusta por la leganto.
- Por la ĉina, kantona, japana kaj korea la brajlo ricevas proksimume, laŭ prononco; kelkaj legoj povas esti malĝustaj.
- Grado 2 venas de liblouis 3.2.0 (malnovaj tabeloj). Ne ekzistas normigita grado 2 por la rumana; oni uzas gradon 1.
- iPhone/iPad ne permesas vibradon el la foliumilo. Uzu Android + Chrome aŭ eksportu `.brf`.
- Voĉaj komandoj kaj OCR estis kontrolitaj per simuladoj, ne per vera voĉo aŭ skanaĵoj tra interreto.
- Ne realigitaj: aparatara brajla ekrano (WebHID), senreta neŭrona voĉo, instalebla aplikaĵo (PWA).

## Validigo dezirata (ne farita)
La brajlaj tabeloj **ne** estis validigitaj de legantoj de brajlo, kaj neniu organizo validigis aŭ aprobis la aplikaĵon. **Nuntempe ne ekzistas kunlaboro kun la Rumania Asocio de Blinduloj (Asociația Nevăzătorilor din România) nek kun alia asocio**; validigo far blindaj kaj surdblindaj legantoj, instruistoj de brajlo kaj similaj organizoj estas dezirata kaj bonvena (vidu "Raportoj de eraroj" sube). Ĝis tio okazos, traktu la rezulton kiel nekontrolitan.

## Brajlo de grado 2 kaj BRF: stato
- Grado 2 ekzistas por 10 lingvoj (en, fr, de, pt, no, da, hu, ga, cy, ur) per liblouis 3.2.0; por ĉiuj aliaj lingvoj, inkluzive de la rumana, la aplikaĵo produktas gradon 1. Grado 2 por la rumana ne estas realigita: neniu normigita rumana mallongigita kodo estas konata de la aŭtoro (kontrolenda kun la brajla komunumo).
- `.brf`-eksporto: agordeblaj ĉeloj por linio kaj linioj por paĝo (vidu supre). Ekde 1.4.0 ekzistas ankaŭ nedeviga **maldekstra marĝeno** (0-6 malplenaj ĉeloj) kaj nedeviga **brajla paĝnumero** (⠼ sekvata de la ciferoj skribitaj per la literoj a-j, dekstre ĝustigita, supre aŭ malsupre de la paĝo; ĝi kalkuliĝas ene de la linioj por paĝo). Ambaŭ estas implicite malŝaltitaj (la dosiero tiam estas identa al antaŭe) kaj memoriĝas en la agordoj. Papergrandeco, duflanka (interpoint) aranĝo, bindomarĝenoj alternantaj inter neparaj kaj paraj paĝoj, kaj la presitaj paĝnumeroj de la fonta libro ne estas traktataj de la aplikaĵo; agordu ilin en la programaro de la presilo. Tiuj opcioj estis kontrolitaj nur per aŭtomataj testoj (inkluzive de la Unikoda eksporto, kiu montras ⠼⠁ por paĝo 1), ne per vera presilo aŭ ekrano.

## Raportoj de eraroj
Se vorto aperas kun malĝusta brajlo, uzu **⋯ → Report a braille error** en la aplikaĵo, poste almetu la dosieron al *Issue*. La plej utila raporto estas tiu de denaska leganto de brajlo, kun la lingvo, la vorto kaj la ĝusta formo.

## Privateco
La aplikaĵo havas neniun propran servilon, konton, statistikon aŭ spuradon; la libroj restas en la foliumilo, kaj progreso kaj legosignoj estas konservataj loke. **Sed kelkaj nedevigaj funkcioj kontaktas triajn partiojn:**
- **OCR** (bildoj/skanitaj PDF): la motoro (`tesseract.js`) estas parto de la deponejo (`vendor/`, ŝargita kun SRI); je la unua uzo de lingvo ĝiaj datumoj elŝutiĝas el `raw.githubusercontent.com` (fiksita commit, SHA-256 kontrolita antaŭ uzo); tiu servilo vidas la IP-adreson, ne la tekston de la libro.
- **Aŭtomata traduko** (nedeviga): la biblioteko (`transformers.js`) estas en `vendor/`; la `.wasm` de ONNX Runtime (~22 MB) elŝutiĝas de preciza vojo ĉe `cdn.jsdelivr.net` (fiksita versio, SHA-256 kontrolita, alie rifuzita) kaj la modelo (~700 MB) de `huggingface.co`; la traduko funkcias loke.
- **Voĉaj komandoj:** ili uzas la voĉrekonon de la foliumilo (`SpeechRecognition`); en Chrome, ekzemple, la sono sendiĝas al la voĉa servo de la foliumila fabrikanto.
- La ligiloj en la libro-katalogo kondukas al eksteraj retejoj, nur per klako.
Sen tiuj funkcioj, la aplikaĵo faras neniujn retajn petojn.

## Licenco
Propra kodo: MIT (vidu [LICENSE](LICENSE)). La triaj komponantoj (liblouis, pdf.js kaj aliaj) havas siajn proprajn licencojn; vidu [NOTICE.md](NOTICE.md). Kelkaj enskriboj tie estas markitaj "kontrolenda" (la kanĵi-tabelo derivita de pykakasi, eble GPL-3.0; la ĉinaj/kantonaj tabeloj kun nedokumentita fonto; la modelo NLLB-200, CC-BY-NC, elŝutita laŭpete) kaj devas esti klarigitaj de la aŭtoro antaŭ ol la licenco MIT estu rigardata kiel definitiva.

**Stato de la licenco (en solvado).** La tabelo kanĵi → hiragano (japana) estas derivita de pykakasi (GPL-3.0) kaj la fonto de la tabeloj de pinjino (ĉina) kaj jutpingo (kantona) ne estas dokumentita; ĉu ili kongruas kun la licenco MIT ankoraŭ ne estas decidita kaj **la licenco ne estis ŝanĝita**. Ĝis tio estos solvita, tiuj tabeloj povas esti malŝaltitaj en la Agordoj (la resto de la aplikaĵo, inkluzive de kanao kaj hangulo, ne estas tuŝita). Eblecoj por la aŭtoro: (1) licenci la tutan projekton laŭ GPL-3.0; (2) anstataŭigi la tabelojn per permesemaj aŭ publikdomajnaj datumoj (ekz. CC0 / datumoj derivitaj de Unicode Unihan kun dokumentita fonto); (3) forigi la tuŝitajn lingvojn.

Revizio: 2026-10-10; dua rondo (2026-10-11): validiga averto sur la unua ekrano; la licenco MIT kaj NOTICE.md restis neŝanĝitaj (la konfliktoj pykakasi/GPL, liblouis/LGPL kaj NLLB/CC-BY-NC restas klarigendaj de la aŭtoro); SRI por la jsDelivr-skriptoj ne povis esti aldonita (neniu reto por kalkuli la haŝojn).

## Novaj funkcioj (v1.1.0)

- **Travidebla etikedo** (alklaku `v 1.1.0 · 2026-10-14` en la piedlinio, komuna ilaro): montras kian lokan konservadon la aplikaĵo uzas (progreso, legosignoj, agordoj) kaj ke la bazaj funkcioj faras neniujn retajn petojn.
- **`.fff.json`-sekurkopio** de legprogreso, legosignoj kaj agordoj (eksporto/importo, laŭvole ĉifrita per pasvorto; la libroj mem ne estas inkluzivitaj).
- **Brajla konverto, palpebla legado kaj aŭdlibro estas neŝanĝitaj**: kompare kun 1.0.0, nur la bloko de la ilaro kaj la versio estis aldonitaj. La CSP ne estis modifita (ĝi restas sen `script-src`, pro la kialoj en la historio). Nenio tuŝanta la brajlajn tabelojn estis aldonita.
- La novaj tekstoj estas en ro, en, fr, it, es, pt, hu, de; la tradukoj estas maŝine generitaj kaj ne kontrolitaj de denaskaj parolantoj.
- Testoj: `tests/fff-r8.test.mjs` (reto blokita, 1280 kaj 360 px, axe 0 malobservoj en la nova dialogo). Limigo: la aplikaĵo ne estis testita per veraj tuŝaj aparatoj, kiel antaŭe.

## Historio / Ŝanĝoprotokolo

### 1.2.7 — 2026-10-22
- Sekureco: neniu kodo plu estas fidata de CDN dum rultempo. `tesseract.js` 5.1.1 (kun `tesseract.js-core` 5.1.0, SIMD-eldono) kaj `transformers.js` 3.8.1 nun estas en `vendor/` (ŝargitaj de la sama origino kun SRI kaj antaŭkaŝmemorigitaj de la service worker). La lingvaj datumoj de OCR venas de fiksita commit de `tessdata_fast` kaj la `.wasm` de ONNX Runtime de fiksita npm-vojo; ambaŭ estas kontrolitaj per SHA-256 antaŭ uzo (alie rifuzitaj). CSP: `cdn.jsdelivr.net` estis forigita el `script-src`, `connect-src` limigita al precizaj vojoj. Ĉirkaŭ 5 MB aldoniĝis al la deponejo (vidu `NOTICE.md`).
- OCR bezonas WebAssembly SIMD; el `file://` la bibliotekoj de OCR kaj traduko ne povas esti ŝargitaj (uzu https aŭ lokan servilon).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco; tuŝceloj/teksto korektitaj

### 1.2.5 — 2026-10-22
- Sekureco: kompleta Content-Security-Policy (`default-src 'none'`; skriptoj nur el haŝoj kaj `cdn.jsdelivr.net`; konektoj nur al `cdn.jsdelivr.net`, `raw.githubusercontent.com` kaj `huggingface.co`/`hf.co`). `'unsafe-eval'` restas, bezonata de liblouis (grado 2); `blob:` restas, bezonata de la enigita pdf.js. Kontrolite: grado 2, PDF, OCR kaj blokado de nelistigitaj gastigantoj.
- Travidebleco: la deklaritaj eksteraj gastigantoj nun kongruas kun la realaj (`raw.githubusercontent.com` por la lingvaj datumoj de OCR kaj `huggingface.co` por la tradukmodelo mankis).
- Licencoj: nova opcio en la Agordoj, kiu malŝaltas la legotabelojn de la ĉina, kantona kaj japana (kanĵi), kaj noto "Licencoj kaj jura stato" en la aplikaĵo (tradukita en 8 lingvojn). Stato: **en solvado** de la aŭtoro, vidu sube.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.3 — 2026-10-22
- Alirebleco: nur unu H1 por ekrano (la aliaj titoloj estas H2 kun la sama aspekto); la kampo por alglui tekston nun havas alireblan nomon.
- La paŝo "Report a braille mistake" ne plu uzas blokantan prompt de la foliumilo: ĝi malfermas dialogon ene de la aplikaĵo (tradukitan en ĉiujn 8 lingvojn).
- Poŝtelefone: malgrandaj legendoj plialtigitaj al almenaŭ 12 px; ligiloj en la fontlistoj havas pli grandan tuŝareon.

### 1.2.2 — 2026-10-22
- forigita la duobla angla validiga rimarko, kiu aperis sub la rumana interfaco (la rumana rimarko jam diras la samon).

### 1.2.1 — 2026-10-22
- La katalogo de libro-fontoj (nomoj, prezaj notoj kaj priskriboj) kaj la paĝotitolo nun sekvas la interfacan lingvon anstataŭ resti rumanaj.

### 1.1.1 — 2026-10-18
- Korektite: lingva detekto ne plu voĉdonas la katalunan por ĉiu meza punkto "·" (uzata en titoloj, ekz. Nota Zero); restas nur la geminato "l·l". Rumanaj .md-dosieroj enhavantaj "·" nun estas rekonataj kiel `ro`.

### 1.1.0 — 2026-10-14
- Nova: travidebla etikedo kaj `.fff.json`-sekurkopio (komuna ilaro). Brajla konverto neŝanĝita.

### 1.0.0 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (piedlinio).

### 11 oktobro 2026 (rondo 7)
- Korektite: la .BRF/.txt-eksporto nun kaptas erarojn (mesaĝo "Export failed" anstataŭ silenta malsukceso) kaj malŝaltas la butonojn dum ĝi funkcias, por ke du elŝutoj ne komenciĝu samtempe; elŝuta malsukceso ne estis reprodukebla en Chromium (elŝutoj funkcias), do la raportita kaŭzo restas nekonfirmita.
- Plibonigite: la averto sur la unua ekrano estas mallonga en la rumana, kun la angla versio (markita `lang="en"`) en panelo "English"; noto pri la ASCII-brajla kodado de la .BRF-eksporto.
- Neŝanĝite: neniu `script-src` en la CSP kaj neniu SRI (liblouis/`new Function`, workers kaj WASM el jsDelivr; ili ne povas esti kontrolitaj sen reto); la licencoj restas decido de la aŭtoro.

### 11 oktobro 2026 (rondo 6)
- Aldonite: butono "Print" en la instruista paĝo, kun presa stilo, kiu konservas nur la brajlon kaj la tekston de la alineo; ĝi respektas `prefers-reduced-motion` kaj `prefers-contrast: more`.
- Neŝanĝite: neniu `script-src` en la CSP (ĝi postulus `unsafe-eval` por liblouis, workers/WASM el jsDelivr por OCR kaj traduko, neeble kontrolebla sen reto).

### 11 oktobro 2026
- Korektite: la eksportaj butonoj (.BRF kaj Unikoda brajla teksto) nun videblas rekte sur la ĉefa ekrano (paŝo 3), ne en kunfalda sekcio.
- Korektite: la lingva serĉkampo havis blankan fonon kun hela teksto (nesufiĉa kontrasto); la ekranoj Braille, Audio, Learn kaj Write nun havas titolon de nivelo 1 (0 malobservoj de axe-core ĉe 1280 kaj 360 px, ankaŭ post ŝargo de teksto).
- Neŝanĝite (decido de la aŭtoro): la licencoj de la komponantoj pykakasi/NLLB/liblouis restas klarigendaj; `new Function` (ŝargo de liblouis) estas konservita, bezonata por brajlo de grado 2.

### 1.3.0 — 2026-10-27
- Nova: la `.brf`-eksporto permesas elekti la paĝgrandecon (ĉeloj por linio 28-42, linioj por paĝo 20-28; implicite 40 × 25), memorata en la agordoj; ankaŭ la `.brf` de Perkins-skribado uzas ĝin. Tradukite en 8 lingvojn.
- Dokumentaro: sekcioj "Validigo dezirata (ne farita)" kaj "Brajlo de grado 2 kaj BRF: stato"; linioj "Stato / Senrete".
