# Implementation Plan — Kedai Rizdatha ("Topographic Monolith & Editorial Tension")

## 1. Struktur File

### 1.1 File Runtime (Tetap 8 File, Tanpa File Runtime Tambahan)
```text
d:\Publisher\RizdathaNew\
├── index.html          # Markup semantik (00–10 + Loadscreen + Footer + Overlays), pre-script tema, script defer klasik
├── css/
│   └── style.css       # Arsitektur @layer reset, tokens, base, layout, components, sections, utilities, motion
├── js/
│   ├── data.js         # Konten menu/cerita/jadwal/ulasan, i18n (ID/EN/ZH/JA/DE), config, RIZDATHA_STORE
│   ├── core.js         # Satu loop rAF terpusat, event bus pasif, focus trap, utilitas zona Asia/Jakarta, toast
│   ├── loader.js       # Loadscreen Wave Monolith "D" (maks 2,5 detik, dapat dilewati, tidak blokir font)
│   ├── visuals.js      # Kanvas 2D topografi + partikel, preset per section + interpolasi, DPR <= 2
│   ├── parallax.js     # Parallax scroll/pointer & horizontal headline (±40px) berbasis shared rAF
│   └── main.js         # UI renderer, split-line reveal, tema View Transitions, audio, Dynamic Island, Control Center, Dapur/WA, dll.
├── assets/             # Aset gambar & media eksisting (tidak diubah)
├── _legacy/            # Salinan utuh kondisi lama (read-only, tidak diedit)
├── docs/
│   ├── INVENTORY.md
│   └── IMPLEMENTATION_PLAN.md
└── .agents/rules/
    └── rizdatha.md
```

### 1.2 Urutan Muat Script (`index.html`)
1. Inline pre-script di `<head>`: baca `localStorage.getItem('rizdatha_theme')` untuk set `data-theme="obsidian"` bila cocok, dan tambahkan `is-loading` pada `<html>` (serta hormati `prefers-reduced-motion`).
2. `<script src="js/data.js" defer></script>`
3. `<script src="js/core.js" defer></script>`
4. `<script src="js/loader.js" defer></script>`
5. `<script src="js/visuals.js" defer></script>`
6. `<script src="js/parallax.js" defer></script>`
7. `<script src="js/main.js" defer></script>`

---

## 2. Token Desain (`@layer tokens`)

### 2.1 Warna & Kontras WCAG 2.2 AA
| Token | Limestone (Default) | Obsidian (`[data-theme="obsidian"]`) | Peran & Catatan Kontras |
| :--- | :--- | :--- | :--- |
| `--paper` | `#F7F3EC` | `#0E1310` | Latar dasar halaman |
| `--surface` | `#FFFFFF` | `#161D19` | Permukaan panel & tabel |
| `--surface-alt` | `#EFE9DF` | `#1D2621` | Lapisan kontras halus tanpa bayangan |
| `--ink` | `#171412` | `#F2F3EE` | Teks utama (`> 14:1` di atas `--paper`) |
| `--ink-muted` | `#4A453F` | `#B4BEB7` | Teks isi sekunder (`> 7:1` di kedua tema) |
| `--ink-subtle` | `#5D574F` | `#96A399` | Label mono `10–11px` (`> 5.5:1` WCAG AA) |
| `--grey` | `#D5CDC0` | `#7C857E` | Elemen non-aktif / tutup |
| `--line` | `#E2DBD0` | `#263029` | Garis rambut `1px` grid |
| `--line-strong` | `#C7BEB0` | `#39473D` | Garis batas interaktif / fokus kontainer |
| `--signal` | `#E63900` | `#84A98C` | Aksen tunggal (fokus, status aktif, ikon, garis, teks besar `≥24px` / `≥18.66px` tebal) |
| `--on-signal` | `#0A0807` | `#0E1310` | Teks di atas blok `--signal` (`~4.7:1` pada Limestone, `~7.4:1` pada Obsidian) |
| `--band-bg` | `#171412` | `#080B09` | Latar pita editorial gelap (`04 Open Channel`, `Footer`, `Dynamic Island`) |
| `--band-surface` | `#211D1A` | `#111714` | Permukaan panel di dalam pita gelap |
| `--band-ink` | `#F7F3EC` | `#F2F3EE` | Teks utama di dalam pita gelap |
| `--band-muted` | `#C7BEB2` | `#B4BEB7` | Teks sekunder di dalam pita gelap |
| `--band-line` | `#332D28` | `#263029` | Garis `1px` di dalam pita gelap |

