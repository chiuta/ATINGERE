# ATINGERE

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 1.6.3 · **Son güncelleme:** 2026-11-22

**Durum:** deneysel · **Çevrimdışı:** temel özellikler için tam; OCR dil verileri, sesli komutlar ve otomatik çeviri için internet gerekir

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/ATINGERE/

![ATINGERE — ekran görüntüsü](screenshot.en.png)

Her kitabı (EPUB, TXT, HTML, DOCX, PDF, BRF, görseller) sağır-körler için dokunsal Braille'e, görme engelliler için ise sesli kitaba dönüştürür. Tek bir HTML dosyası, 137 dil ve kod (1. derece Braille); OCR, sesli komutlar ve çeviri özellikleri internet gerektirir.

**Her kitap, dokunsal Braille veya sesli kitap olarak — tek bir HTML dosyasından, hesap ve sunucu olmadan.**

*Bir kitabı dokunmatik ekranda Braille'e (titreşim, sağır-kör okurlar için) veya TTS sesli kitaba (görme engelli okurlar için) dönüştüren, tek dosyalı, çevrimdışı çalışan bir web uygulaması. 130'dan fazla dil, öncelik Rumanca.*

**Canlı uygulama:** şu anda doğrulanmış bir herkese açık adres yok (GitHub Pages etkin değil veya adres denetim sırasında doğrulanmadı). `index.html` dosyasını indirip bir tarayıcıda açın; temel özellikler çevrimdışı çalışır.

## Kimler için
- **Sağır-körler:** kitap, dokunmatik ekranda Braille'e dönüşür. Her hücrede 6 nokta vardır; kabartılmış noktalar parmağın altında titreşim olarak hissedilir. Hücrelerin ritmiyle otomatik titreşimler de vardır.
- **Görme engelliler:** kitap, cihazın konuşma sentezi kullanılarak sesli kitaba dönüşür; otomatik devam etme, ayarlanabilir hız ve uyku zamanlayıcısı vardır.

## Ne yapar
- **Girdi biçimleri:** EPUB, TXT, HTML, DOCX, PDF (metinli, çevrimdışı), BRF/BRL ve Unicode Braille metinleri, taranmış PDF'ler ile PNG/JPG/WebP görseller (OCR ile).
- **Braille:** 130'dan fazla dil; kendi koduyla genişletilmiş Rumanca. Hepsi için 1. derece, liblouis aracılığıyla 10 dil için (en, fr, de, pt, no, da, hu, ga, cy, ur) **2. derece**.
- **Dokunsal okuma:** hücre, sözcük, paragraf, bölüm; iki bitişik hücre; testli öğrenme modu; Perkins ile yazma.
- **Araçlar:** yer imleri, arama, paragraf tekrarı, yerel çıkarımsal özet, öğretmen sayfası (metin + Braille, yazdırma düğmesi ve özel yazdırma stiliyle), acil durdurma (sallama, Esc), yüksek kontrast, büyütülmüş metin, sesli komutlar (Rumanca).
- **Dışa aktarma:** **yapılandırılabilir sayfa boyutuyla** `.brf` (ASCII Braille, sayfalar form besleme ile ayrılmış, Braille kabartma yazıcıları ve ekranları için) (satır başına hücre 28-42, sayfa başına satır 20-28; varsayılan 40 × 25; seçim hatırlanır) ve Unicode Braille metni. Gerçek bir kabartma yazıcıda veya ekranda henüz denenmedi.
- **Katalog:** Rumanca ve diğer dillerde ücretsiz kitap kaynakları ile zaten Braille olan kitapların kaynakları.
- Rumancaya **otomatik çeviri** (isteğe bağlı, model bir kez indirilir, ~700 MB).

## İnternet gerektirenler
OCR (dil verileri bir kez indirilir; motor dahildir), sesli komutlar (tarayıcının hizmeti) ve otomatik çeviri. Geri kalan her şey çevrimdışı çalışır.

