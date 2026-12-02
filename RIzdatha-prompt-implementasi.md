# RIzdatha: Konsep dan Prompt Implementasi

## A. Ringkasan konsep

**Ide utama: "Peta sinyal".** Data digambarkan sebagai bentang alam. Garis kontur adalah medannya, telemetry adalah instrumennya, tipografi raksasa adalah arsitekturnya.

- Dari gambar 2: urutan dan susunan section.
- Dari gambar 1: kanvas terang yang lapang, huruf raksasa abu-abu, satu objek bundar sebagai fokus, label vertikal di tepi, satu warna aksen.
- Asumsi: RIzdatha adalah studio data dan teknologi kreatif. Ganti bagian KONTEKS bila bidangnya lain.

| Section (gambar 2) | Versi RIzdatha | Visual unik |
|---|---|---|
| Navbar + Hero | 00 / ORIGIN | Orb kontur menggantikan huruf D |
| Strip 4 fitur | 01 / CAPABILITIES | 4 instrumen mini |
| Popular Dishes | 02 / SELECTED SYSTEMS | 3 kartu artefak generatif |
| About + statistik | 03 / FIELD NOTES | Irisan topografi berlapis |
| Banner promo | 04 / OPEN CHANNEL | Blok gelap dengan gelombang sinyal |
| Testimoni | 05 / TRANSMISSIONS | Osiloskop dan kutipan besar |
| Footer + subscribe | 06 / END OF SIGNAL | Wordmark raksasa terpotong |

## B. Prompt utama (salin semua isi blok di bawah)

