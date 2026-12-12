// Shared building blocks: SVG art, header, footer, the bag (cart) and the toast.
// Every builder returns an HTML string; pages drop them into placeholders.

// ---------- helpers ----------
function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

let uidCounter = 0;
function uid(prefix) {
  uidCounter += 1;
  return prefix + uidCounter;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function stopsMarkup(stops) {
  return stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}" />`).join('');
}

// Where each page lives in this static build.
const ROUTES = {
  home: 'index.html',
  products: 'products.html',
  courses: 'courses.html',
  product: (slug) => `product.html?slug=${encodeURIComponent(slug)}`,
  category: (id) => (id === 'all' ? 'products.html' : `products.html?c=${encodeURIComponent(id)}`),
};

// ---------- drip divider ----------
const DRIP_SETS = { home: homeDrips, products: productsDrips, courses: coursesDrips, product: productDrips };

// Scalloped resin "drip" edge that hangs from the previous section's colour.
function dripSvg(d, color) {
  return `<svg class="drip" viewBox="0 0 1440 110" preserveAspectRatio="xMidYMin slice" width="100%" height="113" aria-hidden="true">
    <path d="M0 -6 H1440 V3 H0 Z" fill="${color}" />
    <g transform="translate(0 3)"><path d="${d}" fill="${color}" /></g>
  </svg>`;
}

// <div data-drip="home:0" data-color="#FFE3F1"></div> → drip SVG
function mountDrips(root = document) {
  root.querySelectorAll('[data-drip]').forEach((el) => {
    const [set, index] = el.dataset.drip.split(':');
    el.outerHTML = dripSvg(DRIP_SETS[set][Number(index)], el.dataset.color);
  });
}

// ---------- icons ----------
const LINE = 'fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

const FACT_PATHS = {
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" />',
  clock: '<circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" />',
  screen: '<rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4M10 8l4 2-4 2z" />',
};

function factIcon(name, size = 26, color = '#17123A') {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="${color}" stroke-width="1.9" style="flex:0 0 ${size}px" ${LINE}>${FACT_PATHS[name]}</svg>`;
}

function checkIcon(size = 24, color = '#6B4EFF') {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="${color}" stroke-width="1.9" style="flex:0 0 ${size}px" ${LINE}><path d="M5 12.5l4.5 4.5L19 7" /></svg>`;
}

function bagIcon(size = 22) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" ${LINE}>
    <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></svg>`;
}

function menuIcon(open, size = 22) {
  const d = open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16';
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" ${LINE}><path d="${d}" /></svg>`;
}

function closeIcon(size = 22) {
  return menuIcon(true, size);
}

