// Kooval Kozhi "പഠിക്കാം" mode: a picture or a letter waits at each gap; the child says its name and the hen jumps.
// Names in Malayalam are prerecorded (sounds/hen/learn/<k>.mp3); English names use the phone's own voice.
// Listening uses the browser's speech recognition (Chrome: Google's servers; Safari/iPhone: Apple's). Nothing is kept by the game.

// three small pictures that have no emoji
const SVG = {
  chakka: `<svg viewBox="0 0 100 100"><path d="M50 8 q4 -6 9 -2" stroke="#6b4a22" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="56" rx="32" ry="40" fill="#8fae2e"/><ellipse cx="42" cy="46" rx="16" ry="22" fill="#a8c43c" opacity=".7"/>${Array.from({ length: 46 }, (_, i) => { const a = i * 2.4, r = 6 + (i % 8) * 3.6; const x = 50 + Math.cos(a) * r * 1.0, y = 56 + Math.sin(a) * r * 1.25; return `<path d="M${(x - 2.2).toFixed(1)} ${(y + 1.6).toFixed(1)} l2.2 -3.4 l2.2 3.4z" fill="#5f7d1c" opacity=".75"/>`; }).join('')}</svg>`,
  vilakku: `<svg viewBox="0 0 100 100"><defs><linearGradient id="vk" x1="0" x2="1"><stop offset="0" stop-color="#a8781c"/><stop offset=".45" stop-color="#ffd872"/><stop offset="1" stop-color="#b8862a"/></linearGradient></defs><ellipse cx="50" cy="93" rx="30" ry="5" fill="url(#vk)"/><path d="M28 92 q22 -14 44 0z" fill="url(#vk)"/><rect x="46" y="38" width="8" height="48" rx="3" fill="url(#vk)"/><circle cx="50" cy="66" r="6" fill="url(#vk)"/><path d="M24 36 q26 14 52 0 l-6 -4 q-20 8 -40 0z" fill="url(#vk)"/><path d="M44 30 l6 -18 l6 18z" fill="url(#vk)"/>${[30, 40, 60, 70].map(x => `<path d="M${x} 30 q-4 -9 0 -16 q4 7 0 16z" fill="#ffb020"/><path d="M${x} 29 q-2 -5 0 -9 q2 4 0 9z" fill="#fff4b0"/>`).join('')}</svg>`,
  oonjal: `<svg viewBox="0 0 100 100"><path d="M4 14 q46 -12 92 2" stroke="#6b4a22" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M60 12 q8 -8 18 -6 q-6 6 -18 6z M20 14 q-8 -9 -18 -5 q8 6 18 5z" fill="#3f9a34"/><line x1="34" y1="13" x2="30" y2="74" stroke="#d8b06a" stroke-width="2.5"/><line x1="66" y1="15" x2="70" y2="74" stroke="#d8b06a" stroke-width="2.5"/><rect x="24" y="72" width="52" height="7" rx="3" fill="#c0392b"/><ellipse cx="50" cy="95" rx="26" ry="3.5" fill="rgba(0,0,0,.15)"/></svg>`,
};
export const pic = p => SVG[p] ? `<span class="hPicSvg">${SVG[p]}</span>` : `<span class="hPicEmo">${p}</span>`;

