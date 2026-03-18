# DESIGN SYSTEM - Omer Sukru Varol Portfolyo Sitesi

> Profesyonel, minimal ve ciddi bir muhendis portfolyosu icin tasarim sistemi.
> Mekatronik Muhendisi | R&D Engineer | AI Developer
> Referans: PRD.md (v2.0)

---

## 1. Tasarim Felsefesi

### Ilkeler
- **Minimal & Temiz**: Gereksiz dekorasyon yok, icerik on planda
- **Profesyonel & Ciddi**: Muhendislik disiplinine uygun, olgun gorunum
- **Okunabilir**: Tipografi ve spacing ile rahat okuma deneyimi
- **Performansli**: Agir animasyonlar ve kozmik efektler yok, Lighthouse 90+ hedef
- **Eriselebilir**: WCAG 2.1 AA uyumlu kontrast oranlari
- **Cok Dilli**: TR/EN dil destegi, varsayilan TR, localStorage ile kayit
- **Mobile-First**: Tasarim mobil oncelikli, yukari dogru genisleme

### Mevcut Siteden Uzaklasma (Anti-Patterns)

Mevcut omersukruvarol.com sitesinde bulunan ve **kesinlikle kullanilMAyacak** ozellikler:

| Mevcut Sorun                          | Yeni Yaklasim                              |
|---------------------------------------|--------------------------------------------|
| Kozmik/yildizli arka plan (#0a0a0a)   | Temiz, acik/koyu arka plan                 |
| Shooting stars animasyonlari          | Animasyon yok veya sadece subtle fade-in   |
| Twinkling efektleri                   | Statik, temiz yuzeyler                     |
| 3D hover efektleri                    | Minimal hover (translateY -2px, shadow)    |
| Typewriter efekti                     | Statik, okunabilir metin                   |
| Turkuaz (#64ffda) + Mor (#7c4dff)     | Profesyonel mavi accent (#2563EB)          |
| "Hacker" tarzi gorunum               | Kurumsal muhendislik imaji                 |
| Neon renkler, parlayan efektler       | Yumusak, dogal renk paleti                 |

---

## 2. Renk Paleti

### Light Mode (Varsayilan)

| Token                      | Hex       | Kullanim                        |
|----------------------------|-----------|---------------------------------|
| `--color-bg`               | `#FAFAFA` | Sayfa arka plani                |
| `--color-surface`          | `#FFFFFF` | Kart ve icerik yuzeyler        |
| `--color-text`             | `#1A1A1A` | Ana metin rengi                 |
| `--color-text-secondary`   | `#6B7280` | Ikincil metin, aciklama         |
| `--color-accent`           | `#2563EB` | Vurgu, linkler, CTA butonlari  |
| `--color-accent-hover`     | `#1D4ED8` | Accent hover durumu             |
| `--color-border`           | `#E5E7EB` | Ince cizgiler, ayiricilar      |
| `--color-surface-alt`      | `#F3F4F6` | Alternatif bolum arka plani     |

### Dark Mode (Should - Nice to Have)

| Token                      | Hex       | Kullanim                        |
|----------------------------|-----------|---------------------------------|
| `--color-bg`               | `#0F0F0F` | Sayfa arka plani                |
| `--color-surface`          | `#1A1A1A` | Kart ve icerik yuzeyler        |
| `--color-text`             | `#E5E7EB` | Ana metin rengi                 |
| `--color-text-secondary`   | `#9CA3AF` | Ikincil metin                   |
| `--color-accent`           | `#3B82F6` | Vurgu, linkler                  |
| `--color-accent-hover`     | `#60A5FA` | Accent hover durumu             |
| `--color-border`           | `#2D2D2D` | Ince cizgiler, ayiricilar      |
| `--color-surface-alt`      | `#141414` | Alternatif bolum arka plani     |

### Durum Renkleri

| Token              | Hex       | Kullanim                    |
|--------------------|-----------|------------------------------|
| `--color-success`  | `#059669` | Form basari mesaji           |
| `--color-error`    | `#DC2626` | Form hata mesaji/validasyon  |

---

## 3. Tipografi

### Font Ailesi
- **Baslik & Govde:** `Inter` (sans-serif) - temiz, modern, muhendislik hissi
- **Kod:** `JetBrains Mono` (monospace) - teknik icerik icin
- **Font yuklemesi:** `font-display: swap` (performans icin)

### Tipografi Olcekleri

| Token      | Boyut | Agirlik | Satir Yuksekligi | Kullanim               |
|------------|-------|---------|-------------------|------------------------|
| `h1`       | 48px  | 700     | 1.1               | Hero basligi           |
| `h2`       | 36px  | 600     | 1.2               | Bolum basliklari       |
| `h3`       | 24px  | 600     | 1.3               | Alt basliklar          |
| `h4`       | 20px  | 600     | 1.4               | Kart basliklari        |
| `body-lg`  | 18px  | 400     | 1.7               | Onemli paragraflar     |
| `body`     | 16px  | 400     | 1.6               | Genel metin            |
| `body-sm`  | 14px  | 400     | 1.5               | Kucuk metin            |
| `caption`  | 12px  | 500     | 1.4               | Etiketler, tarihler    |
| `code`     | 14px  | 400     | 1.6               | Kod bloklari           |

### Mobil Tipografi (< 768px)

| Token | Boyut | Agirlik |
|-------|-------|---------|
| `h1`  | 32px  | 700     |
| `h2`  | 28px  | 600     |
| `h3`  | 20px  | 600     |
| `h4`  | 18px  | 600     |

---

## 4. Spacing Sistemi

8px grid bazli:

| Token    | Deger  | Kullanim                           |
|----------|--------|------------------------------------|
| `--sp-1` | 4px    | Ikon-metin arasi, minimal bosluk   |
| `--sp-2` | 8px    | Inline elemanlar arasi             |
| `--sp-3` | 12px   | Kucuk ic bosluk (padding)          |
| `--sp-4` | 16px   | Varsayilan ic bosluk               |
| `--sp-5` | 24px   | Kart ic bosluklari                 |
| `--sp-6` | 32px   | Bolum ici bosluklar                |
| `--sp-7` | 48px   | Bolumler arasi bosluk              |
| `--sp-8` | 64px   | Buyuk bolum ayirici                |
| `--sp-9` | 96px   | Section padding (ust/alt)          |
| `--sp-10`| 128px  | Hero alani padding                 |

---

## 5. Layout & Grid

### Container
- **Max-width:** 1200px
- **Padding (masaustu):** 0 64px
- **Padding (tablet):** 0 32px
- **Padding (mobil):** 0 16px
- **Ortalama:** `margin: 0 auto`

### Breakpoints (PRD ile uyumlu)

| Token      | Deger   | Aciklama              |
|------------|---------|------------------------|
| `--bp-sm`  | 320px   | Minimum mobil genislik |
| `--bp-md`  | 768px   | Tablet baslangici      |
| `--bp-lg`  | 1024px  | Masaustu baslangici    |
| `--bp-xl`  | 1280px  | Genis masaustu         |

### Grid Detaylari
- **Proje kartlari:** 2 sutun (masaustu), 2 sutun (tablet), 1 sutun (mobil)
- **Skills kartlari:** 3-4 sutun (masaustu), 2 sutun (tablet), 1 sutun (mobil)
- **Gap:** 24px
- **CSS Grid** tercih edilir, flexbox destekleyici olarak

### Alternatif Bolum Arka Planlari
Gorsel ayrim icin ardisik bolumler farkli arka plana sahip olabilir:
- `--color-bg` (FAFAFA) ve `--color-surface-alt` (F3F4F6) donusumlu kullanim
- Ornek: Hero (bg) > About (surface-alt) > Experience (bg) > Projects (surface-alt) > Skills (bg) > Education (surface-alt) > Contact (bg)

---

## 6. Komponent Tasarimlari

### 6.1 Navigation (Navbar)

```
+------------------------------------------------------------------------------------+
| O.S. Varol   Hakkimda  Deneyim  Projeler  Yetenekler  Egitim  Iletisim [TR|EN] [D]|
+------------------------------------------------------------------------------------+
```

- **Yukseklik:** 64px
- **Konum:** Sticky top, z-index: 100
- **Arka plan:** `--color-surface` + backdrop-blur(8px) + %90 opacity
- **Alt cizgi:** 1px `--color-border`
- **Logo/Isim:** `h4` boyut, `font-weight: 700`, `--color-text`
- **Nav linkleri (7 adet):** Hakkimda, Deneyim, Projeler, Yetenekler, Egitim, Iletisim
  - Font: `body-sm`, `--color-text-secondary`
  - Hover: `--color-text`
  - Aktif (scroll spy): `--color-accent` renk + 2px alt cizgi
- **Dil toggle (TR|EN):** Kucuk pill buton, `caption` boyut, `--color-border` cerceve
- **Dark mode toggle [D]:** Gunes/ay ikonu, 20px (Should ozellik)
- **Mobil (< 768px):** Hamburger menu ikonu (3 cizgi, 20px)
  - Slide-in sag panel, tam yukseklik
  - Arka plan overlay: rgba(0,0,0,0.5)
  - Link tiklandiginda menu kapanir
  - Dil toggle ve tema toggle menu icinde

### 6.2 Hero Section

```
+------------------------------------------------------------------------+
|                                                          (min-h: 100vh) |
|                                                                          |
|   Omer Sukru Varol                                                      |
|   Mechatronics Engineer | R&D - Industrial Software & AI               |
|                                                                          |
|   Endustriyel yazilim ve yapay zeka alaninda                            |
|   cozumler gelistiren mekatronik muhendisi.                             |
|                                                                          |
|   [ CV Indir ]   [ Iletisim ]                                          |
|                                                                          |
|   [GitHub]  [LinkedIn]  [Mail]                                          |
|                                                                          |
+------------------------------------------------------------------------+
```

- **Yukseklik:** `min-height: 100vh`, icerik dikey ortalanmis (flexbox)
- **Padding:** `--sp-10` ust/alt, navbar yuksekligi hesaba katilir
- **Isim:** `h1`, `--color-text`, statik metin (typewriter efekti YOK)
- **Unvan:** `body-lg`, `--color-text-secondary`
  - TR: "Mekatronik Muhendisi | Ar-Ge - Endustriyel Yazilim & Yapay Zeka"
  - EN: "Mechatronics Engineer | R&D - Industrial Software & AI"
- **Tanitim:** `body`, `--color-text-secondary`, max 2 satir
- **CTA butonlari:** Primary (CV Indir) + Secondary/Outline (Iletisim), 16px gap
  - CV Indir: PDF dosyasi indirir (`download` attribute)
  - Iletisim: `#contact` bolumune smooth scroll
- **Sosyal ikonlar:** GitHub, LinkedIn, Mail - 24px, `--color-text-secondary`, hover: `--color-accent`, 16px gap
- **Animasyon:** Yalnizca subtle fade-in (300ms ease), sayfa yuklendiginde bir kez
- **Arka plan:** Duz `--color-bg`, kozmik efekt YOK

### 6.3 Hakkimda (About)

```
+------------------------------------------------------------------------+
|                                                                          |
|   Hakkimda / About                                                      |
|   ---------------                                                       |
|                                                                          |
|   [Foto]          Mekatronik muhendisiyim. Istanbul'da yasiyorum.       |
|   160x160         FarmaKod'da R&D Engineer olarak endustriyel          |
|   Yuvarlak        yazilim ve yapay zeka alaninda calisiyorum.          |
|                   Akustik rezonans, computer vision, edge AI            |
|                   ve IoT alanlarina odaklaniyorum.                      |
|                                                                          |
+------------------------------------------------------------------------+
```

- **Section padding:** `--sp-9` ust/alt
- **Layout:** 2 sutun (30/70 oran), mobilde tek sutun (foto ortalanmis)
- **Foto:** 160x160px, `border-radius: 50%`, 2px `--color-border` cerceve
- **Bolum basligi:** `h2`, `--color-text`
- **Bio:** `body`, `--color-text`, 2-3 paragraf
  - Istanbul lokasyonu, mekatronik muhendisi, R&D odagi net belirtilmis
  - TR/EN versiyonlari anlam olarak tutarli

### 6.4 Deneyim / Timeline (Experience)

```
+------------------------------------------------------------------------+
|                                                                          |
|   Deneyim / Experience                                                  |
|   --------------------                                                  |
|                                                                          |
|   o  R&D Engineer                                                       |
|   |  FarmaKod  |  2023 - Devam Ediyor                                  |
|   |  * Acoustic Resonance QC: PyTorch, <150ms, 95%+ acc                |
|   |  * Computer Vision & Edge AI: YOLO, Jetson Nano, RPi               |
|   |  * GCP Cloud Migration: Cloud Run, SQL, Storage                    |
|   |  * Industrial IoT: sensor data, monitoring                         |
|   |  [Python] [PyTorch] [YOLO] [OpenCV] [GCP] [Docker]                |
|   |                                                                     |
|   o  Backend Developer Intern                                           |
|   |  Turali Group  |  2022                                             |
|   |  * C# .NET backend gelistirme                                      |
|   |  * MSSQL veritabani yonetimi                                       |
|   |  [C#] [.NET] [MSSQL]                                               |
|   |                                                                     |
|   o  Full Stack Developer Intern                                        |
|   |  SFS Software  |  2021 - 2022                                      |
|   |  * HTML/CSS/JS frontend, C# .NET backend                           |
|   |  [HTML] [CSS] [JavaScript] [C#] [.NET]                             |
|                                                                          |
+------------------------------------------------------------------------+
```

- **Section padding:** `--sp-9` ust/alt
- **Bolum basligi:** `h2`, `--color-text`
- **Siralama:** Ters kronolojik (FarmaKod en ustte)
- **Timeline cizgisi:** 2px, `--color-border`, sol tarafta (left: 6px)
- **Nokta:** 12px daire, `--color-accent` dolgu, `--color-surface` 2px border
- **Pozisyon/Unvan:** `h4`, `--color-text`
- **Sirket + Tarih:** `body-sm`, `--color-text-secondary`, "|" ayiricili
  - FarmaKod: TR "2023 - Devam Ediyor" / EN "2023 - Present"
- **Sorumluluk maddeleri:** `body`, `--color-text`, madde isaretli liste
  - FarmaKod en detayli (4 alt baslik)
- **Tech etiketler:** Her deneyim kartinin altinda, pill stili, `caption` boyutu

### 6.5 Proje Kartlari (Projects)

```
+------------------------------------+  +------------------------------------+
|  [Proje Gorseli/Placeholder 16:9]  |  |  [Proje Gorseli/Placeholder 16:9]  |
|  __________________________________ |  |  __________________________________ |
|                                     |  |                                     |
|  EmojiTalks                   2025  |  |  Acoustic Resonance QC        2023  |
|  AI-Powered Language Learning       |  |  Ses sinyali tabanli kalite         |
|  iOS App...                         |  |  kontrol sistemi...                 |
|                                     |  |                                     |
|  [Flutter] [Firebase] [Claude API]  |  |  [Python] [PyTorch] [FFT]          |
|                                     |  |                                     |
|  [GitHub]  [App Store]              |  |  [GitHub]                           |
+------------------------------------+  +------------------------------------+
|                                     |  |                                     |
|  Radiation Detection Device   2023  |  |  Absolute Localization        2023  |
|  ESP32 tabanli radyasyon            |  |  GPS/IMU sensor fuzyon ile          |
|  olcum cihazi...                    |  |  konumlama algoritmasi...           |
|                                     |  |                                     |
|  [ESP32] [Geiger] [Embedded]        |  |  [Kalman] [GPS] [IMU]              |
|                                     |  |                                     |
|  [GitHub]                           |  |  [GitHub]                           |
+------------------------------------+  +------------------------------------+
```

- **Section padding:** `--sp-9` ust/alt
- **Bolum basligi:** `h2`, `--color-text`
- **Grid:** **2 sutun masaustu, 2 sutun tablet, 1 sutun mobil** (PRD: 4 proje, 2 sutun)
- **Gap:** 24px
- **Kart:**
  - Border: 1px `--color-border`
  - Border-radius: `--border-radius-lg` (12px)
  - Arka plan: `--color-surface`
  - Padding (govde): `--sp-5` (24px)
- **Gorsel/Placeholder:** Ust kisim, `border-radius: 12px 12px 0 0`, aspect-ratio: 16/9
- **Baslik + Yil:** `h4`, `--color-text`, yil sag tarafa hizalanmis, `body-sm` `--color-text-secondary`
- **Aciklama:** `body-sm`, `--color-text-secondary`, max 2 satir (`-webkit-line-clamp: 2`)
- **Tech etiketler:** Pill stili, `caption` boyutu
- **Alt linkler:** `body-sm`, `--color-accent`, Lucide ikonu ile (Github, ExternalLink)
  - Yeni sekmede acilir (`target="_blank"`, `rel="noopener noreferrer"`)
- **Hover:** `box-shadow: var(--shadow-md)`, `transform: translateY(-2px)`, `transition: var(--transition-base)`

### 6.6 Yetenekler (Skills) - YENi BOLUM

```
+------------------------------------------------------------------------+
|                                                                          |
|   Yetenekler / Skills                                                   |
|   -------------------                                                   |
|                                                                          |
|   +------------------+  +------------------+  +------------------+      |
|   | AI / ML          |  | Programlama      |  | Cloud & DevOps   |      |
|   |                  |  |                  |  |                  |      |
|   | [PyTorch]        |  | [Python]         |  | [GCP]            |      |
|   | [TensorFlow]     |  | [C/C++]          |  | [Docker]         |      |
|   | [YOLO]           |  | [Swift]          |  | [Git]            |      |
|   | [OpenCV]         |  | [Flutter]        |  | [Linux]          |      |
|   | [Claude API]     |  | [C#]             |  | [CI/CD]          |      |
|   |                  |  | [Java]           |  |                  |      |
|   |                  |  | [MATLAB]         |  |                  |      |
|   +------------------+  +------------------+  +------------------+      |
|                                                                          |
|   +------------------+  +------------------+  +------------------+      |
|   | Gomulu Sistemler |  | Sinyal Isleme    |  | Mobil            |      |
|   |                  |  |                  |  |                  |      |
|   | [IEPE]           |  | [FFT]            |  | [Swift]          |      |
|   | [RPi]            |  | [STFT]           |  | [SwiftUI]        |      |
|   | [Arduino]        |  | [Digital Filter] |  | [Flutter]        |      |
|   | [ESP32]          |  |                  |  | [Firebase]       |      |
|   | [Jetson Nano]    |  |                  |  |                  |      |
|   +------------------+  +------------------+  +------------------+      |
|                                                                          |
|   +------------------+                                                   |
|   | Veritabani       |                                                   |
|   |                  |                                                   |
|   | [MSSQL]          |                                                   |
|   | [PostgreSQL]     |                                                   |
|   | [Firestore]      |                                                   |
|   +------------------+                                                   |
|                                                                          |
+------------------------------------------------------------------------+
```

- **Section padding:** `--sp-9` ust/alt
- **Bolum basligi:** `h2`, `--color-text`
- **7 kategori:** AI/ML, Programlama, Cloud/DevOps, Gomulu Sistemler, Sinyal Isleme, Mobil, Veritabani
- **Grid:** 3 sutun (masaustu), 2 sutun (tablet), 1 sutun (mobil)
- **Gap:** 24px
- **Kategori karti:**
  - Arka plan: `--color-surface`
  - Border: 1px `--color-border`
  - Border-radius: `--border-radius-lg` (12px)
  - Padding: `--sp-5` (24px)
- **Kategori basligi:** `h4`, `--color-text`, ikon ile (opsiyonel)
  - TR/EN'de degisir (orn: "Gomulu Sistemler" / "Embedded Systems")
- **Teknoloji ogesi:**
  - Ikon/logo (mumkun olanlarda) + metin
  - Font: `body-sm`, `--color-text`
  - Her oge: 8px dikey gap
  - Ikon boyutu: 20px (varsa)

### 6.7 Egitim (Education) - YENi BOLUM

```
+------------------------------------------------------------------------+
|                                                                          |
|   Egitim / Education                                                    |
|   ------------------                                                    |
|                                                                          |
|   [Universite Logosu]                                                    |
|   Istanbul Bilgi University                                              |
|   BSc. Mechatronics Engineering                                         |
|   2018 - 2023                                                           |
|                                                                          |
|   ---- Dil Yetkinlikleri / Languages ----                               |
|                                                                          |
|   Turkce    [====================] Anadil / Native                      |
|   Ingilizce [===============     ] B2+ / Upper Intermediate             |
|   Almanca   [===                 ] A1 / Beginner                        |
|                                                                          |
+------------------------------------------------------------------------+
```

- **Section padding:** `--sp-9` ust/alt
- **Bolum basligi:** `h2`, `--color-text`
- **Universite bilgisi:**
  - Logo: Varsa, max 60px yukseklik (opsiyonel)
  - Isim: `h3`, `--color-text`
  - Bolum: `body-lg`, `--color-text-secondary`
  - Tarih: `body-sm`, `--color-text-secondary`
- **Dil yetkinlikleri:**
  - Alt baslik: `h3`, `--color-text`
  - Her dil satiri: Flexbox, dil adi (body, 80px min-width) + progress bar + seviye etiketi
  - Progress bar:
    - Yukseklik: 8px
    - Arka plan: `--color-border`
    - Dolgu: `--color-accent`
    - Border-radius: `--border-radius-full`
    - Turkce: %100, Ingilizce: %75, Almanca: %20
  - Seviye etiketi: `body-sm`, `--color-text-secondary`

### 6.8 Iletisim (Contact)

```
+------------------------------------------------------------------------+
|                                                                          |
|   Iletisim / Contact                                                    |
|   ------------------                                                    |
|                                                                          |
|   [Mail]     omersukruvarol@gmail.com                                   |
|   [GitHub]   github.com/omersukruvarol                                  |
|   [LinkedIn] linkedin.com/in/omersukruvarol                             |
|   [MapPin]   Istanbul, Turkey                                           |
|                                                                          |
|   ---- veya bir mesaj gonderin ----                                     |
|                                                                          |
|   Isim:     [________________________________]  (zorunlu)              |
|   E-posta:  [________________________________]  (zorunlu, format)      |
|   Konu:     [________________________________]                          |
|   Mesaj:    [________________________________]  (zorunlu)              |
|             [________________________________]                          |
|             [________________________________]                          |
|                                                                          |
|             [ Mesaj Gonder ]                                            |
|                                                                          |
|   [Basari/Hata mesaji burada gorunur]                                   |
|                                                                          |
+------------------------------------------------------------------------+
```

- **Section padding:** `--sp-9` ust/alt
- **Bolum basligi:** `h2`, `--color-text`
- **Layout:** Tek sutun, ortalanmis, max-width: 600px
- **Iletisim bilgileri:**
  - E-posta: `mailto:omersukruvarol@gmail.com` tiklanabilir
  - GitHub: yeni sekmede acilir
  - LinkedIn: yeni sekmede acilir
  - Lokasyon: Istanbul, Turkey (MapPin ikonu ile)
  - Lucide ikonu (20px) + metin, `body`, `--color-accent`, 12px dikey gap
- **Form alanlari (4 adet):**
  - **Isim:** text input, zorunlu
  - **E-posta:** email input, zorunlu, format validasyonu
  - **Konu:** text input, opsiyonel
  - **Mesaj:** textarea, zorunlu, min-height 120px
  - Her alan:
    - Width: 100%
    - Border: 1px `--color-border`
    - Border-radius: `--border-radius-md` (8px)
    - Padding: 12px 16px
    - Font: `body`
    - `<label>` ile iliskilendirilmis
    - Placeholder: `--color-text-secondary` %50 opacity
    - Focus: 2px `--color-accent` border, `box-shadow: 0 0 0 3px rgba(37,99,235,0.1)`
    - Hata: 1px `--color-error` border, hata mesaji `caption` `--color-error` altinda
    - Dikey gap: `--sp-4` (16px)
- **Gonder butonu:** Primary buton stili, tam genislik (mobilde), sag hizali (masaustu)
- **Bildirimler:**
  - Basari: Yesil (`--color-success`) arka planli mesaj kutusu
  - Hata: Kirmizi (`--color-error`) arka planli mesaj kutusu
  - Font: `body-sm`, border-radius: `--border-radius-md`
- **TR/EN:** Form etiketleri, placeholder'lar, buton metni ve bildirimler iki dilde

### 6.9 Footer

```
+------------------------------------------------------------------------+
|   (c) 2026 Omer Sukru Varol. Tum haklari saklidir.  [GH] [LI] [Mail]  |
+------------------------------------------------------------------------+
```

- **Padding:** `--sp-6` ust/alt
- **Ust border:** 1px `--color-border`
- **Layout:** Flexbox, space-between, mobilde tek sutun ortalanmis
- **Metin:** `body-sm`, `--color-text-secondary`
- **Sosyal ikonlar:** 20px, `--color-text-secondary`, hover: `--color-accent`

### 6.10 Dil Toggle (TR/EN)

```
  +------+------+
  |  TR  |  EN  |
  +------+------+
```

- **Konum:** Navbar sag tarafi, dark mode toggle'dan once
- **Yapi:** 2 segmentli pill buton
- **Boyut:** `caption` font, padding 4px 8px
- **Aktif segment:** `--color-accent` arka plan, beyaz metin
- **Pasif segment:** Transparent, `--color-text-secondary`
- **Border:** 1px `--color-border`, border-radius: `--border-radius-full`
- **Davranis:**
  - Tiklandiginda sayfa icerigi degisir (JS i18n), sayfa yeniden yuklenmez
  - Varsayilan dil: **Turkce**
  - Tercih localStorage'da saklanir, sayfa yenilendiginde korunur
  - `<html lang="tr">` veya `<html lang="en">` guncellenir

### 6.11 Dark Mode Toggle (Should - Nice to Have)

- **Ikon:** Gunes (light) / Ay (dark), Lucide ikonlari
- **Boyut:** 20px
- **Transition:** Ikon degisimi 200ms ease
- **Varsayilan:** Sistem tercihine gore (`prefers-color-scheme`)
- **Kayit:** localStorage'da kullanici tercihi saklanir

### 6.12 Mobil Hamburger Menu

```
Masaustu:  [Logo]  Nav Links  [TR|EN] [D/L]
Mobil:     [Logo]  [TR|EN] [D/L] [Hamburger]

Menu acik:
+---------------------------+
|                     [X]   |
|                           |
|   Hakkimda               |
|   Deneyim                |
|   Projeler               |
|   Yetenekler             |
|   Egitim                 |
|   Iletisim               |
|                           |
+---------------------------+
```

- **Tetikleyici:** 768px altinda hamburger ikonu gorunur
- **Panel:** Sag taraftan slide-in, genislik: 280px, tam yukseklik
- **Overlay:** rgba(0,0,0,0.5) arka plan
- **Kapanma:** X butonu, overlay tiklama, veya link tiklama
- **Linkler:** `body-lg`, `--color-text`, 16px dikey gap
- **Transition:** 300ms ease

---

## 7. Buton Stilleri

### Primary Button
- **Arka plan:** `--color-accent`
- **Metin:** `#FFFFFF`
- **Padding:** 12px 24px
- **Border-radius:** `--border-radius-md` (8px)
- **Font:** `body`, `font-weight: 500`
- **Hover:** `--color-accent-hover` bg, `var(--shadow-sm)`
- **Transition:** `var(--transition-base)`
- **Active:** opacity 0.9, translateY(1px)
- **Disabled:** opacity 0.5, cursor: not-allowed

### Secondary Button (Outline)
- **Arka plan:** transparent
- **Border:** 1px `--color-accent`
- **Metin:** `--color-accent`
- **Padding:** 12px 24px
- **Border-radius:** `--border-radius-md` (8px)
- **Hover:** `--color-accent` bg, beyaz metin
- **Transition:** `var(--transition-base)`

### Ghost Button
- **Arka plan:** transparent
- **Metin:** `--color-text-secondary`
- **Padding:** 8px 16px
- **Hover:** `--color-bg` arka plan
- **Transition:** `var(--transition-base)`

---

## 8. Animasyon & Gecis Kurallari

**Ilke:** Sadece amacli ve ince animasyonlar. Dekoratif degil, fonksiyonel.

| Ozellik              | Deger          | Kullanim                      |
|----------------------|----------------|-------------------------------|
| Hover transition     | 200ms ease     | Butonlar, kartlar, linkler    |
| Fade-in (page load)  | 300ms ease     | Sayfa yuklenme (bir kez)      |
| Color transition     | 200ms ease     | Dark/light mode gecisi        |
| Smooth scroll        | CSS native     | Bolumler arasi gecis          |
| Scroll reveal        | **YOK**        | Kullanilmayacak               |
| Parallax             | **YOK**        | Kullanilmayacak               |
| Typewriter           | **YOK**        | Kullanilmayacak               |
| 3D transform         | **YOK**        | Kullanilmayacak               |
| Shooting stars       | **YOK**        | Kullanilmayacak               |
| Twinkling            | **YOK**        | Kullanilmayacak               |
| Karmasik animasyon   | **YOK**        | Kullanilmayacak               |

**prefers-reduced-motion:** Tum animasyonlar bu media query'ye saygi gosterecek. Reduce modunda tum transitionlar 0ms olur.

**Not:** PRD'de "Should" olarak isaretlenen "subtle scroll animasyonlari" (fade-in, slide-up) v1'de uygulanmayacak. Oncelik minimal ve temiz gorunumde.

---

## 9. Ikonografi

- **Ikon seti:** Lucide Icons (acik kaynak, minimal cizgi ikonlari)
- **Boyut:** 20px (navbar, sosyal, inline), 24px (section icerikleri)
- **Stroke width:** 1.5px
- **Renk:** `currentColor` (metnin rengiyle ayni)
- **Kullanilan ikonlar:**
  - Navigation: `Menu`, `X` (hamburger acik/kapali)
  - Hero: `Download` (CV), `ArrowDown` veya `Mail` (iletisim)
  - Sosyal: `Github`, `Linkedin`, `Mail`
  - Projeler: `Github`, `ExternalLink` (demo/app store)
  - Deneyim: `Briefcase` (is)
  - Egitim: `GraduationCap`
  - Iletisim: `Mail`, `Github`, `Linkedin`, `MapPin` (lokasyon)
  - Footer: `Github`, `Linkedin`, `Mail`
  - Tema: `Sun` (light), `Moon` (dark)

---

## 10. Gorsel / Resim Kurallari

- **Proje gorselleri:** 16:9 oran, lazy loading (`loading="lazy"`), object-fit: cover
- **Profil fotografi:** 160x160px, daire (`border-radius: 50%`), object-fit: cover (About bolumunde)
- **Placeholder:** `--color-surface-alt` arka plan + ortada soluk Code ikonu
- **Format:** WebP tercih, JPEG/PNG fallback
- **Max dosya boyutu:** 200KB (optimize edilmis)
- **Font optimizasyonu:** `font-display: swap` (performans icin)

---

## 11. Erisilebilirlik (Accessibility)

- Tum renkler minimum **4.5:1** kontrast oranina sahip (WCAG 2.1 AA)
- Fokus gorunurlugu: 2px `--color-accent` outline, 2px offset
- Tum gorsellerde anlamli `alt` text
- Semantik HTML: `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Klavye ile tam navigasyon destegi (Tab, Enter, Escape)
- `skip-to-content` linki (sayfa basinda, fokusla gorunur)
- `aria-label` tum interaktif elemanlarda
- `lang` attribute: `<html lang="tr">` veya `<html lang="en">` (dil toggle'a gore dinamik)
- Form alanlari: `<label>` ile iliskilendirilmis, hata mesajlari `aria-describedby` ile
- Progress bar'lar (dil seviyeleri): `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`

---

## 12. Sayfa Yapisi / Wireframe Ozeti

```
+=============================================+
|            NAVBAR (sticky, 64px)            |
| [O.S. Varol]  7 Nav Links  [TR|EN] [D/L]   |
+=============================================+
|                                             |
|            HERO SECTION (100vh)             |
|     "Omer Sukru Varol"                      |
|     "Mechatronics Engineer | R&D..."        |
|     Kisa tanitim metni                      |
|     [ CV Indir ]  [ Iletisim ]             |
|     [GH] [LI] [Mail]                       |
|                                             |
+---------------------------------------------+
|                                             |
|           HAKKIMDA / ABOUT                  |
|   [Foto]  Bio paragraf (2-3 paragraf)      |
|                                             |
+---------------------------------------------+
|                                             |
|          DENEYIM / EXPERIENCE               |
|   o-- R&D Engineer @ FarmaKod              |
|   |   2023 - Devam Ediyor (en detayli)     |
|   o-- Backend Dev Intern @ Turali          |
|   |   2022                                  |
|   o-- Full Stack Intern @ SFS              |
|       2021 - 2022                           |
|                                             |
+---------------------------------------------+
|                                             |
|          PROJELER / PROJECTS                |
|   [EmojiTalks]     [Acoustic QC]           |
|   [Radiation Det]  [Localization]           |
|                                             |
+---------------------------------------------+
|                                             |
|         YETENEKLER / SKILLS                 |
|   [AI/ML]  [Programming]  [Cloud]          |
|   [Embedded] [Signal]  [Mobile]            |
|   [Database]                                |
|                                             |
+---------------------------------------------+
|                                             |
|          EGITIM / EDUCATION                 |
|   Istanbul Bilgi Uni - Mekatronik          |
|   Dil seviyeleri: TR/EN/DE                 |
|                                             |
+---------------------------------------------+
|                                             |
|          ILETISIM / CONTACT                 |
|   Sosyal linkler + Lokasyon                |
|   Iletisim formu (4 alan)                  |
|                                             |
+---------------------------------------------+
|              FOOTER                         |
|   (c) 2026 Omer Sukru Varol  [ikonlar]     |
+=============================================+
```

### Sayfa Akisi
- **Yapi:** Tek sayfa (Single Page Application)
- **Navigasyon:** Smooth scroll ile bolumler arasi gecis (`scroll-behavior: smooth`)
- **Scroll spy:** Scroll pozisyonuna gore aktif bolum navbar'da vurgulanir
- **Bolumler:** Her bolum tam genislikte, icerik `max-width: 1200px` container icinde ortalanmis
- **Section padding:** `--sp-9` (96px) ust/alt
- **Section ID'leri:** `#hero`, `#about`, `#experience`, `#projects`, `#skills`, `#education`, `#contact`
- **Bolum sirasi:** Hero > About > Experience > Projects > Skills > Education > Contact > Footer

---

## 13. CSS Degiskenleri Referansi

Tum tasarim tokenlari `/design-tokens.css` dosyasinda CSS custom properties olarak tanimlanmistir. Bu dosya projenin temelini olusturur ve tum komponentler bu degiskenleri kullanmalidir.

Dosya icerigi:
- Light mode degiskenleri (`:root`)
- Dark mode degiskenleri (`@media (prefers-color-scheme: dark)`)
- Mobil tipografi override'lari (`@media (max-width: 768px)`)
- Tablet padding override'lari (`@media (max-width: 1024px)`)
- Reduced motion destegi (`@media (prefers-reduced-motion: reduce)`)
