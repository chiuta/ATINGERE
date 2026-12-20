# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 1.6.3 · **Naposledy aktualizováno:** 22. listopadu 2026

**Stav:** experimentální · **Offline:** plně pro základní funkce; internet je potřeba pro jazyková data OCR, hlasové příkazy a automatický překlad

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Živě / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — snímek obrazovky](screenshot.en.png)

Převádí jakoukoli knihu (EPUB, TXT, HTML, DOCX, PDF, BRF, obrázky) na hmatovou brailleovu abecedu pro hluchoslepé nebo na audioknihu pro nevidomé. Jediný soubor HTML, 137 jazyků a kódů (braille stupně 1); funkce OCR, hlasových příkazů a překladu vyžadují internet.

**Jakákoli kniha, jako hmatový braille nebo jako audiokniha — z jediného souboru HTML, bez účtu, bez serveru.**

*Jednosouborová webová aplikace fungující offline, která převádí knihu na braille na dotykové obrazovce (vibrace, pro hluchoslepé čtenáře) nebo na audioknihu TTS (pro nevidomé čtenáře). Více než 130 jazyků, na prvním místě rumunština.*

**Živá aplikace:** v současnosti neexistuje potvrzená veřejná adresa (GitHub Pages není zapnuté nebo adresa nebyla během auditu ověřena). Stáhněte si `index.html` a otevřete jej v prohlížeči; základní funkce fungují offline.

## Pro koho je určena
- **Hluchoslepí:** kniha se stane brailleem na dotykové obrazovce. Každá buňka má 6 bodů; vystouplé body se cítí jako vibrace pod prstem. K dispozici jsou i automatické vibrace v rytmu buněk.
- **Nevidomí:** kniha se stane audioknihou pomocí hlasové syntézy zařízení, s automatickým pokračováním, nastavitelnou rychlostí a časovačem usnutí.

## Co umí
- **Vstupní formáty:** EPUB, TXT, HTML, DOCX, PDF (s textem, offline), texty BRF/BRL a unicodového brailla, skenovaná PDF a obrázky PNG/JPG/WebP (přes OCR).
- **Braille:** přes 130 jazyků; rozšířená rumunština s vlastním kódem. Stupeň 1 pro všechny, **stupeň 2** pro 10 jazyků (en, fr, de, pt, no, da, hu, ga, cy, ur) přes liblouis.
- **Hmatové čtení:** buňka, slovo, odstavec, kapitola; dvě sousední buňky; výukový režim s testy; psaní na Perkinsu.
- **Nástroje:** záložky, hledání, opakování odstavce, místní extraktivní shrnutí, stránka pro učitele (text + braille, s tlačítkem tisku a vyhrazeným stylem tisku), nouzové zastavení (zatřesení, Esc), vysoký kontrast, zvětšený text, hlasové příkazy (v rumunštině).
- **Export:** `.brf` (ASCII braille, stránky oddělené zalomením stránky, pro braillové tiskárny a displeje) s **nastavitelnou velikostí stránky** (buněk na řádek 28-42, řádků na stránku 20-28; výchozí 40 × 25; volba se pamatuje) a unicodový braillový text. Zatím neověřeno na skutečné braillové tiskárně ani displeji.
- **Katalog:** bezplatné zdroje knih v rumunštině a dalších jazycích a také zdroje knih, které už v braillu existují.
- **Automatický překlad** do rumunštiny (volitelný, model se stahuje jednou, ~700 MB).

## Co vyžaduje internet
OCR (jazyková data se stahují jednou; samotný engine je součástí), hlasové příkazy (služba prohlížeče) a automatický překlad. Vše ostatní funguje offline.

## Omezení — přečtěte si před vážným použitím
(Níže uvedené upozornění se zobrazuje také na první obrazovce aplikace.)
- Braillovy tabulky **nebyly ověřeny rodilými čtenáři brailla** a aplikace **nebyla testována na skutečných dotykových zařízeních** (vibrace, obrazovka) ani se čtečkami obrazovky. Automatizované testy kontrolují konzistenci, nikoli to, zda je text pro čtenáře správný.
- U čínštiny, kantonštiny, japonštiny a korejštiny se braille získává přibližně, z výslovnosti; některá čtení mohou být chybná.
- Stupeň 2 pochází z liblouis 3.2.0 (staré tabulky). Pro rumunštinu neexistuje standardizovaný stupeň 2; používá se stupeň 1.
- iPhone/iPad nedovolují vibrace z prohlížeče. Použijte Android + Chrome nebo exportujte `.brf`.
- Hlasové příkazy a OCR byly ověřeny simulacemi, nikoli skutečným hlasem ani skeny přes internet.
- Neimplementováno: hardwarový braillový displej (WebHID), neuronový hlas offline, instalovatelná aplikace (PWA).

