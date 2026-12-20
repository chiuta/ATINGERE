# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · **Italiano** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versione:** 1.6.5 · **Ultimo aggiornamento:** 2026-12-13

**Stato:** sperimentale · **Offline:** completo per le funzioni di base; richiede Internet per i dati linguistici dell'OCR, i comandi vocali e la traduzione automatica

Lingue dell'interfaccia: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Online / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — schermata](screenshot.it.png)

Converte qualsiasi libro (EPUB, TXT, HTML, DOCX, PDF, BRF, immagini) in braille tattile per le persone sordocieche o in audiolibro per le persone non vedenti. Un unico file HTML, 137 lingue e codici (braille di grado 1); le funzioni OCR, i comandi vocali e la traduzione richiedono Internet.

**Qualsiasi libro, in braille tattile o in audiolibro — da un unico file HTML, senza account, senza server.**

*Applicazione web autonoma e offline che trasforma un libro in braille su touch screen (vibrazione, per i lettori sordociechi) o in audiolibro con sintesi vocale (per i lettori non vedenti). Oltre 130 lingue, prima il romeno.*

**Applicazione online:** al momento non esiste un indirizzo pubblico confermato (GitHub Pages non è attivato oppure l'indirizzo non è stato verificato durante l'audit). Scarica `index.html` e aprilo in un browser; le funzioni di base funzionano offline.

## Per chi è
- **Persone sordocieche:** il libro diventa braille sul touch screen. Ogni cella ha 6 punti; i punti in rilievo si percepiscono come vibrazione sotto il dito. Ci sono anche vibrazioni automatiche, al ritmo delle celle.
- **Persone non vedenti:** il libro diventa un audiolibro con la sintesi vocale del dispositivo, con ripresa automatica, velocità regolabile e timer di spegnimento.

## Che cosa fa
- **Formati di ingresso:** EPUB, TXT, HTML, DOCX, PDF (con testo, offline), BRF/BRL e testi braille Unicode, PDF scansionati e immagini PNG/JPG/WebP (tramite OCR).
- **Braille:** oltre 130 lingue; romeno esteso, con codice proprio. Grado 1 per tutte, **grado 2** per 10 lingue (en, fr, de, pt, no, da, hu, ga, cy, ur) tramite liblouis.
- **Lettura tattile:** cella, parola, paragrafo, capitolo; due celle affiancate; modalità di apprendimento con test; scrittura Perkins.
- **Strumenti:** segnalibri, ricerca, ripetizione del paragrafo, riassunto estrattivo locale, pagina dell'insegnante (testo + braille, con pulsante di stampa e stile di stampa dedicato), arresto di emergenza (scossa, Esc), contrasto elevato, testo ingrandito, comandi vocali (in romeno).
- **Esportazione:** `.brf` (40 × 25) e testo braille Unicode.
- **Catalogo:** fonti gratuite di libri in romeno e in altre lingue, più fonti di libri già in braille.
- **Traduzione automatica** in romeno (facoltativa, modello scaricato una volta, ~700 MB).

## Che cosa richiede Internet
L'OCR (i dati della lingua si scaricano una volta; il motore è incluso), i comandi vocali (il servizio del browser) e la traduzione automatica. Il resto funziona offline.

**L'OCR richiede un download al primo utilizzo.** Il motore OCR è incluso, ma i dati linguistici (tessdata) non sono inclusi nel pacchetto: al primo utilizzo di ogni lingua OCR vengono scaricati da `raw.githubusercontent.com` (commit fissato, SHA-256 verificato) e poi conservati dal browser/service worker. Offline, l'OCR funziona solo per le lingue già scaricate in questo modo; le altre funzioni non ne hanno bisogno.

## Limiti — da leggere prima di un uso serio
(L'avvertenza qui sotto è mostrata anche nella prima schermata dell'applicazione.)
- Le tabelle braille **non sono state validate da lettori madrelingua di braille** e l'applicazione **non è stata testata su dispositivi tattili reali** (vibrazioni, schermo) né con screen reader. I test automatici verificano la coerenza, non che il testo sia corretto per il lettore.
- Per cinese, cantonese, giapponese e coreano il braille è ottenuto in modo approssimativo, dalla pronuncia; alcune letture possono essere errate.
- Il grado 2 proviene da liblouis 3.2.0 (tabelle vecchie). Per il romeno non esiste un grado 2 standardizzato; si usa il grado 1.
- iPhone/iPad non consentono le vibrazioni dal browser. Usa Android + Chrome oppure esporta in `.brf`.
- I comandi vocali e l'OCR sono stati verificati con simulazioni, non con voce o scansioni reali via Internet.
- Non implementato: display braille hardware (WebHID), voce neurale offline, app installabile (PWA).

