# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 1.6.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** eksperymentalny · **Offline:** w pełni dla podstawowych funkcji; internet jest potrzebny do danych językowych OCR, poleceń głosowych i automatycznego tłumaczenia

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Na żywo / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — zrzut ekranu](screenshot.en.png)

Zamienia dowolną książkę (EPUB, TXT, HTML, DOCX, PDF, BRF, obrazy) w dotykowy brajl dla osób głuchoniewidomych lub w audiobook dla osób niewidomych. Jeden plik HTML, 137 języków i kodów (brajl stopnia 1); funkcje OCR, poleceń głosowych i tłumaczenia wymagają internetu.

**Dowolna książka, jako dotykowy brajl lub jako audiobook — z jednego pliku HTML, bez konta, bez serwera.**

*Jednoplikowa aplikacja internetowa działająca offline, która zamienia książkę w brajl na ekranie dotykowym (wibracje, dla czytelników głuchoniewidomych) lub w audiobook TTS (dla czytelników niewidomych). Ponad 130 języków, na pierwszym miejscu rumuński.*

**Aplikacja na żywo:** obecnie nie ma potwierdzonego publicznego adresu (GitHub Pages nie jest włączone lub adres nie został zweryfikowany podczas audytu). Pobierz `index.html` i otwórz go w przeglądarce; podstawowe funkcje działają offline.

## Dla kogo jest przeznaczona
- **Osoby głuchoniewidome:** książka staje się brajlem na ekranie dotykowym. Każda komórka ma 6 punktów; wypukłe punkty są odczuwalne jako wibracja pod palcem. Są też automatyczne wibracje w rytmie komórek.
- **Osoby niewidome:** książka staje się audiobookiem dzięki syntezie mowy urządzenia, z automatycznym wznawianiem, regulowaną prędkością i wyłącznikiem czasowym.

## Co potrafi
- **Formaty wejściowe:** EPUB, TXT, HTML, DOCX, PDF (z tekstem, offline), teksty BRF/BRL i brajlowskie w Unicode, skanowane pliki PDF oraz obrazy PNG/JPG/WebP (przez OCR).
- **Brajl:** ponad 130 języków; rozszerzony rumuński z własnym kodem. Stopień 1 dla wszystkich, **stopień 2** dla 10 języków (en, fr, de, pt, no, da, hu, ga, cy, ur) przez liblouis.
- **Czytanie dotykowe:** komórka, słowo, akapit, rozdział; dwie sąsiednie komórki; tryb nauki z testami; pisanie na Perkinsie.
- **Narzędzia:** zakładki, wyszukiwanie, powtarzanie akapitu, lokalne streszczenie ekstrakcyjne, strona dla nauczyciela (tekst + brajl, z przyciskiem drukowania i dedykowanym stylem wydruku), zatrzymanie awaryjne (potrząśnięcie, Esc), wysoki kontrast, powiększony tekst, polecenia głosowe (po rumuńsku).
- **Eksport:** `.brf` (brajl ASCII, strony rozdzielone znakiem końca strony, dla drukarek i wyświetlaczy brajlowskich) z **konfigurowalnym rozmiarem strony** (komórek w wierszu 28-42, wierszy na stronie 20-28; domyślnie 40 × 25; wybór jest zapamiętywany) oraz tekst brajlowski w Unicode. Jeszcze niesprawdzone na prawdziwej drukarce ani wyświetlaczu brajlowskim.
- **Katalog:** darmowe źródła książek po rumuńsku i w innych językach oraz źródła książek już istniejących w brajlu.
- **Automatyczne tłumaczenie** na rumuński (opcjonalne, model pobierany jednorazowo, ~700 MB).

## Co wymaga internetu
OCR (dane językowe pobierane są jednorazowo; silnik jest dołączony), polecenia głosowe (usługa przeglądarki) i automatyczne tłumaczenie. Wszystko inne działa offline.

## Ograniczenia — przeczytaj przed poważnym użyciem
(Poniższe ostrzeżenie jest też wyświetlane na pierwszym ekranie aplikacji.)
- Tablice brajlowskie **nie zostały zwalidowane przez rodzimych czytelników brajla**, a aplikacja **nie była testowana na prawdziwych urządzeniach dotykowych** (wibracje, ekran) ani z czytnikami ekranu. Testy automatyczne sprawdzają spójność, a nie to, czy tekst jest poprawny dla czytelnika.
- Dla chińskiego, kantońskiego, japońskiego i koreańskiego brajl jest uzyskiwany w przybliżeniu, z wymowy; niektóre odczytania mogą być błędne.
- Stopień 2 pochodzi z liblouis 3.2.0 (stare tablice). Dla rumuńskiego nie istnieje ustandaryzowany stopień 2; używany jest stopień 1.
- iPhone/iPad nie pozwalają na wibracje z poziomu przeglądarki. Użyj Androida + Chrome lub wyeksportuj `.brf`.
- Polecenia głosowe i OCR zweryfikowano symulacjami, a nie prawdziwym głosem ani skanami przez internet.
- Niezaimplementowano: sprzętowego wyświetlacza brajlowskiego (WebHID), neuronowego głosu offline, aplikacji instalowalnej (PWA).