**Aturan ketat `--signal`:**
- Di tema Limestone, `#E63900` di atas `#F7F3EC` (~3,83:1) **tidak pernah dipakai** untuk teks kecil (`< 18.66px` bold / `< 24px` normal) maupun label mono `10–11px`.
- Teks kecil selalu memakai `--ink`, `--ink-muted`, atau `--ink-subtle`. Tombol aksi utama memakai `--ink` di atas `--paper` atau `--signal` dengan `--on-signal` (`#0A0807`) atau teks besar/tebal.

### 2.2 Tipografi, Spasi, Geometri & Gerak
- **Font Families**:
  - `--font-display: 'Playfair Display', 'Noto Serif SC', 'Noto Serif JP', Georgia, 'Times New Roman', serif;`
  - `--font-body: 'Inter', 'Noto Sans SC', 'Noto Sans JP', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;`
- **Skala Tipografi**:
  - `--text-wordmark: clamp(3.25rem, 11.5vw, 10.75rem);`
  - `--text-h1: clamp(2.25rem, 5.2vw, 4.5rem);`
  - `--text-h2: clamp(1.875rem, 4.2vw, 3.5rem);`
  - `--text-h3: clamp(1.375rem, 2.2vw, 1.875rem);`
  - `--text-body: clamp(1rem, 0.96rem + 0.18vw, 1.125rem);` (minimum `16px`)
  - `--text-mono: 0.6875rem;` (`11px`, tracking `0.14em`–`0.18em`, `text-transform: uppercase`)
  - Pengecualian CJK: `html[lang="zh"] .mono-label, html[lang="ja"] .mono-label { text-transform: none; letter-spacing: 0.04em; }`
- **Grid & Garis**:
  - `--max-w: 1440px;` | `--gutter: clamp(1rem, 3vw, 2.5rem);`
  - 12 kolom (`≥1024px`), 8 kolom (`640px–1023px`), 4 kolom (`<640px`).
  - Sistem kepemilikan garis `1px`: setiap section memiliki `border-top: 1px solid var(--line)` (kecuali Hero); kolom grid internal memakai `border-right` pada kolom kiri atau `border-left` pada kolom kanan (satu pemilik saja agar tidak menjadi `2px`).
- **Geometri Monolith "D"**:
  - `--radius-0: 0px;`
  - `--radius-d: 0 999px 999px 0;`
  - `--radius-d-card: 0 28px 28px 0;`
  - `--radius-d-sm: 0 14px 14px 0;`
  - SVG `<clipPath id="monolith-d-clip" clipPathUnits="objectBoundingBox"><path d="M 0 0 H 0.5 A 0.5 0.5 0 0 1 0.5 1 H 0 Z" /></clipPath>` untuk masker foto responsif yang skalabel di segala rasio aspek.
- **Gerak & Zero Glow**:
  - `--ease-editorial: cubic-bezier(0.16, 1, 0.3, 1);`
  - `--dur-micro: 160ms;` | `--dur-reveal: 760ms;`
  - Zero Glow: nol `box-shadow`, `text-shadow`, `drop-shadow()`, `blur()`, `backdrop-filter`, `shadowBlur`, dan gradien neon. Fokus memakai `outline: 2px solid var(--signal); outline-offset: 3px;`.

---

## 3. Wireframe Teks per Section (Desktop / Tablet / Ponsel)