## Sınırlar — ciddi kullanımdan önce okuyun
(Aşağıdaki uyarı uygulamanın ilk ekranında da gösterilir.)
- Braille tabloları **anadili Braille okuru olanlarca doğrulanmamıştır** ve uygulama **gerçek dokunmatik cihazlarda** (titreşim, ekran) veya ekran okuyucularla **test edilmemiştir**. Otomatik testler tutarlılığı denetler; metnin okur için doğru olup olmadığını denetlemez.
- Çince, Kantonca, Japonca ve Korece için Braille, telaffuzdan yaklaşık olarak elde edilir; bazı okunuşlar yanlış olabilir.
- 2. derece, liblouis 3.2.0'dan gelir (eski tablolar). Rumanca için standartlaştırılmış bir 2. derece yoktur; 1. derece kullanılır.
- iPhone/iPad tarayıcıdan titreşime izin vermez. Android + Chrome kullanın veya `.brf` olarak dışa aktarın.
- Sesli komutlar ve OCR, gerçek ses veya internet üzerinden gerçek taramalarla değil, simülasyonlarla doğrulandı.
- Uygulanmadı: donanım Braille ekranı (WebHID), çevrimdışı sinirsel ses, kurulabilir uygulama (PWA).

## Doğrulama aranıyor (yapılmadı)
Braille tabloları Braille okurlarınca **doğrulanmamıştır** ve hiçbir kuruluş uygulamayı doğrulamamış veya onaylamamıştır. **Şu anda Romanya Körler Derneği (Asociația Nevăzătorilor din România) veya başka bir dernekle işbirliği yoktur**; görme engelli ve sağır-kör okurlar, Braille öğretmenleri ve bu tür kuruluşlar tarafından doğrulama istenmekte ve memnuniyetle karşılanmaktadır (aşağıdaki "Hata bildirimleri" bölümüne bakın). Bu gerçekleşene kadar çıktıyı doğrulanmamış olarak değerlendirin.

## 2. derece Braille ve BRF: durum
- 2. derece, liblouis 3.2.0 aracılığıyla 10 dil için (en, fr, de, pt, no, da, hu, ga, cy, ur) vardır; Rumanca dahil diğer tüm dillerde uygulama 1. derece üretir. Rumanca için 2. derece uygulanmamıştır: yazar standartlaştırılmış bir Rumanca kısaltmalı kod bilmemektedir (Braille topluluğuyla doğrulanacak).
- `.brf` dışa aktarma: yapılandırılabilir satır başına hücre ve sayfa başına satır (yukarıya bakın). 1.4.0'dan beri isteğe bağlı bir **sol kenar boşluğu** (0-6 boş hücre) ve isteğe bağlı bir **Braille sayfa numarası** da vardır (⠼ ve ardından a-j harfleriyle yazılmış rakamlar, sağa hizalı, sayfanın üstünde veya altında; sayfa başına satır sayısının içinde sayılır). Her ikisi de varsayılan olarak kapalıdır (dosya o zaman öncekiyle aynıdır) ve ayarlarda hatırlanır. Kâğıt boyutu, çift taraflı (interpoint) düzen, tek ve çift sayfalar arasında değişen cilt payları ve kaynak kitabın basılı sayfa numaraları uygulama tarafından işlenmez; bunları kabartma yazıcının yazılımında ayarlayın. Bu seçenekler yalnızca otomatik testlerle (1. sayfa için ⠼⠁ gösteren Unicode dışa aktarma dahil) denetlendi; gerçek bir kabartma yazıcıda veya ekranda denetlenmedi.

## Hata bildirimleri
Bir sözcük yanlış Braille ile görünüyorsa uygulamada **⋯ → Braille hatası bildir** seçeneğini kullanın, ardından dosyayı bir *Issue*'ya ekleyin. En yararlı bildirim, dili, sözcüğü ve doğru biçimi içeren, anadili Braille okuru olan birinden gelendir.

