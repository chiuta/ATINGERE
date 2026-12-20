# ATINGERE

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 1.6.5 · **Ultima actualizare:** 2026-12-13

**Stare:** experimental · **Offline:** complet pentru funcțiile de bază; cere internet pentru datele de limbă OCR, comenzile vocale și traducerea automată

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Live / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — captură de ecran / screenshot](screenshot.ro.png)

Convertește orice carte (EPUB, TXT, HTML, DOCX, PDF, BRF, imagini) în braille tactil pentru persoane surdo-oarbe sau în audiobook pentru nevăzători. Un singur fișier HTML, 137 de limbi și coduri (braille grad 1); funcțiile OCR, comenzi vocale și traducere au nevoie de internet.

**Orice carte, în braille tactil sau în audiobook — dintr-un singur fișier HTML, fără cont, fără server.**

*Aplicație web dintr-un singur fișier, offline, care transformă o carte în braille pe ecranul tactil (vibrații, pentru cititorii surdo-orbi) sau în audiobook cu sinteză vocală (pentru cititorii nevăzători). Peste 130 de limbi, româna pe primul loc.*

**Aplicația live:** momentan nu există o adresă publică confirmată (GitHub Pages nu este activat sau adresa nu a fost verificată la audit). Descarcă `index.html` și deschide-l în browser; merge offline pentru funcțiile de bază.

## Pentru cine
- **Persoane surdo-oarbe:** cartea devine braille pe ecranul tactil. Fiecare celulă are 6 puncte; punctele ridicate se simt prin vibrație sub deget. Există și vibrații automate, în ritm de celule.
- **Persoane nevăzătoare:** cartea devine audiobook cu sinteza vocală a dispozitivului, cu reluare automată, viteză reglabilă și temporizator de somn.

## Ce face
- **Formate de intrare:** EPUB, TXT, HTML, DOCX, PDF (cu text, offline), BRF/BRL și texte Unicode braille, PDF-uri scanate și imagini PNG/JPG/WebP (prin OCR).
- **Braille:** peste 130 de limbi; română extinsă, cu cod propriu. Grad 1 pentru toate, **grad 2** pentru 10 limbi (en, fr, de, pt, no, da, hu, ga, cy, ur) prin liblouis.
- **Citire tactilă:** celulă, cuvânt, paragraf, capitol; două celule alăturate; mod învățare cu teste; scriere Perkins.
- **Instrumente:** semne de carte, căutare, repetarea paragrafului, rezumat extractiv local, pagina învățătorului (text + braille, cu buton de tipărire și stil de tipărire dedicat), oprire de urgență (scuturare, Esc), contrast mare, text mărit, comenzi vocale (în română).
- **Export:** `.brf` (braille ASCII, pagini separate prin salt de pagină, pentru imprimante de embosare și afișaje braille) cu **dimensiunea paginii configurabilă** (celule pe rând 28-42, rânduri pe pagină 20-28; implicit 40 × 25; alegerea este reținută) și text Unicode braille. Nu a fost verificat încă pe o imprimantă sau un afișaj reale.
- **Catalog:** surse gratuite de cărți în română și în alte limbi, plus surse de cărți deja în braille.
- **Traducere automată** în română (opțional, model descărcat o dată, ~700 MB).

## Ce are nevoie de internet
OCR (datele limbii se descarcă o dată; motorul este inclus), comenzile vocale (serviciul browserului) și traducerea automată. Restul funcționează offline.

**OCR-ul cere o descărcare la prima utilizare.** Motorul OCR este inclus, dar datele de limbă (tessdata) nu sunt împachetate: la prima utilizare a fiecărei limbi OCR se descarcă de pe `raw.githubusercontent.com` (commit fixat, SHA-256 verificat) și apoi sunt păstrate de browser/service worker. Offline, OCR-ul merge doar pentru limbile deja descărcate astfel; celelalte funcții nu au nevoie de el.

## Limite — citește înainte de utilizare serioasă
(Avertismentul de mai jos este afișat și pe primul ecran al aplicației.)
- Tabelele braille **nu au fost validate de cititori nativi de braille** și aplicația **nu a fost testată pe dispozitive tactile reale** (vibrații, ecran) sau cu cititoare de ecran. Testele automate verifică consecvența, nu faptul că textul e corect pentru cititor.
- Pentru chineză, cantoneză, japoneză și coreeană braille-ul se obține aproximativ, din pronunție; unele citiri pot greși.
- Grad 2 vine din liblouis 3.2.0 (tabele vechi). Pentru română nu există grad 2 standardizat; se folosește grad 1.
- iPhone/iPad nu permit vibrații din browser. Folosește Android + Chrome sau exportă `.brf`.
- Comenzile vocale și OCR-ul au fost verificate cu simulări, nu cu voce sau scanări reale pe internet.
- Neimplementat: afișaj braille hardware (WebHID), voce neurală offline, aplicație instalabilă (PWA).

