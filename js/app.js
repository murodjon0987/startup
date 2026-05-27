/* ============================================================
   WENZONE72 BLOG — script.js
   Pure JS | No Frameworks | No innerHTML | createElement only
   ============================================================ */

'use strict';

/* ===================================================
   1. LOADER
   =================================================== */
(function initLoader() {
  const loader     = document.getElementById('loader');
  const bar        = document.getElementById('loader-bar');
  const percent    = document.getElementById('loader-percent');
  const logoText   = document.getElementById('loader-logo-text');

  // Set logo text
  logoText.textContent = 'WENZONE72 BLOG';

  let val = 0;
  const interval = setInterval(() => {
    val += Math.random() * 12 + 3;
    if (val >= 100) { val = 100; clearInterval(interval); finishLoader(); }
    bar.style.width = val + '%';
    percent.textContent = Math.floor(val) + '%';
  }, 60);

  function finishLoader() {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      // Trigger hero reveal
      document.querySelectorAll('.reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 80);
      });
    }, 400);
  }

  document.body.style.overflow = 'hidden';
})();

/* ===================================================
   2. CUSTOM CURSOR
   =================================================== */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  let mx = -100, my = -100;
  let rx = -100, ry = -100;
  let raf;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    raf = requestAnimationFrame(animateRing);
  }
  raf = requestAnimationFrame(animateRing);

  // Hover effect on interactive elements
  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest('a, button, .blog-card, .cat-card, .faq-question, .filter-btn, .sticker');
    if (el) document.body.classList.add('cursor-hover');
    else document.body.classList.remove('cursor-hover');
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
})();

/* ===================================================
   3. SCROLL PROGRESS BAR
   =================================================== */
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct  = docH > 0 ? (scrollTop / docH) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ===================================================
   4. NAVBAR — scroll, mobile menu, search
   =================================================== */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu= document.getElementById('mobile-menu');
  const searchToggle = document.getElementById('search-toggle');
  const searchBarWrap= document.getElementById('search-bar-wrap');
  const searchClose  = document.getElementById('search-close');
  const searchInput  = document.getElementById('search-input');
  const mobLinks     = document.querySelectorAll('.mob-link');
  const navLinks     = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu on link click
  mobLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // Search toggle
  searchToggle.addEventListener('click', () => {
    searchBarWrap.classList.toggle('visible');
    if (searchBarWrap.classList.contains('visible')) searchInput.focus();
  });
  searchClose.addEventListener('click', () => {
    searchBarWrap.classList.remove('visible');
    searchInput.value = '';
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }, { passive: true });
})();

/* ===================================================
   5. PARTICLE CANVAS (HERO BG)
   =================================================== */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx    = canvas.getContext('2d');

  let W, H, particles = [], mouse = { x: null, y: null };
  const PARTICLE_COUNT = 80;
  const CONNECTION_DIST = 120;
  const COLORS = ['rgba(0,240,255,', 'rgba(168,85,247,', 'rgba(247,37,133,', 'rgba(74,222,128,'];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  // Create particles
  function createParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x:  randomBetween(0, W),
        y:  randomBetween(0, H),
        vx: randomBetween(-0.35, 0.35),
        vy: randomBetween(-0.35, 0.35),
        r:  randomBetween(1.2, 3),
        clr: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: randomBetween(0.3, 0.8)
      });
    }
  }
  createParticles();

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Move & draw particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

      // Mouse repulsion
      if (mouse.x !== null) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          p.x += (dx / dist) * 1.2;
          p.y += (dy / dist) * 1.2;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.clr + p.alpha + ')';
      ctx.fill();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECTION_DIST) {
 const alpha = (1 - dist / CONNECTION_DIST) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(0,240,255,' + alpha + ')';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ===================================================
   6. TYPING TEXT ANIMATION
   =================================================== */
(function initTyping() {
  const el = document.getElementById('typing-text');
  const phrases = [
    'Web Dasturlash',
    'JavaScript ES2024',
    'AI va Machine Learning',
    'UI/UX Dizayn',
    'Startap Madaniyati',
    'Frontend Texnologiyalar',
    'Kelajak Texnologiyalari'
  ];
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 45 : 90);
  }
  setTimeout(type, 1200);
})();

/* ===================================================
   7. SCROLL REVEAL ANIMATION
   =================================================== */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
})();

/* ===================================================
   8. BACK TO TOP BUTTON
   =================================================== */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) btn.classList.add('visible');
    else btn.classList.remove('visible');
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ===================================================
   9. TRENDING BLOG CARDS DATA & RENDER
   =================================================== */
