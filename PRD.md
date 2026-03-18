# Product Requirements Document (PRD)
## Omer Sukru Varol - Profesyonel Portfolio Web Sitesi

**Versiyon:** 2.0
**Tarih:** 2026-03-16
**Hazırlayan:** Product Owner
**Domain:** omersukruvarol.com

---

## 1. Vizyon ve Amac

**Mevcut Durum:** omersukruvarol.com su anda kozmik/yildizli temalı, asiri animasyonlu ve profesyonel olmayan bir gorunume sahiptir. Bu site ciddi bir muhendis/yazilimci imaji vermemektedir.

**Hedef:** Omer Sukru Varol'un mekatronik muhendisi, R&D engineer ve AI/yazilim gelistirici kimligini yansitan, **profesyonel, ciddi ve minimal** bir portfolio sitesi olusturmak. Site, isverenlerin ve teknik recruiterlarin Omer'i hizlica degerlendirmesini ve iletisime gecmesini saglayacaktir.

**Tasarim Ilkeleri:**
- Minimal ve temiz tasarim (kozmik/yildizli tema KESINLIKLE kullanilmayacak)
- Profesyonel renk paleti (koyu tonlar, beyaz, aksan rengi)
- Olculu ve amacli animasyonlar (asiri efekt yok)
- Icerik oncelikli yaklasim (gorselden once bilgi)

**Hedef Kitle:**
- Isverenler (hiring managers) - ozellikle R&D, AI/ML ve endustri yazilimi alanlarinda
- Teknik recruiterlar
- Potansiyel is ortaklari ve collaboratorlar

---

## 2. Profil Ozeti

| Alan | Deger |
|------|-------|
| **Ad Soyad** | Omer Sukru Varol |
| **Unvan** | Mechatronics Engineer / R&D - Industrial Software & AI |
| **Lokasyon** | Istanbul, Turkey |
| **E-posta** | omersukruvarol@gmail.com |
| **Telefon** | +90 501 351 9882 |
| **LinkedIn** | omersukruvarol |
| **GitHub** | omersukruvarol |
| **Egitim** | BSc. Mechatronics Engineering - Istanbul Bilgi University (2018-2023) |
| **Diller** | Turkce (Native), Ingilizce (B2+), Almanca (A1) |

---

## 3. Kapsam

### 3.1 Zorunlu Ozellikler (Must Have)
- Tek sayfa (Single Page Application) portfolio sitesi
- TR/EN dil destegi (i18n) - zorunlu
- Responsive tasarim (mobil, tablet, masaustu)
- 7 ana bolum: Hero, About, Experience, Projects, Skills, Education, Contact
- Profesyonel, minimal ve ciddi UI/UX (mevcut kozmik temanin tam tersi)

### 3.2 Olmasi Iyi Olan Ozellikler (Nice to Have)
- Karanlik/aydinlik tema destegi (dark/light mode)
- Olculu sayfa ici animasyonlar (scroll-triggered, subtle)
- SEO optimizasyonu (meta tags, Open Graph, structured data)
- Performans optimizasyonu (Lighthouse skoru 90+)

---

## 4. Site Bolumleri ve Gereksinimleri

### 4.1 Hero Bolumu
**Amac:** Ziyaretcinin dikkatini cekmek, Omer'in kimligini ve pozisyonunu aninda iletmek.

**Icerik:**
- Ad: "Omer Sukru Varol"
- Unvan: "Mechatronics Engineer | R&D - Industrial Software & AI"
- Kisa tanitim: Endustriyel yazilim, AI ve gomulu sistemler alaninda deneyimli muhendis
- CTA butonlari: "CV Indir" (PDF) ve "Iletisim" (contact bolumune scroll)
- Sosyal medya linkleri: GitHub (omersukruvarol), LinkedIn (omersukruvarol)
- E-posta ikonu: omersukruvarol@gmail.com

**Kabul Kriterleri:**
- [ ] Hero bolumu sayfa acildiginda tam ekran (100vh) goruntulenmelidir
- [ ] "Omer Sukru Varol" adi buyuk ve belirgin tipografiyle gosterilmelidir
- [ ] Unvan animasyonlu typing efekti ile gosterilebilir (opsiyonel, subtle)
- [ ] CTA butonlari acikca gorunur ve tiklanabilir olmalidir
- [ ] GitHub ve LinkedIn ikonlari dogru profil URL'lerine yonlendirmelidir
- [ ] TR/EN dilinde tum metinler degismelidir
- [ ] Arka plan minimal olmali, kozmik/yildizli tema KULLANILMAMALIDIR

