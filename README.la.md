# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 1.6.3 · **Ultima renovatio:** 2026-11-22

**Condicio:** experimentalis · **Sine retiaculo:** plena quoad functiones fundamentales; retiaculum requiritur pro datis linguarum OCR, pro imperiis vocalibus et pro translatione automatica

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**In directo / specimen:** https://chiuta.github.io/ATINGERE/

![ATINGERE — imago screenshot](screenshot.en.png)

Quemlibet librum (EPUB, TXT, HTML, DOCX, PDF, BRF, imagines) in litteras Braillianas tactiles pro surdocaecis vel in librum audibilem pro caecis convertit. Unicum fasciculum HTML, 137 linguae et codices (Braille gradus primi); functiones OCR, imperiorum vocalium et translationis retiaculum requirunt.

**Quemlibet librum, sive ut Braille tactile sive ut librum audibilem — ex uno fasciculo HTML, sine ratione, sine servitore.**

*Applicatio interretialis in uno fasciculo, sine retiaculo functura, quae librum in Braille per tabulam tactilem (vibratio, pro lectoribus surdocaecis) vel in librum audibilem TTS (pro lectoribus caecis) vertit. Plus quam 130 linguae, Romanica prima.*

**Applicatio in directo:** nunc nulla adresse publica confirmata exstat (GitHub Pages non est activatum vel adresse in recognitione non est comprobata). Carica `index.html` et aperi in navigatro; functiones fundamentales sine retiaculo operantur.

## Cui destinatur
- **Surdocaeci:** liber fit Braille in tabula tactili. Quaeque cellula sex puncta habet; puncta elevata ut vibratio sub digito sentiuntur. Sunt etiam vibrationes automaticae, ad numerum cellularum.
- **Caeci:** liber fit liber audibilis per synthesin vocis instrumenti, cum resumptione automatica, celeritate adaptabili et horologio somni.

## Quid faciat
- **Formae initiales:** EPUB, TXT, HTML, DOCX, PDF (cum textu, sine retiaculo), BRF/BRL et textus Braille Unicode, PDF scannati et imagines PNG/JPG/WebP (per OCR).
- **Braille:** plus quam 130 linguae; Romanica ampliata, cum codice proprio. Gradus 1 pro omnibus, **gradus 2** pro 10 linguis (en, fr, de, pt, no, da, hu, ga, cy, ur) per liblouis.
- **Lectio tactilis:** cellula, verbum, paragraphus, caput; duae cellulae contiguae; modus discendi cum probationibus; scriptio Perkins.
- **Instrumenta:** signacula, quaestio, paragraphi repetitio, summarium extractivum locale, pagina magistri (textus + Braille, cum bottone impressionis et stilo impressionis dedicato), cessatio subita (concussio, Esc), contrastus altus, textus amplificatus, imperia vocalia (Romanice).
- **Exportatio:** `.brf` (Braille ASCII, paginae separatae per form feed, pro Braille embossoribus et monstratoribus) cum **magnitudine paginae configurabili** (cellulae per lineam 28-42, lineae per paginam 20-28; praedefinitum 40 × 25; electio memoratur) et textus Braille Unicode. Nondum in vero embossore vel monstratore comprobatum.
- **Catalogus:** fontes liberi librorum Romanice et aliis linguis, necnon fontes librorum iam in Braille.
- **Translatio automatica** in Romanicam (optionalis, exemplar semel descarcatum, ~700 MB).

## Quid retiaculum requirat
OCR (data linguae semel descarcantur; machina inclusa est), imperia vocalia (servitium navigatri) et translatio automatica. Cetera omnia sine retiaculo operantur.

## Limites — lege antequam serio utaris
(Monitio infra etiam in primo schemate applicationis ostenditur.)
- Tabulae Braille **non sunt a lectoribus Braille nativis comprobatae** et applicatio **non est in veris instrumentis tactilibus** (vibratio, tabula) neque cum lectoribus tabulae probata. Probationes automaticae constantiam examinant, non an textus lectori rectus sit.
- Pro lingua Sinica, Cantonensi, Iaponica et Coreana Braille approximate ex pronuntiatione obtinetur; quaedam lectiones errare possunt.
- Gradus 2 ex liblouis 3.2.0 provenit (tabulae veteres). Nullus gradus 2 standardizatus pro Romanica exstat; gradus 1 adhibetur.
- iPhone/iPad vibrationem ex navigatro non permittunt. Utere Android + Chrome vel exporta `.brf`.
- Imperia vocalia et OCR per simulationes comprobata sunt, non cum voce vera vel scannis per retiaculum.
- Non perfecta: monstrator Braille materialis (WebHID), vox neuralis sine retiaculo, applicatio installabilis (PWA).

