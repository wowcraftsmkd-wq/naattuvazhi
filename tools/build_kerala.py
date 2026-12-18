# Builds js/kerala.js from the datameet Kerala boundaries (via github.com/geohacker/kerala,
# CC BY 2.5 India, datameet.org/maps). Run: python3 tools/build_kerala.py <path-to-geojsons>
import json, math, sys
G = sys.argv[1]
ld = lambda n: json.load(open(f'{G}/{n}.geojson'))['features']

DIST = {  # en (data name) -> (id, en, ml)
 'Kasaragod': ('kasaragod','Kasaragod','കാസർകോട്'), 'Kannur': ('kannur','Kannur','കണ്ണൂർ'),
 'Wayanad': ('wayanad','Wayanad','വയനാട്'), 'Kozhikode': ('kozhikode','Kozhikode','കോഴിക്കോട്'),
 'Malappuram': ('malappuram','Malappuram','മലപ്പുറം'), 'Palakkad': ('palakkad','Palakkad','പാലക്കാട്'),
 'Thrissur': ('thrissur','Thrissur','തൃശ്ശൂർ'), 'Ernakulam': ('ernakulam','Ernakulam','എറണാകുളം'),
 'Idukki': ('idukki','Idukki','ഇടുക്കി'), 'Kottayam': ('kottayam','Kottayam','കോട്ടയം'),
 'Alappuzha': ('alappuzha','Alappuzha','ആലപ്പുഴ'), 'Pathanamthitta': ('pathanamthitta','Pathanamthitta','പത്തനംതിട്ട'),
 'Kollam': ('kollam','Kollam','കൊല്ലം'), 'Thiruvanthapuram': ('thiruvananthapuram','Thiruvananthapuram','തിരുവനന്തപുരം'),
 'Thiruvananthapuram': ('thiruvananthapuram','Thiruvananthapuram','തിരുവനന്തപുരം'),
}
# taluk (data name) -> taluk ml, headquarters town (en, ml, names to look for in the census town/village list)
TALUK = {
 'Kasaragod': ('കാസർകോട്', 'Kasaragod','കാസർകോട്', ['Kasaragod']),
 'Hosdurg': ('ഹോസ്ദുർഗ്', 'Kanhangad','കാഞ്ഞങ്ങാട്', ['Kanhangad']),
 'Taliparamba': ('തളിപ്പറമ്പ്', 'Taliparamba','തളിപ്പറമ്പ്', ['Taliparamba']),
 'Kannur': ('കണ്ണൂർ', 'Kannur','കണ്ണൂർ', ['Kannur']),
 'Thalassery': ('തലശ്ശേരി', 'Thalassery','തലശ്ശേരി', ['Thalassery']),
 'Mananthavady': ('മാനന്തവാടി', 'Mananthavady','മാനന്തവാടി', ['Mananthavady']),
 'Vythiri': ('വൈത്തിരി', 'Kalpetta','കൽപ്പറ്റ', ['Kalpetta']),
 'Sulthanbathery': ('സുൽത്താൻ ബത്തേരി', 'Sulthan Bathery','സുൽത്താൻ ബത്തേരി', ['Sulthanbathery','Sulthan Bathery','Sulthanbathery']),
 'Vadakara': ('വടകര', 'Vadakara','വടകര', ['Vadakara']),
 'Kozhikode': ('കോഴിക്കോട്', 'Kozhikode','കോഴിക്കോട്', ['Kozhikode']),
 'Quilandy': ('കൊയിലാണ്ടി', 'Koyilandy','കൊയിലാണ്ടി', ['Quilandy']),
 'Tirur': ('തിരൂർ', 'Tirur','തിരൂർ', ['Tirur']),
 'Ponnani': ('പൊന്നാനി', 'Ponnani','പൊന്നാനി', ['Ponnani']),
 'Ernad': ('ഏറനാട്', 'Manjeri','മഞ്ചേരി', ['Manjeri']),
 'Perinthalmanna': ('പെരിന്തൽമണ്ണ', 'Perinthalmanna','പെരിന്തൽമണ്ണ', ['Perinthalmanna']),
 'Palakkad': ('പാലക്കാട്', 'Palakkad','പാലക്കാട്', ['Palakkad']),
 'Chittur': ('ചിറ്റൂർ', 'Chittur','ചിറ്റൂർ', ['Chittur-Thathamangalam']),
 'Alathur': ('ആലത്തൂർ', 'Alathur','ആലത്തൂർ', ['Alathur']),
 'Ottappalam': ('ഒറ്റപ്പാലം', 'Ottappalam','ഒറ്റപ്പാലം', ['Ottappalam']),
 'Mannarkad': ('മണ്ണാർക്കാട്', 'Mannarkkad','മണ്ണാർക്കാട്', ['Mannarkad-I','Mannarkad','Mannarkkad']),
 'Mukundapuram': ('മുകുന്ദപുരം', 'Irinjalakuda','ഇരിങ്ങാലക്കുട', ['Irinjalakuda']),
 'Kodungallur': ('കൊടുങ്ങല്ലൂർ', 'Kodungallur','കൊടുങ്ങല്ലൂർ', ['Kodungallur']),
 'Chavakkad': ('ചാവക്കാട്', 'Chavakkad','ചാവക്കാട്', ['Chavakkad']),
 'Thrissur': ('തൃശ്ശൂർ', 'Thrissur','തൃശ്ശൂർ', ['Thrissur']),
 'Talappilly': ('തലപ്പിള്ളി', 'Wadakkanchery','വടക്കാഞ്ചേരി', ['Wadakkanchery']),
 'Aluva': ('ആലുവ', 'Aluva','ആലുവ', ['Aluva']),
 'Paravur': ('പറവൂർ', 'North Paravur','പറവൂർ', ['Paravur']),
 'Kochi': ('കൊച്ചി', 'Fort Kochi','ഫോർട്ട് കൊച്ചി', ['Kochi']),
 'Kothamangalam': ('കോതമംഗലം', 'Kothamangalam','കോതമംഗലം', ['Kothamangalam']),
 'Kanayannur': ('കണയന്നൂർ', 'Ernakulam','എറണാകുളം', ['Kochi (M Corp.+OG) (Part)']),
 'Muvattupuzha': ('മൂവാറ്റുപുഴ', 'Muvattupuzha','മൂവാറ്റുപുഴ', ['Muvattupuzha']),
 'Kunnathunad': ('കുന്നത്തുനാട്', 'Perumbavoor','പെരുമ്പാവൂർ', ['Perumbavoor']),
 'Udumbanchola': ('ഉടുമ്പൻചോല', 'Nedumkandam','നെടുങ്കണ്ടം', ['Nedumkandam','Kalkoonthal']),
 'Peerumade': ('പീരുമേട്', 'Peerumade','പീരുമേട്', ['Peerumade','Peermade']),
 'Devikulam': ('ദേവികുളം', 'Devikulam','ദേവികുളം', ['Devikulam','Kannan Devan Hills']),
 'Thodupuzha': ('തൊടുപുഴ', 'Thodupuzha','തൊടുപുഴ', ['Thodupuzha']),
 'Meenachil': ('മീനച്ചിൽ', 'Pala','പാലാ', ['Palai']),
 'Vaikom': ('വൈക്കം', 'Vaikom','വൈക്കം', ['Vaikom']),
 'Kottayam': ('കോട്ടയം', 'Kottayam','കോട്ടയം', ['Kottayam']),
 'Kanjirappally': ('കാഞ്ഞിരപ്പള്ളി', 'Kanjirappally','കാഞ്ഞിരപ്പള്ളി', ['Kanjirappally']),
 'Changanassery': ('ചങ്ങനാശ്ശേരി', 'Changanassery','ചങ്ങനാശ്ശേരി', ['Changanassery']),
 'Mavelikkara': ('മാവേലിക്കര', 'Mavelikkara','മാവേലിക്കര', ['Mavelikkara']),
 'Cherthala': ('ചേർത്തല', 'Cherthala','ചേർത്തല', ['Cherthala']),
 'Karthikappally': ('കാർത്തികപ്പള്ളി', 'Haripad','ഹരിപ്പാട്', ['Haripad']),
 'Chengannur': ('ചെങ്ങന്നൂർ', 'Chengannur','ചെങ്ങന്നൂർ', ['Chengannur']),
 'Ambalappuzha': ('അമ്പലപ്പുഴ', 'Alappuzha','ആലപ്പുഴ', ['Alappuzha']),
 'Kuttanad': ('കുട്ടനാട്', 'Mankombu','മങ്കൊമ്പ്', ['Mankombu','Pulinkunnu']),
 'Adoor': ('അടൂർ', 'Adoor','അടൂർ', ['Adoor']),
 'Ranni': ('റാന്നി', 'Ranni','റാന്നി', ['Ranni']),
 'Mallappally': ('മല്ലപ്പള്ളി', 'Mallappally','മല്ലപ്പള്ളി', ['Mallappally']),
 'Thiruvalla': ('തിരുവല്ല', 'Thiruvalla','തിരുവല്ല', ['Thiruvalla']),
 'Kozhenchery': ('കോഴഞ്ചേരി', 'Pathanamthitta','പത്തനംതിട്ട', ['Pathanamthitta']),
 'Pathanapuram': ('പത്തനാപുരം', 'Pathanapuram','പത്തനാപുരം', ['Pathanapuram']),
 'Kunnathur': ('കുന്നത്തൂർ', 'Sasthamcotta','ശാസ്താംകോട്ട', ['Sasthamcotta','Sasthamkotta']),
 'Karunagappally': ('കരുനാഗപ്പള്ളി', 'Karunagappally','കരുനാഗപ്പള്ളി', ['Karunagappally']),
 'Kottarakkara': ('കൊട്ടാരക്കര', 'Kottarakkara','കൊട്ടാരക്കര', ['Kottarakkara']),
 'Kollam': ('കൊല്ലം', 'Kollam','കൊല്ലം', ['Kollam (m+og) (part)']),
 'Thiruvananthapuram': ('തിരുവനന്തപുരം', 'Thiruvananthapuram','തിരുവനന്തപുരം', ['Trivandrum']),
 'Neyyattinkara': ('നെയ്യാറ്റിൻകര', 'Neyyattinkara','നെയ്യാറ്റിൻകര', ['Neyyattinkara']),
 'Chirayinkeezhu': ('ചിറയിൻകീഴ്', 'Attingal','ആറ്റിങ്ങൽ', ['Attingal']),
 'Nedumangad': ('നെടുമങ്ങാട്', 'Nedumangad','നെടുമങ്ങാട്', ['Nedumangad']),
}
# other well-known towns that are census towns in this data (taluk, en, ml, census name)
EXTRA = [
 ('Ernad','Malappuram','മലപ്പുറം','Malappuram'), ('Chavakkad','Guruvayur','ഗുരുവായൂർ','Guruvayoor'),
 ('Mukundapuram','Chalakudy','ചാലക്കുടി','Chalakudy'), ('Talappilly','Kunnamkulam','കുന്നംകുളം','Kunnamkulam'),
 ('Aluva','Angamaly','അങ്കമാലി','Angamaly'), ('Karthikappally','Kayamkulam','കായംകുളം','Kayamkulam'),
 ('Pathanapuram','Punalur','പുനലൂർ','Punalur'), ('Chirayinkeezhu','Varkala','വർക്കല','Varkala'),
 ('Ottappalam','Shoranur','ഷൊർണൂർ','Shoranur'), ('Taliparamba','Payyannur','പയ്യന്നൂർ','Payyannur'),
 ('Meenachil','Erattupetta','ഈരാറ്റുപേട്ട','Erattupetta'), ('Kanayannur','Thrippunithura','തൃപ്പൂണിത്തുറ','Thrippunithura'),
 ('Kozhikode','Feroke','ഫറോക്ക്','Feroke'), ('Thalassery','Koothuparamba','കൂത്തുപറമ്പ്','Koothuparamba'),
 ('Thalassery','Mattannur','മട്ടന്നൂർ','Mattannur'), ('Kanayannur','Kalamassery','കളമശ്ശേരി','Kalamassery'),
 ('Ernad','Nilambur','നിലമ്പൂർ','Nilambur'), ('Ernad','Kondotty','കൊണ്ടോട്ടി','Kondotty'),
 ('Udumbanchola','Kattappana','കട്ടപ്പന','Kattappana'), ('Peerumade','Kumily','കുമളി','Kumily'),
 ('Ottappalam','Pattambi','പട്ടാമ്പി','Pattambi'), ('Aluva','Kalady','കാലടി','Kalady'),
 ('Devikulam','Munnar','മൂന്നാർ','Kannan Devan Hills'),
]
# the look of a place: high range (tea), backwater, coast is worked out from the coastline below
HIGH = {'Devikulam','Udumbanchola','Peerumade','Mananthavady','Vythiri','Sulthanbathery'}
BACKWATER = {'Kuttanad','Ambalappuzha','Cherthala','Vaikom','Kochi','Karthikappally','Kanayannur','Paravur','Kollam','Karunagappally'}
RUBBER = {'Meenachil','Kanjirappally','Kottayam','Thodupuzha','Muvattupuzha','Kothamangalam','Ranni','Mallappally','Kozhenchery','Adoor','Pathanapuram','Kottarakkara','Changanassery'}
PLAINS = {'Palakkad','Chittur','Alathur'}