// ---------- logo ----------
function logoMark(size = 36) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3 C27 13 33 19 33 26 A13 13 0 0 1 7 26 C7 19 13 13 20 3 Z" fill="#FF6FB5" />
    <circle cx="15.5" cy="24" r="3.4" fill="#FFFFFF" opacity="0.7" /></svg>`;
}

function logo(color = '#17123A', extraAttrs = '') {
  return `<a href="${ROUTES.home}" class="logo" style="color:${color}" ${extraAttrs}>${logoMark()}<span>Prajkta Resin World</span></a>`;
}

// ---------- mould ----------
const MOULD_SHAPES = {
  drop: 'M120 14 C160 74 202 116 202 156 A82 82 0 0 1 38 156 C38 116 80 74 120 14 Z',
  hex: 'M120 18 L208 68 V172 L120 222 L32 172 V68 Z',
  heart: 'M120 206 C30 150 14 96 44 62 C70 34 108 44 120 74 C132 44 170 34 196 62 C226 96 210 150 120 206 Z',
};

const RAINBOW_STOPS = [
  [0, '#2EC4B6'],
  [0.25, '#3A86FF'],
  [0.5, '#8338EC'],
  [0.75, '#FF5D8F'],
  [1, '#FFBE0B'],
];

/**
 * A silicone mould half-filled with resin. `level` is the resin surface height
 * inside the 240×240 box. Pass `from`/`to` for a diagonal gradient, or `stops`
 * for a horizontal multi-stop pour.
 */
function mouldShape({ shape = 'drop', from, to, stops, level = 83 }) {
  const clip = uid('m');
  const grad = uid('g');
  const outline = MOULD_SHAPES[shape];
  const gradient = stops
    ? `<linearGradient id="${grad}" x1="0" x2="1">${stopsMarkup(stops)}</linearGradient>`
    : `<linearGradient id="${grad}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}" /><stop offset="1" stop-color="${to}" /></linearGradient>`;
  return `<defs><clipPath id="${clip}"><path d="${outline}" /></clipPath>${gradient}</defs>
    <path d="${outline}" fill="#FFFFFF" stroke="#B9A6FF" stroke-width="18" stroke-linejoin="round" />
    <g clip-path="url(#${clip})">
      <path d="M0 ${level} C40 ${level - 10} 80 ${level + 10} 120 ${level} C160 ${level - 10} 200 ${level + 10} 240 ${level} V240 H0 Z" fill="url(#${grad})" />
      <path d="M30 ${level + 14} C70 ${level + 4} 110 ${level + 24} 150 ${level + 12}" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.6" />
    </g>`;
}

function mouldIcon({ width = 90, ...shape }) {
  const w = typeof width === 'number' ? `${width}px` : width;
  return `<svg viewBox="0 0 240 240" style="width:${w};height:auto;display:block;overflow:visible" aria-hidden="true">${mouldShape(shape)}</svg>`;
}

// ---------- pour ----------
const DROP = 'M0 -12 C5 -5 8 -1 8 4 A8 8 0 0 1 -8 4 C-8 -1 -5 -5 0 -12 Z';

function fallingDrop({ x, y, scale = 1, color, delay = 0 }) {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="${DROP}" fill="${color}" class="drop-fall" style="animation-delay:${delay}s" /></g>`;
}

/** The tipped measuring cup that pours the resin stream. */
function pourCup({ x, y, wide = false, scale = 1.25 }) {
  if (wide) {
    return `<g transform="translate(${x} ${y}) rotate(-118) translate(${(-67 * scale) / 1.25} 0) scale(${scale})">
      <path d="M0 0 H154 L139 150 Q77 162 14 150 Z" fill="#FFFFFF" stroke="#17123A" stroke-width="5" stroke-linejoin="round" />
      <path d="M3 3 H151 L151 46 H6 Z" fill="#FF4F9A" />
      <path d="M149 30 Q192 44 180 92 L143 98" stroke="#17123A" stroke-width="5" fill="none" stroke-linecap="round" />
      <path d="M29 64 L35 128" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.8" />
    </g>`;
  }
  return `<g transform="translate(${x} ${y}) rotate(-118) translate(-45 0) scale(${scale})">
    <path d="M0 0 H102 L93 150 Q51 162 10 150 Z" fill="#FFFFFF" stroke="#17123A" stroke-width="5" stroke-linejoin="round" />
    <path d="M3 3 H99 L100 46 H4 Z" fill="#FF4F9A" />
    <path d="M99 30 Q140 44 128 92 L95 98" stroke="#17123A" stroke-width="5" fill="none" stroke-linecap="round" />
  </g>`;
}

const STREAM_STOPS = [
  [0, '#FF4F9A'],
  [0.2, '#6B4EFF'],
  [0.4, '#5536E0'],
  [0.6, '#2386E6'],
  [0.8, '#38A12A'],
  [1, '#7457FF'],
];

// ---------- product art ----------
const FLAKE = '#FFC23D';

function shine(d) {
  return `<path d="${d}" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.6" />`;
}

