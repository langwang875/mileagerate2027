#!/usr/bin/env python3
"""Generate 1200x630 Open Graph cards. Run: python3 scripts/make-og.py"""
from PIL import Image, ImageDraw, ImageFont
import os, json

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "public", "og")
os.makedirs(OUT, exist_ok=True)

FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_REG = "/System/Library/Fonts/Supplemental/Arial.ttf"

W, H = 1200, 630
INK = (11, 27, 43)
GREEN = (34, 106, 85)
LIGHT = (174, 217, 202)
WHITE = (255, 255, 255)
MUTED = (203, 213, 225)

with open(os.path.join(ROOT, "data", "rates.json")) as f:
    data = json.load(f)

rate = data["current"]["business"]
period = data["current"]["periodLabel"]

CARDS = [
    ("home", "IRS Mileage Rate 2027", f"Not published yet \u2014 {rate}\u00a2/mile in effect today", f"{rate}\u00a2", "Updated the day it is announced"),
    ("2027", "IRS Mileage Rate 2027", "Announcement tracker: status, date, what to use now", "2027", "No 2027 rate exists yet"),
    ("calculator", "Mileage Deduction Calculator", "Business miles in, deduction and tax saved out", f"{rate}\u00a2", "Free \u00b7 no sign-up"),
    ("log", "Free Mileage Log", "No account. Log trips, export CSV, print to PDF", "LOG", "Stays in your browser"),
    ("history", "IRS Mileage Rate History", "Every official rate from 2011 to today", "2011", "2011 \u2192 2026, with IRS notices"),
    ("reimbursement", "Mileage Reimbursement Calculator", "What an employer owes, at the IRS rate", f"{rate}\u00a2", "IRS rate or your own"),
]


def wrap(draw, text, font, max_width):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=font) <= max_width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def make(slug, title, sub, badge, pill):
    img = Image.new("RGB", (W, H), INK)
    d = ImageDraw.Draw(img)

    # background accent: soft diagonal band + grid of road dashes
    d.rectangle([0, 0, W, H], fill=INK)
    d.ellipse([W - 520, -260, W + 260, 520], fill=(18, 58, 92))
    for x in range(0, W, 46):
        d.line([(x, H - 92), (x + 22, H - 92)], fill=(30, 62, 92), width=4)

    f_eyebrow = ImageFont.truetype(FONT_BOLD, 26)
    f_title = ImageFont.truetype(FONT_BOLD, 76)
    f_sub = ImageFont.truetype(FONT_REG, 33)
    f_badge = ImageFont.truetype(FONT_BOLD, 132)

    d.text((72, 66), "MILEAGERATE2027", font=f_eyebrow, fill=LIGHT)

    # title, wrapped to 720px
    lines = wrap(d, title, f_title, 720)
    y = 122
    for line in lines[:3]:
        d.text((72, y), line, font=f_title, fill=WHITE)
        y += 88

    # subtitle
    sub_lines = wrap(d, sub, f_sub, 660)
    y += 12
    for line in sub_lines[:3]:
        d.text((72, y), line, font=f_sub, fill=MUTED)
        y += 44

    # pill bottom-left
    f_pill = ImageFont.truetype(FONT_BOLD, 28)
    pw = d.textlength(pill, font=f_pill)
    d.rounded_rectangle([72, H - 138, 72 + pw + 52, H - 76], radius=31, fill=GREEN)
    d.text((98, H - 118), pill, font=f_pill, fill=WHITE)

    # footer line
    d.text((72, H - 44), f"IRS data verified {data['meta']['lastVerifiedHuman']}  ·  Free tools, no sign-up",
           font=ImageFont.truetype(FONT_REG, 22), fill=(148, 163, 184))

    # right side big number
    bx = W - 300
    d.text((bx, 250), badge if len(badge) <= 4 else "", font=f_badge, fill=LIGHT)

    img.save(os.path.join(OUT, f"{slug}.png"), optimize=True)
    print("wrote", slug)


for slug, title, sub, badge, pill in CARDS:
    make(slug, title, sub, badge, pill)
