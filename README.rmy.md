# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 1.6.3 · **Palutni nevipen:** 2026-11-22

**Statuso:** eksperimentalo · **Offline:** sa le bazikone funkcie; trubul internet le OCR-eskere čhibaqe datenge, le glasonge komandenge thaj le automatikone prevodoske

Čhiba le interfejsoske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Live / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — ekranosko fotografiya](screenshot.en.png)

Bišalel sako lil (EPUB, TXT, HTML, DOCX, PDF, BRF, fotografie) ando taktilo Braille le kuru-korenge manušenge vaj ando audio-lil le korenge manušenge. Jekh HTML file, 137 čhiba thaj kodura (Braille 1 grado); le funkcie OCR, glasoni komandi thaj prevodo trubun internet.

**Sako lil, sar taktilo Braille vaj sar audio-lil — andar jekh HTML file, bi konto, bi server.**

*Jekh-file, offline web aplikacia so bišalel jekh lil ando Braille pe ekrano so pipinel (vibracia, le kuru-kore genenge) vaj ando TTS audio-lil (le kore genenge). 130+ čhiba, ando kotor o romanikano.*

**Aplikacia live:** akana nane konfirmimo publiko adreso (GitHub Pages nane ankhardo vaj o adreso na sas verifikuime ando audito). Tele-ušte `index.html` thaj putre les ando browseri; le bazikone funkcie kerenpe offline.

## Kaske si
- **Kuru-kore manuša:** o lil ovel Braille pe ekrano so pipinel. Sako kutiko ima 6 punkturi; le ušte punkturi širolpe sar vibracia tela angušt. Si vi automatikone vibracie, ando ritmo le kutikonge.
- **Kore manuša:** o lil ovel audio-lil le sintezasa le vorbako le aparatosko, le automatikone anglunipnasa, le naštikane lesne sebesiya thaj le timeri le sovnaske.

## So kerel
- **Formati le anibnaske:** EPUB, TXT, HTML, DOCX, PDF (le teksosa, offline), BRF/BRL thaj Unicode Braille teksturi, skanime PDF thaj PNG/JPG/WebP fotografie (prekal OCR).
- **Braille:** maj but sar 130 čhiba; zbogato romanikano, le peskere kodosa. Grado 1 sa le čhibenge, **grado 2** 10 čhibenge (en, fr, de, pt, no, da, hu, ga, cy, ur) prekal liblouis.
- **Taktilo genibe:** kutiko, lava, abzaco, kapitol; duj paše kutike; mod le sikavnaske le testenca; ladžipe le Perkins-eha.
- **Instrumentura:** semnuri, rodipe, repetipe abzacosko, lokalo ekstraktivo rezumato, e učitelosko pagina (tekst + Braille, le butono le printiripnaske thaj le specialo stilo le printiripnaske), urgentno ačhiben (le čhandipnasa, Esc), baro kontrasto, bareder tekst, glasoni komandi (ando romanikano).
- **Eksporto:** `.brf` (ASCII Braille, le pagine čhudine le form feed-eha, le Braille printerenge thaj displayenge) le **konfigurabilo mariba le paginaqo** (kutike ando rando 28-42, randa pe pagina 20-28; implicito 40 × 25; o alego dikhlolpe) thaj Unicode Braille teksto. Ma ni verifikuime pe jekh čačuno printeri vaj display.
- **Katalogo:** bi-love xurdipnaske bukvi le lilengere ando romanikano thaj aver čhiba, thaj xurdipnaske bukvi le lilengere dija ando Braille.
- **Automatikono prevodo** ando romanikano (opcionalo, o model tele-ušteljol jekhvar, ~700 MB).

## So trubul internet
OCR (le čhibaqe data tele-ušteljon jekhvar; o motoro si andro), glasoni komandi (o servisi le browserosko) thaj automatikono prevodo. Sa o aver kerelpe offline.

## Limiti — genen angla seriozno xasnaripe
(O ankaladipe tele dikhlolpe vi pe angluno ekrano le aplikaciako.)
- Le Braille tabele **nane validime le nativone Braille-genibnaskere manušendar** thaj e aplikacia **nane testime pe čače pipinde aparati** (vibracia, ekrano) vaj le screen reader-enca. Le automatikone testi dikhen e koerencia, na te si o tekst čačo le genibnaske.
- Le chinezone, kantonezone, japonezone thaj koreanone, o Braille lelpe approksimativo, andar e vorba; ni jekh genibe šaj te ovel xalado.
- Grado 2 avel andar liblouis 3.2.0 (phurane tabele). Nane standardizime grado 2 le romanikane čhibake; xasnarelpe grado 1.
- iPhone/iPad na mukhen vibracia andar o browseri. Xasnaren Android + Chrome vaj eksporten `.brf`.
- Le glasoni komandi thaj o OCR si verifikuime simulaciencar, na čače glasosa vaj skaniura prekal internet.
- Na si kerdo: hardware Braille display (WebHID), offline neuralo glaso, instalabilo aplikacia (PWA).

