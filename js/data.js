(function () {
  window.RIZDATHA_DATA = {
    capabilities: [
      {
        id: 'bumbu',
        code: '01',
        title: 'Bumbu Ulek Segar',
        desc: 'Racikan rempah harian tanpa pengawet, menjaga wangi asli wajan sejak kompor menyala.',
        svgType: 'mortar'
      },
      {
        id: 'cepat',
        code: '02',
        title: 'Saji Cepat & Panas',
        desc: 'Dimasak dadakan langsung di wajan dalam hitungan menit bagi Anda yang bergegas pagi.',
        svgType: 'wok'
      },
      {
        id: 'harga',
        code: '03',
        title: 'Ramah di Kantong',
        desc: 'Porsi sarapan rumahan yang mengenyangkan dengan harga kaki lima yang jujur.',
        svgType: 'plate'
      },
      {
        id: 'suasana',
        code: '04',
        title: 'Kehangatan Fajar',
        desc: 'Meja terbuka di tepi jalan Tambakaji yang akrab menemani pagi sejak pukul 05.20 WIB.',
        svgType: 'cloche'
      }
    ],
    pantryMenu: [
      { id: 'nasi-putih', tag: 'POKOK', category: 'pokok', price: 5000, priceLabel: 'Rp 5.000', stockCount: 40, stockMax: 50, unit: 'porsi', prepMins: 1, name: 'Nasi Putih Hangat' },
      { id: 'telur-balado', tag: 'LAUK', category: 'lauk', price: 6000, priceLabel: 'Rp 6.000', stockCount: 18, stockMax: 25, unit: 'butir', prepMins: 2, name: 'Telur Balado Ulek' },
      { id: 'ayam-lengkuas', tag: 'LAUK', category: 'lauk', price: 12000, priceLabel: 'Rp 12.000', stockCount: 14, stockMax: 20, unit: 'potong', prepMins: 3, name: 'Ayam Goreng Lengkuas' },
      { id: 'orek-tempe', tag: 'LAUK', category: 'lauk', price: 4000, priceLabel: 'Rp 4.000', stockCount: 22, stockMax: 30, unit: 'porsi', prepMins: 1, name: 'Orek Tempe Kering' },
      { id: 'tongkol-suwir', tag: 'LAUK', category: 'lauk', price: 8000, priceLabel: 'Rp 8.000', stockCount: 4, stockMax: 15, unit: 'porsi', prepMins: 2, name: 'Tongkol Suwir Pedas' },
      { id: 'kopi-tubruk', tag: 'MINUMAN', category: 'minuman', price: 10000, priceLabel: 'Rp 10.000', stockCount: 18, stockMax: 24, unit: 'gelas', prepMins: 2, name: 'Kopi Tubruk Tepi' }
    ],
    todayMenu: [
      {
        id: 'nasgor',
        tag: 'BEST',
        category: 'makanan',
        price: 22000,
        priceLabel: 'Rp 22.000',
        stockCount: 16,
        stockMax: 20,
        unit: 'porsi',
        prepMins: 5,
        name: 'Nasi Goreng Rizdatha',
        desc: 'Asap wajan, telur setengah matang, acar timun segar.',
        img: 'assets/images/download (72).jpg'
      },
      {
        id: 'mietk',
        tag: 'HOT',
        category: 'makanan',
        price: 20000,
        priceLabel: 'Rp 20.000',
        stockCount: 12,
        stockMax: 18,
        unit: 'porsi',
        prepMins: 6,
        name: 'Mie Tek-Tek Pagi',
        desc: 'Kuah kaldu kental berempah dengan sawi dan bakso urat.',
        img: 'assets/images/download (73).jpg'
      },
      {
        id: 'kwetiau',
        tag: 'NEW',
        category: 'makanan',
        price: 23000,
        priceLabel: 'Rp 23.000',
        stockCount: 3,
        stockMax: 12,
        unit: 'porsi',
        prepMins: 6,
        name: 'Kwetiau Asap Wajan',
        desc: 'Kwetiau goreng api besar dengan tauge renyah dan udang.',
        img: "assets/images/Let's Cook Breakfast Vlog YouTube Thumbnail Bakery Cafe and Restaurant Canva Template.jpg"
      },
      {
        id: 'geprek',
        tag: 'SPICY',
        category: 'makanan',
        price: 21000,
        priceLabel: 'Rp 21.000',
        stockCount: 10,
        stockMax: 15,
        unit: 'porsi',
        prepMins: 4,
        name: 'Ayam Geprek Ulek',
        desc: 'Ayam goreng renyah dengan sambal rawit ulek dadakan.',
        img: 'assets/images/Pastry Recipe YouTube Thumbnail for Bakeries, Cafe and Restaurant YouTube Channels.jpg'
      },
      {
        id: 'kopi',
        tag: 'BREW',
        category: 'kopi',
        price: 10000,
        priceLabel: 'Rp 10.000',
        stockCount: 18,
        stockMax: 24,
        unit: 'gelas',
        prepMins: 2,
        name: 'Kopi Tubruk Tepi',
        desc: 'Robusta giling kasar seduh panas dalam gelas beling.',
        img: 'assets/images/Donut Pastry Bakery YouTube Thumbnail Design Canva Editable Template Digital Download.jpg'
      }
    ],
    systems: [
      {
        id: 'atlas',
        code: 'MNU-01 // BEST',
        name: 'Nasi Goreng Rizdatha',
        status: 'TERSEDIA',
        brief: 'Nasi goreng asap wajan dengan telur setengah matang dan acar segar.',
        img: 'assets/images/download (72).jpg',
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
        name: 'Mie Tek-Tek Pagi',
        status: 'TERSEDIA',
        brief: 'Mie kuah kental berempah dengan sawi hijau dan bakso urat.',
        img: 'assets/images/download (73).jpg',
        desc: 'Cocok untuk udara pagi yang sejuk. Kuah kaldu gurih yang dimasak perlahan bersama kemiri sangrai, telur orak-arik, dan potongan bakso urat.',
        specs: [
          'Harga: Rp 20.000 / porsi',
          'Pilihan: Kuah kental atau goreng nyemek',
          'Waktu saji: ± 6 menit'
        ]
      },
      {
        id: 'lattice',
        code: 'MNU-03 // BREW',
        name: 'Kopi Tubruk Tepi',
        status: 'TERSEDIA',
        brief: 'Kopi robusta giling kasar seduh panas, teman sarapan pagi.',
        img: 'assets/images/Donut Pastry Bakery YouTube Thumbnail Design Canva Editable Template Digital Download.jpg',
        desc: 'Biji robusta sangrai medium-dark yang digiling sesaat sebelum diseduh air mendidih. Pahitnya seimbang dengan aroma karamel alami.',
        specs: [
          'Harga: Rp 10.000 / gelas',
          'Varian: Hitam polos atau susu kental',
          'Sajian: Gelas beling klasik'
        ]
      }
    ],
    stats: [
      { value: 120, suffix: '+', label: 'Porsi per pagi (contoh data)' },
      { value: 14, suffix: '', label: 'Menu andalan (contoh data)' },
      { value: 5, suffix: '', label: 'Tahun berdiri (contoh data)' }
    ],
    transmissions: [
      {
        id: 'tx-01',
        quote: 'Nasi gorengnya selalu konsisten wangi asap wajan. Setiap berangkat kerja pagi pasti mampir ke Kedai Rizdatha.',
        author: 'Dimas Pratama (Placeholder)',
        role: 'Pelanggan Tetap — Karyawan Swasta',
        img: 'assets/images/download (72).jpg',
        seed: 1
      },
      {
        id: 'tx-02',
        quote: 'Mie tek-tek kuah nyemeknya juara, bumbunya terasa segar dan porsinya pas buat sarapan sebelum kuliah.',
        author: 'Rina Maulida (Placeholder)',
        role: 'Mahasiswa — Pelanggan Sekitar',
        img: 'assets/images/download (73).jpg',
        seed: 2
      },
      {
        id: 'tx-03',
        quote: 'Tempatnya sederhana di pinggir jalan tapi bersih, cepat saji, dan kopi tubruknya bikin semangat pagi.',
        author: 'Budi Santoso (Placeholder)',
        role: 'Warga Sekitar — Pengunjung Pagi',
        img: 'assets/images/Donut Pastry Bakery YouTube Thumbnail Design Canva Editable Template Digital Download.jpg',
        seed: 3
      }
    ],
    stories: [
      {
        id: 'st-01',
        label: 'WAJAN',
        title: 'Api & Asap Wajan',
        slides: [
          { tag: 'DAPUR 01/02', text: 'Kompor dinyalakan pukul 05.20 WIB dengan bumbu ulek segar.', visual: 'atlas', img: 'assets/images/download (72).jpg' },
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
        title: 'Seduh Pagi Hari',
        slides: [
          { tag: 'SEDUH 01/02', text: 'Robusta giling kasar diseduh air 94°C di gelas beling.', visual: 'lattice', img: 'assets/images/Donut Pastry Bakery YouTube Thumbnail Design Canva Editable Template Digital Download.jpg' },
          { tag: 'SEDUH 02/02', text: 'Teman setia sarapan pagi di tepi jalan Tambakaji.', visual: 'pulse', img: "assets/images/Let's Cook Breakfast Vlog YouTube Thumbnail Bakery Cafe and Restaurant Canva Template.jpg" }
        ]
      },
      {
        id: 'st-04',
        label: 'SUASANA',
        title: 'Pagi di Tambakaji',
        slides: [
          { tag: 'KEDAI 01/01', text: 'Suasana akrab di bawah tenda pagi — Semarang.', visual: 'wave', img: 'assets/images/potrat.jpg' }
        ]
      }
    ],
    calendarEvents: {
      closedDays: [7, 14, 21, 28],
      events: {
        5: { tag: 'EVENT AKHIR PEKAN', title: 'Pagi Kopi Tubruk & Gorengan', desc: 'Gratis pisang goreng hangat untuk setiap pembelian 2 Kopi Tubruk Tepi.' },
        12: { tag: 'MENU SPESIAL', title: 'Promo Sarapan Berdua', desc: '2 Nasi Goreng Rizdatha + 2 Kopi Tubruk hanya Rp 58.000.' },
        17: { tag: 'HARI NASIONAL', title: 'Menu Spesial Hari Nasional', desc: 'Porsi ekstra telur dadar & sambal ulek spesial hari nasional.' },
        25: { tag: 'SPESIAL RAMADHAN / LIBUR', title: 'Paket Sahur & Pagi Hangat', desc: 'Buka lebih awal pukul 04.00 WIB dengan menu sahur dan mie tek-tek.' }
      }
    },
    instagramPosts: [
      { id: 'ig-1', img: 'assets/images/download (72).jpg', alt: 'Nasi Goreng pagi Kedai Rizdatha', caption: 'Api pertama pukul 05.20 WIB.', likes: 128, cls: 'ig-card-1' },
      { id: 'ig-2', img: 'assets/images/potrat.jpg', alt: 'Suasana pagi di Kedai Rizdatha', caption: 'Hangatnya sarapan di tepi jalan Tambakaji.', likes: 94, cls: 'ig-card-2' },
      { id: 'ig-3', img: 'assets/images/download (73).jpg', alt: 'Mie Tek-Tek Kedai Rizdatha', caption: 'Bumbu ulek segar langsung dari wajan.', likes: 156, cls: 'ig-card-3' },
      { id: 'ig-4', img: 'assets/images/Donut Pastry Bakery YouTube Thumbnail Design Canva Editable Template Digital Download.jpg', alt: 'Kopi Tubruk Tepi', caption: 'Kopi tubruk giling kasar teman pagi.', likes: 112, cls: 'ig-card-4' }
    ]
  };

  window.RIZDATHA_I18N = {
    id: {
      nav_home: 'Beranda',
      nav_systems: 'Menu',
      nav_about: 'Cerita',
      nav_transmissions: 'Ulasan',
      nav_contact: 'Lokasi',
      nav_cta: 'Pesan Pagi',
      hero_headline: 'Rasa hangat di tepi jalan.',
      hero_sub: 'Kedai Rizdatha menyajikan sarapan rumahan, racikan bumbu segar, dan kopi tubruk hangat mulai fajar pukul 05.20 WIB.',
      hero_cta: 'Lihat Menu',
      sec_today: 'MENU HARI INI',
      sec_systems: 'Menu Pilihan',
      sec_memories: 'Cerita Dapur',
      sec_kitchen: 'Dapur Pagi & Pesanan',
      sec_stories: 'Kilas Dapur',
      sec_calendar: 'Jadwal Kedai',
      sec_reviews: 'Kata Mereka',
      sec_map: 'Temukan Kedai',
      footer_title: 'Buka Kanal Kontak'
    },
    en: {
      nav_home: 'Home',
      nav_systems: 'Menu',
      nav_about: 'Story',
      nav_transmissions: 'Reviews',
      nav_contact: 'Location',
      nav_cta: 'Morning Order',
      hero_headline: 'Warm flavors by the roadside.',
      hero_sub: 'Kedai Rizdatha serves home-style breakfast, fresh spice blends, and hot brewed coffee starting at 05:20 WIB.',
      hero_cta: 'View Menu',
      sec_today: "TODAY'S MENU",
      sec_systems: 'Signature Dishes',
      sec_memories: 'Kitchen Stories',
      sec_kitchen: 'Morning Kitchen & Order',
      sec_stories: 'Kitchen Reels',
      sec_calendar: 'Opening Schedule',
      sec_reviews: 'Guest Notes',
      sec_map: 'Find the Stall',
      footer_title: 'Open Contact Channel'
    },
    zh: {
      nav_home: '首页',
      nav_systems: '菜单',
      nav_about: '故事',
      nav_transmissions: '评价',
      nav_contact: '位置',
      nav_cta: '早餐预订',
      hero_headline: '路边的温暖风味。',
      hero_sub: 'Kedai Rizdatha 自清晨 05:20 起提供家常热食、现磨香料与热手冲咖啡。',
      hero_cta: '查看菜单',
      sec_today: '今日菜单',
      sec_systems: '招牌菜品',
      sec_memories: '厨房记忆',
      sec_kitchen: '清晨厨房与点餐',
      sec_stories: '厨房动态',
      sec_calendar: '营业日历',
      sec_reviews: '食客评价',
      sec_map: '找到小店',
      footer_title: '联系渠道'
    },
    ja: {
      nav_home: 'ホーム',
      nav_systems: 'メニュー',
      nav_about: '物語',
      nav_transmissions: 'レビュー',
      nav_contact: 'アクセス',
      nav_cta: '朝注文',
      hero_headline: '道ばたの温かい味わい。',
      hero_sub: 'Kedai Rizdathaは朝05:20から家庭的な朝食、新鮮なスパイス、温かいコーヒーをご提供します。',
      hero_cta: 'メニューを見る',
      sec_today: '本日のメニュー',
      sec_systems: 'おすすめ料理',
      sec_memories: 'キッチンの記憶',
      sec_kitchen: '朝キッチン＆注文',
      sec_stories: 'ストーリー',
      sec_calendar: '営業カレンダー',
      sec_reviews: 'お客様の声',
      sec_map: '店舗の場所',
      footer_title: 'お問い合わせ'
    },
    de: {
      nav_home: 'Start',
      nav_systems: 'Menü',
      nav_about: 'Geschichte',
      nav_transmissions: 'Bewertungen',
      nav_contact: 'Standort',
      nav_cta: 'Frühstück',
      hero_headline: 'Warmer Geschmack am Straßenrand.',
      hero_sub: 'Kedai Rizdatha serviert ab 05:20 Uhr hausgemachtes Frühstück, frische Gewürze und heißen Kaffee.',
      hero_cta: 'Menü ansehen',
      sec_today: 'TAGESMENÜ',
      sec_systems: 'Ausgewählte Gerichte',
      sec_memories: 'Küchengeschichte',
      sec_kitchen: 'Morgenküche & Bestellung',
      sec_stories: 'Küchen-Stories',
      sec_calendar: 'Öffnungszeiten',
      sec_reviews: 'Gästestimmen',
      sec_map: 'Standort finden',
      footer_title: 'Kontaktkanal'
    }
  };

  // Central lightweight pub/sub state store with localStorage persistence
  var listeners = {};
  var state = {
    theme: 'limestone',
    lang: 'id',
    seenStories: {},
    likedIg: {},
    stockMap: {},
    bookings: [],
    soundOn: false
  };

  try {
    state.theme = localStorage.getItem('rizdatha_theme') || 'limestone';
    state.lang = localStorage.getItem('rizdatha_lang') || 'id';
    state.seenStories = JSON.parse(localStorage.getItem('rizdatha_seen_stories') || '{}') || {};
    state.likedIg = JSON.parse(localStorage.getItem('rizdatha_liked_ig') || '{}') || {};
    state.stockMap = JSON.parse(localStorage.getItem('rizdatha_stock_map') || '{}') || {};
    state.bookings = JSON.parse(localStorage.getItem('rizdatha_bookings') || '[]') || [];
  } catch (e) { }

  window.RIZDATHA_STORE = {
    get: function (key) { return key ? state[key] : state; },
    set: function (key, val) {
      state[key] = val;
      try {
        if (key === 'theme') localStorage.setItem('rizdatha_theme', val);
        if (key === 'lang') localStorage.setItem('rizdatha_lang', val);
        if (key === 'seenStories') localStorage.setItem('rizdatha_seen_stories', JSON.stringify(val));
        if (key === 'likedIg') localStorage.setItem('rizdatha_liked_ig', JSON.stringify(val));
        if (key === 'stockMap') localStorage.setItem('rizdatha_stock_map', JSON.stringify(val));
        if (key === 'bookings') localStorage.setItem('rizdatha_bookings', JSON.stringify(val));
      } catch (e) { }
      if (listeners[key]) {
        listeners[key].forEach(function (fn) { fn(val); });
      }
    },
    on: function (key, fn) {
      if (!listeners[key]) listeners[key] = [];
      listeners[key].push(fn);
    }
  };
})();