## Validare dorită (nefăcută)
Tabelele braille **nu** au fost validate de cititori de braille și nicio organizație nu a validat sau susținut aplicația. **În prezent nu există nicio colaborare cu Asociația Nevăzătorilor din România sau cu altă asociație**; validarea de către cititori nevăzători și surdo-orbi, profesori de braille și astfel de organizații este dorită și binevenită (vezi „Rapoarte de greșeli” mai jos). Până atunci, consideră rezultatul neverificat.

## Braille grad 2 și BRF: stare
- Gradul 2 există pentru 10 limbi (en, fr, de, pt, no, da, hu, ga, cy, ur) prin liblouis 3.2.0; pentru toate celelalte limbi, inclusiv româna, aplicația produce grad 1. Gradul 2 pentru română nu este implementat: autorul nu cunoaște un cod românesc contractat standardizat (de verificat cu comunitatea braille).
- Export `.brf`: celule pe rând și rânduri pe pagină configurabile (vezi mai sus). Din 1.4.0 există și o **margine stângă** opțională (0-6 celule goale) și un **număr de pagină braille** opțional (⠼ urmat de cifrele scrise cu literele a-j, aliniat la dreapta, sus sau jos; intră în rândurile pe pagină). Ambele sunt oprite implicit (fișierul rămâne identic cu cel de până acum) și se rețin în setări. Formatul hârtiei, aranjarea față-verso (interpoint), marginile de legare alternante pe pagini pare/impare și numerotarea paginilor tipărite ale cărții-sursă nu sunt gestionate de aplicație; se setează în programul imprimantei. Opțiunile au fost verificate doar prin teste automate (inclusiv exportul Unicode, care arată ⠼⠁ la pagina 1), nu pe o imprimantă sau un afișaj braille reale.

## Rapoarte de greșeli
Dacă un cuvânt apare cu braille greșit, folosește în aplicație **⋯ → Raportează o greșeală de braille**, apoi atașează fișierul într-un *Issue*. Cel mai util este raportul unui cititor nativ de braille, cu limba, cuvântul și forma corectă.

## Confidențialitate
Aplicația nu are server propriu, cont, statistici sau urmărire; cărțile rămân în browser, iar progresul și semnele de carte se salvează local. **Dar unele funcții opționale contactează terți:**
- **OCR** (imagini/PDF scanat): motorul (`tesseract.js`) face parte din depozit (`vendor/`, încărcat cu SRI); la prima folosire a unei limbi, datele ei se descarcă de pe `raw.githubusercontent.com` (commit fixat, SHA-256 verificat înainte de folosire); acel server vede adresa IP, nu textul cărții.
- **Traducere automată** (opțională): biblioteca (`transformers.js`) este în `vendor/`; `.wasm`-ul ONNX Runtime (~22 MB) se descarcă de la o cale exactă de pe `cdn.jsdelivr.net` (versiune fixată, SHA-256 verificat, altfel refuzat), iar modelul (~700 MB) de pe `huggingface.co`; traducerea rulează local.
- **Comenzi vocale**: folosesc recunoașterea vocală a browserului (`SpeechRecognition`); în Chrome, de exemplu, audio este trimis serviciului de voce al furnizorului browserului.
- Linkurile din catalogul de cărți duc la site-uri externe, doar la click.
Fără aceste funcții, aplicația nu face cereri de rețea.

## Licență
Codul propriu: MIT (vezi [LICENSE](LICENSE)). Componentele terțe (liblouis, pdf.js și altele) au licențe proprii; vezi [NOTICE.md](NOTICE.md). Unele intrări de acolo sunt marcate „de verificat" (tabelul kanji derivat din pykakasi, posibil GPL-3.0; tabelele chineză/cantoneză cu sursă nedocumentată; modelul NLLB-200, CC-BY-NC, descărcat la cerere) și trebuie clarificate de autor înainte ca licența MIT să fie considerată definitivă.

**Stare licențe (în curs de rezolvare).** Tabelul kanji → hiragana (japoneză) este derivat din pykakasi (GPL-3.0), iar sursa tabelelor pinyin (chineză) și jyutping (cantoneză) nu este documentată; compatibilitatea cu licența MIT nu este încă stabilită, iar **licența nu a fost schimbată**. Până la rezolvare, aceste tabele pot fi dezactivate din Setări (restul aplicației, inclusiv kana și hangul, nu este afectat). Opțiuni pentru autor: (1) licențierea întregului proiect sub GPL-3.0; (2) înlocuirea tabelelor cu date permisive sau din domeniul public (ex. CC0 / derivate din Unicode Unihan, cu sursă documentată); (3) scoaterea limbilor afectate.

