# Writes the version of every game file into index.html (import map), so phones fetch the new files right after an update
import os, re, hashlib, json
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
imp = {"three": "./vendor/three.js"}
for d in ['js', 'vendor/gltf']:
    for f in sorted(os.listdir(os.path.join(root, d))):
        if f.endswith('.js'):
            h = hashlib.sha1(open(os.path.join(root, d, f), 'rb').read()).hexdigest()[:8]
            imp[f'./{d}/{f}'] = f'./{d}/{f}?v={h}'
p = os.path.join(root, 'index.html'); s = open(p, encoding='utf-8').read()
s = re.sub(r'<script type="importmap">.*?</script>', '<script type="importmap">' + json.dumps({"imports": imp}, separators=(',', ':')) + '</script>', s, flags=re.S)
mh = imp['./js/main.js'].split('=')[1]
s = re.sub(r'<script type="module" src="js/main\.js[^"]*"></script>', f'<script type="module" src="js/main.js?v={mh}"></script>', s)
open(p, 'w', encoding='utf-8').write(s)
print('busted', len(imp))