(function initTrendingBlogs() {
  const blogData = [
    {
      emoji: '🌐',
      bg: 'linear-gradient(135deg, #0a1628, #0d2040)',
      category: 'Web Dev',
      catColor: '#00f0ff',
      filter: 'webdev',
      title: 'Zamonaviy Web Dasturlashning 10 Ta Asosiy Qoidasi',
      excerpt: 'Senior developerlar har kuni qo\'llaydigan eng muhim yondashuv va metodologiyalar bilan tanishing.',
      date: '15 Yanvar 2026',
      readTime: '8 daqiqa',
      views: '12.4K'
    },
    {
      emoji: '⚡',
      bg: 'linear-gradient(135deg, #1a1200, #2a1f00)',
      category: 'JavaScript',
      catColor: '#fbbf24',
      filter: 'js',
      title: 'JavaScript ES2024: Yangi Imkoniyatlar va Sintaksis',
      excerpt: 'ECMAScript 2024 da kelgan eng dolzarb va muhim yangiliklar to\'liq tahlili.',
      date: '12 Yanvar 2026',
      readTime: '10 daqiqa',
      views: '18.2K'
    },
    {
      emoji: '🤖',
      bg: 'linear-gradient(135deg, #0d0a28, #160f3d)',
      category: 'AI Tools',
      catColor: '#a855f7',
      filter: 'ai',
      title: 'Dasturchi Uchun 15 Ta Eng Yaxshi AI Vositalar 2024',
excerpt: 'Sun\'iy intellekt yordamida kodlash samaradorligingizni 3 barobarga oshiring.',
      date: '10 Yanvar 2026',
      readTime: '12 daqiqa',
      views: '24.1K'
    },
    {
      emoji: '🚀',
      bg: 'linear-gradient(135deg, #1a0a00, #2d1200)',
      category: 'Startap',
      catColor: '#f72585',
      filter: 'startup',
      title: 'O\'zbek Startaplari: 2024 Yil Tendensiyalari va Imkoniyatlar',
      excerpt: 'O\'zbekiston startap ekotizimi qanday rivojlanmoqda va nimalarga e\'tibor berish kerak?',
      date: '8 Yanvar 2026',
      readTime: '9 daqiqa',
      views: '9.8K'
    },
    {
      emoji: '🎨',
      bg: 'linear-gradient(135deg, #001a1a, #002828)',
      category: 'UI/UX',
      catColor: '#4ade80',
      filter: 'uiux',
      title: 'Figma dan Kod: Dizayn Tizimini Yaratish Qo\'llanmasi',
      excerpt: 'Professional dizayn tizimini yaratishning bosqichma-bosqich yo\'riqnomasi.',
      date: '6 Yanvar 2026',
      readTime: '15 daqiqa',
      views: '7.5K'
    },
    {
      emoji: '💻',
      bg: 'linear-gradient(135deg, #0a1628, #0f2040)',
      category: 'Web Dev',
      catColor: '#00f0ff',
      filter: 'webdev',
      title: 'Next.js 14 bilan Full-Stack Ilovalar Yaratish',
      excerpt: 'Next.js 14 ning yangi App Router va Server Actions imkoniyatlari bilan to\'liq loyiha yarating.',
      date: '4 Yanvar 2026',
      readTime: '20 daqiqa',
      views: '15.6K'
    }
  ];

  const grid = document.getElementById('trending-grid');
  let currentFilter = 'all';

  function createCard(item) {
    // Card container
    const card = document.createElement('div');
    card.classList.add('blog-card', 'reveal');
    card.setAttribute('data-filter', item.filter);

    // Image section
    const imgDiv = document.createElement('div');
    imgDiv.classList.add('blog-card-img');
    imgDiv.style.background = item.bg;

    const imgInner = document.createElement('div');
    imgInner.classList.add('blog-card-img-inner');
    imgInner.textContent = item.emoji;

    const overlay = document.createElement('div');
    overlay.classList.add('blog-card-img-overlay');

    const catBadge = document.createElement('span');
    catBadge.classList.add('blog-card-category');
    catBadge.textContent = item.category;
    catBadge.style.background = item.catColor;

    imgDiv.appendChild(imgInner);
    imgDiv.appendChild(overlay);
    imgDiv.appendChild(catBadge);

    // Body
    const body = document.createElement('div');
    body.classList.add('blog-card-body');

    const title = document.createElement('h3');
    title.classList.add('blog-card-title');
    title.textContent = item.title;

    const excerpt = document.createElement('p');
    excerpt.classList.add('blog-card-excerpt');
    excerpt.textContent = item.excerpt;

    const meta = document.createElement('div');
    meta.classList.add('blog-card-meta');

    const metaLeft = document.createElement('div');
    metaLeft.classList.add('blog-card-meta-left');

    const dateSpan = document.createElement('span');
    dateSpan.textContent = item.date;

    const dot = document.createElement('span');
    dot.textContent = '·';

    const timeSpan = document.createElement('span');
    timeSpan.textContent = item.readTime;

    metaLeft.appendChild(dateSpan);
    metaLeft.appendChild(dot);
    metaLeft.appendChild(timeSpan);

    const readLink = document.createElement('span');
    readLink.classList.add('blog-card-read');

    const viewsSpan = document.createElement('span');
    viewsSpan.textContent = '👁 ' + item.views;

    const arrow = document.createElement('span');
    arrow.textContent = '→';

    readLink.appendChild(viewsSpan);
    readLink.appendChild(arrow);

    meta.appendChild(metaLeft);
    meta.appendChild(readLink);

    body.appendChild(title);
    body.appendChild(excerpt);
    body.appendChild(meta);

    card.appendChild(imgDiv);
    card.appendChild(body);

    return card;
  }
 function renderCards(filter) {
    grid.innerHTML = '';
    blogData.forEach((item, i) => {
      if (filter === 'all' || item.filter === filter) {
        const card = createCard(item);
        card.style.animationDelay = (i * 0.05) + 's';
        grid.appendChild(card);
        // Re-trigger reveal
        setTimeout(() => card.classList.add('visible'), 80 + i * 80);
      }
    });
  }

  renderCards('all');

  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      renderCards(currentFilter);
    });
  });
})();