Audit: 2026-10-10; rundă 2 (2026-10-11): avertisment de validare pe primul ecran; licența MIT și NOTICE.md păstrate neschimbate (conflictele pykakasi/GPL, liblouis/LGPL și NLLB/CC-BY-NC rămân de clarificat de autor); SRI pentru scripturile jsDelivr nu a putut fi adăugat (fără rețea pentru calculul hash-urilor).

## Funcții noi (v1.1.0)

- **Etichetă de transparență** (clic pe `v 1.1.0 · 2026-10-14` din subsol, kit comun): arată ce stocare locală folosește aplicația (progres, semne de carte, setări) și că funcțiile de bază nu fac cereri de rețea.
- **Copie de siguranță .fff.json** a progresului de lectură, semnelor de carte și setărilor (export/import, opțional criptat cu parolă; cărțile în sine nu sunt incluse).
- **Conversia în braille, citirea tactilă și audiobook-ul sunt neschimbate**: față de 1.0.0 s-au adăugat doar blocul kitului și versiunea. CSP-ul nu a fost modificat (rămâne fără `script-src`, din motivele din istoric). Nu s-a adăugat nimic care să atingă tabelele braille.
- Textele noi sunt în ro, en, fr, it, es, pt, hu, de; traducerile sunt automate și neverificate nativ.
- Teste: `tests/fff-r8.test.mjs` (rețea blocată, 1280 și 360 px, axe 0 violări în dialogul nou). Limitare: aplicația nu a fost testată pe dispozitive tactile reale, ca înainte.

## Istoric / Changelog

### 2026-12-19 — CSP fără `'unsafe-eval'`
- Securitate: `'unsafe-eval'` a fost scos din Content-Security-Policy; `script-src` este acum `'wasm-unsafe-eval' 'self' blob:` plus hash-urile scripturilor inline. Aceasta înlocuiește intrările anterioare care îl păstrau pentru liblouis. Îl cerea un singur loc: încărcătorul liblouis (braille grad 2) construia motorul cu `new Function`. Motorul (JavaScript simplu, fără WebAssembly) se încarcă acum dintr-un script `blob:`, ca pdf.js încorporat, deci aplicația nu mai transformă șiruri în cod. Nimic altceva nu-l cerea: pdf.js rulează cu `isEvalSupported: false` (neschimbat), iar modulele WebAssembly (tesseract.js-core pentru OCR, ONNX Runtime pentru traducere) au nevoie doar de `'wasm-unsafe-eval'`, care rămâne, ca și `blob:` (pdf.js, liblouis, lucrătorul OCR).
- Comportamentul este neschimbat. Verificat în Chrome 158 înainte și după modificare, cu rezultate identice și fără încălcări CSP, erori în consolă sau erori de pagină: braille grad 1 și grad 2 (10 limbi, 12 tabele), citire tactilă, export și import `.brf`/Unicode, modul audiobook (voce simulată), încărcarea de TXT, MD, HTML, DOCX, EPUB și PDF, OCR (engleză și română, imagini și un PDF scanat), traducere automată (NLLB, franceză → română), modurile de învățare și de scriere, și gradul 2 deschis din `file://`. Ca martor, scoaterea doar a lui `'unsafe-eval'`, cu încărcătorul vechi, face ca gradul 2 să eșueze cu o încălcare CSP la `new Function`.
- Test nou `tests/csp-no-eval.test.mjs` (offline). `fff.config.json`: excepția `script-unsafe-eval` a fost eliminată.
- Netestat: Firefox, Safari, dispozitive reale, sinteza și recunoașterea vocală reale. Browserele care nu cunosc `'wasm-unsafe-eval'` (Chrome și Edge înainte de 97, Safari înainte de 16) ar bloca WebAssembly pentru OCR și traducere; gradul 2 și restul aplicației nu sunt afectate.

### 1.2.7 — 2026-10-22
- Securitate: nu se mai încarcă niciun cod de pe un CDN la rulare. `tesseract.js` 5.1.1 (cu `tesseract.js-core` 5.1.0, build SIMD) și `transformers.js` 3.8.1 sunt acum în `vendor/` (încărcate din aceeași origine cu SRI și precache-uite de service worker). Datele limbii pentru OCR vin de la un commit fixat din `tessdata_fast`, iar `.wasm`-ul ONNX Runtime de la o cale npm fixată; ambele sunt verificate SHA-256 înainte de folosire (altfel refuzate). CSP: `cdn.jsdelivr.net` scos din `script-src`, `connect-src` limitat la căi exacte. Aproximativ 5 MB adăugați în depozit (vezi `NOTICE.md`).
- OCR-ul cere WebAssembly SIMD; de pe `file://` bibliotecile de OCR și de traducere nu pot fi încărcate (folosește https sau un server local).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: ținte tactile și text minim; ținte tactile/text corectate

