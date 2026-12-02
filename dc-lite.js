/* dc-lite.js — محرك صغير يعرض قوالب الصفحات ({{...}}, sc-for, sc-if, onClick/onChange) */
(function () {
  var ACCENT_KEY = 'app-accent';

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.');
    var v = scope[parts[0]];
    for (var i = 1; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }

  var WHOLE = /^\s*\{\{([^}]+)\}\}\s*$/;
  var ANY = /\{\{([^}]+)\}\}/g;

  function interp(str, scope) {
    return str.replace(ANY, function (_, p) {
      var v = lookup(p, scope);
      return v == null ? '' : String(v);
    });
  }

  function child(scope, extra) {
    var s = Object.create(scope);
    for (var k in extra) s[k] = extra[k];
    return s;
  }

  function renderNodes(nodes, scope, out) {
    for (var i = 0; i < nodes.length; i++) renderNode(nodes[i], scope, out);
  }

  function renderNode(node, scope, out) {
    if (node.nodeType === 3) {
      out.appendChild(document.createTextNode(node.nodeValue.indexOf('{{') >= 0 ? interp(node.nodeValue, scope) : node.nodeValue));
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'sc-if') {
      var c = node.getAttribute('value') || '';
      var m = WHOLE.exec(c);
      if (m ? lookup(m[1], scope) : c) renderNodes(node.childNodes, scope, out);
      return;
    }
    var forAttr = tag === 'sc-for' ? node.getAttribute('list') : node.getAttribute('data-sc-for');
    if (forAttr != null) {
      var mm = WHOLE.exec(forAttr);
      var list = (mm && lookup(mm[1], scope)) || [];
      var as = (tag === 'sc-for' ? node.getAttribute('as') : node.getAttribute('data-sc-as')) || 'item';
      for (var j = 0; j < list.length; j++) {
        var extra = { $index: j };
        extra[as] = list[j];
        var sc = child(scope, extra);
        if (tag === 'sc-for') renderNodes(node.childNodes, sc, out);
        else renderElement(node, sc, out, true);
      }
      return;
    }
    renderElement(node, scope, out, false);
  }

  function renderElement(node, scope, out, skipFor) {
    var el = node.cloneNode(false);
    var attrs = Array.prototype.slice.call(node.attributes);
    for (var i = 0; i < attrs.length; i++) {
      var name = attrs[i].name, val = attrs[i].value;
      if (name.indexOf('hint-') === 0 || (skipFor && (name === 'data-sc-for' || name === 'data-sc-as'))) {
        el.removeAttribute(name);
        continue;
      }
      if (val.indexOf('{{') < 0) continue;
      var m = WHOLE.exec(val);
      if (name.indexOf('on') === 0 && m) {
        el.removeAttribute(name);
        var fn = lookup(m[1], scope);
        var evt = name.slice(2);
        if (evt === 'change' && (node.localName === 'input' || node.localName === 'textarea')) evt = 'input';
        if (typeof fn === 'function') el.addEventListener(evt, fn);
        continue;
      }
      var v = m ? lookup(m[1], scope) : interp(val, scope);
      if (v == null || v === false) { el.removeAttribute(name); continue; }
      el.setAttribute(name, String(v));
      if (name === 'value' && 'value' in el) el.value = String(v);
    }
    renderNodes(node.childNodes, scope, el);
    out.appendChild(el);
  }

  function DCLogic(props) { this.props = props || {}; this.state = this.state || null; }
  DCLogic.prototype.setState = function (partial) {
    var next = {};
    var cur = this.state || {};
    for (var k in cur) next[k] = cur[k];
    var p = typeof partial === 'function' ? partial(cur, this.props) : partial;
    for (var k2 in p) next[k2] = p[k2];
    this.state = next;
    if (this.__persist) {
      try { localStorage.setItem(this.__persist, JSON.stringify(next)); } catch (e) {}
    }
    if (this.__render) this.__render();
  };
  DCLogic.prototype.forceUpdate = function () { if (this.__render) this.__render(); };

  function mount(Component, opts) {
    opts = opts || {};
    var tpl = document.getElementById('tpl').content;
    var root = document.getElementById('app');
    var props = {};
    try { var a = localStorage.getItem(ACCENT_KEY); if (a) props.accent = a; } catch (e) {}
    var inst = new Component(props);
    if (opts.persist) {
      inst.__persist = 'app-state-' + opts.persist;
      try { var saved = localStorage.getItem(inst.__persist); if (saved) inst.state = JSON.parse(saved); } catch (e) {}
    }
    inst.__render = function () {
      var active = document.activeElement;
      var focusId = active && active.id;
      var selStart = null;
      try { selStart = active && active.selectionStart; } catch (e) {}
      var scope = inst.renderVals() || {};
      var frag = document.createDocumentFragment();
      renderNodes(tpl.childNodes, scope, frag);
      root.replaceChildren(frag);
      if (focusId) {
        var again = document.getElementById(focusId);
        if (again) {
          again.focus();
          try { if (selStart != null) again.setSelectionRange(selStart, selStart); } catch (e) {}
        }
      }
    };
    inst.__render();
    if (inst.componentDidMount) inst.componentDidMount();
  }

  window.DCLogic = DCLogic;
  window.DC = {
    mount: mount,
    setAccent: function (c) { try { localStorage.setItem(ACCENT_KEY, c); } catch (e) {} }
  };
})();
