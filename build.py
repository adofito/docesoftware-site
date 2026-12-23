"""Builds the docesoftware.com site into docs/, the folder GitHub Pages serves. Run: python3 build.py
Change the site's name, address or form addresses in the settings below, then build again."""
import json, re, shutil
from pathlib import Path
NAME = "DOCE Studios"
URL = "https://docesoftware.com"
NEWS_FORM = "https://formspree.io/f/xaejlopl" # address that receives newsletter signups; empty = the form says it isn't open yet
SUPPORT_FORM = "https://formspree.io/f/myejbwnv" # address that receives support messages

R = Path(__file__).parent; D = R/"docs"; src = lambda f: (R/"src"/f).read_text()
shutil.rmtree(D, ignore_errors=True); D.mkdir(); shutil.copytree(R/"assets", D/"assets")
mark = re.search(r"\bMARK\s*=\s*[\"'`]([^\"'`]+)", src("brand.js"))[1]
desc = "Five music apps for Mac, iPad and iPhone: guitar, piano, harmony, ear training and songwriting. See how music works."
fonts = src("fonts.css")
def head(title, path, extra=""):
    return f'''<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}"><meta name="theme-color" content="#F6EFE0">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">{extra}'''
def social(title, path):
    return f'''<link rel="canonical" href="{URL}{path}"><meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{URL}{path}"><meta property="og:image" content="{URL}/link-preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">'''
def swap(s, a, b):
    assert s.count(a) == 1, a
    return s.replace(a, b)

# home
s = src("index.html")
t = f"{NAME}: see how music works"
s = re.sub(r'<meta charset.*?(?=<style>)', lambda m: head(t, "/", social(t, "/"))+"\n", s, count=1, flags=re.S)
s = swap(s, "/*BASE*/", fonts + src("base.css"))
s = swap(s, "© 2026 DOCE Studios. Design preview.", f'© 2026 {NAME}. <a href="/privacy.html">Website privacy</a>')
s = swap(s, '<script src="brand.js"></script>', f'<script>window.SITE={json.dumps(dict(name=NAME, news=NEWS_FORM, support=SUPPORT_FORM))}</script><script src="brand.js"></script>')
(D/"index.html").write_text(s.rstrip()+"\n</body></html>\n")
for f in ("brand.js", "shared.js"): shutil.copy(R/"src"/f, D/f)

# the two small pages share one plain layout
svg = f'<svg viewBox="16 16 208 208" role="img" aria-label="{NAME}"><path fill="currentColor" d="{mark}"/></svg>'
def page(file, title, body, extra=""):
    (D/file).write_text(f'''<!DOCTYPE html>
<html lang="en"><head>{head(title+" | "+NAME, "/"+file, extra)}
<style>{fonts}{src("base.css")}{src("page.css")}</style></head><body>
<header><a href="/" aria-label="{NAME} home">{svg}</a><nav aria-label="Main"><a href="/#apps">Apps</a><a href="/#news">Newsletter</a><a href="/#help">Support</a></nav></header>
<main>{body}</main></body></html>
''')
page("privacy.html", "Website privacy", src("privacy.html").replace("{NAME}", NAME), social("Website privacy | "+NAME, "/privacy.html"))
page("404.html", "Page not found", src("404.html"), '<meta name="robots" content="noindex">')
(D/"favicon.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><path fill="#F3E9D2" d="M0 0h240v240H0z"/><path fill="#0E1A17" d="{mark}"/></svg>')
(D/"robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {URL}/sitemap.xml\n")
(D/"sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{URL}/</loc></url><url><loc>{URL}/privacy.html</loc></url></urlset>\n')
for f in ("link-preview.jpg", "apple-touch-icon.png"):
    if (R/"src"/f).exists(): shutil.copy(R/"src"/f, D/f)
(D/"CNAME").write_text(URL.split("//")[1]+"\n")
(D/".nojekyll").write_text("")
