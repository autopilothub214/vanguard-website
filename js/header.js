// =====================================================
// LANGUAGE + HEADER
// Runs at the top of every page, so the menu appears right away.
// You normally don't need to edit this. The menu links and the
// logo are in js/site-config.js.
// =====================================================

// ---------- Which language to show ----------
// The visitor's saved choice first, otherwise their browser's language.
const LANG_KEY = 'vanguard-lang';
function startLanguage() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch (e) { /* storage blocked: that's fine */ }
  return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
}
let lang = startLanguage();
document.documentElement.lang = lang;

// Makes text safe to place inside HTML
function esc(text) {
  return String(text).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

// ---------- Draw the ribbon, logo and menu ----------
function drawHeader() {
  const w = SHARED[lang];
  const page = document.body.dataset.file;   // for example "about.html"

  function link(item, extra) {
    const label = (lang === 'es' && item.es) || item.label;
    const current = item.href === page ? ' aria-current="page"' : '';
    return '<a href="' + esc(item.href) + '"' + current + (extra || '') + '>' + esc(label) + '</a>';
  }

  document.getElementById('site-header').innerHTML =
    '<a class="skip-link" href="' + esc(location.pathname + location.search) + '#main">' + esc(w.skip) + '</a>' +
    (SITE.mockup ? '<p class="ribbon">' + esc(w.ribbon) + '</p>' : '') +
    '<header class="site-header on-navy"><div class="wrap header-row">' +
      '<a class="logo" href="index.html"><img src="' + esc(SITE.logo) + '" alt="' + esc(SITE.name + ', ' + w.home) + '"></a>' +
      '<nav class="main-nav" id="main-nav" aria-label="' + esc(w.nav) + '">' +
        SITE.nav.map(function (item) { return link(item); }).join('') +
        link(SITE.navButton, ' class="btn btn-orange"') +
      '</nav>' +
      '<button class="lang-btn" id="lang-btn" type="button" lang="' + (lang === 'es' ? 'en' : 'es') + '" aria-label="' + esc(w.langBtn + ': ' + w.langLabel) + '">' + esc(w.langBtn) + '</button>' +
      '<button class="btn btn-white menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav">' + esc(w.menuOpen) + '</button>' +
    '</div></header>';
}
drawHeader();
