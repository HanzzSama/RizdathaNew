# Kedai Rizdatha: Konsep dan Prompt Implementasi

## A. Ringkasan Konsep

**Ide utama: "Peta Sinyal & Kehangatan Fajar."** Suasana kedai sarapan pagi (`05:20–09:00 WIB`, Tambakaji, Semarang) divisualisasikan sebagai bentang alam topografi editorial yang bersih, abstrak, interaktif, dan **zero glow**.

- **Karakter visual**: kanvas lapang adaptif tema (**Limestone** terang & **Obsidian** gelap), garis kontur topografis prosedural (2D Canvas), monolith geometris **"D"**, label vertikal tepi layar, dan satu warna aksen per tema tanpa efek *glow* atau *shadow*.
- **Konteks**: **Kedai Rizdatha** — tempat makan pinggir jalan yang menyajikan sarapan rumahan, bumbu ulek segar, dan kopi tubruk hangat. Bahasa konten: Indonesia (dengan dukungan multi-bahasa `ID / EN / ZH / JA / DE`).

| Bagian / Komponen | Identitas di Kedai Rizdatha | Visual & Interaksi Utama |
| :--- | :--- | :--- |
| Loadscreen | **WAVE MONOLITH** | Siluet `"D"` dengan strata gelombang cair SVG + cincin progres + *Liquid SVG Wave Curtain* keluar |
| Navbar + Control Center | **KEDAI OS // SETELAN** | Navbar adaptif + Panel *Control Center* 4-kolom (*soft squircle*, slider Pixel, media audio Web Audio) |
| Dynamic Island | **PULAU STATUS** | Status buka/tutup otomatis `05:20–09:00 WIB` + jam WIB + laci aksi cepat |
| `00` Hero | **ORIGIN** | Wordmark latar `"Kedai / Rizdatha"`, monolith `"D"` interaktif, CTA `Lihat Menu` |
| `01` Filosofi Pagi | **CAPABILITIES** | 4 pilar terbuka tanpa container (*Empat Pilar Rasa*) dengan ikon SVG animasi garis |
| `01B` Menu Hari Ini | **TODAY MENU** | Marquee kartu foto menu harian dengan skala fokus dinamis |
| `02` Menu Pilihan | **SELECTED SYSTEMS** | Kartu menu unggulan interaktif + modal detail komposisi |
| `03` Catatan Dapur | **FIELD NOTES** | Dek kartu kenangan (*Memories Deck*) + statistik kedai |
| `04` Kanal Terbuka | **OPEN CHANNEL** | Banner ajakan pesan/bungkus WhatsApp + kanvas gelombang konsentris |
| `05` Dapur Pagi | **KITCHEN & ORDER** | Pemantau stok live + peracik pesanan & struk salin cepat |
| `06` Kilas Dapur | **SIGNAL STORIES** | Strip *stories* dengan status `BARU` / `DIBACA` tersimpan di `localStorage` |
| `07` Jadwal Kedai | **SCHEDULE MATRIX** | Kalender bulanan status buka/tutup & agenda kedai |
| `08` Kata Mereka | **TRANSMISSIONS** | Slider testimoni pelanggan dengan avatar generatif |
| `09–10` Lokasi & IG | **MAP & INSTAGRAM** | Peta interaktif Tambakaji (mode standar/arsitektural) & galeri dengan tombol suka |
| `11` Footer | **END OF SIGNAL** | Form email validasi bergaya pill, tautan sosial, dan wordmark raksasa |

---

## B. Prompt Utama (Referensi Arsitektur Aktual)