## Hledá se ověření (nebylo provedeno)
Braillovy tabulky **nebyly** ověřeny čtenáři brailla a žádná organizace aplikaci neověřila ani neschválila. **V tuto chvíli neexistuje spolupráce s Rumunským svazem nevidomých (Asociația Nevăzătorilor din România) ani s žádným jiným sdružením**; ověření nevidomými a hluchoslepými čtenáři, učiteli brailla a takovými organizacemi je žádoucí a vítané (viz „Hlášení chyb“ níže). Dokud k tomu nedojde, považujte výstup za neověřený.

## Braille stupně 2 a BRF: stav
- Stupeň 2 existuje pro 10 jazyků (en, fr, de, pt, no, da, hu, ga, cy, ur) přes liblouis 3.2.0; pro všechny ostatní jazyky, včetně rumunštiny, aplikace vytváří stupeň 1. Stupeň 2 pro rumunštinu není implementován: autorovi není znám žádný standardizovaný rumunský zkracovací kód (k ověření s braillovou komunitou).
- Export `.brf`: nastavitelný počet buněk na řádek a řádků na stránku (viz výše). Od verze 1.4.0 je k dispozici také volitelný **levý okraj** (0-6 prázdných buněk) a volitelné **braillové číslo stránky** (⠼ následované číslicemi zapsanými písmeny a-j, zarovnané vpravo, nahoře nebo dole na stránce; počítá se do řádků na stránku). Obojí je ve výchozím stavu vypnuto (soubor je pak shodný s dřívějším) a pamatuje se v nastavení. Velikost papíru, oboustranné rozložení (interpoint), vazbové okraje střídající se mezi lichými a sudými stránkami a tištěná čísla stránek zdrojové knihy aplikace neřeší; nastavte je v softwaru braillové tiskárny. Tyto volby byly ověřeny pouze automatizovanými testy (včetně unicodového exportu, který pro stránku 1 zobrazí ⠼⠁), nikoli na skutečné braillové tiskárně ani displeji.

## Hlášení chyb
Pokud se slovo zobrazí s chybným braillem, použijte v aplikaci **⋯ → Nahlásit chybu brailla** a poté soubor přiložte k *Issue*. Nejužitečnější je hlášení od rodilého čtenáře brailla, s jazykem, slovem a správným tvarem.

## Soukromí
Aplikace nemá vlastní server, účet, statistiky ani sledování; knihy zůstávají v prohlížeči a postup čtení i záložky se ukládají lokálně. **Některé volitelné funkce však kontaktují třetí strany:**
- **OCR** (obrázky/skenované PDF): engine (`tesseract.js`) je součástí repozitáře (`vendor/`, načítá se se SRI); při prvním použití jazyka se jeho data stahují z `raw.githubusercontent.com` (připnutý commit, SHA-256 ověřeno před použitím); tento server vidí IP adresu, nikoli text knihy.
- **Automatický překlad** (volitelný): knihovna (`transformers.js`) je ve `vendor/`; ONNX Runtime `.wasm` (~22 MB) se stahuje z přesné cesty na `cdn.jsdelivr.net` (připnutá verze, SHA-256 ověřeno, jinak odmítnuto) a model (~700 MB) z `huggingface.co`; překlad běží lokálně.
- **Hlasové příkazy**: používají rozpoznávání řeči prohlížeče (`SpeechRecognition`); například v Chromu se zvuk odesílá hlasové službě výrobce prohlížeče.
- Odkazy v katalogu knih vedou na externí weby, pouze po kliknutí.
Bez těchto funkcí aplikace neprovádí žádné síťové požadavky.