def rings(geom):
    if geom['type'] == 'Polygon': return [geom['coordinates'][0]]
    return [p[0] for p in geom['coordinates']]
def area(r): return sum(r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1] for i in range(len(r)-1))/2
def centroid(geom):
    best = max(rings(geom), key=lambda r: abs(area(r))); A = area(best); cx = cy = 0
    for i in range(len(best)-1):
        f = best[i][0]*best[i+1][1]-best[i+1][0]*best[i][1]; cx += (best[i][0]+best[i+1][0])*f; cy += (best[i][1]+best[i+1][1])*f
    return (cx/(6*A), cy/(6*A))
def dp(pts, tol):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; dmax, k = 0, 0
    for i in range(1, len(pts)-1):
        p = pts[i]; dx, dy = b[0]-a[0], b[1]-a[1]; L = math.hypot(dx, dy) or 1e-12
        d = abs(dy*p[0]-dx*p[1]+b[0]*a[1]-b[1]*a[0])/L
        if d > dmax: dmax, k = d, i
    if dmax > tol: return dp(pts[:k+1], tol)[:-1] + dp(pts[k:], tol)
    return [a, b]
def simp(geom, tol, minA=0.0004):
    out = []
    for r in rings(geom):
        if abs(area(r)) < minA: continue
        k = max(range(len(r)), key=lambda i: (r[i][0]-r[0][0])**2 + (r[i][1]-r[0][1])**2)
        s = dp(r[:k+1], tol)[:-1] + dp(r[k:], tol)
        if len(s) >= 4: out.append([[round(q[0], 3), round(q[1], 3)] for q in s])
    return out

