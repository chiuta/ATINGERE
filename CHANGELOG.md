# Jurnal de modificări — ATINGERE

## 1.7.2 — 2026-12-27

- Repară: eroarea vocii oprește redarea, poziții separate braille/audio, text din div/li, fracții
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 1.7.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 1.7.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2026-12-19 — CSP fără 'unsafe-eval' (versiunea rămâne 1.6.5)

- Securitate: `'unsafe-eval'` a fost scos din Content-Security-Policy; `script-src` este acum `'wasm-unsafe-eval' 'self' blob:` plus hash-urile scripturilor inline. Îl cerea doar încărcătorul liblouis (braille grad 2), care construia motorul cu `new Function`; motorul se încarcă acum dintr-un script `blob:`, ca pdf.js. `'wasm-unsafe-eval'` și `blob:` rămân (OCR, traducere, pdf.js, liblouis). Excepția `script-unsafe-eval` din `fff.config.json` a fost eliminată.
- Comportamentul este neschimbat; verificat în Chrome 158 înainte și după, cu rezultate identice și fără încălcări CSP (braille grad 1 și 2, exporturi, audiobook cu voce simulată, TXT/MD/HTML/DOCX/EPUB/PDF, OCR, traducere NLLB, `file://`). Test nou: `tests/csp-no-eval.test.mjs`. Netestat: Firefox, Safari, dispozitive reale.

## 1.6.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 1.6.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 1.6.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 1.6.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 1.6.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 1.5.11 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 1.5.6 — 2026-11-08
Glosar: BRF — «implicit 40 de celule × 25 de rânduri; dimensiunea se poate configura» (în loc de «aici 40 × 25»), în 8 limbi.

## 1.5.3 — 2026-11-03

Destinații «Trimite către…» pentru pașaportul de învățare: adăugate FENARIUM și MENSURA (registrul de aplicații-țintă reinjectat din hub).

## 1.5.2 — 2026-11-03

Pașaport de învățare comun (FFF): „Notează în pașaport”, repetări eșalonate, export/import passport/fff și certificat tipărabil auto-declarat; local, fără server.

## 1.5.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 1.5.1 — 2026-11-02

### Surse actualizate (runda 2, verificat la 2026-11-02)
- Pontes: `pontes.ro/ro/carti/index.php` -> `https://biblioteca.pontes.ro` (adresa „Biblioteca Pontes” din meniul site-ului Pontes).

## 1.5.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 1.4.0 — 2026-10-27 (anterior: 1.3.0)
- Nou, opțional (oprit implicit; fără ele fișierul .BRF/Unicode rămâne identic): **margine stângă** de 0–6 celule goale și **număr de pagină braille** (⠼ + cifre a–j) sus sau jos, în dreapta, la exportul `.BRF`, la textul Unicode și la `.brf`-ul din ecranul de scriere Perkins. Numărul intră în rândurile pe pagină; pe pagină jos, paginile sunt completate cu rânduri goale până la ultimul rând. Se rețin în setări. Conversia braille și tabelele NU s-au atins.
- Texte noi în ro și în cele 7 limbi cu dicționar (en, fr, it, es, pt, de, hu; traduceri automate, neverificate de vorbitori nativi).
- Test nou `tests/brf-margin.test.mjs` (trece): margine 3, numere sus/jos, pagina 10 = `#AJ` / ⠼⠁⠚ (verificat independent pe exportul Unicode), conținut identic, persistență. `tests/brf-layout.test.mjs` trece. `tests/fff-r8.test.mjs` nu rulează în sandbox (axe-core lipsește).
- Nu s-a făcut: grad 2 pentru română (niciun cod standardizat cunoscut; nu se inventează o tabelă), format hârtie / față-verso / margini alternante (programul imprimantei), validare externă (depinde de terți). Grad 2 pentru 10 limbi (liblouis 3.2.0) există din versiuni anterioare; braille grad 2 englez nu s-a atins și nu s-a re-testat cu exemple oficiale UEB.

## 1.3.0 — 2026-10-27 (anterior: 1.2.9)
- Nou: dimensiunea paginii la exportul `.BRF` este configurabilă (celule pe rând 28–42, rânduri pe pagină 20–28; implicit 40 × 25, ca până acum). Alegerea se reține în setări și se aplică și la `.brf`-ul din ecranul de scriere Perkins. Textele noi sunt traduse în cele 8 limbi (traduceri automate, neverificate de vorbitori nativi). Conversia braille, tabelele și lectura tactilă NU s-au schimbat.
- Documentare onestă: „Validare dorită (nefăcută)”: nu există colaborare cu Asociația Nevăzătorilor din România sau cu altă organizație, iar tabelele nu au fost validate de cititori de braille; „Braille grad 2 și BRF: stare”: grad 2 există pentru 10 limbi (liblouis 3.2.0), pentru română nu este implementat (nu se cunoaște un cod standardizat; de verificat).
- „Stare: experimental”; „Offline: complet pentru funcțiile de bază; cere internet pentru datele de limbă OCR, comenzile vocale și traducerea automată” în toate cele 8 README.
- Neimplementat: grad 2 pentru română, setări avansate de embosare (format hârtie, margini, față-verso), validare externă.