/* ===================================================
   10. LATEST ARTICLES
   =================================================== */
(function initArticles() {
  const articlesData = [
    {
      num: '01', icon: '🔧', tag: 'Frontend Design',
      title: 'CSS Grid va Flexbox: Qachon Qaysi Birini Ishlatish Kerak?',
      excerpt: 'Layout yaratishda CSS Grid va Flexbox o\'rtasidagi farqlar va ularni to\'g\'ri tanlash bo\'yicha to\'liq qo\'llanma.',
      date: '18 Yanvar 2026', readTime: '7 daqiqa', views: '5.2K'
    },
    {
      num: '02', icon: '🔐', tag: 'Kiberxavfsizlik',
      title: 'Web Ilovalar Uchun Asosiy Xavfsizlik Choralari',
      excerpt: 'OWASP Top 10 zaifliklaridan himoyalanish va xavfsiz kod yozish amaliyoti haqida.',
      date: '16 Yanvar 2026', readTime: '11 daqiqa', views: '6.8K'
    },
    {
      num: '03', icon: '📱', tag: 'Mobile Dev',
      title: 'React Native yoki Flutter: 2024 Uchun To\'g\'ri Tanlov',
      excerpt: 'Mobil dasturlash uchun ikki kuchli frameworkni chuqur taqqoslash va tavsiyalar.',
      date: '14 Yanvar 2026', readTime: '13 daqiqa', views: '8.1K'
    },
    {
      num: '04', icon: '⚙️', tag: 'DevOps',
      title: 'Docker va Kubernetes: Yangi Boshlovchilar Uchun Amaliy Qo\'llanma',
      excerpt: 'Konteynerizatsiya va orkestrasiyani o\'rganishning eng qisqa va samarali yo\'li.',
      date: '11 Yanvar 2026', readTime: '16 daqiqa', views: '4.3K'
    },
    {
      num: '05', icon: '🎯', tag: 'Kodlash Maslahatlari',
      title: '10 Oy da Senior Developer Sifatlarini Rivojlantirish Strategiyasi',
      excerpt: 'Yuqori darajali dasturchi bo\'lish yo\'lidagi eng muhim ko\'nikmalar va o\'rganish resurslari.',
      date: '9 Yanvar 2026', readTime: '9 daqiqa', views: '11.7K'
    }
  ];

  const list = document.getElementById('articles-list');

  articlesData.forEach((item, idx) => {
    const row = document.createElement('div');
    row.classList.add('article-row', 'reveal');
    row.style.transitionDelay = (idx * 0.08) + 's';

    const numEl = document.createElement('div');
    numEl.classList.add('article-row-num');
    numEl.textContent = item.num;

    const iconEl = document.createElement('div');
    iconEl.classList.add('article-row-icon');
    iconEl.textContent = item.icon;

    const body = document.createElement('div');
    body.classList.add('article-row-body');

    const tag = document.createElement('div');
    tag.classList.add('article-row-tag');
    tag.textContent = item.tag;

    const title = document.createElement('h3');
    title.classList.add('article-row-title');
    title.textContent = item.title;

    const excerpt = document.createElement('p');
    excerpt.classList.add('article-row-excerpt');
    excerpt.textContent = item.excerpt;

    const metaDiv = document.createElement('div');
    metaDiv.classList.add('article-row-meta');

    const dateEl = document.createElement('span');
    dateEl.textContent = '📅 ' + item.date;

    const timeEl = document.createElement('span');
    timeEl.textContent = '⏱ ' + item.readTime;

    const viewsEl = document.createElement('span');
    viewsEl.textContent = '👁 ' + item.views;

    metaDiv.appendChild(dateEl);
    metaDiv.appendChild(timeEl);
    metaDiv.appendChild(viewsEl);
   body.appendChild(tag);
    body.appendChild(title);
    body.appendChild(excerpt);
    body.appendChild(metaDiv);

    row.appendChild(numEl);
    row.appendChild(iconEl);
    row.appendChild(body);

    list.appendChild(row);
  });
})();

/* ===================================================
   11. CATEGORIES
   =================================================== */