## Licence
Vlastní kód: MIT (viz [LICENSE](LICENSE)). Komponenty třetích stran (liblouis, pdf.js a další) mají vlastní licence; viz [NOTICE.md](NOTICE.md). Některé tamní položky jsou označeny „k ověření“ (tabulka kandži odvozená z pykakasi, případně GPL-3.0; čínské/kantonské tabulky s nezdokumentovaným zdrojem; model NLLB-200, CC-BY-NC, stahovaný na žádost) a autor je musí objasnit, než bude licence MIT považována za konečnou.

**Stav licence (řeší se).** Tabulka kandži → hiragana (japonština) je odvozena z pykakasi (GPL-3.0) a zdroj tabulek pinyin (čínština) a jyutping (kantonština) není zdokumentován; zda jsou slučitelné s licencí MIT, zatím není vyřešeno a **licence nebyla změněna**. Dokud to nebude vyřešeno, lze tyto tabulky v Nastavení vypnout (zbytek aplikace, včetně kany a hangulu, není dotčen). Možnosti pro autora: (1) licencovat celý projekt pod GPL-3.0; (2) nahradit tabulky permisivními daty nebo daty ve veřejné doméně (např. CC0 / data odvozená z Unicode Unihan se zdokumentovaným zdrojem); (3) odstranit dotčené jazyky.

Audit: 10. 10. 2026; 2. kolo (11. 10. 2026): upozornění na ověření na první obrazovce; licence MIT a NOTICE.md zůstávají beze změny (střety pykakasi/GPL, liblouis/LGPL a NLLB/CC-BY-NC musí autor ještě objasnit); SRI pro skripty z jsDelivr nebylo možné přidat (bez sítě nelze vypočítat hashe).

## Nové funkce (v1.1.0)

- **Štítek transparentnosti** (klikněte na `v 1.1.0 · 2026-10-14` v zápatí, sdílená sada): ukazuje, jaké místní úložiště aplikace používá (postup, záložky, nastavení) a že základní funkce neprovádějí žádné síťové požadavky.
- **Záloha `.fff.json`** postupu čtení, záložek a nastavení (export/import, volitelně šifrovaná heslem; samotné knihy nejsou zahrnuty).
- **Převod na braille, hmatové čtení a audiokniha se nezměnily**: oproti 1.0.0 byl přidán pouze blok sady a verze. CSP nebyla upravena (zůstává bez `script-src`, z důvodů uvedených v historii). Nebylo přidáno nic, co by se dotýkalo braillových tabulek.
- Nové texty jsou v ro, en, fr, it, es, pt, hu, de; překlady jsou strojově generované a nebyly zkontrolovány rodilými mluvčími.
- Testy: `tests/fff-r8.test.mjs` (síť blokována, 1280 a 360 px, axe 0 porušení v novém dialogu). Omezení: aplikace nebyla testována na skutečných dotykových zařízeních, stejně jako dříve.

## Historie / Seznam změn

### 1.2.7 — 2026-10-22
- Bezpečnost: za běhu se už nevěří žádnému kódu z CDN. `tesseract.js` 5.1.1 (s `tesseract.js-core` 5.1.0, sestavení SIMD) a `transformers.js` 3.8.1 jsou nyní ve `vendor/` (načítají se ze stejného původu se SRI a jsou předem uloženy service workerem). Jazyková data OCR pocházejí z připnutého commitu `tessdata_fast` a ONNX Runtime `.wasm` z připnuté cesty npm; obojí se před použitím ověřuje SHA-256 (jinak je odmítnuto). CSP: `cdn.jsdelivr.net` odstraněno z `script-src`, `connect-src` omezeno na přesné cesty. Do repozitáře přibylo asi 5 MB (viz `NOTICE.md`).
- OCR vyžaduje WebAssembly SIMD; ze `file://` nelze knihovny pro OCR a překlad načíst (použijte https nebo místní server).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu; dotykové cíle/text opraveny