state = ld('state')[0]['geometry']
coast = []  # the western edge of the state outline is the sea coast: for each 0.01° of latitude, the westmost point
spts = [p for r in rings(state) for p in r]
# scan each line of latitude: where it first meets the state outline from the west is the sea coast
for lat1000 in range(8200, 12800, 4):
    y = lat1000/1000; xs = []
    for r in rings(state):
        for i in range(len(r)-1):
            (x1, y1), (x2, y2) = r[i][:2], r[i+1][:2]
            if (y1 <= y < y2) or (y2 <= y < y1): xs.append(x1 + (y-y1)*(x2-x1)/(y2-y1))
    if xs: coast.append((min(xs), y))
KM = lambda a, b: math.hypot((a[0]-b[0])*111.32*math.cos(math.radians(a[1])), (a[1]-b[1])*110.57)
def coast_info(p):
    c = min(coast, key=lambda q: KM(p, q)); return KM(p, c), c

villages = ld('village')
byname = {}
for f in villages:
    byname.setdefault(f['properties']['NAME'].lower(), []).append(f)
def find(names, taluk):
    for n in names:
        for f in byname.get(n.lower(), []):
            if f['properties']['SUB_DIST'] == taluk or len(byname[n.lower()]) == 1: return f
    return None

districts = []
for f in ld('district'):
    did, en, ml = DIST[f['properties']['DISTRICT']]
    districts.append({'id': did, 'en': en, 'ml': ml, 'poly': simp(f['geometry'], 0.006)})
