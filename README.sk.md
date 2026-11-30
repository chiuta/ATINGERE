# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 1.6.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** experimentálny · **Offline:** úplne pre základné funkcie; internet je potrebný pre jazykové dáta OCR, hlasové príkazy a automatický preklad

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Online / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — snímka obrazovky](screenshot.en.png)

Premieňa akúkoľvek knihu (EPUB, TXT, HTML, DOCX, PDF, BRF, obrázky) na hmatové braillovo písmo pre hluchoslepých alebo na audioknihu pre nevidiacich. Jediný súbor HTML, 137 jazykov a kódov (braillovo písmo 1. stupňa); funkcie OCR, hlasových príkazov a prekladu potrebujú internet.

**Akákoľvek kniha, ako hmatové braillovo písmo alebo ako audiokniha — z jediného súboru HTML, bez účtu, bez servera.**

*Offline webová aplikácia v jednom súbore, ktorá premení knihu na braillovo písmo na dotykovej obrazovke (vibrácie, pre hluchoslepých čitateľov) alebo na audioknihu so syntézou reči (pre nevidiacich čitateľov). Viac než 130 jazykov, na prvom mieste rumunčina.*

**Živá aplikácia:** v súčasnosti neexistuje potvrdená verejná adresa (GitHub Pages nie je zapnuté alebo adresa nebola počas auditu overená). Stiahnite si `index.html` a otvorte ho v prehliadači; základné funkcie fungujú offline.

## Pre koho je určená
- **Hluchoslepí ľudia:** kniha sa zmení na braillovo písmo na dotykovej obrazovke. Každá bunka má 6 bodov; vypuklé body sa pod prstom cítia ako vibrácie. Sú tu aj automatické vibrácie v rytme buniek.
- **Nevidiaci ľudia:** kniha sa zmení na audioknihu pomocou syntézy reči zariadenia, s automatickým pokračovaním, nastaviteľnou rýchlosťou a časovačom spánku.

## Čo robí
- **Vstupné formáty:** EPUB, TXT, HTML, DOCX, PDF (s textom, offline), BRF/BRL a texty braillovho písma v Unicode, skenované PDF a obrázky PNG/JPG/WebP (cez OCR).
- **Braillovo písmo:** viac než 130 jazykov; rozšírená rumunčina s vlastným kódom. 1. stupeň pre všetky, **2. stupeň** pre 10 jazykov (en, fr, de, pt, no, da, hu, ga, cy, ur) cez liblouis.
- **Hmatové čítanie:** bunka, slovo, odsek, kapitola; dve susedné bunky; režim učenia s testami; písanie podľa Perkinsa.
- **Nástroje:** záložky, vyhľadávanie, opakovanie odseku, lokálne extraktívne zhrnutie, stránka pre učiteľa (text + braillovo písmo, s tlačidlom tlače a osobitným štýlom tlače), núdzové zastavenie (potrasenie, Esc), vysoký kontrast, zväčšený text, hlasové príkazy (v rumunčine).
- **Export:** `.brf` (ASCII braillovo písmo, strany oddelené posunom strany, pre braillovské tlačiarne a displeje) s **nastaviteľnou veľkosťou strany** (buniek na riadok 28-42, riadkov na stranu 20-28; predvolene 40 × 25; voľba sa zapamätá) a text braillovho písma v Unicode. Zatiaľ neoverené na skutočnej tlačiarni alebo displeji.
- **Katalóg:** bezplatné zdroje kníh v rumunčine a iných jazykoch, ako aj zdroje kníh, ktoré už sú v braillovom písme.
- **Automatický preklad** do rumunčiny (voliteľný, model sa stiahne jednorazovo, ~700 MB).

## Čo potrebuje internet
OCR (jazykové dáta sa sťahujú jednorazovo; engine je súčasťou), hlasové príkazy (služba prehliadača) a automatický preklad. Všetko ostatné funguje offline.

## Obmedzenia — prečítajte si pred vážnym použitím
(Nižšie uvedené upozornenie sa zobrazuje aj na prvej obrazovke aplikácie.)
- Tabuľky braillovho písma **neoverili čitatelia braillovho písma, ktorí sú rodenými hovorcami**, a aplikácia **nebola testovaná na skutočných dotykových zariadeniach** (vibrácie, obrazovka) ani s čítačkami obrazovky. Automatické testy kontrolujú konzistentnosť, nie to, či je text pre čitateľa správny.
- Pre čínštinu, kantončinu, japončinu a kórejčinu sa braillovo písmo získava približne, z výslovnosti; niektoré čítania môžu byť nesprávne.
- 2. stupeň pochádza z liblouis 3.2.0 (staré tabuľky). Pre rumunčinu neexistuje štandardizovaný 2. stupeň; používa sa 1. stupeň.
- iPhone/iPad nepovoľujú vibrácie z prehliadača. Použite Android + Chrome alebo exportujte `.brf`.
- Hlasové príkazy a OCR boli overené simuláciami, nie so skutočným hlasom alebo skenmi cez internet.
- Neimplementované: hardvérový braillovský displej (WebHID), offline neurónový hlas, inštalovateľná aplikácia (PWA).