> Prinsip ritme: **Simetri absolut** hanya pada **Loadscreen**, **00 Hero**, dan **Footer (`END OF SIGNAL`)**. Section `01–10` memakai **asimetri** bergantian sehingga tidak ada dua section berurutan dengan komposisi identik.

### Loadscreen (`#page-loader`) — *Simetri Absolut*
- **Desktop / Tablet / Ponsel**: Layar penuh `--paper`. Baris tepi atas (`00 // KEDAI RIZDATHA` · `FAJAR · 05:20 WIB`), pusat layar Monolith "D" cair berbasis kurva gelombang + progress bar `1px`/`2px` + readout fase & persen, baris tepi bawah (`LAT -6.9930 / LON 110.3263` · hint + tombol `LEWATI` `44×44px`). Maksimal `2,5 detik`, dapat dilewati kapan saja, tidak menahan bila font gagal.

### Header (`#site-header`) + Dynamic Island (`#dynamic-island`) + Edge Rail (`#signal-rail`)
- **Desktop (`≥1024px`)**: Bar `1px` atas penuh: kiri wordmark `Kedai Rizdatha`, tengah 5 link nav, kanan aksi (`♪ Pagi`, `ID`, `◐`, `⚙`, CTA `Pesan Pagi`). Dynamic Island menggantung simetris di tengah atas (`0px` kiri/bawah-kiri, lengkung D di kanan/sisi). Edge rail vertikal di kanan memuat persentase baca, nomor section aktif, dan koordinat.
- **Tablet (`640–1023px`)**: Nav link ringkas / toggle menu, edge rail tetap tampil (disembunyikan di `<768px`, diganti garis progres `1px` di bawah header).
- **Ponsel (`<640px`)**: Header ringkas + hamburger + Control Center membuka sebagai **bottom sheet** penuh lebar di bawah layar (`border-top: 1px solid var(--line)`, sudut atas `0px` & lengkung D). Quick bar bawah 4 aksi (`Menu`, `Pesan`, `Story`, `Lokasi`).

### 00 Hero (`#origin`) — *Simetri Absolut*
```text
Desktop (12 kol) / Tablet (8 kol)
+-------------------------------------------------------------------+
| [WIB LIVE: 05:24:12]                          [STATUS: BUKA/TUTUP]|
|                                                                   |
|                      K E D A I                                    |
|                   R I Z D A T H A      <-- Wordmark 2 baris       |
|                        ( D )           <-- Monolith D pusat       |
|                 Rasa hangat di tepi jalan.                        |
|            [Lihat Menu]   Tambakaji, Semarang ↗                   |
|                                                                   |
| [-6.9930, 110.3263]                       [EDISI · 05 DES 2026]   |
+-------------------------------------------------------------------+
Ponsel (4 kol): Susunan vertikal simetris; telemetri 2×2 di atas & bawah,
Monolith D (200px) di tengah, tap memicu gelombang/morph.
```
- **Magnetic Morph**: Dalam radius `±200px` dari kursor, kontur & siluet Monolith D melengkung/bergeser halus lalu kembali saat kursor menjauh. Di layar sentuh, tap pada Monolith/Hero memicu pulsa morph.

### 01 Filosofi Pagi (`#capabilities`) — *Asimetris 7/5 (Teks Kiri / Indeks Menggantung Kanan)*
- **Desktop (12 kol)**: Kiri 7 kol = header `FILOSOFI PAGI` / `Empat Pilar Rasa` + 4 baris editorial dipisah garis `1px` (ikon garis SVG + nomor + judul + deskripsi, tanpa kartu). Kanan 5 kol = nomor indeks raksasa (`01`–`04`) menggantung di tepi kanan dengan label pilar aktif.
- **Tablet (8 kol)**: Kiri 5 kol daftar, kanan 3 kol indeks raksasa.
- **Ponsel (4 kol)**: Tumpuk 1 kolom dengan garis `1px`, nomor indeks tampil di kanan atas tiap baris.

