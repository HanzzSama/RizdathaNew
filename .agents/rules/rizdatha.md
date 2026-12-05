# Aturan Proyek Kedai Rizdatha

Aturan wajib untuk seluruh pengembangan dan pemeliharaan situs **Kedai Rizdatha** (merangkum Bagian 2, 3, dan 7 spesifikasi).

## 1. Batasan Arsitektur
- **Murni HTML, CSS, JavaScript**: dilarang memakai framework, bundler, atau proses build.
- **Kompatibilitas `file://` & server lokal**: dilarang `<script type="module">`, `import`/`export`, serta `fetch`/XHR ke file lokal.
- **Urutan script klasik (`defer`)**: `js/data.js` → `js/core.js` → `js/loader.js` → `js/visuals.js` → `js/parallax.js` → `js/main.js`.
- **Namespace & enkapsulasi**: satu namespace global (`window.RIZDATHA`, dengan alias kompatibilitas untuk `RIZDATHA_*` yang ada); tiap file dibungkus IIFE. `RIZDATHA_STORE` wajib mempertahankan key `localStorage` lama (`rizdatha_theme`, `rizdatha_lang`, `rizdatha_seen_stories`, `rizdatha_liked_ig`, `rizdatha_stock_map`, `rizdatha_bookings`).
- **Struktur file runtime**: hanya `index.html`, `css/style.css`, `js/data.js`, `js/core.js`, `js/loader.js`, `js/visuals.js`, `js/parallax.js`, `js/main.js` (tidak menambah file runtime tanpa persetujuan).
- **Pembagian tanggung jawab**:
  - `data.js`: konten dan i18n (`ID/EN/ZH/JA/DE`) + `RIZDATHA_STORE`.
  - `core.js`: event bus pasif, utilitas bersama, dan satu loop `requestAnimationFrame` terpusat.
  - `loader.js`: loadscreen Wave Monolith (maksimal 2,5 detik, dapat dilewati, tidak memblokir saat font gagal).
  - `visuals.js`: mesin kanvas topografi 2D.
  - `parallax.js`: engine parallax & gerak berbasis scroll.
  - `main.js`: orkestrasi UI, modal, Dynamic Island, Control Center, Dapur Pagi/WhatsApp, dan inisialisasi.
- **Lapisan CSS**: wajib memakai `@layer reset, tokens, base, layout, components, sections, utilities, motion;`.

## 2. Sistem Desain ("Topographic Monolith & Editorial Tension")
- **Simetri vs Asimetri**:
  - **Simetri absolut** hanya di tiga jangkar: Loadscreen, Hero (`00`), dan Footer (`END OF SIGNAL`).
  - **Asimetri** di section `01–10`: pembagian kolom 7/5 atau 8/4 (~62/38), elemen menggantung di tepi, ruang negatif luas. Dua section berurutan tidak boleh memakai komposisi yang sama.
- **Grid & Garis**:
  - 12 kolom (desktop `≥1024px`), 8 kolom (tablet `640–1023px`), 4 kolom (ponsel `<640px`).
  - Garis `1px solid var(--line)` bersambung dari atas ke bawah halaman dan dimiliki satu elemen saja agar tidak menumpuk menjadi `2px`.
  - Nol scroll horizontal pada lebar `320px` sampai `2560px`; di ultrawide konten dibatasi `--max-w`, sedangkan garis dan kanvas tetap penuh.
- **Warna & Kontras**:
  - Limestone: `--paper: #F7F3EC`, `--signal: #E63900`.
  - Obsidian: `--paper: #0E1310`, `--signal: #84A98C`.
  - Satu warna aksen untuk fokus, status aktif, dan aksi utama. Semua warna (kanvas, peta, SVG, scrollbar, modal) berasal dari token CSS.
  - `#E63900` di atas `#F7F3EC` (~3,8:1) hanya boleh untuk teks besar (`≥24px` atau `≥18,66px` tebal), garis, dan ikon. Teks kecil memakai `--ink` / `--ink-muted`; dilarang memakai `#E63900` untuk label mono `10–11px`.
- **Zero Glow (Ketat)**:
  - Dilarang `box-shadow`, `text-shadow`, `drop-shadow()`, `blur()`, `backdrop-filter`, `shadowBlur` di kanvas, serta gradien neon.
  - Fokus keyboard memakai `outline: 2px solid` yang jelas.
- **Tipografi**:
  - Display `Playfair Display` (`clamp()` skala arsitektural), isi minimal `16px`, mikro `JetBrains Mono` `10–11px` uppercase tracking `0.12–0.2em` hanya untuk label/telemetri (bukan harga atau jam buka).
  - Fallback font offline & dukungan CJK (`ZH`/`JA`): huruf CJK tidak diberi `text-transform: uppercase` atau tracking lebar. Judul bahasa Jerman harus aman tanpa meluber.
- **Geometri Monolith "D"**:
  - Sisi kiri tegak lurus (`--radius-0: 0`), sisi kanan melengkung D (`--radius-d: 0 999px 999px 0`), serta `clip-path` responsif (`clipPathUnits="objectBoundingBox"` / `inset()` / `polygon()`).

## 3. Aksesibilitas dan Performa
- **WCAG 2.2 AA** pada tema Limestone maupun Obsidian.
- **Navigasi Keyboard Penuh**: modal, dialog, dan Command Palette memakai focus trap, tombol `Escape`, serta mengembalikan fokus ke pemicu saat ditutup.
- **Semantik & ARIA**: gunakan elemen semantik terlebih dahulu, ARIA hanya bila perlu; sediakan skip link.
- **Target Sentuh**: minimal `44×44px` pada semua kontrol interaktif.
- **`prefers-reduced-motion`**: matikan morph, parallax, reveal, dan View Transitions; kanvas menjadi satu frame statis.
- **Gambar**: sertakan atribut `width` dan `height`, `loading="lazy"` di bawah lipatan, dan `alt` yang bermakna.
- **Target Kinerja**: scroll 60fps, CLS `< 0.1`, nol error console, animasi hanya pada `transform`, `opacity`, dan `clip-path`.