(function initCategories() {
  const catsData = [
    { icon: '🌐', name: 'Web Dasturlash', count: '42 ta maqola', color: '#00f0ff', topBar: 'linear-gradient(90deg,#00f0ff,#a855f7)' },
    { icon: '⚡', name: 'JavaScript',     count: '38 ta maqola', color: '#fbbf24', topBar: 'linear-gradient(90deg,#fbbf24,#f72585)' },
    { icon: '🤖', name: 'AI Vositalar',   count: '29 ta maqola', color: '#a855f7', topBar: 'linear-gradient(90deg,#a855f7,#00f0ff)' },
    { icon: '🎨', name: 'UI/UX Dizayn',   count: '24 ta maqola', color: '#4ade80', topBar: 'linear-gradient(90deg,#4ade80,#00f0ff)' },
    { icon: '🚀', name: 'Startaplar',     count: '19 ta maqola', color: '#f72585', topBar: 'linear-gradient(90deg,#f72585,#fbbf24)' },
    { icon: '💡', name: 'Kodlash Tips',   count: '33 ta maqola', color: '#fbbf24', topBar: 'linear-gradient(90deg,#fbbf24,#4ade80)' },
    { icon: '📱', name: 'Mobil Dev',      count: '16 ta maqola', color: '#00f0ff', topBar: 'linear-gradient(90deg,#00f0ff,#f72585)' },
    { icon: '⚙️', name: 'DevOps',          count: '14 ta maqola', color: '#a855f7', topBar: 'linear-gradient(90deg,#a855f7,#fbbf24)' }
  ];

  const grid = document.getElementById('categories-grid');

  catsData.forEach((cat, idx) => {
    const card = document.createElement('div');
    card.classList.add('cat-card', 'reveal');
    card.style.transitionDelay = (idx * 0.06) + 's';
    card.style.setProperty('--cat-color', cat.color);

    // Top accent bar via pseudo (override via style attribute trick)
    card.style.borderTop = '3px solid ' + cat.color;
    card.style.boxShadow = 'inset 0 1px 0 0 ' + cat.color + '20';

    const iconEl = document.createElement('div');
    iconEl.classList.add('cat-card-icon');
    iconEl.textContent = cat.icon;

    const nameEl = document.createElement('div');
    nameEl.classList.add('cat-card-name');
    nameEl.textContent = cat.name;

    const countEl = document.createElement('div');
    countEl.classList.add('cat-card-count');
    countEl.textContent = cat.count;

    // Hover glow
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 8px 40px rgba(0,0,0,0.5), 0 0 20px ' + cat.color + '30';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = 'inset 0 1px 0 0 ' + cat.color + '20';
    });

    card.appendChild(iconEl);
    card.appendChild(nameEl);
    card.appendChild(countEl);

    grid.appendChild(card);
  });
})();

/* ===================================================
   12. ABOUT FEATURES
   =================================================== */
(function initAboutFeatures() {
  const feats = [
    { icon: '✅', text: 'O\'zbek tilida professional texnologiya maqolalari' },
    { icon: '🎯', text: 'Har hafta yangi amaliy qo\'llanmalar' },
    { icon: '👥', text: '50,000+ faol o\'quvchilar hamjamiyati' },
    { icon: '🏆', text: 'Sertifikatlangan mualliflar jamoasi' }
  ];

  const wrap = document.getElementById('about-features');
  feats.forEach((f, i) => {
    const el = document.createElement('div');
    el.classList.add('about-feature');

    const icon = document.createElement('span');
    icon.classList.add('about-feature-icon');
    icon.textContent = f.icon;

    const txt = document.createElement('span');
    txt.textContent = f.text;

    el.appendChild(icon);
    el.appendChild(txt);
    wrap.appendChild(el);
  });
})();

/* ===================================================
[13.05.2026 9:02] 𝐍𝐞𝐯𝐞𝐫.𝐱7⚡: 13. SKILLS & TECHNOLOGIES
   =================================================== */