// k: sound file name + first Manglish spelling; a: more ways a Malayalam recognizer or an English one may write the Malayalam name; e: English name(s)
const I = (k, ml, picture, en, a = [], ex = {}) => ({ k, ml, pic: picture, en: [].concat(en), a: [k, ...a], ...ex });
export const PACKS = [
  { id: 'fruit', icon: '🥭', ml: 'പഴങ്ങൾ', en: 'Fruits', items: [
    I('maanga', 'മാങ്ങ', '🥭', 'mango', ['manga', 'mangga', 'manka', 'മാങ്ങാ', 'മാങ്ക', 'mango']),
    I('chakka', 'ചക്ക', 'chakka', 'jackfruit', ['chaka', 'chakka', 'chukka', 'chacka', 'jack fruit', 'ചക്കാ']),
    I('pazham', 'പഴം', '🍌', 'banana', ['pazam', 'palam', 'pazhum', 'pasam', 'pallam', 'parham', 'balam', 'banana', 'പഴം']),
    I('apple', 'ആപ്പിൾ', '🍎', 'apple', ['apil', 'appil', 'aappil', 'ആപ്പിള്']),
    I('munthiri', 'മുന്തിരി', '🍇', ['grapes', 'grape'], ['munthri', 'mundiri', 'munthiri', 'monthiri', 'grapes']),
    I('orange', 'ഓറഞ്ച്', '🍊', 'orange', ['oranj', 'orenj', 'ഓറഞ്ച']),
    I('kaithachakka', 'കൈതച്ചക്ക', '🍍', 'pineapple', ['kaitha chakka', 'kaithachaka', 'pineapple', 'പൈനാപ്പിൾ', 'kaitha']),
    I('thannimathan', 'തണ്ണിമത്തൻ', '🍉', 'watermelon', ['thanni mathan', 'tannimathan', 'thannimatthan', 'water melon', 'watermelon']),
    I('strawberry', 'സ്ട്രോബെറി', '🍓', 'strawberry', ['strawberi', 'strobery', 'straw berry']),
    I('naaranga', 'നാരങ്ങ', '🍋', 'lemon', ['naranga', 'narangha', 'naranka', 'lemon', 'ചെറുനാരങ്ങ']),
    I('thenga', 'തേങ്ങ', '🥥', 'coconut', ['tenga', 'thengha', 'thenka', 'denga', 'coconut', 'തേങ്ങാ']),
  ] },
  { id: 'animal', icon: '🐘', ml: 'മൃഗങ്ങൾ', en: 'Animals', items: [
    I('aana', 'ആന', '🐘', 'elephant', ['ana', 'anna', 'aanaa', 'ahna', 'elephant']),
    I('pashu', 'പശു', '🐄', 'cow', ['pasu', 'pashoo', 'pashu', 'pasoo', 'cow']),
    I('poocha', 'പൂച്ച', '🐈', 'cat', ['pucha', 'pooch', 'poocha', 'puchcha', 'cat']),
    I('patti', 'പട്ടി', '🐕', 'dog', ['patty', 'party', 'pati', 'naaya', 'naya', 'നായ', 'dog']),
    I('kozhi', 'കോഴി', '🐓', ['hen', 'chicken'], ['kozi', 'kohli', 'kozhy', 'kori', 'koli', 'hen', 'chicken']),
    I('aadu', 'ആട്', '🐐', 'goat', ['adu', 'aad', 'aadu', 'aaru', 'goat', 'ആട']),
    I('simham', 'സിംഹം', '🦁', 'lion', ['simham', 'simhom', 'singham', 'simha', 'lion']),
    I('kaduva', 'കടുവ', '🐅', 'tiger', ['kaduwa', 'kadua', 'kaduva', 'tiger']),
    I('kurangan', 'കുരങ്ങൻ', '🐒', 'monkey', ['kuranghan', 'kurangen', 'kurangu', 'കുരങ്ങ്', 'monkey']),
    I('muyal', 'മുയൽ', '🐇', 'rabbit', ['muyyal', 'muyal', 'moyal', 'rabbit']),
    I('thatha', 'തത്ത', '🦜', 'parrot', ['tatta', 'thatta', 'tata', 'thata', 'parrot']),
    I('meen', 'മീൻ', '🐟', 'fish', ['mean', 'mein', 'meen', 'min', 'fish']),
    I('tharavu', 'താറാവ്', '🦆', 'duck', ['tharav', 'taravu', 'tharavu', 'tharaavu', 'duck']),
    I('kaakka', 'കാക്ക', '🐦‍⬛', 'crow', ['kakka', 'kaka', 'kaakaa', 'crow']),
  ] },
  { id: 'vehicle', icon: '🛺', ml: 'വണ്ടികൾ', en: 'Vehicles', items: [
    I('auto', 'ഓട്ടോ', '🛺', ['auto', 'autorickshaw', 'rickshaw'], ['otto', 'oto', 'auto', 'ഓട്ടോറിക്ഷ']),
    I('bus', 'ബസ്', '🚌', 'bus', ['bass', 'bas', 'buss', 'ബസ്സ്']),
    I('car', 'കാർ', '🚗', 'car', ['kar', 'caar', 'kaar', 'കാറ്']),
    I('bike', 'ബൈക്ക്', '🏍️', ['bike', 'motorbike'], ['baik', 'byke', 'ബൈക്ക']),
    I('cycle', 'സൈക്കിൾ', '🚲', ['cycle', 'bicycle'], ['saikil', 'sycle', 'cykil', 'bicycle', 'സൈക്കിള്']),
    I('lorry', 'ലോറി', '🚚', ['lorry', 'truck'], ['lori', 'lory', 'laurie', 'truck']),
    I('theevandi', 'തീവണ്ടി', '🚆', 'train', ['thivandi', 'teevandi', 'theevandy', 'train', 'ട്രെയിൻ']),
    I('vimanam', 'വിമാനം', '✈️', ['aeroplane', 'airplane', 'plane'], ['vimanam', 'wimanam', 'vimaanam', 'plane', 'flight', 'ഫ്ലൈറ്റ്']),
    I('kappal', 'കപ്പൽ', '🚢', 'ship', ['kapal', 'kappal', 'cappal', 'ship']),
    I('vallam', 'വള്ളം', '🛶', 'boat', ['valam', 'vallum', 'wallam', 'boat']),
    I('ambulance', 'ആംബുലൻസ്', '🚑', 'ambulance', ['ambulans', 'ambulence', 'ambulance']),
    I('helicopter', 'ഹെലികോപ്റ്റർ', '🚁', 'helicopter', ['helicoptor', 'heli copter', 'helikopter']),
    I('tractor', 'ട്രാക്ടർ', '🚜', 'tractor', ['tracter', 'traktor', 'trackter']),
    I('jeep', 'ജീപ്പ്', '🚙', 'jeep', ['jeep', 'jip', 'jeeppu', 'ജീപ്പ']),
  ] },
  { id: 'naadu', icon: '🌴', ml: 'നമ്മുടെ നാട്', en: 'Kerala things', items: [
    I('thengu', 'തെങ്ങ്', '🌴', ['coconut tree', 'palm tree', 'tree'], ['thengu', 'tengu', 'thengh', 'thenge', 'coconut tree']),
    I('thenga', 'തേങ്ങ', '🥥', 'coconut', ['tenga', 'thengha', 'thenka', 'denga', 'coconut', 'തേങ്ങാ']),
    I('chakka', 'ചക്ക', 'chakka', 'jackfruit', ['chaka', 'chukka', 'chacka', 'jack fruit']),
    I('kuda', 'കുട', '☂️', 'umbrella', ['kuda', 'kudah', 'gooda', 'koda', 'umbrella']),
    I('nilavilakku', 'നിലവിളക്ക്', 'vilakku', 'lamp', ['nila vilakku', 'vilakku', 'nilavilak', 'വിളക്ക്', 'lamp']),
    I('chaaya', 'ചായ', '☕', 'tea', ['chaya', 'chai', 'chaaya', 'chaayaa', 'tea']),
    I('choru', 'ചോറ്', '🍚', 'rice', ['choru', 'choor', 'chor', 'choro', 'rice', 'ചോറ']),
    I('chembarathi', 'ചെമ്പരത്തി', '🌺', ['hibiscus', 'flower'], ['chembarathi', 'chembaratti', 'chembarati', 'hibiscus', 'പൂവ്']),
    I('mazha', 'മഴ', '🌧️', 'rain', ['maza', 'mala', 'masha', 'maya', 'rain']),
    I('vallam', 'വള്ളം', '🛶', 'boat', ['valam', 'vallum', 'boat']),
    I('aana', 'ആന', '🐘', 'elephant', ['ana', 'anna', 'aanaa', 'elephant']),
    I('auto', 'ഓട്ടോ', '🛺', ['auto', 'rickshaw'], ['otto', 'oto']),
    I('chappathi', 'ചപ്പാത്തി', '🫓', ['chapati', 'chapathi', 'roti'], ['chapathi', 'chapati', 'chappati', 'chapatti', 'roti']),
    I('oonjal', 'ഊഞ്ഞാൽ', 'oonjal', 'swing', ['onjal', 'unjal', 'oonjaal', 'oonjal', 'swing']),
  ] },
  { id: 'swaram', icon: 'അ', ml: 'സ്വരം: അ ആ ഇ', en: 'Malayalam vowels', letters: 'ml', items: [
    I('v_a', 'അമ്മ', '👩', 'mother', ['amma', 'umma', 'a', 'അ'], { L: 'അ' }),
    I('v_aa', 'ആന', '🐘', 'elephant', ['aana', 'ana', 'aa', 'ആ'], { L: 'ആ' }),
    I('v_i', 'ഇല', '🍃', 'leaf', ['ila', 'ela', 'illa', 'i', 'ഇ'], { L: 'ഇ' }),
    I('v_ee', 'ഈച്ച', '🪰', 'fly', ['eecha', 'eacha', 'icha', 'ee', 'ഈ'], { L: 'ഈ' }),
    I('v_u', 'ഉറുമ്പ്', '🐜', 'ant', ['urumbu', 'urumb', 'urumpu', 'u', 'ഉ'], { L: 'ഉ' }),
    I('v_oo', 'ഊഞ്ഞാൽ', 'oonjal', 'swing', ['oonjal', 'onjal', 'unjal', 'oo', 'ഊ'], { L: 'ഊ' }),
    I('v_ru', 'ഋഷി', '🧘', 'sage', ['rushi', 'rishi', 'rooshi', 'ru', 'ഋ'], { L: 'ഋ' }),
    I('v_e', 'എലി', '🐭', 'mouse', ['eli', 'ely', 'elli', 'e', 'എ'], { L: 'എ' }),
    I('v_ae', 'ഏണി', '🪜', 'ladder', ['eni', 'aeni', 'yeni', 'ae', 'ഏ'], { L: 'ഏ' }),
    I('v_ai', 'ഐസ്ക്രീം', '🍦', 'ice cream', ['ice cream', 'icecream', 'aiskreem', 'ai', 'ഐ'], { L: 'ഐ' }),
    I('v_o', 'ഒട്ടകം', '🐪', 'camel', ['ottakam', 'otakam', 'ottagam', 'o', 'ഒ'], { L: 'ഒ' }),
    I('v_oh', 'ഓന്ത്', '🦎', 'chameleon', ['onthu', 'ondu', 'onth', 'oh', 'ഓ'], { L: 'ഓ' }),
    I('v_au', 'ഔഷധം', '💊', 'medicine', ['aushadham', 'oushadham', 'aushadam', 'au', 'ഔ'], { L: 'ഔ' }),
  ] },
  { id: 'vyanjanam', icon: 'ക', ml: 'വ്യഞ്ജനം: ക ച ട', en: 'Malayalam consonants', letters: 'ml', items: [
    I('c_ka', 'കപ്പൽ', '🚢', 'ship', ['kappal', 'kapal', 'ka', 'ക'], { L: 'ക' }),
    I('c_cha', 'ചക്ക', 'chakka', 'jackfruit', ['chakka', 'chaka', 'cha', 'ച'], { L: 'ച' }),
    I('c_ja', 'ജനൽ', '🪟', 'window', ['janal', 'janel', 'jannal', 'ja', 'ജ'], { L: 'ജ' }),
    I('c_ta', 'ടയർ', '🛞', 'tyre', ['tyre', 'tire', 'tayar', 'ta', 'ട'], { L: 'ട' }),
    I('c_tha', 'തത്ത', '🦜', 'parrot', ['thatha', 'tatta', 'thatta', 'tha', 'ത'], { L: 'ത' }),
    I('c_na', 'നക്ഷത്രം', '⭐', 'star', ['nakshathram', 'nakshatram', 'nakshatra', 'na', 'ന'], { L: 'ന' }),
    I('c_pa', 'പശു', '🐄', 'cow', ['pashu', 'pasu', 'pa', 'പ'], { L: 'പ' }),
    I('c_ba', 'ബസ്', '🚌', 'bus', ['bus', 'bass', 'ba', 'ബ'], { L: 'ബ' }),
    I('c_ma', 'മയിൽ', '🦚', 'peacock', ['mayil', 'mail', 'mayl', 'ma', 'മ'], { L: 'മ' }),
    I('c_la', 'ലോറി', '🚚', 'lorry', ['lorry', 'lori', 'la', 'ല'], { L: 'ല' }),
    I('c_va', 'വള്ളം', '🛶', 'boat', ['vallam', 'valam', 'va', 'വ'], { L: 'വ' }),
    I('c_sha', 'ശംഖ്', '🐚', 'conch', ['shankh', 'shanku', 'sankhu', 'sha', 'ശ'], { L: 'ശ' }),
    I('c_sa', 'സൂര്യൻ', '☀️', 'sun', ['sooryan', 'suryan', 'sooriyan', 'sa', 'സ'], { L: 'സ' }),
    I('c_ha', 'ഹംസം', '🦢', 'swan', ['hamsam', 'hamsom', 'amsam', 'ha', 'ഹ'], { L: 'ഹ' }),
  ] },
  { id: 'abc', icon: 'A', ml: 'A B C', en: 'A B C', letters: 'en', items: [
    ['A', 'Apple', '🍎', 'a ay eh hey aye'], ['B', 'Ball', '⚽', 'b bee be bea'], ['C', 'Cat', '🐈', 'c see sea si'], ['D', 'Dog', '🐕', 'd dee the de'],
    ['E', 'Elephant', '🐘', 'e ee eee yee'], ['F', 'Fish', '🐟', 'f eff ef'], ['G', 'Grapes', '🍇', 'g gee ji jee'], ['H', 'Hat', '🎩', 'h aitch each edge eich haich hech'],
    ['I', 'Ice cream', '🍦', 'i eye aye hi'], ['J', 'Juice', '🧃', 'j jay jai je'], ['K', 'Kite', '🪁', 'k kay okay cay que'], ['L', 'Lion', '🦁', 'l el ell al'],
    ['M', 'Mango', '🥭', 'm em am um'], ['N', 'Nest', '🪺', 'n en and in an'], ['O', 'Orange', '🍊', 'o oh owe ow'], ['P', 'Parrot', '🦜', 'p pee pea pe'],
    ['Q', 'Queen', '👸', 'q queue cue kew kyu'], ['R', 'Rabbit', '🐇', 'r are our ar err'], ['S', 'Sun', '☀️', 's es ess yes'], ['T', 'Tiger', '🐅', 't tea tee ti'],
    ['U', 'Umbrella', '☂️', 'u you yu yoo'], ['V', 'Van', '🚐', 'v vee we wee'], ['W', 'Watch', '⌚', 'w double u doubleyou dabalyu'], ['X', 'X-ray', '🩻', 'x ex eggs eks xray'],
    ['Y', 'Yo-yo', '🪀', 'y why wai yoyo'], ['Z', 'Zebra', '🦓', 'z zed zee said zet'],
  ].map(([L, w, p, h]) => ({ k: 'en_' + L, ml: w, pic: p, en: [w, L], a: [w, ...h.split(' ')], L, enOnly: true })) },
];
// ---------- build the word: the letters come jumbled, the child puts each in its box ----------
// Malayalam words are split by aksharam (a letter with its vowel sign, a conjunct kept whole), never into glyph pieces
const VSIGN = /[\u0d3e-\u0d4c\u0d57\u0d02\u0d03\u200c\u200d]/, VIRAMA = '\u0d4d', CONS = /[\u0d15-\u0d39]/;
export function akshara(w) {
  const ch = [...w.normalize('NFC')], out = []; let cur = '';
  for (let i = 0; i < ch.length; i++) { const c = ch[i];
    if (!cur) { cur = c; continue; }
    if (VSIGN.test(c)) { cur += c; continue; }
    if (c === VIRAMA) { cur += c; if (CONS.test(ch[i + 1] || '') && i + 1 < ch.length - 0) { cur += ch[++i]; } continue; } // conjunct: ക്ക, ങ്ങ; a word-final virama stays on its letter (പൂവ്)
    out.push(cur); cur = c; }
  if (cur) out.push(cur); return out;
}
const byK = k => PACKS.flatMap(p => p.items).find(i => i.k === k);
PACKS.splice(4, 0,
  { id: 'spell_ml', icon: '🧩', ml: 'വാക്ക് ചേർക്കാം', en: 'Build the word', spell: 'ml', items: ['aana', 'meen', 'kuda', 'mazha', 'chaaya', 'pashu', 'chakka', 'thenga', 'poocha', 'kozhi', 'kappal', 'muyal', 'kaduva', 'tharavu', 'naaranga', 'munthiri', 'theevandi', 'vimanam', 'chappathi', 'oonjal', 'kurangan', 'chembarathi'].map(k => ({ ...byK(k) })) },
  { id: 'spell_en', icon: '🔤', ml: 'Spell it: CAT', en: 'Spell it: CAT', spell: 'en', items: [
    ['CAT', '🐈'], ['DOG', '🐕'], ['BUS', '🚌'], ['SUN', '☀️'], ['HEN', '🐔'], ['COW', '🐄'], ['PIG', '🐖'], ['CAR', '🚗'], ['EGG', '🥚'], ['ANT', '🐜'], ['BOX', '📦'], ['CUP', '☕'],
    ['BALL', '⚽'], ['FISH', '🐟'], ['TREE', '🌳'], ['STAR', '⭐'], ['CAKE', '🍰'], ['BOAT', '⛵'], ['DUCK', '🦆'], ['LION', '🦁'], ['FROG', '🐸'], ['KITE', '🪁'], ['MILK', '🥛'], ['BOOK', '📖'],
  ].map(([w, p]) => ({ k: 'sp_' + w, ml: w, pic: p, en: [w.toLowerCase()], a: [w.toLowerCase()], enOnly: true })) });
