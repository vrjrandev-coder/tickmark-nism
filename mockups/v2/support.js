/* Tiny stand-alone runtime so the .dc.html mock-ups open as normal web pages
   (e.g. on GitHub Pages). Supports {{ }} text/attribute bindings, onClick,
   <sc-if value>, <sc-for list as>, <helmet>, and a DCLogic class with setState. */
(function () {
  class DCLogic {
    constructor(p) { this.props = p || {}; this.state = {}; }
    setState(patch) { Object.assign(this.state, typeof patch === 'function' ? patch(this.state) : patch); if (this.__render) this.__render(); }
    renderVals() { return {}; }
  }
  window.DCLogic = DCLogic;

  const RX = /\{\{\s*([^}]+?)\s*\}\}/g;
  function lookup(expr, scope) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    let v = scope;
    for (const part of expr.split('.')) { if (v == null) return undefined; v = v[part]; }
    return v;
  }
  function single(str, scope) {
    const m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(str || '');
    return m ? lookup(m[1], scope) : str;
  }
  function interp(str, scope) {
    return str.replace(RX, (_, e) => { const v = lookup(e, scope); return v == null ? '' : String(v); });
  }

  function renderNode(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(interp(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'sc-if') {
      if (single(node.getAttribute('value'), scope)) node.childNodes.forEach(c => renderNode(c, scope, out));
      return;
    }
    if (tag === 'sc-for') {
      const list = single(node.getAttribute('list'), scope) || [];
      const as = node.getAttribute('as') || 'item';
      list.forEach((item, i) => {
        const s = Object.create(scope); s[as] = item; s.$index = i;
        node.childNodes.forEach(c => renderNode(c, s, out));
      });
      return;
    }
    const el = document.createElementNS(node.namespaceURI, node.localName);
    for (const a of node.attributes) {
      if (a.name.startsWith('hint-')) continue;
      if (/^on[a-z]+$/i.test(a.name) && a.value.includes('{{')) {
        const fn = single(a.value, scope);
        if (typeof fn === 'function') el.addEventListener(a.name.slice(2).toLowerCase(), e => { e.preventDefault(); fn(e); });
        continue;
      }
      el.setAttribute(a.name, a.value.includes('{{') ? interp(a.value, scope) : a.value);
    }
    node.childNodes.forEach(c => renderNode(c, scope, el));
    out.appendChild(el);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.querySelector('x-dc');
    if (!root) return;
    const helmet = root.querySelector('helmet');
    if (helmet) { [...helmet.children].forEach(c => document.head.appendChild(c)); helmet.remove(); }
    const scriptEl = document.querySelector('script[data-dc-script]');
    let comp = new DCLogic({});
    if (scriptEl) {
      try { const Cls = new Function('DCLogic', scriptEl.textContent + '\n;return Component;')(DCLogic); comp = new Cls({}); }
      catch (err) { console.error('Mock-up logic failed to load', err); }
    }
    const template = document.createElement('div');
    while (root.firstChild) template.appendChild(root.firstChild);
    root.style.display = 'block';
    comp.__render = () => {
      let vals = {};
      try { vals = comp.renderVals() || {}; } catch (err) { console.error(err); }
      const frag = document.createDocumentFragment();
      template.childNodes.forEach(c => renderNode(c, vals, frag));
      root.replaceChildren(frag);
    };
    comp.__render();
  });
})();
