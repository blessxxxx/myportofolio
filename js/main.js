/* ===== MAIN: dipakai semua halaman (navbar tetap, liquid glass pill, transisi halaman) ===== */
const NAV = [
  { id: 'home', label: 'Home', href: 'index.html' },
  { id: 'profile', label: 'My Profile', href: 'profile.html' },
  { id: 'certificate', label: 'Certificate', href: 'certificate.html' },
  { id: 'project', label: 'Project', href: 'project.html' },
  { id: 'album', label: 'Album', href: 'album.html' },
  { id: 'contact', label: 'Contact', href: 'contact.html' }
];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
let page = document.body.dataset.page;

/* Tema */
try {
  const s = localStorage.getItem('theme');
  root.dataset.theme = s || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch (e) { }

/* Navbar (satu sumber, tetap saat pindah halaman) */
$('#site-header').outerHTML = `
<header class="site-header" id="site-header"><div class="wrap nav">
  <a class="logo" href="index.html">Blessing</a>
  <ul class="menu" id="menu">
    <li class="nav-pill" id="nav-pill" aria-hidden="true"></li>
    ${NAV.map((n, i) => `<li style="--i:${i}"><a href="${n.href}" data-nav="${n.id}" class="${n.id === page ? 'active' : ''}" ${n.id === page ? 'aria-current="page"' : ''}>${n.label}</a></li>`).join('')}
  </ul>
  <div class="tools">
    <div class="lang-wrap" id="lang-wrap">
      <button class="icon-btn lang-btn" id="lang-btn" type="button" aria-label="Terjemahkan halaman" aria-expanded="false" aria-haspopup="true" title="Translate">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
        <span class="lang-code" id="lang-code">ID</span>
      </button>
      <div class="lang-menu" id="lang-menu" role="menu" aria-label="Pilih bahasa"></div>
    </div>
    <button class="icon-btn" id="theme" aria-label="Ganti mode terang/gelap">
      <svg class="moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      <svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    </button>
    <button class="icon-btn burger" id="burger" aria-label="Buka menu" aria-expanded="false"><i></i><i></i><i></i></button>
  </div></div></header>`;
$('#site-footer').outerHTML = `<footer class="site-footer" id="site-footer">© ${new Date().getFullYear()} Blessing K. Zandroto · Dibuat dengan HTML, CSS &amp; JavaScript</footer>`;

const header = $('#site-header'), menu = $('#menu'), burger = $('#burger'), pill = $('#nav-pill');
const setMenu = o => {
  menu.classList.toggle('open', o);
  burger.classList.toggle('open', o);
  burger.setAttribute('aria-expanded', o);
  if (o) {
    $('#lang-wrap')?.classList.remove('open');
    $('#lang-btn')?.setAttribute('aria-expanded', 'false');
  }
};
burger.onclick = () => setMenu(!menu.classList.contains('open'));
document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
document.addEventListener('click', e => { if (!e.target.closest('.nav')) setMenu(false) });

const movePill = (instant = false) => {
  if (!pill) return;
  const active = $('.menu a.active');
  if (!active || innerWidth <= 860) { pill.style.opacity = '0'; return }
  const pr = pill.getBoundingClientRect(), lr = active.parentElement.getBoundingClientRect();
  const nextL = Math.max(0, lr.left - pr.left), nextR = Math.max(0, pr.right - lr.right);
  const prevL = parseFloat(getComputedStyle(pill).getPropertyValue('--pl')) || 0;
  const movingRight = nextL > prevL;
  pill.style.setProperty('--pl-d', movingRight ? '.56s' : '.42s');
  pill.style.setProperty('--pr-d', movingRight ? '.42s' : '.56s');
  if (instant) pill.style.transition = 'none';
  pill.style.setProperty('--pl', nextL.toFixed(2) + 'px');
  pill.style.setProperty('--pr', nextR.toFixed(2) + 'px');
  pill.style.opacity = '1';
  if (instant) { pill.offsetHeight; pill.style.transition = '' }
};
window.moveNavPill = movePill;
const setActiveNav = id => {
  if (page === id) return;
  page = id;
  document.body.dataset.page = id;
  $$('.menu a').forEach(a => {
    const on = a.dataset.nav === id;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  movePill();
};
requestAnimationFrame(() => movePill(true));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => movePill(true));
addEventListener('resize', () => { innerWidth > 860 && setMenu(false); movePill(true) });

const onScroll = () => header.classList.toggle('scrolled', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* Smooth wheel scroll (desktop) */
let smoothY = scrollY, smoothTarget = scrollY, smoothRaf = 0;
const syncSmoothScroll = () => { smoothY = smoothTarget = scrollY; cancelAnimationFrame(smoothRaf); smoothRaf = 0 };
if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const stepSmooth = () => {
    smoothY += (smoothTarget - smoothY) * 0.12;
    if (Math.abs(smoothTarget - smoothY) < 0.5) {
      scrollTo({ top: smoothTarget, behavior: 'instant' });
      smoothY = smoothTarget; smoothRaf = 0; return;
    }
    scrollTo({ top: smoothY, behavior: 'instant' });
    smoothRaf = requestAnimationFrame(stepSmooth);
  };
  addEventListener('wheel', e => {
    if (e.ctrlKey || e.target.closest('.modal-box,.lb.open,.lang-menu,textarea,select')) return;
    e.preventDefault();
    if (!smoothRaf) smoothY = smoothTarget = scrollY;
    const maxY = document.documentElement.scrollHeight - innerHeight;
    smoothTarget = Math.min(Math.max(smoothTarget + e.deltaY, 0), Math.max(0, maxY));
    if (!smoothRaf) smoothRaf = requestAnimationFrame(stepSmooth);
  }, { passive: false });
  addEventListener('scroll', () => { if (!smoothRaf) smoothY = smoothTarget = scrollY }, { passive: true });
}

$('#theme').onclick = () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = t; try { localStorage.setItem('theme', t) } catch (e) { }
};

/* Reveal saat scroll */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
  e.target.dispatchEvent(new CustomEvent('revealed'));
}), { threshold: .12 });
const observeReveals = () => $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el) });
observeReveals();

