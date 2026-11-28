#!/usr/bin/env python3
"""Build the standalone worksheet apps: python3 grammar-src/build.py"""
import pathlib
SRC = pathlib.Path(__file__).parent
OUT = SRC.parent
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Zen+Maru+Gothic:wght@500;700;900&display=swap" rel="stylesheet">'
APPS = [("wh.js", "wh-question-master.html", "疑問詞＋疑問詞句マスター"),
        ("prep.js", "preposition-master.html", "前置詞イメージマスター")]
css = (SRC / "engine.css").read_text()
kit = (SRC / "svgkit.js").read_text()
eng = (SRC / "engine.js").read_text()
for data, out, title in APPS:
    p = SRC / data
    if not p.exists():
        continue
    html = f"""<!DOCTYPE html>
<html lang="ja"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>{FONTS}
<style>{css}</style></head><body>
<script>
{kit}
{eng.split('(() => {', 1)[0]}
{p.read_text()}
(() => {{{eng.split('(() => {', 1)[1]}
</script></body></html>
"""
    (OUT / out).write_text(html)
    print("built", out, len(html) // 1024, "KB")
