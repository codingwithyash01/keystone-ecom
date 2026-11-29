/* Keystone Ecommerce: interactions & motion */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  root.classList.add('js');
  if (reduce) root.classList.add('no-anim');

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
  }

  // Anchor links
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      const offset = -70;
      if (lenis) lenis.scrollTo(target, { offset });
      else window.scrollTo({ top: target.getBoundingClientRect().top + scrollY + offset, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Header: solid on scroll, hide on scroll down ---------- */
  const header = $('.site-header');
  const progress = $('.scroll-progress');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
    const goingDown = y > lastY && y > 400;
    if (!document.body.classList.contains('menu-open') && !header.matches(':focus-within')) header.classList.toggle('hide', goingDown);
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mega menu (keyboard / touch) ---------- */
  $$('.has-mega').forEach((li) => {
    const btn = $('.nav-trigger', li);
    btn.addEventListener('click', () => {
      const open = !li.classList.contains('open');
      $$('.has-mega.open').forEach((o) => { o.classList.remove('open'); $('.nav-trigger', o).setAttribute('aria-expanded', 'false'); });
      li.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    li.addEventListener('mouseleave', () => { li.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    $$('.has-mega.open').forEach((o) => o.classList.remove('open'));
    closeMenu();
  });

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger');
  const mmenu = $('#mobile-menu');
  function closeMenu() {
    if (!mmenu || !mmenu.classList.contains('open')) return;
    mmenu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('menu-open');
    lenis && lenis.start();
    setTimeout(() => { if (!mmenu.classList.contains('open')) mmenu.hidden = true; }, 500);
  }
  burger.addEventListener('click', () => {
    if (mmenu.classList.contains('open')) return closeMenu();
    mmenu.hidden = false;
    requestAnimationFrame(() => mmenu.classList.add('open'));
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('menu-open');
    header.classList.remove('hide');
    lenis && lenis.stop();
  });
  $$('#mobile-menu a').forEach((a) => a.addEventListener('click', closeMenu));
  addEventListener('resize', () => { if (innerWidth > 960) closeMenu(); });

  /* ---------- Hero intro ---------- */
  const heroItems = $$('[data-hero]');
  const heroVisual = $('.hero-visual');
  // Elements inside the hero visual marked [data-draw] (and the home dashboard) get .drawn when it appears
  const startVisual = () => {
    $$('.hero-visual [data-draw], .dash').forEach((el) => el.classList.add('drawn'));
    countUp($('.kpi-rev'), 2200, true);
  };

  if (!reduce && window.gsap) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (heroItems.length) tl.to(heroItems, { opacity: 1, y: 0, duration: 1, stagger: 0.12 });
    if (heroVisual) tl.fromTo(heroVisual, { opacity: 0, y: 40, rotateX: 8 }, { opacity: 1, y: 0, rotateX: 0, duration: 1.2, onStart: startVisual }, heroItems.length ? '-=0.8' : 0);
    if ($('.float-card')) tl.from('.float-card', { opacity: 0, scale: 0.8, duration: 0.6, stagger: 0.15, ease: 'back.out(1.7)', clearProps: 'opacity,scale,transform' }, '-=0.5');
  } else {
    heroItems.forEach((el) => { el.style.opacity = 1; el.style.transform = 'none'; });
    if (heroVisual) heroVisual.style.opacity = 1;
    startVisual();
  }

  /* ---------- Rotating word ---------- */
  const words = $$('.rot-word');
  if (words.length && !reduce) {
    let i = 0;
    setInterval(() => {
      const cur = words[i];
      i = (i + 1) % words.length;
      cur.classList.remove('is-on');
      cur.classList.add('is-out');
      words[i].classList.remove('is-out');
      words[i].classList.add('is-on');
      setTimeout(() => cur.classList.remove('is-out'), 600);
    }, 2400);
  }

  /* ---------- Order ticker ---------- */
  const tick = $$('.ticker-item');
  if (tick.length && !reduce) {
    let t = 0;
    setInterval(() => {
      tick[t].classList.remove('is-on');
      t = (t + 1) % tick.length;
      tick[t].classList.add('is-on');
    }, 2800);
  }

  /* ---------- Count up ---------- */
  function countUp(el, dur = 1800, money = false) {
    if (!el) return;
    const to = parseFloat(el.dataset.to);
    const fmt = (n) => (money ? Math.round(n).toLocaleString('en-IN') : Math.round(n).toString());
    if (reduce) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(to * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Scroll reveal ---------- */
  const groupDelay = (el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
    const idx = sibs.indexOf(el);
    return idx > 0 ? Math.min(idx * 0.08, 0.5) : 0;
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.style.setProperty('--d', groupDelay(el) + 's');
      el.classList.add('in');
      $$('.count', el).forEach((c) => countUp(c));
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach((el) => io.observe(el));

  /* ---------- Process timeline ---------- */
  const steps = $$('.step');
  const fill = $('.timeline-fill');
  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    if (fill) gsap.to(fill, {
      scaleX: 1, ease: 'none',
      scrollTrigger: {
        trigger: '.timeline', start: 'top 75%', end: 'bottom 55%', scrub: 0.6,
        onUpdate: (self) => steps.forEach((s, i) => s.classList.toggle('lit', self.progress >= i / steps.length + 0.02)),
      },
    });
    // Parallax glows
    gsap.utils.toArray('.hero .glow').forEach((g, i) => {
      gsap.to(g, { yPercent: i ? -30 : 40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    });
    if (heroVisual) gsap.to(heroVisual, { y: -60, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  } else {
    if (fill) fill.style.transform = 'scaleX(1)';
    steps.forEach((s) => s.classList.add('lit'));
  }

  /* ---------- Tilt + spotlight on cards ---------- */
  if (finePointer && !reduce) {
    $$('[data-tilt]').forEach((card) => {
      const max = card.classList.contains('dash') ? 6 : 7;
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) translateY(-4px)`;
        card.style.setProperty('--mx', x * 100 + '%');
        card.style.setProperty('--my', y * 100 + '%');
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    /* Magnetic buttons */
    $$('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        b.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  /* ---------- Marketplace tabs ---------- */
  const tabs = $$('.tab-list [role="tab"]');
  const indicator = $('.tab-indicator');
  const moveIndicator = (tab) => {
    if (!tab || !indicator) return;
    indicator.style.width = tab.offsetWidth + 'px';
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
    indicator.style.setProperty('--c', getComputedStyle(tab).getPropertyValue('--c'));
  };
  const selectTab = (tab, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-active', on);
    });
    moveIndicator(tab);
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', (e) => {
      const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      selectTab(tabs[(i + dir + tabs.length) % tabs.length], true);
    });
  });
  if (tabs.length) {
    requestAnimationFrame(() => moveIndicator(tabs.find((t) => t.getAttribute('aria-selected') === 'true')));
    addEventListener('resize', () => moveIndicator(tabs.find((t) => t.getAttribute('aria-selected') === 'true')));
    document.fonts && document.fonts.ready.then(() => moveIndicator(tabs.find((t) => t.getAttribute('aria-selected') === 'true')));
  }

  /* ---------- Results slider ---------- */
  const track = $('.results-track');
  if (track) $$('.sn-btn').forEach((b) => b.addEventListener('click', () => {
    const card = $('.case', track);
    const step = card.offsetWidth + 24;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const dir = Number(b.dataset.dir);
    if (dir > 0 && atEnd) track.scrollTo({ left: 0, behavior: 'smooth' });
    else track.scrollBy({ left: step * dir, behavior: 'smooth' });
  }));

  /* ---------- Testimonials ---------- */
  const tCards = $$('.t-card');
  const tDots = $$('.t-dots button');
  let tIdx = 0, tTimer;
  const showT = (i) => {
    tIdx = i;
    tCards.forEach((c, k) => c.classList.toggle('is-active', k === i));
    tDots.forEach((d, k) => { d.classList.toggle('is-active', k === i); d.setAttribute('aria-selected', String(k === i)); });
  };
  const autoT = () => { clearInterval(tTimer); if (!reduce) tTimer = setInterval(() => showT((tIdx + 1) % tCards.length), 6000); };
  tDots.forEach((d, i) => d.addEventListener('click', () => { showT(i); autoT(); }));
  const tWrap = $('.t-carousel');
  if (tWrap) {
    tWrap.addEventListener('mouseenter', () => clearInterval(tTimer));
    tWrap.addEventListener('mouseleave', autoT);
    let sx = null;
    tWrap.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    tWrap.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) { showT((tIdx + (dx < 0 ? 1 : -1) + tCards.length) % tCards.length); autoT(); }
      sx = null;
    });
    autoT();
  }

  /* ---------- Profit calculator ---------- */
  const calc = $('.calc');
  if (calc) {
    const f = { price: $('#c-price'), cost: $('#c-cost'), comm: $('#c-comm'), ship: $('#c-ship') };
    const out = { profit: $('#c-profit'), margin: $('#c-margin'), bar: $('#c-bar') };
    const GST_ON_FEES = 0.18;
    const run = () => {
      const price = +f.price.value || 0;
      const cost = +f.cost.value || 0;
      const fees = (price * (+f.comm.value || 0)) / 100 + (+f.ship.value || 0);
      const profit = price - cost - fees * (1 + GST_ON_FEES);
      const margin = price > 0 ? (profit / price) * 100 : 0;
      out.profit.textContent = (profit < 0 ? '-₹' : '₹') + Math.abs(Math.round(profit)).toLocaleString('en-IN');
      out.margin.textContent = margin.toFixed(1) + '%';
      out.profit.classList.toggle('neg', profit < 0);
      out.margin.classList.toggle('neg', profit < 0);
      out.bar.style.width = Math.max(0, Math.min(100, margin)) + '%';
    };
    $$('input[name="mp"]', calc).forEach((r) => r.addEventListener('change', () => {
      f.comm.value = r.dataset.comm;
      f.ship.value = r.dataset.ship;
      run();
    }));
    Object.values(f).forEach((i) => i.addEventListener('input', run));
    run();
  }

  /* ---------- Accordion: one open at a time ---------- */
  const accs = $$('.acc');
  accs.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) accs.forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* ---------- Contact & audit forms: send to /api/contact.php (emails support@) ---------- */
  const FORM_ENDPOINT = '/api/contact.php';
  $$('.audit-form').forEach((form) => {
    const msg = $('.form-msg', form);
    const btn = $('button[type="submit"]', form);
    const btnHTML = btn ? btn.innerHTML : '';

    // Spam protection: hidden honeypot field + the time the form was shown
    const hp = document.createElement('div');
    hp.className = 'hp-field';
    hp.setAttribute('aria-hidden', 'true');
    hp.innerHTML = '<label>Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off" /></label>';
    form.prepend(hp);
    const ts = Object.assign(document.createElement('input'), { type: 'hidden', name: '_ts', value: Math.floor(Date.now() / 1000) });
    form.append(ts);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let ok = true;
      $$('input[required]', form).forEach((i) => {
        const valid = i.checkValidity() && i.value.trim() !== '';
        i.classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) {
        msg.className = 'form-msg err';
        msg.textContent = 'Please fill in your name, a valid phone number and email.';
        const first = $('input.invalid', form);
        if (first) first.focus();
        return;
      }

      const data = new FormData(form);
      // checkboxes named "mp" are sent as mp[] so PHP receives a list
      const mps = data.getAll('mp');
      data.delete('mp');
      mps.forEach((m) => data.append('mp[]', m));
      data.append('_form', form.classList.contains('contact-form') ? 'Contact form' : 'Free audit request');
      data.append('_page', location.pathname);

      btn.disabled = true;
      btn.innerHTML = 'Sending…';
      msg.className = 'form-msg';
      msg.textContent = '';
      try {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error(out.error || 'Request failed');
        msg.className = 'form-msg ok';
        msg.textContent = form.dataset.success || "Thanks! We'll review your store and reach out within 48 hours.";
        form.reset();
        ts.value = Math.floor(Date.now() / 1000);
      } catch (err) {
        msg.className = 'form-msg err';
        const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        const reason = err.message && err.message !== 'Request failed' && !/fetch|network|json/i.test(err.message) ? esc(err.message) : 'Sorry, your message could not be sent.';
        msg.innerHTML = `${reason} You can also <a href="https://wa.me/918267060697" target="_blank" rel="noopener">WhatsApp us</a> or call <a href="tel:+918267060697">+91 82670 60697</a>.`;
      } finally {
        btn.disabled = false;
        btn.innerHTML = btnHTML;
      }
    });
  });

  /* ---------- Blog: search, category filter, pagination ---------- */
  const grid = $('.post-grid');
  if (grid) {
    const PER_PAGE = 6;
    const cards = $$('.post-card', grid);
    const featured = $('.featured-post');
    const search = $('#blog-q');
    const status = $('.feed-status');
    const empty = $('.feed-empty');
    const pager = $('.pager');
    const chips = $$('.fchip');
    const sideBtns = $$('.side-cats button');
    const state = { cat: 'all', q: '', page: 1 };
    const arrow = '<svg><use href="#i-arrow"/></svg>';

    const render = (scroll = false) => {
      const q = state.q.trim().toLowerCase();
      const filtering = state.cat !== 'all' || q;
      const match = (el) => (state.cat === 'all' || el.dataset.cat === state.cat) && (!q || el.dataset.text.includes(q));
      // Unfiltered: the featured article sits on top and its grid copy stays hidden.
      // Filtered: the big featured block hides and its grid copy competes like any other post.
      const pool = filtering ? cards : cards.filter((c) => !('featuredCopy' in c.dataset));
      const hits = pool.filter(match);
      if (featured) featured.hidden = !!filtering;
      const pages = Math.max(1, Math.ceil(hits.length / PER_PAGE));
      state.page = Math.min(state.page, pages);
      const start = (state.page - 1) * PER_PAGE;
      const shown = new Set(hits.slice(start, start + PER_PAGE));

      cards.forEach((c) => { c.hidden = !shown.has(c); c.classList.remove('pop'); });
      let n = 0;
      cards.forEach((c) => { if (!c.hidden) { void c.offsetWidth; c.style.setProperty('--pd', (n++ * 0.06) + 's'); c.classList.add('pop'); } });

      empty.hidden = hits.length > 0;
      status.textContent = filtering ? `${hits.length} article${hits.length === 1 ? '' : 's'} found` : '';

      pager.hidden = pages < 2;
      pager.innerHTML = pages < 2 ? '' :
        `<button data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''} aria-label="Previous page"><svg style="transform:rotate(180deg)"><use href="#i-arrow"/></svg></button>` +
        Array.from({ length: pages }, (_, i) => `<button data-page="${i + 1}"${i + 1 === state.page ? ' aria-current="page"' : ''}>${i + 1}</button>`).join('') +
        `<button data-page="${state.page + 1}" ${state.page === pages ? 'disabled' : ''} aria-label="Next page">${arrow}</button>`;

      chips.forEach((c) => { const on = c.dataset.cat === state.cat; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', String(on)); });
      sideBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.cat === state.cat));

      if (scroll) {
        const top = $('.blog-layout');
        if (lenis) lenis.scrollTo(top, { offset: -100 });
        else top.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }
    };

    const setCat = (cat, scroll) => { state.cat = cat; state.page = 1; render(scroll); };
    chips.forEach((c) => c.addEventListener('click', () => setCat(c.dataset.cat)));
    sideBtns.forEach((b) => b.addEventListener('click', () => setCat(state.cat === b.dataset.cat ? 'all' : b.dataset.cat, true)));
    pager.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-page]');
      if (!b || b.disabled) return;
      state.page = Number(b.dataset.page);
      render(true);
    });
    let t;
    if (search) {
      search.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => {
          const wasEmpty = !state.q;
          state.q = search.value; state.page = 1;
          render(wasEmpty && !!state.q);
        }, 180);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); search.focus(); }
      });
    }
    const reset = $('[data-reset]');
    if (reset) reset.addEventListener('click', () => { state.cat = 'all'; state.q = ''; state.page = 1; if (search) search.value = ''; render(true); });

    // Turn the featured article into a regular card that can appear in filtered results
    if (featured) {
      const card = document.createElement('article');
      card.className = 'post-card';
      card.dataset.cat = featured.dataset.cat;
      card.dataset.text = featured.dataset.text;
      const media = featured.querySelector('.featured-media').cloneNode(true);
      media.className = 'post-media';
      const cov = media.querySelector('.cover');
      cov.classList.remove('cover-lg');
      const body = document.createElement('div');
      body.className = 'post-body';
      const link = featured.querySelector('h2 a');
      body.innerHTML = `${featured.querySelector('.post-meta').outerHTML}<h3><a href="${link.getAttribute('href')}">${link.textContent}</a></h3><p>${featured.querySelector('.featured-body > p').textContent}</p>
        <div class="post-foot"><span class="author"><span class="author-av">K</span>Keystone Team</span><a href="${link.getAttribute('href')}" class="read-more">Read more ${arrow}</a></div>`;
      card.append(media, body);
      card.hidden = true;
      grid.prepend(card);
      cards.unshift(card);
      card.dataset.featuredCopy = '';
    }
    render();
  }

  /* ---------- Packages: cost estimator ---------- */
  const est = $('.est');
  if (est) {
    const photoPrice = Number(est.dataset.photo) || 0;
    const range = $('#est-photos', est);
    const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
    const runEst = () => {
      const plan = Number($('input[name="plan"]:checked', est).value);
      const photos = Number(range.value);
      const photoCost = photos * photoPrice;
      $('#est-photos-out', est).textContent = photos;
      $('#est-photos-n', est).textContent = photos;
      $('#est-plan', est).textContent = inr(plan);
      $('#est-photo', est).textContent = inr(photoCost);
      $('#est-total', est).textContent = inr(plan + photoCost);
      range.style.setProperty('--fill', (photos / Number(range.max)) * 100 + '%');
    };
    range.addEventListener('input', runEst);
    $$('input[name="plan"]', est).forEach((r) => r.addEventListener('change', runEst));
    runEst();
  }

  const yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