## Poszukiwana walidacja (niewykonana)
Tablice brajlowskie **nie** zostały zwalidowane przez czytelników brajla, a żadna organizacja nie zwalidowała ani nie poparła aplikacji. **Obecnie nie ma współpracy z Rumuńskim Związkiem Niewidomych (Asociația Nevăzătorilor din România) ani z żadnym innym stowarzyszeniem**; walidacja przez czytelników niewidomych i głuchoniewidomych, nauczycieli brajla oraz takie organizacje jest pożądana i mile widziana (zob. „Zgłaszanie błędów” poniżej). Do tego czasu traktuj wynik jako niezweryfikowany.

## Brajl stopnia 2 i BRF: stan
- Stopień 2 istnieje dla 10 języków (en, fr, de, pt, no, da, hu, ga, cy, ur) przez liblouis 3.2.0; dla wszystkich pozostałych języków, w tym rumuńskiego, aplikacja tworzy stopień 1. Stopień 2 dla rumuńskiego nie jest zaimplementowany: autorowi nie jest znany żaden ustandaryzowany rumuński kod skrótowy (do weryfikacji ze społecznością brajlowską).
- Eksport `.brf`: konfigurowalna liczba komórek w wierszu i wierszy na stronie (zob. wyżej). Od wersji 1.4.0 dostępny jest także opcjonalny **lewy margines** (0-6 pustych komórek) oraz opcjonalny **brajlowski numer strony** (⠼ a po nim cyfry zapisane literami a-j, wyrównany do prawej, na górze lub na dole strony; wlicza się do wierszy na stronie). Obie opcje są domyślnie wyłączone (plik jest wtedy identyczny jak wcześniej) i zapamiętywane w ustawieniach. Rozmiar papieru, układ dwustronny (interpoint), marginesy na oprawę zmieniające się między stronami nieparzystymi a parzystymi oraz drukowane numery stron książki źródłowej nie są obsługiwane przez aplikację; ustaw je w oprogramowaniu drukarki brajlowskiej. Te opcje sprawdzono tylko testami automatycznymi (w tym eksportem Unicode, który dla strony 1 pokazuje ⠼⠁), a nie na prawdziwej drukarce ani wyświetlaczu brajlowskim.

## Zgłaszanie błędów
Jeśli słowo pojawia się z błędnym brajlem, użyj w aplikacji **⋯ → Zgłoś błąd brajla**, a następnie dołącz plik do *Issue*. Najprzydatniejsze jest zgłoszenie od rodzimego czytelnika brajla, z podaniem języka, słowa i poprawnej postaci.

## Prywatność
Aplikacja nie ma własnego serwera, konta, statystyk ani śledzenia; książki pozostają w przeglądarce, a postęp i zakładki są zapisywane lokalnie. **Jednak niektóre funkcje opcjonalne kontaktują się z podmiotami trzecimi:**
- **OCR** (obrazy/skanowany PDF): silnik (`tesseract.js`) jest częścią repozytorium (`vendor/`, ładowany z SRI); przy pierwszym użyciu języka jego dane są pobierane z `raw.githubusercontent.com` (przypięty commit, SHA-256 sprawdzane przed użyciem); ten serwer widzi adres IP, a nie tekst książki.
- **Automatyczne tłumaczenie** (opcjonalne): biblioteka (`transformers.js`) znajduje się w `vendor/`; ONNX Runtime `.wasm` (~22 MB) jest pobierany z dokładnej ścieżki na `cdn.jsdelivr.net` (przypięta wersja, SHA-256 sprawdzane, w przeciwnym razie odrzucane), a model (~700 MB) z `huggingface.co`; tłumaczenie działa lokalnie.
- **Polecenia głosowe**: używają rozpoznawania mowy przeglądarki (`SpeechRecognition`); na przykład w Chrome dźwięk jest wysyłany do usługi głosowej producenta przeglądarki.
- Linki w katalogu książek prowadzą do zewnętrznych stron, tylko po kliknięciu.
Bez tych funkcji aplikacja nie wysyła żadnych żądań sieciowych.