(function initSkills() {
  const skillsData = [
    { icon: '🌐', name: 'HTML & CSS',       desc: 'Semantik belgilash va zamonaviy stillash usullari',  pct: 95, grad: 'linear-gradient(90deg,#00f0ff,#a855f7)' },
    { icon: '⚡', name: 'JavaScript',        desc: 'ES2024, async/await, modullar va pattern\'lar',       pct: 92, grad: 'linear-gradient(90deg,#fbbf24,#f72585)' },
    { icon: '⚛️', name: 'React / Next.js',   desc: 'Komponent arxitekturasi va server-side rendering',    pct: 88, grad: 'linear-gradient(90deg,#00f0ff,#4ade80)' },
    { icon: '🎨', name: 'UI/UX Dizayn',     desc: 'Figma, prototiplash, foydalanuvchi tajribasi',        pct: 82, grad: 'linear-gradient(90deg,#4ade80,#00f0ff)' },
    { icon: '🤖', name: 'AI Integratsiya',  desc: 'ChatGPT API, LLM, ML modellarini qo\'llash',          pct: 78, grad: 'linear-gradient(90deg,#a855f7,#00f0ff)' },
    { icon: '⚙️', name: 'DevOps & Cloud',   desc: 'Docker, CI/CD, AWS, Vercel deployment',               pct: 74, grad: 'linear-gradient(90deg,#f72585,#fbbf24)' },
    { icon: '🚀', name: 'Startap Strategiya', desc: 'MVP yaratish, bozorga kirish, o\'sish hackları',     pct: 86, grad: 'linear-gradient(90deg,#fbbf24,#4ade80)' },
    { icon: '📱', name: 'Responsive Design', desc: 'Mobile-first yondashuv va cross-platform mos lash',   pct: 93, grad: 'linear-gradient(90deg,#00f0ff,#f72585)' }
  ];

  const grid = document.getElementById('skills-grid');

  skillsData.forEach((sk, idx) => {
    const card = document.createElement('div');
    card.classList.add('skill-card', 'reveal');
    card.style.transitionDelay = (idx * 0.06) + 's';

    const top = document.createElement('div');
    top.classList.add('skill-card-top');

    const iconEl = document.createElement('div');
    iconEl.classList.add('skill-card-icon');
    iconEl.textContent = sk.icon;

    const nameEl = document.createElement('div');
    nameEl.classList.add('skill-card-name');
    nameEl.textContent = sk.name;

    top.appendChild(iconEl);
    top.appendChild(nameEl);

    const desc = document.createElement('p');
    desc.classList.add('skill-card-desc');
    desc.textContent = sk.desc;

    const barWrap = document.createElement('div');
    barWrap.classList.add('skill-bar-wrap');

    const bar = document.createElement('div');
    bar.classList.add('skill-bar');
    bar.style.background = sk.grad;

    barWrap.appendChild(bar);

    card.appendChild(top);
    card.appendChild(desc);
    card.appendChild(barWrap);
    grid.appendChild(card);

    // Animate bar on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => { bar.style.width = sk.pct + '%'; }, 200);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(card);
  });
})();

/* ===================================================
   14. ANIMATED COUNTERS
   =================================================== */
(function initCounters() {
  const countersData = [
    { icon: '📝', value: 150, suffix: '+', label: 'Jami Maqolalar' },
    { icon: '👥', value: 50,  suffix: 'K+', label: 'O\'quvchilar' },
    { icon: '⭐', value: 4.9, suffix: '',   label: 'O\'rtacha Reyting', decimal: 1 },
    { icon: '🌍', value: 48,  suffix: '+', label: 'Mamlakat' },
    { icon: '✍️', value: 12,  suffix: '',   label: 'Muallif' },
    { icon: '📅', value: 3,   suffix: '+',  label: 'Yillik Tajriba' }
  ];

  const grid = document.getElementById('counters-grid');

  countersData.forEach((c, idx) => {
    const card = document.createElement('div');
    card.classList.add('counter-card', 'reveal');
    card.style.transitionDelay = (idx * 0.08) + 's';

    const iconEl = document.createElement('div');
    iconEl.classList.add('counter-icon');
    iconEl.textContent = c.icon;

    const valWrap = document.createElement('div');
    const valSpan = document.createElement('span');
    valSpan.classList.add('counter-value');
    valSpan.textContent = '0';

    const suffixSpan = document.createElement('span');
    suffixSpan.classList.add('counter-suffix', 'gradient-text');
    suffixSpan.textContent = c.suffix;

    valWrap.appendChild(valSpan);
    valWrap.appendChild(suffixSpan);

    const label = document.createElement('div');
    label.classList.add('counter-label');
    label.textContent = c.label;

    card.appendChild(iconEl);
    card.appendChild(valWrap);
    card.appendChild(label);
    grid.appendChild(card);

    // Animate counter on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(valSpan, c.value, c.decimal);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    observer.observe(card);
  });

  function animateCount(el, target, decimal = 0) {
    const duration = 2000;
    const start = performance.now();
    function step(ts) {
      const progress = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = target * ease;
      el.textContent = decimal ? current.toFixed(decimal) : Math.floor(current);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = decimal ? target.toFixed(decimal) : target;
    }
    requestAnimationFrame(step);
  }
})();

/* ===================================================
   15. FAQ ACCORDION
   =================================================== */
