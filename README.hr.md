# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 1.6.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** eksperimentalno · **Izvan mreže:** potpuno za osnovne funkcije; za jezične podatke za OCR, glasovne naredbe i automatski prijevod potreban je internet

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Uživo / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — snimka zaslona](screenshot.en.png)

Pretvara bilo koju knjigu (EPUB, TXT, HTML, DOCX, PDF, BRF, slike) u taktilni brajica za gluhoslijepe osobe ili u audioknjigu za slijepe osobe. Jedna HTML datoteka, 137 jezika i kodova (brajica stupnja 1); OCR, glasovne naredbe i prijevod zahtijevaju internet.

**Bilo koja knjiga, kao taktilna brajica ili kao audioknjiga — iz jedne HTML datoteke, bez računa, bez poslužitelja.**

*Web-aplikacija u jednoj datoteci, koja radi izvan mreže i pretvara knjigu u brajicu na zaslonu osjetljivom na dodir (vibracija, za gluhoslijepe čitatelje) ili u TTS audioknjigu (za slijepe čitatelje). Više od 130 jezika, rumunjski na prvom mjestu.*

**Aplikacija uživo:** trenutačno nema potvrđene javne adrese (GitHub Pages nije omogućen ili adresa nije provjerena tijekom revizije). Preuzmite `index.html` i otvorite ga u pregledniku; osnovne funkcije rade izvan mreže.

## Kome je namijenjena
- **Gluhoslijepe osobe:** knjiga postaje brajica na zaslonu osjetljivom na dodir. Svaka ćelija ima 6 točaka; podignute točke osjećaju se kao vibracija pod prstom. Postoje i automatske vibracije, u ritmu ćelija.
- **Slijepe osobe:** knjiga postaje audioknjiga pomoću govorne sinteze uređaja, s automatskim nastavkom, podesivom brzinom i mjeračem vremena za spavanje.

## Što radi
- **Ulazni formati:** EPUB, TXT, HTML, DOCX, PDF (s tekstom, izvan mreže), BRF/BRL i unicode brajični tekstovi, skenirani PDF-ovi te slike PNG/JPG/WebP (putem OCR-a).
- **Brajica:** više od 130 jezika; prošireni rumunjski, s vlastitim kodom. Stupanj 1 za sve, **stupanj 2** za 10 jezika (en, fr, de, pt, no, da, hu, ga, cy, ur) putem liblouisa.
- **Taktilno čitanje:** ćelija, riječ, odlomak, poglavlje; dvije susjedne ćelije; način učenja s provjerama; pisanje na Perkinsu.
- **Alati:** knjižne oznake, pretraživanje, ponavljanje odlomka, lokalni ekstraktivni sažetak, stranica za učitelje (tekst + brajica, s gumbom za ispis i posebnim stilom za ispis), zaustavljanje u hitnim slučajevima (protresanje, Esc), visoki kontrast, povećani tekst, glasovne naredbe (na rumunjskom).
- **Izvoz:** `.brf` (ASCII brajica, stranice odvojene prijelomom stranice, za brajične pisače i brajične retke) s **podesivom veličinom stranice** (ćelija po retku 28-42, redaka po stranici 20-28; zadano 40 × 25; odabir se pamti) i unicode brajični tekst. Još nije provjereno na stvarnom brajičnom pisaču ni brajičnom retku.
- **Katalog:** besplatni izvori knjiga na rumunjskom i drugim jezicima te izvori knjiga koje već postoje na brajici.
- **Automatski prijevod** na rumunjski (neobavezno, model se preuzima jednom, ~700 MB).

## Što zahtijeva internet
OCR (jezični podaci preuzimaju se jednom; mehanizam je uključen), glasovne naredbe (usluga preglednika) i automatski prijevod. Sve ostalo radi izvan mreže.

## Ograničenja — pročitajte prije ozbiljne uporabe
(Upozorenje u nastavku prikazuje se i na prvom zaslonu aplikacije.)
- Brajične tablice **nisu validirali čitatelji brajice kojima je to materinji sustav**, a aplikacija **nije testirana na stvarnim uređajima osjetljivima na dodir** (vibracija, zaslon) niti s čitačima zaslona. Automatizirani testovi provjeravaju dosljednost, a ne je li tekst ispravan za čitatelja.
- Za kineski, kantonski, japanski i korejski brajica se dobiva približno, iz izgovora; neka čitanja mogu biti pogrešna.
- Stupanj 2 potječe iz liblouisa 3.2.0 (stare tablice). Za rumunjski ne postoji standardizirani stupanj 2; koristi se stupanj 1.
- iPhone/iPad ne dopuštaju vibraciju iz preglednika. Koristite Android + Chrome ili izvezite `.brf`.
- Glasovne naredbe i OCR provjereni su simulacijama, a ne stvarnim glasom ni skenovima putem interneta.
- Nije implementirano: hardverski brajični redak (WebHID), neuronski glas izvan mreže, instalabilna aplikacija (PWA).