/* Background luar angkasa blur untuk Home & Contact */
const SPACE_PAGES = ['home', 'contact'];
const fillStars = box => {
  if (!box || box.childElementCount) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 48; i++) {
    const s = document.createElement('span');
    const size = (2.4 + Math.random() * 4.4).toFixed(1);
    s.className = 'star';
    s.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;width:${size}px;height:${size}px;--dur:${(8 + Math.random() * 9).toFixed(1)}s;--tw:${(2.2 + Math.random() * 3).toFixed(1)}s;--dx:${((Math.random() - .5) * 140).toFixed(0)}px;--dy:${((Math.random() - .5) * 120).toFixed(0)}px;animation-delay:${(-Math.random() * 10).toFixed(1)}s`;
    frag.appendChild(s);
  }
  box.appendChild(frag);
};
const fadeOutBg = el => {
  if (!el || el.dataset.leaving) return;
  el.dataset.leaving = '1';
  el.classList.remove('is-on');
  setTimeout(() => { if (el.dataset.leaving) el.remove() }, 680);
};
const syncSpaceBg = (p, instant = false) => {
  let cur = $('.space-bg:not([data-leaving])');
  if (!SPACE_PAGES.includes(p)) { fadeOutBg(cur); return }
  if (cur) { cur.classList.add('is-on'); return }
  cur = document.createElement('div');
  cur.className = 'space-bg' + (instant ? ' is-on' : '');
  cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<div class="orb o1"></div><div class="orb o2"></div><div class="stars" id="stars"></div><div class="planet p1"></div><div class="planet p2"></div><div class="planet p3"></div>';
  document.body.insertBefore(cur, $('main'));
  fillStars($('#stars', cur));
  if (!instant) requestAnimationFrame(() => requestAnimationFrame(() => cur.classList.add('is-on')));
};
const initInitialSpace = () => {
  const cur = $('.space-bg');
  if (cur) { cur.classList.add('is-on'); fillStars($('#stars', cur)); return }
  syncSpaceBg(page, true);
};
initInitialSpace();
if (!window.__spaceMouseBound && matchMedia('(hover:hover) and (min-width:861px)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  window.__spaceMouseBound = true;
  addEventListener('mousemove', e => {
    const sb = $('.space-bg:not([data-leaving])');
    if (!sb) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    $$('.orb', sb).forEach((o, i) => o.style.transform = `translate(${x * -40 * (i + 1)}px,${y * -40 * (i + 1)}px)`);
    $$('.planet', sb).forEach((pl, i) => pl.style.margin = `${y * -18 * (i + 1)}px 0 0 ${x * -18 * (i + 1)}px`);
  });
}

/* Background rumus-rumus fisika estetik untuk Profile, Certificate, Project, dan Album */
const PHYS_PAGES = ['profile', 'certificate', 'project', 'album'];
const FORMULAS = [
  'E = mc²', 'F = m·a', 'iℏ ∂ψ/∂t = Ĥψ', '∇ × E = −∂B/∂t', 'Δx · Δp ≥ ℏ/2',
  'F = G(m₁m₂)/r²', 'λ = h / p', 'S = kᵦ ln Ω', 'PV = nRT', 'E = hf',
  '∮ B·dl = μ₀I', 'v = v₀ + a·t', 'c = λ · f', 'K = ½mv²'
];
const ATOM_SVG = `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.2"><ellipse cx="100" cy="100" rx="82" ry="30" transform="rotate(25 100 100)"/><ellipse cx="100" cy="100" rx="82" ry="30" transform="rotate(-35 100 100)"/><ellipse cx="100" cy="100" rx="82" ry="30" transform="rotate(85 100 100)"/><circle cx="100" cy="100" r="6" fill="currentColor"/></svg>`;
const syncPhysicsBg = (p, instant = false) => {
  const cur = $('.physics-bg:not([data-leaving])');
  if (!PHYS_PAGES.includes(p)) { fadeOutBg(cur); return }
  if (cur) { cur.classList.add('is-on'); return }
  const el = document.createElement('div');
  el.className = 'physics-bg' + (instant ? ' is-on' : '');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="phys-atom">${ATOM_SVG}</div><div class="phys-atom a2">${ATOM_SVG}</div>`;
  const frag = document.createDocumentFragment();
  FORMULAS.forEach((txt, i) => {
    const s = document.createElement('span');
    s.className = 'formula';
    s.textContent = txt;
    const x = (4 + (i % 4) * 24 + (Math.random() * 10 - 5)).toFixed(1);
    const y = (6 + Math.floor(i / 4) * 24 + (Math.random() * 10 - 5)).toFixed(1);
    const fs = (0.95 + Math.random() * 0.65).toFixed(2);
    const blur = i % 3 === 0 ? '1px' : '0px';
    s.style.cssText = `left:${x}%;top:${y}%;font-size:${fs}rem;filter:blur(${blur});--dx:${((Math.random() - .5) * 70).toFixed(0)}px;--dy:${((Math.random() - .5) * 60).toFixed(0)}px;--r0:${((Math.random() - .5) * 14).toFixed(1)}deg;--r1:${((Math.random() - .5) * 14).toFixed(1)}deg;--dur:${(14 + Math.random() * 10).toFixed(1)}s;--fd:${(5 + Math.random() * 5).toFixed(1)}s;--op0:${(0.08 + Math.random() * 0.05).toFixed(2)};--op1:${(0.18 + Math.random() * 0.09).toFixed(2)};animation-delay:${(-Math.random() * 12).toFixed(1)}s`;
    frag.appendChild(s);
  });
  el.appendChild(frag);
  document.body.insertBefore(el, $('main'));
  if (!instant) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-on')));
};
syncPhysicsBg(page, true);

/* Helper muat CSS & JS halaman bila belum ada */
const ensureStyle = href => {
  if ($$('link[rel="stylesheet"]').some(l => l.getAttribute('href') === href)) return Promise.resolve();
  return new Promise(res => {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = href; l.onload = l.onerror = res;
    document.head.appendChild(l);
  });
};
const ensureScript = (src, fnName) => {
  if (typeof window[fnName] === 'function') { window[fnName](); return Promise.resolve() }
  return new Promise(res => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => res(); s.onerror = res;
    document.body.appendChild(s);
  });
};

/* Transisi halaman tanpa menghilangkan navbar (mendukung http:// & file://) */
const loadViews = () => window.PAGE_VIEWS
  ? Promise.resolve(window.PAGE_VIEWS)
  : new Promise(res => {
    const s = document.createElement('script');
    s.src = 'js/views.js';
    s.onload = () => res(window.PAGE_VIEWS || null);
    s.onerror = () => res(null);
    document.body.appendChild(s);
  });

const applyPageView = async (view, url, push) => {
  const main = $('main');
  await Promise.all((view.styles || []).map(ensureStyle));
  setActiveNav(view.page);
  if (main) main.classList.add('leaving');
  await new Promise(r => setTimeout(r, 200));

  /* Sinkronkan background luar angkasa (Home & Contact) dan fisika (Profile, Certificate, Project, Album) */
  syncSpaceBg(view.page);
  syncPhysicsBg(view.page);

  $$('body > .lb, body > .toast').forEach(el => el.remove());
  if (main) {
    main.innerHTML = view.main;
    main.classList.remove('leaving');
    main.classList.remove('entering');
    main.offsetHeight;
    main.classList.add('entering');
  }
  document.title = view.title;
  if (push) {
    try { history.pushState({ url, page: view.page }, view.title, url) } catch (e) { }
  }
  scrollTo({ top: 0, behavior: 'instant' });
  syncSmoothScroll();
  onScroll();
  observeReveals();

  if (view.page === 'home') await ensureScript('js/home.js', 'initHome');
  if (['profile', 'certificate', 'project', 'album', 'contact'].includes(view.page)) await ensureScript('js/pages.js', 'initPages');
  if (window.PortfolioTranslate) await window.PortfolioTranslate.applyCurrentLang();
};

let navBusy = false;
const navigateTo = async (url, push = true, targetId = null) => {
  if (navBusy) return;
  navBusy = true;
  setMenu(false);
  try {
    let view = null;
    if (location.protocol !== 'file:') {
      try {
        const res = await fetch(url);
        if (res.ok) {
          const html = await res.text();
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const nextMain = doc.querySelector('main');
          if (nextMain) {
            const nextSpace = doc.querySelector('.space-bg');
            view = {
              page: doc.body.dataset.page || 'home',
              title: doc.title,
              styles: [...doc.querySelectorAll('link[rel="stylesheet"]')].map(l => l.getAttribute('href')).filter(Boolean),
              space: nextSpace ? nextSpace.outerHTML : '',
              main: nextMain.innerHTML
            };
          }
        }
      } catch (e) { }
    }
    if (!view) {
      const views = await loadViews();
      const file = url.split('/').pop().split('?')[0].split('#')[0] || 'index.html';
      const id = targetId || NAV.find(n => n.href === file)?.id || 'home';
      view = views && views[id];
    }
    if (view) {
      await applyPageView(view, url, push);
    } else {
      const main = $('main');
      if (main) main.classList.add('leaving');
      setTimeout(() => location.href = url, 220);
    }
  } finally {
    navBusy = false;
  }
};

document.addEventListener('click', e => {
  const a = e.target.closest('a[href$=".html"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
  const href = a.getAttribute('href');
  const targetNav = a.dataset.nav || NAV.find(n => n.href === href)?.id || null;
  if (targetNav && targetNav === page) { e.preventDefault(); setMenu(false); scrollTo({ top: 0, behavior: 'smooth' }); return }
  e.preventDefault();
  navigateTo(a.href, true, targetNav);
});

addEventListener('popstate', e => {
  const id = e.state && e.state.page;
  navigateTo(location.href, false, id || null);
});
addEventListener('pageshow', e => {
  const main = $('main');
  if (e.persisted && main) main.classList.remove('leaving');
});

/* Muat modul Translate API */
(() => {
  if (window.PortfolioTranslate) return;
  const s = document.createElement('script');
  s.src = 'js/translate.js';
  document.body.appendChild(s);
})();
