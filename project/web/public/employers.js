(() => {
  'use strict';

  const params = new URLSearchParams(location.search);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } }
  };
  const pickLang = () => {
    const q = params.get('lang');
    if (q === 'en' || q === 'de') return q;
    const saved = store.get('cp-lang');
    if (saved === 'en' || saved === 'de') return saved;
    return /^de\b/i.test(navigator.language || '') ? 'de' : 'en';
  };

  const state = { lang: pickLang() };
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const t = () => EMP_COPY[state.lang];

  const lists = {
    rpScores: c => c.rpScores.map(([k, v]) => {
      const d = el('div', 'rp-row');
      d.append(el('span', null, k), el('strong', null, v));
      return d;
    }),
    stats: c => c.stats.map(([num, text, src]) => {
      const d = el('div', 'stat');
      d.append(el('div', 'stat-num', num), el('p', null, text), el('p', 'stat-src', src));
      return d;
    }),
    steps: c => c.steps.map(([title, body], i) => {
      const d = el('div', 'card step');
      d.append(el('div', 'step-n', String(i + 1)), el('h3', 'h3', title), el('p', 'muted', body));
      return d;
    }),
    roles: () => EMP_ROLES.map(r => el('span', 'chip', r)),
    cmpHead: c => [el('th'), ...c.cmpCols.map((h, i) => el('th', i === 0 ? 'cp' : null, h))],
    cmpRows: c => c.cmpRows.map(row => {
      const tr = el('tr');
      row.forEach((v, i) => tr.append(el('td', i === 0 ? 'crit' : i === 1 ? 'cp' : null, v)));
      return tr;
    }),
    priceList: c => c.priceList.map(item => {
      const li = el('li');
      li.append(el('span', 'tick', '✓'), el('span', null, item));
      return li;
    }),
    trust: c => c.trust.map(([head, body]) => {
      const li = el('li', 'card');
      li.append(el('strong', 'display', head), ' ', body);
      return li;
    }),
    faq: c => c.faq.map(([q, a]) => {
      const d = el('details');
      const s = el('summary');
      s.append(el('span', null, q), el('span', 'plus', '+'));
      s.lastChild.setAttribute('aria-hidden', 'true');
      d.append(s, el('p', 'muted pre', a));
      return d;
    })
  };

  const form = $('.form');

  // Free / personal mailbox providers. Keep in sync with lib/work-email.js (a test checks this).
  const FREE_EMAIL_DOMAINS = [
    'gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.de', 'ymail.com', 'rocketmail.com',
    'hotmail.com', 'hotmail.de', 'outlook.com', 'outlook.de', 'live.com', 'live.de', 'msn.com',
    'icloud.com', 'me.com', 'mac.com', 'aol.com', 'aol.de', 'aim.com', 'mail.com',
    'gmx.de', 'gmx.net', 'gmx.at', 'gmx.ch', 'gmx.com', 'gmx.eu', 'web.de', 't-online.de',
    'freenet.de', 'arcor.de', 'online.de', 'mail.de', 'email.de', '1und1.de', 'vodafone.de', 'kabelmail.de',
    'posteo.de', 'posteo.net', 'mailbox.org', 'proton.me', 'protonmail.com', 'protonmail.ch', 'pm.me',
    'tutanota.com', 'tutanota.de', 'tuta.io', 'tuta.com', 'bluewin.ch', 'yandex.com', 'mail.ru',
    'zoho.com', 'fastmail.com', 'hey.com'
  ];
  const isFreeEmail = v => FREE_EMAIL_DOMAINS.includes(String(v).trim().split('@').pop().toLowerCase());

  // Shows the browser's own validation bubble with our message for personal addresses.
  function checkWorkEmail(input) {
    const c = t();
    input.setCustomValidity(input.value.includes('@') && isFreeEmail(input.value) ? c.errWorkEmail : '');
  }

  function renderFields(c) {
    const box = $('[data-fields]', form);
    const prev = Object.fromEntries($$('input', box).map(i => [i.name, i.value]));
    box.replaceChildren(...c.fields.map((f, i) => {
      const label = el('label', i < 2 ? 'field' : 'field field-wide');
      const input = el('input', 'input');
      input.type = f.type; input.name = f.name; input.placeholder = f.ph;
      input.required = !!f.req; input.maxLength = f.type === 'email' ? 254 : 120;
      input.autocomplete = { firstName: 'given-name', lastName: 'family-name', email: 'email', company: 'organization' }[f.name] || 'off';
      if (prev[f.name]) input.value = prev[f.name];
      if (f.name === 'email') {
        input.addEventListener('input', () => checkWorkEmail(input));
        checkWorkEmail(input);
      }
      label.append(el('span', 'field-label', f.label), input);
      return label;
    }));
  }

  function render() {
    const c = t();
    document.documentElement.lang = state.lang;
    document.title = c.title;
    // One canonical URL per language, so Google indexes the EN and DE versions separately.
    const canonical = document.querySelector('link[rel=canonical]');
    if (canonical) canonical.href = 'https://www.changepath.ai/' + (state.lang === 'de' ? '?lang=de' : '');
    $$('[data-t]').forEach(n => { n.textContent = c[n.dataset.t] ?? ''; });
    $$('[data-list]').forEach(n => n.replaceChildren(...lists[n.dataset.list](c)));
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
    $('[data-talent]').href = '/talent?lang=' + state.lang;
    renderFields(c);
  }

  // --- Form ----------------------------------------------------------------

  function setError(msg) {
    const box = $('.form-error', form);
    box.textContent = msg || '';
    box.hidden = !msg;
  }

  async function submit() {
    setError('');
    if (form.elements.email) checkWorkEmail(form.elements.email);
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    const c = t();
    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    let res;
    try {
      res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audience: 'employers', lang: state.lang,
          firstName: data.firstName, lastName: data.lastName, email: data.email,
          company: data.company, role: data.role,
          consent: data.consent === 'on', website: data.website
        })
      });
    } catch {
      btn.disabled = false;
      return setError(c.errNetwork);
    }
    btn.disabled = false;
    if (!res.ok) {
      let msg = c.errGeneric;
      try {
        const err = (await res.json()).error;
        if (err === 'invalid_email') msg = c.errEmail;
        if (err === 'personal_email') msg = c.errWorkEmail;
      } catch { /* non-JSON */ }
      return setError(msg);
    }
    form.hidden = true;
    $('.done').hidden = false;
  }

  form.addEventListener('submit', e => { e.preventDefault(); submit(); });

  // "Scope the role with us" prefills the role field when it's empty.
  $('[data-scope]').addEventListener('click', () => {
    const role = form.elements.role;
    if (role && !role.value) role.value = t().scopeRole;
  });

  $$('[data-lang]').forEach(b => b.addEventListener('click', () => {
    state.lang = b.dataset.lang;
    store.set('cp-lang', state.lang);
    const url = new URL(location.href);
    url.searchParams.set('lang', state.lang);
    url.searchParams.delete('for');
    history.replaceState(null, '', url);
    render();
  }));

  render();
})();
