# INVENTORY — Kedai Rizdatha (Audit Fase A)

Dokumen ini adalah hasil audit menyeluruh terhadap kode sumber lama Kedai Rizdatha (`index.html`, `css/style.css`, `js/data.js`, `js/core.js`, `js/loader.js`, `js/visuals.js`, `js/parallax.js`, `js/main.js`, serta referensi `Implementations.md` dan `RIzdatha-prompt-implementasi.md`) sebelum perancangan ulang di Fase B.

---

## 1. Daftar Section dan Urutannya

Penomoran pada atribut `data-section` di `index.html` saat ini berbeda dengan penomoran di komentar `css/style.css` dan tabel di `Implementations.md` (karena section `05 Dapur Pagi` tidak ada di DOM `index.html` saat ini).

| Urutan DOM | ID / Elemen | `data-section` | Judul / Peran | Catatan Penomoran Lama (`css/style.css` / `Implementations.md`) |
| :--- | :--- | :--- | :--- | :--- |
| Pre-main | `#page-loader.page-loader` | — | Loadscreen Wave Monolith | Loadscreen |
| Header | `#site-header.site-header` | — | Navbar, switcher bahasa (`#lang-switcher`), toggle suara (`#sound-toggle`), tema (`#theme-toggle`), Control Center (`#settings-switcher`), menu mobile (`#mobile-menu`) | Navbar + Control Center |
| **00** | `#origin.section-origin` | `00 BERANDA` | Hero / Origin (wordmark `Kedai / Rizdatha`, Monolith D `#hero-monolith-trigger`, canvas kontur & partikel) | `00 ORIGIN` |
| **01** | `#capabilities.section-capabilities` | `01 KEUNGGULAN` | Filosofi Pagi — *Empat Pilar Rasa* (`#pillars-grid`) | `01 CAPABILITIES` |
| **02** | `#today-menu.section-today-menu` | `02 MENU HARI INI` | Menu Hari Ini — marquee kartu menu harian (`#today-marquee-track`) | `01B MENU HARI INI` (`css` & `Implementations.md`) |
| **03** | `#systems.section-systems` | `03 MENU PILIHAN` | Menu Pilihan — carousel 3 kartu menu unggulan (`#systems-cards`) + modal detail (`#system-modal`) | `02 SELECTED SYSTEMS` (`css` & `Implementations.md`) |
| **04** | `#field-notes.section-field-notes` | `04 CATATAN DAPUR` | Cerita Dapur — Memories Deck (`#memories-deck`, `#memories-years`) + strip statistik (`#stats-list`) | `03 FIELD NOTES` (`css` & `Implementations.md`) |
| **05** | `#open-channel.section-open-channel` | `05 PESAN & BUNGKUS` | Banner gelap Pesan & Bungkus + canvas gelombang konsentris (`#channel-canvas`) + marquee garis luar (`#outline-marquee`) | `04 OPEN CHANNEL` (`css` & `Implementations.md`) |
| *(Hilang di HTML)* | `.section-kitchen` *(hanya di CSS/JS/Data)* | — | Dapur Pagi & Peracik Pesanan (`initKitchenOrder()`, `#stock-list`, `#order-cart-list`, `#booking-list`) | `05 DAPUR PAGI & RACIK PESANAN` (`css` & `Implementations.md`) |
| **06** | `#stories.section-stories` | `06 KILAS DAPUR` | Kilas Dapur — strip story (`#stories-strip`) + penampil layar penuh (`#story-viewer`) | `06`/`07 SIGNAL STORIES` |
| **07** | `#calendar.section-calendar` | `07 JADWAL KEDAI` | Jadwal Kedai — kalender bulanan (`#calendar-grid`) & panel info operasional | `07`/`08 SCHEDULE MATRIX` |
| **08** | `#transmissions.section-transmissions` | `08 KATA MEREKA` | Ulasan Pelanggan — slider testimoni (`#testimonial-card`) + progress bar | `05`/`08 TRANSMISSIONS` |
| **09** | `#instagram.section-instagram` | `09 INSTAGRAM` | Galeri `@kedairizdatha` (`#ig-grid`) dengan tombol suka | `12`/`09–10 INSTAGRAM` |
| **10** | `#location-map.section-map` | `10 LOKASI KEDAI` | Peta Lokasi Tambakaji (`#map-stage`, `#map-iframe`), landmark jarak, filter `REAL`/`ARCH`, salin koordinat | `11`/`09–10 MAP` |
| Footer | `#end-of-signal.section-footer` | `KEDAI RIZDATHA` | Footer — form validasi email (`#contact-form`), tautan pill, legal, wordmark raksasa `RIZDATHA` (`#footer-giant-wordmark`) | `06`/`11 END OF SIGNAL` |
| Global Overlay / Chrome | `#system-modal`, `#story-viewer`, `#signal-rail`, `#cmd-palette`, `#toast-banner`, `#dynamic-island`, `#review-widget`, `.mobile-quick-bar`, `#ctx-menu`, `#hud-telemetry` | — | Modal detail, story viewer, smart scrollbar, command palette, toast, dynamic island, widget ulasan, quick bar mobile, context menu, HUD sudut | Instrumen Global |

