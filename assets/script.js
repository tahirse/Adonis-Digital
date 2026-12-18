(function () {
  'use strict';

  /* ===== CONFIG ===== */
  const WA_NUMBER = '994514300315';
  const LOGO_PATH = 'Logo.jpeg'; // dəyişmək üçün index.html-də də yeniləyin
  const MSG = {
    contact: 'Salam, Adonis Digital. Saytınız haqqında məlumat almaq istəyirəm.',
    custom: 'Salam, Adonis Digital.\nFərdi website layihəsi haqqında məlumat almaq istəyirəm.'
  };

  /* ===== TEMPLATES — yeni şablon əlavə etmək üçün bura obyekt əlavə edin ===== */
  const templates = [
    { id: 11, title: 'Hospital', category: 'health', categoryLabel: 'Sağlamlıq',
      description: 'Xəstəxana xidmətləri, şöbələr və onlayn qəbul üçün müasir website.',
      price: 750, image: 'hospital/img/DSC_9527.webp',
      imageAlt: 'Həkim pasiyenti tibbi avadanlıqla müayinə edir', imageFit: 'cover',
      demo: 'hospital/index.html', badge: 'SAĞLAMLIQ',
      features: ['Xidmətlər və şöbələr üçün təqdimat', 'Təqvimlə tarix seçimi', 'Real vaxtlı qəbul saatlarının seçimi', 'WhatsApp inteqrasiyası'] },
    { id: 1, title: 'Tarix Müəllimi', category: 'teacher', categoryLabel: 'Müəllim',
      description: 'Müəllimlər və şəxsi təhsil brendləri üçün premium website.',
      price: 350, image: 'assets/img/tarixmuellimi.jpeg', demo: 'tarixmuellimi.html', badge: 'YENİ',
      features: ['Mobil uyğun dizayn', 'WhatsApp və zəng düymələri', 'Dərs və xidmətlər bölməsi', 'Sürətli yüklənmə'] },
    { id: 2, title: 'Fizika Müəllimi', category: 'teacher', categoryLabel: 'Müəllim',
      description: 'Şəxsi müəllim brendi üçün modern website.',
      price: 350, image: 'assets/img/fizikamuellimi.jpeg', demo: 'Fizika.html', badge: 'POPULAR',
      features: ['Mobil uyğun dizayn', 'WhatsApp inteqrasiyası', 'Haqqımda və dərslər', 'Təmiz, müasir struktur'] },
    { id: 3, title: 'Təhsil Kursları', category: 'education', categoryLabel: 'Təhsil',
      description: 'Kurslar, tədris xidmətləri və qeydiyyat üçün premium website.',
      price: 535, image: 'assets/img/kaspi.jpeg', demo: 'kaspi.html', badge: 'TƏHSİL',
      features: ['Kurs siyahısı bölməsi', 'Qeydiyyat üçün WhatsApp CTA', 'Mobil uyğun dizayn', 'SEO əsasları'] },
    { id: 4, title: 'Taksi Park', category: 'business', categoryLabel: 'Biznes',
      description: 'Taksi parkı və sürücülər üçün modern website.',
      price: 470, image: 'assets/img/bolt.png', demo: 'eferbolt.html', badge: 'BİZNES',
      features: ['Xidmətlər və proses bölmələri', 'Bir kliklə əlaqə', 'Mobil uyğun dizayn', 'Premium dark interfeys'] },
    { id: 5, title: 'Uşaq Bağçası', category: 'education', categoryLabel: 'Uşaq bağçası',
      description: 'Uşaq bağçası üçün canlı website demo.',
      price: 499, image: 'assets/img/abc.jpeg', demo: 'abckids.html', badge: 'YENİ',
      features: ['Mobil uyğun dizayn', 'Qeydiyyat və WhatsApp CTA', 'Proqram və xidmət bölmələri', 'Canlı demo səhifə'] },
    { id: 6, title: 'Usta Xidməti', category: 'service', categoryLabel: 'Xidmət',
      description: 'Texniki təmir və texniki problemlərə sürətli xidmət website demo.',
      price: 450, image: 'assets/img/masterteam.jpeg', demo: 'masterteam.html', badge: 'YENİ',
      features: ['Xidmətlərin siyahısı', 'WhatsApp sifariş forması', 'Mobil uyğun dizayn', '7/24 əlaqə düymələri'] },
    { id: 7, title: 'Geyim', category: 'business', categoryLabel: 'Geyim mağazası',
      description: 'Qadın və kişi geyimləri, çantalar və aksesuarlar üçün onlayn mağaza demosu.',
      price: 280,
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Qadın geyim kolleksiyası', imageFit: 'cover',
      demo: 'paltar.html', badge: 'ONLAYN MAĞAZA',
      features: ['30 qadın və 30 kişi məhsulu', 'Axtarış və kateqoriya filtrləri', 'Ölçü seçimi və məhsul detalları', 'WhatsApp sifarişi'] },
    { id: 8, title: 'Ətir', category: 'business', categoryLabel: 'Ətir mağazası',
      description: 'Kişi, qadın və uniseks ətirlər üçün filtrlənən məhsul kataloqu və WhatsApp sifarişi.',
      price: 450,
      image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Ətir şüşəsi və ətir kolleksiyası', imageFit: 'cover',
      demo: 'parfumery.html', badge: 'ONLAYN MAĞAZA',
      features: ['Kişi, qadın və uniseks kolleksiyaları', 'Kateqoriya filtrləri', 'Məhsul detalları və həcm məlumatı', 'Məhsula uyğun WhatsApp sifarişi'] },
    { id: 9, title: 'Saat', category: 'business', categoryLabel: 'Saat mağazası',
      description: 'Kişi və qadın saatları üçün kateqoriyalı vitrin, məhsul detalları və WhatsApp sifarişi.',
      price: 379,
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Qol saatı kolleksiyası', imageFit: 'cover',
      demo: 'watch.html', badge: 'ONLAYN MAĞAZA',
      features: ['Kişi, qadın, klassik və idman modelləri', 'Kateqoriya filtrləri', 'Saat modeli və xüsusiyyət detalları', 'Hazır mətnli WhatsApp sifarişi'] },
    { id: 10, title: 'Ətir', category: 'business', categoryLabel: 'Ətir mağazası',
      description: 'ADONIS SCENT ətriyyat mağazası: məhsul kataloqu, səbət və WhatsApp-la sifariş.',
      price: 490,
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Ətir məhsulu və kolleksiyası', imageFit: 'cover',
      demo: 'etir.html', badge: 'SƏBƏT VƏ WHATSAPP',
      features: ['Ətir kataloqu və məhsul detalları', 'Səbətə əlavə etmə və miqdar seçimi', 'Sifarişin WhatsApp-a ötürülməsi', 'Mobil uyğun mağaza dizaynı'] }
  ];

  const faq = [
    ['Sayt nə qədər müddətə hazır olur?', 'Müddət seçilən şablondan və dəyişikliklərin həcmindən asılıdır. Dəqiq vaxtı WhatsApp-da sifarişdən sonra razılaşdırırıq.'],
    ['Domain qiymətə daxildirmi?', 'Domain və hosting məsələsini sifariş zamanı ayrıca müzakirə edirik. Ətraflı məlumat üçün WhatsApp-da yazın.'],
    ['Sayt telefonda işləyəcək?', 'Bəli. Bütün dizaynlar mobile-first prinsipi ilə hazırlanır və telefon, planşet və kompüterdə düzgün görünür.'],
    ['Mövcud şablonda dəyişiklik edə bilərəm?', 'Bəli. Logo, rənglər, mətnlər, şəkillər və əlaqə məlumatlarını sizin biznesinizə uyğunlaşdırırıq.'],
    ['WhatsApp əlavə olunur?', 'Bəli. Saytda WhatsApp və zəng düymələri yerləşdirilir ki, müştəriləriniz sizə bir kliklə çata bilsin.'],
    ['Fərdi dizayn sifariş etmək mümkündür?', 'Bəli. Hazır dizayn sizə uyğun deyilsə, sıfırdan fərdi website hazırlaya bilərik.'],
    ['Sonradan dəyişiklik etmək mümkündür?', 'Bəli. Sayt təhvil verildikdən sonra da düzəliş və yeniliklər üçün bizimlə əlaqə saxlaya bilərsiniz.']
  ];

  /* ===== HELPERS ===== */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const waUrl = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#111"/><rect x="60" y="60" width="680" height="380" rx="20" fill="#181818" stroke="#2a2a2a"/><rect x="100" y="110" width="260" height="22" rx="11" fill="#FFD700"/><rect x="100" y="160" width="400" height="14" rx="7" fill="#333"/><rect x="100" y="190" width="320" height="14" rx="7" fill="#2a2a2a"/><rect x="100" y="240" width="130" height="40" rx="20" fill="#FFD700"/></svg>');
  const imgFallback = img => { img.onerror = null; img.src = PLACEHOLDER; };

  /* WhatsApp bağlantıları */
  $$('[data-wa]').forEach(a => { a.href = waUrl(MSG[a.dataset.wa] || MSG.contact); });

  /* ===== HEADER / MENU ===== */
  const header = $('#header'), burger = $('#burger'), menu = $('#menu');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menyunu bağla' : 'Menyunu aç');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ===== TEMPLATES RENDER ===== */
  const grid = $('#grid'), empty = $('#empty');
  const state = { filter: 'all', q: '', sort: 'new' };

  function visible() {
    const q = state.q.trim().toLowerCase();
    let list = templates.filter(t =>
      (state.filter === 'all' || t.category === state.filter) &&
      (!q || [t.title, t.description, t.categoryLabel].join(' ').toLowerCase().includes(q)));
    if (state.sort === 'asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'desc') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.id - a.id);
    return list;
  }

  function render() {
    const list = visible();
    grid.innerHTML = list.map(t => `
      <article class="tpl${t.imageFit === 'cover' ? ' tpl-cover' : ''}" data-id="${t.id}">
        <div class="tpl-img"><img src="${esc(t.image)}" alt="${esc(t.imageAlt || t.title + ' website şablonunun önizləməsi')}" loading="lazy" width="800" height="500"><span class="badge">${esc(t.badge)}</span></div>
        <div class="tpl-body">
          <h3><button class="link-title" data-detail="${t.id}" style="all:inherit;cursor:pointer;text-align:left">${esc(t.title)}</button></h3>
          <p>${esc(t.description)}</p>
          <div class="price">${t.price} AZN</div>
          <div class="tpl-actions">
            <a class="btn btn-ghost" href="${esc(t.demo)}" target="_blank" rel="noopener">Sayta bax →</a>
            <button class="btn btn-gold" data-order="${t.id}">Sifariş et</button>
          </div>
        </div>
      </article>`).join('');
    $$('img', grid).forEach(i => i.addEventListener('error', () => imgFallback(i)));
    empty.hidden = list.length > 0;
  }

  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(c => c.classList.remove('active'));
    b.classList.add('active'); state.filter = b.dataset.filter; render();
  });
  $('#search').addEventListener('input', e => { state.q = e.target.value; render(); });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; render(); });

  grid.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const ord = e.target.closest('[data-order]');
    if (ord) return openOrder(+ord.dataset.order, ord);
    const card = e.target.closest('.tpl');
    if (card) openDetail(+card.dataset.id, card);
  });

  /* ===== MODALS ===== */
  let lastFocus = null, openModal = null;
  function show(modal, trigger) {
    lastFocus = trigger || document.activeElement;
    modal.hidden = false; openModal = modal; document.body.style.overflow = 'hidden';
    const f = $('input, .x', modal); f && f.focus();
  }
  function close() {
    if (!openModal) return;
    openModal.hidden = true; openModal = null; document.body.style.overflow = '';
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $$('[data-close]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') return close();
    if (e.key === 'Tab' && openModal) { // focus trap
      const f = $$('button, a[href], input, select', openModal).filter(x => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  let current = null;
  function openOrder(id, trigger) {
    current = templates.find(t => t.id === id); if (!current) return;
    if (openModal) { openModal.hidden = true; openModal = null; }
    $('#oName').textContent = current.title;
    $('#oPrice').textContent = current.price + ' AZN';
    $('#oErr').hidden = true;
    show($('#orderModal'), trigger || lastFocus);
  }
  $('#orderForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#oUser').value.trim(), phone = $('#oPhone').value.trim();
    if (!name || phone.replace(/\D/g, '').length < 7) { $('#oErr').hidden = false; return; }
    const text = `Salam, Adonis Digital.\n“${current.title}” şablonunu sifariş etmək istəyirəm.\n\nQiymət: ${current.price} AZN\nAd: ${name}\nWhatsApp: ${phone}`;
    window.open(waUrl(text), '_blank', 'noopener');
    e.target.reset(); close();
  });

  function openDetail(id, trigger) {
    const t = templates.find(x => x.id === id); if (!t) return;
    const img = $('#dImg'); img.src = t.image; img.alt = t.imageAlt || t.title + ' şablonunun böyük önizləməsi';
    img.onerror = () => imgFallback(img);
    $('#dCat').textContent = t.categoryLabel;
    $('#dTitle').textContent = t.title;
    $('#dDesc').textContent = t.description;
    $('#dFeat').innerHTML = t.features.map(f => `<li>${esc(f)}</li>`).join('');
    $('#dPrice').textContent = t.price + ' AZN';
    $('#dDemo').href = t.demo;
    $('#dOrder').onclick = () => openOrder(t.id, trigger);
    show($('#detailModal'), trigger);
  }

  /* ===== FAQ ===== */
  $('#faqList').innerHTML = faq.map((f, i) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false" aria-controls="fa${i}" id="fq${i}">${esc(f[0])}</button>
      <div class="faq-a" id="fa${i}" role="region" aria-labelledby="fq${i}"><div>${esc(f[1])}</div></div>
    </div>`).join('');
  $('#faqList').addEventListener('click', e => {
    const q = e.target.closest('.faq-q'); if (!q) return;
    const open = q.getAttribute('aria-expanded') === 'true';
    q.setAttribute('aria-expanded', !open);
    q.nextElementSibling.classList.toggle('open', !open);
  });

  /* ===== SCROLL REVEAL ===== */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: .12 });
    $$('.reveal').forEach(el => io.observe(el));
  } else $$('.reveal').forEach(el => el.classList.add('in'));

  /* ===== SUBTLE CURSOR GLOW (yalnız desktop) ===== */
  if (window.matchMedia('(hover:hover) and (min-width:1025px)').matches) {
    const c = document.createElement('div'); c.className = 'cursor'; document.body.appendChild(c);
    window.addEventListener('mousemove', e => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }, { passive: true });
  }

  render();
})();