## Validatio desiderata (non facta)
Tabulae Braille **non** sunt a lectoribus Braille validatae, et nulla organizatio applicationem validavit vel approbavit. **Nulla collaboratio nunc exstat cum Associatione Caecorum Romaniae (Asociația Nevăzătorilor din România) neque cum alia associatione**; validatio a lectoribus caecis et surdocaecis, magistris Braille et talibus organizationibus desideratur et grata est (vide "Nuntii errorum" infra). Donec fiat, exitum ut non verificatum tracta.

## Braille gradus 2 et BRF: condicio
- Gradus 2 pro 10 linguis (en, fr, de, pt, no, da, hu, ga, cy, ur) per liblouis 3.2.0 exstat; pro omnibus aliis linguis, Romanica inclusa, applicatio gradum 1 producit. Gradus 2 pro Romanica non est perfectus: nullus codex Romanicus contractus standardizatus auctori notus est (cum communitate Braille verificandum).
- Exportatio `.brf`: cellulae per lineam et lineae per paginam configurabiles (vide supra). Ab 1.4.0 sunt etiam **margo sinister** optionalis (0-6 cellulae vacuae) et **numerus paginae Braille** optionalis (⠼ sequente cifris litteris a-j scriptis, ad dextram aptatus, in summa vel in ima pagina; intra lineas per paginam numeratur). Ambo praedefinite exstincta sunt (fasciculus tunc idem est ac antea) et in configurationibus memorantur. Magnitudo chartae, dispositio utrimque (interpoint), margines ligaturae inter paginas impares et pares alternantes, et numeri paginarum impressarum libri originalis ab applicatione non tractantur; eos in programmate embossoris constitue. Hae optiones solum probationibus automaticis comprobatae sunt (inclusa exportatione Unicode, quae ⠼⠁ pro pagina 1 ostendit), non in vero embossore vel monstratore.

## Nuntii errorum
Si verbum cum Braille erroneo apparet, utere **⋯ → Report a braille error** in applicatione, deinde fasciculum ad *Issue* adnecte. Nuntius utilissimus est a lectore Braille nativo, cum lingua, verbo et forma recta.

## Secretum
Applicatio servitorem proprium non habet, nec rationem, nec statistica vel vestigationem; libri in navigatro manent, et progressus et signacula localiter servantur. **Sed quaedam functiones optionales tertias partes contingunt:**
- **OCR** (imagines/PDF scannatum): machina (`tesseract.js`) pars repositorii est (`vendor/`, cum SRI oneratur); primo usu linguae, data eius ex `raw.githubusercontent.com` descarcantur (commit fixus, SHA-256 ante usum verificatum); ille servitor adresse IP videt, non textum libri.
- **Translatio automatica** (optionalis): bibliotheca (`transformers.js`) in `vendor/` est; ONNX Runtime `.wasm` (~22 MB) ex via exacta in `cdn.jsdelivr.net` descarcatur (versio fixa, SHA-256 verificatum, alioquin repudiatum) et exemplar (~700 MB) ex `huggingface.co`; translatio localiter fit.
- **Imperia vocalia**: recognitione vocis navigatri utuntur (`SpeechRecognition`); in Chrome, exempli gratia, audio ad servitium vocis venditoris navigatri mittitur.
- Nexus in catalogo librorum ad situs externos ducunt, solum cum premuntur.
Sine his functionibus applicatio nullas petitiones retiaculi facit.

## Licentia
Codex proprius: MIT (vide [LICENSE](LICENSE)). Partes tertiae (liblouis, pdf.js et aliae) licentias proprias habent; vide [NOTICE.md](NOTICE.md). Quaedam ibi inscriptiones "verificandae" notantur (tabula kanji ex pykakasi derivata, fortasse GPL-3.0; tabulae Sinicae/Cantonenses cum fonte non documentata; exemplar NLLB-200, CC-BY-NC, ad petitionem descarcatum) et ab auctore clarificandae sunt antequam licentia MIT finalis habeatur.