---

## 2. Daftar ID, Class, dan Atribut `data-*` yang Dipakai JS

### 2.1 Pre-script `<head>` (`index.html`)
- `localStorage`: `'rizdatha_theme'`
- Atribut `<html>`: `data-theme="obsidian"`, class `is-loading`

### 2.2 `js/core.js`
- ID: `toast-banner`

### 2.3 `js/loader.js`
- Class pada `<html>`: `is-loading`
- Atribut pada `<html>`: `data-theme` (`'obsidian'`)
- ID: `page-loader`, `loader-wave-canvas`, `loader-arc-progress`, `loader-bar-fill`, `loader-liquid-back`, `loader-liquid-front`, `loader-liquid-line`, `loader-strata-1`, `loader-strata-2`, `loader-strata-3`, `loader-pct`, `loader-phase`, `loader-skip`, `loader-curtain-path`
- Class pada `#page-loader`: `is-exiting`
- Selector target klik: `#loader-skip`

### 2.4 `js/visuals.js`
- Atribut pada `<html>`: `data-theme` (`'obsidian'`)
- ID: `hero-contour-canvas`, `hero-orb-canvas`, `hero-particle-canvas`, `channel-canvas`, `story-canvas`, `story-viewer`
- Class: `.wm-left`, `.wm-right`, `is-open` (pada `#story-viewer`)

### 2.5 `js/parallax.js`
- Atribut: `[data-parallax]`
- ID: `outline-marquee`, `giant-quote-mark`
- *(Catatan: `data-px-y`, `data-px-x`, `data-px-rot`, `data-px-scale` ada di `index.html` dan `css/style.css`, tetapi TIDAK pernah dibaca oleh `js/parallax.js`.)*

### 2.6 `js/main.js`
- **ID yang direferensikan (`getElementById`)**:
  - `pillars-grid`, `today-marquee-track`, `systems-cards`
  - `system-modal`, `modal-code`, `modal-title`, `modal-status`, `modal-desc`, `modal-specs`, `modal-close`
  - `stats-list`
  - `stock-list`, `stock-filters`, `order-cart-list`, `order-mode`, `order-slip-meta`, `order-slip-total`, `ticket-live-code`, `book-order-btn`, `copy-order-btn`, `booking-list` *(tidak ada di `index.html`)*
  - `testimonial-card`, `transmission-counter`, `prev-transmission`, `next-transmission`, `testimonial-progress-fill`
  - `stories-strip`, `story-viewer`, `story-progress-row`, `story-viewer-tag`, `story-viewer-title`, `story-text`, `story-img`, `story-canvas`, `story-close`, `story-prev`, `story-next`
  - `calendar-grid`, `cal-month-label`, `cal-prev`, `cal-next`, `slots-date-title`, `cal-status-badge`, `cal-event-tag`, `cal-event-title`, `cal-event-desc`
  - `memories-deck`, `memories-years`, `memories-quote`
  - `sound-toggle`
  - `lang-switcher`, `lang-trigger`, `lang-current`, `lang-popover`
  - `theme-toggle`
  - `signal-rail`, `signal-thumb`, `signal-tooltip`
  - `cmd-palette`, `cmd-input`, `cmd-list`
  - `map-stage`, `map-landmarks`, `map-eta`
  - `dynamic-island`, `island-pill`, `island-dot`, `island-status`, `island-hh`, `island-mm`, `island-drawer`, `island-note`, `island-eta-pill`, `island-meter-fill`
  - `review-widget`, `review-fab`, `review-popup`, `review-close`, `review-stars`, `review-mood`, `review-form`, `review-name`, `review-text`, `review-photo`, `review-photo-preview`, `review-upload-text`
  - `ig-grid`
  - `site-header`, `hud-telemetry`, `nav-toggle`, `mobile-menu`
  - `settings-switcher`, `settings-trigger`, `settings-popover`, `qs-close-btn`, `qs-reset-btn`, `qs-flow-slider`, `qs-flow-track`, `qs-flow-val`, `qs-theme-tile`, `qs-theme-val`, `qs-sound-tile`, `qs-sound-val`, `qs-play-icon`, `qs-eq-bars`, `qs-media-card`, `qs-audio-title`, `qs-audio-sub`, `qs-audio-progress`, `qs-audio-prev`, `qs-audio-next`, `qs-lang-tile`, `qs-lang-val`, `qs-parallax-tile`, `qs-hud-tile`, `qs-island-tile`, `qs-scale-capsule`, `qs-cmd-btn`, `qs-pulse-btn`, `qs-order-btn`, `qs-contour-widget`, `qs-contour-svg`, `qs-hover-hint`, `qs-live-clock`
  - `pattern-mode-name`, `hero-flux-readout`, `hero-monolith-trigger`, `origin`
  - `end-of-signal`, `contact-form`, `contact-email`, `form-feedback`, `footer-giant-wordmark`
  - `hud-scroll`, `hud-section`, `hud-pointer`, `hud-time`
  - `ctx-menu`
