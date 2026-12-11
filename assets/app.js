(function () {
  "use strict";

  const SITE = window.SITE;
  const pages = SITE.sections.flatMap(s => s.pages.map(p => Object.assign({ section: s }, p)));
  const byId = new Map(pages.map(p => [p.id, p]));
  const cache = new Map();

  const $ = (sel, root = document) => root.querySelector(sel);
  const main = $("main");
  const side = $(".side");
  const toc = $(".toc");
  const scrim = $(".scrim");
  const menuBtn = $(".menu-btn");
  const dialog = $("dialog.search");
  const input = $("input", dialog);
  const results = $(".results", dialog);
  const status = $(".search-status", dialog);

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fold = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const slugify = s => fold(s).replace(/·/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "apartat";
  const unique = used => text => {
    const base = slugify(text);
    const n = used.get(base) || 0;
    used.set(base, n + 1);
    return n ? base + "-" + (n + 1) : base;
  };
  const LANG_NAMES = { kotlin: "Kotlin", xml: "XML", text: "Text", bash: "Terminal" };

  async function load(id) {
    if (cache.has(id)) return cache.get(id);
    let text;
    if (window.CONTENT && window.CONTENT[id] !== undefined) {
      text = window.CONTENT[id];
    } else {
      const res = await fetch("contingut/" + id + ".md", { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      text = await res.text();
    }
    cache.set(id, text);
    return text;
  }

  /* ---------- Menú ---------- */
  function buildMenu() {
    side.innerHTML = '<ul><li><a class="home" href="#/" data-id="">Inici</a></li></ul>' +
      SITE.sections.map(s =>
        '<div data-section="' + s.id + '"><h2>' + esc(s.title) + "</h2><ul>" +
        s.pages.map(p =>
          '<li><a href="#/' + p.id + '" data-id="' + p.id + '"' + (p.pending ? ' class="pending"' : "") + ">" +
          "<span>" + esc(p.title) + "</span>" + (p.pending ? '<span class="tag">Pendent</span>' : "") + "</a></li>"
        ).join("") + "</ul></div>"
      ).join("");
  }

  function setMenu(open) {
    side.classList.toggle("open", open);
    scrim.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  /* ---------- Codi ---------- */
  function codeBlock(code, lang) {
    const box = document.createElement("div");
    box.className = "code";
    box.dataset.lang = lang;
    box.innerHTML = '<div class="code-head"><span>' + esc(LANG_NAMES[lang] || lang) +
      '</span><button type="button" class="copy">Copia</button></div><pre><code>' +
      window.colorize(code, lang) + "</code></pre>";
    return box;
  }

  // Codi per omplir: cada «[[resposta]]» passa a ser un camp de text.
  // Es poden acceptar diverses respostes separades per «|»: «[[val|var]]».
  const GAP = /\[\[([^\[\]]+)\]\]/g;
  const sameCode = (a, b) => a.replace(/\s+/g, "") === b.replace(/\s+/g, "");

  function fillBlock(code, lang) {
    const answers = [];
    const marked = code.replace(GAP, (_, a) => {
      answers.push(a.split("|").map(x => x.trim()));
      return "\uE000" + String.fromCharCode(96 + answers.length) + "\uE001";
    });
    const html = window.colorize(marked, lang).replace(/\uE000(?:<[^>]*>)?([a-z])(?:<\/span>)?\uE001/g, (_, c) => {
      const i = c.charCodeAt(0) - 97;
      const size = Math.max(3, ...answers[i].map(a => a.length)) + 1;
      return '<input class="fill-gap" data-i="' + i + '" size="' + size + '" autocomplete="off" autocapitalize="off" ' +
        'autocorrect="off" spellcheck="false" aria-label="Buit ' + (i + 1) + '">';
    });
    const box = document.createElement("div");
    box.className = "code code-fill";
    box.dataset.lang = lang;
    box.dataset.right = "ok";
    box.dataset.answers = JSON.stringify(answers);
    box.innerHTML = '<div class="code-head"><span>' + esc(LANG_NAMES[lang] || lang) + " · omple els buits</span></div>" +
      "<pre><code>" + html + "</code></pre>" +
      '<div class="fill-bar"><button type="button" class="fill-check">Comprova</button>' +
      '<button type="button" class="fill-show">Mostra la solució</button>' +
      '<p class="quiz-feedback" aria-live="polite"></p></div>';
    return box;
  }

  function checkFill(box, reveal) {
    if (box.classList.contains("done")) return;
    const answers = JSON.parse(box.dataset.answers);
    const gaps = [...box.querySelectorAll(".fill-gap")];
    const feedback = box.querySelector(".quiz-feedback");
    const isRight = g => answers[g.dataset.i].some(a => sameCode(a, g.value));
    if (!reveal && gaps.some(g => !g.value.trim())) {
      box.classList.remove("is-right", "is-wrong");
      feedback.textContent = "Omple tots els buits abans de comprovar.";
      return;
    }
    const good = gaps.filter(isRight).length;
    if (!box.dataset.chosen) box.dataset.chosen = !reveal && good === gaps.length ? "ok" : "ko";
    gaps.forEach(g => {
      const right = isRight(g);
      if (reveal && !right) { g.value = answers[g.dataset.i][0]; g.classList.add("shown"); }
      g.classList.toggle("right", right);
      g.classList.toggle("wrong", !right && !reveal);
    });
    const finished = reveal || good === gaps.length;
    box.classList.toggle("is-right", !reveal && finished);
    box.classList.toggle("is-wrong", !finished || reveal);
    feedback.textContent = reveal ? "Aquesta és la solució. Els buits en blau eren els que faltaven."
      : finished ? "Correcte!" : good + " de " + gaps.length + " buits correctes. Corregeix els vermells i torna a comprovar.";
    if (finished) {
      box.classList.add("done");
      gaps.forEach(g => { g.readOnly = true; });
      box.querySelectorAll(".fill-bar button").forEach(b => { b.disabled = true; });
      const details = box.nextElementSibling;
      if (details && details.tagName === "DETAILS") details.open = true;
    }
    const score = main.querySelector(".quiz-score");
    if (score) updateScore(score);
  }

  async function copy(button) {
    const text = button.closest(".code").querySelector("code").textContent;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      area.remove();
    }
    button.textContent = ok ? "Copiat" : "No s'ha pogut copiar";
    setTimeout(() => { button.textContent = "Copia"; }, 1800);
  }

  /* ---------- Preguntes tipus test ---------- */
  // Una pregunta al Markdown és una llista d'opcions «A) ...» seguida d'un <details>
  // que comença amb «**C.**». Les opcions passen a ser botons que diuen si l'opció és correcta.
  const OPTION = /^\s*([A-H])\)\s+/;

  function buildQuiz(doc) {
    let count = 0;
    doc.querySelectorAll("ul").forEach(list => {
      const items = [...list.children];
      const details = list.nextElementSibling;
      const answer = details && details.tagName === "DETAILS" && details.querySelector("p > strong:first-child");
      const right = answer && (answer.textContent.match(/^([A-H])\.$/) || [])[1];
      if (!right || items.length < 2 || !items.every(li => OPTION.test(li.textContent))) return;
      const question = list.previousElementSibling;
      const box = document.createElement("div");
      box.className = "quiz";
      box.dataset.right = right;
      box.setAttribute("role", "group");
      if (question) box.setAttribute("aria-label", question.textContent.replace(/\s*★.*$/, ""));
      items.forEach(li => {
        const letter = li.textContent.match(OPTION)[1];
        const first = li.firstChild;
        if (first && first.nodeType === Node.TEXT_NODE) first.textContent = first.textContent.replace(OPTION, "");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt";
        btn.dataset.letter = letter;
        btn.innerHTML = '<span class="quiz-letter">' + letter + "</span><span>" + li.innerHTML + "</span>";
        box.appendChild(btn);
      });
      const feedback = document.createElement("p");
      feedback.className = "quiz-feedback";
      feedback.setAttribute("aria-live", "polite");
      box.appendChild(feedback);
      list.replaceWith(box);
      details.classList.add("quiz-answer");
      count += 1;
    });
    count += doc.querySelectorAll(".code-fill").length;
    if (count > 1) {
      const score = document.createElement("div");
      score.className = "quiz-score";
      score.innerHTML = '<p aria-live="polite"></p><button type="button" class="quiz-reset">Torna a començar</button>';
      doc.appendChild(score);
      updateScore(score);
    }
  }

  function updateScore(score) {
    const all = score.parentElement ? score.parentElement.querySelectorAll(".quiz, .code-fill") : [];
    const done = [...all].filter(q => q.dataset.chosen);
    const ok = done.filter(q => q.dataset.chosen === q.dataset.right).length;
    score.querySelector("p").innerHTML = done.length
      ? "<strong>" + ok + " de " + done.length + "</strong> encertades · " + (all.length - done.length) + " per respondre"
      : all.length + " preguntes. Tria una opció per comprovar-la.";
    score.querySelector(".quiz-reset").hidden = !done.length;
  }

  function answer(btn) {
    const box = btn.closest(".quiz");
    if (box.dataset.chosen) return;
    const chosen = btn.dataset.letter;
    const right = box.dataset.right;
    box.dataset.chosen = chosen;
    box.classList.add(chosen === right ? "is-right" : "is-wrong");
    box.querySelectorAll(".quiz-opt").forEach(b => {
      b.disabled = true;
      if (b.dataset.letter === right) b.classList.add("right");
      else if (b === btn) b.classList.add("wrong");
    });
    box.querySelector(".quiz-feedback").textContent = chosen === right
      ? "Correcte!"
      : "Incorrecte. La resposta correcta és la " + right + ".";
    const details = box.nextElementSibling;
    if (details && details.tagName === "DETAILS") details.open = true;
    const score = main.querySelector(".quiz-score");
    if (score) updateScore(score);
  }

  function resetQuiz() {
    main.querySelectorAll(".quiz").forEach(box => {
      delete box.dataset.chosen;
      box.classList.remove("is-right", "is-wrong");
      box.querySelectorAll(".quiz-opt").forEach(b => { b.disabled = false; b.classList.remove("right", "wrong"); });
      box.querySelector(".quiz-feedback").textContent = "";
      const details = box.nextElementSibling;
      if (details && details.tagName === "DETAILS") details.open = false;
    });
    main.querySelectorAll(".code-fill").forEach(box => {
      delete box.dataset.chosen;
      box.classList.remove("is-right", "is-wrong", "done");
      box.querySelectorAll(".fill-gap").forEach(g => { g.value = ""; g.readOnly = false; g.classList.remove("right", "wrong", "shown"); });
      box.querySelectorAll(".fill-bar button").forEach(b => { b.disabled = false; });
      box.querySelector(".quiz-feedback").textContent = "";
      const details = box.nextElementSibling;
      if (details && details.tagName === "DETAILS") details.open = false;
    });
    const score = main.querySelector(".quiz-score");
    if (score) updateScore(score);
    const first = main.querySelector(".quiz, .code-fill");
    if (first) (first.previousElementSibling || first).scrollIntoView({ block: "center" });
  }

  /* ---------- Pàgines ---------- */
  // Textos de strings.xml que apareixen al mateix tema, per a les vistes prèvies.
  function pageStrings(md) {
    const strings = {};
    md.replace(/<string name="(\w+)">([^<]*)<\/string>/g, (_, name, value) => { strings[name] = value; });
    return strings;
  }

  function renderMarkdown(md) {
    const doc = document.createElement("div");
    // marked només conserva la primera paraula del bloc: «```xml preview» passa a «xml-preview».
    doc.innerHTML = window.marked.parse(md.replace(/^```xml preview[ \t]*$/gm, "```xml-preview").replace(/^```(kotlin|xml) fill[ \t]*$/gm, "```$1-fill"));
    const strings = pageStrings(md);
    const nextSlug = unique(new Map());
    doc.querySelectorAll("h2, h3").forEach(h => { h.id = nextSlug(h.textContent); });
    doc.querySelectorAll("pre > code").forEach(code => {
      const lang = (code.className.match(/language-(\w+)/) || [])[1] || "text";
      const text = code.textContent.replace(/\n$/, "");
      if (code.classList.contains("language-" + lang + "-fill")) { code.parentElement.replaceWith(fillBlock(text, lang)); return; }
      const box = codeBlock(text, lang);
      const preview = code.classList.contains("language-xml-preview") && window.layoutPreview
        ? window.layoutPreview(box, text, strings) : null;
      code.parentElement.replaceWith(preview || box);
    });
    doc.querySelectorAll("table").forEach(table => {
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      table.replaceWith(wrap);
      wrap.appendChild(table);
    });
    doc.querySelectorAll('a[href^="http"]').forEach(a => { a.target = "_blank"; a.rel = "noopener noreferrer"; });
    buildQuiz(doc);
    return doc;
  }

  function pager(page) {
    const i = pages.findIndex(p => p.id === page.id);
    const link = (p, cls, label) => p
      ? '<a class="' + cls + '" href="#/' + p.id + '"><small>' + label + "</small>" + esc(p.title) + "</a>" : "";
    return '<nav class="pager" aria-label="Tema anterior i següent">' +
      link(pages[i - 1], "prev", "Anterior") + link(pages[i + 1], "next", "Següent") + "</nav>";
  }

  function shell(page) {
    return '<article class="doc" data-section="' + page.section.id + '">' +
      '<p class="crumbs"><a href="#/">Inici</a> / ' + esc(page.section.title) + "</p>" +
      '<div class="body"></div>' + pager(page) + "</article>";
  }

  function buildToc(page, body) {
    const heads = [...body.querySelectorAll("h2, h3")];
    toc.innerHTML = "";
    if (heads.length < 2) return;
    const items = heads.map(h =>
      '<li><a class="' + h.tagName.toLowerCase() + '" href="#/' + page.id + "?h=" + h.id + '" data-h="' + h.id + '">' +
      esc(h.textContent) + "</a></li>").join("");
    toc.innerHTML = "<p>En aquesta pàgina</p><ul>" + items + "</ul>";
    const inline = document.createElement("details");
    inline.className = "toc-inline";
    inline.innerHTML = "<summary>En aquesta pàgina</summary><ul>" + items + "</ul>";
    const h1 = body.querySelector("h1");
    const after = h1 && h1.nextElementSibling && h1.nextElementSibling.tagName === "P" ? h1.nextElementSibling : h1;
    if (after) after.after(inline); else body.prepend(inline);
  }

  function spy() {
    const links = toc.querySelectorAll("a");
    if (!links.length) return;
    let current = links[0].dataset.h;
    main.querySelectorAll(".body h2, .body h3").forEach(h => {
      if (h.getBoundingClientRect().top < 140) current = h.id;
    });
    links.forEach(a => a.classList.toggle("active", a.dataset.h === current));
  }

  async function renderPage(page) {
    main.innerHTML = shell(page);
    const body = $(".body", main);
    if (page.auto === "code") {
      await renderCodeIndex(body);
    } else {
      const doc = renderMarkdown(await load(page.id));
      body.append(...doc.childNodes);
    }
    buildToc(page, body);
    if (page.untested) {
      const note = document.createElement("p");
      note.className = "note";
      note.textContent = "Exemples pendents de provar a Android Studio.";
      const h1 = body.querySelector("h1");
      const lead = h1.nextElementSibling && h1.nextElementSibling.tagName === "P" ? h1.nextElementSibling : h1;
      lead.after(note);
    }
    spy();
  }

  async function renderCodeIndex(body) {
    body.innerHTML = "<h1>Fragments de codi</h1><p>Tots els exemples dels apunts, ordenats per tema.</p>" +
      '<div class="filters" role="group" aria-label="Llenguatge">' +
      '<button type="button" data-f="" aria-pressed="true">Tots</button>' +
      '<button type="button" data-f="kotlin" aria-pressed="false">Kotlin</button>' +
      '<button type="button" data-f="xml" aria-pressed="false">XML</button></div>';
    for (const page of pages.filter(p => !p.auto && !p.pending)) {
      const doc = renderMarkdown(await load(page.id));
      const blocks = [...doc.querySelectorAll(".code:not(.code-fill)")];
      if (!blocks.length) continue;
      const group = document.createElement("section");
      group.innerHTML = "<h2>" + esc(page.title) + "</h2>";
      let heading = null, title = null;
      doc.querySelectorAll("h2, h3, .code:not(.code-fill)").forEach(el => {
        if (!el.classList.contains("code")) { heading = el; return; }
        const item = document.createElement("div");
        item.className = "snippet";
        item.dataset.lang = el.dataset.lang;
        if (heading && heading !== title) {
          const h = document.createElement("p");
          h.innerHTML = '<a href="#/' + page.id + "?h=" + heading.id + '">' + esc(heading.textContent) + "</a>";
          item.appendChild(h);
          title = heading;
        }
        item.appendChild(el);
        group.appendChild(item);
      });
      group.querySelector("h2").id = slugify(page.title);
      body.appendChild(group);
    }
    $(".filters", body).addEventListener("click", e => {
      const btn = e.target.closest("button");
      if (!btn) return;
      body.querySelectorAll(".filters button").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      body.querySelectorAll(".snippet").forEach(s => { s.hidden = !!btn.dataset.f && s.dataset.lang !== btn.dataset.f; });
      body.querySelectorAll("section").forEach(g => { g.hidden = !g.querySelector(".snippet:not([hidden])"); });
    });
  }

  /* ---------- Portada ---------- */
  const DEMO = [
    ["root", '<LinearLayout\n    xmlns:android="http://schemas.android.com/apk/res/android"\n    android:layout_width="match_parent"\n    android:layout_height="match_parent"\n    android:orientation="vertical">', "<strong>LinearLayout</strong> col·loca els elements un sota l'altre."],
    ["text", '    <TextView\n        android:layout_width="wrap_content"\n        android:layout_height="wrap_content"\n        android:text="Com et dius?" />', "<strong>TextView</strong> mostra un text que l'usuari no pot editar."],
    ["input", '    <EditText\n        android:layout_width="match_parent"\n        android:layout_height="wrap_content"\n        android:hint="El teu nom" />', "<strong>EditText</strong> és un camp on l'usuari escriu."],
    ["button", '    <Button\n        android:layout_width="wrap_content"\n        android:layout_height="wrap_content"\n        android:text="Saludar" />', "<strong>Button</strong> fa una acció quan es prem."]
  ];

  function renderHome() {
    const code = DEMO.map(([key, xml]) =>
      '<button type="button" class="demo-block" data-el="' + key + '">' + window.colorize(xml, "xml") + "</button>").join("") +
      '<div class="demo-block">' + window.colorize("</LinearLayout>", "xml") + "</div>";
    main.innerHTML = '<div class="home">' +
      "<h1>Apunts d'Android Studio amb Kotlin</h1>" +
      '<p class="lead">Teoria curta i codi clar: per a què serveix cada cosa, com funciona i com s\'escriu.</p>' +
      '<figure class="demo"><div class="demo-code">' + code + "</div>" +
      '<div class="demo-screen"><div class="phone"><div class="root-area" data-el="root">' +
      '<button type="button" class="widget" data-el="text">Com et dius?</button>' +
      '<button type="button" class="widget input" data-el="input">El teu nom</button>' +
      '<button type="button" class="widget button" data-el="button">Saludar</button>' +
      "</div></div></div>" +
      '<figcaption aria-live="polite">Toca el codi o la pantalla per veure què dibuixa cada part.</figcaption></figure>' +
      '<div class="index">' + SITE.sections.map(s =>
        '<section data-section="' + s.id + '"><h2>' + esc(s.title) + "</h2><ul>" + s.pages.map(p =>
          '<li><a href="#/' + p.id + '"><strong>' + esc(p.title) + "</strong><span>" + esc(p.desc) + "</span>" +
          (p.pending ? '<span class="tag">Pendent</span>' : "") + "</a></li>").join("") + "</ul></section>"
      ).join("") + "</div>" +
      "<footer>Apunts redactats amb paraules pròpies. Els enllaços porten a fonts públiques oficials.</footer></div>";
    toc.innerHTML = "";

    const demo = $(".demo", main);
    const caption = $("figcaption", demo);
    const select = key => {
      demo.querySelectorAll("[data-el]").forEach(el => el.classList.toggle("on", el.dataset.el === key));
      caption.innerHTML = DEMO.find(d => d[0] === key)[2];
    };
    const pick = e => {
      const el = e.target.closest("[data-el]");
      if (el) select(el.dataset.el);
    };
    demo.addEventListener("click", pick);
    demo.addEventListener("mouseover", pick);
    demo.addEventListener("focusin", pick);
  }

  /* ---------- Rutes ---------- */
  let shown = null;

  function scrollToHeading(id) {
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
  }

  async function route() {
    const [path, query] = location.hash.replace(/^#\/?/, "").split("?");
    const heading = new URLSearchParams(query || "").get("h");
    setMenu(false);
    if (dialog.open) dialog.close();
    side.querySelectorAll("a").forEach(a => {
      if (a.dataset.id === path) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });

    $(".shell").classList.toggle("is-home", !path);

    if (shown !== path) {
      shown = path;
      const page = byId.get(path);
      try {
        if (!path) renderHome();
        else if (page) await renderPage(page);
        else {
          toc.innerHTML = "";
          main.innerHTML = '<article class="doc"><h1>Aquesta pàgina no existeix</h1><p><a href="#/">Torna a l\'inici</a> o fes servir el cercador.</p></article>';
        }
      } catch (err) {
        toc.innerHTML = "";
        shown = null;
        main.innerHTML = '<article class="doc"><h1>No s\'ha pogut carregar el tema</h1><p>' +
          (location.protocol === "file:"
            ? "Has obert el fitxer directament. Obre un terminal a la carpeta de la web, executa <code>python -m http.server</code> i visita <code>http://localhost:8000</code>."
            : "Comprova que el fitxer existeix a <code>contingut/</code> i torna a carregar la pàgina.") + "</p></article>";
      }
      document.title = (page ? page.title + " | " : "") + "Apunts d'Android Studio amb Kotlin";
    }
    scrollToHeading(heading);
  }

  /* ---------- Cercador ---------- */
  let index = null;
  let selected = 0;

  const plain = s => s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<\/?(details|summary)[^>]*>/g, "").replace(/[`*]/g, "");

  async function buildIndex() {
    const entries = [];
    for (const page of pages.filter(p => !p.auto)) {
      let md;
      try { md = await load(page.id); } catch (e) { continue; }
      const nextSlug = unique(new Map());
      let entry = { page, heading: "", slug: "", text: page.desc + " " };
      let inCode = false;
      for (const line of md.split("\n")) {
        if (line.startsWith("```")) { inCode = !inCode; continue; }
        const m = !inCode && (line.match(/^(#{2,3})\s+(.*)$/) || line.match(/^<summary><(h[23])>(.*?)<\/h[23]><\/summary>$/));
        if (m) {
          entries.push(entry);
          const heading = plain(m[2]).trim();
          entry = { page, heading, slug: nextSlug(heading), text: "" };
        } else if (!line.startsWith("# ")) {
          entry.text += (inCode ? line.replace(GAP, "___") : plain(line)) + " ";
        }
      }
      entries.push(entry);
    }
    return entries;
  }

  function excerpt(text, terms) {
    const folded = fold(text);
    const at = Math.max(0, Math.min(...terms.map(t => folded.indexOf(t)).filter(i => i >= 0), folded.length));
    const start = at >= text.length ? 0 : Math.max(0, at - 40);
    const part = text.slice(start, start + 120);
    const low = fold(part);
    let out = "", i = 0;
    while (i < part.length) {
      const term = terms.find(t => low.startsWith(t, i));
      if (term) { out += "<mark>" + esc(part.slice(i, i + term.length)) + "</mark>"; i += term.length; }
      else { out += esc(part[i]); i += 1; }
    }
    return (start ? "…" : "") + out + (start + 120 < text.length ? "…" : "");
  }

  async function search() {
    const terms = fold(input.value).split(/\s+/).filter(Boolean);
    if (!terms.length) { results.innerHTML = ""; status.textContent = "Escriu una paraula o un tros de codi."; return; }
    index = index || buildIndex();
    const entries = await index;
    if (terms.join() !== fold(input.value).split(/\s+/).filter(Boolean).join()) return;
    const found = entries.map(e => {
      const title = fold(e.page.title + " " + e.heading);
      const all = title + " " + fold(e.text);
      if (!terms.every(t => all.includes(t))) return null;
      return { e, score: terms.filter(t => title.includes(t)).length };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 20);

    status.textContent = found.length
      ? (found.length === 1 ? "1 resultat" : found.length + " resultats")
      : "Cap resultat. Prova amb una paraula més curta.";
    results.innerHTML = found.map(({ e }) =>
      '<li><a href="#/' + e.page.id + (e.slug ? "?h=" + e.slug : "") + '"><strong>' + esc(e.page.title) + "</strong>" +
      (e.heading ? ": " + esc(e.heading) : "") + "<small>" + excerpt(e.text.trim(), terms) + "</small></a></li>").join("");
    selected = 0;
    mark();
  }

  function mark() {
    const links = results.querySelectorAll("a");
    links.forEach((a, i) => a.classList.toggle("sel", i === selected));
    if (links[selected]) links[selected].scrollIntoView({ block: "nearest" });
  }

  function openSearch() {
    setMenu(false);
    if (!dialog.open) dialog.showModal();
    input.select();
    search();
  }

  /* ---------- Esdeveniments ---------- */
  document.addEventListener("click", e => {
    if (e.target.closest(".copy")) copy(e.target.closest(".copy"));
    if (e.target.closest(".quiz-opt")) answer(e.target.closest(".quiz-opt"));
    if (e.target.closest(".quiz-reset")) resetQuiz();
    if (e.target.closest(".fill-check")) checkFill(e.target.closest(".code-fill"), false);
    if (e.target.closest(".fill-show")) checkFill(e.target.closest(".code-fill"), true);
    const skip = e.target.closest(".skip");
    if (skip) { e.preventDefault(); main.focus(); }
    const link = e.target.closest('a[href^="#/"]');
    if (link) {
      if (dialog.open) dialog.close();
      setMenu(false);
      if (link.getAttribute("href") === location.hash) route();
    }
  });
  menuBtn.addEventListener("click", () => setMenu(!side.classList.contains("open")));
  scrim.addEventListener("click", () => setMenu(false));
  $(".search-trigger").addEventListener("click", openSearch);
  $(".search-close", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  input.addEventListener("input", search);
  input.addEventListener("keydown", e => {
    const links = results.querySelectorAll("a");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      selected = Math.max(0, Math.min(links.length - 1, selected + (e.key === "ArrowDown" ? 1 : -1)));
      mark();
    } else if (e.key === "Enter" && links[selected]) {
      e.preventDefault();
      links[selected].click();
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("fill-gap")) {
      e.preventDefault();
      checkFill(e.target.closest(".code-fill"), false);
      return;
    }
    if (e.key === "Escape") setMenu(false);
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    if ((e.key === "/" && !typing) || (e.key === "k" && (e.ctrlKey || e.metaKey))) { e.preventDefault(); openSearch(); }
  });
  $(".theme-btn").addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("tema", root.dataset.theme); } catch (e) { /* sense emmagatzematge */ }
  });
  document.addEventListener("input", e => {
    if (e.target.classList && e.target.classList.contains("fill-gap")) e.target.classList.remove("wrong");
  });
  window.addEventListener("scroll", spy, { passive: true });
  window.addEventListener("hashchange", route);

  buildMenu();
  route();
})();