**Condicio licentiae (resolvenda).** Tabula kanji → hiragana (Iaponica) ex pykakasi (GPL-3.0) derivatur et fons tabularum pinyin (Sinica) et jyutping (Cantonensis) non est documentatus; num cum licentia MIT compatibiles sint nondum constat et **licentia non est mutata**. Donec resolvatur, illae tabulae in Configurationibus exstingui possunt (reliqua applicationis pars, kana et hangul inclusis, non afficitur). Optiones auctoris: (1) totum proiectum sub GPL-3.0 licentiare; (2) tabulas datis permissivis vel in dominio publico substituere (e.g. data CC0 / ex Unicode Unihan derivata cum fonte documentata); (3) linguas affectas removere.

Auditio: 2026-10-10; circuitus 2 (2026-10-11): monitio validationis in primo schemate; licentia MIT et NOTICE.md immutata (conflictus pykakasi/GPL, liblouis/LGPL et NLLB/CC-BY-NC ab auctore clarificandi manent); SRI pro scriptis jsDelivr addi non potuit (nullum retiaculum ad hashes computandos).

## Novae functiones (v1.1.0)

- **Titulus perspicuitatis** (preme `v 1.1.0 · 2026-10-14` in pede paginae, instrumentarium commune): ostendit quo repositorio locali applicatio utatur (progressus, signacula, configurationes) et functiones fundamentales nullas petitiones retiaculi facere.
- **Copia subsidiaria `.fff.json`** progressus lectionis, signaculorum et configurationum (exportatio/importatio, optione cum password cryptata; ipsi libri non includuntur).
- **Conversio Braille, lectio tactilis et liber audibilis immutata sunt**: cum 1.0.0 comparata, solum truncus instrumentarii et versio addita sunt. CSP non est mutata (sine `script-src` manet, propter rationes in historia). Nihil quod tabulas Braille tangat additum est.
- Novi textus sunt in ro, en, fr, it, es, pt, hu, de; translationes machina factae sunt et a nativis non verificatae.
- Probationes: `tests/fff-r8.test.mjs` (retiaculum obstructum, 1280 et 360 px, axe 0 violationes in nova fenestra dialogi). Limitatio: applicatio non est in veris instrumentis tactilibus probata, sicut antea.

## Historia / Registrum mutationum

### 1.2.7 — 2026-10-22
- Securitas: nullus codex iam in tempore executionis ex CDN fidem habet. `tesseract.js` 5.1.1 (cum `tesseract.js-core` 5.1.0, constructio SIMD) et `transformers.js` 3.8.1 nunc in `vendor/` sunt (ex eadem origine cum SRI onerantur et a service worker praecaching fiunt). Data linguarum OCR ex commit `tessdata_fast` fixo veniunt et ONNX Runtime `.wasm` ex via npm fixa; ambo SHA-256 ante usum verificantur (alioquin repudiantur). CSP: `cdn.jsdelivr.net` ex `script-src` remotum, `connect-src` ad vias exactas limitatum. Circiter 5 MB repositorio additi (vide `NOTICE.md`).
- OCR WebAssembly SIMD requirit; ex `file://` bibliothecae OCR et translationis onerari non possunt (utere https vel servitore locali).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: scopi tactus et magnitudo textus minima; scopi tactus/textus correcti

### 1.2.5 — 2026-10-22
- Securitas: Content-Security-Policy completa (`default-src 'none'`; scripta solum ex hashibus et `cdn.jsdelivr.net`; nexus solum ad `cdn.jsdelivr.net`, `raw.githubusercontent.com` et `huggingface.co`/`hf.co`). `'unsafe-eval'` manet, a liblouis necessarium (gradus 2); `blob:` manet, a pdf.js inclusa necessarium. Verificata: gradus 2, PDF, OCR et obstructio hospitum non enumeratorum.
- Perspicuitas: hospites externi declarati nunc cum veris congruunt (`raw.githubusercontent.com` pro datis linguae OCR et `huggingface.co` pro exemplari translationis defuerant).
- Licentiae: nova optio in Configurationibus quae tabulas lectionis Sinicas, Cantonenses et Iaponicas (kanji) exstinguit, et nota "Licentiae et condicio iuridica" in applicatione (in 8 linguas translata). Condicio: **ab auctore resolvenda**, vide infra.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterationes, protectio contra clickjacking

