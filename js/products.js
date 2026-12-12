// Products: all pieces, with category filters (?c=jewellery etc.)
(() => {
  const POUR = 'M430 70 C420 150 360 190 330 250 C305 300 300 330 300 352';

  function heroPour() {
    return `<svg viewBox="0 0 560 420" width="100%" aria-hidden="true" class="products-hero__art">
      <defs>
        <linearGradient id="mpg" x1="0" y1="0" x2="0" y2="1">${stopsMarkup(STREAM_STOPS)}</linearGradient>
        <linearGradient id="mpp" x1="0" x2="1">${stopsMarkup(RAINBOW_STOPS)}</linearGradient>
      </defs>
      <path d="M533.2 362.0 C533.6 369.2 514.6 376.9 496.2 383.7 C477.8 390.5 455.6 399.3 422.9 402.8 C390.2 406.3 340.6 405.0 300.0 404.9 C259.4 404.7 213.2 405.5 179.3 402.1 C145.4 398.7 113.7 391.2 96.6 384.5 C79.6 377.8 77.8 369.6 77.0 362.0 C76.2 354.4 73.3 345.1 91.9 339.0 C110.6 332.8 154.2 328.9 188.9 325.1 C223.6 321.4 262.9 316.5 300.0 316.5 C337.1 316.5 379.4 320.9 411.7 324.9 C444.1 328.9 474.0 334.3 494.2 340.5 C514.5 346.7 532.9 354.8 533.2 362.0 Z" fill="url(#mpp)" />
      <path d="M458.7 356.0 C457.6 360.3 444.0 365.4 424.0 368.6 C404.0 371.8 370.5 373.8 338.7 375.4 C307.0 377.1 262.4 379.7 233.6 378.5 C204.8 377.2 185.0 371.4 166.0 367.7 C147.1 363.9 124.0 360.3 119.9 356.0 C115.8 351.7 121.2 345.2 141.5 342.0 C161.8 338.8 208.3 338.0 241.9 336.8 C275.5 335.6 311.6 333.9 343.1 334.8 C374.6 335.8 411.5 339.2 430.7 342.8 C450.0 346.3 459.9 351.7 458.7 356.0 Z" fill="#FFFFFF" opacity="0.2" />
      <path d="${POUR}" fill="none" stroke="url(#mpg)" stroke-width="48" stroke-linecap="round" class="pour-in" pathLength="1" />
      <path d="${POUR}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.4" transform="translate(-9 0)" class="pour-in" pathLength="1" />
      ${pourCup({ x: 430, y: 70 })}
      ${fallingDrop({ x: 180, y: 220, scale: 1, color: '#FF6FB5', delay: 0.3 })}
      ${fallingDrop({ x: 440, y: 260, scale: 0.9, color: '#6B4EFF', delay: 1.2 })}
      ${fallingDrop({ x: 120, y: 320, scale: 0.7, color: '#9FD8FF', delay: 2 })}
    </svg>`;
  }

  function productCard(p) {
    const href = ROUTES.product(p.slug);
    return `<article class="product-card">
      <a href="${href}" aria-label="View ${p.name}" class="product-card__photo">
        ${productArt({ art: p.art, bg: p.cardBg, fit: 'slice' })}
        <span class="mono product-card__tag">${p.categoryLabel}</span>
      </a>
      <div class="product-card__body">
        <h3 class="display" style="margin:0;font-size:36px;line-height:1.02">${p.name}</h3>
        <p style="margin:0;color:#4A4570;font-size:17px;max-width:440px">${p.description}</p>
        <div class="product-card__foot">
          <span class="display" style="font-size:38px">${formatINR(p.price)}</span>
          <div style="display:flex;gap:10px">
            <a href="${href}" class="btn btn-outline-white">View</a>
            <button type="button" class="btn btn-dark" data-add="${p.slug}">Add to bag</button>
          </div>
        </div>
      </div>
    </article>`;
  }

  function currentCategory() {
    const c = new URLSearchParams(location.search).get('c');
    return CATEGORIES.some((cat) => cat.id === c) ? c : 'all';
  }

  function renderList() {
    const active = currentCategory();
    const shown = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

    document.getElementById('filter-chips').innerHTML = CATEGORIES.map(
      (c) => `<button type="button" class="chip${active === c.id ? ' is-on' : ''}" aria-pressed="${active === c.id}" data-cat="${c.id}">${c.label}</button>`
    ).join('');
    document.getElementById('piece-count').textContent = `${shown.length} ${shown.length === 1 ? 'PIECE' : 'PIECES'}`;
    document.getElementById('shop').innerHTML = shown.map(productCard).join('');
  }

  function learnCard(course) {
    const from = Math.min(...course.prices.map((p) => p.amount));
    return `<a href="courses.html#${course.id}" class="learn-card">
      <div class="learn-card__mould">${mouldIcon({ ...course.mould, width: '100%' })}</div>
      <div class="learn-card__body">
        <span class="mono" style="font-size:12px;color:#6B4EFF">${course.tag}</span>
        <h3 class="display learn-card__name">${course.name}</h3>
        <p class="learn-card__facts">${course.facts.map((f) => f.text).join(' · ')}</p>
      </div>
      <div class="learn-card__price">
        <span class="mono" style="font-size:12px;color:#4A4570">${course.prices.length > 1 ? 'FROM' : 'FEE'}</span>
        <p class="display" style="margin:0;font-size:30px;line-height:1">${formatINR(from)}</p>
      </div>
    </a>`;
  }

  bootPage(() => {
    document.getElementById('learn-cards').innerHTML = learnCard(COURSES.offline) + learnCard(COURSES.online);
    document.getElementById('hero-art').innerHTML = heroPour();
    document.getElementById('cta-mould').innerHTML = mouldIcon({ shape: 'heart', from: '#FF6FB5', to: '#6B4EFF', level: 52, width: '100%' });
    document.getElementById('custom-whatsapp').href = whatsappLink('Namaskar! I’d like a custom resin piece made. Here’s the story:');
    renderList();

    document.getElementById('filter-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-cat]');
      if (!chip) return;
      history.replaceState(null, '', ROUTES.category(chip.dataset.cat));
      renderList();
    });
    document.getElementById('shop').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add]');
      if (btn) Cart.addItem(makeCartItem(getProduct(btn.dataset.add)));
    });
  });
})();