## Potrebna validacija (nije učinjena)
Brajične tablice **nisu** validirali čitatelji brajice, a nijedna organizacija nije validirala niti podržala aplikaciju. **Trenutačno ne postoji suradnja s Udrugom slijepih Rumunjske (Asociația Nevăzătorilor din România) niti s bilo kojom drugom udrugom**; validacija od strane slijepih i gluhoslijepih čitatelja, učitelja brajice i takvih organizacija je poželjna i dobrodošla (vidi „Prijave pogrešaka” u nastavku). Dok se to ne dogodi, izlaz smatrajte neprovjerenim.

## Brajica stupnja 2 i BRF: stanje
- Stupanj 2 postoji za 10 jezika (en, fr, de, pt, no, da, hu, ga, cy, ur) putem liblouisa 3.2.0; za sve ostale jezike, uključujući rumunjski, aplikacija proizvodi stupanj 1. Stupanj 2 za rumunjski nije implementiran: autoru nije poznat nijedan standardizirani rumunjski kontrahirani kod (treba provjeriti s brajičnom zajednicom).
- Izvoz `.brf`: podesivi broj ćelija po retku i redaka po stranici (vidi gore). Od verzije 1.4.0 postoje i neobavezna **lijeva margina** (0-6 praznih ćelija) te neobavezan **brajični broj stranice** (⠼ iza kojeg slijede znamenke zapisane slovima a-j, poravnat udesno, na vrhu ili na dnu stranice; ulazi u broj redaka po stranici). Obje su zadano isključene (datoteka je tada identična prijašnjoj) i pamte se u postavkama. Veličinu papira, obostrani (interpoint) raspored, margine za uvez koje se izmjenjuju između neparnih i parnih stranica te tiskane brojeve stranica izvorne knjige aplikacija ne obrađuje; postavite ih u softveru brajičnog pisača. Ove su mogućnosti provjerene samo automatiziranim testovima (uključujući unicode izvoz, koji za stranicu 1 prikazuje ⠼⠁), a ne na stvarnom brajičnom pisaču ni brajičnom retku.

## Prijave pogrešaka
Ako se neka riječ prikaže s pogrešnom brajicom, koristite **⋯ → Prijavi pogrešku brajice** u aplikaciji, a zatim priložite datoteku u *Issue*. Najkorisnija je prijava čitatelja kojem je brajica materinji sustav, s jezikom, riječju i ispravnim oblikom.

## Privatnost
Aplikacija nema vlastiti poslužitelj, račun, statistiku ni praćenje; knjige ostaju u pregledniku, a napredak i knjižne oznake spremaju se lokalno. **No neke neobavezne funkcije kontaktiraju treće strane:**
- **OCR** (slike/skenirani PDF): mehanizam (`tesseract.js`) dio je repozitorija (`vendor/`, učitava se uz SRI); pri prvom korištenju nekog jezika njegovi se podaci preuzimaju s `raw.githubusercontent.com` (fiksirani commit, SHA-256 provjeren prije uporabe); taj poslužitelj vidi IP adresu, ne tekst knjige.
- **Automatski prijevod** (neobavezno): biblioteka (`transformers.js`) nalazi se u `vendor/`; ONNX Runtime `.wasm` (~22 MB) preuzima se s točne putanje na `cdn.jsdelivr.net` (fiksirana verzija, SHA-256 provjeren, inače odbijen), a model (~700 MB) s `huggingface.co`; prijevod se izvodi lokalno.
- **Glasovne naredbe**: koriste prepoznavanje govora preglednika (`SpeechRecognition`); u Chromeu se, primjerice, zvuk šalje glasovnoj usluzi proizvođača preglednika.
- Poveznice u katalogu knjiga vode na vanjska web-mjesta, samo na klik.
Bez tih funkcija aplikacija ne šalje nikakve mrežne zahtjeve.

## Licenca
Vlastiti kod: MIT (vidi [LICENSE](LICENSE)). Komponente trećih strana (liblouis, pdf.js i druge) imaju vlastite licence; vidi [NOTICE.md](NOTICE.md). Neki su unosi tamo označeni „za provjeru” (tablica kanjija izvedena iz pykakasija, moguće GPL-3.0; kineske/kantonske tablice s nedokumentiranim izvorom; model NLLB-200, CC-BY-NC, preuzima se na zahtjev) i autor ih mora razjasniti prije nego što se MIT licenca smatra konačnom.