function keychainArt(g, bg, text) {
  const label = (text ?? 'P').trim() || 'P';
  // Shrink longer names so they stay inside the charm.
  const size = label.length <= 1 ? 74 : label.length <= 2 ? 56 : Math.max(18, Math.floor(104 / label.length) + 6);
  return `<circle cx="150" cy="70" r="26" fill="none" stroke="${FLAKE}" stroke-width="9" />
    <rect x="140" y="88" width="20" height="30" rx="6" fill="${FLAKE}" />
    <rect x="92" y="112" width="116" height="140" rx="34" fill="${g}" />
    <circle cx="150" cy="134" r="9" fill="${bg}" />
    <text x="150" y="${label.length <= 1 ? 222 : 206}" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="${size}" fill="#FFFFFF" opacity="0.92">${esc(label)}</text>
    <rect x="126" y="170" width="10" height="7" fill="${FLAKE}" transform="rotate(20 126 170)" opacity="0.95" />
    <rect x="170" y="150" width="7" height="5" fill="${FLAKE}" transform="rotate(40 170 150)" opacity="0.95" />
    <rect x="150" y="205" width="8" height="6" fill="${FLAKE}" transform="rotate(-20 150 205)" opacity="0.95" />
    <rect x="186" y="196" width="6" height="4" fill="${FLAKE}" transform="rotate(10 186 196)" opacity="0.95" />
    ${shine('M106 150 q30 -14 60 -4')}`;
}

function frameArt(g, bg, text) {
  const label = text
    ? `<text x="150" y="240" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="${text.length > 14 ? 13 : 16}" fill="#FFFFFF">${esc(text)}</text>`
    : '';
  return `<rect x="56" y="60" width="188" height="188" rx="30" fill="${g}" />
    <rect x="86" y="90" width="128" height="128" rx="12" fill="#FFFFFF" />
    <path d="M86 196 L126 156 L156 182 L180 162 L214 196 V206 Q214 218 202 218 H98 Q86 218 86 206 Z" fill="#9FD8FF" />
    <circle cx="186" cy="118" r="13" fill="${FLAKE}" />
    <ellipse cx="70" cy="76" rx="7" ry="13" fill="#FF6FB5" transform="rotate(-30 70 76)" />
    <ellipse cx="82" cy="70" rx="7" ry="13" fill="#FF6FB5" transform="rotate(20 82 70)" />
    <ellipse cx="228" cy="232" rx="7" ry="13" fill="#FF6FB5" transform="rotate(40 228 232)" />
    <ellipse cx="218" cy="240" rx="7" ry="13" fill="#FF6FB5" transform="rotate(-20 218 240)" />
    ${label}
    ${shine('M70 112 q30 -14 60 -4')}`;
}

function jewelleryArt(g) {
  return `<path d="M60 40 C90 140 210 140 240 40" stroke="${FLAKE}" stroke-width="5" fill="none" />
    <circle cx="150" cy="117" r="7" fill="none" stroke="${FLAKE}" stroke-width="4" />
    <path d="M150 124 C176 160 196 186 196 210 A46 46 0 0 1 104 210 C104 186 124 160 150 124 Z" fill="${g}" />
    <rect x="132" y="196" width="9" height="6" fill="${FLAKE}" transform="rotate(20 132 196)" />
    <rect x="160" y="182" width="7" height="5" fill="${FLAKE}" transform="rotate(40 160 182)" />
    <rect x="150" y="222" width="8" height="6" fill="${FLAKE}" transform="rotate(-20 150 222)" />
    <path d="M62 210 C70 222 76 230 76 238 A14 14 0 0 1 48 238 C48 230 54 222 62 210 Z" fill="${g}" />
    <path d="M238 210 C246 222 252 230 252 238 A14 14 0 0 1 224 238 C224 230 230 222 238 210 Z" fill="${g}" />
    ${shine('M118 196 q30 -14 60 -4')}`;
}

const TICKS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