### 1.2.3 — 2026-10-22
- Accessibilitas: unum H1 per schema (alii tituli sunt H2 cum eodem aspectu); campus textus inserendi nunc nomen accessibile habet.
- Gradus "Report a braille mistake" non iam prompto navigatri impediente utitur: fenestram dialogi in applicatione aperit (in omnes 8 linguas translatam).
- Mobile: legendae parvae ad minimum 12 px elevatae; nexus in indicibus fontium aream tactus maiorem habent.

### 1.2.2 — 2026-10-22
- remota est notitia validationis Anglica duplicata quae sub interfacie Romanica ostendebatur (notitia Romanica iam idem dicit).

### 1.2.1 — 2026-10-22
- Catalogus fontium librorum (nomina, notae pretii et descriptiones) et titulus paginae nunc linguam interfaciei sequuntur, non iam Romanici manent.

### 1.1.1 — 2026-10-18
- Correctum: detectio linguae non iam Catalanum pro omni puncto medio "·" suffragatur (in titulis adhibito, e.g. Nota Zero); solum geminata "l·l" manet. Fasciculi Romanici .md qui "·" continent nunc ut `ro` agnoscuntur.

### 1.1.0 — 2026-10-14
- Novum: titulus perspicuitatis et copia subsidiaria `.fff.json` (instrumentarium commune). Conversio Braille immutata.

### 1.0.0 — 2026-10-12
- Versio et dies ultimae renovationis in applicatione ostenduntur (pes paginae).

### 11 Octobris 2026 (circuitus 7)
- Correctum: exportatio .BRF/.txt nunc errores capit (nuntius "Export failed" pro defectu tacito) et bottones dum operatur exstinguit, ne duae descarcationes simul incipiant; defectus descarcationis in Chromium reproduci non potuit (descarcationes operantur), itaque causa nuntiata non confirmata manet.
- Emendatum: monitio in primo schemate Romanice brevis est, cum versione Anglica (nota `lang="en"`) in tabula "English"; nota de codificatione Braille ASCII exportationis .BRF.
- Immutatum: nullum `script-src` in CSP et nullum SRI (liblouis/`new Function`, workers et WASM ex jsDelivr; sine retiaculo verificari non possunt); licentiae decisio auctoris manent.

### 11 Octobris 2026 (circuitus 6)
- Additum: bottonem "Print" in pagina magistri, cum stilo impressionis qui solum Braille et textum paragraphi servat; `prefers-reduced-motion` et `prefers-contrast: more` respicit.
- Immutatum: nullum `script-src` in CSP (`unsafe-eval` pro liblouis requireret, workers/WASM ex jsDelivr pro OCR et translatione, sine retiaculo verificari impossibile).

### 11 Octobris 2026
- Correctum: bottones exportationis (.BRF et textus Braille Unicode) nunc directe in schemate principali (gradus 3) visibiles sunt, non in sectione complicata.
- Correctum: campus quaestionis linguae fundum album cum textu levi habebat (contrastus insufficiens); schemata Braille, Audio, Learn et Write nunc titulum gradus primi habent (0 violationes axe-core in 1280 et 360 px, etiam post textum oneratum).
- Immutatum (decisio auctoris): licentiae partium pykakasi/NLLB/liblouis ab auctore clarificandae manent; `new Function` (onerationem liblouis) servatur, pro Braille gradus 2 necessarium.

### 1.3.0 — 2026-10-27
- Novum: exportatio `.brf` magnitudinem paginae eligere sinit (cellulae per lineam 28-42, lineae per paginam 20-28; praedefinitum 40 × 25), in configurationibus memoratum; `.brf` scriptionis Perkins eandem quoque adhibet. In 8 linguas translatum.
- Documentatio: sectiones "Validatio desiderata (non facta)" et "Braille gradus 2 et BRF: condicio"; lineae "Condicio / Sine retiaculo".