## Gizlilik
Uygulamanın kendi sunucusu, hesabı, istatistiği veya izlemesi yoktur; kitaplar tarayıcıda kalır, ilerleme ve yer imleri yerel olarak kaydedilir. **Ancak bazı isteğe bağlı özellikler üçüncü taraflarla iletişim kurar:**
- **OCR** (görseller/taranmış PDF): motor (`tesseract.js`) deponun bir parçasıdır (`vendor/`, SRI ile yüklenir); bir dilin ilk kullanımında verileri `raw.githubusercontent.com` adresinden indirilir (sabitlenmiş commit, kullanımdan önce SHA-256 doğrulanır); bu sunucu IP adresini görür, kitabın metnini görmez.
- **Otomatik çeviri** (isteğe bağlı): kitaplık (`transformers.js`) `vendor/` içindedir; ONNX Runtime `.wasm` (~22 MB) `cdn.jsdelivr.net` üzerindeki kesin bir yoldan indirilir (sabitlenmiş sürüm, SHA-256 doğrulanır, aksi halde reddedilir) ve model (~700 MB) `huggingface.co` adresinden indirilir; çeviri yerel olarak çalışır.
- **Sesli komutlar**: tarayıcının konuşma tanımasını (`SpeechRecognition`) kullanırlar; örneğin Chrome'da ses, tarayıcı sağlayıcısının ses hizmetine gönderilir.
- Kitap kataloğundaki bağlantılar yalnızca tıklandığında harici sitelere götürür.
Bu özellikler olmadan uygulama hiçbir ağ isteği yapmaz.