function clockArt(g, bg, text) {
  const label = text
    ? `<text x="150" y="122" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="${text.length > 12 ? 12 : 15}" fill="#FFFFFF">${esc(text)}</text>`
    : '';
  return `<circle cx="150" cy="150" r="104" fill="${g}" />
    <path d="M52 170 C90 140 120 196 160 166 C196 140 220 176 248 160" stroke="#FFFFFF" stroke-width="10" fill="none" opacity="0.85" />
    <path d="M58 196 C100 172 130 220 170 194 C204 172 226 202 244 192" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.6" />
    ${TICKS.map((deg) => `<rect x="147" y="64" width="6" height="16" rx="3" fill="#FFFFFF" transform="rotate(${deg} 150 150)" />`).join('')}
    ${label}
    <path d="M150 150 L150 96" stroke="#17123A" stroke-width="8" stroke-linecap="round" />
    <path d="M150 150 L192 172" stroke="#17123A" stroke-width="6" stroke-linecap="round" />
    <circle cx="150" cy="150" r="9" fill="#17123A" />
    ${shine('M80 96 q30 -14 60 -4')}`;
}

const ARTS = { keychain: keychainArt, frame: frameArt, jewellery: jewelleryArt, clock: clockArt };

/**
 * Illustrated product "photo". Colours default to the Rose pour used across the site.
 */
function productArt({ art, bg = '#FFFFFF', from = '#FF6FB5', to = '#6B4EFF', text, fit = 'meet' }) {
  const id = uid('pa');
  return `<svg viewBox="0 0 300 300" width="100%" height="100%" preserveAspectRatio="xMidYMid ${fit}" aria-hidden="true" style="display:block">
    <rect x="-200" y="-200" width="700" height="700" fill="${bg}" />
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}" /><stop offset="1" stop-color="${to}" /></linearGradient></defs>
    ${ARTS[art](`url(#${id})`, bg, text)}
  </svg>`;
}

// ---------- cart store ----------
const Cart = (() => {
  const STORAGE_KEY = 'prw-bag-v1';
  const listeners = new Set();
  let items = load();
  let open = false;

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable: keep the bag in memory */
    }
  }

  // Two lines with the same product + options merge into one.
  function lineKey(item) {
    return [item.slug, item.colour ?? '', item.text ?? '', [...(item.addOns ?? [])].map((a) => a.id).sort().join('+')].join('|');
  }

  function emit() {
    listeners.forEach((fn) => fn());
  }

  function setItems(next) {
    items = next;
    save();
    emit();
  }

  return {
    get items() {
      return items;
    },
    get open() {
      return open;
    },
    get count() {
      return items.reduce((n, i) => n + i.qty, 0);
    },
    get subtotal() {
      return items.reduce((n, i) => n + i.unitPrice * i.qty, 0);
    },
    subscribe(fn) {
      listeners.add(fn);
    },
    setOpen(value) {
      if (open === value) return;
      open = value;
      emit();
    },
    addItem(item, { openBag = false } = {}) {
      const key = lineKey(item);
      const found = items.find((i) => i.key === key);
      setItems(found ? items.map((i) => (i.key === key ? { ...i, qty: i.qty + item.qty } : i)) : [...items, { ...item, key }]);
      if (openBag) this.setOpen(true);
      else Toast.show(`${item.name} added to your bag`);
    },
    setQty(key, qty) {
      setItems(qty <= 0 ? items.filter((i) => i.key !== key) : items.map((i) => (i.key === key ? { ...i, qty } : i)));
    },
    removeItem(key) {
      setItems(items.filter((i) => i.key !== key));
    },
    clear() {
      setItems([]);
    },
  };
})();

// ---------- toast ----------
const Toast = (() => {
  let el;
  let timer;

  function mount() {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
    el.addEventListener('click', (e) => {
      if (e.target.closest('button')) Cart.setOpen(true);
    });
  }

  function show(message) {
    clearTimeout(timer);
    el.innerHTML = `<span>${esc(message)}</span><button type="button">View bag →</button>`;
    el.classList.add('is-on');
    timer = setTimeout(() => {
      el.classList.remove('is-on');
      el.innerHTML = '';
    }, 2600);
  }

  return { mount, show };
})();

// ---------- bag drawer ----------
const PAYMENTS = ['UPI', 'Cash on delivery', 'Card'];

function buildOrderMessage(items, subtotal, form) {
  const lines = items.map((i, n) => {
    const opts = [i.colourName, i.text && `“${i.text}”`, ...i.addOns.map((a) => a.name)].filter(Boolean).join(', ');
    return `${n + 1}. ${i.name} × ${i.qty}${opts ? ` (${opts})` : ''} — ${formatINR(i.unitPrice * i.qty)}`;
  });
  return [
    'Namaskar Prajkta Resin World! I’d like to place an order:',
    '',
    ...lines,
    '',
    `Total: ${formatINR(subtotal)}`,
    '',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Address: ${form.address}`,
    `Payment: ${form.payment}`,
    form.note ? `Note: ${form.note}` : null,
  ]
    .filter((l) => l !== null)
    .join('\n');
}