order = ['kasaragod','kannur','wayanad','kozhikode','malappuram','palakkad','thrissur','ernakulam','idukki','kottayam','alappuzha','pathanamthitta','kollam','thiruvananthapuram']
districts.sort(key=lambda d: order.index(d['id']))

taluks, towns, missing = [], [], []
def slug(s): return ''.join(ch for ch in s.lower() if ch.isalnum())
for f in ld('taluk'):
    t = f['properties']['TALUK']
    if any(x['en'] == t for x in taluks): continue
    tml, hen, hml, look = TALUK[t]
    did = DIST[f['properties']['DISTRICT']][0]
    hit = find(look, t)
    at = centroid(hit['geometry']) if hit else centroid(f['geometry'])
    if not hit: missing.append(t)
    taluks.append({'id': slug(t), 'en': t, 'ml': tml, 'd': did, 'poly': simp(f['geometry'], 0.004)})
    towns.append({'id': 'mannarkkad' if t == 'Mannarkad' else slug(hen), 'en': hen, 'ml': hml, 'taluk': slug(t), 'd': did, 'hq': True,
                  'at': [round(at[0], 4), round(at[1], 4)], 'exact': bool(hit), '_t': t})
for t, en, ml, cn in EXTRA:
    hit = find([cn], t); assert hit, cn
    at = centroid(hit['geometry']); tk = next(x for x in taluks if x['en'] == t)
    towns.append({'id': slug(en), 'en': en, 'ml': ml, 'taluk': tk['id'], 'd': tk['d'], 'hq': False, 'at': [round(at[0], 4), round(at[1], 4)], 'exact': en != 'Munnar', '_t': t})
