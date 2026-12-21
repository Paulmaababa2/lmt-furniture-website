(function () {
  const PHONE = '918744943881';
  const EMAIL = 'lmt.furnituregroups@gmail.com';
  const KEY = 'lmt_enquiry_v1';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const byId = id => PRODUCTS.find(p => p.id === id);
  const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || '';

  /* ---------- Enquiry list ---------- */
  let list = [];
  try { list = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { list = []; }
  const save = () => { localStorage.setItem(KEY, JSON.stringify(list)); renderList(); };

  function add(id, qty = 1) {
    const it = list.find(i => i.id === id);
    if (it) it.qty += qty; else list.push({ id, qty });
    save();
    toast(byId(id).name + ' added to your enquiry list');
  }

  function renderList() {
    const total = list.reduce((a, b) => a + b.qty, 0);
    $$('.cart-count').forEach(el => el.textContent = total);
    const box = $('#drawerItems');
    if (!box) return;
    if (!list.length) {
      box.innerHTML = '<p class="empty">Your enquiry list is empty.<br>Add chairs from the catalogue and send them to us in one message.</p>';
      return;
    }
    box.innerHTML = list.map(i => {
      const p = byId(i.id);
      return `<div class="line-item">
        <img src="${p.thumb}" alt="${p.name}" loading="lazy">
        <div><b>${p.name}</b><small>${p.id} · ${catName(p.cat)}</small><br>
          <button class="remove" data-remove="${p.id}">Remove</button></div>
        <div class="qty" aria-label="Quantity for ${p.name}">
          <button type="button" data-dec="${p.id}" aria-label="Decrease">−</button>
          <input type="number" min="1" value="${i.qty}" data-qty="${p.id}" aria-label="Quantity">
          <button type="button" data-inc="${p.id}" aria-label="Increase">+</button>
        </div></div>`;
    }).join('');
  }

  function enquiryText() {
    const name = ($('#eqName') || {}).value || '';
    const org = ($('#eqOrg') || {}).value || '';
    const city = ($('#eqCity') || {}).value || '';
    const phone = ($('#eqPhone') || {}).value || '';
    let t = 'Hello LMT Furniture, I would like a quotation for the following:\n\n';
    list.forEach((i, n) => { const p = byId(i.id); t += `${n + 1}. ${p.name} (${p.id}) – Qty ${i.qty}\n`; });
    t += '\n';
    if (name) t += 'Name: ' + name + '\n';
    if (org) t += 'Company: ' + org + '\n';
    if (city) t += 'Delivery city: ' + city + '\n';
    if (phone) t += 'Phone: ' + phone + '\n';
    return t;
  }

  const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const mail = (subj, body) => `mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;

  /* ---------- Drawer ---------- */
  const drawer = $('#drawer'), overlay = $('#overlay');
  function openDrawer() { drawer.classList.add('open'); overlay.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); $('.x', drawer).focus(); }
  function closeAll() { drawer.classList.remove('open'); overlay.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); closeModal(); }
  $$('[data-open-list]').forEach(b => b.addEventListener('click', openDrawer));
  overlay.addEventListener('click', closeAll);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  $('#drawerClose').addEventListener('click', closeAll);

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-add],[data-remove],[data-inc],[data-dec],[data-view]');
    if (!t) return;
    if (t.dataset.add) add(t.dataset.add, parseInt(t.dataset.qty || '1', 10));
    if (t.dataset.remove) { list = list.filter(i => i.id !== t.dataset.remove); save(); }
    if (t.dataset.inc) { list.find(i => i.id === t.dataset.inc).qty++; save(); }
    if (t.dataset.dec) { const it = list.find(i => i.id === t.dataset.dec); it.qty = Math.max(1, it.qty - 1); save(); }
    if (t.dataset.view) openModal(t.dataset.view);
  });
  document.addEventListener('change', e => {
    if (e.target.dataset.qty) { const it = list.find(i => i.id === e.target.dataset.qty); it.qty = Math.max(1, parseInt(e.target.value, 10) || 1); save(); }
  });

  $('#sendWa').addEventListener('click', () => {
    if (!list.length) return toast('Please add at least one item first');
    window.open(wa(enquiryText()), '_blank', 'noopener');
  });
  $('#sendMail').addEventListener('click', () => {
    if (!list.length) return toast('Please add at least one item first');
    location.href = mail('Quotation request – LMT Furniture', enquiryText());
  });

  /* ---------- Product modal ---------- */
  const modal = $('#modal');
  function openModal(id) {
    const p = byId(id);
    $('#mImg').src = p.img; $('#mImg').alt = p.name;
    $('#mCat').textContent = catName(p.cat);
    $('#mName').textContent = p.name;
    $('#mRef').textContent = p.id;
    $('#mFinish').textContent = p.finish;
    $('#mQty').value = 1;
    ['#mSample','#mSampleT'].forEach(s => { const e=$(s); if (e) e.hidden = !p.sample; });
    $('#mAdd').onclick = () => { add(p.id, Math.max(1, parseInt($('#mQty').value, 10) || 1)); };
    $('#mWa').href = wa(`Hello LMT Furniture, I am interested in ${p.name} (${p.id}). Please share price, finishes and delivery time.`);
    modal.classList.add('open'); overlay.classList.add('open');
    $('.x', modal).focus();
  }
  function closeModal() { if (modal) modal.classList.remove('open'); if (!drawer.classList.contains('open')) overlay.classList.remove('open'); }
  if (modal) { $('.x', modal).addEventListener('click', closeModal); modal.addEventListener('click', e => { if (e.target === modal) closeModal(); }); }

  /* ---------- Cards ---------- */
  window.cardHTML = p => `<article class="card" data-cat="${p.cat}">
      <button class="ph" data-view="${p.id}" aria-label="View ${p.name}">
        <img src="${p.thumb}" alt="${p.name}, ${p.finish}" loading="lazy" width="520" height="650">
        <span class="ref">${p.id}</span>${p.sample?'<span class="newbadge">New</span>':''}
      </button>
      <div class="body">
        <span class="tag">${catName(p.cat)}</span>
        <h3>${p.name}</h3>
        <p>${p.finish}</p>
        <div class="row">
          <button class="btn btn--sm" data-add="${p.id}">+ Add to list</button>
          <button class="btn btn--sm btn--line" data-view="${p.id}">Details</button>
        </div>
      </div></article>`;

  /* ---------- Contract form ---------- */
  const cf = $('#contractForm');
  if (cf) {
    const build = () => {
      const f = new FormData(cf);
      let t = 'Hello LMT Furniture, contract / bulk order enquiry:\n\n';
      [['name', 'Name'], ['company', 'Organisation'], ['phone', 'Phone'], ['email', 'Email'], ['type', 'Project type'], ['qty', 'Approx. quantity'], ['city', 'Delivery city'], ['timeline', 'Required by'], ['notes', 'Details']]
        .forEach(([k, l]) => { const v = (f.get(k) || '').toString().trim(); if (v) t += `${l}: ${v}\n`; });
      return t;
    };
    const ok = () => { if (!cf.reportValidity()) return false; return true; };
    $('#cfWa').addEventListener('click', () => { if (ok()) window.open(wa(build()), '_blank', 'noopener'); });
    $('#cfMail').addEventListener('click', () => { if (ok()) location.href = mail('Contract enquiry – LMT Furniture', build()); });
  }

  /* ---------- Misc ---------- */
  const mb = $('.menu-btn');
  if (mb) mb.addEventListener('click', () => { const n = $('.nav'); const o = n.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  $$('.nav a').forEach(a => a.addEventListener('click', () => $('.nav').classList.remove('open')));

  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2200); }
  $$('.year').forEach(y => y.textContent = new Date().getFullYear());

  renderList();
})();
