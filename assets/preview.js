// Vista prèvia d'un layout XML: dibuixa un mòbil esquemàtic a partir del codi.
// És una aproximació per entendre el codi, no un renderitzador complet d'Android.
(function () {
  "use strict";

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Lectura de l'XML ---------- */
  // Analitzador petit: guarda la línia on comença i acaba cada element
  // per poder relacionar el codi amb el dibuix.
  function parse(src) {
    const re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<\/([\w.:-]+)\s*>|<([\w.:-]+)((?:\s+[\w.:-]+\s*=\s*"[^"]*")*)\s*(\/?)>/g;
    const breaks = [];
    for (let i = src.indexOf("\n"); i >= 0; i = src.indexOf("\n", i + 1)) breaks.push(i);
    const lineOf = pos => {
      let lo = 0, hi = breaks.length;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (breaks[mid] < pos) lo = mid + 1; else hi = mid; }
      return lo;
    };
    const nodes = [], stack = [];
    let root = null, m;
    while ((m = re.exec(src)) !== null) {
      if (m[1]) {
        const node = stack.pop();
        if (!node || node.tag !== m[1]) return null;
        node.end = lineOf(m.index + m[0].length - 1);
      } else if (m[2]) {
        const attrs = {};
        m[3].replace(/([\w.:-]+)\s*=\s*"([^"]*)"/g, (_, k, v) => { attrs[k] = v; });
        const node = { tag: m[2], attrs, children: [], start: lineOf(m.index), end: 0, i: nodes.length };
        nodes.push(node);
        if (stack.length) stack[stack.length - 1].children.push(node);
        else if (root) return null;
        else root = node;
        if (m[4]) node.end = lineOf(m.index + m[0].length - 1); else stack.push(node);
      }
    }
    return root && !stack.length ? { root, nodes } : null;
  }

  const attr = (n, name) => n.attrs["android:" + name] ?? n.attrs["app:" + name] ?? n.attrs[name];
  const shortTag = tag => tag.split(".").pop();
  const idOf = v => (/^@\+?id\/(\w+)$/.exec(v || "") || [])[1];

  function size(v) {
    if (v === "?attr/actionBarSize") return 56;
    const m = /^(-?\d+(?:\.\d+)?)(dp|dip|sp|px)?$/.exec(v || "");
    return m ? parseFloat(m[1]) : null;
  }
  const u = n => "calc(var(--dp) * " + n + ")";

  function edges(n, base) {
    const get = k => size(attr(n, base + k));
    const all = get(""), hor = get("Horizontal"), ver = get("Vertical");
    const pick = (...keys) => { for (const k of keys) { const v = get(k); if (v !== null) return v; } return null; };
    return {
      t: pick("Top") ?? ver ?? all ?? 0,
      b: pick("Bottom") ?? ver ?? all ?? 0,
      l: pick("Start", "Left") ?? hor ?? all ?? 0,
      r: pick("End", "Right") ?? hor ?? all ?? 0
    };
  }
  const boxCss = e => [e.t, e.r, e.b, e.l].map(u).join(" ");

  /* ---------- Tipus de vista ---------- */
  const KINDS = {
    LinearLayout: "linear", RadioGroup: "linear", TableLayout: "linear", TableRow: "linear",
    FrameLayout: "stack", MaterialCardView: "stack", CardView: "stack", CoordinatorLayout: "stack", RelativeLayout: "stack",
    ScrollView: "scroll", NestedScrollView: "scroll", HorizontalScrollView: "scroll",
    ConstraintLayout: "constraint",
    TextView: "text", MaterialTextView: "text",
    EditText: "input", TextInputEditText: "input", AutoCompleteTextView: "input",
    Button: "button", MaterialButton: "button",
    CheckBox: "check", MaterialCheckBox: "check",
    RadioButton: "radio", MaterialRadioButton: "radio",
    Switch: "switch", SwitchCompat: "switch", MaterialSwitch: "switch",
    ImageView: "image", ShapeableImageView: "image", ImageButton: "image",
    ProgressBar: "progress", MaterialDivider: "divider",
    Toolbar: "toolbar", MaterialToolbar: "toolbar"
  };
  const CONTAINERS = new Set(["linear", "stack", "scroll", "constraint"]);

  function textOf(v, strings) {
    if (!v) return "";
    const m = /^@(?:android:)?string\/(\w+)$/.exec(v);
    if (!m) return v;
    if (strings[m[1]] !== undefined) return strings[m[1]];
    const words = m[1].replace(/^(pista|hint)_/, "").replace(/_/g, " ");
    return words.charAt(0).toUpperCase() + words.slice(1);
  }

  // Posició dins del pare segons layout_gravity o gravity.
  function gravity(v) {
    const parts = (v || "").split("|");
    const g = { h: null, v: null };
    parts.forEach(p => {
      if (p === "center" || p === "center_horizontal") g.h = "center";
      if (p === "center" || p === "center_vertical") g.v = "center";
      if (p === "start" || p === "left") g.h = "start";
      if (p === "end" || p === "right") g.h = "end";
      if (p === "top") g.v = "start";
      if (p === "bottom") g.v = "end";
      if (p === "fill" || p === "fill_horizontal") g.h = "stretch";
      if (p === "fill" || p === "fill_vertical") g.v = "stretch";
    });
    return g;
  }
  const flexAlign = a => a === "start" ? "flex-start" : a === "end" ? "flex-end" : a;

  /* ---------- Dibuix ---------- */
  function build(n, parent, strings) {
    const tag = shortTag(n.tag);
    const kind = KINDS[tag] || (n.children.length ? "stack" : "view");
    const el = document.createElement("div");
    const st = el.style;
    el.className = "w w-" + kind + (CONTAINERS.has(kind) ? " w-group" : "");
    el.dataset.i = n.i;
    el._n = n;

    const w = attr(n, "layout_width"), h = attr(n, "layout_height");
    const weight = parseFloat(attr(n, "layout_weight")) || 0;
    const margin = edges(n, "layout_margin");
    const pad = edges(n, "padding");
    const own = gravity(attr(n, "layout_gravity"));
    el._m = margin;

    if (Object.values(pad).some(Boolean)) st.padding = boxCss(pad);

    // Mida i posició segons el contenidor pare.
    const fixedW = size(w), fixedH = size(h);
    if (parent.kind === "constraint") {
      if (fixedW) st.width = u(fixedW);
      if (fixedH) st.height = u(fixedH);
      if (w === "match_parent") st.width = "100%";
      if (h === "match_parent") st.height = "100%";
    } else {
      st.margin = boxCss(margin);
      if (fixedW) st.width = u(fixedW);
      if (fixedH) st.height = u(fixedH);
      if (parent.kind === "linear") {
        const main = parent.row ? w : h, cross = parent.row ? h : w;
        const mainFixed = parent.row ? fixedW : fixedH;
        if (weight) st.flex = weight + " 1 " + (mainFixed === 0 ? "0" : "auto");
        else if (main === "match_parent") st.flex = "1 1 auto";
        else st.flexShrink = "0";
        const a = parent.row ? own.v : own.h;
        if (cross === "match_parent") st.alignSelf = "stretch";
        else if (a) st.alignSelf = flexAlign(a);
        if (mainFixed === 0 && !weight) st[parent.row ? "width" : "height"] = "0";
      } else {
        const js = w === "match_parent" ? "stretch" : own.h || "start";
        const as = h === "match_parent" && parent.kind !== "scroll" ? "stretch" : own.v || "start";
        st.justifySelf = js;
        st.alignSelf = as;
      }
    }

    const size_ = attr(n, "textSize");
    if (size(size_)) st.fontSize = u(size(size_));
    const style = attr(n, "textStyle") || "";
    if (style.includes("bold")) st.fontWeight = "700";
    if (style.includes("italic")) st.fontStyle = "italic";
    const tg = gravity(attr(n, "gravity"));
    if (!CONTAINERS.has(kind) && tg.h) st.textAlign = tg.h === "start" ? "left" : tg.h === "end" ? "right" : "center";

    const text = textOf(attr(n, "text"), strings);
    const label = (txt, cls) => {
      const s = document.createElement("span");
      s.className = cls || "label";
      s.textContent = txt;
      el.appendChild(s);
    };
    const placeholder = () => label(idOf(attr(n, "id")) || tag, "empty");

    switch (kind) {
      case "linear": {
        const row = tag === "RadioGroup" || tag === "TableLayout" ? attr(n, "orientation") === "horizontal"
          : tag === "TableRow" || attr(n, "orientation") !== "vertical";
        if (row) el.classList.add("row");
        const g = gravity(attr(n, "gravity"));
        const cross = row ? g.v : g.h, main = row ? g.h : g.v;
        if (cross) st.alignItems = flexAlign(cross);
        if (main) st.justifyContent = flexAlign(main);
        n.children.forEach(c => el.appendChild(build(c, { kind: "linear", row }, strings)));
        break;
      }
      case "stack":
      case "scroll":
      case "constraint":
        if (tag.includes("Card")) el.classList.add("w-card");
        n.children.forEach(c => el.appendChild(build(c, { kind }, strings)));
        break;
      case "text":
        if (text) label(text); else placeholder();
        break;
      case "input": {
        const hint = textOf(attr(n, "hint"), strings);
        const pass = /Password/.test(attr(n, "inputType") || "");
        if (text) label(pass ? "•".repeat(text.length) : text);
        else if (hint) label(hint, "hint");
        else placeholder();
        break;
      }
      case "button":
        if (text) label(text); else placeholder();
        break;
      case "check":
      case "radio":
      case "switch":
        el.insertAdjacentHTML("afterbegin", '<span class="mark" aria-hidden="true"></span>');
        if (attr(n, "checked") === "true") el.classList.add("checked");
        if (text) label(text);
        break;
      case "image":
        if (!fixedW && parent.kind !== "constraint" && w !== "match_parent") st.width = u(48);
        if (!fixedH && h !== "match_parent") st.height = u(48);
        break;
      case "progress":
        if (/Horizontal/.test(attr(n, "style") || "")) {
          el.classList.add("bar");
          const max = parseFloat(attr(n, "max")) || 100;
          const value = parseFloat(attr(n, "progress")) || 0;
          el.innerHTML = '<span style="width:' + Math.max(0, Math.min(100, value / max * 100)) + '%"></span>';
        }
        break;
      case "toolbar":
        label(textOf(attr(n, "title"), strings) || "La meva app");
        break;
      case "divider":
        break;
      default:
        label(tag, "empty");
    }
    return el;
  }

  /* ---------- ConstraintLayout ---------- */
  // Aproximació: cada fill es col·loca segons les restriccions de cada costat,
  // amb el biaix al 50 % quan està lligat pels dos costats.
  function layoutConstraint(box) {
    if (!box.isConnected || !box.clientWidth) return;
    const cs = getComputedStyle(box);
    const pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight);
    const pt = parseFloat(cs.paddingTop), pb = parseFloat(cs.paddingBottom);
    const dp = box.closest(".screen").clientWidth / 320;
    const parentBox = { left: pl, right: box.clientWidth - pr, top: pt, bottom: box.clientHeight - pb };
    const placed = new Map();
    const kids = [...box.children].filter(c => c._n);

    const anchor = (n, a, b, sideA, sideB) => {
      for (const [name, side] of [[a, sideA], [b, sideB]]) {
        const v = attr(n, name);
        if (!v) continue;
        if (v === "parent") return parentBox[side];
        const target = placed.get(idOf(v));
        if (target) return target[side];
      }
      return null;
    };

    for (let pass = 0; pass < 3; pass++) {
      kids.forEach(el => {
        const n = el._n, m = el._m;
        const s = anchor(n, "layout_constraintStart_toStartOf", "layout_constraintStart_toEndOf", "left", "right") ??
          anchor(n, "layout_constraintLeft_toLeftOf", "layout_constraintLeft_toRightOf", "left", "right");
        const e = anchor(n, "layout_constraintEnd_toEndOf", "layout_constraintEnd_toStartOf", "right", "left") ??
          anchor(n, "layout_constraintRight_toRightOf", "layout_constraintRight_toLeftOf", "right", "left");
        const t = anchor(n, "layout_constraintTop_toTopOf", "layout_constraintTop_toBottomOf", "top", "bottom");
        const b = anchor(n, "layout_constraintBottom_toBottomOf", "layout_constraintBottom_toTopOf", "bottom", "top");

        if (attr(n, "layout_width") === "0dp" && s !== null && e !== null) {
          el.style.width = Math.max(0, (e - m.r * dp) - (s + m.l * dp)) + "px";
        }
        if (attr(n, "layout_height") === "0dp" && t !== null && b !== null) {
          el.style.height = Math.max(0, (b - m.b * dp) - (t + m.t * dp)) + "px";
        }
        const w = el.offsetWidth, h = el.offsetHeight;
        const hb = parseFloat(attr(n, "layout_constraintHorizontal_bias") ?? 0.5);
        const vb = parseFloat(attr(n, "layout_constraintVertical_bias") ?? 0.5);
        const x = s !== null && e !== null ? s + m.l * dp + ((e - m.r * dp) - (s + m.l * dp) - w) * hb
          : s !== null ? s + m.l * dp : e !== null ? e - m.r * dp - w : pl;
        const y = t !== null && b !== null ? t + m.t * dp + ((b - m.b * dp) - (t + m.t * dp) - h) * vb
          : t !== null ? t + m.t * dp : b !== null ? b - m.b * dp - h : pt;
        el.style.transform = "translate(" + x + "px, " + y + "px)";
        const id = idOf(attr(n, "id"));
        if (id) placed.set(id, { left: x, right: x + w, top: y, bottom: y + h });
      });
    }
  }

  const observer = "ResizeObserver" in window
    ? new ResizeObserver(entries => entries.forEach(e => layoutConstraint(e.target))) : null;
  if (document.fonts) document.fonts.ready.then(() => document.querySelectorAll(".w-constraint").forEach(layoutConstraint));

  /* ---------- Figura: codi + mòbil ---------- */
  function describe(n) {
    const id = idOf(attr(n, "id"));
    const w = attr(n, "layout_width"), h = attr(n, "layout_height"), weight = attr(n, "layout_weight");
    return "<strong>" + esc(shortTag(n.tag)) + "</strong>" + (id ? " <code>" + esc(id) + "</code>" : "") +
      (w ? ": amplada <code>" + esc(w) + "</code>" : "") + (h ? ", alçada <code>" + esc(h) + "</code>" : "") +
      (weight ? ", pes <code>" + esc(weight) + "</code>" : "") + ".";
  }

  const HELP = "Passa el ratolí (o toca) el codi o la pantalla per veure què dibuixa cada element.";

  window.layoutPreview = function (codeBox, src, strings) {
    const tree = parse(src);
    if (!tree) return null;

    const fig = document.createElement("figure");
    fig.className = "preview";
    const screen = document.createElement("div");
    screen.className = "screen";
    screen.appendChild(build(tree.root, { kind: "screen" }, strings || {}));
    const side = document.createElement("div");
    side.className = "preview-screen";
    side.innerHTML = '<div class="preview-phone" role="img" aria-label="Vista prèvia aproximada del layout"></div>';
    side.firstChild.appendChild(screen);
    const caption = document.createElement("figcaption");
    caption.setAttribute("aria-live", "polite");
    caption.textContent = HELP;
    fig.append(codeBox, side, caption);

    if (observer) screen.querySelectorAll(".w-constraint").forEach(c => observer.observe(c));

    const pre = codeBox.querySelector("pre");
    const hl = document.createElement("span");
    hl.className = "hl";
    hl.hidden = true;
    pre.prepend(hl);
    const lines = src.split("\n").length;

    let current = -1;
    const select = i => {
      if (i === current) return;
      current = i;
      screen.querySelectorAll(".w.on").forEach(w => w.classList.remove("on"));
      if (i < 0) { hl.hidden = true; caption.textContent = HELP; return; }
      const n = tree.nodes[i];
      const widget = screen.querySelector('[data-i="' + i + '"]');
      if (widget) widget.classList.add("on");
      const cs = getComputedStyle(pre);
      const padT = parseFloat(cs.paddingTop);
      const lh = (pre.scrollHeight - padT - parseFloat(cs.paddingBottom)) / lines;
      hl.style.top = padT + n.start * lh + "px";
      hl.style.height = (n.end - n.start + 1) * lh + "px";
      hl.style.width = pre.scrollWidth + "px";
      hl.hidden = false;
      caption.innerHTML = describe(n);
    };

    const fromCode = e => {
      const cs = getComputedStyle(pre);
      const padT = parseFloat(cs.paddingTop);
      const lh = (pre.scrollHeight - padT - parseFloat(cs.paddingBottom)) / lines;
      const line = Math.floor((e.clientY - pre.getBoundingClientRect().top - padT) / lh);
      let best = -1;
      tree.nodes.forEach(n => { if (n.start <= line && line <= n.end) best = n.i; });
      select(best);
    };
    pre.addEventListener("mousemove", fromCode);
    pre.addEventListener("click", fromCode);
    const fromScreen = e => {
      const w = e.target.closest(".w");
      if (w) select(Number(w.dataset.i));
    };
    screen.addEventListener("mouseover", fromScreen);
    screen.addEventListener("click", fromScreen);
    fig.addEventListener("mouseleave", () => select(-1));
    return fig;
  };
})();
