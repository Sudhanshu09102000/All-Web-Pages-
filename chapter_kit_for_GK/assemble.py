#!/usr/bin/env python3
"""python assemble.py <body.js> <output.js> [video]
body.js = what Claude writes: the '/* Field: ... */' line, window.TEST_DATA = {...};, window.IMG_PROMPTS = ...;, /* CHANGE LOG */
This script puts (optional) VIDEO_IFRAME first, then SNIPPETS 1-4 (verbatim from snippets.txt), then the body,
and CHECKS the result. Exit code 1 = problems found (fix the body and run again)."""
import sys, os, re, json, subprocess, tempfile
H = os.path.dirname(os.path.abspath(__file__))
if len(sys.argv) < 3: raise SystemExit(__doc__)
body_f, out_f = sys.argv[1], sys.argv[2]
video = sys.argv[3] if len(sys.argv) > 3 else ""
sn = open(os.path.join(H, "snippets.txt"), encoding="utf-8").read()
snip = sn[sn.index("/* ═══ SNIPPET 1"):sn.index("/* ═══ END SNIPPETS")].rstrip() + "\n\n"
body = open(body_f, encoding="utf-8").read().replace("\r\n", "\n")
vb = ""
if video and video.lower() != "none":
    m = re.search(r'(?:youtu\.be/|v=|embed/)([\w-]{11})', video)
    src = ("https://www.youtube.com/embed/" + m.group(1)) if m and "<iframe" not in video else None
    code = video if "<iframe" in video else '<iframe src="%s" title="Chapter video" allowfullscreen style="width:100%%;aspect-ratio:16/9;border:0;border-radius:12px"></iframe>' % src
    vb = "/* Chapter video */\nwindow.VIDEO_IFRAME = `" + code.replace("`", "") + "`;\n\n"
open(out_f, "w", encoding="utf-8").write(vb + snip + body.lstrip("\n"))

# ---- checks (run the body in node) ----
chk = r'''
const fs=require("fs"),vm=require("vm");
const src=fs.readFileSync(process.argv[2],"utf8");
const i=src.indexOf("/* Field:"); const body=src.slice(i>=0?i:src.indexOf("window.TEST_DATA"));
const w={}; vm.runInNewContext(body,{window:w,Object});
const D=w.TEST_DATA, P=w.IMG_PROMPTS||{}; const bad=[]; const keys=Object.keys(D).map(Number);
keys.forEach((k,n)=>{ if(k!==n+1) bad.push("numbering breaks at "+k+" (expected "+(n+1)+")"); });
let c=0,q=0,imgs=new Set();
keys.forEach(k=>{const e=D[k];
 if(e.type==="concept"){c++;
  for(const f of ["icon","accent","title","html"]) if(!e[f]) bad.push(k+": concept missing "+f);
  if(e.pauseTimer!==true) bad.push(k+": pauseTimer must be true");
  (e.html.match(/src="([^"]+)"/g)||[]).forEach(s=>imgs.add(s.slice(5,-1)));
  if((e.html.match(/`/g)||[]).length) bad.push(k+": backtick inside html");
  if(!/cp-lead/.test(e.html)) bad.push(k+": no cp-lead");
  if(k>1 && !/cp-note exam/.test(e.html)) bad.push(k+": no cp-note exam");
 } else {q++;
  if(!e.questext) bad.push(k+": no questext");
  if(!Array.isArray(e.options)||e.options.length!==4) bad.push(k+": need exactly 4 options");
  else if(new Set(e.options).size!==4) bad.push(k+": duplicate options");
  if(!["1","2","3","4"].includes(e.correct)) bad.push(k+": correct must be a string 1-4");
  if(!/^✅/.test(e.exptext||"")||!/📌/.test(e.exptext)||!/❌/.test(e.exptext)) bad.push(k+": exptext needs ✅ 📌 ❌");
 }});
if(keys.length&&D[keys[0]].type!=="concept") bad.push("page 1 must be the overview");
const t1=D[1]||{}; if(!t1.thumb||!t1.yt) bad.push("page 1 needs thumb and yt");
else { for(const f of ["title","altTitles","description","tags","hashtags","thumbText","pinnedComment","communityPost","chapters","playlist"]) if(!t1.yt[f]) bad.push("yt."+f+" missing");
  if(t1.thumb.image) imgs.add(t1.thumb.image);
  const st=[...(t1.html.matchAll(/<div class="cp-stat"><b>([^<]+)<\/b>/g))].map(m=>m[1]);
  if(st[0]!==String(c-1)) bad.push("overview says "+st[0]+" concept pages, real count is "+(c-1));
  if(st[1]!==String(q)) bad.push("overview says "+st[1]+" questions, real count is "+q);
  const mins=2*(c-1)+q; if(st[2]&&!st[2].includes(String(mins))) bad.push("overview time should be about ~"+mins+" min");
}
imgs.forEach(s=>{ if(!P[s]) bad.push("image has no IMG_PROMPTS entry: "+s); });
Object.keys(P).forEach(s=>{ if(!imgs.has(s)) bad.push("IMG_PROMPTS entry never used: "+s); });
console.log(JSON.stringify({concepts:c-1,questions:q,images:imgs.size,bad}));
'''
f = tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8"); f.write(chk); f.close()
r = subprocess.run(["node", f.name, out_f], capture_output=True, text=True)
if r.returncode: print("SYNTAX/RUN ERROR:\n" + r.stderr[-1500:]); sys.exit(1)
res = json.loads(r.stdout.strip().splitlines()[-1])
print("built %s | %d concept pages (+overview) | %d questions | %d images" % (out_f, res["concepts"], res["questions"], res["images"]))
for b in res["bad"]: print("  PROBLEM:", b)
sys.exit(1 if res["bad"] else 0)
