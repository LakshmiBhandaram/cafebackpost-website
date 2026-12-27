// =========================================================
// SITE SCRIPTS — small, independent features.
// Add new features as new blocks below.
// =========================================================

// ---- Business info: edit here, used by the "open now" badge ----
const HOURS = { open: 10, close: 23 };      // 10 AM to 11 PM, all days
const TIMEZONE = 'Asia/Kolkata';

// ---- Feature: hamburger menu on small screens ----
{
  const btn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('drawer');
  const setOpen = open => {
    drawer.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn?.addEventListener('click', () => setOpen(drawer.hidden));
  drawer?.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
}

// ---- Feature: highlight the section you're reading in the top nav ----
{
  const links = [...document.querySelectorAll('.nav-left a')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const spy = new IntersectionObserver(entries => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));
}

// ---- Feature: menu (data in js/menu.js) ----
{
  const M = window.MENU;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const temps = { hot: '<i class="dot hot" title="Hot"></i>', iced: '<i class="dot iced" title="Iced"></i>' };
  const prices = (p, sizes) => {
    const list = Array.isArray(p) ? p : [p];
    return list.map((v, i) => `<span class="price">₹${esc(v)}${sizes && list.length > 1 ? `<small>${i ? 'Large' : 'Regular'}</small>` : ''}</span>`).join('');
  };
  const item = (it, sizes) => `
    <article class="item">
      <h3>${esc(it.name)}
        ${it.temp === 'both' ? temps.hot + temps.iced : temps[it.temp] || ''}
        ${(it.tags || []).map(t => `<span class="tag ${esc(t)}">${t === 'spicy' ? 'Spicy' : 'Sweet'}</span>`).join(' ')}
        ${it.options ? `<span class="opt">${esc(it.options)}</span>` : ''}
      </h3>
      <div class="prices">${prices(it.price, sizes)}</div>
      <p class="desc">${esc(it.desc)}</p>
      ${it.vegan || it.syrup || it.addon ? `<div class="custom">
        ${it.vegan ? `<span><b class="b-vegan">VEGAN</b>${esc(it.vegan)}</span>` : ''}
        ${it.syrup ? `<span><b class="b-syrup">SYRUP</b>${esc(it.syrup)}</span>` : ''}
        ${it.addon ? `<span><b class="b-addon">ADD-ON</b>${esc(it.addon)}</span>` : ''}
      </div>` : ''}
    </article>`;

  if (M) {
    document.getElementById('bev-list').innerHTML = M.beverages.map(it => item(it, true)).join('');
    const colours = ['b-vegan', 'b-syrup', 'b-addon'];
    document.getElementById('extras').innerHTML = M.extras.map((g, i) => `
      <section><h3 class="${colours[i % 3]}">${esc(g.title)}</h3>
        ${g.items.map(([n, p]) => `<p><span>${esc(n)}</span>₹${esc(p)}</p>`).join('')}
      </section>`).join('');
    document.getElementById('food-list').innerHTML = M.food.map(g => `
      <div class="food-group"><h3 class="group">${esc(g.group)}</h3>
        <div class="menu-list">${g.items.map(it => item(it, false)).join('')}</div>
      </div>`).join('');
  }

  // Tabs
  const tabs = [...document.querySelectorAll('.tabs [role=tab]')];
  const show = tab => tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        show(next); next.focus();
      }
    });
  });
}

// ---- Feature: "Open now / Closed" badge ----
{
  const badge = document.getElementById('open-badge');
  if (badge) {
    const hour = Number(new Intl.DateTimeFormat('en-GB', {
      hour: 'numeric', hour12: false, timeZone: TIMEZONE
    }).format(new Date()));
    // Special one-day hours, e.g. New Year's Eve (date in Bengaluru time: close hour, label)
    const SPECIAL = { '2026-12-31': { close: 24, label: 'midnight' } };
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE }).format(new Date());
    const special = SPECIAL[today];
    const close = special ? special.close : HOURS.close;
    const isOpen = hour >= HOURS.open && hour < close;
    badge.textContent = isOpen ? `Open now · until ${special ? special.label : '11 PM'}` : 'Closed now · opens at 10 AM';
    badge.classList.add(isOpen ? 'is-open' : 'is-closed');
  }
}

// ---- Feature: Google reviews (data in js/reviews.js) ----
{
  const data = window.REVIEWS || { reviews: [] };
  const list = document.getElementById('review-list');
  const empty = document.getElementById('review-empty');
  const score = document.getElementById('review-score');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stars = n => `<span class="stars-frac" aria-label="${esc(n)} out of 5">★★★★★<span style="width:${(Number(n) / 5) * 100}%">★★★★★</span></span>`;

  if (data.rating) {
    score.hidden = false;
    score.innerHTML = `${stars(data.rating)} ${esc(data.rating)} on Google${data.count ? ' · ' + esc(data.count) + ' reviews' : ''}`;
  }
  const top = (data.reviews || []).slice(0, 10);
  if (top.length && list) {
    empty.hidden = true;
    list.innerHTML = top.map(r => `
      <article class="review">
        ${stars(r.stars)}
        <p>${esc(r.text)}</p>
        <p><span class="who">${esc(r.name)}</span> <span class="when">· ${esc(r.when)}</span></p>
      </article>`).join('');
  }
}

// ---- Feature: gallery previous / next buttons ----
{
  const strip = document.getElementById('strip');
  const move = dir => {
    const card = strip.querySelector('figure');
    strip.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' });
  };
  document.getElementById('prev')?.addEventListener('click', () => move(-1));
  document.getElementById('next')?.addEventListener('click', () => move(1));
  strip?.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  });
}

// ---- Feature: current year in footer ----
{
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

// ---- Feature: time-limited content (banner, special hours) disappears by itself ----
{
  const now = Date.now();
  document.querySelectorAll('[data-ends]').forEach(el => {
    if (now >= Date.parse(el.dataset.ends)) el.remove();
    else if (el.id === 'event-banner') el.closest('.cover')?.classList.add('has-event');
  });
}