## Lisans
Kendi kodu: MIT (bkz. [LICENSE](LICENSE)). Üçüncü taraf bileşenlerin (liblouis, pdf.js ve diğerleri) kendi lisansları vardır; bkz. [NOTICE.md](NOTICE.md). Oradaki bazı girdiler "doğrulanacak" olarak işaretlenmiştir (pykakasi'den türetilen kanji tablosu, muhtemelen GPL-3.0; kaynağı belgelenmemiş Çince/Kantonca tablolar; istek üzerine indirilen NLLB-200 modeli, CC-BY-NC) ve MIT lisansı kesin sayılmadan önce yazar tarafından netleştirilmelidir.

**Lisans durumu (çözülmekte).** Kanji → hiragana tablosu (Japonca) pykakasi'den (GPL-3.0) türetilmiştir ve pinyin (Çince) ile jyutping (Kantonca) tablolarının kaynağı belgelenmemiştir; bunların MIT lisansıyla uyumlu olup olmadığı henüz kesinleşmemiştir ve **lisans değiştirilmemiştir**. Çözülene kadar bu tablolar Ayarlar'dan devre dışı bırakılabilir (kana ve hangul dahil uygulamanın geri kalanı etkilenmez). Yazar için seçenekler: (1) tüm projeyi GPL-3.0 ile lisanslamak; (2) tabloları izin verici veya kamu malı verilerle değiştirmek (örn. belgelenmiş kaynaklı CC0 / Unicode Unihan türevi veriler); (3) etkilenen dilleri kaldırmak.

Denetim: 2026-10-10; 2. tur (2026-10-11): ilk ekranda doğrulama uyarısı; MIT lisansı ve NOTICE.md değişmeden korundu (pykakasi/GPL, liblouis/LGPL ve NLLB/CC-BY-NC çakışmalarının yazar tarafından netleştirilmesi gerekiyor); jsDelivr betikleri için SRI eklenemedi (özetleri hesaplamak için ağ yoktu).

## Yeni özellikler (v1.1.0)

- **Şeffaflık etiketi** (alt bilgide `v 1.1.0 · 2026-10-14` öğesine tıklayın, ortak kit): uygulamanın hangi yerel depolamayı kullandığını (ilerleme, yer imleri, ayarlar) ve temel özelliklerin hiçbir ağ isteği yapmadığını gösterir.
- Okuma ilerlemesinin, yer imlerinin ve ayarların **`.fff.json` yedeği** (dışa/içe aktarma, isteğe bağlı olarak parolayla şifreli; kitapların kendisi dahil değildir).
- **Braille dönüşümü, dokunsal okuma ve sesli kitap değişmedi**: 1.0.0 ile karşılaştırıldığında yalnızca kit bloğu ve sürüm eklendi. CSP değiştirilmedi (geçmişteki gerekçelerle `script-src` olmadan kalır). Braille tablolarına dokunan hiçbir şey eklenmedi.
- Yeni metinler ro, en, fr, it, es, pt, hu, de dillerindedir; çeviriler makine tarafından üretilmiştir ve anadili konuşanlarca denetlenmemiştir.
- Testler: `tests/fff-r8.test.mjs` (ağ engellendi, 1280 ve 360 px, yeni iletişim kutusunda axe 0 ihlal). Sınırlama: uygulama daha önce olduğu gibi gerçek dokunmatik cihazlarda test edilmemiştir.

## Geçmiş / Değişiklik günlüğü

### 1.2.7 — 2026-10-22
- Güvenlik: artık çalışma zamanında bir CDN'den hiçbir koda güvenilmiyor. `tesseract.js` 5.1.1 (`tesseract.js-core` 5.1.0, SIMD derlemesi ile) ve `transformers.js` 3.8.1 artık `vendor/` içinde (aynı kökenden SRI ile yüklenir ve service worker tarafından önbelleğe alınır). OCR dil verileri sabitlenmiş bir `tessdata_fast` commit'inden, ONNX Runtime `.wasm` ise sabitlenmiş bir npm yolundan gelir; ikisi de kullanımdan önce SHA-256 ile doğrulanır (aksi halde reddedilir). CSP: `cdn.jsdelivr.net` `script-src` içinden kaldırıldı, `connect-src` kesin yollarla sınırlandı. Depoya yaklaşık 5 MB eklendi (bkz. `NOTICE.md`).
- OCR, WebAssembly SIMD gerektirir; `file://` üzerinden OCR ve çeviri kitaplıkları yüklenemez (https veya yerel bir sunucu kullanın).

### 1.2.6 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri/metin düzeltildi

### 1.2.5 — 2026-10-22
- Güvenlik: eksiksiz Content-Security-Policy (`default-src 'none'`; betikler yalnızca özetlerden ve `cdn.jsdelivr.net` adresinden; bağlantılar yalnızca `cdn.jsdelivr.net`, `raw.githubusercontent.com` ve `huggingface.co`/`hf.co` adreslerine). `'unsafe-eval'` kalıyor, liblouis (2. derece) için gerekli; `blob:` kalıyor, gömülü pdf.js için gerekli. Doğrulandı: 2. derece, PDF, OCR ve listelenmemiş sunucuların engellenmesi.
- Şeffaflık: bildirilen harici sunucular artık gerçek olanlarla eşleşiyor (OCR dil verileri için `raw.githubusercontent.com` ve çeviri modeli için `huggingface.co` eksikti).
- Lisanslar: Çince, Kantonca ve Japonca (kanji) okuma tablolarını devre dışı bırakan yeni bir Ayarlar seçeneği ve uygulamada bir "Lisanslar ve hukuki durum" notu (8 dile çevrildi). Durum: yazar tarafından **çözülmekte**, aşağıya bakın.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking koruması

### 1.2.3 — 2026-10-22
- Erişilebilirlik: ekran başına tek bir H1 (diğer başlıklar aynı görünümle H2); metin yapıştırma alanının artık erişilebilir bir adı var.
- "Braille hatası bildir" adımı artık engelleyici bir tarayıcı istemi kullanmıyor: uygulama içi bir iletişim kutusu açıyor (8 dilin tümüne çevrildi).
- Mobil: küçük açıklamalar en az 12 px'e yükseltildi; kaynak listelerindeki bağlantıların dokunma alanı daha büyük.

### 1.2.2 — 2026-10-22
- Rumanca arayüzün altında gösterilen yinelenen İngilizce doğrulama bildirimi kaldırıldı (Rumanca bildirim zaten aynı şeyi söylüyor).

### 1.2.1 — 2026-10-22
- Kitap kaynakları kataloğu (adlar, fiyat notları ve açıklamalar) ve sayfa başlığı artık Rumanca kalmak yerine arayüz dilini izliyor.

### 1.1.1 — 2026-10-18
- Düzeltildi: dil algılama artık herhangi bir orta nokta "·" için Katalanca oyu vermiyor (başlıklarda kullanılır, örn. Nota Zero); yalnızca ikizleşmiş "l·l" kalıyor. "·" içeren Rumanca .md dosyaları artık `ro` olarak tanınıyor.

### 1.1.0 — 2026-10-14
- Yeni: şeffaflık etiketi ve `.fff.json` yedeği (ortak kit). Braille dönüşümü değişmedi.

### 1.0.0 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösteriliyor (alt bilgi).

### 11 Ekim 2026 (7. tur)
- Düzeltildi: .BRF/.txt dışa aktarma artık hataları yakalıyor (sessiz başarısızlık yerine "Dışa aktarma başarısız" iletisi) ve çalışırken düğmeleri devre dışı bırakıyor, böylece iki indirme aynı anda başlamıyor; bir indirme hatası Chromium'da yeniden üretilemedi (indirmeler çalışıyor), bu nedenle bildirilen neden doğrulanmış değil.
- İyileştirildi: ilk ekrandaki uyarı Rumancada kısa, İngilizce sürümü (`lang="en"` ile işaretli) bir "English" panelinde; .BRF dışa aktarmanın ASCII Braille kodlaması hakkında bir not.
- Değişmedi: CSP'de `script-src` yok ve SRI yok (liblouis/`new Function`, jsDelivr'den işçiler ve WASM; ağ olmadan doğrulanamazlar); lisanslar yazarın kararı olarak kalıyor.

