import { esc } from './lib.js';

const KEY = 'ceetech-quote-draft';

export function renderQuote(root, { site, services, quote }) {
  const S = services.services;
  let st = { step: 1, services: [], needs: [], timeline: '', name: '', contact: '', method: '', description: '', consent: false };
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const pre = new URLSearchParams(location.search).get('svc');
  if (pre && S.some((s) => s.id === pre) && !st.services.includes(pre)) st.services.push(pre);

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const nameOf = (id) => S.find((s) => s.id === id)?.name;
  const prune = () => {
    const ok = S.filter((s) => st.services.includes(s.id)).flatMap((s) => s.offers);
    st.needs = st.needs.filter((n) => ok.includes(n));
  };

  root.innerHTML = `<section><div class="wrap"><h1>Request a quote</h1><p class="lead">${esc(quote.intro)}</p>
    <div class="quote"><form id="q-form" novalidate></form><aside class="summary" aria-live="polite"><h3>Your request</h3><dl id="q-sum"></dl></aside></div></div></section>`;
  const form = root.querySelector('#q-form');

  const summary = () => {
    const row = (t, v) => `<dt>${t}</dt><dd>${v ? esc(v) : 'Not chosen yet'}</dd>`;
    root.querySelector('#q-sum').innerHTML =
      row('Services', st.services.map(nameOf).join(', ')) + row('Needs', st.needs.join(', ')) + row('Timeline', st.timeline);
  };

  const stepper = () => `<ol class="steps">${['Services', 'Needs', 'Contact'].map((t, i) =>
    `<li class="${st.step === i + 1 ? 'on' : st.step > i + 1 ? 'done' : ''}">${i + 1}. ${t}</li>`).join('')}</ol>`;

  const panels = {
    1: () => `<fieldset><legend>Which services do you need?</legend>${S.map((s) =>
      `<label class="opt" style="--c:var(--${esc(s.id)},var(--ict))"><input type="checkbox" name="svc" value="${esc(s.id)}" ${st.services.includes(s.id) ? 'checked' : ''}>
       <span><strong>${esc(s.name)}</strong><small>${esc(s.summary)}</small></span></label>`).join('')}</fieldset>`,
    2: () => `<fieldset><legend>What do you need?</legend>${S.filter((s) => st.services.includes(s.id)).map((s) =>
      `<h3 style="margin-top:1rem">${esc(s.name)}</h3>${s.offers.map((o) =>
        `<label class="opt" style="--c:var(--${esc(s.id)},var(--ict))"><input type="checkbox" name="need" value="${esc(o)}" ${st.needs.includes(o) ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}`).join('')}</fieldset>
      <label class="field">When do you need it?<select name="timeline"><option value="">Choose a timeline</option>
      ${quote.timelines.map((t) => `<option ${st.timeline === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`,
    3: () => `<fieldset><legend>How can we reach you?</legend>
      <label class="field">Full name<input name="name" autocomplete="name" value="${esc(st.name)}"></label>
      <label class="field">Phone number or email<input name="contact" autocomplete="email" value="${esc(st.contact)}"></label>
      <label class="field">Preferred contact method<select name="method"><option value="">Choose a method</option>
      ${quote.methods.map((m) => `<option ${st.method === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select></label>
      <label class="field">Project description<textarea name="description">${esc(st.description)}</textarea></label>
      <label class="opt"><input type="checkbox" name="consent" ${st.consent ? 'checked' : ''}><span>I agree to CeeTech using these details to reply to my enquiry. <a href="/privacy" target="_blank">Privacy Policy</a></span></label>
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"></fieldset>`,
  };

  const show = () => {
    prune();
    form.innerHTML = `${stepper()}${panels[st.step]()}<p class="err" id="q-err" role="alert"></p>
      <div class="btn-row">${st.step > 1 ? '<button class="btn btn-outline" type="button" data-go="-1">Back</button>' : ''}
      ${st.step < 3 ? '<button class="btn btn-primary" type="button" data-go="1">Continue</button>' : '<button class="btn btn-primary" type="submit">Send request</button>'}</div>`;
    summary(); save();
  };

  const problem = () => {
    if (st.step === 1 && !st.services.length) return 'Choose at least one service.';
    if (st.step === 2 && !st.needs.length) return 'Choose at least one thing you need.';
    if (st.step === 2 && !st.timeline) return 'Choose when you need it.';
    if (st.step === 3) {
      if (!st.name.trim()) return 'Enter your full name.';
      if (!st.contact.trim()) return 'Enter a phone number or email so we can reply.';
      if (!st.method) return 'Choose how you want us to reach you.';
      if (!st.consent) return 'Tick the box to agree to us using your details.';
    }
    return '';
  };
  const fail = (m) => (form.querySelector('#q-err').textContent = m);

  form.addEventListener('input', (e) => {
    const { name, value, checked, type } = e.target;
    if (name === 'svc') st.services = [...form.querySelectorAll('[name=svc]:checked')].map((i) => i.value);
    else if (name === 'need') st.needs = [...form.querySelectorAll('[name=need]:checked')].map((i) => i.value);
    else if (name === 'consent') st.consent = checked;
    else if (name in st && name !== 'website') st[name] = value;
    summary(); save();
  });

  form.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]');
    if (!g) return;
    const dir = Number(g.dataset.go);
    if (dir > 0 && problem()) return fail(problem());
    st.step += dir; show(); form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (problem()) return fail(problem());
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true; btn.textContent = 'Sending…';
    const data = { services: st.services.map(nameOf), needs: st.needs, timeline: st.timeline, name: st.name, contact: st.contact,
      method: st.method, description: st.description, website: form.querySelector('[name=website]').value };
    try {
      const r = await fetch('/api/quote.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const j = await r.json();
      if (!r.ok || !j.ok) throw new Error('send failed');
      try { localStorage.removeItem(KEY); } catch (x) {}
      form.innerHTML = `<div class="ok"><h2>Request sent</h2><p>Thank you, ${esc(st.name)}. We will reply by ${esc(st.method.toLowerCase())} as soon as we can.</p><a class="btn btn-dark" href="/">Back to home</a></div>`;
      root.querySelector('.summary').hidden = true;
    } catch (err) {
      const text = `Hello CeeTech, I would like a quote.\nServices: ${data.services.join(', ')}\nNeeds: ${data.needs.join(', ')}\nTimeline: ${data.timeline}\nName: ${data.name}\n${data.description}`;
      fail('Your request could not be sent. Send it on WhatsApp instead, or try again.');
      form.querySelector('.btn-row').insertAdjacentHTML('beforeend',
        `<a class="btn btn-dark" href="https://wa.me/${esc(site.whatsapp)}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Send on WhatsApp</a>`);
      btn.disabled = false; btn.textContent = 'Send request';
    }
  });

  show();
}