### 01B Menu Hari Ini (`#today-menu`) — *Asimetris 4/8 (Pratinjau Kiri / Daftar Kanan)*
- *(Membalik bobot dari Section 01 agar komposisi tidak sama.)*
- **Desktop (12 kol)**: Kiri 4 kol = panggung pratinjau foto bermasker Monolith `"D"` yang bergeser/berotasi maksimal `±6°` saat hover atau fokus baris menu + kontrol marquee ticker. Kanan 8 kol = daftar editorial bergaris `1px` (tanpa kartu!) berisi `indeks | nama & deskripsi | harga | aksi pesan/tambah`, plus strip marquee ticker di bawah.
- **Tablet (8 kol)**: 3 kol pratinjau sticky / 5 kol daftar bergaris.
- **Ponsel (4 kol)**: Daftar 1 kolom bergaris; foto bermasker D tampil **inline** di tiap baris menu.

### 02 Menu Pilihan (`#systems`) — *Asimetris 5/7 (Intro & Spek Kiri / Showcase D-Mask Kanan)*
- **Desktop (12 kol)**: Kiri 5 kol = `02 // MENU ANDALAN`, `Menu Pilihan`, deskripsi, ringkasan hidangan terpilih, tombol detail (`+`). Kanan 7 kol = 3 baris/panel editorial bergaris dengan pratinjau foto bermasker D asimetris + tombol `+` (`44×44px`) membuka `#system-modal`.
- **Tablet (8 kol)**: 3 kol intro / 5 kol showcase.
- **Ponsel (4 kol)**: Intro di atas, diikuti daftar showcase dengan foto inline bermasker D + tombol `+`.

### 03 Catatan Dapur (`#field-notes`) — *Asimetris 7/5 (Dek Foto Kiri / Narasi & Tahun Kanan) + Strip Statistik 3-Kolom*
- **Desktop (12 kol)**: Kiri 7 kol = `#memories-deck` (tumpukan foto bertepi tegas tanpa shadow, klik untuk geser). Kanan 5 kol = kutipan cerita & tombol tahun (`2021`, `2023`, `2026`). Bawah = strip statistik 3 kolom dipisah garis vertikal `1px`.
- **Tablet (8 kol)**: 4 kol dek / 4 kol narasi (offset atas/bawah); statistik 3 kolom.
- **Ponsel (4 kol)**: Narasi & tombol tahun di atas, dek foto di bawah, statistik 1 kolom bergaris `1px`.

### 04 Pesan & Bungkus (`#open-channel`) — *Asimetris 8/4 (Pita Editorial Gelap)*
- **Desktop (12 kol)**: Latar `--band-bg`, kanvas gelombang konsentris `#channel-canvas`, outline marquee besar di belakang. Kiri 8 kol = avatar `R`, judul besar `PESAN & BUNGKUS`, subjudul. Kanan 4 kol = tombol aksi WhatsApp langsung + ringkasan jam layanan.
- **Tablet (8 kol)**: 5 kol teks / 3 kol blok aksi.
- **Ponsel (4 kol)**: Tumpuk vertikal dengan garis pemisah `1px`.

### 05 Dapur Pagi (`#kitchen`) — *Instrumen Stasiun Cuaca Pagi, Asimetris 7/5 (Stok Kiri / Slip Pesanan Kanan)*
- **Header Stasiun**: Indikator titik solid + teks status (`BUKA · 05:20–09:00 WIB` / `TUTUP · BUKA 05:20 WIB`), jam live `Asia/Jakarta`, waktu saji rata-rata.
- **Desktop (12 kol)**: Kiri 7 kol = filter kategori (sakelar mekanis `1px`) + daftar stok live `#stock-list` (baris bergaris `1px`, titik solid hijau/aksen/abu, meter `2px`, tombol `+` `44×44px`). Kanan 5 kol = `#order-builder` (`#order-cart-list`, `#order-mode`, `#order-slip-total`, `#book-order-btn`, `#copy-order-btn`, `#wa-order-btn`, `#booking-list`).
- **Tablet (8 kol)**: 4 kol stok / 4 kol slip pesanan.
- **Ponsel (4 kol)**: Filter & daftar stok di atas, slip pesanan & tombol WhatsApp di bawah.

