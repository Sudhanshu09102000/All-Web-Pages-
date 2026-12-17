#!/usr/bin/env python3
"""python patch_video.py <chapter.js> "<iframe code or YouTube link>"
For chapter files that already exist: puts window.VIDEO_IFRAME as the FIRST line of the file (above the snippets),
replacing any old VIDEO_IFRAME line wherever it is. Keeps a .bak copy. Use "none" as the video to remove it."""
import sys, os, re, shutil, tempfile
H = os.path.dirname(os.path.abspath(__file__))
if len(sys.argv) != 3: raise SystemExit(__doc__)
f, vid = sys.argv[1], sys.argv[2]
d = tempfile.mkdtemp(); open(os.path.join(d, "video.txt"), "w", encoding="utf-8").write("" if vid.lower() == "none" else vid)
src = open(os.path.join(H, "build.py"), encoding="utf-8").read()
i = src.index("def video_block"); j = src.index("VID, vid_info")
ns = {"os": os, "re": re}; exec(src[i:j], ns)
block, info = ns["video_block"](d)
t = open(f, encoding="utf-8", newline="").read(); nl = "\r\n" if "\r\n" in t else "\n"; t = t.replace("\r\n", "\n")
t = re.sub(r"(?:/\* Chapter video[^\n]*\*/\n)?window\.VIDEO_IFRAME\s*=\s*`.*?`;\n*", "", t, flags=re.S).lstrip("\n")
shutil.copy(f, f + ".bak")
open(f, "w", encoding="utf-8", newline="").write((block + t).replace("\n", nl))
print("video:", info, "->", f)