- **Class yang dipakai/diubah JS**:
  - Elemen & query: `.pillar-item`, `.menu-marquee`, `.today-card`, `.system-card`, `.system-plus-btn`, `.stat-value`, `.transmissions-stage`, `.story-tile`, `.story-card`, `.story-status-pill`, `.cal-day`, `.memory-card`, `.lang-opt`, `.cmd-item`, `.btn`, `.slot-btn`, `.diag-opt-btn`, `.btn-primary`, `.btn-signal`, `.hero-coord`, `.star-btn`, `.ig-like-btn`, `.qs-seg-btn`, `.pattern-btn`
  - State classes: `is-visible`, `is-active`, `is-open`, `is-closed`, `is-available`, `is-event`, `is-selected`, `is-today`, `is-front`, `is-mid`, `is-back`, `is-playing`, `is-dragging`, `is-arch`, `is-liked`, `is-scrolled`, `is-hidden`, `is-docked`, `is-error`, `is-revealed`, `is-seen`, `is-partial`, `is-landscape`, `is-portrait`, `theme-switching` (pada `<html>`), `hide-hud` (pada `<body>`), `hide-island` (pada `<body>`), `no-parallax` (pada `<html>`)
- **Atribut `data-*` yang dibaca/ditulis JS**:
  - `data-theme` (`html`), `data-section` (sections untuk HUD), `data-i18n` (elemen terjemahan)
  - `data-sys-idx`, `data-system-id` (menu pilihan)
  - `data-target`, `data-suffix` (counter statistik; `data-target` juga dipakai di `.ctx-nav-item`)
  - `data-cat`, `data-add-id`, `data-cart-inc`, `data-cart-dec`, `data-mode`, `data-cancel-idx` (order builder yang tidak terpasang di HTML)
  - `data-story-idx` (story tiles)
  - `data-day` (sel kalender)
  - `data-year` (tombol & kartu memories deck)
  - `data-lang` (pilihan bahasa)
  - `data-node`, `data-map-filter` (peta lokasi)
  - `data-star` (rating ulasan)
  - `data-ig-id` (tombol suka Instagram)
  - `data-scale`, `data-idx` (skala teks Control Center)
  - `data-qs-hint` (strip petunjuk Control Center)
  - `data-pattern`, `data-name` (pola kontur)
  - `data-ctx`, `data-target` (context menu)
  - `data-cmd-idx` (command palette item)

---

## 3. Fitur, Pemicu, dan Modul Pemilik