export const spellParts = (it, lang) => lang === 'en' ? [...it.ml.toUpperCase()] : akshara(it.ml);

// every Malayalam sound file the mode needs (one per name, letters say "അ… അമ്മ")
export const LEARN_CLIPS = [...new Set(PACKS.flatMap(p => p.items.filter(i => !i.enOnly).map(i => i.k)))];
export const LEARN_LINES = ['ask', 'ok1', 'ok2', 'ok3', 'again', 'done'];

// ---------- matching what the recognizer heard against a name ----------
const CHILLU = { 'ൺ': 'ണ്', 'ൻ': 'ന്', 'ർ': 'ര്', 'ൽ': 'ല്', 'ൾ': 'ള്', 'ൿ': 'ക്' };
const mlKey = s => s.normalize('NFC').replace(/[\u200c\u200d]/g, '').replace(/[ൺൻർൽൾൿ]/g, c => CHILLU[c]).replace(/്/g, '').replace(/ം/g, 'മ').replace(/[^\u0d00-\u0d7f]/g, '')
  .replace(/[ാ]/g, 'ാ').replace(/(.)\1+/g, '$1');
// Manglish / English: fold spellings that sound alike, so "pazham", "palam" and "pasam" come close
const enKey = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z]/g, '')
  .replace(/zh/g, 'l').replace(/z/g, 's').replace(/th/g, 't').replace(/dh/g, 'd').replace(/sh/g, 's').replace(/ch/g, 'c').replace(/ph/g, 'f').replace(/[kq]/g, 'c').replace(/ck/g, 'c')
  .replace(/[bgdj]h/g, m => m[0]).replace(/w/g, 'v').replace(/y/g, 'i').replace(/ee|ea|ie/g, 'i').replace(/oo|ou/g, 'u').replace(/(.)\1+/g, '$1').replace(/h$/, '').replace(/[aeiou]+$/, 'a');
