// ============ KIVOPLIX · main.js ============
// Render, navegación, FAQ, pilares, sesiones, modal, cursor, animaciones.
// NO tocar: js/configuration.js (tus datos), js/payments.js (checkout).
(() => {
  const K = window.KX,
        $ = (s, r = document) => r.querySelector(s),
        $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const base = document.body.dataset.base || '',
        page = document.body.dataset.page || 'home';
  // En una recarga, comenzar desde el inicio de la landing page
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

const navigationEntry = performance.getEntriesByType('navigation')[0];

if (navigationEntry?.type === 'reload') {
  window.addEventListener('pageshow', () => {
    window.scrollTo(0, 0);
  }, { once: true });
}
  const store = {
    get: k => { try { return localStorage.getItem('kx.' + k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem('kx.' + k, v); } catch {} }
  };
  const S = {
    lang: store.get('lang') || 'es',
    reduce: store.get('reduce') === '1' || matchMedia('(prefers-reduced-motion:reduce)').matches,
    cursor: store.get('cursor') !== '0'
  };
  const T  = () => K.ui[S.lang];
  const L  = o => (o && typeof o === 'object' && (o[S.lang] !== undefined)) ? o[S.lang] : (typeof o === 'string' ? o : '');
  const P  = v => K.isPending(v) ? `<span class="pending">${v}</span>` : (v || '');

  // ── Iconos SVG ───────────────────────────────────────────────
  const ico = {
    cpu:   '<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    code:  '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    brain: '<path d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 0V7a3 3 0 00-3-3zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 0"/>',
    lock:  '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>'
  };
  const svg   = (n, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${ico[n]}</svg>`;
  const arrow = '<svg viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 5h14M10 1l4 4-4 4"/></svg>';
  const socIco = {
    tiktok:    '<path d="M14 3v11a3.5 3.5 0 11-3.5-3.5M14 3c.5 3 2.5 4.5 5 4.5"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    youtube:   '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
    x:         '<path d="M4 4l16 16M20 4L4 20"/>',
    whatsapp:  '<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.8-1z"/>'
  };
  const fmtDate = d => new Intl.DateTimeFormat(S.lang, {
    weekday:'long', day:'numeric', month:'long', year:'numeric', timeZone:'UTC'
  }).format(new Date(d + 'T12:00:00Z'));

  const href = id => (page === 'home' ? '' : base + 'index.html') + '#' + id;
  const ids  = ['academia','pilares','programa','precios','faq'];

  // ── MODAL genérico ────────────────────────────────────────────
  let modalScrollY = 0;
  // Recibe HTML para el contenido; maneja foco, Escape, clic-fondo.
  function openModal(htmlContent, wide = false) {
  let d = $('#kx-modal');

  if (!d) {
    d = document.createElement('dialog');
    d.id = 'kx-modal';
    d.setAttribute('aria-modal', 'true');
    document.body.appendChild(d);

    // Cerrar al hacer clic en el fondo
    d.addEventListener('click', e => {
      if (e.target === d) d.close();
    });

    // Restaurar el documento al cerrar el modal
    d.addEventListener('close', () => {
      document.body.classList.remove('modal-open');
      document.body.style.top = '';

      window.scrollTo({
        top: modalScrollY,
        left: 0,
        behavior: 'instant'
      });
    });
  }

  // Guardar la posición exacta de la página
  modalScrollY = window.scrollY;

  d.className = wide ? 'modal-wide' : '';

  d.innerHTML = `
    <button class="modal-x icon-btn"
      aria-label="${T().close}">✕</button>
    <div class="modal-body">${htmlContent}</div>
  `;

  d.querySelector('.modal-x').onclick = () => d.close();

  // Acordeones
  $$('.macc-q', d).forEach(q => {
    q.onclick = () => {
      const open = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', String(!open));
    };
  });

  // Abrir todos / cerrar todos
  const toggleAll = $('#macc-toggle', d);

  if (toggleAll) {
    toggleAll.onclick = () => {
      const qs = $$('.macc-q', d);
      const anyOpen = qs.some(
        q => q.getAttribute('aria-expanded') === 'true'
      );

      qs.forEach(q => {
        q.setAttribute('aria-expanded', String(!anyOpen));
      });

      toggleAll.textContent = anyOpen
        ? (S.lang === 'es' ? 'Abrir todos' : 'Expand all')
        : (S.lang === 'es' ? 'Cerrar todos' : 'Collapse all');
    };
  }

  // BLOQUEAR EL FONDO EN SU POSICIÓN ACTUAL
  document.body.style.top = `-${modalScrollY}px`;
  document.body.classList.add('modal-open');

  // Abrir el modal
  d.showModal();

  // Enfocar sin provocar desplazamientos
  requestAnimationFrame(() => {
    d.querySelector('.modal-x')?.focus({
      preventScroll: true
    });
  });
}



  // ── Shell (header + footer) ───────────────────────────────────
  function shell() {
    const t = T(), b = K.brand;
    const logo = b.logoImage
      ? `<img src="${base}${b.logoImage}" alt="${b.name}" style="height:28px">`
      : `${b.name}<i></i>`;

    $('#hdr').innerHTML = `
      <div class="wrap bar">
        <a class="logo" href="${base || './'}index.html" aria-label="${b.name}">${logo}</a>
        <nav id="nav" aria-label="${t.menu}">
          ${ids.map((id,i) => `<a href="${href(id)}" data-id="${id}">${t.nav[i]}</a>`).join('')}
        </nav>
        <button class="icon-btn" id="setBtn" aria-label="${t.settings}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>
          </svg>
        </button>
        <button class="btn" data-enroll="plus">${t.enroll}</button>
        <button class="burger" id="burger" aria-expanded="false" aria-controls="nav" aria-label="${t.menu}">
          <i></i><i></i>
        </button>
        <span class="prog" id="prog"></span>
      </div>`;

    const sl = Object.entries(K.social).map(([k,v]) =>
      K.isPending(v)
        ? `<span class="icon-btn off" role="img" aria-label="${k}" title="${v}">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${socIco[k]}</svg>
           </span>`
        : `<a class="icon-btn" href="${v}" target="_blank" rel="noopener" aria-label="${k}">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${socIco[k]}</svg>
           </a>`
    ).join('');

    const lg = Object.keys(K.legal).map(k =>
      `<li><a href="${base ? '' : 'pages/'}${k}.html" target="_blank" rel="noopener">${L(K.legal[k])}</a></li>`
    ).join('');

    $('#ftr').innerHTML = `
      <div class="wrap">
        <div class="fg">
          <div>
            <a class="logo" href="${base || './'}index.html">${b.name}<i></i></a>
            <p style="margin-top:14px;max-width:34ch">${t.by} ${b.parent}. ${b.founder}, ${L(b.founderRole)}.</p>
            <div class="soc">${sl}</div>
          </div>
          <div><h4>${t.contact}</h4><ul><li><a href="mailto:${b.email}">${b.email}</a></li></ul></div>
          <div><h4>${t.legalT}</h4><ul>${lg}</ul></div>
        </div>
        <div class="copy"><span>© ${new Date().getFullYear()} ${b.parent} · ${b.name}. ${t.rights}</span></div>
      </div>`;

    $('#burger').onclick = e => {
      const o = $('#nav').classList.toggle('open');
      e.currentTarget.setAttribute('aria-expanded', o);
      document.body.style.overflow = o ? 'hidden' : '';
    };
    $$('#nav a').forEach(a => a.addEventListener('click', () => {
      $('#nav').classList.remove('open');
      $('#burger').setAttribute('aria-expanded','false');
      document.body.style.overflow = '';
    }));
    $('#setBtn').onclick = () => $('#settings').showModal();
    $$('[data-enroll]').forEach(el =>
      el.onclick = () => window.KXPay && KXPay.open(el.dataset.enroll, S.lang)
    );
    document.title = page === 'home'
      ? `${b.name} · ${L({es:'Academia digital de tecnología',en:'Digital technology academy'})}`
      : `${L(K.legal[page]) || b.name} · ${b.name}`;
    document.documentElement.lang = S.lang;
  }

  // ── Ajustes ───────────────────────────────────────────────────
  function settings() {
    const t = T(), d = $('#settings');
    d.innerHTML = `
      <button class="icon-btn x" aria-label="${t.close}" id="sx">✕</button>
      <h3>${t.settings}</h3>
      <div class="row"><span>${t.lang}</span>
        <div class="seg">
          <button data-l="es" aria-pressed="${S.lang==='es'}">ES</button>
          <button data-l="en" aria-pressed="${S.lang==='en'}">EN</button>
        </div>
      </div>
      <div class="row"><span>${t.motion}</span>
        <button class="sw" role="switch" aria-checked="${S.reduce}" data-s="reduce" aria-label="${t.motion}"></button>
      </div>
      <div class="row"><span>${t.cursor}</span>
        <button class="sw" role="switch" aria-checked="${S.cursor}" data-s="cursor" aria-label="${t.cursor}"></button>
      </div>`;
    $('#sx').onclick = () => d.close();
    $$('[data-l]', d).forEach(b => b.onclick = () => {
      S.lang = b.dataset.l; store.set('lang', S.lang); build();
      $('#settings').showModal();
    });
    $$('[data-s]', d).forEach(b => b.onclick = () => {
      const k = b.dataset.s; S[k] = !S[k];
      store.set(k, S[k] ? '1' : '0');
      b.setAttribute('aria-checked', S[k]); apply();
    });
    d.onclick = e => { if (e.target === d) d.close(); };
  }

  const apply = () => {
    document.body.classList.toggle('no-motion', S.reduce);
    $$('.rv').forEach(e => S.reduce && e.classList.add('in'));
    document.body.classList.toggle('nocur', !S.cursor || S.reduce);
  };

  // ── Render: pilares ───────────────────────────────────────────
  // Muestra los primeros 5 temas como chips; "Ver más" abre modal con todos
  // organizados en grid de chips más amplio.
  function renderPillar(p, i) {
    const t = T();
    const rawTopics = L(p.topics);
    const topics = Array.isArray(rawTopics)
      ? rawTopics
       : Array.isArray(p.topics)
      ? p.topics
       : p.topics
      ? [p.topics]
       : [];
    const preview = topics.slice(0, 5);
    const hasMore = topics.length > 5;

    // Label bilingüe del botón ver más
    const moreLabel = S.lang === 'es' ? 'Ver más' : 'See more';

    const chipsPreview = preview.map(x =>
      `<span class="chip">${P(x)}</span>`
    ).join('');

    const html = `
      <div class="card pillar-card rv" style="--d:${i * .06}s">
        <div class="pillar-top">
          ${svg(p.icon)}
          <h3>${L(p.name)}</h3>
        </div>
        <p class="mut">${L(p.desc)}</p>
        <div class="chip-row">${chipsPreview}</div>
        ${hasMore
          ? `<button class="pill-more" data-pi="${i}" aria-label="${moreLabel} ${L(p.name)}">${moreLabel} <span aria-hidden="true">+</span></button>`
          : ''}
      </div>`;
    return html;
  }

  function openPillarModal(idx) {
    const p  = K.pillars[idx], t = T();
    const rawTopics = L(p.topics);
    const topics = Array.isArray(rawTopics)
    ? rawTopics
    : Array.isArray(p.topics)
    ? p.topics
    : p.topics
    ? [p.topics]
    : [];
    const chips  = topics.map(x => `<span class="chip chip-lg">${P(x)}</span>`).join('');
    openModal(`
      <div class="modal-kicker">${svg(p.icon,'modal-icon')}</div>
      <h2 class="modal-title">${L(p.name)}</h2>
      <p class="modal-desc">${L(p.desc)}</p>
      <div class="chip-grid">${chips}</div>
    `, false);
  }

  // ── Render: sesión (tarjeta) ──────────────────────────────────
  // Muestra: fecha, pilar, objetivo corto. Botón "Ver más" → modal completo.
  function renderSession(s) {
    const t  = T();
    const p = K.pillars[s.pillar - 1];
    const moreLabel = S.lang === 'es' ? 'Ver más' : 'See more';

    // Objetivo corto: si existe shortObjective lo usa, si no trunca objective a 100 chars
    const objShort = s.shortObjective
      ? L(s.shortObjective)
      : (() => { const full = L(s.objective); return full && full.length > 100 ? full.slice(0,97) + '…' : full; })();
    const outShort = s.shortOutcome
      ? L(s.shortOutcome)
      : '';

    const hasMore = s.objective || s.expectedOutcome || s.syllabus;

    return `
      <article class="card sess-card">
        <div class="meta">
          <span class="tag">${K.time}</span>
          <span class="tag">${s.duration} ${t.min}</span>
        </div>
        <div class="d">${fmtDate(s.date)}</div>
        <h3>${L(p.name)}</h3>
        <p class="mut sess-obj">
  <strong>${S.lang === 'es' ? 'Objetivo:' : 'Objective:'}</strong>
  ${P(objShort)}
</p>

${outShort ? `
  <p class="mut sess-outcome">
    <strong>${S.lang === 'es' ? 'Aprendizaje esperado:' : 'Expected outcome:'}</strong>
    ${P(outShort)}
  </p>
` : ''}
        ${hasMore ? `<button class="pill-more" data-si="${s.date}" style="margin-top:auto">${moreLabel} <span aria-hidden="true">→</span></button>` : ''}
      </article>`;
  }

  // ── Render: modal sesión ──────────────────────────────────────
  // Objetivo completo + resultado esperado + temario (bloques acordeón).
  function openSessionModal(dateKey) {
    const s = K.sessions.find(x => x.date === dateKey);
    if (!s) return;
    const t = T(), p = K.pillars[s.pillar - 1];
    const expandAll  = S.lang === 'es' ? 'Abrir todos' : 'Expand all';

    // Syllabus: puede ser string pendiente, array de bloques, o array de strings
    let sylHTML = '';
    if (Array.isArray(s.syllabus)) {
      // Array de bloques: [{name, topics:[], purpose}] o strings simples
      const isBlocks = s.syllabus.length && typeof s.syllabus[0] === 'object';
      if (isBlocks) {
        sylHTML = `
          <div class="macc-controls">
            <button id="macc-toggle" class="pill-link">${expandAll}</button>
          </div>
          ${s.syllabus.map((bl, bi) => {
            const blName  = L(bl.name) || bl;
            const blItems = Array.isArray(bl.topics) ? bl.topics.map(x => `<li>${P(L(x))}</li>`).join('') : '';
            const blPurp  = bl.purpose ? `<p class="macc-purpose">${P(L(bl.purpose))}</p>` : '';
            return `
              <div class="macc-item">
                <button class="macc-q" aria-expanded="false">
                  <span class="macc-n">Bloque ${bi + 1}</span>
                  <span class="macc-name">${blName}</span>
                  <i class="macc-arr" aria-hidden="true"></i>
                </button>
                <div class="macc-body">
                  <div>
                    ${blItems ? `<ul class="macc-list">${blItems}</ul>` : ''}
                    ${blPurp}
                  </div>
                </div>
              </div>`;
          }).join('')}`;
      } else {
        // Array de strings simples → chips
        sylHTML = `<div class="chip-grid">${s.syllabus.map(x => `<span class="chip chip-lg">${P(L(x))}</span>`).join('')}</div>`;
      }
    } else {
      sylHTML = `<p class="mut">${P(L(s.syllabus))}</p>`;
    }

    openModal(`
      <p class="modal-kicker-text">${fmtDate(s.date)} · ${K.time} · ${s.duration} ${t.min}</p>
      <h2 class="modal-title">${L(p.name)}</h2>

      <div class="modal-section">
        <span class="modal-label">${t.obj}</span>
        <p>${P(L(s.objective))}</p>
      </div>

      ${s.expectedOutcome ? `
      <div class="modal-section">
        <span class="modal-label">${S.lang === 'es' ? 'Resultado de aprendizaje esperado' : 'Expected learning outcome'}</span>
        <p>${P(L(s.expectedOutcome))}</p>
      </div>` : ''}

      <div class="modal-section">
        <span class="modal-label">${t.syl}</span>
        ${sylHTML}
      </div>
    `, true);
  }

  // ── Home ──────────────────────────────────────────────────────
  function home() {
    const t = T(), el = $('#main');
    const week = n => K.sessions.filter(s => s.week === n);

    const orbit = `
      <div class="orbit rv" aria-hidden="true">
        <svg viewBox="0 0 400 400">
          <circle class="ring" cx="200" cy="200" r="70"/>
          <circle class="ring" cx="200" cy="200" r="130"/>
          <circle class="ring" cx="200" cy="200" r="190"/>
          <circle class="pulse" cx="200" cy="200" r="30"/>
          <g class="rot">
            ${K.pillars.map((p,i) => {
              const a = i / 6 * 6.2832, r = i%2 ? 130 : 190;
              return `<circle class="node" cx="${200 + r*Math.cos(a)}" cy="${200 + r*Math.sin(a)}" r="14"/>`;
            }).join('')}
          </g>
          <circle class="core" cx="200" cy="200" r="34"/>
          <text x="200" y="208">K</text>
        </svg>
      </div>`;

    el.innerHTML = `
      <!-- HERO -->
      <section class="hero">
        <div class="wrap">
          <div>
            <span class="kicker rv">${t.heroKicker}</span>
            <h1 class="rv">
              <span>${t.heroTitle[0]}</span>
              <em>${t.heroTitle[1]}</em>
            </h1>
            <p class="lead rv" style="--d:.1s">${t.heroText}</p>
            <div class="ctas rv" style="--d:.2s">
              <button class="btn" data-enroll="plus">${t.enroll}${arrow}</button>
              <a class="btn ghost" href="#programa">${t.program}</a>
            </div>
            <div class="cd rv" style="--d:.3s">
              <small>${t.cdLabel}</small>
              <div id="cd" aria-live="off"></div>
            </div>
          </div>
          ${orbit}
        </div>
      </section>

      <!-- ACADEMIA -->
      <section id="academia">
        <div class="wrap">
          <div class="sec-h">
            <h2 class="rv">${t.aboutT}</h2>
            <p class="lead rv">${t.aboutP}</p>
          </div>
          <div class="seven">
            ${t.about.map((a,i) => `
              <div class="rv" style="--d:${i*.05}s">
                <b>0${i+1}</b><p>${a}</p>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- PILARES -->
      <section id="pilares">
        <div class="wrap">
          <div class="sec-h">
            <h2 class="rv">${t.pillarsT}</h2>
          </div>
          <div class="pillars">
            ${K.pillars.map((p,i) => renderPillar(p,i)).join('')}
          </div>
        </div>
      </section>

      <!-- PROGRAMA -->
      <section id="programa">
        <div class="wrap">
          <div class="sec-h">
            <h2 class="rv">${t.progT}</h2>
            <p class="lead rv">${t.progP}</p>
          </div>
          <div class="weeks">
            ${[1,2,3].map(n => `
              <div class="wk">
                <h3>${t.week} ${n}</h3>
                <div class="sess">
                  ${week(n).map(s => `<div class="rv">${renderSession(s)}</div>`).join('')}
                </div>
              </div>`).join('')}
          </div>
          <p class="plat">${t.platform}: ${P(K.meeting.platform)} · ${K.timezoneLabel}</p>
        </div>
      </section>

      <!-- PRECIOS -->
      <section id="precios">
        <div class="wrap">
          <div class="sec-h"><h2 class="rv">${t.priceT}</h2></div>
          <div class="plans">
            ${K.plans.map(p => `
              <article class="card plan rv ${p.featured ? 'feat' : ''}">
                <div class="hd">
                  <h3>${p.name}</h3>
                  ${p.featured ? `<span class="tag">${t.popular}</span>` : ''}
                </div>
                <div>
                  <span class="price">$${p.price}<small> ${p.currency}</small></span>
                  ${p.laterPrice ? `<p class="mut" style="margin-top:8px">${t.launch} · ${t.first} ${p.limit} · ${t.then}: $${p.laterPrice} ${p.currency}</p>` : ''}
                </div>
                ${p.lead ? `<p class="mut">${L(p.lead)}</p>` : ''}
                <ul>${p.features[S.lang].map(f => `<li>${f}</li>`).join('')}</ul>
                <button class="btn" data-enroll="${p.id}">${t.buy} ${p.name.split(' ')[1]}${arrow}</button>
              </article>`).join('')}
          </div>

          <h2 class="rv" style="margin-top:100px;font-size:clamp(1.6rem,4vw,2.4rem)">${t.promoT}</h2>
          <div class="promos" style="margin-top:32px">
            ${K.promos.map(p => `
              <article class="card promo rv">
                <div class="n">${p.n}</div>
                <h3>${p[S.lang][0]}</h3>
                <p class="mut">${p[S.lang][1]}</p>
                ${p.link ? `<a href="pages/${p.link}.html" target="_blank" rel="noopener">${t.promoLink} →</a>` : ''}
              </article>`).join('')}
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section id="faq">
        <div class="wrap">
          <h2 class="rv" style="text-align:center;margin-bottom:56px">${t.faqT}</h2>
          <div class="faq">
            ${K.faq.map((f,i) => {
              const qi = S.lang === 'es' ? 0 : 1;
              const q  = f[0].split('|')[qi];
              const a  = f[1].split('|')[qi];
              return `
                <div class="faq-i rv">
                  <button class="faq-q" aria-expanded="false" aria-controls="fa${i}" id="fq${i}">${q}<i></i></button>
                  <div class="faq-a" id="fa${i}" role="region" aria-labelledby="fq${i}">
                    <div><p>${P(a)}</p></div>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- CTA FINAL -->
      <section class="cta">
        <div class="wrap">
          <h2 class="rv">${t.ctaT}</h2>
          <p class="rv">${t.ctaP}</p>
          <div class="ctas rv">
            <button class="btn" data-enroll="plus">${t.enroll}${arrow}</button>
            <a class="btn ghost" href="mailto:${K.brand.email}">${t.contact}</a>
          </div>
        </div>
      </section>`;

    // Eventos: pilares ver más
    $$('[data-pi]').forEach(btn =>
      btn.onclick = () => openPillarModal(parseInt(btn.dataset.pi))
    );

    // Eventos: sesiones ver más
    $$('[data-si]').forEach(btn =>
      btn.onclick = () => openSessionModal(btn.dataset.si)
    );

    // FAQ acordeones
    $$('.faq-q').forEach(q => q.onclick = () => {
      const open = q.getAttribute('aria-expanded') === 'true';
      $$('.faq-q').forEach(x => x.setAttribute('aria-expanded','false'));
      q.setAttribute('aria-expanded', String(!open));
    });

    // Enroll buttons
    $$('[data-enroll]').forEach(el =>
      el.onclick = () => window.KXPay && KXPay.open(el.dataset.enroll, S.lang)
    );

    countdown();
  }

  // ── Cuenta regresiva ──────────────────────────────────────────
  let cdT;
  function countdown() {
    const box = $('#cd'); if (!box) return; clearInterval(cdT);
    const tick = () => {
      let s = Math.floor((new Date(K.start) - Date.now()) / 1000);
      const t = T();
      if (s <= 0) { box.innerHTML = `<b style="font-size:1rem">${t.cdLive}</b>`; return clearInterval(cdT); }
      const v = [Math.floor(s/86400), Math.floor(s%86400/3600), Math.floor(s%3600/60), s%60];
      box.innerHTML = v.map((n,i) =>
        `<b>${String(n).padStart(2,'0')}<span>${t.cd[i]}</span></b>`
      ).join('');
    };
    tick(); cdT = setInterval(tick, 1000);
  }

  // ── Páginas legales y de estado ───────────────────────────────
  function legal() {
    const t = T(), d = K.legal[page], el = $('#main');
    if (page === 'exito' || page === 'cancelado') {
      const ok = page === 'exito';
      el.innerHTML = `
        <div class="status">
          <div>
            <span class="kicker">Kivoplix</span>
            <h1 style="font-size:clamp(2.2rem,7vw,4.5rem)">${ok ? t.okT : t.failT}</h1>
            <p>${ok ? t.okP : t.failP}</p>
            <a class="btn" href="${base}index.html${ok ? '' : '#precios'}">${t.back}</a>
          </div>
        </div>`;
      return;
    }
    if (!d) return;
    const policyLang = d.intro && d.intro[S.lang] ? d.intro[S.lang] : '';
    const policySections = (d.sections || []).map((section, i) => `
      <section class="legal-section">
        <h2>${i + 1}. ${L(section.title)}</h2>
        ${(section.body[S.lang] || section.body.es).map(paragraph => `<p>${paragraph}</p>`).join('')}
      </section>`).join('');
    el.innerHTML = `
      <article class="doc">
        <a href="${base}index.html" class="mut">← ${t.back}</a>
        <h1>${L(d)}</h1>
        ${policyLang ? `<p class="mut" style="margin-bottom:24px">${policyLang}</p>` : ''}
        ${policySections}
      </article>`;
  }

  // ── Scroll reveal ─────────────────────────────────────────────
  let obs;
  function reveal() {
    obs && obs.disconnect();
    obs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    }), { threshold: .1 });
    $$('.rv').forEach(e => S.reduce ? e.classList.add('in') : obs.observe(e));
  }

  // ── Scroll spy + progress bar ─────────────────────────────────
  function spy() {
    const h = $('#hdr'), p = $('#prog');
    const f = () => {
      h.classList.toggle('s', scrollY > 20);
      p.style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + '%';
    };
    f(); addEventListener('scroll', f, { passive: true });
    if (page === 'home') {
      const so = new IntersectionObserver(es => es.forEach(e =>
        e.isIntersecting && $$('#nav a').forEach(a =>
          a.classList.toggle('on', a.dataset.id === e.target.id)
        )
      ), { rootMargin: '-45% 0px -50% 0px' });
      ids.forEach(i => { const s = document.getElementById(i); s && so.observe(s); });
    }
  }

  // ── Cursor personalizado ──────────────────────────────────────
  function cursor() {
    if (matchMedia('(hover:none),(pointer:coarse)').matches) return;
    const a = document.createElement('div'), r = document.createElement('div');
    a.className = 'cur'; r.className = 'cur-r'; document.body.append(a, r);
    let x = 0, y = 0, rx = 0, ry = 0, on = false;
    addEventListener('mousemove', e => {
      x = e.clientX; y = e.clientY;
      if (!on && !document.body.classList.contains('nocur')) { a.style.opacity = r.style.opacity = 1; on = true; }
      if (document.body.classList.contains('nocur')) { a.style.opacity = r.style.opacity = 0; on = false; }
    });
    document.addEventListener('mouseleave', () => a.style.opacity = r.style.opacity = 0);
    addEventListener('mouseover', e => r.classList.toggle('h', !!e.target.closest('a,button,[role=switch],input,select,label')));
    (function loop() {
      rx += (x - rx) * .18; ry += (y - ry) * .18;
      a.style.transform = `translate(${x}px,${y}px)`;
      r.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    })();
  }

  // ── Build ─────────────────────────────────────────────────────
  function build() {
    shell(); settings();
    page === 'home' ? home() : legal();
    apply(); reveal();
  }

  document.body.insertAdjacentHTML('afterbegin', '<header id="hdr"></header>');
  document.body.insertAdjacentHTML('beforeend',
    '<dialog id="settings" aria-label="Settings"></dialog><footer id="ftr"></footer>'
  );
  build(); spy(); cursor();
  window.KXApp = { S, T, L, get lang() { return S.lang; } };
})();