```text
PERAN
Kamu adalah creative developer senior dan art director. Bangun landing page satu halaman
bernama "Kedai Rizdatha" sebagai project lengkap berbasis HTML5, CSS3, dan Vanilla JavaScript
yang bisa langsung dijalankan baik lewat server lokal maupun dibuka langsung via file://.

KONTEKS
Kedai Rizdatha adalah tempat makan pinggir jalan (buka 05:20–09:00 WIB di Tambakaji, Semarang)
yang menyajikan sarapan rumahan, racikan bumbu segar, dan kopi tubruk hangat.
Bahasa utama: Indonesia, dilengkapi i18n (ID, EN, ZH, JA, DE).

STACK & ARSITEKTUR
- Tanpa bundler & tanpa framework UI. Gunakan <link rel="stylesheet"> dan <script defer> berurutan
  (hindari <script type="module"> agar tetap kompatibel penuh dengan protokol file://).
- HTML semantik (index.html), CSS custom properties (css/style.css), dan JS modular (js/):
  - js/data.js     : data menu, stok, testimoni, cerita, i18n, & RIZDATHA_STORE (localStorage).
  - js/core.js     : helper bersama (showToast, reducedMotion) & Event Bus terpusat rAF-throttled.
  - js/loader.js   : loadscreen Wave Monolith + Liquid SVG Wave Curtain keluar.
  - js/visuals.js  : mesin Canvas 2D topografi (smooth noise + marching squares) + partikel.
  - js/parallax.js : engine parallax 2D ringan berbasis Idle-Sleep rAF.
  - js/main.js     : orkestrator UI, Control Center, Dynamic Island, Dapur, Kalender, Peta, & HUD.

DESIGN SYSTEM (ZERO GLOW)
- Prinsip utama: ZERO GLOW (tanpa box-shadow, tanpa text-shadow, tanpa radial glow).
  Pemisahan bidang mengandalkan kontras warna dan garis border 1px.
- Tema Limestone (Default):
  paper #F7F3EC, surface #FFFFFF, ink #171412, grey #D5CDC0, line #E2DBD0,
  signal #E63900, signal-deep #B82900.
- Tema Obsidian (Gelap):
  paper #0E1310, surface #161D19, ink #F2F3EE, grey #7C857E, line #263029,
  signal #84A98C, signal-deep #52796F.
- Transisi tema memakai View Transitions API (radial clip-path wave dari tombol pemicu,
  dengan kelas html.theme-switching untuk mencegah flicker warna).
- Font (Google Fonts): Playfair Display (display), Inter (body), JetBrains Mono (data/label).

KOMPONEN INTERAKTIF UTAMA
1. Loadscreen Wave Monolith:
   - Pre-script di <head> membaca localStorage ('rizdatha_theme') agar bebas flash warna.
   - Monolith "D" dengan strata gelombang cair + cincin progres + klik untuk ripple/percepat.
   - Keluar lewat tirai gelombang SVG (Liquid Wave Curtain) ke atas, dapat diputar ulang lewat Ctrl+K.
2. Navbar & Control Center (4-Kolom):
   - Tombol roda gigi membuka panel Control Center (soft squircle, standby terbuka saat diubah).
   - Berisi: 2x2 toggle cepat (Tema, Parallax 2D, HUD, Pulau Status), widget 2x2 Pola Kontur (01–04),
     stepper Skala Teks (A- / A / A+), tombol Reset & Command Palette (Ctrl+K), Bahasa, Pulsa Kontur,
     Lompat Pesan Pagi, slider Aliran Visual bergaya Pixel, serta kartu Web Audio ambien 3 profil.
3. Instrumen Global:
   - Dynamic Island (status buka/tutup real-time + laci menu cepat, hidden saat ditutup).
   - Floating Review Widget (tersembunyi penuh dengan [hidden] saat ditutup).
   - HUD Telemetri sudut (IntersectionObserver section aktif, koordinat pointer, jam lokal).
   - Command Palette (Ctrl+K), Smart Signal Scrollbar, dan Custom Context Menu (klik kanan).

ATURAN PERFORMA & AKSESIBILITAS
- Hentikan rAF kanvas saat tab tersembunyi atau aliran visual dijeda (flowSpeed = 0).
- Gunakan IntersectionObserver untuk deteksi section & animasi masuk; hindari layout thrashing.
- Dukung penuh prefers-reduced-motion, navigasi keyboard, aria-expanded/aria-pressed,
  serta penguncian drag/seleksi gambar global.
```
