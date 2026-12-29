// =====================================================
// SHARED SCRIPT
// Fills in business info, switches English/Spanish, builds the
// WhatsApp links, the contact box, the footer and the Amazon products.
// You normally don't need to edit this. Edit these files instead:
//   js/site-config.js   phone, address, hours, menu, messages
//   js/products.js      products sold on Amazon
//   js/translations.js  Spanish text
// =====================================================

const $all = function (selector) { return document.querySelectorAll(selector); };

// Remember the English written in the page, so we can switch back to it
const english = new Map();
$all('[data-i18n], [data-i18n-alt], [data-i18n-content]').forEach(function (el) {
  english.set(el, { text: el.textContent, alt: el.getAttribute('alt'), content: el.getAttribute('content') });
});
function translate(key, englishText) {
  return lang === 'es' && ES[key] ? ES[key] : englishText;
}

// ---------- Links ----------
const phoneHref = 'tel:' + SITE.phoneLink;
const mapHref = 'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(SITE.name + ', ' + SITE.street + ', ' + SITE.city);
const hasWhatsApp = /^\d{8,15}$/.test(SITE.whatsapp);

function messageText(name) {
  return (SITE.messages[name] || SITE.messages.general)[lang];
}

// ---------- Products: only the ones switched on, with a real link ----------
const onlineProducts = PRODUCTS.filter(function (p) {
  return p.show === true && /^https:\/\//.test(p.amazon);
});

// ---------- Contact box, footer and phone bar (same on every page) ----------
function drawShared() {
  const w = SHARED[lang];
  const hours = (lang === 'es' && SITE.hoursEs) || SITE.hours;
  const waNote = hasWhatsApp ? '' : '<p class="note note-on-navy">' + esc(w.waNote) + '</p>';

  $all('[data-contact-box]').forEach(function (box) {
    box.innerHTML =
      '<div class="contact-box on-navy"><div>' +
        '<h2 class="h-xl">' + esc(w.contactTitle) + '</h2>' +
        '<p class="contact-text">' + esc(w.contactText) + '</p>' +
        '<div class="actions">' +
          '<a class="btn btn-orange" data-wa="' + esc(box.dataset.contactBox || 'general') + '"><i class="icon icon-chat"></i>WhatsApp</a>' +
          '<a class="btn btn-white" href="' + phoneHref + '"><i class="icon icon-phone"></i>' + esc(SITE.phone) + '</a>' +
        '</div>' + waNote +
      '</div><div class="contact-info">' +
        '<div><h3 class="h-s">' + esc(w.hours) + '</h3><p>' + esc(hours) + '</p></div>' +
        '<div><h3 class="h-s">' + esc(w.counter) + '</h3><p>' + esc(SITE.street) + '<br>' + esc(SITE.city) + '</p>' +
        '<a class="text-link" href="' + esc(mapHref) + '" target="_blank" rel="noopener">' + esc(w.directions) + '</a></div>' +
      '</div></div>';
  });

  document.getElementById('site-footer').innerHTML =
    '<footer class="wrap site-footer"><div class="footer-row"><strong>' + esc(SITE.name) + '</strong>' +
      '<a class="text-link" href="' + phoneHref + '">' + esc(SITE.phone) + '</a>' +
      '<span>' + esc(SITE.street + ', ' + SITE.city) + '</span><span>' + esc(hours) + '</span></div></footer>' +
    '<div class="phone-bar"><a class="btn btn-orange" data-wa="' + esc(document.body.dataset.message || 'general') + '"><i class="icon icon-chat"></i>WhatsApp</a>' +
      '<a class="btn btn-navy" href="' + phoneHref + '"><i class="icon icon-phone"></i>' + esc(w.call) + '</a></div>';
}

// ---------- Buy online (hidden until a product is switched on) ----------
function drawProducts() {
  const w = SHARED[lang];
  const on = onlineProducts.length > 0;
  $all('[data-when-online]').forEach(function (el) { el.hidden = !on; });
  $all('[data-when-offline]').forEach(function (el) { el.hidden = on; });

  const list = document.getElementById('product-list');
  if (!list || !on) return;
  document.getElementById('online-text').textContent = onlineProducts.length === 1 ? w.onlineOne : w.onlineMany;
  list.classList.toggle('one', onlineProducts.length === 1);
  list.innerHTML = onlineProducts.map(function (p) {
    const name = (lang === 'es' && p.nameEs) || p.name;
    const text = (lang === 'es' && p.textEs) || p.text;
    return '<article class="product"><img src="' + esc(p.photo) + '" alt="' + esc(name) + '">' +
      '<div class="product-text"><h3 class="h-s">' + esc(name) + '</h3><p>' + esc(text) + '</p>' +
      '<a class="btn btn-navy" href="' + esc(p.amazon) + '" target="_blank" rel="noopener" aria-label="' + esc(w.buyAmazon + ': ' + name) + '">' +
      esc(w.buyAmazon) + '<i class="icon icon-arrow"></i></a></div></article>';
  }).join('');
}