## Segnalazione di errori
Se una parola compare con un braille errato, usa nell'app **⋯ → Segnala un errore di braille**, poi allega il file a una *Issue*. Il più utile è il rapporto di un lettore madrelingua di braille, con la lingua, la parola e la forma corretta.

## Privacy
L'applicazione non ha un server proprio, account, statistiche né tracciamento; i libri restano nel browser, e i progressi e i segnalibri vengono salvati in locale. **Ma alcune funzioni facoltative contattano terze parti:**
- **OCR** (immagini/PDF scansionato): il motore (`tesseract.js`) fa parte del repository (`vendor/`, caricato con SRI); al primo utilizzo di una lingua i suoi dati vengono scaricati da `raw.githubusercontent.com` (commit fissato, SHA-256 verificato prima dell'uso); quel server vede l'indirizzo IP, non il testo del libro.
- **Traduzione automatica** (facoltativa): la libreria (`transformers.js`) è in `vendor/`; il `.wasm` di ONNX Runtime (~22 MB) viene scaricato da un percorso esatto di `cdn.jsdelivr.net` (versione fissata, SHA-256 verificato, altrimenti rifiutato) e il modello (~700 MB) da `huggingface.co`; la traduzione viene eseguita in locale.
- **Comandi vocali**: usano il riconoscimento vocale del browser (`SpeechRecognition`); in Chrome, ad esempio, l'audio viene inviato al servizio vocale del fornitore del browser.
- I link del catalogo dei libri portano a siti esterni, solo al clic.
Senza queste funzioni, l'applicazione non effettua richieste di rete.

## Licenza
Codice proprio: MIT (vedi [LICENSE](LICENSE)). I componenti di terze parti (liblouis, pdf.js e altri) hanno licenze proprie; vedi [NOTICE.md](NOTICE.md). Alcune voci sono contrassegnate «da verificare» (la tabella dei kanji derivata da pykakasi, possibilmente GPL-3.0; le tabelle cinese/cantonese con fonte non documentata; il modello NLLB-200, CC-BY-NC, scaricato su richiesta) e devono essere chiarite dall'autore prima che la licenza MIT sia considerata definitiva.

**Stato delle licenze (in via di chiarimento).** La tabella kanji → hiragana (giapponese) deriva da pykakasi (GPL-3.0) e la fonte delle tabelle pinyin (cinese) e jyutping (cantonese) non è documentata; la compatibilità con la licenza MIT non è ancora stabilita e **la licenza non è stata modificata**. Nel frattempo queste tabelle si possono disattivare dalle Impostazioni (il resto dell’app, kana e hangul compresi, non è toccato). Opzioni per l’autore: (1) rilasciare l’intero progetto sotto GPL-3.0; (2) sostituire le tabelle con dati permissivi o di pubblico dominio (es. CC0 / derivati da Unicode Unihan, con fonte documentata); (3) rimuovere le lingue interessate.

Audit: 2026-10-10; round 2 (2026-10-11): avviso di validazione nella prima schermata; la licenza MIT e NOTICE.md sono rimasti invariati (i conflitti pykakasi/GPL, liblouis/LGPL e NLLB/CC-BY-NC restano da chiarire da parte dell'autore); non è stato possibile aggiungere SRI per gli script jsDelivr (nessuna rete per calcolare gli hash).

## Novità (v1.1.0)

- 1.2.5 — 2026-10-22: Sicurezza: Content-Security-Policy completa (`default-src 'none'`; script solo con hash e da `cdn.jsdelivr.net`; connessioni solo verso `cdn.jsdelivr.net`, `raw.githubusercontent.com` e `huggingface.co`/`hf.co`). Restano `'unsafe-eval'`, necessario a liblouis (grado 2), e `blob:`, necessario al pdf.js incorporato. Verificato: grado 2, PDF, OCR e blocco degli host non elencati.
  - Trasparenza: gli host esterni dichiarati ora corrispondono a quelli reali (mancavano `raw.githubusercontent.com` per i dati linguistici OCR e `huggingface.co` per il modello di traduzione).
  - Licenze: nuova opzione nelle Impostazioni che disattiva le tabelle di lettura per cinese, cantonese e giapponese (kanji), e una nota «Licenze e stato giuridico» nell’app (tradotta in 8 lingue). Stato: **in via di chiarimento** da parte dell’autore, vedi sotto.
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iterazioni, protezione anti-clickjacking
- **Etichetta di trasparenza** (clic su `v 1.1.0 · 2026-10-14` nel piè di pagina, kit comune): mostra quale archiviazione locale usa l'applicazione (progressi, segnalibri, impostazioni) e che le funzioni di base non effettuano richieste di rete.
- **Copia di sicurezza `.fff.json`** dei progressi di lettura, dei segnalibri e delle impostazioni (esportazione/importazione, facoltativamente cifrata con password; i libri stessi non sono inclusi).
- **La conversione in braille, la lettura tattile e l'audiolibro sono invariati**: rispetto alla 1.0.0 sono stati aggiunti solo il blocco del kit e la versione. La CSP non è stata modificata (resta senza `script-src`, per i motivi indicati nella cronologia). Non è stato aggiunto nulla che tocchi le tabelle braille.
- I nuovi testi sono in ro, en, fr, it, es, pt, hu, de; le traduzioni sono automatiche e non verificate da madrelingua.
- Test: `tests/fff-r8.test.mjs` (rete bloccata, 1280 e 360 px, axe 0 violazioni nella nuova finestra). Limite: l'applicazione non è stata testata su dispositivi tattili reali, come prima.

## Cronologia / Changelog

### 2026-12-19 — CSP senza `'unsafe-eval'`
- Sicurezza: `'unsafe-eval'` è stato rimosso dalla Content-Security-Policy; `script-src` è ora `'wasm-unsafe-eval' 'self' blob:` più gli hash degli script inline. Questo sostituisce le voci precedenti che lo mantenevano per liblouis. Un solo punto lo richiedeva: il caricatore di liblouis (braille di grado 2) costruiva il motore con `new Function`. Il motore (JavaScript puro, senza WebAssembly) viene ora caricato da uno script `blob:`, come il pdf.js incorporato, quindi l'applicazione non trasforma più stringhe in codice. Nient'altro lo richiedeva: pdf.js funziona con `isEvalSupported: false` (invariato) e i moduli WebAssembly (tesseract.js-core per l'OCR, ONNX Runtime per la traduzione) hanno bisogno solo di `'wasm-unsafe-eval'`, che resta, come `blob:` (pdf.js, liblouis, worker OCR).
- Il comportamento è invariato. Verificato in Chrome 158 prima e dopo la modifica, con risultati identici e senza violazioni CSP, errori in console o errori di pagina: braille di grado 1 e 2 (10 lingue, 12 tabelle), lettura tattile, esportazione e importazione `.brf`/Unicode, modalità audiolibro (voce simulata), caricamento di TXT, MD, HTML, DOCX, EPUB e PDF, OCR (inglese e rumeno, immagini e un PDF scansionato), traduzione automatica (NLLB, francese → rumeno), modalità di apprendimento e di scrittura, e grado 2 aperto da `file://`. Come controllo, rimuovere soltanto `'unsafe-eval'`, con il vecchio caricatore, fa fallire il grado 2 con una violazione CSP su `new Function`.
- Nuovo test `tests/csp-no-eval.test.mjs` (offline). `fff.config.json`: l'eccezione `script-unsafe-eval` è stata rimossa.
- Non testato: Firefox, Safari, dispositivi reali, sintesi e riconoscimento vocale reali. I browser che non conoscono `'wasm-unsafe-eval'` (Chrome ed Edge prima della 97, Safari prima della 16) bloccherebbero il WebAssembly di OCR e traduzione; il grado 2 e il resto dell'applicazione non sono interessati.

### 1.2.7 — 2026-10-22
- Sicurezza: a runtime non si carica più alcun codice da una CDN. `tesseract.js` 5.1.1 (con `tesseract.js-core` 5.1.0, build SIMD) e `transformers.js` 3.8.1 sono ora in `vendor/` (caricati dalla stessa origine con SRI e messi in precache dal service worker). I dati di lingua dell'OCR provengono da un commit fissato di `tessdata_fast` e il `.wasm` di ONNX Runtime da un percorso npm fissato; entrambi sono verificati con SHA-256 prima dell'uso (altrimenti rifiutati). CSP: `cdn.jsdelivr.net` rimosso da `script-src`, `connect-src` limitato a percorsi esatti. Circa 5 MB aggiunti al repository (vedi `NOTICE.md`).
- L'OCR richiede WebAssembly SIMD; da `file://` le librerie di OCR e traduzione non possono essere caricate (usa https o un server locale).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: target touch e dimensione minima del testo; target touch/testo corretti

### 1.2.3 — 2026-10-22
- Accessibilità: un solo H1 per schermata (gli altri titoli sono H2 con lo stesso aspetto); il campo per incollare il testo ha ora un nome accessibile.
- Il passaggio «Segnala un errore braille» non usa più un prompt bloccante del browser: si apre una finestra di dialogo nell'app (tradotta nelle 8 lingue).
- Mobile: le didascalie piccole arrivano ad almeno 12 px; i link negli elenchi di fonti hanno un'area di tocco più grande.

### 1.2.2 — 2026-10-22
- rimosso l'avviso di validazione duplicato in inglese mostrato nell'interfaccia rumena (l'avviso in rumeno dice già lo stesso).

### 1.2.1 — 2026-10-22
- Il catalogo delle fonti di libri (nomi, note sui prezzi e descrizioni) e il titolo della pagina seguono ora la lingua dell'interfaccia invece di restare in rumeno.

### 1.1.1 — 2026-10-18
- Corretto: il rilevamento della lingua non vota più catalano per ogni punto mediano «·» (usato nei titoli, ad es. Nota Zero); resta solo la geminata «l·l». I file .md romeni con «·» sono ora riconosciuti come `ro`.

### 1.1.0 — 2026-10-14
- Nuovo: etichetta di trasparenza e copia di sicurezza `.fff.json` (kit comune). Conversione braille invariata.

### 1.0.0 — 2026-10-12
- La versione e la data dell'ultimo aggiornamento sono mostrate nell'app (piè di pagina).

### 11 ottobre 2026 (round 7)
- Corretto: l'esportazione .BRF/.txt ora intercetta gli errori (messaggio «Esportazione non riuscita» invece di un fallimento silenzioso) e disattiva i pulsanti mentre è in corso, per non avviare due download insieme; un fallimento del download non è stato riproducibile in Chromium (i download funzionano), quindi la causa segnalata resta non confermata.
- Migliorato: l'avviso della prima schermata è breve in romeno, con la versione inglese (marcata `lang="en"`) in un pannello «English»; nota sulla codifica ASCII braille dell'esportazione .BRF.
- Invariato: nessun `script-src` nella CSP e nessun SRI (liblouis/`new Function`, worker e WASM da jsDelivr; non verificabili senza rete); le licenze restano una decisione dell'autore.

### 11 ottobre 2026 (round 6)
- Aggiunto: pulsante «Stampa» nella pagina dell'insegnante, con uno stile di stampa che conserva solo il braille e il testo del paragrafo; rispetta `prefers-reduced-motion` e `prefers-contrast: more`.
- Invariato: nessun `script-src` nella CSP (servirebbe `unsafe-eval` per liblouis, worker/WASM da jsDelivr per OCR e traduzione, impossibile da verificare senza rete).

### 11 ottobre 2026
- Corretto: i pulsanti di esportazione (.BRF e testo braille Unicode) sono ora visibili direttamente nella schermata principale (passaggio 3), non in una sezione compressa.
- Corretto: il campo di ricerca della lingua aveva sfondo bianco con testo chiaro (contrasto insufficiente); le schermate Braille, Audio, Impara e Scrivi hanno ora un titolo di livello 1 (0 violazioni axe-core a 1280 e 360 px, anche dopo il caricamento di un testo).
- Invariato (decisione dell'autore): le licenze dei componenti pykakasi/NLLB/liblouis restano da chiarire; `new Function` (caricamento di liblouis) è mantenuto, necessario per il braille di grado 2.
