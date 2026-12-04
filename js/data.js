(function () {
  window.RIZDATHA_DATA = {
    capabilities: [
      {
        id: 'bumbu',
        code: 'KEUNGGULAN 01',
        title: 'Bumbu Segar',
        desc: 'Racikan rempah ulek harian tanpa pengawet, menjaga aroma wajan tetap autentik.',
        svgType: 'radar'
      },
      {
        id: 'cepat',
        code: 'KEUNGGULAN 02',
        title: 'Masak Cepat',
        desc: 'Disajikan panas langsung dari kompor dalam hitungan menit untuk yang sedang terburu-buru.',
        svgType: 'bars'
      },
      {
        id: 'harga',
        code: 'KEUNGGULAN 03',
        title: 'Harga Kaki Lima',
        desc: 'Porsi mengenyangkan dengan harga ramah di kantong, cocok untuk makan malam harian.',
        svgType: 'nodes'
      },
      {
        id: 'suasana',
        code: 'KEUNGGULAN 04',
        title: 'Suasana Malam',
        desc: 'Meja terbuka di tepi jalan yang hangat dan nyaman untuk singgah maupun mengobrol.',
        svgType: 'wave'
      }
    ],
    systems: [
      {
        id: 'atlas',
        code: 'MNU-01 // BEST',
        name: 'Nasi Goreng Rizdatha',
        status: 'TERSEDIA',
        brief: 'Nasi goreng asap wajan dengan telur setengah matang dan acar segar.',
        visualType: 'atlas',
        depth: 0.08,
        desc: 'Menu paling dicari di Kedai Rizdatha. Dimasak dengan api besar menggunakan kecap manis pilihan, bawang merah goreng, dan suwiran ayam kampung.',
        specs: [
          'Harga: Rp 22.000 / porsi',
          'Level pedas: 1 hingga 5 (sesuai selera)',
          'Pelengkap: Kerupuk udang & acar timun'
        ]
      },
      {
        id: 'pulse',
        code: 'MNU-02 // HOT',
        name: 'Mie Tek-Tek Malam',
        status: 'TERSEDIA',
        brief: 'Mie kuah kental berempah dengan sawi hijau dan bakso urat.',
        visualType: 'pulse',
        depth: 0.14,
        desc: 'Cocok untuk malam berangin. Kuah kaldu gurih yang dimasak perlahan bersama kemiri sangrai, telur orak-arik, dan potongan bakso urat.',
        specs: [
          'Harga: Rp 20.000 / porsi',
          'Pilihan: Kuah kental atau goreng nyemek',
          'Waktu saji: ± 7 menit'
        ]
      },
      {
        id: 'lattice',
        code: 'MNU-03 // BREW',
        name: 'Kopi Tubruk Tepi',
        status: 'TERSEDIA',
        brief: 'Kopi robusta giling kasar seduh panas, teman obrolan larut malam.',
        visualType: 'lattice',
        depth: 0.2,
        desc: 'Biji robusta sangrai medium-dark yang digiling sesaat sebelum diseduh air mendidih. Pahitnya seimbang dengan aroma karamel alami.',
        specs: [
          'Harga: Rp 10.000 / gelas',
          'Varian: Hitam polos atau susu kental',
          'Sajian: Gelas beling klasik'
        ]
      }
    ],
    stats: [
      { value: 120, suffix: '+', label: 'Porsi per malam (contoh data)' },
      { value: 14, suffix: '', label: 'Menu andalan (contoh data)' },
      { value: 5, suffix: '', label: 'Tahun berdiri (contoh data)' }
    ],
    transmissions: [
      {
        id: 'tx-01',
        quote: 'Nasi gorengnya selalu konsisten wangi asap wajan. Setiap pulang kerja malam pasti mampir ke Kedai Rizdatha.',
        author: 'Dimas Pratama (Placeholder)',
        role: 'Pelanggan Tetap — Karyawan Swasta',
        waveFreq: 2.2,
        waveAmp: 0.72,
        seed: 1
      },
      {
        id: 'tx-02',
        quote: 'Mie tek-tek kuah nyemeknya juara, bumbunya terasa segar dan porsinya pas buat anak kos.',
        author: 'Rina Maulida (Placeholder)',
        role: 'Mahasiswa — Pelanggan Sekitar',
        waveFreq: 3.6,
        waveAmp: 0.55,
        seed: 2
      },
      {
        id: 'tx-03',
        quote: 'Tempatnya sederhana di pinggir jalan tapi bersih, cepat saji, dan kopi tubruknya bikin betah ngobrol.',
        author: 'Budi Santoso (Placeholder)',
        role: 'Warga Sekitar — Pengunjung Malam',
        waveFreq: 1.5,
        waveAmp: 0.85,
        seed: 3
      }
    ],
    stories: [
      {
        id: 'st-01',
        label: 'WAJAN',
        title: 'Api & Asap Wajan',
        slides: [
          { tag: 'DAPUR 01/02', text: 'Kompor dinyalakan pukul 17.00 WIB dengan bumbu ulek segar.', visual: 'atlas', img: 'assets/images/download (72).jpg' },
          { tag: 'DAPUR 02/02', text: 'Nasi goreng pertama siap disajikan hangat dalam 5 menit.', visual: 'wave', img: 'assets/images/download (73).jpg' }
        ]
      },
      {
        id: 'st-02',
        label: 'SAMBAL',
        title: 'Ulek Cabai Rawit',
        slides: [
          { tag: 'RACIK 01/02', text: 'Cabai rawit merah dan bawang putih diulek dadakan.', visual: 'pulse', img: 'assets/images/Pastry Recipe YouTube Thumbnail for Bakeries, Cafe and Restaurant YouTube Channels.jpg' },
          { tag: 'RACIK 02/02', text: 'Tersedia level 1 sampai 5 sesuai ketahanan pedas Anda.', visual: 'atlas', img: 'assets/images/download (72).jpg' }
        ]
      },
      {
        id: 'st-03',
        label: 'KOPI',
        title: 'Seduh Malam Hari',
        slides: [
          { tag: 'SEDUH 01/02', text: 'Robusta giling kasar diseduh air 94°C di gelas beling.', visual: 'lattice', img: 'assets/images/Donut Pastry Bakery YouTube Thumbnail Design Canva Editable Template Digital Download.jpg' },
          { tag: 'SEDUH 02/02', text: 'Teman setia obrolan santai di tepi jalan hingga tengah malam.', visual: 'pulse', img: 'assets/images/Let\'s Cook Breakfast Vlog YouTube Thumbnail Bakery Cafe and Restaurant Canva Template.jpg' }
        ]
      },
      {
        id: 'st-04',
        label: 'SUASANA',
        title: 'Tepi Jalan Malam',
        slides: [
          { tag: 'KEDAI 01/01', text: 'Suasana akrab di bawah lampu tenda — Semarang.', visual: 'wave', img: 'assets/images/potrat.jpg' }
        ]
      }
    ],
    calendarEvents: {
      closedDays: [7, 14, 21, 28], // Setiap Senin libur operasional (contoh)
      events: {
        5: { tag: 'EVENT AKHIR PEKAN', title: 'Malam Kopi Tubruk & Gorengan', desc: 'Gratis pisang goreng hangat untuk setiap pembelian 2 Kopi Tubruk Tepi.' },
        12: { tag: 'MENU SPESIAL', title: 'Promo Paket Berdua', desc: '2 Nasi Goreng Rizdatha + 2 Es Teh Manis hanya Rp 42.000.' },
        17: { tag: 'HARI NASIONAL', title: 'Menu Kemerdekaan / Nasional', desc: 'Porsi ekstra telur dadar & sambal ulek spesial hari nasional.' },
        25: { tag: 'SPESIAL RAMADHAN / LIBUR', title: 'Paket Takjil & Sahur Hangat', desc: 'Buka lebih awal pukul 16.30 WIB dengan kolak hangat dan mie tek-tek.' }
      }
    },
    diagnosticQuestions: [
      {
        id: 'scale',
        question: '1. Seberapa lapar Anda saat ini?',
        options: [
          { label: 'Lapar Berat (Nasi)', rec: 'atlas' },
          { label: 'Ingin yang Hangat (Mie)', rec: 'pulse' },
          { label: 'Sekadar Ngopi', rec: 'lattice' }
        ]
      },
      {
        id: 'goal',
        question: '2. Selera rasa yang dicari?',
        options: [
          { label: 'Gurih Asap Wajan', rec: 'atlas' },
          { label: 'Kuah Pedas Berempah', rec: 'pulse' },
          { label: 'Pahit Manis Klasik', rec: 'lattice' }
        ]
      },
      {
        id: 'timeline',
        question: '3. Rencana makan?',
        options: [
          { label: 'Makan Cepat di Kedai', rec: 'pulse' },
          { label: 'Bungkus Bawa Pulang', rec: 'atlas' },
          { label: 'Nongkrong Santai', rec: 'lattice' }
        ]
      }
    ]
  };

  window.RIZDATHA_I18N = {
    id: {
      nav_home: 'Beranda',
      nav_systems: 'Menu',
      nav_about: 'Tentang',
      nav_transmissions: 'Ulasan',
      nav_contact: 'Lokasi',
      nav_cta: 'Pesan Meja',
      hero_headline: 'Rasa hangat di tepi jalan.',
      hero_sub: 'Kedai Rizdatha menyajikan hidangan rumahan, racikan bumbu segar, dan kopi seduh malam untuk siapa saja yang singgah.',
      hero_cta: 'Lihat Menu'
    },
    en: {
      nav_home: 'Home',
      nav_systems: 'Menu',
      nav_about: 'About',
      nav_transmissions: 'Reviews',
      nav_contact: 'Location',
      nav_cta: 'Book Table',
      hero_headline: 'Warm flavors by the roadside.',
      hero_sub: 'Kedai Rizdatha serves home-style dishes, fresh spice blends, and late-night brewed coffee for anyone passing by.',
      hero_cta: 'View Menu'
    },
    zh: {
      nav_home: '首页',
      nav_systems: '菜单',
      nav_about: '关于',
      nav_transmissions: '评价',
      nav_contact: '位置',
      nav_cta: '预订座位',
      hero_headline: '路边的温暖风味。',
      hero_sub: 'Kedai Rizdatha 为每一位路过的客人提供家常热食、现磨香料与深夜手冲咖啡。',
      hero_cta: '查看菜单'
    },
    ja: {
      nav_home: 'ホーム',
      nav_systems: 'メニュー',
      nav_about: '店舗案内',
      nav_transmissions: 'レビュー',
      nav_contact: 'アクセス',
      nav_cta: '席を予約',
      hero_headline: '道ばたの温かい味わい。',
      hero_sub: 'Kedai Rizdathaは、立ち寄るすべての人に家庭的な料理、新鮮なスパイス、夜更けのコーヒーをお届けします。',
      hero_cta: 'メニューを見る'
    },
    de: {
      nav_home: 'Start',
      nav_systems: 'Menü',
      nav_about: 'Über uns',
      nav_transmissions: 'Bewertungen',
      nav_contact: 'Standort',
      nav_cta: 'Tisch reservieren',
      hero_headline: 'Warmer Geschmack am Straßenrand.',
      hero_sub: 'Kedai Rizdatha serviert hausgemachte Gerichte, frische Gewürze und spät abends gebrühten Kaffee für alle Gäste.',
      hero_cta: 'Menü ansehen'
    }
  };
})();
