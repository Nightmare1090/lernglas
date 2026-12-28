{
const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const tag = t => new Date(t).toDateString();
const KEY = 'lernglas1', VOLL = 10, WDH = 5, GRENZE = 0.7;

// ---------- Speicher: Profile auf diesem Gerät ----------
let store = { profile: {}, an: null }, fest = true;
try { store = JSON.parse(localStorage.getItem(KEY)) || store; localStorage.setItem(KEY, JSON.stringify(store)); } catch { fest = false; }
const lokal = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); fest = true; } catch { fest = false; } };
const save = () => { if (me() && view === 'lauf') me().lt = Date.now(); lokal(); plane(view === 'lauf' ? 15000 : 1500); };

// ---------- Abgleich mit der Datenbank ----------
let uhr = 0, laeuft = false, nochmal = false, stand = '';
const plane = ms => { if (me()?.uid && !uhr) uhr = setTimeout(sync, ms); };
const packe = p => JSON.stringify({ name: p.name, pin: p.pin, ev: [...p.ev].sort((a, b) => a.t - b.t || (a.i < b.i ? -1 : 1)), bel: p.bel, bt: p.bt || 0, ziel: p.ziel || '', zt: p.zt || 0, pt: p.pt || 0, look: p.look || null, lk: p.lk || 0, lauf: p.lauf || null, lt: p.lt || 0 });
function misch(p, r) {
  const da = new Set(p.ev.map(e => e.i)); p.ev.push(...r.ev.filter(e => !da.has(e.i))); p.name = r.name; if ((r.pt || 0) >= (p.pt || 0)) { p.pin = r.pin; p.pt = r.pt || 0; }
  if ((r.bt || 0) > (p.bt || 0)) { p.bel = r.bel; p.bt = r.bt; }
  if ((r.lk || 0) > (p.lk || 0)) { p.look = r.look; p.lk = r.lk; }
  if ((r.zt || 0) > (p.zt || 0)) { p.ziel = r.ziel; p.zt = r.zt; }
  if ((r.lt || 0) > (p.lt || 0) && view !== 'lauf') { p.lt = r.lt; if (r.lauf && paket(r.lauf.id)) p.lauf = r.lauf; else delete p.lauf; }
}
async function sync() {
  clearTimeout(uhr); uhr = 0; const p = me(); if (!p?.uid || Cloud.uid() !== p.uid) return; if (laeuft) { nochmal = true; return; }
  laeuft = true; const vor = packe(p);
  try { await Cloud.abgleich(p.uid, alt => { if (!alt && p.sync) throw 'weg'; if (alt) misch(p, JSON.parse(alt)); return packe(p); }); p.sync = Date.now(); stand = 'ok'; } catch (e) { stand = 'aus'; if (e === 'weg') { laeuft = false; return geloescht(p); } }
  laeuft = false; lokal();
  if (nochmal) { nochmal = false; plane(500); }
  if (p === me() && vor !== packe(p) && ['start', 'shop'].includes(view) && !dlg.open) render(); else if ($('#stand')) $('#stand').textContent = standText();
}
function geloescht(p) { for (const k in store.profile) if (store.profile[k] === p) delete store.profile[k]; store.an = null; lokal(); Cloud.ab(); hinweis = 'Dieses Profil wurde vom Admin gelöscht.'; view = 'login'; render(); }
let hinweis = '';

