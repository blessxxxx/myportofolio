/* ===== TRANSLATE API: terjemahan otomatis multi-bahasa dengan cache & fallback ===== */
(() => {
  const STORAGE_KEY = 'lang';
  const CACHE_KEY = 'portfolio_tr_cache_v1';
  const SOURCE_LANG = 'id';
  const LANGS = [
    { code: 'id', label: 'Indonesia', short: 'ID' },
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'ja', label: '日本語', short: 'JA' },
    { code: 'ko', label: '한국어', short: 'KO' },
    { code: 'zh-CN', label: '中文', short: 'ZH' },
    { code: 'ar', label: 'العربية', short: 'AR' },
    { code: 'fr', label: 'Français', short: 'FR' },
    { code: 'de', label: 'Deutsch', short: 'DE' },
    { code: 'es', label: 'Español', short: 'ES' }
  ];

  const SEP = '\n[[[__TR__]]]\n';
  const SKIP_SELECTOR = 'script,style,noscript,svg,code,pre,.physics-bg,.space-bg,.hero h1,#role,.logo,.tags,.meta,[data-no-translate],#lang-wrap';

  const origText = new WeakMap();
  const origAttrs = new WeakMap();
  const origTitles = new Map();

  let currentLang = 'id';
  let activeJob = 0;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGS.some(l => l.code === saved)) currentLang = saved;
  } catch (e) { }

  const loadCache = () => {
    try {
      return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
    } catch (e) {
      return {};
    }
  };
  let cache = loadCache();
  const saveCache = () => {
    try {
      const keys = Object.keys(cache);
      if (keys.length > 600) {
        const trimmed = {};
        keys.slice(-450).forEach(k => { trimmed[k] = cache[k]; });
        cache = trimmed;
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (e) { }
  };

  const norm = s => s.replace(/\s+/g, ' ').trim();
  const isTranslatableText = s => {
    const t = norm(s);
    if (!t || t.length < 2) return false;
    if (/^[\d\s.,:%+\-–—/·•@()]+$/.test(t)) return false;
    if (/^https?:\/\//i.test(t) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return false;
    return true;
  };

  const showToast = (msg, isErr = false) => {
    let el = document.getElementById('tr-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'tr-toast';
      el.className = 'tr-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.toggle('is-err', isErr);
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2600);
  };

  const setLoading = on => {
    const btn = document.getElementById('lang-btn');
    if (btn) btn.classList.toggle('loading', on);
  };

  const syncUI = () => {
    const info = LANGS.find(l => l.code === currentLang) || LANGS[0];
    const codeEl = document.getElementById('lang-code');
    if (codeEl) codeEl.textContent = info.short;
    document.querySelectorAll('#lang-menu [data-lang]').forEach(btn => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    document.documentElement.lang = currentLang;
  };

  /* Panggil Google Translate API (gtx) dengan fallback ke MyMemory API */
  const fetchGoogle = async (text, targetLang) => {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${SOURCE_LANG}&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Google Translate HTTP ' + res.status);
    const data = await res.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error('Invalid response');
    return data[0].map(seg => seg[0] || '').join('');
  };

  const fetchMyMemory = async (text, targetLang) => {
    const pair = `${SOURCE_LANG}|${targetLang === 'zh-CN' ? 'zh' : targetLang}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(pair)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('MyMemory HTTP ' + res.status);
    const data = await res.json();
    const out = data && data.responseData && data.responseData.translatedText;
    if (!out) throw new Error('Empty MyMemory response');
    return out;
  };

  const translateOne = async (text, targetLang) => {
    const key = `${targetLang}::${text}`;
    if (cache[key]) return cache[key];
    let out = '';
    try {
      out = await fetchGoogle(text, targetLang);
    } catch (e) {
      out = await fetchMyMemory(text, targetLang);
    }
    if (out) {
      cache[key] = out;
      return out;
    }
    return text;
  };

  const translateMany = async (uniqueTexts, targetLang) => {
    const result = new Map();
    const missing = [];
    uniqueTexts.forEach(t => {
      const key = `${targetLang}::${t}`;
      if (cache[key]) result.set(t, cache[key]);
      else missing.push(t);
    });
    if (!missing.length) return result;

    /* Kelompokkan teks menjadi batch agar hemat request API */
    const batches = [];
    let cur = [], curLen = 0;
    missing.forEach(t => {
      if (cur.length && curLen + t.length + SEP.length > 1400) {
        batches.push(cur);
        cur = [];
        curLen = 0;
      }
      cur.push(t);
      curLen += t.length + SEP.length;
    });
    if (cur.length) batches.push(cur);

    for (const batch of batches) {
      if (batch.length === 1) {
        const t = batch[0];
        const tr = await translateOne(t, targetLang);
        result.set(t, tr);
        continue;
      }
      try {
        const joined = batch.join(SEP);
        const translatedJoined = await fetchGoogle(joined, targetLang);
        const parts = translatedJoined.split(/\s*\[\[\[__TR__\]\]\]\s*/);
        if (parts.length === batch.length) {
          batch.forEach((orig, idx) => {
            const tr = (parts[idx] || orig).trim();
            cache[`${targetLang}::${orig}`] = tr;
            result.set(orig, tr);
          });
          continue;
        }
      } catch (e) {
        /* Lanjut ke fallback per-item di bawah */
      }

      /* Fallback paralel terbatas jika batch gagal atau separator berubah */
      const CONCURRENCY = 4;
      for (let i = 0; i < batch.length; i += CONCURRENCY) {
        const slice = batch.slice(i, i + CONCURRENCY);
        const outs = await Promise.all(slice.map(t => translateOne(t, targetLang)));
        slice.forEach((orig, idx) => result.set(orig, outs[idx]));
      }
    }

    saveCache();
    return result;
  };

  const collectTargets = () => {
    const textNodes = [];
    const roots = [document.querySelector('main'), document.getElementById('site-footer'), document.getElementById('menu')].filter(Boolean);

    roots.forEach(rootEl => {
      const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent || parent.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
          const raw = origText.has(node) ? origText.get(node) : node.nodeValue;
          return isTranslatableText(raw) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      let n;
      while ((n = walker.nextNode())) {
        if (!origText.has(n)) origText.set(n, n.nodeValue);
        textNodes.push(n);
      }
    });

    const attrNodes = [];
    document.querySelectorAll('[data-desc],[data-t]').forEach(el => {
      if (el.closest(SKIP_SELECTOR)) return;
      if (!origAttrs.has(el)) {
        origAttrs.set(el, {
          desc: el.getAttribute('data-desc'),
          t: el.getAttribute('data-t')
        });
      }
      attrNodes.push(el);
    });

    const pageId = document.body.dataset.page || 'home';
    if (!origTitles.has(pageId)) origTitles.set(pageId, document.title);

    return { textNodes, attrNodes, pageId };
  };

  const restoreOriginal = () => {
    const { textNodes, attrNodes, pageId } = collectTargets();
    textNodes.forEach(n => {
      if (origText.has(n)) n.nodeValue = origText.get(n);
    });
    attrNodes.forEach(el => {
      const orig = origAttrs.get(el);
      if (!orig) return;
      if (orig.desc !== null) el.setAttribute('data-desc', orig.desc);
      if (orig.t !== null) el.setAttribute('data-t', orig.t);
    });
    if (origTitles.has(pageId)) document.title = origTitles.get(pageId);
    if (typeof window.moveNavPill === 'function') window.moveNavPill(false);
  };

  const applyTranslation = async (targetLang, announce = false) => {
    const jobId = ++activeJob;
    syncUI();

    if (targetLang === SOURCE_LANG) {
      restoreOriginal();
      setLoading(false);
      if (announce) showToast('Bahasa dikembalikan ke Indonesia');
      return;
    }

    const { textNodes, attrNodes, pageId } = collectTargets();
    const uniqueSet = new Set();

    textNodes.forEach(n => uniqueSet.add(norm(origText.get(n))));
    attrNodes.forEach(el => {
      const orig = origAttrs.get(el);
      if (orig?.desc && isTranslatableText(orig.desc)) uniqueSet.add(norm(orig.desc));
      if (orig?.t && isTranslatableText(orig.t)) uniqueSet.add(norm(orig.t));
    });
    const origTitle = origTitles.get(pageId) || document.title;
    if (isTranslatableText(origTitle)) uniqueSet.add(norm(origTitle));

    setLoading(true);
    try {
      const map = await translateMany([...uniqueSet], targetLang);
      if (jobId !== activeJob) return;

      textNodes.forEach(n => {
        const raw = origText.get(n);
        const key = norm(raw);
        const translated = map.get(key);
        if (!translated) return;
        const lead = raw.match(/^\s*/)[0];
        const trail = raw.match(/\s*$/)[0];
        n.nodeValue = lead + translated + trail;
      });

      attrNodes.forEach(el => {
        const orig = origAttrs.get(el);
        if (!orig) return;
        if (orig.desc) {
          const trDesc = map.get(norm(orig.desc));
          if (trDesc) el.setAttribute('data-desc', trDesc);
        }
        if (orig.t) {
          const trT = map.get(norm(orig.t));
          if (trT) el.setAttribute('data-t', trT);
        }
      });

      const trTitle = map.get(norm(origTitle));
      if (trTitle) document.title = trTitle;

      if (typeof window.moveNavPill === 'function') window.moveNavPill(false);
      if (announce) {
        const info = LANGS.find(l => l.code === targetLang);
        showToast(`Diterjemahkan ke ${info ? info.label : targetLang}`);
      }
    } catch (err) {
      if (jobId === activeJob && announce) {
        showToast('Gagal menghubungi Translate API. Periksa koneksi internet.', true);
      }
    } finally {
      if (jobId === activeJob) setLoading(false);
    }
  };

  const setLang = async lang => {
    if (!LANGS.some(l => l.code === lang)) return;
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { }
    await applyTranslation(lang, true);
  };

  const initUI = () => {
    const wrap = document.getElementById('lang-wrap');
    const btn = document.getElementById('lang-btn');
    const menuEl = document.getElementById('lang-menu');
    if (!wrap || !btn || !menuEl) return;

    menuEl.innerHTML = LANGS.map(l =>
      `<button type="button" class="lang-opt${l.code === currentLang ? ' active' : ''}" role="menuitemradio" aria-checked="${l.code === currentLang}" data-lang="${l.code}"><span>${l.label}</span><small>${l.short}</small></button>`
    ).join('');

    const closeMenu = () => {
      wrap.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    };

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = !wrap.classList.contains('open');
      wrap.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        document.getElementById('menu')?.classList.remove('open');
        const b = document.getElementById('burger');
        if (b) { b.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }
      }
    });

    menuEl.addEventListener('click', e => {
      const opt = e.target.closest('[data-lang]');
      if (!opt) return;
      closeMenu();
      setLang(opt.dataset.lang);
    });

    document.addEventListener('click', e => {
      if (!e.target.closest('#lang-wrap')) closeMenu();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMenu();
    });
    addEventListener('scroll', closeMenu, { passive: true });

    syncUI();
    if (currentLang !== SOURCE_LANG) {
      applyTranslation(currentLang, false);
    }
  };

  window.PortfolioTranslate = {
    setLang,
    getLang: () => currentLang,
    applyCurrentLang: () => applyTranslation(currentLang, false)
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();