function lev(a, b) { if (a === b) return 0; const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
const close = (x, y) => { if (!x || !y) return false; if (x === y) return true; const L = Math.max(x.length, y.length); if (L <= 2) return false; const d = lev(x, y); return L <= 4 ? d <= 1 : d / L <= 0.34; };
// heard: list of transcripts (alternatives). mode 'ml' = Malayalam recognizer, 'mlLatin' = English recognizer hearing a Malayalam word, 'en' = English names
export function matches(item, heard, mode) {
  const targets = mode === 'en' ? (item.enOnly ? item.a : item.en) : item.a.concat(item.ml, item.L || []);
  const tML = targets.filter(t => /[\u0d00-\u0d7f]/.test(t)).map(mlKey), tEN = targets.filter(t => /[a-z]/i.test(t)).map(t => [enKey(t), t.toLowerCase().replace(/[^a-z ]/g, '')]);
  for (const h of heard) {
    const raw = String(h || '').trim(); if (!raw) continue;
    const words = raw.split(/[\s,.!?।]+/).filter(Boolean);
    const spans = [raw]; for (let i = 0; i < words.length; i++) for (let j = i + 1; j <= Math.min(words.length, i + 3); j++) spans.push(words.slice(i, j).join(' '));
    for (const s of spans) {
      if (/[\u0d00-\u0d7f]/.test(s)) { const k = mlKey(s); if (tML.some(t => close(k, t) || (t.length >= 3 && k.includes(t)))) return true; }
      else { const plain = s.toLowerCase().replace(/[^a-z ]/g, ''); const k = enKey(s);
        for (const [tk, tp] of tEN) { if (plain === tp) return true; if (tp.length <= 3 ? plain === tp : close(k, tk)) return true; } }
    }
  }
  return false;
}

// ---------- the listener ----------
export const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
const UA = typeof navigator !== 'undefined' ? navigator.userAgent : '';
// Apple's recognizer (all iPhone browsers, Mac Safari) has no Malayalam; there we listen in Indian English and match the Manglish spelling
export const APPLE = /iP(hone|ad|od)/.test(UA) || (/Macintosh/.test(UA) && typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1) || (/Safari/.test(UA) && !/Chrome|Chromium|CriOS|Android|Edg/.test(UA));
export const INAPP = /Instagram|FBAN|FBAV|FB_IAB|Line\//.test(UA);
export function makeListener({ onHeard, onState }) {
  let rec = null, on = false, lang = 'en-IN', restarts = 0, fails = 0;
  const begin = () => {
    if (!on || !SR) return; try { rec?.abort(); } catch { }
    const r = rec = new SR(); r.lang = lang; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    r.onstart = () => onState?.('listen');
    r.onresult = e => { const out = []; let fin = false; for (let i = e.resultIndex; i < e.results.length; i++) { const res = e.results[i]; if (res.isFinal) fin = true; for (let j = 0; j < res.length; j++) out.push(res[j].transcript); } fails = 0; onHeard?.(out, fin); };
    r.onerror = e => { const er = e.error || 'error'; if (er === 'not-allowed' || er === 'service-not-allowed' || er === 'audio-capture') { on = false; onState?.('blocked', er); }
      else if (er === 'language-not-supported') { on = false; onState?.('nolang', er); } else if (er === 'network') { if (++fails >= 2) { on = false; onState?.('offline', er); } } };
    r.onend = () => { if (rec !== r) return; if (on && ++restarts < 60) setTimeout(() => { if (on && rec === r) begin(); }, 220); else if (on) { on = false; onState?.('idle'); } };
    try { r.start(); } catch { setTimeout(() => { if (on && rec === r) { try { r.start(); } catch { onState?.('blocked', 'start'); } } }, 300); }
  };
  return {
    start(l) { if (!SR) return false; lang = l || lang; on = true; restarts = 0; begin(); return true; },
    stop() { on = false; const r = rec; rec = null; try { r?.abort(); } catch { } onState?.('stop'); },
    get on() { return on; }, get lang() { return lang; },
  };
}