const Drawer = (() => {
  let root;
  let panel;
  let body;
  let step = 'bag';
  let errors = {};
  const form = { name: '', phone: '', address: '', payment: 'UPI', note: '' };

  function mount() {
    root = document.createElement('div');
    root.className = 'bag';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `<div class="bag__scrim" data-close></div>
      <aside class="bag__panel" role="dialog" aria-modal="true" aria-label="Your bag" tabindex="-1"></aside>`;
    document.body.appendChild(root);
    panel = root.querySelector('.bag__panel');

    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('change', onInput);
    root.addEventListener('submit', placeOrder);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && Cart.open) Cart.setOpen(false);
    });

    let wasOpen = false;
    Cart.subscribe(() => {
      if (Cart.open !== wasOpen) {
        wasOpen = Cart.open;
        root.classList.toggle('is-open', Cart.open);
        root.setAttribute('aria-hidden', String(!Cart.open));
        document.body.classList.toggle('no-scroll', Cart.open);
        if (Cart.open) {
          render();
          panel.focus();
        } else if (step === 'done') {
          step = 'bag';
        }
        return;
      }
      // Items changed. The checkout form keeps its own DOM so typing isn't interrupted.
      if (step !== 'checkout') render();
    });
    render();
  }

  function heading() {
    const eyebrow = step === 'checkout' ? 'CHECKOUT' : 'YOUR BAG';
    const title = step === 'done' ? 'Order sent!' : step === 'checkout' ? 'Almost poured.' : 'Fresh from the mould.';
    return `<div class="bag__head">
      <div>
        <p class="mono" style="margin:0;font-size:13px;color:#6B4EFF">${eyebrow}</p>
        <h2 class="display" style="margin:0;font-size:36px;line-height:1">${title}</h2>
      </div>
      <button type="button" class="bag__close" data-close aria-label="Close bag">${closeIcon()}</button>
    </div>`;
  }

  function listView() {
    const rows = Cart.items
      .map((i) => {
        const cw = getColourway(i.colour);
        const opts = [i.colourName, i.text && `“${i.text}”`, ...i.addOns.map((a) => `${a.name} +${formatINR(a.price)}`)]
          .filter(Boolean)
          .join(' · ');
        return `<li class="bag__item">
          <div class="bag__thumb">${productArt({ art: i.art, bg: cw.bg, from: cw.from, to: cw.to, text: i.art === 'keychain' ? i.text : undefined })}</div>
          <div class="bag__info">
            <p class="display" style="margin:0;font-size:21px;line-height:1.1">${esc(i.name)}</p>
            <p class="bag__opts">${esc(opts)}</p>
            <div class="bag__row">
              <div class="qty qty--sm">
                <button type="button" aria-label="Decrease ${esc(i.name)}" data-qty="${esc(i.key)}" data-delta="-1">−</button>
                <span>${i.qty}</span>
                <button type="button" aria-label="Increase ${esc(i.name)}" data-qty="${esc(i.key)}" data-delta="1">+</button>
              </div>
              <span class="display" style="font-size:22px">${formatINR(i.unitPrice * i.qty)}</span>
            </div>
            <button type="button" class="bag__remove" data-remove="${esc(i.key)}">Remove</button>
          </div>
        </li>`;
      })
      .join('');
    return `<ul class="bag__list">${rows}</ul>
      <div class="bag__foot">
        <div class="bag__total">
          <span class="mono" style="font-size:13px;color:#4A4570">TOTAL</span>
          <span class="display" style="font-size:40px;line-height:1">${formatINR(Cart.subtotal)}</span>
        </div>
        <button type="button" class="btn btn-dark" style="width:100%;font-size:18px;padding:18px" data-step="checkout">Checkout · ${formatINR(Cart.subtotal)}</button>
      </div>`;
  }

  function field(name, label, input) {
    const err = errors[name] ? `<em>${errors[name]}</em>` : '';
    return `<label class="field"><span>${label}</span>${input}${err}</label>`;
  }

  function checkoutView() {
    const invalid = (name) => `aria-invalid="${Boolean(errors[name])}"`;
    const payments = PAYMENTS.map(
      (p) => `<label class="pay-option${form.payment === p ? ' is-on' : ''}">
        <input type="radio" name="payment" value="${p}" ${form.payment === p ? 'checked' : ''} />${p}</label>`
    ).join('');
    return `<form class="bag__form" novalidate>
      ${field('name', 'Name', `<input name="name" value="${esc(form.name)}" autocomplete="name" ${invalid('name')} />`)}
      ${field('phone', 'Mobile number', `<input name="phone" type="tel" value="${esc(form.phone)}" placeholder="+91" autocomplete="tel" inputmode="tel" ${invalid('phone')} />`)}
      ${field('address', 'Delivery address', `<textarea name="address" rows="3" autocomplete="street-address" ${invalid('address')}>${esc(form.address)}</textarea>`)}
      <fieldset class="field"><legend>Payment</legend><div class="pay-options">${payments}</div></fieldset>
      ${field('note', 'Note (optional)', `<input name="note" value="${esc(form.note)}" placeholder="Gift message, date needed by…" />`)}
      <div class="bag__foot" style="border-top:0;padding-top:0">
        <button type="submit" class="btn btn-dark" style="width:100%;font-size:18px;padding:18px">Place order on WhatsApp · ${formatINR(Cart.subtotal)}</button>
        <button type="button" class="bag__back" data-step="bag">← Back to bag</button>
      </div>
    </form>`;
  }

  function render() {
    let content;
    if (step === 'done') {
      content = `<div class="bag__empty">
        <p>Your order opened in WhatsApp. Hit send there and we’ll confirm your pour, payment and delivery.</p>
        <button type="button" class="btn btn-dark" data-close>Keep browsing</button>
      </div>`;
    } else if (Cart.items.length === 0) {
      content = `<div class="bag__empty">
        <p>Your bag is empty. Every piece is hand-poured to order.</p>
        <a href="${ROUTES.products}" class="btn btn-dark" data-close>See all products →</a>
      </div>`;
    } else {
      content = step === 'bag' ? listView() : checkoutView();
    }
    panel.innerHTML = heading() + content;
  }

  function onClick(e) {
    const t = e.target.closest('[data-close], [data-qty], [data-remove], [data-step]');
    if (!t) return;
    if (t.hasAttribute('data-close')) {
      Cart.setOpen(false);
    } else if (t.dataset.qty) {
      const item = Cart.items.find((i) => i.key === t.dataset.qty);
      if (item) Cart.setQty(item.key, item.qty + Number(t.dataset.delta));
    } else if (t.dataset.remove) {
      Cart.removeItem(t.dataset.remove);
    } else if (t.dataset.step) {
      step = t.dataset.step;
      render();
    }
  }

  function onInput(e) {
    const { name, value } = e.target;
    if (!(name in form)) return;
    form[name] = value;
    if (name === 'payment') {
      panel.querySelectorAll('.pay-option').forEach((l) => l.classList.toggle('is-on', l.querySelector('input').checked));
    }
  }

  function placeOrder(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell us your name';
    if (!/^(\+?91)?[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) next.phone = 'Enter a 10-digit mobile number';
    if (form.address.trim().length < 8) next.address = 'Add your full delivery address';
    errors = next;
    if (Object.keys(next).length) {
      render();
      return;
    }
    window.open(whatsappLink(buildOrderMessage(Cart.items, Cart.subtotal, form)), '_blank', 'noopener');
    step = 'done';
    Cart.clear();
    render();
  }

  return { mount };
})();