## Licencja
Własny kod: MIT (zob. [LICENSE](LICENSE)). Składniki zewnętrzne (liblouis, pdf.js i inne) mają własne licencje; zob. [NOTICE.md](NOTICE.md). Niektóre wpisy tam są oznaczone jako „do weryfikacji” (tablica kanji wywiedziona z pykakasi, możliwe GPL-3.0; tablice chińskie/kantońskie o niezdokumentowanym źródle; model NLLB-200, CC-BY-NC, pobierany na żądanie) i autor musi je wyjaśnić, zanim licencja MIT zostanie uznana za ostateczną.

**Status licencji (w trakcie rozstrzygania).** Tablica kanji → hiragana (japoński) jest wywiedziona z pykakasi (GPL-3.0), a źródło tablic pinyin (chiński) i jyutping (kantoński) nie jest udokumentowane; ich zgodność z licencją MIT nie została jeszcze rozstrzygnięta i **licencja nie została zmieniona**. Do czasu rozstrzygnięcia te tablice można wyłączyć w Ustawieniach (reszta aplikacji, w tym kana i hangul, nie jest dotknięta). Opcje dla autora: (1) licencjonować cały projekt na GPL-3.0; (2) zastąpić tablice danymi na licencji permisywnej lub z domeny publicznej (np. CC0 / dane wywiedzione z Unicode Unihan z udokumentowanym źródłem); (3) usunąć dotknięte języki.

Audyt: 10.10.2026; runda 2 (11.10.2026): ostrzeżenie o walidacji na pierwszym ekranie; licencja MIT i NOTICE.md pozostają bez zmian (konflikty pykakasi/GPL, liblouis/LGPL i NLLB/CC-BY-NC pozostają do wyjaśnienia przez autora); nie udało się dodać SRI dla skryptów z jsDelivr (brak sieci do obliczenia skrótów).

## Nowe funkcje (v1.1.0)

- **Etykieta przejrzystości** (kliknij `v 1.1.0 · 2026-10-14` w stopce, wspólny zestaw): pokazuje, jakiego lokalnego magazynu używa aplikacja (postęp, zakładki, ustawienia) oraz że podstawowe funkcje nie wysyłają żadnych żądań sieciowych.
- **Kopia zapasowa `.fff.json`** postępu czytania, zakładek i ustawień (eksport/import, opcjonalnie szyfrowana hasłem; same książki nie są uwzględnione).
- **Konwersja na brajl, czytanie dotykowe i audiobook pozostały bez zmian**: w porównaniu z 1.0.0 dodano tylko blok zestawu i wersję. CSP nie została zmodyfikowana (nadal bez `script-src`, z powodów podanych w historii). Nie dodano niczego, co dotyka tablic brajlowskich.
- Nowe teksty są w ro, en, fr, it, es, pt, hu, de; tłumaczenia są generowane maszynowo i nie zostały sprawdzone przez native speakerów.
- Testy: `tests/fff-r8.test.mjs` (sieć zablokowana, 1280 i 360 px, axe 0 naruszeń w nowym oknie dialogowym). Ograniczenie: aplikacja nie była testowana na prawdziwych urządzeniach dotykowych, tak jak dotychczas.

## Historia / Dziennik zmian

### 1.2.7 — 2026-10-22
- Bezpieczeństwo: w czasie działania nie ufa się już żadnemu kodowi z CDN. `tesseract.js` 5.1.1 (z `tesseract.js-core` 5.1.0, kompilacja SIMD) i `transformers.js` 3.8.1 są teraz w `vendor/` (ładowane z tego samego źródła z SRI i buforowane z wyprzedzeniem przez service worker). Dane językowe OCR pochodzą z przypiętego commita `tessdata_fast`, a ONNX Runtime `.wasm` z przypiętej ścieżki npm; oba są weryfikowane SHA-256 przed użyciem (w przeciwnym razie odrzucane). CSP: `cdn.jsdelivr.net` usunięte z `script-src`, `connect-src` ograniczone do dokładnych ścieżek. Do repozytorium dodano ok. 5 MB (zob. `NOTICE.md`).
- OCR wymaga WebAssembly SIMD; z `file://` nie można załadować bibliotek OCR i tłumaczenia (użyj https lub lokalnego serwera).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: cele dotyku i minimalny rozmiar tekstu; cele dotyku/tekst poprawione

