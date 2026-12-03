#!/usr/bin/env python3
"""Revisió abans de publicar. Executa des de la carpeta de la web:

    python eines/revisa.py

Comprova dades sensibles, fitxers prohibits, temes del menú i enllaços interns.
És una ajuda: no substitueix llegir el que publiques (per exemple, els noms de persones).
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IGNORE = ("assets/vendor/", "assets/fonts/", "eines/", ".git/")
FORBIDDEN = {".pdf", ".ppt", ".pptx", ".doc", ".docx", ".odt", ".odp", ".zip", ".jks", ".keystore"}
PATTERNS = {
    "correu electrònic": r"[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}",
    "clau d'API de Google": r"AIza[0-9A-Za-z_-]{30,}",
    "token": r"\b(?:ghp_|github_pat_|sk-)[A-Za-z0-9_-]{16,}",
    "clau privada": r"BEGIN [A-Z ]*PRIVATE KEY",
    "telèfon": r"(?<![\w.])(?:\+34[ -]?)?[6789]\d{2}(?:[ -]?\d{3}){2}(?![\w.])",
    "ruta de l'ordinador": r"(?:C:\\Users\\|/home/|/Users/)[A-Za-z0-9._-]+",
}

problems = []
for path in sorted(ROOT.rglob("*")):
    rel = path.relative_to(ROOT).as_posix()
    if not path.is_file() or rel.startswith(IGNORE):
        continue
    if path.suffix.lower() in FORBIDDEN or path.name in {"local.properties", "google-services.json", ".env"}:
        problems.append(f"{rel}: aquest fitxer no s'ha de publicar")
        continue
    if path.suffix.lower() not in {".md", ".js", ".html", ".css", ".txt", ".json", ".xml", ".kt"}:
        continue
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        for name, pattern in PATTERNS.items():
            if re.search(pattern, line):
                problems.append(f"{rel}:{number}: possible {name}")

config = (ROOT / "config.js").read_text(encoding="utf-8")
ids = re.findall(r'id:\s*"([\w-]+/[\w-]+)"[^\n}]*', config)
auto = set(re.findall(r'id:\s*"([\w-]+/[\w-]+)"[^\n}]*auto:', config))
for pid in ids:
    if pid not in auto and not (ROOT / "contingut" / f"{pid}.md").is_file():
        problems.append(f"config.js: falta el fitxer contingut/{pid}.md")
if len(ids) != len(set(ids)):
    problems.append("config.js: hi ha temes repetits")

for path in sorted((ROOT / "contingut").rglob("*.md")):
    pid = path.relative_to(ROOT / "contingut").with_suffix("").as_posix()
    if pid not in ids:
        problems.append(f"contingut/{pid}.md: no surt al menú (config.js)")
    for target in re.findall(r"\]\(#/([^)?]*)", path.read_text(encoding="utf-8")):
        if target and target not in ids:
            problems.append(f"contingut/{pid}.md: enllaç intern trencat a #/{target}")

if problems:
    print("Cal revisar:")
    print("\n".join(f"  - {p}" for p in problems))
    sys.exit(1)
print(f"Correcte: {len(ids)} temes al menú, sense avisos.")
