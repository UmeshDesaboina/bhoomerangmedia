(function () {
  const PHONE = '918096562345';
  const plans = [
    { name: 'Starter', months: 3, price: '40,000', free: 15 },
    { name: 'Growth', months: 6, price: '40,000', free: 45, tag: 'Most popular', hot: true },
    { name: 'Best value', months: 12, price: '35,000', free: 45, tag: 'Save more' }
  ];
  const wa = t => 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(t);

  const css = `
  .bm-offers{margin:auto;padding:0;width:min(1040px,calc(100% - 20px));max-width:none;max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);border:1px solid rgba(255,138,0,.45);border-radius:20px;background:radial-gradient(circle at 80% 0,#3a1c00,#0a0a0a 55%);color:#fff;font-family:Poppins,sans-serif;overflow:hidden}
  .bm-offers[open]{display:flex;flex-direction:column}
  .bm-offers::backdrop{background:rgba(0,0,0,.82)}
  .bm-scroll{overflow-y:auto;overscroll-behavior:contain;padding:24px clamp(14px,3vw,32px);text-align:center;min-height:0}
  .bm-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border-radius:50%;background:#ff8a00;color:#000;border:0;font-size:28px;line-height:1;cursor:pointer;z-index:2}
  .bm-offers h2{margin:0;padding:0 40px;font-size:clamp(1.5rem,4vw,2.4rem);font-weight:700;line-height:1.2}
  .bm-offers h2 span{color:#ff8a00}
  .bm-limit{display:inline-block;margin:12px 0 26px;padding:6px 16px;border:1px solid #ff8a00;border-radius:50px;font-size:.85rem;font-weight:600}
  .bm-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:stretch}
  .bm-plan{position:relative;display:flex;flex-direction:column;background:#fff;color:#111;border-radius:16px;padding:22px 16px 16px}
  .bm-plan.hot{background:#140d05;color:#fff;border:2px solid #ff8a00}
  .bm-tag{position:absolute;top:-11px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#ff8a00;color:#000;border-radius:50px;padding:2px 14px;font-size:.75rem;font-weight:700}
  .bm-plan h3{margin:0;font-size:1.5rem;font-weight:700}
  .bm-price{margin:8px 0;font-size:2rem;font-weight:700}
  .bm-price small{font-size:.85rem;font-weight:400}
  .bm-free{background:#ff8a00;color:#000;border-radius:12px;padding:8px;font-size:1.15rem;font-weight:700}
  .bm-plan ul{list-style:none;margin:12px 0;padding:0;text-align:left;font-size:.9rem}
  .bm-plan li{padding:7px 0;border-bottom:1px solid rgba(128,128,128,.25)}
  .bm-plan li::before{content:'✓';color:#ff8a00;font-weight:700;margin-right:8px}
  .bm-cta{margin-top:auto;display:block;padding:12px;border-radius:10px;border:1px solid #ff8a00;background:#ff8a00;color:#000;font-weight:600;text-decoration:none}
  .bm-foot{margin:18px 0 0;font-size:.85rem}
  .bm-foot a{color:#ff8a00;text-decoration:underline}
  .bm-pill{pointer-events:auto;margin:0 10px 0 auto;padding:9px 16px;border-radius:50px;border:0;background:#ff8a00;color:#000;font:600 .9rem Poppins,sans-serif;cursor:pointer}
  @media (max-width:760px){.bm-grid{grid-template-columns:1fr;max-width:420px;margin:0 auto;gap:22px}}
  .bm-common{display:none}
  @media (min-width:761px) and (max-height:760px){
    .bm-scroll{padding-top:14px;padding-bottom:10px}
    .bm-limit{margin:6px 0 18px}
    .bm-plan{padding:16px 14px 12px}
    .bm-price{margin:2px 0;font-size:1.7rem}
    .bm-plan ul{margin:6px 0}
    .bm-plan li{padding:3px 0}
    .bm-cta{padding:8px}
    .bm-foot{margin-top:8px}
  }
  @media (max-width:760px),(max-height:500px){
    .bm-scroll{padding:14px 10px 10px}
    .bm-x{top:6px;right:6px;width:40px;height:40px}
    .bm-offers h2{font-size:1.15rem;padding:0 38px}
    .bm-limit{margin:6px 0 16px;padding:3px 10px;font-size:.72rem}
    .bm-grid{gap:16px}
    .bm-plan{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:4px 8px;padding:12px 10px 9px;text-align:left}
    .bm-plan>div:not(.bm-free):not(.bm-price){grid-column:1;font-size:.7rem}
    .bm-plan h3{grid-column:1;grid-row:2;font-size:1rem}
    .bm-plan>.bm-price{grid-column:2;grid-row:1/3;text-align:right;margin:0;font-size:1.4rem}
    .bm-price small{font-size:.7rem}
    .bm-free{padding:7px 4px;font-size:.85rem;text-align:center}
    .bm-cta{margin:0;padding:8px 4px;font-size:.8rem;text-align:center}
    .bm-plan ul{display:none}
    .bm-common{display:block;margin:8px 0 0;font-size:.74rem}
    .bm-foot{margin-top:6px;font-size:.72rem}
  }
  @media (max-width:760px) and (max-height:620px){
    .bm-scroll{padding-top:10px}
    .bm-offers h2{font-size:1rem}
    .bm-limit{margin:4px 0 14px;font-size:.66rem}
    .bm-grid{gap:14px}
    .bm-plan{padding:9px 8px 6px;gap:3px 8px}
    .bm-plan>div:not(.bm-free):not(.bm-price){display:none}
    .bm-plan h3{grid-row:1;font-size:.9rem}
    .bm-plan>.bm-price{grid-row:1;font-size:1.15rem}
    .bm-free,.bm-cta{padding:6px 2px;font-size:.74rem}
    .bm-common{margin-top:6px;font-size:.66rem}
    .bm-foot{display:none}
  }
  @media (orientation:landscape) and (max-height:500px){
    .bm-grid{grid-template-columns:repeat(3,minmax(0,1fr));max-width:none;gap:8px}
    .bm-plan{display:flex;flex-direction:column;align-items:stretch;text-align:center}
    .bm-plan>.bm-price{text-align:center}
  }`;
  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');

  const cards = plans.map(p => `
    <article class="bm-plan${p.hot ? ' hot' : ''}">
      ${p.tag ? `<span class="bm-tag">${p.tag}</span>` : ''}
      <div>${p.name}</div>
      <h3>${p.months} months plan</h3>
      <div class="bm-price">₹${p.price}<small>/month</small></div>
      <div class="bm-free">+ ${p.free} days free</div>
      <ul><li>Free commercial shoot</li><li>SEO + SMM</li><li>2 shoots per month</li></ul>
      <a class="bm-cta" target="_blank" rel="noopener" href="${wa(`Hi Bhoomerang Media! I'm interested in the ${p.months} months plan (₹${p.price}/month).`)}">Grow for ${p.months} months</a>
    </article>`).join('');

  const dlg = document.createElement('dialog');
  dlg.className = 'bm-offers';
  dlg.setAttribute('aria-labelledby', 'bm-offers-title');
  dlg.innerHTML = `
    <button type="button" class="bm-x" aria-label="Close offers">×</button>
    <div class="bm-scroll">
      <h2 id="bm-offers-title">Simple pricing. <span>Serious growth.</span></h2>
      <div class="bm-limit">🔥 Limited offer: only the first 10 businesses</div>
      <div class="bm-grid">${cards}</div>
      <p class="bm-common">All plans: free commercial shoot, SEO + SMM, 2 shoots a month.</p>
      <p class="bm-foot">Ready to make your brand go BHOOM? <a target="_blank" rel="noopener" href="${wa("Hi Bhoomerang Media! I'd like to know about your offers.")}">Let’s build your impact</a> · <a target="_blank" href="images/offers-poster.jpg">View poster</a></p>
    </div>`;
  document.body.appendChild(dlg);

  function open() {
    if (dlg.open) return;
    if (window.BhoomerangHeader) window.BhoomerangHeader.close();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    dlg.querySelector('.bm-scroll').scrollTop = 0;
  }
  dlg.querySelector('.bm-x').addEventListener('click', () => dlg.close ? dlg.close() : dlg.removeAttribute('open'));
  dlg.addEventListener('click', e => { if (e.target === dlg && dlg.close) dlg.close(); });
  // Stop the page's slide-on-scroll handler from blocking scrolling inside the popup.
  dlg.addEventListener('wheel', e => e.stopPropagation(), { passive: true });

  // Capture phase, so the home page's "#" link handler does not take these clicks.
  document.addEventListener('click', e => {
    if (e.target.closest('[data-offers]')) { e.preventDefault(); e.stopPropagation(); open(); }
  }, true);

  function addPill() {
    const burger = document.getElementById('hamburger-btn');
    if (!burger || document.querySelector('.bm-pill')) return;
    burger.insertAdjacentHTML('beforebegin', '<button type="button" class="bm-pill" data-offers>Offers</button>');
  }
  document.addEventListener('site-header:ready', addPill);
  addPill();
  window.addEventListener('hashchange', () => { if (location.hash === '#offers') open(); });
  open();
})();