### 06 Kilas Dapur (`#stories`) — *Asimetris 4/8 (Header Kiri / Strip Story Kanan)*
- **Desktop (12 kol)**: Kiri 4 kol = `06 // KILAS DAPUR`, `Kilas Dapur`, ringkasan story terbaca. Kanan 8 kol = strip tile bertepi kombinasi `0px` + lengkung D (`#stories-strip`), klik membuka `#story-viewer`.
- **Tablet (8 kol)**: 3 kol header / 5 kol strip geser horizontal.
- **Ponsel (4 kol)**: Header di atas, strip geser horizontal di bawah.

### 07 Jadwal Kedai (`#calendar`) — *Asimetris 8/4 (Matriks Kalender 1px Kiri / Info Operasional Kanan)*
- **Desktop (12 kol)**: Kiri 8 kol = navigasi bulan panah (`44×44px`) + matriks 7 kolom bergaris `1px` bersih tanpa celah dobel (`#calendar-grid`). Hari aktif/terpilih ditandai emblem geometris **"D"**. Kanan 4 kol = panel status operasional (`#slots-date-title`, `#cal-status-badge`, `#cal-event-box`, legenda titik solid).
- **Tablet (8 kol)**: 5 kol matriks / 3 kol panel info.
- **Ponsel (4 kol)**: Matriks kalender 7 kolom kompak di atas, panel info operasional di bawah.

### 08 Kata Mereka (`#transmissions`) — *Asimetris 3/9 (Header & Kontrol Kiri / Kutipan & Foto Bermasker D Kanan)*
- **Desktop (12 kol)**: Kiri 3 kol = judul, badge `Contoh testimoni`, kontrol panah `← 01 / 03 →`. Kanan 9 kol = kutipan editorial besar, avatar, nama/peran, foto bermasker D di sisi kanan + progress bar `2px`.
- **Tablet (8 kol)**: 3 kol header / 5 kol stage.
- **Ponsel (4 kol)**: Header, stage kutipan + foto inline, kontrol panah di bawah.

### 09 Instagram (`#instagram`) — *Asimetris Staggered Editorial (Offset Kolom)*
- **Desktop (12 kol)**: Header penuh (kiri judul `@kedairizdatha`, kanan tombol `Ikuti Kami ↗`), diikuti grid 4 kolom dengan offset vertikal asimetris (`ig-card-2`, `ig-card-4` turun) dan bingkai masker D berselang-seling.
- **Tablet (8 kol)** & **Ponsel (4 kol)**: Grid 2 kolom bergaris `1px` dengan tombol suka `44×44px`.

### 10 Lokasi Kedai (`#location-map`) — *Asimetris 5/7 (Koordinat & Landmark Kiri / Peta Topografi Kanan)*
- **Desktop (12 kol)**: Kiri 5 kol = deskripsi Tambakaji, tombol landmark (`Bundaran Beringin`, `Jl. Beringin Raya`, `Area Parkir`), readout koordinat salin-cepat, tombol `Buka di Google Maps ↗`. Kanan 7 kol = instrumen peta topografi bertanda Monolith **"D"** yang sinkron dengan tema Limestone & Obsidian *(opsi implementasi peta di bagian 6 untuk persetujuan GATE B)*.
- **Tablet (8 kol)**: 3 kol info / 5 kol peta.
- **Ponsel (4 kol)**: Info & tombol di atas, peta `min-height: 300px` di bawah.

### Footer (`#end-of-signal`) — *Simetri Absolut*
- **Desktop / Tablet / Ponsel**: Latar `--band-bg`, tersusun simetris terpusat: penanda `END OF SIGNAL`, headline `Singgah Pagi di Tambakaji.`, deskripsi jam buka `05.20–09.00 WIB`, form email `#contact-form` terpusat, deret tautan navigasi simetris, baris legal, dan wordmark monumental `RIZDATHA` penuh lebar di dasar.