(function initFAQ() {
  const faqData = [
    {
      q: 'Wenzone72 Blog qachon tashkil topgan?',
      a: 'Wenzone72 Blog 2026 yilda tashkil topgan. Boshlang\'ich maqsad O\'zbekiston yoshlarini global texnologiya trendlari bilan bog\'lash edi va hozirda biz mamlakatimizdagi eng yirik o\'zbek tilidagi tech blog hisoblanamiz.'
    },
    {
      q: 'Maqola yozib ulashim mumkinmi?',
      a: 'Ha, albatta! Agar siz texnologiya, dasturlash yoki startap sohasida tajribangiz bo\'lsa, bizning muallif dasturimizga qo\'shilishingiz mumkin. Aloqa bo\'limidan yoki info@wenzone72.uz manzilidan murojaat qiling.'
    },
    {
      q: 'Maqolalar qanchalik tez-tez yangilanadi?',
      a: 'Biz haftada kamida 3-5 ta yangi maqola e\'lon qilamiz. Shuningdek, mavjud maqolalarimizni ham doimiy ravishda yangilab boramiz, chunki texnologiya tez o\'zgaradi va ma\'lumotlar dolzarb bo\'lishi kerak.'
    },
    {
      q: 'Obuna bo\'lish pullikmi?',
      a: 'Yo\'q! Wenzone72 Blog to\'liq bepul. Barcha maqolalar, qo\'llanmalar va resurslar hammaga ochiq. Bizning maqsadimiz bilimni demokratlashtirish va O\'zbek davlatida texnologiya savodxonligini oshirish.'
    },
    {
      q: 'Hamkorlik yoki reklama uchun qanday bog\'lanish mumkin?',
      a: 'Hamkorlik va reklama bo\'yicha savollar uchun info@wenzone72.uz manziliga yozing yoki saytdagi Aloqa bo\'limidan xabar yuboring. Biz barcha so\'rovlarga 24-48 soat ichida javob beramiz.'
    },
    {
      q: 'Maqolalar ingliz tilida ham bormi?',
      a: 'Hozircha asosiy kontentimiz o\'zbek tilida. Lekin ayrim texnik qo\'llanmalar inglizcha ham mavjud. 2024 yildan inglizcha bo\'limni ham kengaytirishni rejalashtirmoqdamiz.'
    }
  ];

  const list = document.getElementById('faq-list');
  let openItem = null;

  faqData.forEach((item, idx) => {
    const el = document.createElement('div');
    el.classList.add('faq-item', 'reveal');
    el.style.transitionDelay = (idx * 0.06) + 's';

    const question = document.createElement('div');
    question.classList.add('faq-question');

    const qText = document.createElement('span');
    qText.textContent = item.q;

    const arrow = document.createElement('span');
    arrow.classList.add('faq-arrow');
    arrow.textContent = '▼';

    question.appendChild(qText);
    question.appendChild(arrow);

    const answer = document.createElement('div');
    answer.classList.add('faq-answer');
  const answerInner = document.createElement('div');
    answerInner.classList.add('faq-answer-inner');
    answerInner.textContent = item.a;

    answer.appendChild(answerInner);

    question.addEventListener('click', () => {
      const isOpen = el.classList.contains('open');

      // Close all
      if (openItem && openItem !== el) openItem.classList.remove('open');

      if (isOpen) {
        el.classList.remove('open');
        openItem = null;
      } else {
        el.classList.add('open');
        openItem = el;
      }
    });

    el.appendChild(question);
    el.appendChild(answer);
    list.appendChild(el);
  });
})();

/* ===================================================
   16. TESTIMONIALS (MARQUEE)
   =================================================== */
(function initTestimonials() {
  const testiData = [
    { name: 'Jasur T.', role: 'Frontend Developer', avatar: 'JT', text: 'Wenzone72 Blog men uchun dasturlash karerasi uchun asosiy manba! Har bir maqola chuqur va amaliy.', stars: 5 },
    { name: 'Nodira K.', role: 'UX Dizayner', avatar: 'NK', text: 'UI/UX haqidagi maqolalar juda professional yozilgan. O\'zbek tilida bunday darajadagi kontent topish qiyin edi.', stars: 5 },
    { name: 'Bobur R.', role: 'Startaper', avatar: 'BR', text: 'Startap bo\'limidagi maqolalar loyihamni to\'g\'ri yo\'naltirishga yordam berdi. Rahmat Wenzone72!', stars: 5 },
    { name: 'Zulfiya M.', role: 'Junior Developer', avatar: 'ZM', text: 'Yangi boshlovchi sifatida bu blog men uchun oltin! Hamma narsa tushunarli va izchil tushuntirilgan.', stars: 5 },
    { name: 'Sardor A.', role: 'Full Stack Dev', avatar: 'SA', text: 'JavaScript va React bo\'yicha eng yangi maqolalarni doimo bu yerdan topaman. Sifat a\'lo!', stars: 5 },
    { name: 'Malika H.', role: 'Product Manager', avatar: 'MH', text: 'AI vositalar haqidagi maqolalar jamoamiz bilan ulashdim. Hammaga qo\'l keldi, juda amaliy!', stars: 5 },
    { name: 'Ulugbek N.', role: 'DevOps Engineer', avatar: 'UN', text: 'Docker va Kubernetes maqolalari boshqalardan ko\'ra ancha tushunarli yozilgan. Tavsiya qilaman!', stars: 5 },
    { name: 'Dilnoza S.', role: 'CS Studenti', avatar: 'DS', text: 'Talaba sifatida bu blog menga kursda o\'rganmagan narsalarni bilib olishga yordam berdi!', stars: 5 }
  ];

  const track = document.getElementById('testimonials-track');

  // Duplicate for seamless loop
  const doubled = [...testiData, ...testiData];

  doubled.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('testi-card');

    const stars = document.createElement('div');
    stars.classList.add('testi-stars');
    stars.textContent = '★'.repeat(item.stars);

    const text = document.createElement('p');
    text.classList.add('testi-text');
    text.textContent = '"' + item.text + '"';

    const author = document.createElement('div');
    author.classList.add('testi-author');

    const avatar = document.createElement('div');
    avatar.classList.add('testi-avatar');
    avatar.textContent = item.avatar;

    const authorInfo = document.createElement('div');

    const nameEl = document.createElement('div');
    nameEl.classList.add('testi-name');
    nameEl.textContent = item.name;

    const roleEl = document.createElement('div');
    roleEl.classList.add('testi-role');
    roleEl.textContent = item.role;

    authorInfo.appendChild(nameEl);
    authorInfo.appendChild(roleEl);

    author.appendChild(avatar);
    author.appendChild(authorInfo);

    card.appendChild(stars);
    card.appendChild(text);
    card.appendChild(author);

    track.appendChild(card);
  });
})();