## Rodel pes validacia (na kerdi)
Le Braille tabele **nane** validime le Braille-genibnaskere manušendar, thaj ni jekh organizacia na validisardas vaj na aprobisardas e aplikacia. **Akana nane ni jekh kolaboracia le Romane Korengere Asociaciaka (Asociația Nevăzătorilor din România) vaj le aver asociaciaja**; rodelpe thaj kamelpe e validacia le kore thaj kuru-kore genibnaskere manušendar, le Braille sikavnengere thaj le asavke organizacienge (dikh "Informipe le xalimaske" tela). Dži kana na ovel kodo, xasnaren o rezultato sar na-verifikuime.

## Braille grado 2 thaj BRF: statuso
- Grado 2 si 10 čhibenge (en, fr, de, pt, no, da, hu, ga, cy, ur) prekal liblouis 3.2.0; sa le aver čhibenge, vi le romanikano, e aplikacia kerel grado 1. Grado 2 le romanikane čhibake nane kerdo: ni jekh standardizime romanikano kurtime kodo nane džanlo le autoreske (te verifikuilpe le Braille komunitetosa).
- `.brf` eksporto: konfigurabile kutike ando rando thaj randa pe pagina (dikh opre). Kotar 1.4.0 si vi jekh opcionalo **livo marža** (0-6 xuče kutike) thaj jekh opcionalo **Braille numero le paginako** (⠼ pala leste e cifre ladžardine le literenca a-j, aliniime ando čačo, opre vaj tele ando pagina; genelpe andre le randa pe pagina). Duj si ankhardo e implicitone (o file ovel akhar sar angla) thaj o alego dikhlolpe ando setingi. O mariba le papirosko, o duplo-phare (interpoint) layout, le margini le leganipnaske so alternin pe le tek thaj ćhin paginenge, thaj le printime numera le paginengere le lilesqe-sursa nane kerdi la aplikaciasa; setisaren len ando softveri le printerosko. Kala opcie si verifikuime numa le automatikone testenca (vi o Unicode eksporto, so sikavel ⠼⠁ le paginake 1), na pe jekh čačuno printeri vaj display.

## Informipe le xalimaske
Te jekh lava ikljol le xalado Braille-sa, xasnaren **⋯ → Raportuin jekh Braille xalipe** ando aplikacia, pale ankhlaren o file ke jekh *Issue*. O maj sikavno raporto si kova le nativone Braille-genibnaskere manušestar, le čhibasa, le lavesa thaj le čače formasa.

## Privatnost
E aplikacia nane la peskero server, konto, statistiki vaj tracking; le lila ačhon ando browseri, thaj o progreso thaj le semnuri ašavenpe lokalo. **Ama nesave opcionale funkcie kontaktin le trito sides:**
- **OCR** (fotografie/skanime PDF): o motoro (`tesseract.js`) si kotor le repositoriosko (`vendor/`, ankhardo SRI-sa); pe e prvo xasnaripe jekha čhibako, lakere data tele-ušteljon andar `raw.githubusercontent.com` (fiksimo commit, SHA-256 verifikuime angla xasnaripe); kodo server dikhel o IP adreso, na o tekst le lilesqo.
- **Automatikono prevodo** (opcionalo): e biblioteka (`transformers.js`) si ando `vendor/`; o ONNX Runtime `.wasm` (~22 MB) tele-ušteljol andar jekh exakto drom pe `cdn.jsdelivr.net` (fiksimi versia, SHA-256 verifikuime, avrjal odoriljol) thaj o model (~700 MB) andar `huggingface.co`; o prevodo kerelpe lokalo.
- **Glasoni komandi**: xasnaren e vorbako prindžaripen le browserosko (`SpeechRecognition`); ando Chrome, sar misal, o audio bišaldžol ko glasoso servisi le browserosko kerdnaresko.
- Le linkura ando katalogo le lilengo thon pe avrutne siti, numa pe klik.
Bi kala funkcie, e aplikacia na kerel ni jekh mrežake rodipe.

## Licenca
Peskero kodo: MIT (dikh [LICENSE](LICENSE)). Le trito-sides komponente (liblouis, pdf.js thaj aver) si len peskere licence; dikh [NOTICE.md](NOTICE.md). Nesave lime kotar odoj si markirime "te verifikuilpe" (e kanji tabela deriviime andar pykakasi, šaj GPL-3.0; le chinezone/kantonezone tabele le nedokumentime sursasa; o model NLLB-200, CC-BY-NC, tele-uštelo pe rodipe) thaj trubun te ovel clarifikime le autoreskere angla e MIT licenca te ovel xasnardi sar finalo.

