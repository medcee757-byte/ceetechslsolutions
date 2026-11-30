import { $, esc, load, img } from './lib.js';

const body = document.body;
const page = body.dataset.page;
const here = location.pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
const main = $('#main');

const short = (s) => s.short || s.name.replace(/ (Solutions|Services)$/, '');
const colour = (id) => `--c:var(--${esc(id)},var(--ict))`;
const btn = (l, cls = 'btn-primary') => `<a class="btn ${cls}" href="${esc(l.href)}">${esc(l.label)}</a>`;
const list = (a) => `<ul class="offer-list">${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

/* ---------- shared pieces ---------- */
function renderHeader(site) {
  const active = (h) => (page === 'service' ? h === '/services' : h === '/' ? here === '/' : here.startsWith(h));
  const links = site.nav
    .map((n) => `<a href="${esc(n.href)}"${active(n.href) ? ' aria-current="page"' : ''}${n.cta ? ' class="cta"' : ''}>${esc(n.label)}</a>`)
    .join('');
  $('#site-header').innerHTML = `<div class="bar wrap">
    <a class="logo" href="/">${esc(site.name).replace('Tech', '<b>Tech</b>')}</a>
    <nav id="nav" aria-label="Main">${links}</nav>
    <div class="tools">
      <button class="icon-btn" id="theme" type="button" aria-label="Switch light or dark mode">◐</button>
      <button class="icon-btn" id="menu" type="button" aria-label="Menu" aria-expanded="false">☰</button>
    </div></div>`;
  $('#menu').addEventListener('click', (e) => {
    const open = $('#nav').classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', open);
  });
  $('#theme').addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('ceetech-theme', next); } catch (e) {}
  });
}

const socialLinks = (site) =>
  `<div class="social">${site.social.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.name)}">${esc(s.name)}</a>`).join('')}</div>`;

function renderFooter(site, services) {
  $('#site-footer').innerHTML = `<div class="wrap"><div class="cols">
    <div><strong>${esc(site.name)}</strong>${esc(site.tagline)}<br>${esc(site.address)}</div>
    <div><strong>Services</strong>${services.services.map((s) => `<a href="/service/${esc(s.id)}">${esc(s.name)}</a>`).join('')}</div>
    <div><strong>Company</strong>${site.company.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join('')}</div>
    <div><strong>Follow us</strong>${socialLinks(site)}</div>
    </div><div class="copy">© ${new Date().getFullYear()} ${esc(site.name)}</div></div>`;
}

const serviceCard = (s) => `<article class="service" style="${colour(s.id)}">
  ${s.image ? `<img class="service-thumb" src="${img(s.image)}" alt="" loading="lazy">` : ''}
  <h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p>
  <ul>${s.offers.slice(0, 3).map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
  <div class="actions"><a class="btn btn-dark" href="/service/${esc(s.id)}">View details</a>
  <a class="btn btn-outline" href="/quote?svc=${esc(s.id)}">Request quote</a></div></article>`;

const thumb = (p) =>
  p.image
    ? `<img class="thumb" src="${img(p.image)}" alt="${esc(p.title)}" loading="lazy">`
    : `<div class="thumb empty" aria-hidden="true">Photo coming soon</div>`;

const projectCard = (p, services) => {
  const svc = services.find((s) => s.id === p.category);
  return `<button class="project" type="button" data-project="${esc(p.id)}" data-cat="${esc(p.category)}" style="${colour(p.category)}">
    ${thumb(p)}<span class="body"><span class="tag">${esc(svc ? short(svc) : p.category)}</span>
    <h3>${esc(p.title)}</h3><span>${esc(p.description)}</span></span></button>`;
};

