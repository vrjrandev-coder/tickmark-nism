#!/usr/bin/env python3
"""Regenerate the 24 chapter-note PDFs from the live bank so concepts, page refs
and counts always match the questions. One bullet per concept (clearest explanation)."""
import re
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
pdfmetrics.registerFont(TTFont("DVS", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("DVSB", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"))

import subprocess, json
dump = subprocess.run(["node","-e",'''
const fs=require("fs");
const o = new Function(fs.readFileSync("assets/bank.js","utf8")+";"+fs.readFileSync("assets/data.js","utf8")+"; return {BANK, CHAPTERS, CH_PAGES, CONCEPTS};")();
console.log(JSON.stringify(o));
'''], capture_output=True, text=True).stdout
D = json.loads(dump)
BANK, CHAPTERS, CH_PAGES, CONCEPTS = D["BANK"], D["CHAPTERS"], D["CH_PAGES"], D["CONCEPTS"]
WORKBOOK = {"pms": "NISM XXI-A workbook, September 2026 version", "mfd": "NISM V-A workbook, March 2026 version"}
EXAM = {"pms": "NISM XXI-A PMS Distributors", "mfd": "NISM V-A Mutual Fund Distributors"}

title = ParagraphStyle("t", fontName="DVSB", fontSize=15, textColor=HexColor("#0b3b36"), spaceAfter=2)
sub = ParagraphStyle("s", fontName="DVS", fontSize=8.5, textColor=HexColor("#5a6b68"), spaceAfter=10)
h = ParagraphStyle("h", fontName="DVSB", fontSize=10, textColor=HexColor("#0b3b36"), spaceBefore=8, spaceAfter=4)
bullet = ParagraphStyle("b", fontName="DVS", fontSize=9, leading=12.5, leftIndent=8, spaceAfter=3)
foot = ParagraphStyle("f", fontName="DVS", fontSize=7.5, textColor=HexColor("#8a9794"), spaceBefore=12)

def clean(t):
    return (t.replace("&","&amp;").replace("<","&lt;").replace(">","&gt;"))

for ex in ["pms","mfd"]:
    for ch in map(str, range(1,13)):
        qs = [q for q in BANK if q["ex"]==ex and str(q["ch"])==ch]
        seen = {}
        for q in qs:  # keep the highest-difficulty explanation per concept
            c = q["c"]
            if c not in seen or q["d"] > seen[c]["d"]:
                seen[c] = q
        doc = SimpleDocTemplate(f"assets/notes/{ex}-ch{ch}.pdf", pagesize=A4,
                                leftMargin=18*mm, rightMargin=18*mm, topMargin=16*mm, bottomMargin=14*mm)
        story = [
            Paragraph(f"Ch {ch} · {CHAPTERS[ex][ch]}", title),
            Paragraph(f"{EXAM[ex]} · Workbook {CH_PAGES[ex][ch]} ({WORKBOOK[ex]})", sub),
            Paragraph("CONCEPTS TESTED IN THIS CHAPTER", h),
        ]
        for c in seen:
            story.append(Paragraph(f"• {CONCEPTS.get(c, c)}", bullet))
        story.append(Paragraph("KEY POINTS", h))
        for c, q in seen.items():
            story.append(Paragraph(f"• {clean(q['e'])}", bullet))
        story.append(Paragraph(f"Tickmark chapter notes · distilled from the live practice bank ({len(qs)} questions on this chapter, 450+ per exam live). Independent practice material; not affiliated with NISM.", foot))
        doc.build(story)
        print(f"{ex}-ch{ch}.pdf  ({len(qs)} questions, {len(seen)} concepts)")