### 1.2.5 — 2026-10-22
- Bezpieczeństwo: pełna Content-Security-Policy (`default-src 'none'`; skrypty tylko z haszy i `cdn.jsdelivr.net`; połączenia tylko z `cdn.jsdelivr.net`, `raw.githubusercontent.com` i `huggingface.co`/`hf.co`). `'unsafe-eval'` pozostaje, potrzebne dla liblouis (stopień 2); `blob:` pozostaje, potrzebne dla wbudowanego pdf.js. Zweryfikowano: stopień 2, PDF, OCR i blokowanie niewymienionych hostów.
- Przejrzystość: zadeklarowane hosty zewnętrzne odpowiadają teraz rzeczywistym (brakowało `raw.githubusercontent.com` dla danych językowych OCR i `huggingface.co` dla modelu tłumaczenia).
- Licencje: nowa opcja w Ustawieniach wyłączająca tablice odczytu chińskiego, kantońskiego i japońskiego (kanji) oraz uwaga „Licencje i status prawny” w aplikacji (przetłumaczona na 8 języków). Status: **w trakcie rozstrzygania** przez autora, zob. niżej.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.3 — 2026-10-22
- Dostępność: jeden H1 na ekran (pozostałe tytuły to H2 o tym samym wyglądzie); pole wklejania tekstu ma teraz dostępną nazwę.
- Krok „Zgłoś błąd brajla” nie używa już blokującego okna przeglądarki: otwiera okno dialogowe w aplikacji (przetłumaczone na wszystkie 8 języków).
- Mobilnie: małe podpisy powiększono do co najmniej 12 px; linki na listach źródeł mają większy obszar dotyku.

### 1.2.2 — 2026-10-22
- usunięto zduplikowane angielskie powiadomienie o walidacji, które pojawiało się w rumuńskim interfejsie (rumuńskie powiadomienie mówi już to samo).

### 1.2.1 — 2026-10-22
- Katalog źródeł książek (nazwy, uwagi o cenie i opisy) oraz tytuł strony podążają teraz za językiem interfejsu, zamiast pozostawać po rumuńsku.

### 1.1.1 — 2026-10-18
- Naprawiono: wykrywanie języka nie głosuje już na kataloński przy każdej kropce środkowej „·” (używanej w tytułach, np. Nota Zero); pozostaje tylko geminata „l·l”. Rumuńskie pliki .md zawierające „·” są teraz rozpoznawane jako `ro`.

### 1.1.0 — 2026-10-14
- Nowość: etykieta przejrzystości i kopia zapasowa `.fff.json` (wspólny zestaw). Konwersja na brajl bez zmian.

### 1.0.0 — 2026-10-12
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka).

### 11 października 2026 (runda 7)
- Naprawiono: eksport .BRF/.txt przechwytuje teraz błędy (komunikat „Eksport nie powiódł się” zamiast cichej awarii) i wyłącza przyciski na czas działania, aby nie uruchomiły się dwa pobierania naraz; awarii pobierania nie udało się odtworzyć w Chromium (pobieranie działa), więc zgłoszona przyczyna pozostaje niepotwierdzona.
- Ulepszono: ostrzeżenie na pierwszym ekranie jest krótkie po rumuńsku, z wersją angielską (oznaczoną `lang="en"`) w panelu „English”; uwaga o kodowaniu brajla ASCII w eksporcie .BRF.
- Bez zmian: brak `script-src` w CSP i brak SRI (liblouis/`new Function`, workery i WASM z jsDelivr; nie można ich zweryfikować bez sieci); licencje pozostają decyzją autora.

### 11 października 2026 (runda 6)
- Dodano: przycisk „Drukuj” na stronie dla nauczyciela, ze stylem wydruku zachowującym tylko brajl i tekst akapitu; respektuje `prefers-reduced-motion` i `prefers-contrast: more`.
- Bez zmian: brak `script-src` w CSP (wymagałoby `unsafe-eval` dla liblouis, workerów/WASM z jsDelivr dla OCR i tłumaczenia, czego nie da się zweryfikować bez sieci).

### 11 października 2026
- Naprawiono: przyciski eksportu (.BRF i tekst brajlowski Unicode) są teraz widoczne bezpośrednio na ekranie głównym (krok 3), a nie w zwiniętej sekcji.
- Naprawiono: pole wyszukiwania języka miało białe tło z jasnym tekstem (niewystarczający kontrast); ekrany Brajl, Audio, Nauka i Pisanie mają teraz nagłówek poziomu 1 (0 naruszeń axe-core przy 1280 i 360 px, także po załadowaniu tekstu).
- Bez zmian (decyzja autora): licencje komponentów pykakasi/NLLB/liblouis pozostają do wyjaśnienia; `new Function` (ładowanie liblouis) zostaje, potrzebne dla brajla stopnia 2.

### 1.3.0 — 2026-10-27
- Nowość: eksport `.brf` pozwala wybrać rozmiar strony (komórek w wierszu 28-42, wierszy na stronie 20-28; domyślnie 40 × 25), zapamiętywany w ustawieniach; używa go także `.brf` z pisania na Perkinsie. Przetłumaczono na 8 języków.
- Dokumentacja: sekcje „Poszukiwana walidacja (niewykonana)” i „Brajl stopnia 2 i BRF: stan”; wiersze „Status / Offline”.