**Stanje licence (u rješavanju).** Tablica kanji → hiragana (japanski) izvedena je iz pykakasija (GPL-3.0), a izvor tablica pinyina (kineski) i jyutpinga (kantonski) nije dokumentiran; njihova kompatibilnost s MIT licencom još nije utvrđena i **licenca nije promijenjena**. Dok se to ne riješi, te se tablice mogu isključiti u Postavkama (ostatak aplikacije, uključujući kanu i hangul, nije zahvaćen). Mogućnosti za autora: (1) licencirati cijeli projekt pod GPL-3.0; (2) zamijeniti tablice permisivnim podacima ili podacima u javnoj domeni (npr. CC0 / podaci izvedeni iz Unicode Unihana s dokumentiranim izvorom); (3) ukloniti zahvaćene jezike.

Revizija: 10. 10. 2026.; 2. krug (11. 10. 2026.): upozorenje o validaciji na prvom zaslonu; MIT licenca i NOTICE.md ostaju nepromijenjeni (sukobi pykakasi/GPL, liblouis/LGPL i NLLB/CC-BY-NC još ih treba razjasniti autor); SRI za skripte s jsDelivra nije se mogao dodati (nema mreže za izračun hash vrijednosti).

## Nove značajke (v1.1.0)

- **Oznaka transparentnosti** (kliknite `v 1.1.0 · 2026-10-14` u podnožju, zajednički komplet): prikazuje koju lokalnu pohranu aplikacija koristi (napredak, knjižne oznake, postavke) i da osnovne funkcije ne šalju nikakve mrežne zahtjeve.
- **Sigurnosna kopija `.fff.json`** napretka čitanja, knjižnih oznaka i postavki (izvoz/uvoz, neobavezno šifrirano lozinkom; same knjige nisu uključene).
- **Pretvorba u brajicu, taktilno čitanje i audioknjiga nisu promijenjeni**: u odnosu na 1.0.0 dodani su samo blok kompleta i verzija. CSP nije mijenjan (i dalje je bez `script-src`, iz razloga navedenih u povijesti). Nije dodano ništa što dira brajične tablice.
- Novi su tekstovi na ro, en, fr, it, es, pt, hu, de; prijevodi su strojno generirani i nisu ih provjerili izvorni govornici.
- Testovi: `tests/fff-r8.test.mjs` (mreža blokirana, 1280 i 360 px, axe 0 povreda u novom dijalogu). Ograničenje: aplikacija nije testirana na stvarnim uređajima osjetljivima na dodir, kao i prije.

## Povijest / Dnevnik promjena

### 1.2.7 — 2026-10-22
- Sigurnost: tijekom izvođenja se više ne vjeruje nijednom kodu s CDN-a. `tesseract.js` 5.1.1 (s `tesseract.js-core` 5.1.0, SIMD izvedba) i `transformers.js` 3.8.1 sada su u `vendor/` (učitavaju se s istog izvora uz SRI i unaprijed ih sprema service worker). Jezični podaci za OCR dolaze iz fiksiranog commita `tessdata_fast`, a ONNX Runtime `.wasm` iz fiksirane npm putanje; oboje se prije uporabe provjerava SHA-256 (inače se odbija). CSP: `cdn.jsdelivr.net` uklonjen iz `script-src`, `connect-src` ograničen na točne putanje. Repozitoriju je dodano oko 5 MB (vidi `NOTICE.md`).
- OCR zahtijeva WebAssembly SIMD; iz `file://` se biblioteke za OCR i prijevod ne mogu učitati (koristite https ili lokalni poslužitelj).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: ciljne površine dodira i najmanja veličina teksta; ciljne površine dodira/tekst ispravljeni

### 1.2.5 — 2026-10-22
- Sigurnost: potpuna Content-Security-Policy (`default-src 'none'`; skripte samo iz hash vrijednosti i `cdn.jsdelivr.net`; veze samo prema `cdn.jsdelivr.net`, `raw.githubusercontent.com` i `huggingface.co`/`hf.co`). `'unsafe-eval'` ostaje, potreban liblouisu (stupanj 2); `blob:` ostaje, potreban ugrađenom pdf.js-u. Provjereno: stupanj 2, PDF, OCR i blokiranje nenavedenih poslužitelja.
- Transparentnost: deklarirani vanjski poslužitelji sada odgovaraju stvarnima (nedostajali su `raw.githubusercontent.com` za jezične podatke OCR-a i `huggingface.co` za model prijevoda).
- Licence: nova opcija u Postavkama koja isključuje tablice čitanja za kineski, kantonski i japanski (kanji) te napomena „Licence i pravni status” u aplikaciji (prevedena na 8 jezika). Status: **u rješavanju** kod autora, vidi dolje.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga

### 1.2.3 — 2026-10-22
- Pristupačnost: jedan H1 po zaslonu (ostali naslovi su H2 istog izgleda); polje za lijepljenje teksta sada ima pristupačan naziv.
- Korak „Prijavi pogrešku brajice” više ne koristi blokirajući upit preglednika: otvara dijalog unutar aplikacije (preveden na svih 8 jezika).
- Mobilni uređaji: mali natpisi povećani na najmanje 12 px; poveznice u popisima izvora imaju veću površinu dodira.

### 1.2.2 — 2026-10-22
- uklonjena duplicirana engleska obavijest o validaciji koja se prikazivala u rumunjskom sučelju (rumunjska obavijest već kaže isto).

### 1.2.1 — 2026-10-22
- Katalog izvora knjiga (nazivi, napomene o cijeni i opisi) i naslov stranice sada slijede jezik sučelja umjesto da ostaju na rumunjskom.

### 1.1.1 — 2026-10-18
- Ispravljeno: otkrivanje jezika više ne glasa za katalonski za svaku srednju točku „·” (koristi se u naslovima, npr. Nota Zero); ostaje samo geminata „l·l”. Rumunjske .md datoteke koje sadrže „·” sada se prepoznaju kao `ro`.

### 1.1.0 — 2026-10-14
- Novo: oznaka transparentnosti i sigurnosna kopija `.fff.json` (zajednički komplet). Pretvorba u brajicu nepromijenjena.

### 1.0.0 — 2026-10-12
- Verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (podnožje).

### 11. listopada 2026. (krug 7)
- Ispravljeno: izvoz .BRF/.txt sada hvata pogreške (poruka „Izvoz nije uspio” umjesto tihog neuspjeha) i isključuje gumbe dok traje, kako se dva preuzimanja ne bi pokrenula istodobno; neuspjeh preuzimanja nije se mogao reproducirati u Chromiumu (preuzimanja rade), pa uzrok prijave ostaje nepotvrđen.
- Poboljšano: upozorenje na prvom zaslonu kratko je na rumunjskom, s engleskom verzijom (označenom `lang="en"`) u ploči „English”; napomena o ASCII brajičnom kodiranju izvoza .BRF.
- Nepromijenjeno: nema `script-src` u CSP-u niti SRI-ja (liblouis/`new Function`, workeri i WASM s jsDelivra; ne mogu se provjeriti bez mreže); licence ostaju odluka autora.

### 11. listopada 2026. (krug 6)
- Dodano: gumb „Ispis” na stranici za učitelje, sa stilom ispisa koji zadržava samo brajicu i tekst odlomka; poštuje `prefers-reduced-motion` i `prefers-contrast: more`.
- Nepromijenjeno: nema `script-src` u CSP-u (trebao bi `unsafe-eval` za liblouis, workere/WASM s jsDelivra za OCR i prijevod, što je nemoguće provjeriti bez mreže).

### 11. listopada 2026.
- Ispravljeno: gumbi za izvoz (.BRF i unicode brajični tekst) sada su vidljivi izravno na glavnom zaslonu (korak 3), a ne u sklopljenom odjeljku.
- Ispravljeno: polje za pretraživanje jezika imalo je bijelu pozadinu sa svijetlim tekstom (nedovoljan kontrast); zasloni Brajica, Audio, Učenje i Pisanje sada imaju naslov prve razine (0 povreda axe-corea na 1280 i 360 px, i nakon učitavanja teksta).
- Nepromijenjeno (odluka autora): licence komponenti pykakasi/NLLB/liblouis još treba razjasniti; `new Function` (učitavanje liblouisa) ostaje, potreban za brajicu stupnja 2.

### 1.3.0 — 2026-10-27
- Novo: izvoz `.brf` omogućuje odabir veličine stranice (ćelija po retku 28-42, redaka po stranici 20-28; zadano 40 × 25), pamti se u postavkama; i `.brf` pisanja na Perkinsu to koristi. Prevedeno na 8 jezika.
- Dokumentacija: odjeljci „Potrebna validacija (nije učinjena)” i „Brajica stupnja 2 i BRF: stanje”; retci „Status / Izvan mreže”.