### 1.2.5 — 2026-10-22
- Securitate: Content-Security-Policy complet (`default-src 'none'`; scripturi doar cu hash-uri și de la `cdn.jsdelivr.net`; conexiuni doar către `cdn.jsdelivr.net`, `raw.githubusercontent.com` și `huggingface.co`/`hf.co`). Rămâne `'unsafe-eval'`, necesar pentru liblouis (grad 2), și `blob:`, necesar pentru pdf.js încorporat. Verificat: grad 2, PDF, OCR și blocarea gazdelor nelistate.
- Transparență: gazdele externe declarate corespund acum celor reale (lipseau `raw.githubusercontent.com` pentru datele limbii OCR și `huggingface.co` pentru modelul de traducere).
- Licențe: opțiune nouă în Setări care dezactivează tabelele de citire pentru chineză, cantoneză și japoneză (kanji) și o notă „Licențe și stare juridică” în aplicație (tradusă în 8 limbi). Stare: **în curs de rezolvare** de către autor, vezi mai jos.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking

### 1.2.3 — 2026-10-22
- Accesibilitate: un singur H1 pe ecran (celelalte titluri sunt H2, cu același aspect); câmpul de lipire a textului are acum nume accesibil.
- Pasul „Raportează o greșeală de braille” nu mai folosește un prompt blocant al browserului: se deschide un dialog în aplicație (tradus în cele 8 limbi).
- Mobil: legendele mici au minimum 12 px; linkurile din listele de surse au o zonă de atingere mai mare.

### 1.2.2 — 2026-10-22
- eliminată nota duplicat în engleză („Notice: braille tables…”) afișată în interfața română (nota în română spune deja același lucru).

### 1.2.1 — 2026-10-22
- Catalogul de surse de cărți (nume, note de preț și descrieri) și titlul paginii urmează acum limba interfeței, nu mai rămân în română.

### 1.1.1 — 2026-10-18
- Reparat: detectarea limbii nu mai votează catalana pentru orice punct median „·” (folosit în titluri, ex. Nota Zero); rămâne doar geminata „l·l”. Fișierele .md românești cu „·” sunt acum recunoscute ca `ro`.

### 1.1.0 — 2026-10-14
- Nou: etichetă de transparență și copie .fff.json (kit comun). Conversia braille neschimbată.

### 1.0.0 — 2026-10-12
- Versiunea și data ultimei actualizări sunt afișate în aplicație (subsol).

### 11 octombrie 2026 (runda 7)
- Reparat: exportul .BRF/.txt prinde acum erorile (mesaj „Exportul a eșuat” în loc de eșec tăcut) și dezactivează butoanele cât timp rulează, ca să nu pornească două descărcări deodată; nu s-a putut reproduce un eșec de descărcare în Chromium (descărcările funcționează), deci cauza raportată rămâne neconfirmată.
- Îmbunătățit: avertismentul de pe primul ecran este scurt în română, cu varianta engleză (marcată `lang="en"`) într-un panou „English”; notă despre codificarea ASCII braille a exportului .BRF.
- Neschimbat: fără `script-src` în CSP și fără SRI (liblouis/`new Function`, workere și WASM de pe jsDelivr; nu pot fi verificate fără rețea); licențele rămân decizia autorului.

### 11 octombrie 2026 (runda 6)
- Adăugat: buton „Tipărește” în pagina învățătorului, cu stil de tipărire care păstrează doar braille-ul și textul paragrafului; respectă `prefers-reduced-motion` și `prefers-contrast: more`.
- Neschimbat: fără `script-src` în CSP (necesită `unsafe-eval` pentru liblouis, workere/WASM de pe jsDelivr pentru OCR și traducere, imposibil de verificat fără rețea).

### 11 octombrie 2026
- Reparat: butoanele de export (.BRF și text Unicode braille) sunt acum vizibile direct pe ecranul principal (pasul 3), nu într-o secțiune restrânsă.
- Reparat: câmpul de căutare a limbii avea fundal alb cu text deschis (contrast insuficient); ecranele Braille, Audio, Învață și Scrie au acum titlu de nivel 1 (0 violări axe-core la 1280 și 360 px, inclusiv după încărcarea unui text).
- Neschimbat (decizia autorului): licențele componentelor pykakasi/NLLB/liblouis rămân de clarificat; `new Function` (încărcarea liblouis) este păstrat, necesar pentru braille grad 2.


### 1.3.0 — 2026-10-27
- Nou: exportul `.brf` permite alegerea dimensiunii paginii (celule pe rând 28-42, rânduri pe pagină 20-28; implicit 40 × 25), reținută în setări; `.brf`-ul din scrierea Perkins o folosește și el. Tradus în 8 limbi.
- Documentare: secțiunile „Validare dorită (nefăcută)” și „Braille grad 2 și BRF: stare”; liniile „Stare / Offline”.