## Hľadá sa validácia (nevykonaná)
Tabuľky braillovho písma **neboli** overené čitateľmi braillovho písma a žiadna organizácia aplikáciu neoverila ani neschválila. **V súčasnosti neexistuje spolupráca s Rumunským združením nevidiacich (Asociația Nevăzătorilor din România) ani s inou asociáciou**; validácia nevidiacimi a hluchoslepými čitateľmi, učiteľmi braillovho písma a takýmito organizáciami je žiaduca a vítaná (pozri „Hlásenia chýb“ nižšie). Dovtedy považujte výstup za neoverený.

## Braillovo písmo 2. stupňa a BRF: stav
- 2. stupeň existuje pre 10 jazykov (en, fr, de, pt, no, da, hu, ga, cy, ur) cez liblouis 3.2.0; pre všetky ostatné jazyky vrátane rumunčiny aplikácia vytvára 1. stupeň. 2. stupeň pre rumunčinu nie je implementovaný: autorovi nie je známy žiadny štandardizovaný rumunský skrátený kód (treba overiť s komunitou braillovho písma).
- Export `.brf`: nastaviteľný počet buniek na riadok a riadkov na stranu (pozri vyššie). Od verzie 1.4.0 je tu aj voliteľný **ľavý okraj** (0-6 prázdnych buniek) a voliteľné **číslo strany v braillovom písme** (⠼ nasledované číslicami písanými písmenami a-j, zarovnané doprava, v hornej alebo dolnej časti strany; počíta sa do počtu riadkov na stranu). Obe sú predvolene vypnuté (súbor je potom identický s predchádzajúcim) a ukladajú sa v nastaveniach. Veľkosť papiera, obojstranné (interpoint) rozloženie, väzbové okraje striedajúce sa na nepárnych a párnych stranách a čísla strán tlačeného originálu knihy aplikácia nespracúva; nastavte ich v softvéri tlačiarne. Tieto možnosti boli overené iba automatickými testami (vrátane exportu Unicode, ktorý pre stranu 1 zobrazuje ⠼⠁), nie na skutočnej tlačiarni alebo displeji.

## Hlásenia chýb
Ak sa slovo zobrazí s nesprávnym braillovým písmom, použite v aplikácii **⋯ → Report a braille error** (Nahlásiť chybu braillovho písma) a potom priložte súbor k *Issue*. Najužitočnejšie je hlásenie od čitateľa braillovho písma, ktorý je rodeným hovorcom, s uvedením jazyka, slova a správneho tvaru.

## Súkromie
Aplikácia nemá vlastný server, účet, štatistiky ani sledovanie; knihy zostávajú v prehliadači a postup a záložky sa ukladajú lokálne. **Niektoré voliteľné funkcie však kontaktujú tretie strany:**
- **OCR** (obrázky/skenované PDF): engine (`tesseract.js`) je súčasťou repozitára (`vendor/`, načítava sa so SRI); pri prvom použití jazyka sa jeho dáta sťahujú z `raw.githubusercontent.com` (pripnutý commit, pred použitím sa overuje SHA-256); tento server vidí IP adresu, nie text knihy.
- **Automatický preklad** (voliteľný): knižnica (`transformers.js`) je vo `vendor/`; ONNX Runtime `.wasm` (~22 MB) sa sťahuje z presnej cesty na `cdn.jsdelivr.net` (pripnutá verzia, SHA-256 overený, inak odmietnuté) a model (~700 MB) z `huggingface.co`; preklad prebieha lokálne.
- **Hlasové príkazy**: používajú rozpoznávanie reči prehliadača (`SpeechRecognition`); napríklad v Chrome sa zvuk odosiela hlasovej službe výrobcu prehliadača.
- Odkazy v katalógu kníh vedú na externé stránky, iba po kliknutí.
Bez týchto funkcií aplikácia nevykonáva žiadne sieťové požiadavky.