**Statuso le licencako (rezolvimasa).** E tabela kanji → hiragana (japonezo) si derivime andar pykakasi (GPL-3.0) thaj e sursa le tabelengi pinyin (chinezo) thaj jyutping (kantonezo) nane dokumentime; te si kompatibile e MIT licencasa, ni ma si rezolvime thaj **e licenca nane parudi**. Dži kana na ovel rezolvime, kala tabele šaj te ovel ankhardi ande Setingi (o aver andar e aplikacia, vi kana thaj hangul, na paruvel). Opcie le autoreske: (1) te licencuil sa o projekto GPL-3.0 tele; (2) te anel le tabele le permisivone vaj publiko-domeniosko datenca (sar CC0 / data derivime andar Unicode Unihan le dokumentime sursasa); (3) te lel avri le čhiba so si pe kava.

Audito: 2026-10-10; runda 2 (2026-10-11): validacia ankaladipe pe angluno ekrano; e MIT licenca thaj NOTICE.md ačhile bi paruvipe (le konfliktura pykakasi/GPL, liblouis/LGPL thaj NLLB/CC-BY-NC ačhon te ovel clarifikime le autoreskere); SRI le jsDelivr skriptenge našti ovel kerdo (nane mreža le hash-enge te ovel kalkulime).

## Neve funkcie (v1.1.0)

- **Transparencako etiketo** (klikin pe `v 1.1.0 · 2026-10-14` ando footeri, baško kit): sikavel save lokalo thaneskero xasnarel e aplikacia (progreso, semnuri, setingi) thaj kaj le bazikone funkcie na keren mrežake rodipe.
- **`.fff.json` backup** le progresoskero le genibnaskero, le semnurengo thaj le setingengo (eksporto/importo, opcionalo šifrime parolasa; le lila korkore na ankhlon).
- **O Braille bišalipe, o taktilo genibe thaj o audio-lil nane parude**: le 1.0.0 sa leskere, sade o bloko le kitosko thaj e versia sas dodine. O CSP na sas parudo (ačhel bi `script-src`, le butiyange andar e istoria). Ni so pipinel le Braille tabele na sas dodino.
- Le neve teksturi si ando ro, en, fr, it, es, pt, hu, de; le prevodura si kerde mašinasa thaj nane verifikuime le nativone vorbitorendar.
- Testi: `tests/fff-r8.test.mjs` (mreža phandli, 1280 thaj 360 px, axe 0 violacie ando neve dialogo). Limito: e aplikacia nane testime pe čače pipinde aparati, sar angla.

## Istoria / Changelog

### 1.2.7 — 2026-10-22
- Siguranca: ni jekh kodo andar CDN na patjalpe maj but ando xasnaripe. `tesseract.js` 5.1.1 (le `tesseract.js-core` 5.1.0, SIMD build) thaj `transformers.js` 3.8.1 si akana ando `vendor/` (ankhardo andar o isto origine SRI-sa thaj angla-keširime le service worker-esa). Le OCR čhibaqe data avena andar jekh fiksimo `tessdata_fast` commit thaj o ONNX Runtime `.wasm` andar jekh fiksimo npm drom; duj si SHA-256 verifikuime angla xasnaripe (avrjal odoriljon). CSP: `cdn.jsdelivr.net` lino avri andar `script-src`, `connect-src` limitime le exaktone dromenge. Dodino ~5 MB ando repositorio (dikh `NOTICE.md`).
- OCR trubul WebAssembly SIMD; andar `file://` le OCR thaj prevodoskere biblioteke našti ankhalen (xasnaren https vaj lokalo server).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: pipinde ciljuri thaj minimalo mariba le teksteskero; pipinde ciljuri/tekst ladžarde

### 1.2.5 — 2026-10-22
- Siguranca: kompletno Content-Security-Policy (`default-src 'none'`; skripti numa andar hash-i thaj `cdn.jsdelivr.net`; konekcie numa ko `cdn.jsdelivr.net`, `raw.githubusercontent.com` thaj `huggingface.co`/`hf.co`). `'unsafe-eval'` ačhel, trubul le liblouis-ke (grado 2); `blob:` ačhel, trubul le andro pdf.js-ke. Verifikuime: grado 2, PDF, OCR thaj blokipe le hostengo so nane ando lista.
- Transparenca: le declarime avrutne hosturi akana si sar le čačune (kerdo kamlo `raw.githubusercontent.com` le OCR čhibaqe datenge thaj `huggingface.co` le prevodoskere modelose).
- Licence: nevi opcia ando Setingi so ankhal le chinezone, kantonezone thaj japonezone (kanji) genibnaskere tabele, thaj jekh nota "Licence thaj juridikano statuso" ando aplikacia (prevodime ando 8 čhiba). Statuso: **rezolvimasa** le autoreskere, dikh tela.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, protekcia anti-clickjacking