// ---------- Admin: sieht und bearbeitet alle Profile ----------
let admin = false, alle = [], adm = null;
const P = () => view === 'aprofil' ? adm : me();
async function ladeAlle() {
  try { const l = await Cloud.alle(); alle = l.map(x => { try { return { ...JSON.parse(x.d), uid: x.uid }; } catch { return null; } }).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, 'de')); admin = true; if (adm) adm = alle.find(p => p.uid === adm.uid) || null; return true; } catch { return false; }
}
// Speichert dort, wo gerade gearbeitet wird: im eigenen Profil oder als Admin in einem anderen.
async function sichere() {
  if (view !== 'aprofil') { save(); render(); return; }
  const p = adm; render();
  try { await Cloud.abgleich(p.uid, alt => { if (!alt) throw 0; misch(p, JSON.parse(alt)); return packe(p); }); if (p.uid === me().uid) sync(); meldung = 'Gespeichert.'; } catch { meldung = 'Nicht gespeichert. Prüfe das Internet und versuche es noch einmal.'; }
  if (view === 'aprofil') render();
}
let meldung = '';
const lernTage = p => new Set(p.ev.filter(e => e.s).map(e => tag(e.t)));
const vorTagen = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - n); return d; };
const serie = p => { const t = lernTage(p); let n = 0, i = t.has(vorTagen(0).toDateString()) ? 0 : 1; while (t.has(vorTagen(i).toDateString())) { n++; i++; } return n; };
const wochenPunkte = p => { const t = lernTage(p), h = (new Date().getDay() + 6) % 7; return `<div class="wo" role="img" aria-label="${serie(p)} Lerntage in Folge">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((n, i) => { const da = i <= h && t.has(vorTagen(h - i).toDateString()); return `<span class="${da ? 'da' : ''} ${i === h ? 'heute' : ''}"><i>${da ? '<svg viewBox="0 0 24 24"><path d="M5 13l5 5L19 7" fill="none" stroke="#1f1540" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</i>${n}</span>`; }).join('')}</div>`; };
const spruch = p => { const n = serie(p), h = lernTage(p).has(vorTagen(0).toDateString()); return p.lauf ? 'Wollen wir da weitermachen, wo wir aufgehört haben?' : h ? n > 1 ? `Schon ${n} Tage am Stück!` : 'Für heute hast du schon was geschafft.' : n ? `${n} ${n === 1 ? 'Tag' : 'Tage'} in Folge. Heute auch?` : p.ev.length ? 'Schön, dass du wieder da bist!' : 'Hi! Such dir ein Paket aus, dann legen wir los.'; };
const woche = p => p.ev.filter(e => e.s && Date.now() - e.t < 6048e5), minuten = l => Math.round(l.reduce((s, e) => s + e.s, 0) / 60);
const standText = () => stand === 'aus' ? 'Gerade kein Netz. Dein Stand wird abgeglichen, sobald du wieder online bist.' : me()?.sync ? 'Gespeichert, auf allen Geräten verfügbar.' : 'Wird gespeichert …';
addEventListener('online', () => sync()); document.addEventListener('visibilitychange', () => sync()); setInterval(() => { if (!document.hidden && view !== 'lauf') sync(); }, 60000);
const me = () => store.profile[store.an];
const key = n => n.trim().toLowerCase();
async function hash(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('lernglas|' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
const punkte = p => p.ev.reduce((s, e) => s + e.p, 0);
const paket = id => { for (const f of FAECHER) for (const p of f.pakete) if (p.id === id) return { ...p, f }; };
const wert = id => { const e = me().ev.filter(x => x.k === id); return e.some(x => tag(x.t) === tag(Date.now())) ? 0 : e.length ? WDH : VOLL; };

let view = 'start', fach = 'alle', mama = false;

// ---------- Bilder ----------
const aus = () => ({ tier: 'axo', farbe: 'lila', ...(me()?.look || {}) });
const glas = (pt, ziel, fall) => {
  const n = Math.min(60, Math.round(pt / Math.max(ziel || 100, 1) * 60)), f = ['#ffd23f', '#8fe3c0', '#ffb9d2', '#a9cdff', '#ffbd8a'];
  let m = ''; for (let i = 0; i < n; i++) { const r = Math.floor(i / 6), c = i % 6; m += `<g transform="translate(${52 + c * 23 + (r % 2 ? 9 : 0)} ${246 - r * 18.5})"><g ${fall ? `class="fall" style="animation-delay:${i * 35}ms"` : ''}><circle r="11" fill="${f[(i * 7 + r) % 5]}"/><circle cx="-3.5" cy="-4" r="2.6" fill="#fff" opacity=".8"/></g></g>`; }
  return `<svg viewBox="0 0 226 280" role="img" aria-label="Glas mit ${pt} Punkten"><ellipse cx="113" cy="266" rx="88" ry="9" fill="#000" opacity=".25"/><path d="M34 62Q26 72 26 90V240Q26 264 50 264H176Q200 264 200 240V90Q200 72 192 62Z" fill="var(--g)"/>${m}<path d="M34 62Q26 72 26 90V240Q26 264 50 264H176Q200 264 200 240V90Q200 72 192 62Z" fill="none" stroke="#e6deff" stroke-width="5"/><path d="M42 92V214" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/><rect x="28" y="26" width="170" height="36" rx="10" fill="#ffd23f"/><path d="M28 50H198V52Q198 62 188 62H38Q28 62 28 52Z" fill="#e0ac14"/></svg>`;
};
const klima = (k, ohne) => {
  const d = KLIMA[k], x = i => 42 + i * 22.5, y = v => 190 - v * 1.35;
  return `<svg viewBox="0 0 360 226" role="img" aria-label="Klimadiagramm"><text x="180" y="15" text-anchor="middle" font-size="14" font-weight="800">${ohne ? 'Unbekannter Ort' : d.n}</text>${[0, 20, 40, 60, 80, 100, 120].map(v => `<path d="M36 ${y(v)}H310" stroke="#ddd6f2"/><text x="316" y="${y(v) + 4}" font-size="11" fill="#1c5fb8">${v}</text>${v <= 60 ? `<text x="31" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#b3202c">${v / 2}</text>` : ''}`).join('')}<text x="8" y="22" font-size="12" fill="#b3202c">°C</text><text x="318" y="16" font-size="12" fill="#1c5fb8">mm</text>${d.r.map((v, i) => `<rect x="${x(i)}" y="${y(v)}" width="16" height="${v * 1.35}" fill="#7db2f2"/><text x="${x(i) + 8}" y="205" text-anchor="middle" font-size="11">${'JFMAMJJASOND'[i]}</text>`).join('')}<polyline fill="none" stroke="#d3202f" stroke-width="3" points="${d.t.map((v, i) => `${x(i) + 8},${y(v * 2)}`).join(' ')}"/></svg>`;
};
const VK = [[1, 66, 26, 70, 48], [2, 66, 112, 94, 100], [3, 214, 74, 172, 103], [4, 122, 92, 148, 80], [5, 196, 22, 166, 36], [6, 226, 98, 168, 146], [7, 96, 208, 132, 194], [8, 250, 118, 218, 138], [9, 288, 130, 256, 150], [10, 234, 176, 201, 168], [11, 240, 206, 206, 200], [12, 246, 236, 210, 228]];
const vogel = mark => {
  const pt = (a, b, c, n) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; });
  const wi = (p, r) => p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#efe3c4" stroke="#6b5a35" stroke-width="1.5"/>`).join('');
  const kn = (x1, y1, x2, y2, w = 7) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#6b5a35" stroke-width="${w + 3}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#efe3c4" stroke-width="${w}" stroke-linecap="round"/>`;
  const rip = [124, 136, 148, 160, 172].map((x, i) => `<path d="M${x} ${124 + i * 2.4}Q${x + 14} ${152 + i * 2} ${x - 6} ${178 + i * 1.5}" fill="none" stroke="#a48b52" stroke-width="4"/>`).join('');
  const pin = VK.filter(v => !mark || v[0] === mark).map(([n, x, y, a, b]) => `<path d="M${x} ${y}L${a} ${b}" stroke="#4b2fa8" stroke-width="2"/><circle cx="${a}" cy="${b}" r="3" fill="#4b2fa8"/><circle cx="${x}" cy="${y}" r="11" fill="#4b2fa8"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${n}</text>`).join('');
  return `<svg viewBox="0 0 320 262" role="img" aria-label="Vogelskelett${mark ? ', markiert ist Nummer ' + mark : ''}"><path d="M56 50L22 62L57 70Z" fill="#e8a33c" stroke="#6b5a35" stroke-width="1.5"/>${wi(pt([84, 70], [98, 88], [92, 104], 6), 5)}${wi(pt([94, 110], [98, 124], [116, 122], 4), 5)}<circle cx="71" cy="59" r="18" fill="#efe3c4" stroke="#6b5a35" stroke-width="1.5"/><circle cx="68" cy="56" r="5.5" fill="#fff" stroke="#6b5a35" stroke-width="1.5"/>${rip}${wi(pt([122, 121], [160, 122], [196, 136], 9), 5.5)}<path d="M112 172Q150 184 184 184Q160 192 138 212Q118 200 112 172Z" fill="#efe3c4" stroke="#6b5a35" stroke-width="1.5"/>${kn(128, 126, 186, 96)}${kn(186, 92, 132, 62, 4)}${kn(182, 100, 128, 70, 4)}${kn(130, 62, 160, 40, 6)}${kn(160, 40, 184, 24, 4)}<path d="M192 130Q216 124 236 142Q222 156 200 150Z" fill="#efe3c4" stroke="#6b5a35" stroke-width="1.5"/>${wi(pt([240, 146], [250, 150], [266, 152], 4), 4.5)}${kn(210, 148, 192, 184)}${kn(192, 184, 218, 214, 6)}${kn(218, 214, 200, 244, 5)}${kn(200, 244, 178, 248, 3)}${kn(200, 244, 184, 256, 3)}${kn(200, 244, 214, 250, 3)}${pin}</svg>`;
};
const bild = it => it.pic ? `<div class="pic">${it.pic === 'vogel' ? vogel(it.mark) : it.pic === 'noten' ? noten(it.n) : it.pic === 'ode' ? ODE.map(z => noten(z, 1)).join('') : klima(it.pic, it.ohne)}</div>` : '';

// ---------- Aufgabenlauf (wird gespeichert, damit nichts verloren geht) ----------
const mach = (it, g) => ({ ...it, g, o: it.o && (it.k === 'o' ? mixAnders(it.o) : mix(it.o)) });
const mixAnders = a => { let b; do b = mix(a); while (b.join() === a.join()); return b; };
function starte(id) {
  const p = paket(id);
  const it = p.neu ? p.neu.map((f, i) => mach(f(), i)) : [...mix(p.auf.filter(a => a.k !== 'w')), ...p.auf.filter(a => a.k === 'w')].map(a => mach(a));
  me().lt = Date.now(); me().lauf = { id, it, q: it.map((_, i) => i), pos: 0, ok: 0, falsch: 0, n: it.filter(a => a.k !== 'w').length, sek: 0, lern: true, v: 0, z: null };
  neuFrage(); save(); view = 'lauf'; render();
}
const L = () => me().lauf;
const frage = () => L().it[L().q[L().pos]];
const neuFrage = () => { const l = me().lauf; l.v = 0; l.z = null; l.wahl = []; l.text = ''; l.zu = []; };
const norm = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\./g, ',').replace(/\s*([\/%€°])\s*/g, '$1').replace(/\s+/g, ' ').replace(/[,!?]+$/, '').trim();
const richtig = (it, a) => it.k === 'c' ? a === it.a : it.k === 't' ? it.a.some(x => norm(x) === norm(a)) : it.k === 'o' ? a.join('|') === it.a.join('|') : a.length === it.a.length && a.every(x => it.a.includes(x));
function pruefe(a) {
  const l = L(), it = frage(), runde2 = l.pos >= l.it.length;
  if (richtig(it, a)) { if (!runde2) l.ok += l.v === 0 ? 1 : it.o?.length === 2 ? 0 : 0.5; l.z = 'ok'; }
  else if (l.v === 0) { l.v = 1; l.z = 'tipp'; if (it.k === 'c') l.zu.push(a); if (it.k === 'o') l.wahl = []; }
  else { l.z = 'erkl'; let neu = l.q[l.pos]; if (it.g !== undefined) { l.it2 = l.it2 || 0; const f = paket(l.id).neu[it.g]; l.ersatz = { i: neu, it: mach(f(), it.g) }; } l.q.push(neu); }
  save(); render();
}
function weiter() {
  const l = L(); l.pos++;
  if (l.pos >= l.q.length) return fertig();
  if (l.ersatz && l.q[l.pos] === l.ersatz.i) { l.it[l.ersatz.i] = l.ersatz.it; delete l.ersatz; }
  else if (l.pos >= l.it.length) { const i = l.q[l.pos], g = l.it[i].g; if (g !== undefined) l.it[i] = mach(paket(l.id).neu[g](), g); else if (l.it[i].o) l.it[i].o = mixAnders(l.it[i].o); }
  neuFrage(); save(); render(); scrollTo(0, 0);
}
let ende = null;
function fertig() {
  const p = me(), l = p.lauf, q = l.ok / l.n, ok = q >= GRENZE, pt = ok ? wert(l.id) : 0;
  if (ok) p.ev.push({ i: uid(), t: Date.now(), k: l.id, n: paket(l.id).t, p: pt, s: l.sek, q: Math.round(q * 100) });
  ende = { ok, pt, q: Math.round(q * 100), id: l.id, min: Math.max(1, Math.round(l.sek / 60)) };
  delete p.lauf; save(); view = 'ende'; sync(); render(); scrollTo(0, 0);
}
let aktiv = Date.now();
for (const e of ['pointerdown', 'keydown', 'scroll']) addEventListener(e, () => aktiv = Date.now(), { passive: true });
setInterval(() => { if (view !== 'lauf' || document.hidden || !me()?.lauf || Date.now() - aktiv > 90000) return; const l = L(); l.sek++; if (l.sek % 10 === 0) save(); const t = $('#zeit'); if (t) t.textContent = zeit(l.sek); }, 1000);
const zeit = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' min';

// ---------- Ansichten ----------
const V = {
  login: () => `<section class="hero mit">${sterne}<div class="in"><div class="stack"><h1>Lernglas</h1><p>Lernen, Punkte sammeln, Belohnung aussuchen.</p></div>${glas(70, 100)}</div></section>
  <div class="in nar stack">${hinweis ? `<p class="msg no">${hinweis}</p>` : ''}${warn()}${Object.values(store.profile).some(p => !p.uid) ? '<p class="msg"><b>Neu:</b> Deine Punkte sind jetzt auf allen Geräten da. Melde dich dafür einmal neu an, dein bisheriger Stand kommt mit.</p>' : ''}<form id="fl" class="stack"><h2>Anmelden</h2><label>Benutzername<input id="bn" autocomplete="username" autocapitalize="none" required value="${esc(Object.values(store.profile)[0]?.name || '')}"></label><label>Passwort<input id="pw" type="password" autocomplete="current-password" required></label><p id="fehler" class="msg no" role="alert" hidden></p><button class="pri">Anmelden</button></form>
  <div class="row"><button data-a="neu">Neues Profil anlegen</button></div><p class="mut sm">Du hast schon ein Profil auf einem anderen Gerät? Dann melde dich hier einfach mit demselben Namen und Passwort an.</p></div>`,
  neu: () => `<div class="in nar stack"><h1>Neues Profil</h1><p>Das macht ihr am besten zusammen: Den Namen und das Passwort wählt das Kind, die PIN nur Mama.</p><form id="fn" class="stack"><label>Benutzername (Spitzname)<input id="nbn" autocomplete="username" autocapitalize="none" maxlength="20" required></label><label>Passwort (mindestens 6 Zeichen, sonst nirgends benutzt)<input id="npw" type="password" autocomplete="new-password" minlength="6" required></label><label>Mama-PIN (4 Ziffern)<input id="npin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required></label><p id="fehler" class="msg no" role="alert" hidden></p><button class="pri">Profil anlegen</button></form><button class="ln" data-a="login">Zurück</button></div>`,
  start: () => {
    const p = me(), pt = punkte(p), z = p.bel.find(b => b.id === p.ziel && b.p) || p.bel.find(b => b.p), rest = z ? z.p - pt : 0, fertig = k => p.ev.some(e => e.k === k.id);
    const karte = (f, k) => { const w = wert(k.id); return `<button class="${f.farbe} karte" data-a="paket" data-v="${k.id}">${fachbild(f.id)}<span class="big">${k.t}</span><small class="${w ? '' : 'ok1'}">${w === VOLL ? '10 Punkte' : w ? 'Wiederholen: 5 Punkte' : 'Heute geschafft'}</small></button>`; };
    return kopf(`<div class="hi"><h1>Hallo ${esc(p.name)}</h1><div class="big">${pt}</div><p><b>Punkte im Glas</b></p>${z ? `<p class="zl">${belbild(z.id)}<span>${rest > 0 ? `Noch ${rest} bis ${esc(z.n)}` : `Genug für ${esc(z.n)}!`}</span></p>` : ''}</div><div class="szene">${glas(pt, z?.p)}</div>`, 1) +
    `<div class="in stack"><div class="gruss">${tier(aus().tier, lernTage(p).has(vorTagen(0).toDateString()) ? 'jubelt' : 'zufrieden')}<div class="blase"><b>${spruch(p)}</b>${wochenPunkte(p)}${p.lauf ? `<button class="pri" data-a="resume">„${esc(paket(p.lauf.id).t)}“ weitermachen</button>` : ''}</div></div>${warn()}
    <div class="row chips">${[['alle', 'Alle'], ['test', 'Klassenarbeit'], ...FAECHER.map(f => [f.id, f.name])].map(([i, n]) => `<button data-a="fach" data-v="${i}" aria-pressed="${fach === i}" ${fach === i ? 'class="pri"' : ''}>${n}</button>`).join('')}</div>
    ${FAECHER.map(f => { const l = f.pakete.filter(k => fach === 'alle' || fach === f.id || (fach === 'test' && k.test)); if (!l.length) return ''; const g = l.filter(fertig).length; return `<section class="stack"><div class="fk"><h2>${f.name}</h2><b class="mut sm">${g} von ${l.length} geschafft</b><div class="bar"><i class="${f.farbe}" style="width:${g / l.length * 100}%"></i></div></div><div class="pk">${l.map(k => karte(f, k)).join('')}</div></section>`; }).join('')}
    <p class="mut sm" id="stand" role="status">${standText()}</p><button class="ln" data-a="raus" style="justify-self:start">Abmelden</button></div>`;
  },
  look: () => { const l = aus(); return kopf() + `<div class="in nar stack"><h1>Dein Look</h1><h2>Begleiter</h2><div class="wahl4">${Object.keys(TIERE).map(t => `<button data-a="tier" data-v="${t}" aria-pressed="${l.tier === t}">${tier(t, l.tier === t ? 'jubelt' : 'zufrieden')}<b>${TIERE[t]}</b></button>`).join('')}</div><h2>Farbe</h2><div class="wahl4">${Object.entries(FARBEN).map(([f, n]) => `<button data-a="farbe" data-v="${f}" aria-pressed="${l.farbe === f}"><span class="klecks" data-f="${f}"></span><b>${n}</b></button>`).join('')}</div></div>`; },
  shop: () => { const p = me(), pt = punkte(p); return kopf() + `<div class="in nar stack"><h1>Belohnungen</h1><p>Du hast <b class="ptk">${pt} Punkte</b>. Zum Einlösen gibt Mama ihre PIN ein.</p><div>${p.bel.map(b => `<div class="rw bel">${belbild(b.id)}<div><h3>${esc(b.n)}</h3><p class="mut sm">${b.p ? b.p + ' Punkte' : 'Mama entscheidet'}</p></div>${b.p ? pt >= b.p ? `<button class="pri" data-a="kauf" data-v="${esc(b.id)}">Einlösen</button>` : `<button data-a="ziel" data-v="${esc(b.id)}" ${p.ziel === b.id ? 'disabled' : ''}>${p.ziel === b.id ? 'Dein Ziel' : 'Als Ziel'}</button>` : '<span></span>'}${b.p ? `<div class="bar"><i style="width:${Math.min(100, pt / b.p * 100)}%"></i></div>` : ''}</div>`).join('')}</div></div>`; },
  mama: () => { if (!mama) return kopf() + `<div class="in nar stack"><h1>Mama-Bereich</h1><form id="fp" class="stack"><label>Mama-PIN<input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" required></label><p id="fehler" class="msg no" role="alert" hidden></p><button class="pri">Öffnen</button></form></div>`;
    return kopf() + `<div class="in nar stack"><h1>Mama-Bereich</h1>${pflege(me())}</div>`; },
  admin: () => kopf() + `<div class="in stack"><div class="row sp"><h1>Admin</h1><button data-a="aneu">Aktualisieren</button></div><p>${alle.length} ${alle.length === 1 ? 'Profil' : 'Profile'}. Tippe eins an, um es zu öffnen.</p><div class="pk">${alle.map((p, i) => { const w = woche(p), z = Math.max(0, ...p.ev.map(e => e.t), p.lt || 0); return `<button class="${['gelb', 'mint', 'rosa', 'blau', 'orange'][i % 5]}" data-a="aprofil" data-v="${esc(p.uid)}"><span class="big" style="font-size:22px">${esc(p.name)}${p.uid === me().uid ? ' (du)' : ''}</span><b>${punkte(p)} Punkte</b><small>7 Tage: ${w.length} ${w.length === 1 ? 'Paket' : 'Pakete'}, ${minuten(w)} min<br>${z ? 'Zuletzt aktiv: ' + new Date(z).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'Noch nicht gelernt'}</small></button>`; }).join('')}</div></div>`,
  aprofil: () => { const p = adm; return kopf() + `<div class="in nar stack"><button class="ln" data-a="nav" data-v="admin" style="justify-self:start">Alle Profile</button><h1>${esc(p.name)}</h1><p><b>${punkte(p)} Punkte</b>${p.lauf && paket(p.lauf.id) ? `, gerade offen: ${esc(paket(p.lauf.id).t)}` : ''}</p>${meldung ? `<p class="msg ${meldung[0] === 'G' ? 'ok' : 'no'}" role="status">${meldung}</p>` : ''}${pflege(p)}<h2>Neue PIN setzen</h2><form id="fq" class="ed" style="grid-template-columns:minmax(0,1fr) auto"><input id="nq" type="password" aria-label="Neue Mama-PIN, 4 Ziffern" placeholder="4 Ziffern" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required><button class="pri" style="padding:0 16px">Setzen</button></form>${p.uid === me().uid ? '' : '<h2>Profil löschen</h2><button data-a="loesch" style="justify-self:start">Profil und alle Punkte löschen</button>'}</div>`; },
  ende: () => (ende.ok ? konfetti() : '') + kopf(`<div class="stack"><h1>${ende.ok ? ende.pt ? 'Geschafft!' : 'Gut wiederholt!' : 'Noch nicht ganz'}</h1><p>${ende.q} % richtig in ${ende.min} ${ende.min === 1 ? 'Minute' : 'Minuten'}.</p>${ende.ok ? `<div class="big">+${ende.pt}</div>${ende.pt ? '' : '<p>Dieses Paket hat dir heute schon Punkte gebracht. Morgen gibt es wieder welche.</p>'}` : '<p>Für Punkte brauchst du 70 %. Lies dir die Erklärung noch einmal durch und versuch es wieder, du kennst die Fragen jetzt schon.</p>'}</div>${glas(punkte(me()), me().bel.find(b => b.id === me().ziel)?.p || 100, ende.ok && ende.pt)}`, 1) + `<div class="in nar stack"><div class="gruss">${tier(aus().tier, ende.ok ? 'jubelt' : 'ueberlegt')}<div class="blase"><b>${ende.ok ? ende.q === 100 ? 'Alles richtig! Das war stark.' : 'Paket geschafft! Ich hab dir die Murmeln ins Glas geworfen.' : 'Das wird. Lies nochmal nach und probier es gleich wieder.'}</b>${wochenPunkte(me())}</div></div><div class="row"><button class="pri" data-a="nav" data-v="start">Zu den Paketen</button>${ende.ok ? '' : `<button data-a="paket" data-v="${ende.id}">Noch einmal</button>`}</div></div>`,
  lauf: () => {
    const l = L(), p = paket(l.id), top = `<div class="in nar stack"><div class="row sp"><button data-a="pause">Pause</button><b class="mut" id="zeit">${zeit(l.sek)}</b></div>`;
    if (l.lern) return top + `<p class="mut">${p.f.lang}</p><h1>${p.t}</h1><h3>Lies das in Ruhe durch</h3>${p.bild ? bild({ pic: p.bild }) : ''}${p.bild === 'vogel' ? `<p class="sm">1 Schädel, 2 Halswirbel, 3 Oberarmknochen, 4 Elle und Speiche, 5 Handknochen, 6 Rippen, 7 Brustbein mit Kamm, 8 Becken, 9 Schwanzwirbel, 10 Oberschenkelknochen, 11 Unterschenkelknochen, 12 Laufknochen</p>` : ''}<ul class="lern">${p.lern.map(x => `<li>${esc(x)}</li>`).join('')}</ul><button class="pri" data-a="los">${l.pos || l.v ? 'Zurück zur Aufgabe' : 'Aufgaben starten'}</button></div>`;
    const it = frage(), zu = l.z === 'ok' || l.z === 'erkl', r2 = l.pos >= l.it.length;
    let f = '';
    if (it.k === 'c' || it.k === 'm') f = `<div class="opt">${it.o.map((o, i) => { const g = it.k === 'c' ? o === it.a : it.a.includes(o); return `<button data-a="${it.k === 'c' ? 'wahl' : 'tog'}" data-v="${i}" ${zu || l.zu.includes(o) ? 'disabled' : ''} ${it.k === 'm' ? `aria-pressed="${l.wahl.includes(o)}"` : ''} class="${zu && g ? 'r' : l.zu.includes(o) ? 'f' : ''}">${esc(o)}</button>`; }).join('')}</div>${it.k === 'm' && !zu ? '<button class="pri" data-a="mok">Prüfen</button>' : ''}`;
    if (it.k === 't') f = zu ? '' : `<form id="ft" class="stack"><label>Deine Antwort<input id="ant" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(l.text)}" required></label><button class="pri">Prüfen</button></form>`;
    if (it.k === 'o') f = `<ol>${(l.z === 'erkl' ? it.a : l.wahl).map(x => `<li><b>${esc(x)}</b></li>`).join('') || '<li class="mut">Tippe unten an, was zuerst kommt.</li>'}</ol>${zu ? '' : `<div class="opt">${it.o.filter(x => !l.wahl.includes(x)).map(x => `<button data-a="ord" data-v="${it.o.indexOf(x)}">${esc(x)}</button>`).join('')}</div>${l.wahl.length ? '<button data-a="undo">Letztes zurück</button>' : ''}`}`;
    if (it.k === 'w') f = `<label>In eigenen Worten<textarea id="wort" ${l.z ? 'readonly' : ''}>${esc(l.text)}</textarea></label><p id="fehler" class="msg no" hidden></p>${l.z ? `<div class="msg ok"><b>So könnte es heißen:</b><br>${esc(it.e)}</div><p>Vergleiche: Fehlt bei dir etwas Wichtiges? Dann ergänze es im Heft.</p><button class="pri" data-a="weiter">Verglichen, weiter</button>` : `${l.v ? `<div class="msg"><b>Tipp:</b> ${esc(it.h)}</div>` : '<button data-a="wtipp">Tipp zeigen</button>'}<button class="pri" data-a="wok">Mit Lösung vergleichen</button>`}`;
    const lsg = it.k === 't' ? it.a[0] : '';
    const m = it.k === 'w' ? '' : l.z === 'tipp' ? `<div class="rm wackel">${tier(aus().tier, 'ueberlegt')}<div class="msg" role="status"><b>Noch nicht. Tipp:</b> ${esc(it.h)}</div></div>` : l.z === 'ok' ? `<div class="rm hops">${tier(aus().tier, 'jubelt')}<div class="msg ok" role="status"><b>Richtig!</b> ${esc(it.e)}</div></div>` : l.z === 'erkl' ? `<div class="rm">${tier(aus().tier, 'zufrieden')}<div class="msg" role="status">${lsg ? `<b>Lösung: ${esc(lsg)}</b><br>` : ''}<b>So geht es:</b> ${esc(it.e)}<br>Am Ende bekommst du dazu noch einen Versuch.</div></div>` : '';
    return top + `<div class="bar"><i style="width:${l.pos / l.q.length * 100}%"></i></div><p class="mut sm">${r2 ? 'Noch ein Versuch' : 'Aufgabe'} ${l.pos + 1} von ${l.q.length}</p><h2 class="q">${esc(it.q)}</h2>${bild(it)}${it.k === 'm' ? '<p class="mut sm">Mehrere Antworten sind richtig.</p>' : ''}${m}${f}${zu && it.k !== 'w' ? '<button class="pri" data-a="weiter">Weiter</button>' : ''}<button class="ln" data-a="hilfe">Erklärung noch einmal lesen</button></div>`;
  }
};
const pflege = p => { const l = [...p.ev].sort((a, b) => b.t - a.t).slice(0, 40), wo = woche(p); return `<p>In den letzten 7 Tagen: <b>${wo.length} Pakete</b>, <b>${minuten(wo)} Minuten</b> gelernt.</p>
    <h2>Belohnungen ändern</h2><p class="mut sm">0 Punkte heißt „Mama entscheidet“.</p><form id="fb" class="stack">${p.bel.map((b, i) => `<div class="ed"><input id="bn${i}" aria-label="Belohnung" value="${esc(b.n)}" maxlength="40"><input id="bp${i}" aria-label="Punkte" inputmode="numeric" value="${b.p}"><button type="button" data-a="weg" data-v="${i}" aria-label="${esc(b.n)} löschen">×</button></div>`).join('')}<div class="row"><button type="button" data-a="plus">Belohnung hinzufügen</button><button class="pri">Speichern</button></div></form>
    <h2>Punkte schenken oder abziehen</h2><form id="fx" class="ed" style="grid-template-columns:minmax(0,1fr) 84px auto"><input id="xg" aria-label="Grund" placeholder="z. B. Gute Note" maxlength="40" required><input id="xp" aria-label="Punkte" inputmode="text" placeholder="20" required><button class="pri" style="padding:0 16px">Buchen</button></form><p id="fehler" class="msg no" role="alert" hidden></p>
    <h2>Verlauf</h2><div>${l.map(e => `<div class="rw"><div><b>${esc(e.n)}</b><p class="mut sm">${new Date(e.t).toLocaleDateString('de-DE')}${e.s ? `, ${Math.max(1, Math.round(e.s / 60))} min, ${e.q} % richtig` : ''}</p></div><b>${e.p > 0 ? '+' : ''}${e.p}</b></div>`).join('') || '<p class="mut">Noch kein Paket geschafft.</p>'}</div>`; };
const warn = () => fest ? '' : '<p class="msg no">Dieser Browser speichert hier nichts dauerhaft. Bleib online, dann ist dein Stand trotzdem sicher.</p>';
const kopf = (h, szene) => `<nav aria-label="Hauptmenü">${[['start', 'Lernen'], ['shop', 'Belohnung'], ['look', 'Look'], ['mama', 'Mama'], ...(admin ? [['admin', 'Admin']] : [])].map(([i, n]) => `<button data-a="nav" data-v="${i}" ${view === i || (i === 'admin' && view === 'aprofil') ? 'aria-current="page"' : ''}>${navbild(i)}${n}</button>`).join('')}</nav>${h ? `<section class="hero ${szene ? 'mit' : ''}">${szene ? sterne : ''}<div class="in">${h}</div></section>` : ''}`;
function render() { if (view === 'aprofil' && !adm) view = 'admin'; if (['admin', 'aprofil'].includes(view) && !admin) view = 'start'; if (!me() && !['login', 'neu'].includes(view)) view = 'login'; if (view === 'lauf' && !L()) view = 'start'; document.body.dataset.f = aus().farbe; document.body.classList.toggle('nv', !['login', 'neu', 'lauf'].includes(view)); app.innerHTML = V[view](); }
const fehl = t => { const f = $('#fehler'); f.textContent = t; f.hidden = false; };

// ---------- Eingaben ----------
const A = {
  neu: () => { view = 'neu'; render(); }, login: () => { view = 'login'; render(); }, 
  nav: v => { if (v !== 'mama') mama = false; meldung = ''; view = v; if (v === 'admin') { adm = null; ladeAlle().then(() => view === 'admin' && render()); } render(); scrollTo(0, 0); },
  aneu: async (_, b) => { b.disabled = true; b.textContent = 'Lädt …'; await ladeAlle(); if (view === 'admin') render(); },
  aprofil: v => { adm = alle.find(p => p.uid === v); meldung = ''; view = 'aprofil'; render(); scrollTo(0, 0); },
  loesch: () => { dlg.innerHTML = `<div class="stack"><h2>${esc(adm.name)} löschen?</h2><p>Punkte, Verlauf und Belohnungen sind dann auf allen Geräten weg. Das lässt sich nicht rückgängig machen.</p><p id="kf" class="msg no" role="alert" hidden>Das hat nicht geklappt. Prüfe das Internet.</p><div class="row"><button data-a="loeschja">Endgültig löschen</button><button class="pri" data-a="zu">Abbrechen</button></div></div>`; dlg.showModal(); },
  loeschja: async () => { try { await Cloud.loesche(adm.uid); } catch { $('#kf').hidden = false; return; } dlg.close(); adm = null; view = 'admin'; await ladeAlle(); render(); },
  raus: async () => { mama = admin = false; alle = []; adm = null; await sync(); store.an = null; lokal(); Cloud.ab(); view = 'login'; render(); },
  fach: v => { fach = v; render(); },
  paket: v => { if (L() && L().id !== v) { dlg.innerHTML = `<div class="stack"><h2>Neues Paket starten?</h2><p>„${esc(paket(L().id).t)}“ ist noch offen. Der Stand davon geht dann verloren.</p><div class="row"><button class="pri" data-a="ja" data-v="${v}">Neu starten</button><button data-a="zu">Abbrechen</button></div></div>`; dlg.showModal(); } else if (L()) A.resume(); else starte(v); scrollTo(0, 0); },
  ja: v => { dlg.close(); starte(v); }, zu: () => dlg.close(),
  resume: () => { view = 'lauf'; render(); }, pause: () => { save(); view = 'start'; render(); scrollTo(0, 0); },
  los: () => { L().lern = false; save(); render(); scrollTo(0, 0); }, hilfe: () => { L().lern = true; const w = $('#wort'); if (w) L().text = w.value; render(); scrollTo(0, 0); },
  wahl: v => pruefe(frage().o[v]),
  tog: v => { const l = L(), o = frage().o[v]; l.wahl = l.wahl.includes(o) ? l.wahl.filter(x => x !== o) : [...l.wahl, o]; render(); },
  mok: () => { if (L().wahl.length) pruefe(L().wahl); },
  ord: v => { const l = L(), it = frage(); l.wahl.push(it.o[v]); if (l.wahl.length === it.a.length) pruefe([...l.wahl]); else render(); },
  undo: () => { L().wahl.pop(); render(); },
  wtipp: () => { L().text = $('#wort').value; L().v = 1; render(); },
  wok: () => { const t = $('#wort').value.trim(); if (t.length < 15) return fehl('Schreib erst selbst etwas auf, mindestens einen kurzen Satz.'); L().text = t; L().z = 'w'; save(); render(); },
  weiter,
  tier: v => { me().look = { ...aus(), tier: v }; me().lk = Date.now(); save(); render(); },
  farbe: v => { me().look = { ...aus(), farbe: v }; me().lk = Date.now(); save(); render(); },
  ziel: v => { me().ziel = v; me().zt = Date.now(); save(); render(); },
  kauf: v => { const b = me().bel.find(x => x.id === v); dlg.innerHTML = `<form id="fk" data-v="${esc(v)}" class="stack"><h2>${esc(b.n)} einlösen?</h2><p>Das kostet ${b.p} Punkte. Mama bestätigt mit ihrer PIN.</p><label>Mama-PIN<input id="kpin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" required></label><p id="kf" class="msg no" role="alert" hidden>Die PIN stimmt nicht.</p><div class="row"><button class="pri">Bestätigen</button><button type="button" data-a="zu">Abbrechen</button></div></form>`; dlg.showModal(); },
  weg: v => { lesB(); P().bel.splice(v, 1); P().bt = Date.now(); sichere(); },
  plus: () => { lesB(); P().bel.push({ id: uid(), n: 'Neue Belohnung', p: 100 }); P().bt = Date.now(); sichere(); }
};
const lesB = () => P().bel.forEach((b, i) => { b.n = $('#bn' + i).value.trim() || b.n; b.p = Math.max(0, parseInt($('#bp' + i).value) || 0); });
addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b.dataset.v, b); });
addEventListener('input', e => { if (['wort', 'ant'].includes(e.target.id) && L()) { L().text = e.target.value; save(); } });
const netz = e => e.code === 'auth/network-request-failed';
const warte = (f, an) => { const b = f.querySelector('.pri'); b.disabled = !!an; b.dataset.t ||= b.textContent; b.textContent = an ? 'Moment …' : b.dataset.t; };
const rein = k => { store.an = k; lokal(); view = 'start'; render(); scrollTo(0, 0); hinweis = ''; sync(); pruefeAdmin(); };
const pruefeAdmin = async () => { if (await ladeAlle() && view === 'start' && !dlg.open) render(); };
const S = {
  async fl(f) {
    const n = $('#bn').value.trim(), k = key(n), pw = $('#pw').value, [h, c] = await Promise.all([hash(k + '|' + pw), hash('cloud|' + k + '|' + pw)]), l = store.profile[k], passt = l?.pw === h;
    if (!k) return; warte(f, 1);
    let uid; try { uid = await Cloud.anmelden(k, c); } catch (e) {
      if (netz(e)) { if (passt && l.uid) return rein(k); warte(f, 0); return fehl('Keine Verbindung. Bitte prüfe das Internet und versuche es noch einmal.'); }
      if (e.code === 'auth/too-many-requests') { warte(f, 0); return fehl('Zu viele Versuche. Warte ein paar Minuten.'); }
      if (passt && !l.uid) try { uid = await Cloud.anlegen(k, c); } catch (x) { warte(f, 0); return fehl(x.code === 'auth/email-already-in-use' ? 'Dieses Profil gibt es online schon mit einem anderen Passwort.' : 'Das hat gerade nicht geklappt. Versuche es gleich noch einmal.'); }
    }
    if (!uid) { warte(f, 0); return fehl('Name oder Passwort stimmt nicht.'); }
    const neu = !l || (l.uid && l.uid !== uid) || (!passt && !l.uid), p = neu ? { name: n, pin: '', ev: [], bel: BELOHNUNGEN.map(b => ({ ...b })), bt: 0, ziel: 'acai' } : l;
    if (neu) try { p.sync = 1; await Cloud.abgleich(uid, alt => { if (!alt) throw 'weg'; misch(p, JSON.parse(alt)); return alt; }); } catch (e) { warte(f, 0); return fehl(e === 'weg' ? 'Zu diesem Namen gibt es kein Profil mehr. Lege ein neues mit einem anderen Namen an.' : 'Dein Profil konnte nicht geladen werden. Versuche es gleich noch einmal.'); }
    p.pw = h; p.uid = uid; store.profile[k] = p; rein(k);
  },
  async fn(f) {
    const n = $('#nbn').value.trim(), k = key(n), pw = $('#npw').value; if (!k) return fehl('Bitte einen Namen eingeben.');
    const [h, c, pin] = await Promise.all([hash(k + '|' + pw), hash('cloud|' + k + '|' + pw), hash(k + '|pin|' + $('#npin').value)]); warte(f, 1);
    let uid; try { uid = await Cloud.anlegen(k, c); } catch (e) { warte(f, 0); return fehl(e.code === 'auth/email-already-in-use' ? 'Diesen Namen gibt es schon. Nimm einen anderen, zum Beispiel mit einer Zahl.' : netz(e) ? 'Keine Verbindung. Zum Anlegen brauchst du Internet.' : 'Das hat gerade nicht geklappt. Versuche es gleich noch einmal.'); }
    store.profile[k] = { name: n, pw: h, uid, pin, ev: [], bel: BELOHNUNGEN.map(b => ({ ...b })), bt: 0, ziel: 'acai' }; rein(k);
  },
  async fp() { if (await hash(store.an + '|pin|' + $('#pin').value) !== me().pin) return fehl('Die PIN stimmt nicht.'); mama = true; render(); },
  async fk(f) { if (await hash(store.an + '|pin|' + $('#kpin').value) !== me().pin) { $('#kf').hidden = false; return; } const b = me().bel.find(x => x.id === f.dataset.v); if (punkte(me()) >= b.p) me().ev.push({ i: uid(), t: Date.now(), k: 'kauf', n: 'Eingelöst: ' + b.n, p: -b.p }); save(); dlg.close(); render(); },
  ft() { L().text = $('#ant').value; pruefe(L().text); if (L()?.z === 'tipp') $('#ant')?.focus(); },
  fb() { lesB(); P().bt = Date.now(); sichere(); },
  async fq() { adm.pin = await hash(key(adm.name) + '|pin|' + $('#nq').value); adm.pt = Date.now(); sichere(); },
  fx() { const n = parseInt($('#xp').value); if (!n) return fehl('Bitte eine Zahl eingeben, zum Abziehen mit Minus davor.'); P().ev.push({ i: uid(), t: Date.now(), k: 'mama', n: $('#xg').value.trim(), p: n }); sichere(); },
};
addEventListener('submit', e => { e.preventDefault(); S[e.target.id]?.(e.target); });
if (me() && !me().uid) { store.an = null; lokal(); }
render();
// Ist die Online-Anmeldung abgelaufen, einmal neu anmelden. Der Stand bleibt auf dem Gerät.
Cloud.bereit.then(() => { if (me() && Cloud.uid() !== me().uid) { store.an = null; lokal(); view = 'login'; render(); } else if (me()) { sync(); pruefeAdmin(); } });
}