```text
PERAN
Kamu adalah creative developer senior dan art director. Bangun landing page satu halaman
bernama "RIzdatha" sebagai project lengkap yang bisa langsung dijalankan.

KONTEKS
RIzdatha adalah studio data dan teknologi kreatif. Bahasa konten: Indonesia, dengan label
teknis pendek berbahasa Inggris. Tulis nama persis "RIzdatha"; wordmark display boleh
huruf kapital semua.

STACK
- Vite + TypeScript, HTML semantik, CSS biasa dengan custom properties. Tanpa framework UI.
- GSAP + ScrollTrigger untuk animasi, Lenis untuk smooth scroll.
- Canvas 2D dan SVG untuk semua visual. Kontur dibuat prosedural (simplex noise +
  marching squares). Tanpa foto stok dan tanpa aset berhak cipta.

DESIGN SYSTEM
- Warna: paper #F4F4F1, surface #FFFFFF, ink #111315, grey #A9AEB8, line #DADBD6,
  signal #FF5A1F (aksen dekoratif dan teks besar), signal-deep #B93A0B (teks kecil
  dan tombol berteks putih).
- Font (Google Fonts): Space Grotesk untuk display, Inter untuk body,
  JetBrains Mono untuk data dan label.
- Skala: display clamp(4rem, 17vw, 17rem); H2 clamp(2.25rem, 5vw, 4.5rem);
  body 1rem; label 0.75rem uppercase, letter-spacing 0.14em.
- Grid 12 kolom, max-width 1440px, ruang kosong luas, garis 1px, radius 2px atau penuh.
- Gaya: minimalis, abstrak, editorial-teknis. Aksen signal maksimal sekitar 10% bidang.
- Elemen berulang: garis kontur, crosshair, koordinat, tick ruler, nomor section,
  label vertikal di tepi layar.

STRUKTUR DAN ANIMASI
Navbar: logo, menu (Beranda, Sistem, Tentang, Transmisi, Kontak), tombol "Mulai Proyek".
Transparan di atas, menjadi solid saat scroll. Menu hamburger di mobile.

00 ORIGIN (hero, 100svh)
- Kata raksasa "RIZDATHA" abu-abu. Huruf D diganti orb kontur berbentuk D warna signal.
- Headline kecil "Membaca pola, membentuk arah." dan CTA "Jelajahi Sistem".
- Label vertikal di kiri, 4 titik selector bundar yang mengganti pola kontur.
- Parallax: 4 lapisan (kontur latar 0.2x, wordmark 0.5x, orb 0.8x, partikel 1.2x).
  Orb dan kontur mengikuti pointer secara halus.

01 CAPABILITIES (strip 4 kolom yang menimpa batas bawah hero)
- Data, Interface, Automation, Visual. Masing-masing punya instrumen SVG mini:
  radar, bar meter, node graph, waveform.
- Parallax: tiap kolom naik dengan kecepatan berbeda; garis instrumen tergambar saat masuk.

02 SELECTED SYSTEMS (intro di kiri, 3 kartu di kanan)
- Kartu: "Atlas", "Pulse", "Lattice". Visual: medan topografi, cincin orbit, kisi isometrik.
- Tiap kartu punya kode, status, tombol "+" yang membuka detail.
- Parallax: kartu bergerak pada kedalaman berbeda, tilt 3D mengikuti pointer.

03 FIELD NOTES (visual kiri, teks tengah, 3 statistik kanan)
- Visual: 6 lapisan irisan kontur yang merenggang saat scroll (exploded view).
- Statistik count-up, diberi label "contoh data": 24 proyek, 12 sistem aktif, 4 disiplin.
- Parallax: section di-pin singkat di desktop.

04 OPEN CHANNEL (banner lebar, latar ink)
- Teks besar "KANAL TERBUKA", subteks "Konsultasi awal untuk proyek baru", tombol CTA.
- Visual: gelombang sinyal dan lingkaran konsentris.
- Parallax: teks outline bergeser horizontal berlawanan arah dengan scroll.

05 TRANSMISSIONS (judul kiri, kutipan tengah, tombol panah kanan)
- Slider 3 testimoni, semuanya ditandai jelas sebagai "Contoh testimoni" dengan nama
  placeholder. Avatar berupa pola generatif.
- Visual: garis osiloskop berubah bentuk setiap ganti slide.
- Parallax: tanda kutip raksasa bergerak lambat.

06 END OF SIGNAL (footer, latar ink)
- Logo, form email dengan validasi (tanpa backend, beri komentar tempat integrasinya),
  tautan sosial placeholder, legal.
- Parallax: wordmark raksasa naik terungkap dari bawah.

HUD TELEMETRY GLOBAL
Panel kecil tetap di sudut: persen scroll, nama section aktif, koordinat pointer,
jam lokal. Semua nilai harus nyata dari browser, bukan angka acak. Sembunyikan di mobile.

ATURAN TEKNIS
- Responsif untuk 360, 768, 1024, 1440px. Tanpa scroll horizontal.
- Mobile: kurangi lapisan parallax, matikan pinning, tilt, dan efek pointer.
- prefers-reduced-motion: matikan parallax dan smooth scroll, tampilkan keadaan akhir.
- Target 60fps: animasikan hanya transform dan opacity, batasi devicePixelRatio ke 2,
  hentikan canvas yang di luar viewport (IntersectionObserver).
- Sinkronkan Lenis dengan ticker GSAP dan ScrollTrigger.
- Aksesibilitas: kontras WCAG AA, navigasi keyboard, fokus terlihat, aria-label,
  canvas dekoratif aria-hidden, konten tetap terbaca bila animasi gagal.

STRUKTUR FILE
rizdatha/
  index.html
  package.json
  tsconfig.json
  README.md
  src/main.ts
  src/styles/{tokens,base,layout,sections}.css
  src/core/{scroll,pointer,reducedMotion,canvas}.ts
  src/visuals/{contour,instruments,artifacts,strata,signal,scope}.ts
  src/sections/{nav,hero,capabilities,systems,notes,channel,transmissions,footer,hud}.ts
  src/data/content.ts

CARA KERJA
Kerjakan bertahap dan berhenti setelah tiap tahap untuk menunggu konfirmasi:
1. Setup project, token desain, kerangka HTML semua section.
2. Engine scroll, kontur, hero, dan HUD.
3. Section 01 sampai 03.
4. Section 04 sampai footer.
5. Responsif, aksesibilitas, performa, README.
Selalu tulis isi file secara utuh dengan path-nya. Tanpa "..." atau TODO kosong.
Pastikan "npm run build" berhasil di akhir tiap tahap.

KRITERIA SELESAI
- Semua section ada, masing-masing punya visual dan parallax yang berbeda.
- Tidak ada error di console maupun saat build.
- Tampilan terasa lapang dan minimalis, bukan penuh dekorasi.
```

## C. Prompt lanjutan (dipakai bila perlu)

**Visual terlalu ramai**
> Kurangi dekorasi 40%. Perbesar ruang kosong, turunkan opacity kontur latar, sisakan satu titik fokus per section.

**Parallax kurang terasa**
> Perbesar selisih kecepatan antar lapisan di hero, systems, dan notes. Gunakan scrub yang halus. Jangan ubah layout.

**Scroll patah-patah**
> Audit performa. Cari animasi yang memicu layout, loop canvas yang tetap jalan di luar layar, dan ScrollTrigger ganda. Perbaiki dan jelaskan perubahannya.

**Cek mobile**
> Periksa lebar 360px. Perbaiki teks terpotong, overflow horizontal, dan area sentuh di bawah 44px.

## D. Cara pakai
1. Tempel prompt B ke AI coding pilihan Anda.
2. Lampirkan kedua gambar referensi, lalu tulis: "Gambar 1 untuk gaya, gambar 2 untuk susunan layout."
3. Setelah tiap tahap, jalankan `npm install` (sekali) dan `npm run dev`, cek hasilnya, baru lanjut.
