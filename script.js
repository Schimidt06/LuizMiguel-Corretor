/* ============================================================
   LUIZ MIGUEL v2 | script.js
   Smart Search, Hero Counters, Parallax, Reveal, Bar Anim,
   Testimonial Slider, Form → WhatsApp, Nav, WhatsApp Fixed
   ============================================================ */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ==================== PRELOADER ==================== */
  const preloader = $('#preloader');
  const preloaderLogo = $('.preloader-logo');
  if(preloader) {
    document.body.style.overflow = 'hidden';
    setTimeout(() => { if(preloaderLogo) preloaderLogo.classList.add('show'); }, 150);
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
      document.body.style.overflow = '';
      setTimeout(() => $$('.reveal').forEach(e => e.classList.add('visible')), 300);
    }, 1800);
  }

  /* ==================== REVEAL ON SCROLL ==================== */
  const revealEls = $$('.reveal');

  function revealVisible() {
    revealEls.forEach((el) => {
      if (el.classList.contains('visible')) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight - 40 && r.bottom > 0) el.classList.add('visible');
    });
  }

  window.addEventListener('scroll', revealVisible, { passive: true });
  revealVisible();
  setTimeout(revealVisible, 150);
  setTimeout(() => revealEls.forEach(e => e.classList.add('visible')), 2500);

  /* ==================== HEADER SCROLL ==================== */
  const header = $('#header');
  const progressBar = $('#scrollProgress');
  
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 60);
    
    if (progressBar) {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      progressBar.style.width = (winScroll / height) * 100 + "%";
    }

    parallax();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ==================== PARALLAX ==================== */
  const heroBg = $('#heroBg');
  const sobreBg = $('#sobreBg');

  function parallax() {
    const y = window.scrollY;
    if (heroBg) heroBg.style.transform = `translateY(${y * 0.3}px)`;
    if (sobreBg) {
      const rect = sobreBg.closest('.sobre').getBoundingClientRect();
      sobreBg.style.transform = `translateY(${-rect.top * 0.28}px)`;
    }
  }

  /* ==================== HAMBURGER ==================== */
  const hamburger = $('#hamburger');
  const nav = $('#nav');

  const closeMenu = () => {
    hamburger.classList.remove('active');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  $$('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
  $$('.nav-link').forEach(l => l.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  }));
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ==================== HERO COUNTERS ==================== */
  const statNums = $$('.hstat strong[data-count]');
  let statsStarted = false;

  function animateNum(el) {
    const target = +el.dataset.count;
    const dur = 1800;
    const t0 = performance.now();
    const update = (ts) => {
      const p = Math.min((ts - t0) / dur, 1);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  function tryStats() {
    if (statsStarted) return;
    statsStarted = true;
    statNums.forEach(animateNum);
  }

  // Start after 1.2s (page loads, hero is visible)
  setTimeout(tryStats, 1200);
  window.addEventListener('scroll', tryStats, { passive: true, once: true });

  /* ==================== SMART SEARCH TABS ==================== */
  const tabs = $$('.busca-tab');
  const areaField = $('#buscaAreaField');
  const areaSelect = $('#buscaArea');
  const precoSelect = $('#buscaPreco');

  function updateFilterOptions(tipo) {
    if (!areaSelect || !precoSelect) return;

    if (tipo === 'fazenda') {
      if (areaField) areaField.querySelector('label').textContent = '📐 Tamanho (Alqueires)';
      areaSelect.innerHTML = `
        <option value="">Qualquer tamanho</option>
        <option value="0-10">Até 10 alqueires</option>
        <option value="10-50">10 a 50 alqueires</option>
        <option value="50-200">50 a 200 alqueires</option>
        <option value="200-999999">Acima de 200 alqueires</option>`;
      
      precoSelect.innerHTML = `
        <option value="">Consultar</option>
        <option value="0-2000000">Até R$ 2 milhões</option>
        <option value="2000000-5000000">R$ 2 milhões a R$ 5 milhões</option>
        <option value="5000000-20000000">R$ 5 milhões a R$ 20 milhões</option>
        <option value="20000000-999999999">Acima de R$ 20 milhões</option>`;

    } else if (tipo === 'chacara') {
      if (areaField) areaField.querySelector('label').textContent = '📐 Tamanho (m²)';
      areaSelect.innerHTML = `
        <option value="">Qualquer tamanho</option>
        <option value="0-2000">Até 2.000 m²</option>
        <option value="2000-10000">2.000 a 10.000 m²</option>
        <option value="10000-50000">1 a 5 hectares</option>
        <option value="50000-99999999">Acima de 5 hectares</option>`;
      
      precoSelect.innerHTML = `
        <option value="">Consultar</option>
        <option value="0-500000">Até R$ 500 mil</option>
        <option value="500000-1500000">R$ 500 mil a R$ 1,5 milhão</option>
        <option value="1500000-4000000">R$ 1,5 milhão a R$ 4 milhões</option>
        <option value="4000000-999999999">Acima de R$ 4 milhões</option>`;

    } else if (tipo === 'casa') {
      if (areaField) areaField.querySelector('label').textContent = '📐 Tamanho (Construído)';
      areaSelect.innerHTML = `
        <option value="">Qualquer tamanho</option>
        <option value="0-150">Até 150 m²</option>
        <option value="150-350">150 a 350 m²</option>
        <option value="350-600">350 a 600 m²</option>
        <option value="600-99999">Acima de 600 m²</option>`;
      
      precoSelect.innerHTML = `
        <option value="">Consultar</option>
        <option value="0-800000">Até R$ 800 mil</option>
        <option value="800000-2000000">R$ 800 mil a R$ 2 milhões</option>
        <option value="2000000-5000000">R$ 2 milhões a R$ 5 milhões</option>
        <option value="5000000-999999999">Acima de R$ 5 milhões</option>`;
    }
  }

  // Initialize with 'fazenda' or active tab
  const initialTipo = $('.busca-tab.active')?.dataset.tipo || 'fazenda';
  updateFilterOptions(initialTipo);

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      updateFilterOptions(tab.dataset.tipo);
    });
  });

  // Search button → scroll to relevant section + simple filtering
  const buscaBtn = $('#buscaBtn');
  buscaBtn?.addEventListener('click', () => {
    const tipo = $('[data-tipo].active')?.dataset.tipo;
    const targetSection = tipo === 'casa' ? '#urbano' : '#rural';
    const el = $(targetSection);

    // Actual filtering logic
    const allCards = $$('.property-trigger');
    allCards.forEach(card => {
        const cardType = card.dataset.tipo;
        
        if (tipo === cardType) {
            card.style.display = 'flex';
            card.classList.add('visible'); // Ensure they are visible if they were hidden by reveal animation
        } else {
            card.style.display = 'none';
        }
    });

    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const h2 = el.querySelector('.section-title');
      if (h2) { 
        h2.style.transition = 'color .3s'; 
        h2.style.color = 'var(--ouro)'; 
        setTimeout(() => h2.style.color = '', 900); 
      }
    }
  });

  /* ==================== INVESTMENT BARS ==================== */
  const bars = $$('.inv-fill');
  let barsAnimated = false;

  function animateBars() {
    if (barsAnimated) return;
    const section = $('.investir');
    if (!section) return;
    const r = section.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.85) {
      barsAnimated = true;
      bars.forEach(bar => bar.classList.add('animated'));
    }
  }

  window.addEventListener('scroll', animateBars, { passive: true });
  setTimeout(animateBars, 500);

  /* ==================== TESTIMONIAL SLIDER ==================== */
  const track = $('#depTrack');
  const dotsWrap = $('#depDots');
  const prevBtn = $('#depPrev');
  const nextBtn = $('#depNext');

  if (track) {
    const cards = $$('.dep-card', track);
    let spv = window.innerWidth <= 768 ? 1 : 2;
    let total = Math.ceil(cards.length / spv);
    let cur = 0;
    let timer;

    const createDots = () => {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const d = document.createElement('button');
        d.className = 'dep-dot' + (i === cur ? ' active' : '');
        d.setAttribute('aria-label', `Slide ${i + 1}`);
        d.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(d);
      }
    };

    const updateDots = () => $$('.dep-dot', dotsWrap).forEach((d, i) => d.classList.toggle('active', i === cur));

    const goTo = (i) => {
      cur = (i + total) % total;
      const w = cards[0].offsetWidth + 24;
      track.style.transition = 'transform .5s cubic-bezier(.25,.46,.45,.94)';
      track.style.transform = `translateX(-${w * spv * cur}px)`;
      updateDots();
    };

    const next = () => goTo(cur + 1);
    const prev = () => goTo(cur - 1);
    const startTimer = () => { clearInterval(timer); timer = setInterval(next, 5500); };

    prevBtn?.addEventListener('click', () => { prev(); startTimer(); });
    nextBtn?.addEventListener('click', () => { next(); startTimer(); });

    // Touch
    let tx = 0;
    track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const d = tx - e.changedTouches[0].clientX;
      if (Math.abs(d) > 50) { d > 0 ? next() : prev(); startTimer(); }
    });

    const init = () => {
      spv = window.innerWidth <= 768 ? 1 : 2;
      total = Math.ceil(cards.length / spv);
      cur = 0;
      track.style.transform = 'translateX(0)';
      createDots();
      startTimer();
    };
    init();
    window.addEventListener('resize', () => init());
  }

  /* ==================== CONTACT FORM (BACKEND READY) ==================== */
  const form = $('#contatoForm');
  const submitBtn = $('#submitBtn');
  const tel = $('#telefone');

  tel?.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
    else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    else if (v.length) v = `(${v}`;
    this.value = v;
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault(); // PARA O BACKEND DEV: Remova isto se for usar submissão action normal.

    const nome = $('#nome')?.value.trim();
    const fone = tel?.value.trim();
    const tipo = $('#interesse')?.value;

    if (!nome || !fone || !tipo) {
      form.style.animation = 'none';
      form.offsetHeight;
      form.style.animation = 'shakeForm .4s ease';
      return;
    }

    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    /* 
     * =========================================
     * BACKEND DEV INTEGRATION (VIA FETCH)
     * =========================================
     * Descomente o bloco abaixo para enviar via API.
     * 
     * try {
     *   const formData = new FormData(form);
     *   const response = await fetch(form.action, { method: form.method, body: formData });
     *   if (!response.ok) throw new Error('Erro');
     *   // Sucesso
     *   $('#formFeedback').style.display = 'block';
     *   form.reset();
     * } catch (error) {
     *   alert('Erro ao enviar mensagem. Tente pelo WhatsApp.');
     * } finally {
     *   submitBtn.textContent = 'Enviar Solicitação';
     *   submitBtn.disabled = false;
     * }
     * return; // Impede fallback para o WhatsApp após envio da API
     */

    // FALLBACK FRONT-END: Abre WhatsApp com a mensagem formatada
    const tipos = { fazenda: 'Fazenda', chacara: 'Chácara/Sítio', 'casa-urbana': 'Casa Urbana', investimento: 'Investimento', vender: 'Vender imóvel' };
    const msg = encodeURIComponent(`Olá Luiz Miguel! Vim pelo seu site.\n\n👤 ${nome}\n📱 ${fone}\n🏡 ${tipos[tipo] || tipo}\n💬 ${$('#mensagem')?.value.trim() || 'Gostaria de falar com você.'}`);

    setTimeout(() => {
      window.open(`https://wa.me/5514991117242?text=${msg}`, '_blank');
      submitBtn.textContent = '✓ Enviado!';

      // Reset após envio
      setTimeout(() => {
        submitBtn.textContent = 'Enviar Solicitação';
        submitBtn.disabled = false;
        form.reset();
      }, 3000);
    }, 600);
  });

  // Shake + form styles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shakeForm { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }
    .active-nav-link { color: var(--branco) !important; }
    .active-nav-link::after { width: 100% !important; }
  `;
  document.head.appendChild(style);

  /* ==================== ACTIVE NAV ==================== */
  const sections = $$('section[id]');
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 130;
    sections.forEach(s => {
      const link = $(`.nav-link[href="#${s.id}"]`);
      if (!link) return;
      link.classList.toggle('active-nav-link', y >= s.offsetTop && y < s.offsetTop + s.offsetHeight);
    });
  }, { passive: true });

  /* ==================== SMOOTH SCROLL ==================== */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', (e) => {
    const t = $(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 70) - 8, behavior: 'smooth' });
  }));

  /* ==================== MAGNETIC BUTTONS (Micro-interação Premium) ==================== */
  const magneticBtns = $$('.magnetic-btn');
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0px, 0px)`;
    });
  });

  /* ==================== PROPERTY MODAL & NETFLIX-STYLE SUGGESTIONS ==================== */
  const propertyCards = $$('.property-trigger');
  const modal = $('#propertyModal');
  const modalClose = $('#modalClose');

  if (modal && propertyCards.length > 0) {
    const mHero = $('#modalHeroBg');
    const mTitle = $('#modalTitle');
    const mPrice = $('#modalPrice');
    const mDesc = $('#modalDesc');
    const mSpecs = $('#modalSpecs');
    const mSimilar = $('#modalSimilarGrid');
    const mWaBtn = $('#modalWaBtn');

    // Open Modal
    propertyCards.forEach(card => {
      card.addEventListener('click', (e) => {
        // Prevent clicking inside card buttons bubbling strangely
        if (e.target.closest('a') && e.target.tagName !== 'BUTTON') return;

        const id = card.dataset.id;
        const type = card.dataset.type;
        const title = card.dataset.title;
        const img = card.dataset.img;
        const price = card.dataset.price;
        const desc = card.dataset.desc;
        const specs = JSON.parse(card.dataset.specs || '[]');

        // Populate
        mTitle.innerHTML = title;
        mHero.style.backgroundImage = `url('${img}')`;
        mPrice.innerHTML = price;
        mDesc.innerHTML = desc;

        mSpecs.innerHTML = '';
        specs.forEach(s => {
          mSpecs.innerHTML += `<div class="rspec"><span class="rspec-icon">${s.icon}</span><div><strong>${s.label}</strong><small>${s.sub}</small></div></div>`;
        });

        mWaBtn.href = `https://wa.me/5514991117242?text=${encodeURIComponent('Olá Luiz Miguel! Quero agendar uma visita ou saber mais sobre: ' + title)}`;

        // Netflix-style Similar Items (Same type, excluding current)
        mSimilar.innerHTML = '';
        const similars = propertyCards.filter(c => c.dataset.type === type && c.dataset.id !== id);

        if (similars.length > 0) {
          similars.forEach(sim => {
            const sTitle = sim.dataset.title;
            const sImg = sim.dataset.img;
            mSimilar.innerHTML += `
              <div class="ms-card" onclick="document.querySelector('[data-id=\\'${sim.dataset.id}\\']').click()">
                <div class="ms-img" style="background-image:url('${sImg}')"></div>
                <div class="ms-overlay"></div>
                <div class="ms-info">
                  <h4>${sTitle}</h4>
                  <span>Ver Detalhes →</span>
                </div>
              </div>
            `;
          });
        } else {
          mSimilar.innerHTML = '<p style="color:rgba(255,255,255,.5)">Nenhum imóvel similar encontrado no momento. Consulte pelo WhatsApp.</p>';
        }

        // Show Modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // block bg scroll
        $('.modal-container').scrollTo(0, 0); // Reset scroll inside modal
      });
    });

    // Close Modal
    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => { mSimilar.innerHTML = ''; }, 400); // clear after transition
    };

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

  }

  /* ==================== CUSTOM CURSOR (Premium Desktop) ==================== */
  if (window.innerWidth > 1024) {
    const cursorDot = document.createElement('div');
    const cursorRing = document.createElement('div');
    
    cursorDot.style.cssText = `position:fixed;width:8px;height:8px;background:var(--ouro);border-radius:50%;pointer-events:none;z-index:9999999;transform:translate(-50%,-50%);transition:transform 0.15s ease;`;
    cursorRing.style.cssText = `position:fixed;width:34px;height:34px;border:1px solid rgba(201,168,76,.6);border-radius:50%;pointer-events:none;z-index:9999998;transform:translate(-50%,-50%);transition:transform 0.25s ease, width 0.25s ease, height 0.25s ease, background 0.25s ease;`;

    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorRing);

    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let ringX = mouseX, ringY = mouseY;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    const render = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);

    const hoverables = $$('a, button, .property-trigger, .nav-link, .ms-card, select, input');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.style.width = '55px'; cursorRing.style.height = '55px'; cursorRing.style.background = 'rgba(201,168,76,0.1)';
        cursorDot.style.transform = 'translate(-50%,-50%) scale(0.5)';
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.style.width = '34px'; cursorRing.style.height = '34px'; cursorRing.style.background = 'transparent';
        cursorDot.style.transform = 'translate(-50%,-50%) scale(1)';
      });
    });
  }

  console.log('💎 Luiz Miguel | Corretor Premium | CRECI 211441-F | v3 — carregado.');
})();