### 1.2.3 — 2026-10-22
- Accesibilnost: jekh H1 pe ekrano (le aver titluri si H2 le isto dikhipnasa); o pole le tekstoske lipeniba akana ima jekh accesibilno anav.
- O pas "Raportuin jekh Braille xalipe" na xasnarel maj but jekh blokime prompt le browserosko: putrel jekh dialogo andre ando aplikacia (prevodime ando sa le 8 čhiba).
- Mobilo: le tikne etiketi bareder dži ko 12 px minimum; le linkura ando listi le sursengere si len bareder zona le pipinibaske.

### 1.2.2 — 2026-10-22
- lino avri o duplikato engleziko validacia ankaladipe so sas sikavdo tela o romanikano interfejso (o romanikano ankaladipe phenel dejaj o isto).

### 1.2.1 — 2026-10-22
- O katalogo le lilengere sursengo (le anava, le notenge le presko thaj le deskripcie) thaj o titlo le paginako akana džan palal e čhib le interfejsosqi, na ačhel romanikano.

### 1.1.1 — 2026-10-18
- Ladžardo: o dikhipe le čhibako na voteil maj Katalano sako maškarutni punkto "·" (xasnardo ando titluri, sar Nota Zero); ačhel numa o geminato "l·l". Le romanikane .md files so si len "·" si akana prindžarde sar `ro`.

### 1.1.0 — 2026-10-14
- Nevo: transparencako etiketo thaj `.fff.json` backup (baško kit). Braille bišalipe bi paruvipe.

### 1.0.0 — 2026-10-12
- E versia thaj e data le palutne nevipnaski sikavenpe ando aplikacia (footeri).

### 11 oktombro 2026 (runda 7)
- Ladžardo: o .BRF/.txt eksporto akana chudel le xalimata (ankaladipe "Eksporto naštisardo" ando than le čhuče xalimasko) thaj ankhal le butonura sar kerelpe, te na ankhalpe duj tele-ušteline ando jekh vaxt; jekh tele-ušteljipaskero xalipe našti sas xutilo ando Chromium (le tele-ušteljipa kerenpe butyi), vaj o raportuime butyaripe ačhel na-konfirmimo.
- Maj mištoj: o ankaladipe pe angluno ekrano si kurto ando romanikano, le engleziko versiasa (markime `lang="en"`) ando panelo "English"; jekh nota pal o ASCII Braille kodipe le .BRF eksportoske.
- Bi paruvipe: nane `script-src` ando CSP thaj nane SRI (liblouis/`new Function`, workeri thaj WASM andar jsDelivr; na šaj te verifikuilpe bi mreža); le licence ačhon e decizia le autoreskiri.

### 11 oktombro 2026 (runda 6)
- Dodino: jekh butono "Printir" pe e pagina le učitelosko, jekh stilo le printiripnaskoro so ačhavel numa o Braille thaj o tekst le abzacosko; mukhel `prefers-reduced-motion` thaj `prefers-contrast: more`.
- Bi paruvipe: nane `script-src` ando CSP (trubunas `unsafe-eval` le liblouis-ke, workeri/WASM andar jsDelivr le OCR thaj prevodoske, so našti te ovel verifikuime bi mreža).

### 11 oktombro 2026
- Ladžardo: le eksportoskere butonura (.BRF thaj Unicode Braille tekst) si akana dikhline direkt pe o bareder ekrano (pas 3), na ando phandlo kotor.
- Ladžardo: o pole le čhibako rodipe sas lake parno fondo le ušte teksosa (nedosta kontrasto); le ekrani Braille, Audio, Learn thaj Write si akana le titlosa 1 nivelosko (0 violacie axe-core ko 1280 thaj 360 px, vi palal e ankhardi teksto).
- Bi paruvipe (e decizia le autoreskiri): le licence le komponentengere pykakasi/NLLB/liblouis ačhon te ovel clarifikime; `new Function` (le liblouis ankhardo) ačhel, trubul le Braille grado 2-ke.

### 1.3.0 — 2026-10-27
- Nevo: o `.brf` eksporto mukhel te alosares o mariba le paginako (kutike ando rando 28-42, randa pe pagina 20-28; implicito 40 × 25), o alego dikhlolpe ando setingi; o `.brf` le Perkins-ladžaripnaskoro xasnarel les vi. Prevodime ando 8 čhiba.
- Dokumentacia: kotora "Rodel pes validacia (na kerdi)" thaj "Braille grado 2 thaj BRF: statuso"; randa "Statuso / Offline".
