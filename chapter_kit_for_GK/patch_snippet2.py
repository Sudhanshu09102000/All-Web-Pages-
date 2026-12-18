#!/usr/bin/env python3
"""python patch_snippet2.py <existing_chapter.js> [more.js ...]
Replaces the old SNIPPET 2 inside already-built chapter files with the fixed one from snippets.txt.
(Only SNIPPET 2 is touched: it is cut from its own header up to the header of SNIPPET 3.) Keeps a .bak copy."""
import sys, os, shutil
H = os.path.dirname(os.path.abspath(__file__))
sn = open(os.path.join(H, "snippets.txt"), encoding="utf-8").read()
new = sn[sn.index("/* ═══ SNIPPET 2"):sn.index("/* ═══ SNIPPET 3")].rstrip() + "\n\n"
for f in sys.argv[1:]:
    t = open(f, encoding="utf-8", newline="").read(); nl = "\r\n" if "\r\n" in t else "\n"; t = t.replace("\r\n", "\n")
    a = t.find("/* ═══ SNIPPET 2"); c = t.find("/* ═══ SNIPPET 3", a)
    if a < 0 or c < 0: print("skipped (SNIPPET 2 or 3 not found):", f); continue
    shutil.copy(f, f + ".bak")
    open(f, "w", encoding="utf-8", newline="").write((t[:a] + new + t[c:]).replace("\n", nl)); print("patched:", f)
