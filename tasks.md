# QuickConnect - Task Listesi

## Faz 1 - Form ve VCF Motoru
- [x] Proje iskeletini oluştur (`index.html`, `style.css` veya Tailwind CDN, `app.js`).
- [x] Mobil öncelikli tek sayfa form arayüzünü hazırla.
- [x] Tüm alanları opsiyonel tanımla (zorunlu validasyon olmasın).
- [x] Alanları ekle: ad, soyad, telefon, e-posta, şirket, unvan.
- [x] Sosyal medya alanlarını ekle: Instagram, LinkedIn, GitHub, X, YouTube, web sitesi.
- [x] "Sadece kullanıcı adı" girildiğinde tam URL oluşturan dönüştürücü fonksiyonları yaz.
- [x] Form verisini standart vCard formatına çeviren `generateVcf()` fonksiyonunu yaz.
- [x] VCF içeriğinde UTF-8/Türkçe karakter desteğini doğrula.
- [x] Üretilen içeriği `.vcf` olarak indiren `downloadVcf()` fonksiyonunu ekle.

## Faz 2 - QR Kod Entegrasyonu
- [x] QR kütüphanesini ekle (`QRCode.js` veya Canvas tabanlı çözüm).
- [x] "QR Kodumu Hazırla" buton aksiyonunu bağla.
- [x] QR içinde taşınacak veri stratejisini belirle (doğrudan VCF metni veya indirme linki).
- [x] VCF üretimi sonrası QR oluşturmayı otomatik tetikle.
- [x] QR önizleme alanını arayüze ekle.
- [x] QR çıktısını PNG olarak indirme özelliği ekle.
- [ ] Mümkünse SVG indirme desteği ekle.

## Faz 3 - UI/UX ve Tailwind İyileştirmeleri
- [x] Arayüzü Tailwind ile modernleştir (kart yapısı, spacing, tipografi).
- [x] Mobil kırılımları optimize et (özellikle iPhone Safari ve Android Chrome).
- [x] Buton/geri bildirim durumlarını ekle (yükleniyor, başarılı, hata).
- [x] Hata metinlerini kullanıcı dostu hale getir.
- [ ] Boş alanlarla üretim akışını test edip beklenen davranışı netleştir.

## Faz 4 - Test, Kalite ve Deploy
- [ ] Manuel test checklist'i hazırla (form, VCF, QR, indirme, mobil).
- [ ] MVP kriter testlerini tamamla:
  - [ ] Ad + soyad ile geçerli `.vcf` üretiliyor.
  - [ ] QR telefon kamerasında rehbere ekleme akışını açıyor.
  - [ ] Uygulama mobilde görsel/işlevsel sorunsuz çalışıyor.
- [ ] Hedef ortama deploy et (Vercel veya GitHub Pages).
- [ ] Canlı ortam smoke test yap ve sonuçları not et.

## Teknik Notlar
- [ ] VCF sürümünü netleştir (`VERSION:3.0` veya `4.0`) ve tek standarda sabitle.
- [x] Sosyal link alanlarını `URL` satırları ile uyumlu üret.
- [ ] Gerekiyorsa `N`, `FN`, `TEL`, `EMAIL`, `ORG`, `TITLE` alanları için fallback kuralı ekle.
