// Ressaltat de sintaxi petit per a Kotlin i XML.
(function () {
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const KOTLIN = {
    re: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])')|(\b(?:package|import|class|interface|object|fun|val|var|if|else|when|for|while|do|return|in|is|as|null|true|false|this|super|override|private|public|protected|internal|open|abstract|data|sealed|enum|companion|lateinit|by|break|continue|try|catch|finally|throw|constructor|init|const|suspend)\b|@[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?[fFL]?\b)|(\b[A-Z][A-Za-z0-9_]*\b)|(\b[a-z_]\w*(?=\s*[({]))/g,
    classes: ["t-com", "t-str", "t-key", "t-num", "t-type", "t-fn"]
  };
  const XML = {
    re: /(<!--[\s\S]*?-->|<\?[\s\S]*?\?>)|("[^"]*")|(<\/?[A-Za-z_][\w.:-]*|\/?>)|([A-Za-z_][\w.:-]*(?==))/g,
    classes: ["t-com", "t-str", "t-key", "t-type"]
  };

  window.colorize = function (code, lang) {
    const rules = lang === "kotlin" ? KOTLIN : lang === "xml" ? XML : null;
    if (!rules) return esc(code);
    let out = "", last = 0, m;
    rules.re.lastIndex = 0;
    while ((m = rules.re.exec(code)) !== null) {
      const group = m.slice(1).findIndex(g => g !== undefined);
      out += esc(code.slice(last, m.index));
      out += '<span class="' + rules.classes[group] + '">' + esc(m[0]) + "</span>";
      last = m.index + m[0].length;
    }
    return out + esc(code.slice(last));
  };
})();