| Fitur | Pemicu | Modul Pemilik |
| :--- | :--- | :--- |
| Loadscreen Wave Monolith & Liquid SVG Curtain | `DOMContentLoaded`; klik/sentuh untuk gelombang/percepat; tombol `#loader-skip`; `Escape`/`Enter`/`Space`; Command Palette ("Putar Ulang Intro Wave") | `js/loader.js` (`window.RIZDATHA_LOADER`) |
| Event Bus terpusat & Toast | `scroll`, `pointermove` (pasif + rAF), `click`, `keydown`; `showToast(msg)` | `js/core.js` (`window.RIZDATHA_CORE`) |
| Store & Persistensi State | `get/set/on` saat tema, bahasa, story, like IG, stok/booking berubah | `js/data.js` (`window.RIZDATHA_STORE`) |
| Kanvas Topografi 2D & Partikel | Load halaman, scroll/visibility, pointer, ganti tema/pola/kecepatan aliran, klik di `#origin` (`triggerPulse`) | `js/visuals.js` (`window.RIZDATHA_VISUALS`) |
| Parallax 2D Idle-Sleep | `scroll`, `pointermove` (desktop ≥1024px), toggle Parallax di Control Center | `js/parallax.js` (`window.RIZDATHA_PARALLAX`) |
| Empat Pilar Rasa (01) | `DOMContentLoaded` + `IntersectionObserver` animasi masuk | `js/main.js` (`renderCapabilities`) |
| Menu Hari Ini Marquee (02) | `DOMContentLoaded` + `rAF` skala dinamis saat masuk viewport, pause on hover | `js/main.js` (`renderTodayMenu`) |
| Menu Pilihan Carousel & Modal (03) | Klik kartu samping untuk rotasi carousel; klik `+` buka `#system-modal`; klik backdrop/`#modal-close`/`Esc` tutup | `js/main.js` (`renderSystems`) |
| Cerita Dapur Memories Deck & Statistik (04) | Klik tumpukan foto (`#memories-deck`) atau tombol tahun (`#memories-years`); `IntersectionObserver` count-up `#stats-list` | `js/main.js` (`initMemoriesDeck`, `renderStats`) |
| Dapur Pagi & Peracik Pesanan *(tidak aktif)* | Filter kategori, tombol `+`/`-`, pilih mode makan/bungkus, tombol `#book-order-btn`, `#copy-order-btn`, batal booking | `js/main.js` (`initKitchenOrder` — belum dipanggil di `DOMContentLoaded`, DOM belum ada) |
| Kilas Dapur / Stories (06) | Klik `.story-tile`, tap kiri/kanan, auto-advance 4 detik, `ArrowLeft`/`ArrowRight`/`Esc`, simpan status baca di `seenStories` | `js/main.js` (`initStories`) |
| Jadwal Kedai / Kalender (07) | Klik tanggal, tombol `#cal-prev` / `#cal-next` | `js/main.js` (`initCalendar`) |
| Kata Mereka / Testimoni (08) | Auto-rotate 10 detik, pause saat hover, tombol `#prev-transmission` / `#next-transmission` | `js/main.js` (`initTransmissions`) |
| Galeri Instagram (09) | Klik `.ig-like-btn`, tersimpan di `likedIg` | `js/main.js` (`initInstagram`) |
| Peta Lokasi & Salin Koordinat (10) | Klik landmark (`[data-node]`), filter `REAL`/`ARCH` (`[data-map-filter]`), klik `.hero-coord` untuk salin ke clipboard | `js/main.js` (`initInteractiveMap`, `initCopyTelemetry`) |
| Footer Validasi Email & Wordmark | Submit `#contact-form` (validasi regex email lokal); `IntersectionObserver` reveal `#footer-giant-wordmark` | `js/main.js` (`initNavbarAndForm`) |
| Pengalih Bahasa (`ID/EN/ZH/JA/DE`) | Klik `#lang-trigger` → pilih `.lang-opt`, atau klik `#qs-lang-tile` di Control Center | `js/main.js` (`initI18n`, `window.RIZDATHA_I18N_SET`) |
| Pengalih Tema (Limestone / Obsidian) | Klik `#theme-toggle`, `#qs-theme-tile`, Command Palette, atau Context Menu (memakai View Transitions API radial clip-path jika didukung) | `js/main.js` (`initThemeSwitcher`, `window.RIZDATHA_THEME`) |
| Web Audio Ambien (3 Profil) | Klik `#sound-toggle`, `#qs-sound-tile`, `#qs-audio-prev`, `#qs-audio-next`, atau Context Menu | `js/main.js` (`initAmbientSound`, `window.RIZDATHA_AUDIO`) |
| Control Center (Setelan Cepat) | Klik `#settings-trigger` — kontrol tema, parallax, HUD, pulau status, pola kontur (01–04), skala teks (`A-`/`A`/`A+`), reset, `Ctrl+K`, pulsa, lompat pesan, slider aliran (0–150%), audio | `js/main.js` (`initNavbarAndForm`) |
| Dynamic Island / Pulau Status | Update otomatis tiap 30 detik; klik `#island-pill` buka/tutup `#island-drawer`; dock otomatis ke atas saat scroll turun | `js/main.js` (`initDynamicIsland`) |
| Command Palette | `Ctrl+K` / `Cmd+K`, `#qs-cmd-btn`, Context Menu | `js/main.js` (`initCommandPalette`) |
| Custom Context Menu | Klik kanan pada halaman (kecuali `Shift+klik kanan`, `input`, `textarea`, `iframe`) | `js/main.js` (`initContextMenu`) |
| Floating Review Widget | Muncul saat scroll aktif/hover; klik `#review-fab` buka `#review-popup`; pilih rating 1–5 bintang, unggah foto opsional, submit tambah ke `DATA.transmissions` | `js/main.js` (`initReviewPopup`) |
| Smart Signal Scrollbar & HUD Telemetri | Scroll, drag `#signal-rail`, `IntersectionObserver` `[data-section]`, `pointermove`, timer 1 detik jam lokal | `js/main.js` (`initSmartScrollbar`, `initHud`) |
| Navbar Auto-Hide & Menu Mobile | Scroll turun/naik; klik `#nav-toggle` | `js/main.js` (`initNavbarAndForm`) |
| Pengunci Drag/Seleksi Gambar & Tombol Magnetik | `dragstart`/`selectstart` pada `<img>`; `pointermove` pada tombol desktop ≥1024px | `js/main.js` (`initGlobalImageLock`, `initMagneticButtons`) |

---

## 4. Skema `RIZDATHA_STORE` & `localStorage`

### 4.1 `window.RIZDATHA_STORE` (`js/data.js`)