// ---------- header ----------
const NAV_LINKS = [
  { href: ROUTES.home, label: 'Home', page: 'home' },
  { href: ROUTES.courses, label: 'Courses', page: 'courses' },
  { href: ROUTES.products, label: 'Products', page: 'products' },
  { href: `${ROUTES.courses}#enquiry`, label: 'Contact', page: null },
];

/**
 * <div data-header data-bg="#FFE3F1" data-underline="false"></div>
 * `underline` shows the active-page underline used on the inner pages.
 */
function mountHeader() {
  const el = document.querySelector('[data-header]');
  if (!el) return;
  const bg = el.dataset.bg;
  const underline = el.dataset.underline !== 'false';
  const current = document.body.dataset.page;
  const links = NAV_LINKS.map((l) => {
    const active = l.page === current;
    return `<a href="${l.href}"${active ? ' class="is-active" aria-current="page"' : ''}>${l.label}</a>`;
  }).join('');

  el.className = 'site-header';
  el.style.setProperty('--header-bg', bg);
  el.innerHTML = `<header style="color:#17123A">
    <div class="site-header__bar">
      ${logo()}
      <div class="header-actions" style="gap:28px">
        <nav id="site-nav" class="site-nav${underline ? ' site-nav--underline' : ''}" aria-label="Main">${links}</nav>
        <div class="header-actions">
          <button type="button" class="bag-btn">${bagIcon()}<span class="bag-btn__label">Bag</span><span class="bag-btn__count"></span></button>
          <button type="button" class="menu-btn" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${menuIcon(false)}</button>
        </div>
      </div>
    </div>
  </header>`;

  const nav = el.querySelector('.site-nav');
  const menuBtn = el.querySelector('.menu-btn');
  const bagBtn = el.querySelector('.bag-btn');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.innerHTML = menuIcon(open);
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  bagBtn.addEventListener('click', () => Cart.setOpen(true));

  const paintCount = () => {
    bagBtn.querySelector('.bag-btn__count').textContent = Cart.count;
    bagBtn.setAttribute('aria-label', `Open bag, ${Cart.count} items`);
  };
  paintCount();
  Cart.subscribe(paintCount);

  // Once the page scrolls, the fixed header turns white with a soft shadow.
  const paintShadow = () => el.classList.toggle('is-scrolled', window.scrollY > 4);
  paintShadow();
  window.addEventListener('scroll', paintShadow, { passive: true });
}

// ---------- footer ----------
// <div data-footer data-footer-drip="home:7" data-edge="#F4F1FF"></div>
function mountFooter() {
  const el = document.querySelector('[data-footer]');
  if (!el) return;
  const [set, index] = el.dataset.footerDrip.split(':');
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `${dripSvg(DRIP_SETS[set][Number(index)], el.dataset.edge)}
    <div class="site-footer__bar">
      ${logo('#F4F1FF', 'data-to-top')}
      <span style="font-family:var(--mono);font-size:14px">© 2026 Prajkta Resin World</span>
    </div>`;
  el.replaceWith(footer);
  if (document.body.dataset.page === 'home') {
    footer.querySelector('[data-to-top]').addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ---------- page boot ----------
// Scrolls to the #section named in the URL once the page has rendered.
function scrollToHash() {
  if (!location.hash) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}

function smoothScrollLinks(root = document) {
  root.querySelectorAll('a[data-scroll]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(a.getAttribute('href').slice(1))?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/** Mounts everything shared, then runs the page's own render function. */
function bootPage(renderPage) {
  mountHeader();
  if (renderPage) renderPage();
  mountDrips();
  mountFooter();
  smoothScrollLinks();
  Drawer.mount();
  Toast.mount();
  scrollToHash();
}