// Click a project to open its details
function wireProjects(projects, services) {
  const dlg = document.createElement('dialog');
  body.append(dlg);
  main.addEventListener('click', (e) => {
    const b = e.target.closest('[data-project]');
    if (!b) return;
    const p = projects.find((x) => x.id === b.dataset.project);
    const svc = services.find((s) => s.id === p.category);
    dlg.style.cssText = colour(p.category);
    dlg.innerHTML = `${thumb(p)}<div class="body"><span class="tag">${esc(svc ? short(svc) : p.category)}</span>
      <h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
      <div class="btn-row"><a class="btn btn-primary" href="/quote?svc=${esc(p.category)}">Request something similar</a>
      <button class="btn btn-outline" type="button" data-close>Close</button></div></div>`;
    dlg.showModal();
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
}

/* ---------- pages ---------- */
const pages = {
  home({ home, services, portfolio }) {
    const h = home.hero;
    const featured = portfolio.projects.filter((p) => p.featured);
    wireProjects(portfolio.projects, services.services);
    return `<section class="hero">${h.image ? `<img class="hero-photo" src="${img(h.image)}" alt="">` : ''}
      <div class="overprint" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="wrap"><h1>${esc(h.title)}</h1><p>${esc(h.text)}</p>
      <div class="btn-row">${btn(h.primary)}${btn(h.secondary, 'btn-outline')}</div></div></section>
    <section><div class="wrap"><h2>${esc(home.servicesTitle)}</h2>
      <div class="grid">${services.services.map(serviceCard).join('')}</div></div></section>
    <section class="band"><div class="wrap split${home.about.image ? ' has-img' : ''}"><div>
      <h2>${esc(home.about.title)}</h2><p class="lead">${esc(home.about.text)}</p>
      <a class="link-arrow" href="${esc(home.about.cta.href)}">${esc(home.about.cta.label)}</a></div>
      ${home.about.image ? `<img src="${img(home.about.image)}" alt="" loading="lazy">` : ''}</div></section>
    <section><div class="wrap"><h2>${esc(home.featuredTitle)}</h2>
      <div class="grid">${featured.map((p) => projectCard(p, services.services)).join('')}</div>
      <p style="margin-top:1.5rem"><a class="link-arrow" href="${esc(home.featuredLink.href)}">${esc(home.featuredLink.label)}</a></p></div></section>
    <section class="band"><div class="wrap"><h2>${esc(home.why.title)}</h2>
      <div class="why">${home.why.items.map((i) => `<div><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></div>`).join('')}</div>
      ${btn(home.why.cta)}</div></section>
    <section><div class="wrap"><h2>${esc(home.follow.title)}</h2><p>${esc(home.follow.text)}</p>${socialLinks(home.site)}</div></section>`;
  },

  services({ services }) {
    return `<section><div class="wrap"><h1>Services</h1><p class="lead">${esc(services.intro)}</p>
      <div class="grid" style="margin-top:2rem">${services.services.map(serviceCard).join('')}</div></div></section>`;
  },

  service({ services, portfolio }) {
    const s = services.services.find((x) => x.id === body.dataset.service);
    if (!s) return `<section><div class="wrap"><h1>Service not found</h1><p><a href="/services">See all services</a></p></div></section>`;
    const related = portfolio.projects.filter((p) => p.category === s.id);
    wireProjects(portfolio.projects, services.services);
    return `<section class="page-head" style="${colour(s.id)}"><div class="wrap">
      <p class="crumbs"><a href="/services">Services</a> / ${esc(s.name)}</p>
      <h1>${esc(s.name)}</h1><p class="lead">${esc(s.summary)}</p></div></section>
    <section><div class="wrap"><h2>What we offer</h2>${list(s.offers)}
      ${btn({ label: `Request ${short(s)} Quote`, href: `/quote?svc=${s.id}` })}</div></section>
    <section class="band"><div class="wrap"><h2>Common questions</h2>
      ${services.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div></section>
    ${related.length ? `<section><div class="wrap"><h2>Related projects</h2><div class="grid">${related.map((p) => projectCard(p, services.services)).join('')}</div></div></section>` : ''}`;
  },

  portfolio({ portfolio, services }) {
    const cats = services.services;
    main.addEventListener('click', (e) => {
      const c = e.target.closest('[data-filter]');
      if (!c) return;
      document.querySelectorAll('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', x === c));
      document.querySelectorAll('.project').forEach((p) => (p.parentElement.hidden = c.dataset.filter !== 'all' && p.dataset.cat !== c.dataset.filter));
    });
    wireProjects(portfolio.projects, cats);
    return `<section><div class="wrap"><h1>Portfolio</h1><p class="lead">${esc(portfolio.intro)}</p>
      <div class="filters" role="group" aria-label="Filter projects">
        <button class="chip" type="button" data-filter="all" aria-pressed="true">All</button>
        ${cats.map((s) => `<button class="chip" type="button" data-filter="${esc(s.id)}" aria-pressed="false">${esc(short(s))}</button>`).join('')}</div>
      <div class="grid">${portfolio.projects.map((p) => `<div>${projectCard(p, cats)}</div>`).join('')}</div></div></section>`;
  },

  about({ about }) {
    return `<section><div class="wrap split${about.image ? ' has-img' : ''}"><div><h1>About Us</h1><p class="lead">${esc(about.intro)}</p></div>
      ${about.image ? `<img src="${img(about.image)}" alt="" loading="lazy">` : ''}</div></section>
    <section class="band"><div class="wrap grid">
      <div><h2>Mission</h2><p>${esc(about.mission)}</p></div>
      <div><h2>Vision</h2><p>${esc(about.vision)}</p></div></div></section>
    <section><div class="wrap"><h2>Values</h2><ul class="values">${about.values.map((v) => `<li>${esc(v)}</li>`).join('')}</ul></div></section>`;
  },

  contact({ site }) {
    const wa = `https://wa.me/${site.whatsapp}`;
    return `<section><div class="wrap"><h1>Contact</h1><p class="lead">Call, WhatsApp, email or send a quote request. We reply as soon as we can.</p>
      <div class="contact-grid" style="margin:2rem 0">
        <div><h3>Telephone and WhatsApp</h3><a href="tel:${esc(site.phone)}">${esc(site.phone)}</a></div>
        <div><h3>Email</h3><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></div>
        <div><h3>Location</h3><p>${esc(site.address)}</p></div></div>
      <div class="btn-row">${btn({ label: 'Request a Quote', href: '/quote' })}${btn({ label: 'Chat on WhatsApp', href: wa }, 'btn-dark')}</div>
      <h2 style="margin-top:2.5rem">Social media</h2>${socialLinks(site)}</div></section>`;
  },

  privacy({ privacy }) {
    return `<section><div class="wrap"><h1>Privacy Policy</h1>
      ${privacy.sections.map((s) => `<h3 style="margin-top:1.5rem">${esc(s.title)}</h3><p>${esc(s.text)}</p>`).join('')}</div></section>`;
  },
};

/* ---------- start ---------- */
const needs = {
  home: ['home', 'services', 'portfolio'], services: ['services'], service: ['services', 'portfolio'],
  portfolio: ['portfolio', 'services'], about: ['about'], contact: [], privacy: ['privacy'], quote: ['quote', 'services'],
};

(async () => {
  try {
    const [site, services, ...rest] = await Promise.all([load('site'), load('services'), ...(needs[page] || []).filter((n) => n !== 'services').map(load)]);
    const data = { site, services };
    (needs[page] || []).filter((n) => n !== 'services').forEach((n, i) => (data[n] = rest[i]));
    if (data.home) data.home.site = site;
    renderHeader(site);
    renderFooter(site, services);
    if (page === 'quote') {
      const { renderQuote } = await import('./quote.js');
      renderQuote(main, data);
    } else if (pages[page]) {
      main.innerHTML = pages[page](data);
    }
  } catch (err) {
    console.error(err);
    main.innerHTML = `<section><div class="wrap"><h1>Something went wrong</h1><p>This page could not load. Check the content files for a typing mistake, or contact us directly.</p></div></section>`;
  }
})();