| Nama Key State | Tipe | Nilai Default | Key `localStorage` | Catatan |
| :--- | :--- | :--- | :--- | :--- |
| `theme` | `string` | `'limestone'` | `'rizdatha_theme'` | Nilai valid: `'limestone'` \| `'obsidian'`. Dibaca juga oleh inline pre-script di `<head>`. |
| `lang` | `string` | `'id'` | `'rizdatha_lang'` | Nilai valid: `'id' \| 'en' \| 'zh' \| 'ja' \| 'de'`. |
| `seenStories` | `object` | `{}` | `'rizdatha_seen_stories'` | Struktur `{ [storyIndex]: { [slideIndex]: true } }`. |
| `likedIg` | `object` | `{}` | `'rizdatha_liked_ig'` | Struktur `{ [postId]: boolean }`. |
| `stockMap` | `object` | `{}` | `'rizdatha_stock_map'` | Struktur `{ [pantryItemId]: number }`. Diisi dari `DATA.pantryMenu` oleh `initKitchenOrder()`. |
| `bookings` | `Array` | `[]` | `'rizdatha_bookings'` | Array objek `{ code, items, summary, mode, total }`, maks 4 item. |
| `soundOn` | `boolean` | `false` | *(Tidak disimpan)* | Ada di `state` awal, namun `STORE.set` dan inisialisasi tidak menyentuh `localStorage`. |

### 4.2 Penyimpanan `localStorage` di Luar `RIZDATHA_STORE` (`js/main.js`)
- Key: `'rizdatha_qs_prefs'`
- Tipe: JSON `object`
- Nilai default: `{ flowSpeed: 100, parallax: true, hud: true, island: true, textScale: '1', pattern: 0 }`

---

## 5. Audit i18n (`ID / EN / ZH / JA / DE`)

### 5.1 Key yang Ada di `window.RIZDATHA_I18N` (`js/data.js`)

| Key | `id` | `en` | `zh` | `ja` | `de` | Terpasang di `index.html`? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `nav_home` | Beranda | Home | 首页 | ホーム | Start | Ya (desktop & mobile) |
| `nav_systems` | Menu | Menu | 菜单 | メニュー | Menü | Ya (desktop & mobile) |
| `nav_about` | Cerita | Story | 故事 | 物語 | Geschichte | Ya (desktop & mobile) |
| `nav_transmissions` | Ulasan | Reviews | 评价 | レビュー | Bewertungen | Ya (desktop & mobile) |
| `nav_contact` | Lokasi | Location | 位置 | アクセス | Standort | Ya (desktop & mobile) |
| `nav_cta` | Pesan Pagi | Morning Order | 早餐预订 | 朝注文 | Frühstück | Ya (desktop & mobile) |
| `hero_headline` | Rasa hangat di tepi jalan. | Warm flavors by the roadside. | 路边的温暖风味。 | 道ばたの温かい味わい。 | Warmer Geschmack am Straßenrand. | Ya (`#origin-headline`) |
| `hero_sub` | Kedai Rizdatha menyajikan sarapan rumahan, racikan bumbu segar, dan kopi tubruk hangat mulai fajar pukul 05.20 WIB. | Kedai Rizdatha serves home-style breakfast, fresh spice blends, and hot brewed coffee starting at 05:20 WIB. | Kedai Rizdatha 自清晨 05:20 起提供家常热食、现磨香料与热手冲咖啡。 | Kedai Rizdathaは朝05:20から家庭的な朝食、新鮮なスパイス、温かいコーヒーをご提供します。 | Kedai Rizdatha serviert ab 05:20 Uhr hausgemachtes Frühstück, frische Gewürze und heißen Kaffee. | Ya (`.hero-sub`) |
| `hero_cta` | Lihat Menu | View Menu | 查看菜单 | メニューを見る | Menü ansehen | Ya (`.hero-cta-row a`) |
| `sec_today` | MENU HARI INI | TODAY'S MENU | 今日菜单 | 本日のメニュー | TAGESMENÜ | Ya (`#today-menu-title`) |
| `sec_systems` | Menu Pilihan | Signature Dishes | 招牌菜品 | おすすめ料理 | Ausgewählte Gerichte | Ya (`#systems-title`) |
| `sec_memories` | Cerita Dapur | Kitchen Stories | 厨房记忆 | キッチンの記憶 | Küchengeschichte | Ya (`#field-notes-title`) |
| `sec_kitchen` | Dapur Pagi & Pesanan | Morning Kitchen & Order | 清晨厨房与点餐 | 朝キッチン＆注文 | Morgenküche & Bestellung | **TIDAK** (section belum ada di HTML) |
| `sec_stories` | Kilas Dapur | Kitchen Reels | 厨房动态 | ストーリー | Küchen-Stories | Ya (`#stories-title`) |
| `sec_calendar` | Jadwal Kedai | Opening Schedule | 营业日历 | 営業カレンダー | Öffnungszeiten | Ya (`#calendar-title`) |
| `sec_reviews` | Kata Mereka | Guest Notes | 食客评价 | お客様の声 | Gästestimmen | Ya (`#transmissions-title`) |
| `sec_map` | Temukan Kedai | Find the Stall | 找到小店 | 店舗の場所 | Standort finden | Ya (`#map-title`) |
| `footer_title` | Buka Kanal Kontak | Open Contact Channel | 联系渠道 | お問い合わせ | Kontaktkanal | Ya (`.footer-form-title`) |

