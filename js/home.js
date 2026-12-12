// Home: "Follow the pour" story. The resin stream draws itself as you scroll.
(() => {
  const STEPS = [
    {
      title: 'Measure',
      bg: '#FFFFFF',
      edge: '#FFE3F1',
      text: 'Part A (the resin) and Part B (the hardener), measured to the exact ratio. This is the one step you never guess.',
    },
    {
      title: 'Mix',
      bg: '#DCD3FF',
      edge: '#FFFFFF',
      text: 'Stir slowly for a few minutes, scraping the sides and bottom. Slow hands keep the bubbles out.',
    },
    {
      title: 'Colour & treasures',
      bg: '#E6F6FF',
      edge: '#DCD3FF',
      text: 'Pigment, mica or ink for colour, then dried flowers, gold flakes or a name, all placed by hand while it is still liquid.',
    },
    {
      title: 'Pour',
      bg: '#C8F560',
      edge: '#E6F6FF',
      text: 'Into the mould, slowly, from one corner, letting the resin find its own level.',
    },
    {
      title: 'Cure & demould',
      bg: '#F4F1FF',
      edge: '#C8F560',
      text: 'Cover it and leave it to harden into a glossy, glass-clear piece. Then it pops out of the mould.',
    },
  ];

  // Which side of the screen the phone stream runs on, for the hero+step 1, then steps 2–5.
  const LANE_SIDES = ['right', 'left', 'right', 'left', 'right'];

  const HOME_COURSES = [
    {
      tag: 'ONLINE',
      title: 'Online Resin Art Masterclass',
      text: 'Basic to advanced resin art, live from home. ₹4,499 without the kit, ₹7,499 with it.',
      pills: ['Live on Zoom', '5–6 days', 'Certificate', '30 days support'],
      price: 'from ₹4,499',
      cta: 'Start learning',
      href: 'courses.html#online',
      mould: { shape: 'drop', from: '#9FD8FF', to: '#6B4EFF' },
    },
    {
      tag: 'OFFLINE · STUDIO',
      title: 'Offline Resin Art Masterclass',
      text: 'Complete hands-on training, basic to advanced, at our studio.',
      pills: ['3 days · Pirangut, Pune', 'All materials included', 'Certificate', '30 days support'],
      price: '₹9,499',
      cta: 'Start learning',
      href: 'courses.html#offline',
      mould: { shape: 'hex', from: '#C8F560', to: '#FF6FB5' },
    },
  ];

  // ---------- step illustrations ----------
  const PETALS = [0, 72, 144, 216, 288];
  const FLAKES = [
    [30, 36, 16, 11, 20],
    [162, 46, 12, 8, 40],
    [36, 160, 14, 10, -20],
    [150, 158, 18, 13, 10],
    [100, 176, 10, 7, 30],
  ];

  const STEP_ARTS = [
    // Measure
    `<rect width="200" height="200" fill="#E6F6FF" />
    <rect x="38" y="62" width="52" height="104" rx="12" fill="#FFFFFF" stroke="#17123A" stroke-width="5" />
    <rect x="50" y="44" width="28" height="20" rx="4" fill="#FF6FB5" stroke="#17123A" stroke-width="4" />
    <rect x="41" y="110" width="46" height="53" rx="8" fill="#FF6FB5" />
    <text x="64" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="26" fill="#17123A">A</text>
    <rect x="110" y="62" width="52" height="104" rx="12" fill="#FFFFFF" stroke="#17123A" stroke-width="5" />
    <rect x="122" y="44" width="28" height="20" rx="4" fill="#6B4EFF" stroke="#17123A" stroke-width="4" />
    <rect x="113" y="110" width="46" height="53" rx="8" fill="#9FD8FF" />
    <text x="136" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="26" fill="#17123A">B</text>
    <path d="M96 120 H104 M96 135 H104 M96 150 H104" stroke="#17123A" stroke-width="3" />`,
    // Mix
    `<rect width="200" height="200" fill="#FFE3F1" />
    <path d="M44 70 H156 L146 168 H54 Z" fill="#FFFFFF" stroke="#17123A" stroke-width="5" stroke-linejoin="round" />
    <path d="M48 96 H152 L146 166 H54 Z" fill="#9FD8FF" />
    <path d="M66 120 C86 104 110 136 134 118" stroke="#FF6FB5" stroke-width="7" fill="none" stroke-linecap="round" />
    <path d="M76 142 C96 130 116 152 130 140" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" />
    <rect x="112" y="18" width="14" height="120" rx="7" fill="#FFC23D" stroke="#17123A" stroke-width="4" transform="rotate(18 119 78)" />`,
    // Colour & treasures
    `<rect width="200" height="200" fill="#E6F6FF" />
    ${PETALS.map((r) => `<ellipse cx="100" cy="66" rx="16" ry="28" fill="#FF6FB5" stroke="#17123A" stroke-width="3" transform="rotate(${r} 100 96)" />`).join('')}
    <circle cx="100" cy="96" r="14" fill="#FFC23D" stroke="#17123A" stroke-width="3" />
    ${FLAKES.map(([x, y, w, h, r]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFC23D" stroke="#17123A" stroke-width="1.5" transform="rotate(${r} ${x} ${y})" />`).join('')}`,
    // Pour
    `<rect width="200" height="200" fill="#F0FFD6" />
    <g transform="translate(40 92) scale(0.5)">
      <path d="M120 206 C30 150 14 96 44 62 C70 34 108 44 120 74 C132 44 170 34 196 62 C226 96 210 150 120 206 Z" fill="#FFFFFF" stroke="#B9A6FF" stroke-width="18" />
    </g>
    <path d="M100 186 C60 158 52 140 60 128 H140 C148 140 140 158 100 186 Z" fill="#FF6FB5" opacity="0.9" />
    <g transform="translate(108 14) rotate(38)">
      <path d="M0 0 H54 L48 66 H6 Z" fill="#FFFFFF" stroke="#17123A" stroke-width="4" stroke-linejoin="round" />
      <path d="M3 30 H51 L48 64 H6 Z" fill="#FF6FB5" />
    </g>
    <path d="M108 64 C102 90 100 110 100 132" stroke="#FF6FB5" stroke-width="9" fill="none" stroke-linecap="round" />`,
    // Cure & demould
    `<rect width="200" height="200" fill="#FFE3F1" />
    <ellipse cx="100" cy="134" rx="66" ry="22" fill="#6B4EFF" />
    <ellipse cx="100" cy="124" rx="66" ry="22" fill="#9FD8FF" stroke="#17123A" stroke-width="4" />
    <path d="M52 122 C76 110 104 136 148 118" stroke="#FFFFFF" stroke-width="5" fill="none" />
    <path d="M100 30 Q103 52 124 56 Q103 60 100 82 Q97 60 76 56 Q97 52 100 30 Z" fill="#FFC23D" stroke="#17123A" stroke-width="3" />
    <path d="M150 50 Q152 60 162 62 Q152 64 150 74 Q148 64 138 62 Q148 60 150 50 Z" fill="#C8F560" stroke="#17123A" stroke-width="2" />`,
  ];

  function stepSection(s, i) {
    const last = i === STEPS.length - 1;
    const flip = i % 2 === 1;
    const cure = last
      ? `<a href="products.html" class="cure-link"><span class="cure-link__dot"></span>Out pops our Lagoon Coaster Set · ₹1,299 →</a>`
      : '';
    return `<section${i === 0 ? ' id="story"' : ''} class="step${last ? ' step--last' : ''}${flip ? ' step--flip' : ''}" style="background:${s.bg}">
      <div class="step__edge"><div data-drip="home:${i}" data-color="${s.edge}"></div></div>
      <div class="wrap step__inner">
        <div class="step__align">
          <div class="step__card">
            <div class="step__art">
              <div class="step__ring">
                <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" style="display:block">${STEP_ARTS[i]}</svg>
              </div>
            </div>
            <div class="step__copy">
              <p class="display step__num">${pad2(i + 1)}</p>
              <h2 class="display step__title">${esc(s.title)}</h2>
              <p class="step__text">${s.text}</p>
              ${cure}
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  function miniCourse(c) {
    return `<div class="mini-course">
      <div class="mini-course__top">
        <span class="tag-dark">${c.tag}</span>
        <div style="width:90px">${mouldIcon(c.mould)}</div>
      </div>
      <h3 class="display" style="margin:0;font-size:clamp(30px, 3.2vw, 42px);line-height:1.05">${c.title}</h3>
      <p style="margin:0;color:#4A4570">${c.text}</p>
      <div class="pill-row">${c.pills.map((p) => `<span class="pill">${p}</span>`).join('')}</div>
      <div class="mini-course__foot">
        <span class="display" style="font-size:40px">${c.price}</span>
        <a href="${c.href}" class="btn btn-pink" style="font-weight:900">${c.cta}</a>
      </div>
    </div>`;
  }

  function homePiece(p) {
    return `<a href="${ROUTES.product(p.slug)}" class="home-piece">
      <span class="home-piece__circle">${productArt({ art: p.art, bg: p.homeBg })}</span>
      <span class="display home-piece__name">${p.name}</span>
      <span class="mono">${formatINR(p.price)} · VIEW →</span>
    </a>`;
  }

  // ---------- pour stream ----------
  // Stream colour bands, in the order the resin passes each step (desktop canvas: 4240px tall).
  const BANDS = [
    [0.008, '#FF4F9A'],
    [0.12, '#FF4F9A'],
    [0.199, '#6B4EFF'],
    [0.281, '#6B4EFF'],
    [0.341, '#5536E0'],
    [0.423, '#5536E0'],
    [0.482, '#2386E6'],
    [0.564, '#2386E6'],
    [0.624, '#38A12A'],
    [0.706, '#38A12A'],
    [0.769, '#7457FF'],
    [0.909, '#7457FF'],
  ];

  const DESKTOP_DROPS = [
    { x: 1186, y: 1199, scale: 1.31, color: '#FF4F9A', delay: 1.95 },
    { x: 446, y: 1873, scale: 1.15, color: '#6B4EFF', delay: 0.46 },
    { x: 1186, y: 2338, scale: 1.28, color: '#5536E0', delay: 0.24 },
    { x: 446, y: 3019, scale: 1.12, color: '#2386E6', delay: 2.23 },
    { x: 974, y: 3675, scale: 1.04, color: '#38A12A', delay: 1.13 },
  ];

  const DROP_COLOURS = ['#FF4F9A', '#6B4EFF', '#5536E0', '#2386E6', '#38A12A'];
  const MOBILE_DELAYS = [1.95, 0.46, 0.24, 2.23, 1.13];
  const DASH = 'stroke-dasharray:1 1;stroke-dashoffset:0.965';

  function offsetTopWithin(el, ancestor) {
    let y = 0;
    let node = el;
    while (node && node !== ancestor) {
      y += node.offsetTop;
      node = node.offsetParent;
    }
    return y;
  }

  /**
   * Phone/tablet stream: runs down a side lane beside each step card and
   * swaps sides in the gap between cards, ending in the pool.
   */
  function buildMobileGeometry(zone, cards) {
    const W = zone.offsetWidth;
    const H = zone.offsetHeight;
    const lane = { right: W - 34, left: 34 };
    const boxes = cards.map((c) => {
      const top = offsetTopWithin(c, zone);
      return { top, bottom: top + c.offsetHeight };
    });
    const start = { x: W - 62, y: 150 };
    const poolY = Math.min(H - 70, Math.max(boxes[4].bottom + 150, H - 160));
    let d = `M${start.x} ${start.y}`;
    let x = lane[LANE_SIDES[0]];
    let y = start.y;
    const wobble = (x0, y0, y1) => {
      const h = y1 - y0;
      return ` C${x0 - 7} ${y0 + h / 3} ${x0 + 7} ${y0 + (2 * h) / 3} ${x0} ${y1}`;
    };
    d += ` C${start.x} ${y + 30} ${x} ${y + 40} ${x} ${y + 80}`;
    y += 80;
    const drops = [];
    for (let i = 0; i < 4; i++) {
      const gapTop = boxes[i].bottom + 8;
      const gapBottom = Math.max(gapTop + 90, boxes[i + 1].top - 8);
      d += wobble(x, y, gapTop);
      const nx = lane[LANE_SIDES[i + 1]];
      const mid = (gapTop + gapBottom) / 2;
      d += ` C${x} ${mid} ${nx} ${mid} ${nx} ${gapBottom}`;
      drops.push({ x: x + (x > W / 2 ? -26 : 26), y: gapTop - 60, color: DROP_COLOURS[i] });
      x = nx;
      y = gapBottom;
    }
    const lastRun = boxes[4].bottom + 20;
    d += wobble(x, y, lastRun);
    d += ` C${x} ${lastRun + 60} ${W / 2 + 40} ${poolY - 50} ${W / 2} ${poolY}`;
    drops.push({ x: x - 26, y: lastRun - 80, color: DROP_COLOURS[4] });
    return { W, H, d, start, poolY, drops };
  }

  function mobilePool(cx, cy, rx) {
    const ry = rx * 0.16;
    return `M${cx - rx} ${cy} C${cx - rx} ${cy - ry * 1.4} ${cx - rx * 0.4} ${cy - ry} ${cx} ${cy - ry} C${cx + rx * 0.5} ${cy - ry} ${cx + rx} ${cy - ry * 1.2} ${cx + rx} ${cy} C${cx + rx} ${cy + ry * 1.3} ${cx + rx * 0.4} ${cy + ry} ${cx} ${cy + ry} C${cx - rx * 0.5} ${cy + ry} ${cx - rx} ${cy + ry * 1.1} ${cx - rx} ${cy} Z`;
  }

  function desktopSvg() {
    return `<svg class="pour-svg pour-svg--desktop" viewBox="0 0 1440 4240" width="1440" height="4240" aria-hidden="true">
      <defs>
        <linearGradient id="sg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="4240">${stopsMarkup(BANDS)}</linearGradient>
        <linearGradient id="poolG" x1="0" x2="1">${stopsMarkup(RAINBOW_STOPS)}</linearGradient>
      </defs>
      <g data-pool class="pour-pool" style="transform-origin:720px 4090px">
        <path d="${pourPool}" fill="url(#poolG)" />
        <path d="${pourPoolShine}" fill="#FFFFFF" opacity="0.18" />
      </g>
      <path data-stream d="${pourStream}" pathLength="1" fill="none" stroke="url(#sg)" stroke-width="96" stroke-linecap="round" style="${DASH}" />
      <path data-shine d="${pourStream}" pathLength="1" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.4" transform="translate(-19 0)" style="${DASH}" />
      ${DESKTOP_DROPS.map(fallingDrop).join('')}
      ${pourCup({ x: 1190, y: 215, wide: true })}
    </svg>`;
  }

  function mobileSvg({ W, H, d, start, poolY, drops }) {
    const poolRx = Math.min(W * 0.42, 220);
    return `<svg class="pour-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
      <defs>
        <linearGradient id="sgm" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}">${stopsMarkup(BANDS)}</linearGradient>
        <linearGradient id="poolGm" x1="0" x2="1">${stopsMarkup(RAINBOW_STOPS)}</linearGradient>
      </defs>
      <g data-pool class="pour-pool" style="transform-origin:${W / 2}px ${poolY}px">
        <path d="${mobilePool(W / 2, poolY, poolRx)}" fill="url(#poolGm)" />
        <path d="${mobilePool(W / 2 + 8, poolY - 2, poolRx * 0.68)}" fill="#FFFFFF" opacity="0.18" />
      </g>
      <path data-stream d="${d}" pathLength="1" fill="none" stroke="url(#sgm)" stroke-width="34" stroke-linecap="round" style="${DASH}" />
      <path data-shine d="${d}" pathLength="1" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.4" transform="translate(-7 0)" style="${DASH}" />
      ${drops.map((p, i) => fallingDrop({ ...p, scale: 0.85, delay: MOBILE_DELAYS[i] })).join('')}
      ${pourCup({ x: start.x, y: start.y, wide: true, scale: 0.4 })}
    </svg>`;
  }

  function setupPour() {
    const zone = document.getElementById('pour-zone');
    const cards = [...zone.querySelectorAll('.step__card')];
    const mql = window.matchMedia('(max-width: 899px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Current stream state, swapped out whenever the SVG is rebuilt.
    let stream = null;
    let shineEl = null;
    let pool = null;
    let ys = null;
    let scaleY = 1;
    let lastMobileD = null;
    const SAMPLES = 480;

    function mountSvg(markup) {
      zone.querySelector('.pour-svg')?.remove();
      zone.insertAdjacentHTML('afterbegin', markup);
      stream = zone.querySelector('[data-stream]');
      shineEl = zone.querySelector('[data-shine]');
      pool = zone.querySelector('[data-pool]');

      const total = stream.getTotalLength();
      ys = new Float32Array(SAMPLES + 1);
      let maxY = -Infinity;
      for (let i = 0; i <= SAMPLES; i++) {
        maxY = Math.max(maxY, stream.getPointAtLength((total * i) / SAMPLES).y);
        ys[i] = maxY;
      }
      paint();
    }

    function fractionAtY(y) {
      if (y <= ys[0]) return 0;
      if (y >= ys[SAMPLES]) return 1;
      let lo = 0;
      let hi = SAMPLES;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (ys[mid] < y) lo = mid;
        else hi = mid;
      }
      const span = ys[hi] - ys[lo] || 1;
      return (lo + (y - ys[lo]) / span) / SAMPLES;
    }

    // Measure the layout for the phone stream; re-measure whenever it changes size.
    function build() {
      if (mql.matches) {
        const geo = buildMobileGeometry(zone, cards);
        if (geo.d === lastMobileD && zone.querySelector('.pour-svg')) return;
        lastMobileD = geo.d;
        scaleY = 1;
        mountSvg(mobileSvg(geo));
      } else {
        lastMobileD = null;
        if (!zone.querySelector('.pour-svg--desktop')) mountSvg(desktopSvg());
        scaleY = zone.offsetHeight / 4240;
        paint();
      }
    }

    // Scroll-linked pour: the stream's leading edge follows ~60% down the viewport.
    let frame = 0;
    function paint() {
      frame = 0;
      if (!stream) return;
      const vh = window.innerHeight;
      const zoneTop = zone.getBoundingClientRect().top;
      const lead = (vh * 0.62 - zoneTop) / scaleY;
      const f = reduced ? 1 : Math.max(0.035, fractionAtY(lead));
      const offset = String(1 - f);
      stream.style.strokeDashoffset = offset;
      shineEl.style.strokeDashoffset = offset;
      const fill = reduced ? 1 : Math.min(1, Math.max(0, (f - 0.93) / 0.07));
      pool.style.transform = `scale(${0.35 + 0.65 * fill}, ${0.2 + 0.8 * fill})`;
      pool.style.opacity = String(fill);
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    build();
    new ResizeObserver(build).observe(zone);
    mql.addEventListener('change', build);
    document.fonts?.ready.then(build);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  bootPage(() => {
    document.getElementById('top').insertAdjacentHTML('afterend', STEPS.map(stepSection).join(''));
    document.getElementById('home-courses').innerHTML = HOME_COURSES.map(miniCourse).join('');
    document.getElementById('home-shop').innerHTML = PRODUCTS.map(homePiece).join('');
  });
  setupPour();
})();