for tw in towns:
    km, c = coast_info(tw['at']); t = tw.pop('_t')
    tw['coastKm'] = round(km, 1)
    # bearing to the sea in game axes (x east, z south)
    dx = (c[0]-tw['at'][0])*111.32*math.cos(math.radians(tw['at'][1])); dz = -(c[1]-tw['at'][1])*110.57
    tw['seaDir'] = round(math.atan2(dx, dz), 3)
    tw['feel'] = 'high' if t in HIGH else 'backwater' if t in BACKWATER and km < 12 else 'coast' if km < 4 else 'rubber' if t in RUBBER else 'plains' if t in PLAINS else 'midland'
# nearest towns, for the direction boards at each town
for tw in towns:
    near = sorted((KM(tw['at'], o['at']), o['id']) for o in towns if o is not tw)
    tw['near'] = [i for _, i in near[:4]]
print('taluks', len(taluks), 'towns', len(towns), 'no exact spot:', missing, file=sys.stderr)
js = '''// നാട്ടുവഴി — all of Kerala: 14 districts, their taluks and towns.
// Built by tools/build_kerala.py from the datameet Kerala boundaries (datameet.org/maps,
// via github.com/geohacker/kerala, CC BY 2.5 India). Positions are [longitude, latitude].
// "exact": the town's own census-town or village outline was found; otherwise the taluk's centre is used.
// This boundary set is from the 2011 census, before the newer taluks were split off.
'''
js += 'export const DISTRICTS = ' + json.dumps(districts, ensure_ascii=False, separators=(',', ':')) + ';\n'
js += 'export const TALUKS = ' + json.dumps(taluks, ensure_ascii=False, separators=(',', ':')) + ';\n'
js += 'export const KTOWNS = ' + json.dumps(towns, ensure_ascii=False, separators=(',', ':')) + ';\n'
js += 'export const COAST = ' + json.dumps([[round(x, 3), round(y, 3)] for x, y in dp(coast, 0.004)], separators=(',', ':')) + ';\n'
open(sys.argv[2], 'w').write(js)