### 5.2 Teks UI yang Belum Memiliki Key i18n (Hardcoded Indonesia / Sebagian Inggris)
Seluruh bagian di bawah ini **tidak berubah** saat bahasa diganti ke EN/ZH/JA/DE:
- `<title>`, `<meta name="description">`, `.skip-link`, `aria-label` elemen navigasi/tombol
- Loadscreen: fase (`MENYALAKAN TUNGKU`, `MENGULEK SAMBAL`, `MENYEDUH KOPI`, `SIAP DISAJIKAN`), `LEWATI`, `KETUK LAYAR UNTUK GELOMBANG`, `FAJAR · 05:20 WIB`
- Header / Control Center: `♪ Pagi` / `♪ Aktif`, semua label/hint/preset audio/skala/mode di `#settings-popover`
- Hero: `TEMPAT MAKAN PINGGIR JALAN`, `vertical-rail` (`KEDAI PINGGIR JALAN // BUKA 05.20–09.00`), `Tambakaji, Semarang`
- Section 01: `FILOSOFI PAGI`, `Empat Pilar Rasa`, serta seluruh `DATA.capabilities`
- Section 02–09: subjudul, label mono (`02 // ...` dst.), `KLIK + UNTUK DETAIL MENU`, `DATA.todayMenu`, `DATA.systems` + modal (`STATUS:`), `DATA.stats`, `memories-years` & `memories-deck` quotes/captions, `#open-channel` (`PESAN & BUNGKUS`, `yuk!, buruan pesan`, deskripsi, `Hubungi Kami`), `DATA.stories` + pill `BARU` / `DIBACA`, kalender (nama bulan, hari `MIN–SAB`, status operasional, `DATA.calendarEvents`, legenda), `Contoh testimoni` & `DATA.transmissions`, `Ikuti Kami ↗` & `DATA.instagramPosts`
- Section 10: teks deskripsi peta, landmark tombol (`Bundaran Beringin`, `Jl. Beringin Raya`, `Area Parkir`), readout rute (`routes` di `main.js`), `Buka di Google Maps ↗`
- Footer: `Singgah Pagi di Tambakaji.`, `footer-desc`, `ALAMAT EMAIL`, `Validasi`, pesan validasi, tautan pill (`Instagram`, `Google Maps`, `Pesan & Bungkus`, `Kembali ke Atas`), baris legal
- Floating & Overlay: Dynamic Island (`informasi status`, `Open`/`Closed`, `JAM PAGI 05.20–09.00`, `island-note`, `island-eta-pill`, `Menu ↗`, `Lokasi ↗`), Review Widget (`Beri Ulasan`, `Bagikan Kesan Anda`, `moods`, placeholder form, tombol), Mobile Quick Bar (`Menu`, `Pesan`, `Story`, `Lokasi`), Command Palette (`placeholder`, daftar `commands`, `cmd-foot`), Custom Context Menu (`#ctx-menu` seluruh item & footer), serta atribut `data-section` pada HUD `#hud-section`.

---

## 6. Format Pesan WhatsApp, Aturan Jam Buka, dan Shortcut Keyboard

### 6.1 Format Pesan WhatsApp
- **Tidak ditemukan URL `https://wa.me/...` maupun nomor telepon WhatsApp** di seluruh berkas proyek saat ini maupun riwayat git.
- Di `#open-channel` (`index.html` baris 551–553), narasi menyebut pemesanan lewat WhatsApp, namun tombol `<a href="#end-of-signal" class="btn btn-wa">Hubungi Kami</a>` hanya menggulir ke footer.
- Format teks pesanan yang ada di `js/main.js` (`initKitchenOrder()`, baris 493 & 503) hanya disalin ke clipboard lewat `#copy-order-btn`:
  - Jika keranjang kosong dan ada booking aktif (`bookings.length > 0`):
    ```text
    #KDR-XXX • Kedai Rizdatha: 1x Nasi Putih Hangat, ... (Makan di Kedai) — Total Rp 5.000
    ```
  - Jika keranjang terisi:
    ```text
    Kedai Rizdatha: 1x Nasi Putih Hangat, ... (Makan di Kedai) — Total Rp 5.000
    ```
  - `formatRp(n)` memformat angka dengan prefix `'Rp '` dan pemisah ribuan titik (`.`).