### 4.2 About (Hakkimda) Bolumu
**Amac:** Omer'in profesyonel kimligini ve kariyer odagini ozetlemek.

**Icerik:**
- Profesyonel tanitim metni (2-3 paragraf):
  - Mekatronik muhendisi olarak teknik altyapi
  - R&D engineer olarak endustriyel yazilim ve AI deneyimi
  - Akustik rezonans, computer vision, edge AI, IoT alanlarina ilgi
- Temel bilgiler: Istanbul, ~3 yil profesyonel deneyim (2023'ten beri FarmaKod)
- Kariyer odagi: Endustriyel AI/ML, kalite kontrol otomasyonu, gomulu sistemler

**Kabul Kriterleri:**
- [ ] Metin profesyonel ve ozlu olmalidir (gereksiz uzun olmamali)
- [ ] TR/EN dilinde tum metinler degismelidir
- [ ] Responsive tasarimda duzgun gorunmelidir

### 4.3 Experience (Deneyim) Bolumu
**Amac:** Omer'in profesyonel is deneyimlerini kronolojik sirayla sergilemek.

**Icerik (3 deneyim):**

1. **FarmaKod - R&D Engineer** (2023 - Devam Ediyor)
   - Acoustic Resonance Quality Control: PyTorch ile ses sinyali analizi, <150ms latency, 95%+ accuracy
   - Computer Vision & Edge AI: YOLO + Jetson Nano/RPi ile gercek zamanli goruntu isleme
   - GCP Cloud Migration: Cloud Run, Cloud SQL, Cloud Storage ile altyapi modernizasyonu
   - Industrial IoT: Sensor veri toplama, izleme ve analiz sistemleri
   - Kullanilan teknolojiler: Python, PyTorch, YOLO, OpenCV, GCP, Docker, Jetson Nano, RPi

2. **Turali Group - Backend Developer Intern** (2022)
   - C# .NET backend gelistirme
   - MSSQL veritabani yonetimi
   - Kullanilan teknolojiler: C#, .NET, MSSQL

3. **SFS Software - Full Stack Developer Intern** (2021 - 2022)
   - HTML/CSS/JS ile frontend gelistirme
   - C# .NET ile backend gelistirme
   - Kullanilan teknolojiler: HTML, CSS, JavaScript, C#, .NET

**Kabul Kriterleri:**
- [ ] Deneyimler ters kronolojik sirada (FarmaKod en ustte)
- [ ] Her deneyim karti: pozisyon, sirket, tarih araligi, sorumluluk maddeleri, teknoloji etiketleri
- [ ] FarmaKod deneyimi "Devam Ediyor" / "Present" olarak isaretlenmeli
- [ ] Tarihler TR'de "2023 - Devam Ediyor", EN'de "2023 - Present" formati
- [ ] TR/EN dilinde tum metinler degismelidir

### 4.4 Projects (Projeler) Bolumu
**Amac:** Omer'in tamamladigi onemli projeleri vitrin olarak sergilemek.

**Icerik (4 proje):**

1. **EmojiTalks - AI-Powered Language Learning iOS App** (2025)
   - Aciklama: Yapay zeka destekli dil ogrenme uygulamasi
   - Teknolojiler: Flutter, Firebase, Claude API
   - Linkler: App Store / GitHub (varsa)

2. **Acoustic Resonance Quality Control System** (2023)
   - Aciklama: Endustriyel urunler icin ses sinyali tabanli kalite kontrol sistemi
   - Ozellikler: <150ms latency, 95%+ accuracy
   - Teknolojiler: Python, PyTorch, sinyal isleme (FFT, STFT)

3. **Radiation Detection Device** (2023)
   - Aciklama: ESP32 tabanli radyasyon olcum cihazi
   - Teknolojiler: ESP32, Geiger counter, gomulu yazilim

4. **Absolute Localization Algorithm** (2023)
   - Aciklama: GPS/IMU sensor fuzyon ile mutlak konumlama algoritmasi
   - Teknolojiler: Kalman filtering, sensor fusion, GPS, IMU

**Kabul Kriterleri:**
- [ ] Her proje karti: baslik, yil, aciklama, teknoloji etiketleri icermelidir
- [ ] Proje gorseli/placeholder mevcut olmalidir
- [ ] GitHub ve demo linkleri (varsa) yeni sekmede acilmalidir
- [ ] Proje kartlari grid duzende (masaustunde 2 sutun, mobilde 1 sutun)
- [ ] TR/EN dilinde proje aciklamalari degismelidir

### 4.5 Skills (Yetenekler) Bolumu
**Amac:** Omer'in teknik yetkinliklerini kategorilere ayrilmis sekilde gostermek.

**Icerik (7 kategori):**

1. **AI / ML:** PyTorch, TensorFlow, YOLO, OpenCV, Claude API
2. **Programlama:** Python, C/C++, Swift, Flutter, C#, Java, MATLAB
3. **Cloud & DevOps:** GCP (Cloud Run, SQL, Storage), Docker, Git, Linux, CI/CD
4. **Gomulu Sistemler (Embedded):** IEPE, Raspberry Pi, Arduino, ESP32, Jetson Nano
5. **Sinyal Isleme:** FFT, STFT, Digital Filtering
6. **Mobil Gelistirme:** Swift, SwiftUI, Flutter, Firebase
7. **Veritabani:** MSSQL, PostgreSQL, Firebase Firestore

**Kabul Kriterleri:**
- [ ] Yetenekler 7 kategoride gruplanmis olmalidir
- [ ] Her teknoloji icin ikon/logo kullanilmalidir (mumkun olan yerlerde)
- [ ] Responsive grid duzeninde gosterilmelidir
- [ ] TR/EN dilinde kategori basliklari degismelidir (orn: "Embedded Systems" / "Gomulu Sistemler")

### 4.6 Education (Egitim) Bolumu
**Amac:** Omer'in akademik gecmisini ve dil yetkinliklerini gostermek.

**Icerik:**

**Universite:**
- Istanbul Bilgi University
- BSc. Mechatronics Engineering
- 2018 - 2023

**Dil Yetkinlikleri:**
- Turkce: Anadil (Native)
- Ingilizce: B2+ (Upper Intermediate)
- Almanca: A1 (Baslangic / Beginner)

**Kabul Kriterleri:**
- [ ] Universite bilgisi: logo (varsa), isim, bolum, tarih araligi
- [ ] Dil yetkinlikleri seviye gostergesi ile gosterilmeli (progress bar veya badge)
- [ ] TR/EN dilinde tum metinler degismelidir

### 4.7 Contact (Iletisim) Bolumu
**Amac:** Isveren ve recruiterlarin Omer ile kolayca iletisime gecmesini saglamak.

**Icerik:**
- Iletisim formu: Ad, E-posta, Konu, Mesaj alanlari
- E-posta: omersukruvarol@gmail.com
- Telefon: +90 501 351 9882 (opsiyonel, gorunurluk tercihe bagli)
- Sosyal medya: GitHub, LinkedIn
- Lokasyon: Istanbul, Turkey

**Kabul Kriterleri:**
- [ ] Form alanlari validasyonu: Ad (zorunlu), E-posta (zorunlu, format kontrolu), Mesaj (zorunlu)
- [ ] Form gonderimi sonrasi basari/hata mesaji gosterilmeli
- [ ] E-posta adresi tiklanabilir (mailto:) olmali
- [ ] TR/EN dilinde form etiketleri, placeholder ve mesajlar degismelidir

---

## 5. Teknik Olmayan Gereksinimler

### 5.1 Dil Destegi (i18n) - ZORUNLU
- Turkce (TR) ve Ingilizce (EN) tam dil destegi
- Dil degistirme butonu header/navbar uzerinde her zaman erisilebilir olmali
- Varsayilan dil: Turkce
- Dil tercihi tarayici localStorage'da saklanmali
- Tum bolum basliklari, icerik metinleri, form etiketleri, buton metinleri ve placeholder'lar iki dilde olmali

### 5.2 Responsive Tasarim
- Mobil: 320px - 768px
- Tablet: 768px - 1024px
- Masaustu: 1024px+
- Tum bolumlerde mobil oncelikli (mobile-first) yaklasim

### 5.3 Navigasyon
- Sticky/fixed header ile sayfa ici navigasyon
- Smooth scroll ile bolumler arasi gecis
- Mobilde hamburger menu
- Aktif bolum navigasyonda vurgulanmali
- Navigasyon ogeleri: Hero (Ana Sayfa), Hakkimda, Deneyim, Projeler, Yetenekler, Egitim, Iletisim

### 5.4 Performans
- Sayfa yukleme suresi < 3 saniye
- Gorseller optimize edilmis (lazy loading, WebP formati)
- Minimum bundle boyutu
- Font optimizasyonu (font-display: swap)

### 5.5 Erisebilirlik (Accessibility)
- Semantik HTML kullanimi
- Yeterli renk kontrasti (WCAG 2.1 AA)
- Klavye ile gezinme destegi
- Alt text tum gorsellerde
- ARIA etiketleri anlamli olmali

### 5.6 Tasarim Yonergeleri
- **YAPILMAMASI GEREKENLER:**
  - Kozmik/yildizli/uzay temasi
  - Asiri animasyonlar ve parlak efektler
  - Neon renkler veya cok renkli palette
  - Matrix-tarzi veya hacker-tarzi gorunumler
- **YAPILMASI GEREKENLER:**
  - Temiz, minimal ve profesyonel tasarim
  - Tutarli tipografi hiyerarsisi
  - Yeterli bosluk (whitespace) kullanimi
  - Profesyonel renk paleti (orn: koyu gri/lacivert + beyaz + tek aksan rengi)
  - Icerik odakli layout

---

## 6. Kullanici Hikayeleri (User Stories)

### Epic 1: Site Gezinme ve Dil Destegi

**US-1.1:** Dil Degistirme
*Bir ziyaretci olarak, site dilini TR/EN arasinda degistirebilmek istiyorum, boylece icerigi tercih ettigim dilde gorebilirim.*
- Oncelik: Yuksek (Zorunlu)
- Kabul Kriterleri:
  - Header'da dil degistirme butonu/toggle var
  - Tiklandiginda tum sayfa icerigi (basliklar, metinler, butonlar, form etiketleri) aninda degisiyor
  - Secim localStorage'da saklanip sayfa yenilendiginde korunuyor
  - Varsayilan dil Turkce

**US-1.2:** Sayfa Ici Navigasyon
*Bir ziyaretci olarak, navigasyon menusu ile istedigim bolume hizlica gidebilmek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - Navbar'da 7 bolum linki mevcut
  - Tiklandiginda ilgili bolume smooth scroll ile gidiyor
  - Scroll pozisyonuna gore aktif bolum navbar'da vurgulaniyor
  - Header sayfa scroll edildiginde sabit kaliyor (sticky)

**US-1.3:** Mobil Navigasyon
*Bir mobil kullanici olarak, hamburger menu ile siteyi rahatca gezebilmek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - 768px alti ekranlarda hamburger menu ikonu gorunuyor
  - Menu tiklandiginda aciliyor, bir link secildiginde kapaniyor
  - Menu acikken arka plan karariyor (overlay)

### Epic 2: Ilk Izlenim ve Tanitim

**US-2.1:** Hero Bolumu
*Bir isveren olarak, siteye girdigimde Omer'in adini, muhendislik unvanini ve ne yaptigini aninda gormek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - "Omer Sukru Varol" adi belirgin tipografiyle gorunur
  - "Mechatronics Engineer | R&D - Industrial Software & AI" unvani gorunur
  - CTA butonlari ("CV Indir", "Iletisim") acikca gorunur
  - Profesyonel ve minimal gorunum

**US-2.2:** CV Indirme
*Bir recruiter olarak, Omer'in CV'sini tek tikla indirebilmek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - "CV Indir" / "Download CV" butonu tiklandiginda PDF CV indiriliyor
  - Aktif dile gore TR veya EN CV indirilebilir (opsiyonel, tek CV de kabul edilir)

**US-2.3:** Sosyal Medya Erisimi
*Bir recruiter olarak, Omer'in GitHub ve LinkedIn profillerine hemen erisebilmek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - GitHub ikonu tiklandiginda github.com/omersukruvarol yeni sekmede aciliyor
  - LinkedIn ikonu tiklandiginda linkedin.com/in/omersukruvarol yeni sekmede aciliyor

**US-2.4:** Hakkimda Bilgisi
*Bir isveren olarak, Omer'in kendini tanittigi bolumu okuyarak uygun bir aday olup olmadigini hizlica anlamak istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - 2-3 paragraflik profesyonel tanitim metni gorunur
  - Istanbul lokasyonu, mekatronik muhendisi ve R&D odagi net bir sekilde belirtilmis
  - TR/EN versiyonlari anlam olarak tutarli

### Epic 3: Profesyonel Gecmis

**US-3.1:** Is Deneyimlerini Goruntuleme
*Bir recruiter olarak, Omer'in is deneyimlerini pozisyon, sirket ve sorumluluk detaylariyla gorebilmek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - 3 deneyim ters kronolojik sirada listeleniyor (FarmaKod, Turali, SFS)
  - Her kart: pozisyon unvani, sirket adi, tarih araligi, sorumluluk maddeleri, teknoloji etiketleri
  - FarmaKod "2023 - Devam Ediyor" / "2023 - Present" olarak isretlenmis
  - FarmaKod deneyimi en detayli sekilde (4 alt baslik) gosterilmis

**US-3.2:** Egitim Gecmisi
*Bir isveren olarak, Omer'in egitim gecmisini ve dil yetkinliklerini gorebilmek istiyorum.*
- Oncelik: Orta
- Kabul Kriterleri:
  - Istanbul Bilgi University - BSc. Mechatronics Engineering (2018-2023) gorunur
  - Dil yetkinlikleri (TR Native, EN B2+, DE A1) seviye gostergesiyle listelenmis

### Epic 4: Teknik Yetkinlikler

**US-4.1:** Projeleri Inceleme
*Bir teknik recruiter olarak, Omer'in tamamladigi projeleri inceleyerek teknik derinligini ve cesitliligini degerlendirmek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - 4 proje karti gorunur (EmojiTalks, Acoustic QC, Radiation Detection, Localization)
  - Her kart: baslik, yil, aciklama, teknoloji etiketleri
  - GitHub/demo linkleri varsa yeni sekmede aciliyor
  - Kartlar grid duzende, responsive

**US-4.2:** Teknik Yetenek Degerlendirmesi
*Bir isveren olarak, Omer'in hangi teknolojilere hakim oldugunu kategorilere ayrilmis sekilde gormek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - 7 kategori gorunur: AI/ML, Programlama, Cloud/DevOps, Embedded, Sinyal Isleme, Mobil, Veritabani
  - Her kategoride ilgili teknolojiler ikonlarla listelenmis
  - Responsive grid duzeni

### Epic 5: Iletisim

**US-5.1:** Iletisim Formu
*Bir isveren olarak, Omer'e dogrudan site uzerinden mesaj gonderebilmek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - Ad, E-posta, Konu, Mesaj alanlari mevcut
  - Zorunlu alan validasyonu calisiyor
  - E-posta formati kontrolu calisiyor
  - Gonderim sonrasi basari/hata bildirimi gorunuyor

**US-5.2:** Dogrudan Iletisim Bilgileri
*Bir recruiter olarak, Omer'in e-posta ve LinkedIn bilgisine hizlica erisebilmek istiyorum.*
- Oncelik: Yuksek
- Kabul Kriterleri:
  - E-posta (omersukruvarol@gmail.com) tiklanabilir mailto: linki olarak gorunur
  - GitHub ve LinkedIn ikonlari/linkleri contact bolumunde de mevcut
  - Istanbul, Turkey lokasyonu gorunur

---

## 7. Onceliklendirme (MoSCoW)

| Oncelik | Ozellik |
|---------|---------|
| **Must** | 7 ana bolum (Hero, About, Experience, Projects, Skills, Education, Contact) |
| **Must** | TR/EN dil destegi (i18n) |
| **Must** | Responsive tasarim (mobil-first) |
| **Must** | Sticky navigasyon + smooth scroll |
| **Must** | CV indirme (PDF) |
| **Must** | Profesyonel, minimal tasarim (kozmik tema DEGIL) |
| **Should** | Dark/Light mode toggle |
| **Should** | Subtle scroll animasyonlari (fade-in, slide-up) |
| **Should** | SEO optimizasyonu (meta tags, OG, structured data) |
| **Should** | Favicon ve branding |
| **Could** | Proje filtreleme (kategoriye gore) |
| **Could** | Typing animation (Hero unvan) |
| **Won't (v1)** | Blog bolumu |
| **Won't (v1)** | CMS / admin paneli |
| **Won't (v1)** | Backend API (statik site yeterli) |

---

## 8. Basari Metrikleri

- Lighthouse Performance skoru >= 90
- Lighthouse Accessibility skoru >= 90
- Lighthouse SEO skoru >= 90
- Sayfa yukleme suresi < 3 saniye (3G dahil)
- Tum 7 bolumde TR/EN icerik eksiksiz
- Tum cihaz boyutlarinda (320px - 1920px) gorsel bozulma yok
- Tum CTA butonlari ve linkler dogru calisiyor
- Form validasyonu dogru calisiyor

---

## 9. Icerik Verileri (Content Data)

Asagidaki veriler i18n dosyalarina ve component'lere aktarilacak referans verilerdir:

### Kisisel Bilgiler
```
ad: Omer Sukru Varol
unvan_tr: Mekatronik Muhendisi | Ar-Ge - Endustriyel Yazilim & Yapay Zeka
unvan_en: Mechatronics Engineer | R&D - Industrial Software & AI
lokasyon: Istanbul, Turkey
email: omersukruvarol@gmail.com
telefon: +90 501 351 9882
github: omersukruvarol
linkedin: omersukruvarol
```

### Deneyimler
```
1. FarmaKod | R&D Engineer | 2023 - Present
   - Acoustic Resonance QC (PyTorch, <150ms, 95%+ acc)
   - Computer Vision & Edge AI (YOLO, Jetson Nano, RPi)
   - GCP Cloud Migration (Cloud Run, SQL, Storage)
   - Industrial IoT (sensor data, monitoring)

2. Turali Group | Backend Developer Intern | 2022
   - C# .NET, MSSQL

3. SFS Software | Full Stack Developer Intern | 2021-2022
   - HTML/CSS/JS, C# .NET
```

### Projeler
```
1. EmojiTalks | 2025 | Flutter, Firebase, Claude API
2. Acoustic Resonance QC System | 2023 | PyTorch, FFT, STFT
3. Radiation Detection Device | 2023 | ESP32, Geiger counter
4. Absolute Localization Algorithm | 2023 | Kalman filtering, GPS, IMU
```

### Yetenekler
```
AI/ML: PyTorch, TensorFlow, YOLO, OpenCV, Claude API
Programming: Python, C/C++, Swift, Flutter, C#, Java, MATLAB
Cloud/DevOps: GCP (Cloud Run, SQL, Storage), Docker, Git, Linux, CI/CD
Embedded: IEPE, RPi, Arduino, ESP32, Jetson Nano
Signal Processing: FFT, STFT, Digital Filtering
Mobile: Swift, SwiftUI, Flutter, Firebase
Database: MSSQL, PostgreSQL, Firebase Firestore
```

### Egitim
```
Istanbul Bilgi University | BSc. Mechatronics Engineering | 2018-2023
Diller: Turkce (Native), Ingilizce (B2+), Almanca (A1)
```

---

## 10. Teknik Oneriler (Development Ekibine Not)

Bu bolum teknik ekibin degerlendirmesine birakilmistir. Asagidakiler oneri niteligindedir:

- **Framework:** React/Next.js veya benzeri modern frontend framework
- **Styling:** Tailwind CSS veya CSS Modules
- **i18n:** react-i18next veya next-intl gibi bir i18n kutuphanesi
- **Animasyon:** Framer Motion veya benzeri (subtle kullanim)
- **Form:** React Hook Form + Zod/Yup validasyon
- **Deployment:** Vercel, Netlify veya GitHub Pages
- **Yaklasim:** Statik site (backend API gereksiz), tum icerik JSON/i18n dosyalarinda
