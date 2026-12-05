PERAN & KONTEKS
Bertindaklah sebagai Principal Creative Developer, Art Director, dan UI/UX Architect (gunakan panduan UI/UX Pro Max). Tugasmu adalah merombak total sistem visual dan tata letak (art direction & layout overhaul) dari proyek web satu halaman "Kedai Rizdatha" (kedai sarapan pagi 05:20–09:00 WIB di Tambakaji, Semarang) agar seluruh elemen terasa sinkron, minimalis, abstrak, ekspresif, inovatif, dan interaktif tanpa merusak logika bisnis serta kompatibilitas arsitektur yang sudah ada.

FILOSOFI VISUAL & KOMPOSISI BARU ("TOPOGRAPHIC MONOLITH & EDITORIAL TENSION")

1. Dialektika Simetris & Asimetris (Tension & Balance):
   - Gunakan struktur grid arsitektural 12-kolom yang tegas dengan garis rambut 1px (hairline rules) yang saling terhubung dari atas hingga bawah halaman.
   - Terapkan keseimbangan kontras: gunakan komposisi SIMETRIS absolut pada titik jangkar utama (Loadscreen Wave Monolith, Hero Monolith "D", dan Footer "END OF SIGNAL") untuk menciptakan kesan monumental dan tenang; lalu tabrakkan dengan ritme ASIMETRIS editorial (offset grid, rasio golden-section 62/38, elemen menggantung di tepi, dan ruang negatif yang luas/bernapas) pada bagian konten (01 s/d 10) agar mata terus bergerak dinamis.
2. Monolith & Bentuk Abstrak Ekspresif:
   - Jadikan bentuk geometris "D" (Monolith Rizdatha) sebagai benang merah visual yang berevolusi di setiap section: dari siluet cair di Loadscreen, jendela potong (clip-path/mask) pada foto makanan di Menu Pilihan, penanda aktif di Kalender & Peta, hingga bentuk tombol interaksi mikro.
   - Bangun kanvas 2D topografi (`js/visuals.js`) bukan sekadar latar pasif, melainkan merespons kecepatan scroll, posisi kursor, dan bagian yang sedang aktif (misalnya garis kontur merapat membentuk gelombang uap kopi saat di bagian Dapur Pagi).
3. Minimalisme "Zero Glow" & Sinkronisasi Warna Ketat:
   - DILARANG KERAS menggunakan `box-shadow`, `text-shadow`, `backdrop-filter` blur yang kabur, atau gradien neon/glow.
   - Pemisahan ruang hanya boleh menggunakan: kontras permukaan (`--paper` vs `--surface`), garis presisi `1px solid var(--line)`, tipografi ekspresif (kontras ukuran ekstrem antara `Playfair Display` raksasa dengan `JetBrains Mono` mikro 10px–11px berjarak huruf lebar), serta warna aksen tunggal (`--signal`) yang dipakai secara disiplin sebagai titik fokus interaksi.
   - Pastikan transisi tema Limestone (#F7F3EC / #E63900) dan Obsidian (#0E1310 / #84A98C) sinkron 100% di seluruh komponen: kanvas topografi, peta, ikon SVG, Dynamic Island, Control Center, hingga modal dan scrollbar.

INTERAKTIVITAS & MIKRO-ANIMASI INOVATIF

1. Tipografi Kinetik & Ekspresif:
   - Judul besar tiap section memiliki efek _split-line reveal_ (muncul dari balik garis batas horizontal tanpa bayangan) serta pergeseran paralaks horizontal halus saat di-scroll.
   - Label vertikal tepi layar (edge rail) berfungsi sebagai indikator progres baca dan koordinat topografi aktif secara real-time.
2. Transformasi Komponen Utama agar Lebih Kohesif:
   - Hero (`00`): Susun ulang dengan wordmark "Kedai / Rizdatha" berskala arsitektural, Monolith "D" interaktif di tengah yang berubah bentuk/pola kontur saat kursor mendekat (magnetic morph), dan data telemetri pagi di sudut-sudut grid.
   - Filosofi Pagi (`01`) & Menu (`01B` - `02`): Hilangkan kotak kartu yang membosankan. Gunakan garis pembatas grid terbuka, nomor indeks raksasa bergaya editorial, dan pratinjau gambar bermasker bentuk monolith abstrak yang berputar/bergeser halus saat di-hover.
   - Dapur Pagi (`05`), Kalender (`07`), & Peta (`09`): Ubah tampilannya menyerupai instrumen kartografi/stasiun cuaca pagi yang bersih—garis tegas, indikator status titik solid, dan interaksi klik yang terasa taktil (seperti menekan sakelar mekanis dengan pergeseran border 1px, bukan bayangan).
   - Control Center & Dynamic Island: Pertahankan fungsi lengkapnya, namun selaraskan sudut-sudutnya dengan geometri monolith (perpaduan sudut tajam 0px dan lengkung L-curve / D-curve khas Rizdatha) serta grid 1px yang presisi.

BATASAN TEKNIS & ARSITEKTUR (WAJIB DIPATUHI)

- Pertahankan arsitektur multi-file tanpa bundler dan tanpa `<script type="module">` agar tetap jalan mulus via protokol `file://` maupun server lokal (`index.html`, `css/style.css`, `js/data.js`, `js/core.js`, `js/loader.js`, `js/visuals.js`, `js/parallax.js`, `js/main.js`).
- Pertahankan seluruh fitur fungsional yang ada: i18n (ID/EN/ZH/JA/DE), `RIZDATHA_STORE` (localStorage), View Transitions API saat ganti tema, Web Audio ambient 3 profil, Command Palette (`Ctrl+K`), Custom Context Menu, WhatsApp order builder, dan aksesibilitas (`prefers-reduced-motion`, ARIA attributes, navigasi keyboard).

LANGKAH EKSEKUSI

1. Audit struktur `index.html`, `css/style.css`, dan modul `js/` yang ada terlebih dahulu agar tidak ada ID, class hook JS, atau fungsi yang terputus.
2. Rancang ulang sistem variabel CSS (`--radius-*`, `--grid-gap`, skala tipografi fluid `clamp()`, dan token garis) agar seluruh halaman mematuhi aturan Zero Glow dan harmoni simetri-asimetri.
3. Perbarui `index.html` dan `css/style.css` untuk menerapkan tata letak baru, diikuti penyelarasan animasi kanvas & interaksi di `js/visuals.js`, `js/parallax.js`, dan `js/main.js`.
4. Pastikan tampilan responsif tetap terjaga dengan baik dari layar ultrawide desktop hingga ponsel tanpa menghilangkan karakter editorial dan topografinya.