// ---------- Put everything on the page in the chosen language ----------
function render() {
  const w = SHARED[lang];
  document.documentElement.lang = lang;
  drawShared();
  drawProducts();

  english.forEach(function (en, el) {
    if (el.dataset.i18n) el.textContent = translate(el.dataset.i18n, en.text);
    if (el.dataset.i18nAlt) el.setAttribute('alt', translate(el.dataset.i18nAlt, en.alt));
    if (el.dataset.i18nContent) el.setAttribute('content', translate(el.dataset.i18nContent, en.content));
  });

  // Business info from site-config.js, for example data-site="hours"
  $all('[data-site]').forEach(function (el) {
    const field = el.dataset.site;
    el.textContent = (lang === 'es' && SITE[field + 'Es']) || SITE[field] || '';
  });
  $all('[data-phone]').forEach(function (el) { el.href = phoneHref; });
  $all('[data-map]').forEach(function (el) { el.href = mapHref; el.target = '_blank'; el.rel = 'noopener'; });
  $all('[data-wa-note]').forEach(function (el) { el.hidden = hasWhatsApp; el.textContent = w.waNote; });

  // WhatsApp buttons. data-wa="pilot" uses the "pilot" message in site-config.js
  $all('[data-wa]').forEach(function (el) {
    const text = messageText(el.dataset.wa);
    const bubble = el.querySelector('[data-wa-text]');
    if (bubble) bubble.textContent = text;
    if (hasWhatsApp) {
      el.href = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(text);
      el.target = '_blank';
      el.rel = 'noopener';
    } else {
      el.href = 'contact.html';
    }
  });
}
render();

// ---------- Draft note: shown while there is no WhatsApp number ----------
let noteOpener = null;
function closeNote() {
  const old = document.getElementById('draft-note');
  if (old) old.remove();
  if (noteOpener && document.contains(noteOpener)) noteOpener.focus();
  noteOpener = null;
}
document.addEventListener('click', function (e) {
  const button = e.target.closest('[data-wa]');
  if (!button || hasWhatsApp) return;
  e.preventDefault();
  closeNote();
  noteOpener = button;
  const w = SHARED[lang];
  const note = document.createElement('div');
  note.id = 'draft-note';
  note.className = 'draft-note on-navy';
  note.setAttribute('role', 'dialog');
  note.setAttribute('aria-label', 'WhatsApp');
  note.innerHTML = '<p>' + esc(w.draftWa) + '</p><p class="draft-message">' + esc(messageText(button.dataset.wa)) + '</p>' +
    '<div class="actions"><a class="btn btn-white" href="' + phoneHref + '"><i class="icon icon-phone"></i>' + esc(w.call) + '</a>' +
    '<button class="btn btn-orange" type="button">' + esc(w.close) + '</button></div>';
  document.body.appendChild(note);
  const close = note.querySelector('button');
  close.addEventListener('click', closeNote);
  close.focus();
});

// ---------- Phone menu ----------
function setMenu(open) {
  const button = document.getElementById('menu-btn');
  document.getElementById('main-nav').classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? SHARED[lang].menuClose : SHARED[lang].menuOpen;
}

document.getElementById('site-header').addEventListener('click', function (e) {
  if (e.target.closest('#menu-btn')) {
    setMenu(document.getElementById('menu-btn').getAttribute('aria-expanded') !== 'true');
  }
  if (e.target.closest('#lang-btn')) {
    closeNote();
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem(LANG_KEY, lang); } catch (err) { /* ok */ }
    drawHeader();
    render();
    document.getElementById('lang-btn').focus();
  }
});
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  if (document.getElementById('draft-note')) { closeNote(); return; }
  if (document.getElementById('menu-btn').getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    document.getElementById('menu-btn').focus();
  }
});

// ---------- Business details for Google (from site-config.js) ----------
if (document.body.dataset.file === 'index.html') {
  const place = SITE.city.match(/^(.*), (\w\w) (\d{5})$/) || [];
  const data = document.createElement('script');
  data.type = 'application/ld+json';
  data.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'LocalBusiness', name: SITE.name, telephone: SITE.phoneLink,
    address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: place[1], addressRegion: place[2], postalCode: place[3], addressCountry: 'US' }
  });
  document.head.appendChild(data);
}