### 6.2 Aturan Jam Buka
- Jam operasional reguler: **05:20 – 09:00 WIB** (`openMin = 320` menit, `closeMin = 540` menit; buka saat `mins >= 320 && mins < 540`, artinya `05:20` = BUKA, `09:00` = SUDAH TUTUP).
- Hari libur di kalender (`DATA.calendarEvents.closedDays`): tanggal `[7, 14, 21, 28]` pada setiap bulan.
- Event spesial di `DATA.calendarEvents.events`: tanggal `5`, `12`, `17`, `25` (catatan: event tanggal `25` menyebut `"Buka lebih awal pukul 04.00 WIB"`, namun logika jam buka tidak membaca pengecualian tersebut).
- Zona waktu: `initDynamicIsland()` dan `initCalendar()` di `js/main.js` masih memakai waktu perangkat (`new Date().getHours()` / `getMinutes()`), sedangkan `updateQsClock()` di Control Center memakai `Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta' })`.

### 6.3 Shortcut Keyboard
- `Ctrl + K` / `Cmd + K`: Membuka/menutup Command Palette (`#cmd-palette`).
- `ArrowDown` / `ArrowUp` / `Enter` / `Escape` (saat `#cmd-palette` terbuka): Navigasi daftar, eksekusi perintah terpilih, tutup palette.
- `Escape` / `Enter` / `Space` (saat loadscreen aktif & belum keluar): Melewati loadscreen (`js/loader.js`).
- `Escape`: Menutup `#system-modal`, `#story-viewer`, `#lang-popover`, `#island-drawer`, `#settings-popover`, `#ctx-menu`.
- `ArrowLeft` / `ArrowRight` (saat `#story-viewer` terbuka): Pindah slide story sebelumnya/berikutnya.
- `Enter` / `Space` pada `#hero-monolith-trigger`: Mengganti pola kontur visual berikutnya.
- `Shift + Klik kanan`: Membuka menu konteks bawaan peramban (melewati `#ctx-menu`).

---

## 7. Daftar Bug & Celah yang Ditemukan (Tercatat, Belum Diubah)

1. **Section `05 Dapur Pagi` hilang dari `index.html` dan `DOMContentLoaded`**:
   - `js/data.js` (`pantryMenu`), `js/main.js` (`initKitchenOrder()` baris 247–515), `css/style.css` (`.section-kitchen` baris 4770–5137), `RIZDATHA_I18N.sec_kitchen`, dan `Implementations.md` mendefinisikan section Dapur Pagi & Peracik Pesanan, tetapi elemen HTML-nya tidak ada di `index.html` dan `initKitchenOrder()` tidak dipanggil.
2. **Nomor WhatsApp tidak ada**:
   - Tidak ada nomor WhatsApp (`628...` / `wa.me/...`) di seluruh kode; tombol `Hubungi Kami` di `#open-channel` mengarah ke `#end-of-signal`.
3. **Kerusakan encoding UTF-8 (mojibake) di `js/main.js`**:
   - Banyak string tampilan mengandung mojibake Latin-1 ganda (`â€¢`, `Â·`, `âœ“`, `â€œ`, `âš`, `â–¶`, `â˜…`, `â™¥`, `â€”`, `âˆ’`, `ä¸­æ–‡`, `æ—¥æœ¬èªž`), termasuk di tombol play/pause Control Center (`â šâ š` / `â–¶`), label bahasa (`LANG_LABELS`), dan slip pesanan.
4. **Syntax error CSS di `css/style.css` (baris 1507–1517)**:
   - Blok `@media (min-width: 1024px)` menutup `.transmissions-controls .arrow-btn` lalu meninggalkan deklarasi yatim `justify-content: flex-end;` dan kurung kurawal tutup ekstra `}`.
5. **Aturan CSS duplikat**:
   - `.story-progress-row`, `.story-tap-zones`, `.story-tap-btn`, `.story-close`, `.story-canvas` dideklarasikan dua kali di `css/style.css` (baris 2072–2232); `.order-builder` dan `.order-slip` juga memiliki aturan terpisah yang bertumpuk (baris 4796–5131).
6. **Atribut `data-px-*` mati di `index.html`**:
   - `data-px-y`, `data-px-x`, `data-px-rot`, `data-px-scale` terpasang pada banyak elemen dan diberi `will-change: transform` di CSS, tetapi `js/parallax.js` hanya membaca `[data-parallax]`.
7. **Banyak loop `requestAnimationFrame` terpisah**:
   - `loader.js`, `visuals.js`, `parallax.js`, `renderTodayMenu()`, `initTransmissions()`, dan `renderStats()` menjalankan `rAF` masing-masing. `renderTodayMenu` dan `initTransmissions` menjadwalkan `rAF` terus-menerus tanpa berhenti saat `reducedMotion` (untuk `initTransmissions` berhenti, tetapi saat normal berjalan meski elemen jauh di luar viewport).
