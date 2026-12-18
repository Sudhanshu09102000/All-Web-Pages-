#!/usr/bin/env python3
"""python patch_video.py <chapter.js> "<iframe code or YouTube link>"
Puts window.VIDEO_IFRAME as the FIRST line of an existing chapter file (above the snippets), replacing any old one.
Keeps a .bak copy. Use "none" as the video to remove it. (No build.py needed.)"""
import sys, re, shutil
if len(sys.argv) != 3: raise SystemExit(__doc__)
f, vid = sys.argv[1], sys.argv[2].strip()
block = ""
if vid.lower() != "none":
    if "<iframe" in vid: code = vid
    else:
        m = re.search(r"(?:youtu\.be/|v=|embed/)([\w-]{11})", vid)
        if not m: raise SystemExit("could not find a YouTube id in: " + vid)
        code = '<iframe src="https://www.youtube.com/embed/%s" title="Chapter video" allowfullscreen style="width:100%%;aspect-ratio:16/9;border:0;border-radius:12px"></iframe>' % m.group(1)
    block = "/* Chapter video */\nwindow.VIDEO_IFRAME = `" + code.replace("`", "") + "`;\n\n"
t = open(f, encoding="utf-8", newline="").read(); nl = "\r\n" if "\r\n" in t else "\n"; t = t.replace("\r\n", "\n")
t = re.sub(r"(?:/\* Chapter video[^\n]*\*/\n)?window\.VIDEO_IFRAME\s*=\s*`.*?`;\n*", "", t, flags=re.S).lstrip("\n")
shutil.copy(f, f + ".bak")
open(f, "w", encoding="utf-8", newline="").write((block + t).replace("\n", nl))
print("video:", "removed" if not block else "added", "->", f)