---

## 4. Kontrak Antar Modul (`window.RIZDATHA`)

Semua modul tetap dibungkus IIFE, berkomunikasi lewat `window.RIZDATHA` (dan alias global lama `window.RIZDATHA_*` dipertahankan).

| Modul | Menyediakan | Bergantung pada |
| :--- | :--- | :--- |
| `js/data.js` | `RIZDATHA.DATA`, `RIZDATHA.I18N`, `RIZDATHA.STORE` (`get`, `set`, `on`), `RIZDATHA.DATA.config` (`whatsappNumber`, `hours`, `coords`) | `localStorage` (aman dalam `try/catch`) |
| `js/core.js` | `RIZDATHA.CORE`: `raf.register(id, fn)` / `raf.unregister(id)`, `onScroll(fn)`, `onPointerMove(fn)`, `onDocClick(fn)`, `onDocKeydown(fn)`, `getJakartaNow()`, `isShopOpen(now, closedDays)`, `showToast(msg)`, `createFocusTrap(el, onClose)`, `reducedMotion` | `RIZDATHA.DATA` (opsional) |
| `js/loader.js` | `RIZDATHA.LOADER`: `replay()`, mengelola `#page-loader` dengan timeout maks `2500ms`, skip keyboard/klik, memakai `CORE.raf` | `CORE` |
| `js/visuals.js` | `RIZDATHA.VISUALS`: `init()`, `setPattern(idx)`, `setPointer(nx, ny)`, `setFlowSpeed(mult)`, `setActiveSection(id)`, `triggerPulse(nx, ny)`, `setStoryVisual(v)`; menginterpolasi preset (`hero`, `kitchen`, `map`, `footer`) di atas `CORE.raf`, baca ulang CSS token saat `STORE.on('theme')` | `CORE`, `STORE` |
| `js/parallax.js` | `RIZDATHA.PARALLAX`: `init()`, `setEnabled(flag)`, `refresh()`; membaca `[data-parallax]`, `[data-px-x]`, `[data-px-y]`, `[data-px-rot]`, `[data-px-scale]`, batasi horizontal ±40px, jalan via `CORE.raf` | `CORE` |
| `js/main.js` | `RIZDATHA.THEME` (`toggle(anchorEl)`), `RIZDATHA.AUDIO` (`toggle`, `isPlaying`, `getPreset`, `nextPreset`, `prevPreset`), `RIZDATHA.I18N_SET(lang)`, `RIZDATHA.ORDER` (`buildWhatsAppUrl`, `formatOrderSlip`); inisialisasi semua section 00–10, split-line reveal, Control Center, Dynamic Island, Command Palette, Context Menu, Review Popup, HUD/Edge Rail | `DATA`, `STORE`, `CORE`, `LOADER`, `VISUALS`, `PARALLAX` |

---

## 5. Urutan Pengerjaan (Fase C)

1. **Tahap 1**: Token, grid 12/8/4, `@layer` CSS, tipografi + fallback + aturan CJK/Jerman, tema Limestone & Obsidian, penghapusan total shadow/blur/glow.
2. **Tahap 2**: Markup semantik `index.html` untuk semua section (`00` s/d `10`, termasuk `05 Dapur Pagi`), header, Dynamic Island, Control Center, modal, palet, context menu, dan struktur `js/data.js` bersih.
3. **Tahap 3**: Logika inti `js/core.js` (single `rAF`, `Asia/Jakarta`, focus trap, event bus), `RIZDATHA_STORE` (termasuk persistensi `pattern` & `qsPrefs`), i18n 5 bahasa, View Transitions tema, dan WhatsApp order builder.
4. **Tahap 4**: Implementasi visual & interaksi Loadscreen (`js/loader.js`), Hero `00` (magnetic morph D + 4 telemetri sudut), `01` Filosofi Pagi, dan `01B–02` Menu editorial + masker D.
5. **Tahap 5**: Implementasi Section `03–10` (Catatan Dapur, Open Channel, Dapur Pagi stasiun cuaca, Kilas Dapur, Jadwal Kedai berpenanda D, Kata Mereka, Instagram, Peta Tambakaji).
6. **Tahap 6**: Dynamic Island, Control Center (bottom sheet di ponsel), Command Palette (`Ctrl+K`), Custom Context Menu, dan seluruh modal (`#system-modal`, `#story-viewer`, `#review-popup`) dengan focus trap & kembalikan fokus.
7. **Tahap 7**: Kanvas topografi preset per section (`js/visuals.js`), parallax & split-line reveal (`js/parallax.js` + `js/main.js`), mikro-interaksi sakelar mekanis, Web Audio 3 profil, serta uji `prefers-reduced-motion` dan checklist selesai.

