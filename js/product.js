// Product page (product.html?slug=…): colour, name preview, add-ons, quantity and bag.
(() => {
  const product = getProduct(new URLSearchParams(location.search).get('slug'));
  if (!product) {
    location.replace('404.html');
    return;
  }

  // The resin "drips" hanging under the main photo.
  const PHOTO_DRIPS = [
    'M55.8 -8.0 V0.0 C55.8 10.0 57.4 3.0 57.4 11.5 A8.5 8.5 0 0 0 74.4 11.5 C74.4 3.0 76.0 10.0 76.0 0.0 V-8.0 Z',
    'M380.4 -8.0 V0.0 C380.4 10.5 381.6 7.7 381.6 14.4 A6.6 6.6 0 0 0 394.9 14.4 C394.9 7.7 396.2 10.5 396.2 0.0 V-8.0 Z',
    'M163.1 -8.0 V0.0 C163.1 21.6 164.4 29.5 164.4 36.4 A6.9 6.9 0 0 0 178.1 36.4 C178.1 29.5 179.4 21.6 179.4 0.0 V-8.0 Z',
    'M407.4 -8.0 V0.0 C407.4 19.9 408.7 26.2 408.7 33.0 A6.8 6.8 0 0 0 422.3 33.0 C422.3 26.2 423.6 19.9 423.6 0.0 V-8.0 Z',
    'M306.8 -8.0 V0.0 C306.8 16.1 308.5 14.8 308.5 23.5 A8.7 8.7 0 0 0 325.8 23.5 C325.8 14.8 327.4 16.1 327.4 0.0 V-8.0 Z',
    'M531.1 -8.0 V0.0 C531.1 9.7 532.2 7.3 532.2 13.3 A6.0 6.0 0 0 0 544.3 13.3 C544.3 7.3 545.4 9.7 545.4 0.0 V-8.0 Z',
  ];

  const state = {
    colour: 'rose',
    text: product.personalise?.default ?? '',
    addOns: [...product.defaultAddOns],
    qty: 1,
  };

  const previewText = () => (product.art === 'keychain' ? state.text || 'P' : state.text);
  const unitPrice = () => product.price + product.addOns.filter((a) => state.addOns.includes(a.id)).reduce((n, a) => n + a.price, 0);
  const cartItem = () => makeCartItem(product, { colour: state.colour, text: state.text, addOnIds: state.addOns, qty: state.qty });

  function configuratorMarkup() {
    const p = product;
    const personalise = p.personalise
      ? `<div class="pdp__group">
          <p class="pdp__label">${p.personalise.label}</p>
          <label>
            <span class="sr">${p.personalise.label}</span>
            <input type="text" class="pdp__text" id="personal-text" value="${esc(state.text)}" maxlength="${p.personalise.max}" placeholder="${esc(p.personalise.placeholder)}" />
          </label>
          <p class="pdp__hint" id="personal-hint"></p>
        </div>`
      : '';

    return `<div class="pdp__gallery">
        <div class="pdp__photo" id="photo"></div>
        <svg viewBox="0 0 600 70" preserveAspectRatio="none" aria-hidden="true" class="pdp__drips">
          ${PHOTO_DRIPS.map((d) => `<path d="${d}" fill="#FFFFFF" />`).join('')}
        </svg>
        <div class="pdp__thumbs" id="thumbs"></div>
      </div>

      <div class="pdp__info">
        <div>
          <p class="mono" style="margin:0 0 10px;color:#FF6FB5;font-size:15px">// HAND-POURED BY PRAJKTA RESIN WORLD</p>
          <h1 class="display" style="margin:0;font-size:clamp(48px, 5.6vw, 84px);line-height:0.95">${p.name}</h1>
          <p style="margin:14px 0 0;font-size:19px;color:#4A4570">${p.description}</p>
        </div>

        <div class="pill-row">
          ${p.tags.map((t) => `<span class="pill" style="padding:7px 14px;font-size:14px">${t}</span>`).join('')}
        </div>

        <fieldset class="pdp__group">
          <legend class="pdp__label">CHOOSE A COLOUR</legend>
          <div class="swatches">
            ${COLOURWAYS.map(
              (c) => `<label class="swatch">
                <input type="radio" name="colour" value="${c.id}" />
                <span class="swatch__dot" style="background:linear-gradient(135deg, ${c.from}, ${c.to})"></span>
                <span class="swatch__name">${c.name}</span>
              </label>`
            ).join('')}
          </div>
        </fieldset>

        ${personalise}

        <div class="pdp__group">
          <p class="pdp__label">ADD-ONS</p>
          <div class="addons">
            ${p.addOns
              .map(
                (a) => `<label class="addon">
                  <span style="display:flex;gap:10px;align-items:center">
                    <input type="checkbox" value="${a.id}" />
                    <span style="font-weight:600">${a.name}</span>
                  </span>
                  <span class="mono">+${formatINR(a.price)}</span>
                </label>`
              )
              .join('')}
          </div>
        </div>

        <div class="pdp__total-row">
          <div class="qty">
            <button type="button" aria-label="Decrease quantity" data-qty="-1">−</button>
            <span aria-live="polite" id="qty"></span>
            <button type="button" aria-label="Increase quantity" data-qty="1">+</button>
          </div>
          <div style="text-align:right">
            <p class="pdp__label" style="margin:0">TOTAL</p>
            <p class="display" style="margin:0;font-size:44px;line-height:1" id="total"></p>
          </div>
        </div>

        <div class="pdp__buy">
          <button type="button" class="btn btn-dark" style="flex:1 1 220px;padding:18px;font-size:18px" id="buy-now"></button>
          <button type="button" class="btn btn-outline" style="flex:0 1 180px;padding:16px;font-size:18px" id="add-to-bag">Add to bag</button>
        </div>

        <div class="pdp__meta">
          <div>
            <p style="margin:0;font-weight:800">Delivery</p>
            <p style="margin:0;color:#4A4570">[DELIVERY AREAS &amp; TIME]</p>
          </div>
          <div>
            <p style="margin:0;font-weight:800">Payment</p>
            <p style="margin:0;color:#4A4570">UPI / COD / Card</p>
          </div>
          <div>
            <p style="margin:0;font-weight:800">Custom orders</p>
            <a href="${whatsappLink(`Namaskar! I’d like a custom ${p.name}.`)}" target="_blank" rel="noopener noreferrer" style="margin:0;color:#4A4570;display:block">WhatsApp ${PHONE}</a>
          </div>
        </div>
      </div>`;
  }

  // Repaints everything that depends on the chosen options.
  function update({ colourChanged = false } = {}) {
    const cw = getColourway(state.colour);
    const photo = document.getElementById('photo');
    photo.innerHTML = productArt({ art: product.art, bg: '#FFFFFF', from: cw.from, to: cw.to, text: previewText() });
    // The photo fades in only when the colour changes, not on every keystroke.
    if (!colourChanged) photo.querySelector('svg').style.animation = 'none';

    document.getElementById('thumbs').innerHTML = GALLERY_ORDER.map((id, n) => {
      const c = getColourway(id);
      const on = state.colour === id;
      return `<button type="button" aria-label="View photo ${n + 1}: ${c.name}" aria-pressed="${on}" class="pdp__thumb${on ? ' is-on' : ''}" data-colour="${id}">
        ${productArt({ art: product.art, bg: c.bg, from: c.from, to: c.to, text: previewText() })}
      </button>`;
    }).join('');

    document.querySelectorAll('.swatch').forEach((label) => {
      const input = label.querySelector('input');
      input.checked = input.value === state.colour;
      label.classList.toggle('is-on', input.checked);
    });
    document.querySelectorAll('.addon').forEach((label) => {
      const input = label.querySelector('input');
      input.checked = state.addOns.includes(input.value);
      label.classList.toggle('is-on', input.checked);
    });

    const hint = document.getElementById('personal-hint');
    if (hint) hint.textContent = `${state.text.length}/${product.personalise.max} characters · the preview updates as you type`;

    const total = unitPrice() * state.qty;
    document.getElementById('qty').textContent = state.qty;
    document.getElementById('total').textContent = formatINR(total);
    document.getElementById('buy-now').textContent = `Buy now · ${formatINR(total)}`;
  }

  function setColour(id) {
    if (id === state.colour) return;
    state.colour = id;
    update({ colourChanged: true });
  }

  function relatedCard(p) {
    const href = ROUTES.product(p.slug);
    return `<article class="related__card">
      <a href="${href}" aria-label="View ${p.name}" class="related__photo">
        ${productArt({ art: p.art, bg: p.cardBg })}
        <span class="mono related__tag">${p.categoryLabel}</span>
      </a>
      <div class="related__body">
        <h3 class="display" style="margin:0;font-size:26px;line-height:1.05">
          <a href="${href}" style="color:inherit;text-decoration:none">${p.name}</a>
        </h3>
        <p style="margin:0;color:#4A4570;font-size:15px;flex-grow:1">${p.short}</p>
        <div class="related__foot">
          <span class="display" style="font-size:28px">${formatINR(p.price)}</span>
          <button type="button" class="btn btn-dark" style="padding:11px 18px;font-size:15px" data-add="${p.slug}">Add to bag</button>
        </div>
      </div>
    </article>`;
  }

  bootPage(() => {
    document.title = `${product.name} — Prajkta Resin World`;
    document.getElementById('crumb-name').textContent = product.name;

    const config = document.getElementById('configurator');
    config.innerHTML = configuratorMarkup();
    update({ colourChanged: true });

    config.addEventListener('click', (e) => {
      const thumb = e.target.closest('[data-colour]');
      if (thumb) setColour(thumb.dataset.colour);
      const qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn) {
        state.qty = Math.min(20, Math.max(1, state.qty + Number(qtyBtn.dataset.qty)));
        update();
      }
    });
    config.addEventListener('change', (e) => {
      const input = e.target;
      if (input.name === 'colour') setColour(input.value);
      if (input.type === 'checkbox') {
        state.addOns = input.checked ? [...state.addOns, input.value] : state.addOns.filter((x) => x !== input.value);
        update();
      }
    });
    document.getElementById('personal-text')?.addEventListener('input', (e) => {
      state.text = e.target.value;
      update();
    });
    document.getElementById('buy-now').addEventListener('click', () => Cart.addItem(cartItem(), { openBag: true }));
    document.getElementById('add-to-bag').addEventListener('click', () => Cart.addItem(cartItem()));

    document.getElementById('specs').innerHTML = product.details
      .map(([k, v]) => `<div class="specs__row"><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');
    document.getElementById('faqs').innerHTML = FAQS.map(
      (f, i) => `<details class="faq"${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`
    ).join('');

    const related = document.getElementById('related');
    related.innerHTML = PRODUCTS.filter((p) => p.slug !== product.slug).map(relatedCard).join('');
    related.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add]');
      if (btn) Cart.addItem(makeCartItem(getProduct(btn.dataset.add)));
    });
  });
})();
