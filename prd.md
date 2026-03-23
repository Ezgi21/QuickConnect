# 📱 QuickConnect: VCF & QR Generator - PRD

## 1. Ürün Vizyonu (Vision)
Fiziksel kartvizitlerin yerini alacak, hızlı, kullanıcı dostu ve esnek bir dijital kartvizit oluşturma platformu. Kullanıcıların bilgilerini hiçbir zorunluluk olmadan girmesini, bir .vcf (rehber) dosyası oluşturmasını ve bu dosyayı bir QR kod aracılığıyla paylaşmasını sağlar.

---

## 2. Kullanıcı Hikayesi (User Journey)
1. **Giriş:** Kullanıcı web uygulamasına girer.
2. **Form Doldurma:** Ad, soyad, telefon ve sosyal medya linklerini (isteğe bağlı) doldurur.
3. **Oluşturma:** "QR Kodumu Hazırla" butonuna tıklar.
4. **Paylaşım:** Oluşan QR kodu karşısındaki kişiye okutur veya telefonuna indirir.
5. **Sonuç:** Karşı taraf kodu okuttuğunda rehbere ekleme penceresi açılır.

---

## 3. Temel Özellikler (Core Features)

### 🛠 Esnek Veri Girişi
* **Opsiyonel Alanlar:** Hiçbir alan zorunlu tutulmayacaktır.
* **Geniş Sosyal Medya Desteği:** Instagram, LinkedIn, GitHub, X (Twitter), YouTube vb.
* **Dinamik Linkleme:** Sadece kullanıcı adı girildiğinde sistem otomatik olarak tam URL oluşturur.

### 📁 VCF Motoru
* Standart vCard formatında veri dizebilme.
* UTF-8 desteği (Türkçe karakterlerin bozulmaması için).

### 🔳 QR Kod Entegrasyonu
* VCF dosyasının içeriğini veya indirme linkini barındıran QR kod üretimi.
* QR kodun PNG/SVG formatında indirilebilmesi.

---

## 4. Teknik Gereksinimler (The Stack)

| Katman | Teknoloji | Görevi |
| :--- | :--- | :--- |
| **Frontend** | HTML5 & Tailwind CSS | Arayüz tasarımı ve mobil uyumluluk. |
| **Logic (Mantık)** | Vanilla JavaScript | Form verilerini işleme ve VCF formatına sokma. |
| **QR Library** | QRCode.js veya Canvas | QR kod üretimi. |
| **Hosting** | Vercel / GitHub Pages | Uygulamanın internette yayına alınması. |

---

## 5. Başarı Kriterleri (MVP)
- [ ] Kullanıcı adı ve soyadı girildiğinde geçerli bir .vcf dosyası üretilmeli.
- [ ] Üretilen QR kod, telefon kameraları tarafından rehber verisi olarak tanınmalı.
- [ ] Uygulama mobil cihazlarda (safari/chrome) kusursuz görünmeli.

---

## 6. Geliştirme Takvimi (Roadmap)
- **Faz 1:** Form yapısının ve VCF oluşturma fonksiyonunun yazılması.
- **Faz 2:** QR kod kütüphanesinin projeye dahil edilmesi.
- **Faz 3:** Tasarımın Tailwind CSS ile modern hale getirilmesi.
- **Faz 4:** Canlıya alma (Deploy) ve testler.

---
*Hazırlayan: Şükran Ezgi* *Tarih: Mart 2026*
