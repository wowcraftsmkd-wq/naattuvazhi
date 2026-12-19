#!/usr/bin/env python3
"""List Malayalam text in the game that has no English yet in js/i18n_en.js.
Run from the repo root: python3 tools/i18n_check.py"""
import re, glob, json
ML = re.compile(r'[\u0D00-\u0D7F]')
LIT = re.compile(r"'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"|`(?:[^`\\]|\\.)*`")
src = open('js/i18n_en.js', encoding='utf-8').read()
known = {json.loads(m.group(1)) for m in re.finditer(r'^\s*("(?:[^"\\]|\\.)*"):', src, re.M)}
def exprs(body):
    out, i = [], 0
    while i < len(body):
        if body.startswith('${', i):
            d, j = 0, i
            while j < len(body):
                if body[j] == '{': d += 1
                elif body[j] == '}':
                    d -= 1
                    if d == 0: break
                j += 1
            out.append(body[i + 2:j]); i = j + 1
        else: i += 1
    return out
def segs(lit):
    body = lit[1:-1]
    if lit[0] == '`':
        for e in exprs(body): yield from scan(e)
        n = [0]
        def ph(m): r = '{%d}' % n[0]; n[0] += 1; return r
        body = re.sub(r'\$\{(?:[^{}]|\{[^{}]*\})*\}', ph, body)
    for a in re.findall(r'(?:placeholder|title|aria-label|label)="([^"]*)"', body):
        if ML.search(a): yield a.strip()
    for part in re.split(r'<[^>]*>', body):
        for line in part.split('\\n'):
            s = re.sub(r'\s+', ' ', line).strip()
            k = iter(range(99)); s = re.sub(r'\{\d+\}', lambda m: '{%d}' % next(k), s)
            if ML.search(s): yield s
def scan(text):
    for lit in LIT.findall(text): yield from segs(lit)
missing = {}
for f in sorted(glob.glob('js/*.js')) + ['index.html', 'dashboard.html']:
    if f.endswith(('kerala.js', 'i18n_en.js')): continue
    t = re.sub(r'^\s*//.*$', '', open(f, encoding='utf-8').read(), flags=re.M)
    for s in scan(t):
        if s not in known: missing.setdefault(s, f)
for s, f in missing.items(): print(f'{f}: {s}')
print(f'{len(missing)} without English (names of places, shops and towns are learned from their own English while the game runs)')
