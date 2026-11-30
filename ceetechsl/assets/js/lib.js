// Shared helpers. You normally never need to edit this file.
export const $ = (sel, root = document) => root.querySelector(sel);

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Reads /content/<name>.json (no-cache so edits show up straight away)
export const load = (name) =>
  fetch(`/content/${name}.json`, { cache: 'no-cache' }).then((r) => {
    if (!r.ok) throw new Error(`Could not load content/${name}.json`);
    return r.json();
  });

// Turns "assets/images/x.jpg" into "/assets/images/x.jpg"
export const img = (p) => (p ? '/' + String(p).replace(/^\/+/, '') : '');