/* ===================================================
   17. NEWSLETTER
   =================================================== */
(function initNewsletter() {
  const input = document.getElementById('newsletter-input');
  const btn   = document.getElementById('newsletter-btn');
  const hint  = document.getElementById('newsletter-hint');
 btn.addEventListener('click', () => {
    const email = input.value.trim();
    if (!email || !email.includes('@')) {
      hint.textContent = '⚠️ Iltimos, to\'g\'ri email manzil kiriting.';
      hint.style.color = '#f72585';
      return;
    }
    btn.textContent = '✅ Muvaffaqiyatli!';
    btn.style.background = 'linear-gradient(135deg,#4ade80,#00f0ff)';
    hint.textContent = '🎉 Obuna bo\'lgansiz! Birinchi xat tez orada keladi.';
    hint.style.color = '#4ade80';
    input.value = '';
    setTimeout(() => {
      btn.textContent = 'Obuna Bo\'lish';
      btn.style.background = '';
      hint.textContent = '🔒 Spam yo\'q. Istalgan vaqt bekor qilishingiz mumkin.';
      hint.style.color = '';
    }, 4000);
  });
})();

/* ===================================================
   18. CONTACT INFO CARDS
   =================================================== */
(function initContactInfo() {
  const infoData = [
    { icon: '✉️', title: 'Email Manzil', val: 'wenzone72@gmail.com' },
    { icon: '📍', title: 'Manzil', val: 'Namangan, O\'zbekiston' },
    { icon: '📞', title: 'Telefon', val: '+998 94 677 31 04' },
    { icon: '🕐', title: 'Ish Vaqti', val: 'Dush – Jum: 9:00 – 18:00' }
  ];

  const wrap = document.getElementById('contact-info');
  infoData.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('contact-info-card');

    const iconEl = document.createElement('div');
    iconEl.classList.add('contact-info-icon');
    iconEl.textContent = item.icon;

    const body = document.createElement('div');

    const titleEl = document.createElement('div');
    titleEl.classList.add('contact-info-title');
    titleEl.textContent = item.title;

    const valEl = document.createElement('div');
    valEl.classList.add('contact-info-val');
    valEl.textContent = item.val;

    body.appendChild(titleEl);
    body.appendChild(valEl);

    card.appendChild(iconEl);
    card.appendChild(body);

    wrap.appendChild(card);
  });
   // --- ADMIN PANELGA XABAR YUBORISH TIZIMI ---

function sendMessage() {
    // Sening formangdagi inputlardan ma'lumotlarni olish
    // Eslatma: HTML qismida bu ID-lar borligiga ishonch hosil qil
    const nameInput = document.querySelector('input[placeholder*="Ismingiz"]');
    const emailInput = document.querySelector('input[type="email"]');
    const subjectInput = document.querySelector('input[placeholder*="mavzusi"]');
    const messageInput = document.querySelector('textarea');

    if (!messageInput.value || !nameInput.value) {
        alert("Iltimos, ismingiz va xabaringizni yozing!");
        return;
    }

    // Yangi xabar obyekti
    const newMessage = {
        from: nameInput.value,
        email: emailInput ? emailInput.value : "Noma'lum",
        subject: subjectInput ? subjectInput.value : "Mavzu yo'q",
        text: messageInput.value,
        time: new Date().toLocaleString(),
        id: Date.now()
    };

    // Admin uchun xabarlar bazasini yangilash
    let messages = JSON.parse(localStorage.getItem('admin_messages') || '[]');
    messages.push(newMessage);
    localStorage.setItem('admin_messages', JSON.stringify(messages));

    // Muvaffaqiyatli yuborilganini ko'rsatish
    alert("Xabaringiz yuborildi! Admin tez orada ko'rib chiqadi.");
    
    // Formani tozalash
    if(nameInput) nameInput.value = "";
    if(emailInput) emailInput.value = "";
    if(subjectInput) subjectInput.value = "";
    if(messageInput) messageInput.value = "";
}

