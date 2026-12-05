# Walkthrough — Pembangunan Ulang Kedai Rizdatha

## 1. Ringkasan Perubahan

Situs satu halaman **Kedai Rizdatha** telah ditulis ulang dari awal mengikuti arah visual **"Topographic Monolith & Editorial Tension"** sambil mempertahankan seluruh data, logika bisnis, dan kompatibilitas arsitektur (`file://` dan server lokal tanpa bundler/framework).

### File yang Dibuat / Diperbarui
- **Salinan Lama (Read-Only)**: `_legacy/` berisi salinan utuh `index.html`, `css/`, `js/`, dan `assets/` sebelum perombakan.
- **Dokumentasi & Aturan**:
  - [docs/INVENTORY.md](file:///d:/Publisher/RizdathaNew/docs/INVENTORY.md) — audit lengkap section, hook DOM, store, i18n, dan bug lama.
  - [docs/IMPLEMENTATION_PLAN.md](file:///d:/Publisher/RizdathaNew/docs/IMPLEMENTATION_PLAN.md) — rencana token, wireframe, kontrak modul, dan opsi desain.
  - [.agents/rules/rizdatha.md](file:///d:/Publisher/RizdathaNew/.agents/rules/rizdatha.md) — ringkasan batasan arsitektur, sistem desain, dan aksesibilitas/performa.
- **Runtime (8 File)**:
  - [index.html](file:///d:/Publisher/RizdathaNew/index.html) — markup semantik penuh (`Loadscreen`, `00`–`10` termasuk `05 Dapur Pagi`, `Footer END OF SIGNAL`, instrumen global, master `<clipPath id="monolith-d-clip">`, script `defer` klasik).
  - [css/style.css](file:///d:/Publisher/RizdathaNew/css/style.css) — tersusun dengan `@layer reset, tokens, base, layout, components, sections, utilities, motion;`, grid 12/8/4 kolom dengan garis `1px` terstruktur, tema Limestone & Obsidian, Zero Glow ketat, target sentuh minimum `44×44px`, bottom sheet Control Center di ponsel, dan aturan `prefers-reduced-motion`.
  - [js/data.js](file:///d:/Publisher/RizdathaNew/js/data.js) — data bersih, dimensi gambar (`imgW`/`imgH`), `config` (`Asia/Jakarta`, koordinat, `whatsappNumber: null`), 33 key `RIZDATHA_I18N` pada `ID/EN/ZH/JA/DE`, dan `RIZDATHA_STORE` (`localStorage` aman).
  - [js/core.js](file:///d:/Publisher/RizdathaNew/js/core.js) — satu loop `requestAnimationFrame` terpusat (`CORE.raf`), event bus pasif, helper waktu `Asia/Jakarta` (`getJakartaNow`, `getShopStatus`), `createFocusTrap`, dan `showToast`.
  - [js/loader.js](file:///d:/Publisher/RizdathaNew/js/loader.js) — loadscreen Wave Monolith "D" dengan batas maksimal 2,4 detik, dapat dilewati via klik/keyboard, dan berjalan di atas `CORE.raf`.
  - [js/visuals.js](file:///d:/Publisher/RizdathaNew/js/visuals.js) — kanvas topografi 2D yang membaca token CSS aktif, merespons kecepatan scroll, posisi kursor (magnetic morph ±200px & tap di sentuh), dan interpolasi preset antar section (`hero`, `kitchen`, `map`, `footer`).
  - [js/parallax.js](file:///d:/Publisher/RizdathaNew/js/parallax.js) — engine parallax idle-sleep untuk `[data-parallax]`, `[data-px-x]` (±40px), `[data-px-y]`, `[data-px-rot]`, `[data-px-scale]`.
  - [js/main.js](file:///d:/Publisher/RizdathaNew/js/main.js) — UTF-8 bersih (mojibake diperbaiki), split-line reveal yang dihitung ulang saat ganti bahasa/resize, pemulihan section `05 Dapur Pagi` + pembuat pesan WhatsApp, Dynamic Island & Kalender berbasis `Asia/Jakarta` + `closedDays`, peta topografi dual-mode (`TOPO`/`REAL`), Control Center, Command Palette, Context Menu, Review Popup, Edge Rail, dan Web Audio 3 profil.

---

## 2. Hasil Verifikasi (Bagian 8 — Kriteria Selesai)

| No | Kriteria | Status | Bukti |
| :-: | :--- | :--- | :--- |
| 1 | Semua item `INVENTORY.md` berfungsi | **SEBAGIAN DIUJI** *(Node OK / Browser TIDAK DIUJI)* | Seluruh 6 modul JS lolos uji sintaks (`node --check`) dan eksekusi `DOMContentLoaded` di `verify_all_modules.js` (0 error), serta `05 Dapur Pagi` + slip order teruji di `verify_order.js`. Interaksi UI langsung di Chrome belum dapat diuji karena `chrome_devtools` MCP gagal terhubung (`DevToolsActivePort` ENOENT). |
| 2 | Jalan lewat `file://` dan server lokal tanpa error console | **LULUS (Server HTTP & arsitektur klasik) / TIDAK DIUJI (`file://` di Chrome)** | Server HTTP lokal Node melayani `index.html` dengan status `200 OK`; tidak ada `<script type="module">`, `import`/`export`, maupun `fetch` ke file lokal. Console Chrome belum dapat diperiksa karena koneksi DevTools Chrome tidak aktif. |
| 3 | Pencarian kode: nol `box-shadow`, `text-shadow`, `backdrop-filter`, `blur(`, `drop-shadow`, `shadowBlur`, `type="module"` | **LULUS** | `Select-String` dan `verify_logic.js` pada `index.html`, `css/style.css`, dan seluruh `js/*.js` menghasilkan **0 temuan** (`requestAnimationFrame` hanya ada di `js/core.js`). |
| 4 | Screenshot di 320, 390, 768, 1440, 2560px dalam dua tema | **TIDAK DIUJI** | Agen browser gagal membuka Chrome karena `Could not find DevToolsActivePort for chrome at C:\Users\HanzzSama\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`. |
| 5 | Lima bahasa tanpa teks meluber atau key kosong | **LULUS (Kelengkapan key) / TIDAK DIUJI (Layout visual browser)** | `verify_logic.js` memverifikasi 33 key `RIZDATHA_I18N` pada `id`, `en`, `zh`, `ja`, `de` dan seluruh atribut `data-i18n` di `index.html` terisi penuh (`TOTAL FAILURES: 0`). Pemeriksaan meluber secara visual di browser belum dapat diambil. |
| 6 | Navigasi penuh dengan keyboard dan mode reduced-motion | **LULUS (Struktur kode) / TIDAK DIUJI (Simulasi langsung di Chrome)** | Focus trap (`createFocusTrap`) + `Escape` + kembalikan fokus terpasang pada modal, story viewer, Command Palette, Review Popup, dan Control Center; aturan `prefers-reduced-motion` mematikan morph, parallax, reveal, View Transitions, dan merender kanvas 1 frame statis. |
| 7 | Uji pesan WhatsApp dan status buka pada `05:19`, `05:20`, `09:00`, `09:01` WIB & aturan hari libur | **LULUS** | `verify_logic.js` memverifikasi `getShopStatus` zona `Asia/Jakarta`: `05:19` → tutup, `05:20` → buka, `09:00` → tutup, `09:01` → tutup, tanggal libur `7` (`06:00 WIB`) → tutup libur. `verify_order.js` memverifikasi format slip pesan (`Kedai Rizdatha: ... — Total Rp ...`, `#KDR-...`) dan URL `https://wa.me/...` (serta fallback aman saat `whatsappNumber` masih `null`). |

---

## 3. Catatan Tindak Lanjut untuk Anda

1. **Nomor WhatsApp**: Isi `RIZDATHA_DATA.config.whatsappNumber` di [js/data.js](file:///d:/Publisher/RizdathaNew/js/data.js#L6) dengan nomor resmi Kedai Rizdatha (contoh `'6281234567890'`) agar tombol `Pesan via WhatsApp ↗` langsung membuka `https://wa.me/...`.
2. **Verifikasi Screenshot & Browser Nyata**: Untuk menjalankan pengambilan screenshot di `320`, `390`, `768`, `1440`, `2560px` pada tema Limestone dan Obsidian, pastikan Google Chrome berjalan dengan remote debugging aktif (`chrome://inspect/#remote-debugging`) dan setujui dialog *"Allow remote debugging?"*.