### 11 Ekim 2026 (6. tur)
- Eklendi: öğretmen sayfasında bir "Yazdır" düğmesi ve yalnızca Braille'i ve paragraf metnini tutan bir yazdırma stili; `prefers-reduced-motion` ve `prefers-contrast: more` ayarlarına uyar.
- Değişmedi: CSP'de `script-src` yok (liblouis için `unsafe-eval`, OCR ve çeviri için jsDelivr'den işçiler/WASM gerekirdi; ağ olmadan doğrulanamaz).

### 11 Ekim 2026
- Düzeltildi: dışa aktarma düğmeleri (.BRF ve Unicode Braille metni) artık daraltılmış bir bölümde değil, doğrudan ana ekranda (3. adım) görünüyor.
- Düzeltildi: dil arama alanının arka planı beyaz, metni açık renkti (yetersiz kontrast); Braille, Ses, Öğren ve Yaz ekranlarında artık birinci düzey bir başlık var (1280 ve 360 px'te, bir metin yüklendikten sonra da 0 axe-core ihlali).
- Değişmedi (yazarın kararı): pykakasi/NLLB/liblouis bileşenlerinin lisansları netleştirilecek; `new Function` (liblouis'i yükleme) korunuyor, 2. derece Braille için gerekli.

### 1.3.0 — 2026-10-27
- Yeni: `.brf` dışa aktarma sayfa boyutunu seçmenize olanak tanır (satır başına hücre 28-42, sayfa başına satır 20-28; varsayılan 40 × 25), ayarlarda hatırlanır; Perkins ile yazma `.brf` çıktısı da bunu kullanır. 8 dile çevrildi.
- Belgeler: "Doğrulama aranıyor (yapılmadı)" ve "2. derece Braille ve BRF: durum" bölümleri; "Durum / Çevrimdışı" satırları.