### 1.2.5 — 2026-10-22
- Bezpečnost: úplná Content-Security-Policy (`default-src 'none'`; skripty jen z hashů a `cdn.jsdelivr.net`; připojení jen k `cdn.jsdelivr.net`, `raw.githubusercontent.com` a `huggingface.co`/`hf.co`). `'unsafe-eval'` zůstává, je potřeba pro liblouis (stupeň 2); `blob:` zůstává, je potřeba pro vložený pdf.js. Ověřeno: stupeň 2, PDF, OCR a blokování neuvedených hostitelů.
- Transparentnost: deklarovaní externí hostitelé nyní odpovídají skutečným (chyběly `raw.githubusercontent.com` pro jazyková data OCR a `huggingface.co` pro překladový model).
- Licence: nová možnost v Nastavení, která vypíná čtecí tabulky pro čínštinu, kantonštinu a japonštinu (kandži), a poznámka „Licence a právní stav“ v aplikaci (přeložená do 8 jazyků). Stav: **řeší autor**, viz níže.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22
- Přístupnost: jediné H1 na obrazovku (ostatní nadpisy jsou H2 se stejným vzhledem); pole pro vložení textu má nyní přístupný název.
- Krok „Nahlásit chybu brailla“ už nepoužívá blokující dotaz prohlížeče: otevírá dialog v aplikaci (přeložený do všech 8 jazyků).
- Mobil: malé popisky zvětšeny na nejméně 12 px; odkazy v seznamech zdrojů mají větší dotykovou plochu.

### 1.2.2 — 2026-10-22
- odstraněno duplicitní anglické upozornění na ověření, které se zobrazovalo v rumunském rozhraní (rumunské upozornění už říká totéž).

### 1.2.1 — 2026-10-22
- Katalog zdrojů knih (názvy, poznámky k ceně a popisy) a titulek stránky nyní následují jazyk rozhraní místo toho, aby zůstávaly rumunské.

### 1.1.1 — 2026-10-18
- Opraveno: detekce jazyka už nehlasuje pro katalánštinu u každé středové tečky „·“ (používané v titulcích, např. Nota Zero); zůstává pouze geminát „l·l“. Rumunské soubory .md obsahující „·“ se nyní rozpoznají jako `ro`.

### 1.1.0 — 2026-10-14
- Nové: štítek transparentnosti a záloha `.fff.json` (sdílená sada). Převod na braille beze změny.

### 1.0.0 — 2026-10-12
- Verze a datum poslední aktualizace se zobrazují v aplikaci (zápatí).

### 11. října 2026 (kolo 7)
- Opraveno: export .BRF/.txt nyní zachytává chyby (zpráva „Export se nezdařil“ místo tichého selhání) a po dobu běhu vypíná tlačítka, aby se nespustila dvě stahování najednou; selhání stahování se v Chromiu nepodařilo reprodukovat (stahování funguje), takže hlášená příčina zůstává nepotvrzená.
- Vylepšeno: upozornění na první obrazovce je v rumunštině krátké, s anglickou verzí (označenou `lang="en"`) v panelu „English“; poznámka o kódování ASCII brailla při exportu .BRF.
- Beze změny: žádné `script-src` v CSP a žádné SRI (liblouis/`new Function`, workery a WASM z jsDelivr; nelze ověřit bez sítě); licence zůstávají na rozhodnutí autora.

### 11. října 2026 (kolo 6)
- Přidáno: tlačítko „Tisk“ na stránce pro učitele se stylem tisku, který ponechá jen braille a text odstavce; respektuje `prefers-reduced-motion` a `prefers-contrast: more`.
- Beze změny: žádné `script-src` v CSP (vyžadovalo by `unsafe-eval` pro liblouis, workery/WASM z jsDelivr pro OCR a překlad, což nelze bez sítě ověřit).

### 11. října 2026
- Opraveno: exportní tlačítka (.BRF a unicodový braillový text) jsou nyní viditelná přímo na hlavní obrazovce (krok 3), nikoli ve sbalené sekci.
- Opraveno: pole pro hledání jazyka mělo bílé pozadí se světlým textem (nedostatečný kontrast); obrazovky Braille, Audio, Učení a Psaní mají nyní nadpis první úrovně (0 porušení axe-core při 1280 a 360 px, i po načtení textu).
- Beze změny (rozhodnutí autora): licence komponent pykakasi/NLLB/liblouis zůstávají k objasnění; `new Function` (načítání liblouis) zůstává, je potřeba pro braille stupně 2.

### 1.3.0 — 2026-10-27
- Nové: export `.brf` umožňuje zvolit velikost stránky (buněk na řádek 28-42, řádků na stránku 20-28; výchozí 40 × 25), pamatuje se v nastavení; používá ji i `.brf` z psaní na Perkinsu. Přeloženo do 8 jazyků.
- Dokumentace: sekce „Hledá se ověření (nebylo provedeno)“ a „Braille stupně 2 a BRF: stav“; řádky „Stav / Offline“.