8. **Event listener `document` tersebar & `CORE.onDocClick` tidak terpakai**:
   - `js/main.js` menempelkan banyak listener `click` dan `keydown` langsung ke `document` daripada melalui `RIZDATHA_CORE`.
9. **Inkonsistensi zona waktu & hari libur pada status buka/tutup**:
   - `initDynamicIsland()` dan `initCalendar()` menggunakan jam perangkat (`new Date()`), bukan `Asia/Jakarta`. Dynamic Island juga tidak mengecek `DATA.calendarEvents.closedDays` (tanggal libur tetap tampil `Open` pada pukul 05:20–09:00).
10. **Pola kontur tidak dipersistensikan**:
    - `defaultQsPrefs` memiliki field `pattern: 0`, tetapi `selectHeroPattern()` tidak menyimpannya ke `rizdatha_qs_prefs` dan inisialisasi tidak memulihkannya.
11. **Aksesibilitas keyboard & fokus belum lengkap**:
    - `#cmd-palette`, `#system-modal`, `#story-viewer`, `#settings-popover`, dan `#review-popup` tidak memiliki focus trap; `#cmd-palette` dan `#review-popup` tidak mengembalikan fokus ke pemicu saat ditutup (kecuali `#review-popup` saat `setOpen(false)` mengembalikan fokus ke `#review-fab` hanya jika fokus masih di dalam popup, dan `#review-popup` tidak bisa ditutup dengan `Escape`).
    - Banyak kontrol interaktif lebih kecil dari target sentuh minimum `44×44px` (mis. `.pattern-btn` 6×6px, `.qs-icon-btn` 26×26px, `.qs-media-step` 24×22px, `.modal-close` 32×32px, `.system-plus-btn` 36×36px).
12. **Ulasan pengunjung baru tidak persisten & `ObjectURL` tidak dibersihkan**:
    - Submit form di `#review-popup` hanya menambah ke `DATA.transmissions` di memori (hilang saat reload), tidak memperbarui slide testimoni yang sedang aktif hingga rotasi/klik panah berikutnya, dan `URL.createObjectURL(file)` tidak pernah di-`revoke`.
13. **Gambar tanpa `width`/`height` & aset duplikat**:
    - Seluruh `<img>` di `index.html` dan template JS tidak menyertakan atribut `width` dan `height` eksplisit (risiko CLS). Beberapa foto menu/story masih memakai gambar placeholder thumbnail Canva/YouTube yang sama berulang kali; `assets/images/menu-dummy.svg` tidak digunakan.
14. **Ketidakcocokan `text-transform: uppercase` pada CJK**:
    - `.mono-label` memaksakan `text-transform: uppercase` dan `letter-spacing: 0.14em` secara umum tanpa pengecualian untuk `lang="zh"` atau `lang="ja"`.

---

## 8. Data yang Hilang / Perlu Klarifikasi di GATE A

1. **Nomor WhatsApp resmi Kedai Rizdatha** (format `628...`) untuk fitur WhatsApp order builder & CTA Pesan & Bungkus (tidak ditemukan di kode lama maupun riwayat git).
2. **Pemulihan section `05 Dapur Pagi` (`initKitchenOrder` / `pantryMenu`)**: Apakah modul peracik pesanan & stok live (`pantryMenu`, `#stock-list`, `#order-cart-list`, `#booking-list`) yang saat ini ada di `js/data.js`, `js/main.js`, dan `css/style.css` (namun HTML-nya hilang di `index.html`) harus dihidupkan kembali sebagai bagian 05 dan dihubungkan langsung dengan pengirim pesan WhatsApp?
3. **Terjemahan penuh EN / ZH / JA / DE**: `RIZDATHA_I18N` saat ini hanya mencakup 18 key (menu navigasi, hero, dan judul section). Untuk teks UI lain (menu, deskripsi, tombol, modal, Dynamic Island, Control Center, kalender, context menu, dsb.), apakah Anda ingin tetap memfokuskan i18n pada key yang ada ditambah label UI inti, atau menyiapkan terjemahan lengkap untuk seluruh elemen (yang memerlukan konfirmasi agar tidak mengarang di luar data yang ada)?
4. **Data placeholder**: Di `js/data.js` terdapat label `contoh data` pada `stats` dan `(Placeholder)` pada nama penulis testimoni di `transmissions`, serta foto thumbnail placeholder. Konfirmasi apakah data tersebut tetap dipertahankan apa adanya.
5. **Screenshot pembanding kondisi lama**: Agen browser tidak dapat terhubung ke Chrome (`chrome_devtools` MCP *context deadline exceeded* / menunggu dialog *"Allow remote debugging?"* di Chrome). Setelah Anda menyetujui dialog tersebut atau mengaktifkan remote debugging di Chrome (`chrome://inspect/#remote-debugging`), kami dapat mengambil 4 screenshot kondisi lama (Limestone & Obsidian pada 1440px dan 390px) sebelum masuk ke Fase B.