// HTML-dagi "YUBORISH" tugmasiga onclick qo'shishni unutma:
// <button onclick="sendMessage()">YUBORISH</button>
})();

/* ===================================================
   19. CONTACT FORM SUBMIT
   =================================================== */
(function initContactForm() {
  const btn = document.getElementById('cf-submit');

  btn.addEventListener('click', () => {
    const name    = document.getElementById('cf-name').value.trim();
    const email   = document.getElementById('cf-email').value.trim();
    const subject = document.getElementById('cf-subject').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    

    btn.textContent = '⏳ Yuborilmoqda…';
    setTimeout(() => {
      btn.textContent = '✅ Xabar Yuborildi!';
      btn.style.background = 'linear-gradient(135deg,#4ade80,#00f0ff)';
      btn.style.color = '#000';
      document.getElementById('cf-name').value    = '';
      document.getElementById('cf-email').value   = '';
      document.getElementById('cf-subject').value = '';
      document.getElementById('cf-message').value = '';
      setTimeout(() => {
        btn.textContent = 'Yuborish →';
        btn.style.background = '';
        btn.style.color = '';
      }, 4000);
    }, 1200);
  });
})();

/* ===================================================
   20. FOOTER SOCIALS
   =================================================== */
(function initFooterSocials() {
  const socialsData = [
    { label: 'TG', title: 'Telegram' },
    { label: 'YT', title: 'YouTube' },
    { label: 'IG', title: 'Instagram' },
    { label: 'TW', title: 'Twitter' },
    { label: 'LI', title: 'LinkedIn' }
  ];
 const wrap = document.getElementById('footer-socials');
  socialsData.forEach(s => {
    const btn = document.createElement('a');
    btn.classList.add('social-btn');
    btn.setAttribute('href', '#');
    btn.setAttribute('title', s.title);
    btn.textContent = s.label;
    wrap.appendChild(btn);
  });
})();

/* ===================================================
   21. SMOOTH SCROLL FOR ANCHOR LINKS
   =================================================== */
(function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const targetId = link.getAttribute('href').slice(1);
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    const offset = 72; // navbar height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
})();

/* ===================================================
   22. HERO TITLE PARALLAX ON SCROLL
   =================================================== */
(function initHeroParallax() {
  const content = document.querySelector('.hero-content');
  window.addEventListener('scroll', () => {
    if (!content) return;
    const y = window.scrollY;
    if (y < window.innerHeight) {
      content.style.transform = 'translateY(' + (y * 0.22) + 'px)';
      content.style.opacity   = 1 - (y / (window.innerHeight * 0.8));
    }
  }, { passive: true });
})();

/* ===================================================
   23. NEON GLOW HOVER ON CARDS (runtime)
   =================================================== */
(function initCardNeonHover() {
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.blog-card, .skill-card, .counter-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
    const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
    
  });

  document.addEventListener('mouseleave', (e) => {
    const card = e.target.closest('.blog-card, .skill-card, .counter-card');
    if (card) card.style.background = '';
  }, true);
})();

/* ===================================================
   24. STICKER CLICK SPARKLE EFFECT
   =================================================== */
(function initStickerSparkle() {
  document.querySelectorAll('.sticker').forEach(sticker => {
    sticker.addEventListener('click', (e) => {
      for (let i = 0; i < 8; i++) {
        const spark = document.createElement('span');
        spark.style.cssText = 
        
        document.body.appendChild(spark);
        const angle = (Math.PI * 2 / 8) * i;
        const dist  = 40 + Math.random() * 40;
        requestAnimationFrame(() => {
        
          spark.style.opacity   = '0';
        });
        setTimeout(() => spark.remove(), 700);
      }
    });
  });
})();

/* ===================================================
   25. DYNAMIC YEAR IN FOOTER
   =================================================== */
(function setFooterYear() {
  const el = document.getElementById('footer-copy');
  if (el) el.textContent = el.textContent.replace('2024', new Date().getFullYear());
})();




/* ===================================================
   END OF script.js
   =================================================== */
   document.addEventListener('DOMContentLoaded', () => {
    const magneticItems = document.querySelectorAll('.magnetic-item');

    magneticItems.forEach(item => {
        const icon = item.querySelector('.w72-icon');
        
        if (!icon) return; // Agar ikonka topilmasa, xato bermasligi uchun

        item.addEventListener('mousemove', (e) => {
            const { offsetWidth: width, offsetHeight: height } = item;
            const { offsetX: x, offsetY: y } = e;

            const xFactor = (x / width - 0.5);
            const yFactor = (y / height - 0.5);

            const moveX = xFactor * 50;
            const moveY = yFactor * 50;
            
            icon.style.transform = 'translate(' + moveX + '%, ' + moveY + '%)';
        });

        item.addEventListener('mouseleave', () => {
            icon.style.transform = 'translate(0, 0)';
        });
    });
});