---

## 6. Opsi & Keputusan untuk GATE B (Menunggu Persetujuan)

### A. Peta Lokasi Section 10 (`#location-map`) — Iframe Pihak Ketiga vs Peta Topografi
Kode lama memakai `<iframe src="https://maps.google.com/maps?q=-6.993000,110.326306&z=17&output=embed">` dengan filter CSS (`invert`/`grayscale`) karena warna internal iframe Google Maps tidak bisa dikontrol lewat token CSS.
- **Opsi 1 (Direkomendasikan — Dual Mode Topografi + Google Maps)**:
  - Tampilan default (`TOPO` / `ARCH`): **Peta topografi SVG/Canvas kustom** area Tambakaji & Bundaran Beringin Lestari (`-6.993000, 110.326306`) yang 100% mengikuti token `--paper`, `--line`, `--ink`, `--signal` di Limestone & Obsidian, lengkap dengan garis kontur, rute jalan ke 3 landmark (`Bundaran Beringin 80m`, `Jl. Beringin Raya 150m`, `Area Parkir 50m`), dan penanda **Monolith "D"** interaktif.
  - Mode `REAL`: memuat iframe Google Maps (`lazy`) dengan tombol sakelar mekanis, plus tombol langsung `Buka di Google Maps ↗` yang selalu tersedia.
- **Opsi 2 (Topografi Kustom Murni tanpa Iframe)**:
  - Sepenuhnya menggunakan peta topografi kustom berbasis token + tautan eksternal `Buka di Google Maps ↗`. Kelebihan: bebas pelacakan pihak ketiga dan 100% serasi tema; kekurangan: tidak ada zoom satelit interaktif di dalam halaman.

### B. Nomor WhatsApp & Pemulihan Section `05 Dapur Pagi`
- Saat ini di `js/data.js` belum ada nomor WhatsApp (`628...`). Dalam rencana ini, kita sediakan `RIZDATHA_DATA.config.whatsappNumber` (bisa langsung diisi jika Anda berikan sekarang) serta menghidupkan kembali Section `05 Dapur Pagi` (`#stock-list`, `#order-cart-list`, `#book-order-btn`, `#copy-order-btn`, `#wa-order-btn`) dengan format slip pesan identik kode lama. Jika `whatsappNumber` belum diisi saat tombol WhatsApp ditekan, sistem menyalin slip pesanan ke clipboard dan menampilkan pemberitahuan agar tidak mengarang nomor palsu.

### C. Cakupan Terjemahan i18n (`ID/EN/ZH/JA/DE`)
- Seluruh 18 key `RIZDATHA_I18N` tetap dipertahankan. Untuk label UI penting di bagian baru/perbaikan (`05 Dapur Pagi`, Dynamic Island `Open`/`Closed`, status buka/tutup, tombol `Lewati`/`Pesan`), mohon konfirmasi apakah terjemahan `EN/ZH/JA/DE` untuk label UI tersebut boleh kami tambahkan di `js/data.js` pada Fase C (tanpa mengubah nama/harga menu asli).
