(function () {
  /* ---------- DATA PRODUK ---------- */
  var CATS = ['Karpet Mobil', 'Interior', 'Eksterior', 'Pelindung', 'Elektronik'];
  var COLORS = { 'Karpet Mobil': ['#3c6e71', '#284b63'], 'Interior': ['#6099be', '#284b63'], 'Eksterior': ['#7bb6b9', '#3c6e71'], 'Pelindung': ['#95bbd4', '#3e7397'], 'Elektronik': ['#a7ced1', '#30595b'] };
  var RAW = [
    ['Karpet Mobil 7D Full Cover SUV', 'Karpet Mobil', 474000, 1000000, 5.0, 320],
    ['Karpet Mobil Premium MPV 3 Baris', 'Karpet Mobil', 2574000, 6000000, 5.0, 19],
    ['Karpet Mobil Custom Sedan', 'Karpet Mobil', 2174000, 6000000, 4.9, 12],
    ['Karpet Bagasi Anti Air', 'Karpet Mobil', 274000, 580000, 4.7, 130],
    ['Karpet Lumpur Mud Guard Set', 'Eksterior', 154000, 360000, 4.9, 480],
    ['Mud Guard Depan Belakang', 'Eksterior', 104000, 260000, 4.9, 210],
    ['Spoiler Belakang Glossy Black', 'Eksterior', 1274000, 2600000, 5.0, 6],
    ['Lampu Grill Tengah LED', 'Eksterior', 1374000, 2800000, 5.0, 4],
    ['Cover Spion Chrome', 'Eksterior', 174000, 256000, 5.0, 31],
    ['Muffler Cutter Stainless', 'Eksterior', 159000, 400000, 4.5, 15],
    ['Door Sill Plate Lampu LED', 'Eksterior', 354000, 760000, 4.7, 44],
    ['Lis List Front Bumper', 'Eksterior', 174000, 256000, 5.0, 9],
    ['Lower Center Console Multitray', 'Interior', 274000, 600000, 5.0, 25],
    ['Backseat Folding Table', 'Interior', 1274000, 2600000, 5.0, 19],
    ['Silicone Tailgate Storage 4 Pcs', 'Interior', 774000, 1500000, 5.0, 8],
    ['Dashboard Pad Silicone', 'Interior', 154000, 360000, 5.0, 150],
    ['Cup Holder Silicone Anti Slip', 'Interior', 154000, 360000, 5.0, 160],
    ['Seat Gap Filler Multifungsi', 'Interior', 304000, 680000, 5.0, 38],
    ['Adjustable Headrest Pillow', 'Interior', 874000, 1166000, 5.0, 33],
    ['Storage Elite Series', 'Interior', 104000, 260000, 5.0, 260],
    ['Car Back Seat Trash Bag Hanger', 'Interior', 144000, 338000, 5.0, 270],
    ['Armrest Cushion Konsol', 'Interior', 274000, 600000, 5.0, 13],
    ['Center Console Box Multitray', 'Interior', 94000, 154000, 4.9, 520],
    ['Door Lock Absorber Series 003', 'Pelindung', 74000, 200000, 5.0, 130],
    ['Absorber Series Anti Bising', 'Pelindung', 74000, 200000, 4.9, 110],
    ['Engine Heat Insulation Aluminium', 'Pelindung', 674000, 1480000, 5.0, 14],
    ['Crank Guard Aluminium', 'Pelindung', 1274000, 2600000, 5.0, 10],
    ['Cross Bar Kaki Pelindung', 'Pelindung', 2174000, 4490000, 5.0, 3],
    ['Hood Damper Penahan Kap Mesin', 'Pelindung', 654000, 1360000, 5.0, 11],
    ['Outer Handle Premium', 'Pelindung', 220700, 245700, 5.0, 3],
    ['Rear Door Sill Protector', 'Pelindung', 344000, 740000, 5.0, 10],
    ['Auto Headlamp Otomatis', 'Elektronik', 674000, 1400000, 5.0, 8],
    ['Dashcam Full HD Depan Belakang', 'Elektronik', 599000, 1200000, 4.8, 90],
    ['Charger Mobil Fast Charging 65W', 'Elektronik', 89000, 180000, 4.9, 700],
    ['Holder HP Magnetik Dashboard', 'Elektronik', 69000, 150000, 4.8, 410],
    ['Sensor Parkir Belakang 4 Titik', 'Elektronik', 249000, 520000, 4.7, 52],
    ['Kamera Mundur Night Vision', 'Elektronik', 329000, 690000, 4.8, 61],
    ['Compressor Ban Portable', 'Elektronik', 289000, 600000, 4.9, 140],
    ['Lampu Kabin Ambient LED', 'Elektronik', 119000, 260000, 4.6, 98],
    ['Jump Starter Mini 12V', 'Elektronik', 459000, 900000, 4.9, 77],
    ['Sunshade Windshield Lipat', 'Pelindung', 79000, 160000, 4.8, 340],
    ['Cover Mobil Anti UV Outdoor', 'Pelindung', 399000, 800000, 4.8, 66],
    ['Sarung Jok Kulit Sintetis Set', 'Interior', 1299000, 2600000, 4.9, 27]
  ];
  var FOLDER_PRODUCTS = [
    {
      name: 'Otoproject - Car Big Cup Holder Adjustable',
      cat: 'Interior',
      price: 185000,
      old: 350000,
      rate: 4.9,
      sold: 240,
      desc: 'Cup holder mobil adjustable yang dapat menampung botol minum berukuran besar, tumbler, hingga mug dengan mekanisme pengunci stabil agar tidak tumpah saat berkendara.',
      slides: [
        'assets/marketplace/CAR BIG CUP HOLDER ADJUSTABLE/SLIDE 1.webp',
        'assets/marketplace/CAR BIG CUP HOLDER ADJUSTABLE/SLIDE 2.webp',
        'assets/marketplace/CAR BIG CUP HOLDER ADJUSTABLE/SLIDE 3.webp',
        'assets/marketplace/CAR BIG CUP HOLDER ADJUSTABLE/SLIDE 4.webp',
        'assets/marketplace/CAR BIG CUP HOLDER ADJUSTABLE/SLIDE 5.webp'
      ]
    },
    {
      name: 'Otoproject - Car Console Storage',
      cat: 'Interior',
      price: 274000,
      old: 550000,
      rate: 5.0,
      sold: 180,
      desc: 'Organizer konsol tengah mobil dengan sekat rapi untuk menyimpan smartphone, kartu tol, kunci, dan barang kecil lainnya agar kabin selalu tertata.',
      slides: [
        'assets/marketplace/CAR CONSOLE STORAGE/SLIDE 1.webp',
        'assets/marketplace/CAR CONSOLE STORAGE/SLIDE 2.webp',
        'assets/marketplace/CAR CONSOLE STORAGE/SLIDE 3.webp',
        'assets/marketplace/CAR CONSOLE STORAGE/SLIDE 4.webp',
        'assets/marketplace/CAR CONSOLE STORAGE/SLIDE 5.webp'
      ]
    },
    {
      name: 'Otoproject - Car Eyeglasses Card Holder',
      cat: 'Interior',
      price: 89000,
      old: 175000,
      rate: 4.9,
      sold: 410,
      desc: 'Klip penjepit kacamata dan kartu (e-toll/parkir) yang dipasang di sun visor mobil. Praktis dijangkau dengan satu tangan tanpa menghalangi pandangan.',
      slides: [
        'assets/marketplace/CAR EYEGLASSES CARD HOLDER/SLIDE 1.webp',
        'assets/marketplace/CAR EYEGLASSES CARD HOLDER/SLIDE 2.webp',
        'assets/marketplace/CAR EYEGLASSES CARD HOLDER/SLIDE 3.webp',
        'assets/marketplace/CAR EYEGLASSES CARD HOLDER/SLIDE 4.webp',
        'assets/marketplace/CAR EYEGLASSES CARD HOLDER/SLIDE 5.webp'
      ]
    },
    {
      name: 'Otoproject - Car Seat Gap Filler Multifunction',
      cat: 'Interior',
      price: 304000,
      old: 680000,
      rate: 5.0,
      sold: 320,
      desc: 'Penutup celah antara jok dan konsol tengah yang dilengkapi slot penyimpanan multifungsi serta lubang kabel charger, mencegah barang jatuh ke kolong jok.',
      slides: [
        'assets/marketplace/CAR SEAT GAP FILLER MULTIFUNCTION/SLIDE 1.webp',
        'assets/marketplace/CAR SEAT GAP FILLER MULTIFUNCTION/SLIDE 2.webp',
        'assets/marketplace/CAR SEAT GAP FILLER MULTIFUNCTION/SLIDE 3.webp',
        'assets/marketplace/CAR SEAT GAP FILLER MULTIFUNCTION/SLIDE 4.webp',
        'assets/marketplace/CAR SEAT GAP FILLER MULTIFUNCTION/SLIDE 5.webp',
        'assets/marketplace/CAR SEAT GAP FILLER MULTIFUNCTION/SLIDE 6.webp',
        'assets/marketplace/CAR SEAT GAP FILLER MULTIFUNCTION/SLIDE 7.webp'
      ]
    },
    {
      name: 'Otoproject - Center Console Armrest',
      cat: 'Interior',
      price: 425000,
      old: 850000,
      rate: 4.9,
      sold: 145,
      desc: 'Sandaran tangan konsol tengah berlapis kulit sintetis empuk dengan ruang penyimpanan tambahan di dalamnya, memberikan kenyamanan ekstra saat perjalanan jauh.',
      slides: [
        'assets/marketplace/CENTER CONSOLE ARMREST/SLIDE (1).webp',
        'assets/marketplace/CENTER CONSOLE ARMREST/SLIDE (2).webp',
        'assets/marketplace/CENTER CONSOLE ARMREST/SLIDE (3).webp',
        'assets/marketplace/CENTER CONSOLE ARMREST/SLIDE (4).webp',
        'assets/marketplace/CENTER CONSOLE ARMREST/SLIDE (5).webp',
        'assets/marketplace/CENTER CONSOLE ARMREST/SLIDE (6).webp'
      ]
    },
    {
      name: 'Otoproject - Chery Q Rear Trunk Organizer',
      cat: 'Interior',
      price: 495000,
      old: 950000,
      rate: 5.0,
      sold: 78,
      desc: 'Kotak penyimpanan bagasi belakang yang kokoh dan dapat dilipat, menjaga barang belanjaan, perlengkapan darurat, dan peralatan mobil tetap rapi di bagasi.',
      slides: [
        'assets/marketplace/CHERY Q - REAR TRUNK ORGANIZER/SLIDE 1.webp',
        'assets/marketplace/CHERY Q - REAR TRUNK ORGANIZER/SLIDE 2.webp',
        'assets/marketplace/CHERY Q - REAR TRUNK ORGANIZER/SLIDE 3.webp',
        'assets/marketplace/CHERY Q - REAR TRUNK ORGANIZER/SLIDE 4.webp',
        'assets/marketplace/CHERY Q - REAR TRUNK ORGANIZER/SLIDE 5.webp',
        'assets/marketplace/CHERY Q - REAR TRUNK ORGANIZER/SLIDE 6.webp',
        'assets/marketplace/CHERY Q - REAR TRUNK ORGANIZER/SLIDE 7.webp'
      ]
    },
    {
      name: 'Otoproject - Memorize Suction Cup Phone Holder',
      cat: 'Elektronik',
      price: 169000,
      old: 340000,
      rate: 4.9,
      sold: 510,
      desc: 'Phone holder dashboard/kaca dengan suction cup daya rekat kuat dan lengan fleksibel 360 derajat, mengunci smartphone otomatis dengan stabil di jalan bergelombang.',
      slides: [
        'assets/marketplace/MEMORIZE SUCTION CUP PHONE HOLDER/SLIDE 1.webp',
        'assets/marketplace/MEMORIZE SUCTION CUP PHONE HOLDER/SLIDE 2.webp',
        'assets/marketplace/MEMORIZE SUCTION CUP PHONE HOLDER/SLIDE 3.webp',
        'assets/marketplace/MEMORIZE SUCTION CUP PHONE HOLDER/SLIDE 4.webp',
        'assets/marketplace/MEMORIZE SUCTION CUP PHONE HOLDER/SLIDE 5.webp',
        'assets/marketplace/MEMORIZE SUCTION CUP PHONE HOLDER/SLIDE 6.webp',
        'assets/marketplace/MEMORIZE SUCTION CUP PHONE HOLDER/SLIDE 7.webp',
        'assets/marketplace/MEMORIZE SUCTION CUP PHONE HOLDER/SLIDE 8.webp',
        'assets/marketplace/MEMORIZE SUCTION CUP PHONE HOLDER/SLIDE 9.webp'
      ]
    },
    {
      name: 'Otoproject - Chery Q Rear Door Sill (RDS)',
      cat: 'Pelindung',
      price: 345000,
      old: 690000,
      rate: 5.0,
      sold: 64,
      desc: 'Pelindung ambang pintu belakang (Rear Door Sill) khusus Chery Q yang melindungi area pijakan pintu dari goresan sepatu dan benturan barang keluar-masuk kabin.',
      slides: [
        'assets/marketplace/CHERY Q - RDS/SLIDE 1.webp',
        'assets/marketplace/CHERY Q - RDS/SLIDE 2.webp',
        'assets/marketplace/CHERY Q - RDS/SLIDE 3.webp',
        'assets/marketplace/CHERY Q - RDS/SLIDE 4.webp'
      ]
    },
    {
      name: 'Otoproject - Hilux Fog Lamp LED',
      cat: 'Eksterior',
      price: 1250000,
      old: 2450000,
      rate: 4.9,
      sold: 92,
      desc: 'Lampu kabut (Fog Lamp) LED presisi untuk Toyota Hilux dengan pencahayaan terang dan fokus, membantu visibilitas berkendara saat hujan deras maupun kabut tebal.',
      slides: [
        'assets/marketplace/HILUX - FOG LAMP/SLIDE 1.webp',
        'assets/marketplace/HILUX - FOG LAMP/SLIDE 2.webp',
        'assets/marketplace/HILUX - FOG LAMP/SLIDE 3.webp'
      ]
    },
    {
      name: 'Otoproject - iCar V23 Retractable Mirror',
      cat: 'Eksterior',
      price: 1850000,
      old: 3600000,
      rate: 5.0,
      sold: 38,
      desc: 'Spion lipat otomatis (Retractable Mirror) khusus iCar V23 dengan motor halus dan presisi OEM fit, memudahkan saat parkir di ruang sempit.',
      slides: [
        'assets/marketplace/ICAR V23 - RETRACTABLE MIRROR/SLIDE 7.webp',
        'assets/marketplace/ICAR V23 - RETRACTABLE MIRROR/SLIDE 8.webp',
        'assets/marketplace/ICAR V23 - RETRACTABLE MIRROR/SLIDE 9.webp',
        'assets/marketplace/ICAR V23 - RETRACTABLE MIRROR/SLIDE 10.webp',
        'assets/marketplace/ICAR V23 - RETRACTABLE MIRROR/SLIDE 11.webp',
        'assets/marketplace/ICAR V23 - RETRACTABLE MIRROR/SLIDE 12.webp'
      ]
    }
  ];

  var PRODUCTS = FOLDER_PRODUCTS.map(function (fp, i) {
    return {
      id: i,
      name: fp.name,
      cat: fp.cat,
      price: fp.price,
      old: fp.old,
      rate: fp.rate,
      sold: fp.sold,
      order: i,
      disc: Math.round((1 - fp.price / fp.old) * 100),
      desc: fp.desc,
      slides: fp.slides
    };
  }).concat(RAW.slice(FOLDER_PRODUCTS.length).map(function (r, idx) {
    var i = idx + FOLDER_PRODUCTS.length;
    return {
      id: i,
      name: 'Gerushop - ' + r[0],
      cat: r[1],
      price: r[2],
      old: r[3],
      rate: r[4],
      sold: r[5],
      order: i,
      disc: Math.round((1 - r[2] / r[3]) * 100),
      desc: '',
      slides: null
    };
  }));

  function art(p, slide) {
    if (p.slides && p.slides.length) {
      var sIdx = (slide || 0) % p.slides.length;
      return encodeURI(p.slides[sIdx]);
    }
    var c = COLORS[p.cat], k = p.id % 4, s = '';
    if (slide === 1) {
      s += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[0] + '"/></linearGradient></defs>';
      s += '<rect width="200" height="200" fill="url(#g2)"/>';
      s += '<circle cx="' + (150 - k * 25) + '" cy="150" r="54" fill="#fff" opacity=".12"/>';
      s += '<rect x="28" y="42" width="144" height="88" rx="16" fill="#fff" opacity=".94"/>';
      s += '<rect x="44" y="60" width="64" height="12" rx="6" fill="' + c[0] + '" opacity=".85"/>';
      s += '<rect x="44" y="80" width="112" height="10" rx="5" fill="' + c[1] + '" opacity=".35"/>';
      s += '<rect x="44" y="98" width="84" height="10" rx="5" fill="' + c[1] + '" opacity=".25"/>';
      return 'data:image/svg+xml;utf8,' + encodeURIComponent(s + '</svg>');
    }
    s += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs>';
    s += '<rect width="200" height="200" fill="url(#g)"/>';
    s += '<circle cx="' + (40 + k * 30) + '" cy="50" r="46" fill="#fff" opacity=".1"/>';
    s += '<rect x="34" y="92" width="132" height="44" rx="14" fill="#fff" opacity=".92"/>';
    s += '<text x="100" y="184" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#fff" opacity=".9">' + p.cat.toUpperCase() + '</text></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(s);
  }
  function rp(n) { return 'Rp' + n.toLocaleString('id-ID'); }

  /* ---------- STATE & RENDER ---------- */
  var state = { cat: 'Semua Produk', q: '', sort: 'new', pp: 12, page: 1 };
  var cart = 0;
  var grid = document.getElementById('grid'), pages = document.getElementById('pages'), empty = document.getElementById('empty');
  var etalase = document.getElementById('etalase');

  function buildEtalase() {
    var items = ['Semua Produk'].concat(CATS);
    etalase.innerHTML = '';
    items.forEach(function (c) {
      var li = document.createElement('li'), b = document.createElement('button');
      b.textContent = c; if (c === state.cat) b.className = 'active';
      b.onclick = function () { state.cat = c; state.page = 1; buildEtalase(); render(); };
      li.appendChild(b); etalase.appendChild(li);
    });
    document.getElementById('etalaseCount').textContent = '(' + PRODUCTS.length + ')';
  }

  function render() {
    var list = PRODUCTS.filter(function (p) {
      return (state.cat === 'Semua Produk' || p.cat === state.cat) && p.name.toLowerCase().indexOf(state.q) > -1;
    });
    var s = state.sort;
    list.sort(function (a, b) {
      if (s === 'sold') return b.sold - a.sold;
      if (s === 'low') return a.price - b.price;
      if (s === 'high') return b.price - a.price;
      return a.order - b.order;
    });
    var total = Math.max(1, Math.ceil(list.length / state.pp));
    if (state.page > total) state.page = total;
    var start = (state.page - 1) * state.pp;
    var slice = list.slice(start, start + state.pp);
    grid.innerHTML = '';
    function esc(str) {
      return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    slice.forEach(function (p) {
      var el = document.createElement('article');
      var soldText = (p.sold >= 100 ? Math.floor(p.sold / 10) * 10 + '+' : p.sold) + ' terjual';
      var safeName = esc(p.name);
      el.className = 'product';
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', p.name + ' - ' + rp(p.price));
      el.innerHTML =
        '<div class="p-img">' +
          '<span class="badge">-' + p.disc + '%</span>' +
          '<div class="p-slider">' +
            '<img loading="lazy" alt="' + safeName + '" src="' + art(p, 0) + '">' +
            '<img loading="lazy" alt="' + safeName + ' tampilan 2" src="' + art(p, 1) + '">' +
          '</div>' +
          '<div class="p-dots" aria-hidden="true"><span></span><span></span></div>' +
        '</div>' +
        '<div class="p-body">' +
          '<span class="p-cat">' + esc(p.cat) + '</span>' +
          '<h3 class="p-name">' + safeName + '</h3>' +
          '<div class="p-price-row">' +
            '<span class="p-price">' + rp(p.price) + '</span>' +
            '<span class="p-old">' + rp(p.old) + '</span>' +
          '</div>' +
          '<div class="p-meta">' +
            '<span><span class="star">★</span> ' + p.rate.toFixed(1) + '</span>' +
            '<span class="dot" aria-hidden="true">•</span>' +
            '<span>' + soldText + '</span>' +
          '</div>' +
          '<button type="button" class="add">+ Keranjang</button>' +
        '</div>';
      var addBtn = el.querySelector('.add');
      var btnTimer;
      addBtn.onclick = function (e) {
        e.stopPropagation();
        cart++;
        document.getElementById('cartCount').textContent = cart;
        toast('Ditambahkan ke keranjang');
        addBtn.classList.add('added');
        addBtn.textContent = '✓ Ditambahkan';
        clearTimeout(btnTimer);
        btnTimer = setTimeout(function () {
          addBtn.classList.remove('added');
          addBtn.textContent = '+ Keranjang';
        }, 900);
      };
      el.onclick = function () { openProductModal(p); };
      el.onkeydown = function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === el) {
          e.preventDefault();
          openProductModal(p);
        }
      };
      grid.appendChild(el);
    });
    empty.classList.toggle('hidden', list.length > 0);
    pages.innerHTML = '';
    if (total > 1) for (var i = 1; i <= total; i++) (function (n) {
      var b = document.createElement('button'); b.textContent = n; if (n === state.page) b.className = 'active';
      b.onclick = function () { state.page = n; render(); document.getElementById('produk').scrollIntoView(); };
      pages.appendChild(b);
    })(i);
  }

  var tt;
  function toast(m) {
    var t = document.getElementById('toast'); t.textContent = m; t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('show'); }, 1600);
  }

  document.getElementById('search').addEventListener('input', function (e) { state.q = e.target.value.toLowerCase().trim(); state.page = 1; render(); });
  document.getElementById('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  document.querySelectorAll('.pp-btn').forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll('.pp-btn').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active'); state.pp = +b.dataset.pp; state.page = 1; render();
    };
  });
  var fb = document.getElementById('followBtn');
  fb.onclick = function () { var on = fb.classList.toggle('on'); fb.textContent = on ? 'Mengikuti' : 'Follow'; };
  document.getElementById('cartBtn').onclick = function () { toast(cart + ' item di keranjang'); };

  buildEtalase(); render();

  /* ---------- NAV ---------- */
  var nav = document.getElementById('floatingNav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 20); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  window.addEventListener('load', function () {
    setTimeout(function () { var c = document.querySelector('.welcome-curtain'); if (c) c.remove(); }, 2200);
  });

  /* ---------- PRODUCT DETAIL MODAL ---------- */
  var modal = document.getElementById('productModal');
  var pmImg = document.getElementById('pmImg');
  var pmThumbs = document.getElementById('pmThumbs');
  var pmAdd = document.getElementById('pmAdd');
  var activeProduct = null;

  var CAT_DESC = {
    'Karpet Mobil': 'Dirancang presisi mengikuti kontur lantai mobil agar kabin tetap bersih, kedap, dan mudah dibersihkan dari debu maupun cairan.',
    'Interior': 'Aksesori interior ergonomis dengan material premium untuk menambah kenyamanan, kerapian penyimpanan, dan estetika kabin.',
    'Eksterior': 'Komponen eksterior dengan finishing rapi dan tahan cuaca untuk mempertegas tampilan sporty sekaligus melindungi bodi kendaraan.',
    'Pelindung': 'Material pelindung berdaya tahan tinggi untuk menjaga komponen vital mobil dari benturan ringan, panas, dan goresan harian.',
    'Elektronik': 'Perangkat elektronik otomotif modern yang praktis dipasang (plug & play) untuk menunjang keamanan dan kenyamanan berkendara.'
  };

  function openProductModal(p) {
    activeProduct = p;
    var img0 = art(p, 0);
    var img1 = art(p, 1);
    document.getElementById('pmDisc').textContent = '-' + p.disc + '%';
    document.getElementById('pmCat').textContent = p.cat;
    document.getElementById('pmTitle').textContent = p.name;
    document.getElementById('pmMeta').innerHTML = '<span class="star">★</span> ' + p.rate.toFixed(1) + ' • ' + (p.sold >= 100 ? Math.floor(p.sold / 10) * 10 + '+' : p.sold) + ' terjual • Stok tersedia';
    document.getElementById('pmPrice').textContent = rp(p.price);
    document.getElementById('pmOld').textContent = rp(p.old);
    document.getElementById('pmDesc').textContent = p.desc || (p.name + ' — ' + (CAT_DESC[p.cat] || 'Produk aksesoris otomotif pilihan dengan kualitas terbaik dan desain presisi.'));
    document.getElementById('pmSpecs').innerHTML =
      '<li>Material berkualitas tinggi &amp; presisi OEM fit</li>' +
      '<li>Pemasangan mudah tanpa modifikasi berlebih</li>' +
      '<li>Garansi toko resmi &amp; pengiriman aman seluruh Indonesia</li>';

    pmImg.src = img0;
    pmThumbs.innerHTML = '';
    var modalSlides = (p.slides && p.slides.length) ? p.slides.map(function (s) { return encodeURI(s); }) : [img0, img1];
    modalSlides.forEach(function (src, i) {
      var t = document.createElement('img');
      t.src = src;
      t.alt = p.name + ' slide ' + (i + 1);
      if (i === 0) t.className = 'active';
      t.onclick = function () {
        pmImg.src = src;
        pmThumbs.querySelectorAll('img').forEach(function (el) { el.classList.remove('active'); });
        t.classList.add('active');
      };
      pmThumbs.appendChild(t);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.getElementById('pmClose').onclick = closeProductModal;
  modal.onclick = function (e) { if (e.target === modal) closeProductModal(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) closeProductModal(); });
  pmAdd.onclick = function () {
    if (!activeProduct) return;
    cart++;
    document.getElementById('cartCount').textContent = cart;
    toast('Ditambahkan ke keranjang');
  };

  /* ---------- SLIDER DAY / NIGHT ---------- */
  (function () {
    var container = document.getElementById('ruler-container'), track = document.getElementById('ticks-track'),
      knob = document.getElementById('knob'), html = document.documentElement;
    var N = 24, ticks = [], step = 0, minX = 0, maxX = 0, pad = 40, curX = 0, drag = false, raf = null, auto = null, manual = false, last = null;
    function night(i) { return i < 6 || i >= 18; }
    function layout() {
      var w = container.offsetWidth; step = (w - pad * 2) / (N - 1); minX = pad; maxX = w - pad;
      ticks.forEach(function (t, i) { t.style.left = (minX + i * step) + 'px'; });
      place(curX, false);
    }
    for (var i = 0; i < N; i++) {
      var t = document.createElement('div'); t.className = 'tick'; t.style.opacity = night(i) ? '.5' : '1';
      track.appendChild(t); ticks.push(t);
    }
    function idx() { return Math.max(0, Math.min(Math.round((curX - minX) / step), N - 1)); }
    function place(x, anim) {
      curX = Math.max(minX, Math.min(x, maxX));
      knob.style.transition = anim ? 'transform .25s cubic-bezier(.34,1.3,.64,1)' : 'none';
      knob.style.transform = 'translate3d(' + curX + 'px,0,0)';
      var n = idx();
      ticks.forEach(function (t, i) { t.style.transform = 'translateX(-50%) scaleY(' + (i === n ? 2 : 1) + ')'; });
      var d = night(n);
      if (d !== last) { html.classList.toggle('dark', d); last = d; }
      knob.setAttribute('aria-valuenow', n);
    }
    function wibHour() {
      try {
        var h = parseInt(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Asia/Jakarta' }).format(new Date()), 10);
        return isNaN(h) ? 12 : (h === 24 ? 0 : h);
      } catch (e) { return new Date().getHours(); }
    }
    function sync() { if (!manual) place(minX + Math.min(wibHour(), N - 1) * step, true); }
    function stopAuto() { clearInterval(auto); manual = true; }
    setTimeout(function () { layout(); place(minX + Math.min(wibHour(), N - 1) * step, false); auto = setInterval(sync, 60000); }, 10);
    window.addEventListener('resize', function () { var n = idx(); layout(); place(minX + n * step, false); });
    function px(e) { return Math.max(minX, Math.min(e.clientX - track.getBoundingClientRect().left, maxX)); }
    knob.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      stopAuto(); drag = true; document.body.classList.add('dragging'); knob.setPointerCapture(e.pointerId); place(px(e), false);
    });
    knob.addEventListener('pointermove', function (e) {
      if (!drag) return; if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { place(px(e), false); });
    });
    function up(e) {
      if (!drag) return; drag = false; if (raf) cancelAnimationFrame(raf);
      document.body.classList.remove('dragging');
      if (knob.hasPointerCapture(e.pointerId)) knob.releasePointerCapture(e.pointerId);
      place(minX + idx() * step, true);
    }
    knob.addEventListener('pointerup', up); knob.addEventListener('pointercancel', up);
    knob.addEventListener('keydown', function (e) {
      var n = idx(), m = true;
      if (e.key === 'ArrowLeft') n = Math.max(0, n - 1);
      else if (e.key === 'ArrowRight') n = Math.min(N - 1, n + 1);
      else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = N - 1; else m = false;
      if (m) { e.preventDefault(); stopAuto(); place(minX + n * step, true); }
    });
    container.addEventListener('mousemove', function (e) {
      if (drag) return;
      var mx = e.clientX - track.getBoundingClientRect().left, k = idx(), sg = step * 1.5, cut = sg * 3.2;
      ticks.forEach(function (t, i) {
        if (i === k) return;
        var d = Math.abs(mx - (minX + i * step));
        if (d > cut) { if (t.dataset.h === '1') { t.style.transform = 'translateX(-50%) scaleY(1)'; t.dataset.h = '0'; } return; }
        t.style.transform = 'translateX(-50%) scaleY(' + (1 + 1.2 * Math.exp(-(d * d) / (2 * sg * sg))).toFixed(3) + ')'; t.dataset.h = '1';
      });
    });
    container.addEventListener('mouseleave', function () {
      var k = idx();
      ticks.forEach(function (t, i) { if (i !== k && t.dataset.h === '1') { t.style.transform = 'translateX(-50%) scaleY(1)'; t.dataset.h = '0'; } });
    });
  })();
})();