## Licencia
Vlastný kód: MIT (pozri [LICENSE](LICENSE)). Komponenty tretích strán (liblouis, pdf.js a ďalšie) majú vlastné licencie; pozri [NOTICE.md](NOTICE.md). Niektoré tamojšie položky sú označené „treba overiť“ (tabuľka kandži odvodená z pykakasi, možno GPL-3.0; čínske/kantónske tabuľky s nezdokumentovaným zdrojom; model NLLB-200, CC-BY-NC, sťahovaný na požiadanie) a autor ich musí objasniť skôr, než sa licencia MIT bude považovať za konečnú.

**Stav licencie (rieši sa).** Tabuľka kandži → hiragana (japončina) je odvodená z pykakasi (GPL-3.0) a zdroj tabuliek pchin-jin (čínština) a jyutping (kantončina) nie je zdokumentovaný; či sú zlučiteľné s licenciou MIT, zatiaľ nie je vyriešené a **licencia nebola zmenená**. Dovtedy možno tieto tabuľky vypnúť v Nastaveniach (zvyšok aplikácie vrátane kany a hangulu nie je ovplyvnený). Možnosti pre autora: (1) licencovať celý projekt pod GPL-3.0; (2) nahradiť tabuľky permisívnymi dátami alebo dátami vo verejnej doméne (napr. CC0 / dáta odvodené z Unicode Unihan so zdokumentovaným zdrojom); (3) odstrániť dotknuté jazyky.

Audit: 2026-10-10; 2. kolo (2026-10-11): upozornenie o validácii na prvej obrazovke; licencia MIT a NOTICE.md ponechané nezmenené (konflikty pykakasi/GPL, liblouis/LGPL a NLLB/CC-BY-NC musí autor ešte objasniť); SRI pre skripty jsDelivr sa nepodarilo pridať (bez siete na výpočet hashov).

## Nové funkcie (v1.1.0)

- **Štítok transparentnosti** (kliknite na `v 1.1.0 · 2026-10-14` v pätičke, spoločná súprava): ukazuje, aké lokálne úložisko aplikácia používa (postup, záložky, nastavenia) a že základné funkcie nevykonávajú sieťové požiadavky.
- **Záloha `.fff.json`** postupu čítania, záložiek a nastavení (export/import, voliteľne šifrovaná heslom; samotné knihy nie sú zahrnuté).
- **Prevod na braillovo písmo, hmatové čítanie a audiokniha sú nezmenené**: oproti 1.0.0 sa pridal iba blok súpravy a verzia. CSP sa nezmenila (zostáva bez `script-src`, z dôvodov uvedených v histórii). Nepridalo sa nič, čo by sa dotýkalo tabuliek braillovho písma.
- Nové texty sú v ro, en, fr, it, es, pt, hu, de; preklady sú strojovo generované a nekontrolovali ich rodení hovorcovia.
- Testy: `tests/fff-r8.test.mjs` (sieť zablokovaná, 1280 a 360 px, axe 0 porušení v novom dialógu). Obmedzenie: aplikácia nebola testovaná na skutočných dotykových zariadeniach, ako predtým.

## História / Zoznam zmien

### 1.2.7 — 2026-10-22
- Bezpečnosť: za behu sa už neverí žiadnemu kódu z CDN. `tesseract.js` 5.1.1 (s `tesseract.js-core` 5.1.0, zostavenie SIMD) a `transformers.js` 3.8.1 sú teraz vo `vendor/` (načítavajú sa z rovnakého pôvodu so SRI a vopred ich ukladá do vyrovnávacej pamäte service worker). Jazykové dáta OCR pochádzajú z pripnutého commitu `tessdata_fast` a ONNX Runtime `.wasm` z pripnutej cesty npm; obe sa pred použitím overujú SHA-256 (inak sú odmietnuté). CSP: `cdn.jsdelivr.net` odstránené zo `script-src`, `connect-src` obmedzené na presné cesty. Do repozitára pribudlo približne 5 MB (pozri `NOTICE.md`).
- OCR potrebuje WebAssembly SIMD; zo `file://` sa knižnice OCR a prekladu nedajú načítať (použite https alebo lokálny server).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené

### 1.2.5 — 2026-10-22
- Bezpečnosť: úplná Content-Security-Policy (`default-src 'none'`; skripty iba z hashov a z `cdn.jsdelivr.net`; pripojenia iba na `cdn.jsdelivr.net`, `raw.githubusercontent.com` a `huggingface.co`/`hf.co`). `'unsafe-eval'` zostáva, potrebuje ho liblouis (2. stupeň); `blob:` zostáva, potrebuje ho vložený pdf.js. Overené: 2. stupeň, PDF, OCR a blokovanie hostiteľov, ktorí nie sú v zozname.
- Transparentnosť: deklarovaní externí hostitelia teraz zodpovedajú skutočným (chýbali `raw.githubusercontent.com` pre jazykové dáta OCR a `huggingface.co` pre model prekladu).
- Licencie: nová možnosť v Nastaveniach, ktorá vypína tabuľky čítaní pre čínštinu, kantončinu a japončinu (kandži), a poznámka „Licencie a právny stav“ v aplikácii (preložená do 8 jazykov). Stav: **rieši sa** autorom, pozri nižšie.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22
- Prístupnosť: jediný H1 na obrazovku (ostatné nadpisy sú H2 s rovnakým vzhľadom); pole na vloženie textu má teraz prístupný názov.
- Krok „Nahlásiť chybu braillovho písma“ už nepoužíva blokujúcu výzvu prehliadača: otvára dialóg v aplikácii (preložený do všetkých 8 jazykov).
- Mobil: malé popisky zväčšené na aspoň 12 px; odkazy v zoznamoch zdrojov majú väčšiu plochu na ťuknutie.

### 1.2.2 — 2026-10-22
- odstránené duplicitné anglické upozornenie na validáciu, ktoré sa zobrazovalo pod rumunským rozhraním (rumunské upozornenie už hovorí to isté).

### 1.2.1 — 2026-10-22
- Katalóg zdrojov kníh (názvy, poznámky o cene a popisy) a názov stránky teraz nasledujú jazyk rozhrania namiesto toho, aby zostávali v rumunčine.

### 1.1.1 — 2026-10-18
- Opravené: detekcia jazyka už nehlasuje za katalánčinu pri každej strednej bodke „·“ (používa sa v názvoch, napr. Nota Zero); zostáva iba geminácia „l·l“. Rumunské súbory .md obsahujúce „·“ sa teraz rozpoznávajú ako `ro`.

### 1.1.0 — 2026-10-14
- Nové: štítok transparentnosti a záloha `.fff.json` (spoločná súprava). Prevod na braillovo písmo nezmenený.

### 1.0.0 — 2026-10-12
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (pätička).

### 11. októbra 2026 (kolo 7)
- Opravené: export .BRF/.txt teraz zachytáva chyby (správa „Export zlyhal“ namiesto tichého zlyhania) a počas behu vypína tlačidlá, aby sa nespustili dve sťahovania naraz; zlyhanie sťahovania sa v Chromium nepodarilo reprodukovať (sťahovanie funguje), takže nahlásená príčina zostáva nepotvrdená.
- Vylepšené: upozornenie na prvej obrazovke je v rumunčine krátke, s anglickou verziou (označenou `lang="en"`) v paneli „English“; poznámka o ASCII kódovaní braillovho písma pri exporte .BRF.
- Nezmenené: v CSP nie je `script-src` ani SRI (liblouis/`new Function`, workery a WASM z jsDelivr; bez siete sa nedajú overiť); licencie zostávajú rozhodnutím autora.

### 11. októbra 2026 (kolo 6)
- Pridané: tlačidlo „Tlačiť“ na stránke pre učiteľa so štýlom tlače, ktorý ponecháva iba braillovo písmo a text odseku; rešpektuje `prefers-reduced-motion` a `prefers-contrast: more`.
- Nezmenené: v CSP nie je `script-src` (potreboval by `unsafe-eval` pre liblouis, workery/WASM z jsDelivr pre OCR a preklad, čo sa bez siete nedá overiť).

### 11. októbra 2026
- Opravené: tlačidlá exportu (.BRF a text braillovho písma v Unicode) sú teraz viditeľné priamo na hlavnej obrazovke (krok 3), nie v zbalenej sekcii.
- Opravené: pole vyhľadávania jazyka malo biele pozadie so svetlým textom (nedostatočný kontrast); obrazovky Braille, Audio, Učenie a Písanie majú teraz nadpis 1. úrovne (0 porušení axe-core pri 1280 a 360 px, aj po načítaní textu).
- Nezmenené (rozhodnutie autora): licencie komponentov pykakasi/NLLB/liblouis zostáva objasniť; `new Function` (načítanie liblouis) je zachované, potrebné pre braillovo písmo 2. stupňa.

### 1.3.0 — 2026-10-27
- Nové: export `.brf` umožňuje zvoliť veľkosť strany (buniek na riadok 28-42, riadkov na stranu 20-28; predvolene 40 × 25), zapamätá sa v nastaveniach; `.brf` písania podľa Perkinsa ju tiež používa. Preložené do 8 jazykov.
- Dokumentácia: sekcie „Hľadá sa validácia (nevykonaná)“ a „Braillovo písmo 2. stupňa a BRF: stav“; riadky „Stav / Offline“.
