// Bilder, Farben und Begleittiere. Nur Aussehen, keine Logik.
const FARBEN = { lila: 'Lila', meer: 'Meer', beere: 'Beere', wald: 'Wald' };
const TIERE = { axo: 'Axo', mika: 'Mika', fips: 'Fips', funki: 'Funki' };
// g: zufrieden, ueberlegt oder jubelt
const tier = (t, g = 'zufrieden') => {
  const f = { axo: ['#ffb8d2', '#ffe9f3', '#ef5489'], mika: ['#a39ce6', '#f3eeff', '#6550ab'], fips: ['#ff994d', '#fff0df', '#b44927'], funki: ['#63dabe', '#d9f7e3', '#168875'] }[t] || [], [a, b, c] = f;
  const auge = x => g === 'jubelt' ? `<path d="M${x - 6} 53q6-8 12 0" fill="none" stroke="#2b2049" stroke-width="4" stroke-linecap="round"/>` : `<ellipse cx="${x}" cy="52" rx="6" ry="7.5" fill="#2b2049"/><circle cx="${x - 2}" cy="49" r="2.4" fill="#fff"/>`;
  const hinten = {
    axo: [-1, 1].map(s => [-36, 0, 36].map(w => `<g transform="translate(${60 + s * 33} 48) rotate(${s * (90 + w)})"><path d="M-4 0C-13-17 -4-26 0-23C6-26 12-15 4 0Z" fill="${c}"/><path d="M0-6V-17" stroke="#ffaac1" stroke-width="3" stroke-linecap="round"/></g>`).join('')).join('') + `<path d="M84 112q26 2 26-18q-14 2-22 6z" fill="${a}"/>`,
    mika: `<path d="M27 40L25 8L52 24Z M93 40L95 8L68 24Z" fill="${a}"/><path d="M32 31L31 17L44 25Z M88 31L89 17L76 25Z" fill="#ffb9d2"/><path d="M84 116C118 115 108 77 99 88" fill="none" stroke="${a}" stroke-width="10" stroke-linecap="round"/>`,
    fips: `<path d="M26 42Q16 15 21 5Q38 8 54 24Z M94 42Q104 15 99 5Q82 8 66 24Z" fill="${a}"/><path d="M30 30L26 15L42 24Z M90 30L94 15L78 24Z" fill="${c}"/><path d="M82 116Q118 118 112 80Q92 86 82 104Z" fill="${a}"/><path d="M112 80q-10 3-16 10q8 6 16 5z" fill="${b}"/>`,
    funki: `<path d="M38 28Q26 20 30 4Q38 15 52 18Z M82 28Q94 20 90 4Q82 15 68 18Z" fill="#ffd23f"/><path d="M38 99Q25 88 12 94L16 82L4 79Q18 57 39 83Z M82 99Q95 88 108 94L104 82L116 79Q102 57 81 83Z" fill="${c}"/>`
  }[t];
  const vorn = { axo: `<circle cx="38" cy="62" r="5" fill="${c}" opacity=".5"/><circle cx="82" cy="62" r="5" fill="${c}" opacity=".5"/>`, mika: `<path d="M18 58h16M18 66l16-3M102 58H86M102 66l-16-3" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`, fips: '', funki: `<path d="M56 24h8l-4-9z M50 27h6l-3-7z M64 27h6l-3-7z" fill="${c}"/>` }[t];
  const maul = g === 'ueberlegt' ? '<path d="M54 68q6-4 12 0" fill="none" stroke="#2b2049" stroke-width="3.5" stroke-linecap="round"/>' : g === 'jubelt' ? '<path d="M50 63h20q-1 13-10 13t-10-13z" fill="#2b2049"/><path d="M55 73q5-4 10 0q-5 4-10 0z" fill="#ff7d95"/>' : '<path d="M52 64q8 8 16 0" fill="none" stroke="#2b2049" stroke-width="3.5" stroke-linecap="round"/>';
  return `<svg class="tier" viewBox="0 0 120 132" role="img" aria-label="${TIERE[t]}"><ellipse cx="60" cy="126" rx="38" ry="5" fill="#000" opacity=".13"/>
  ${hinten}<path d="M34 124Q28 84 60 82Q92 84 86 124Z" fill="${a}"/><path d="M45 124Q43 96 60 95Q77 96 75 124Z" fill="${b}"/>${g === 'jubelt' ? `<path d="M36 98L18 80M84 98L102 80" stroke="${a}" stroke-width="12" stroke-linecap="round"/>` : `<path d="M38 100q-6 12 4 16M82 100q6 12-4 16" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
  <g fill="${a}" stroke="${c}" stroke-width="2">
    <ellipse cx="41" cy="119" rx="12" ry="8"/><ellipse cx="79" cy="119" rx="12" ry="8"/>
  </g>
  <path d="M36 80Q60 89 84 80L81 93Q60 103 39 93Z" fill="#5842a4"/>
  <path d="M60 86l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffda59" stroke="#fff1ba" stroke-width="1.5"/>
  <g transform="${g === 'ueberlegt' ? 'rotate(-8 60 72)' : 'rotate(0)'}">
  <path d="M19 56C19 31 37 19 60 19S101 31 101 56Q101 87 60 87T19 56Z" fill="${a}" stroke="${c}" stroke-width="2.2"/>
  <path d="M31 36Q36 29 44 28" stroke="white" opacity=".55" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${t === 'mika' ? '<path d="M49 21l4 10 3-11 5 14 4-14 3 11 4-10" fill="#7166bd"/>' : ''}${t === 'fips' ? `<path d="M25 56Q34 58 44 62L60 58L76 62Q86 58 95 56Q92 86 60 86T25 56Z" fill="${b}"/>` : t === 'mika' ? `<ellipse cx="60" cy="68" rx="19" ry="14" fill="${b}"/>` : ''}${vorn}
  <g fill="#fa6986" opacity=".64"><ellipse cx="33" cy="62" rx="7" ry="4"/><ellipse cx="87" cy="62" rx="7" ry="4"/></g>
  ${auge(42)}${auge(78)}${t === 'mika' || t === 'fips' ? '<path d="M55 58h10l-5 5z" fill="#2b2049"/>' : ''}<g ${t === 'mika' || t === 'fips' ? 'transform="translate(0 3)"' : ''}>${maul}</g></g>
  ${g === 'jubelt' ? '<path fill="#ffc739" d="M10 6l3 9 8 3-8 3-3 9-3-9-7-3 7-3ZM108 24l3 6 6 2-6 2-3 7-2-7-6-2 6-2Z"/>' : ''}
  </svg>`;
};
// Große Zeichen auf den Fachkarten
const FACHBILD = {
  gewi: '<circle cx="32" cy="32" r="25" fill="#3f8fe0"/><path d="M14 20q10-9 20-7q2 7-5 9t-3 9q-7 4-12-2zM35 32q11-5 18 2q-2 12-11 16q-8-2-6-9z" fill="#4fb86a"/><circle cx="32" cy="32" r="25" fill="none" stroke="#2b2049" stroke-width="3"/>',
  nawi: '<path d="M10 40q0-22 22-22t22 22q0 14-22 14t-22-14z" fill="#3fa968"/><circle cx="19" cy="19" r="9" fill="#3fa968"/><circle cx="45" cy="19" r="9" fill="#3fa968"/><circle cx="19" cy="18" r="5.5" fill="#fff"/><circle cx="45" cy="18" r="5.5" fill="#fff"/><circle cx="20" cy="18" r="2.8" fill="#2b2049"/><circle cx="44" cy="18" r="2.8" fill="#2b2049"/><path d="M18 38q14 11 28 0" fill="none" stroke="#2b2049" stroke-width="3" stroke-linecap="round"/>',
  mathe: '<path d="M8 54V12L50 54Z" fill="#fff" stroke="#2b2049" stroke-width="3" stroke-linejoin="round"/><path d="M18 44V35L27 44Z" fill="#a9cdff" stroke="#2b2049" stroke-width="2.5"/><path d="M44 10v16M36 18h16" stroke="#e0405e" stroke-width="5" stroke-linecap="round"/>',
  deutsch: '<path d="M32 18Q20 9 6 13V50Q20 46 32 54Q44 46 58 50V13Q44 9 32 18Z" fill="#fff" stroke="#2b2049" stroke-width="3" stroke-linejoin="round"/><path d="M32 18V54M13 23q7-1 13 3M13 32q7-1 13 3M38 26q6-4 13-3M38 35q6-4 13-3" fill="none" stroke="#2b2049" stroke-width="2.5" stroke-linecap="round"/>',
  englisch: '<path d="M8 12h36a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H24L13 50V40H8a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5z" fill="#fff" stroke="#2b2049" stroke-width="3" stroke-linejoin="round"/><text x="26" y="33" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="20" fill="#d9480f">Hi!</text>',
  musik: '<path d="M22 48V14L52 8V42" fill="none" stroke="#2b2049" stroke-width="5"/><path d="M22 14L52 8V17L22 23Z" fill="#2b2049"/><ellipse cx="15" cy="49" rx="9" ry="7" fill="#8a5be0" stroke="#2b2049" stroke-width="3"/><ellipse cx="45" cy="43" rx="9" ry="7" fill="#8a5be0" stroke="#2b2049" stroke-width="3"/>'
};
// Notenzeile. n: Tonname + Wert, z. B. 'e4 f4. g8 | c2', Taktstrich ist |
const noten = (n, namen) => {
  const t = n.split(' '), dx = t.length > 5 ? 27 : 46, s = '#1f1540', B = t.length > 5 ? 306 : Math.max(200, 72 + t.length * dx); let x = 68, g = '';
  for (const k of t) {
    if (k === '|') { g += `<path d="M${x - 6} 32V80" stroke="${s}" stroke-width="1.5"/>`; x += dx * .55; continue; }
    const y = 92 - 'cdefg'.indexOf(k[0]) * 6, h = k[1] === '2';
    g += `${k[0] === 'c' ? `<path d="M${x - 11} 92H${x + 11}" stroke="${s}" stroke-width="1.5"/>` : ''}<ellipse cx="${x}" cy="${y}" rx="7" ry="5" transform="rotate(-20 ${x} ${y})" fill="${h ? '#fff' : s}" stroke="${s}" stroke-width="2"/><path d="M${x + 6.6} ${y - 2}V${y - 38}" stroke="${s}" stroke-width="2"/>${k[1] === '8' ? `<path d="M${x + 6.6} ${y - 38}q2 9 8 13t1 13q2-8-9-14z" fill="${s}"/>` : ''}${k[2] ? `<circle cx="${x + 13}" cy="${y - 3}" r="2.2" fill="${s}"/>` : ''}${namen ? `<text x="${x}" y="118" text-anchor="middle" font-size="15" font-weight="800" fill="#5738ae">${k[0]}</text>` : ''}`;
    x += k[2] ? dx * 2 : dx;
  }
  return `<svg viewBox="0 0 ${B} ${namen ? 124 : 108}" role="img" aria-label="Notenzeile mit Violinschlüssel">${[32, 44, 56, 68, 80].map(y => `<path d="M8 ${y}H${B - 8}" stroke="${s}"/>`).join('')}<path d="M29 74C21 73 21 61 30 61C42 61 42 80 28 80C10 80 10 61 22 51C32 42 36 30 31 20C23 25 23 38 25 49L32 89C33 99 20 100 20 92" fill="none" stroke="${s}" stroke-width="2.8" stroke-linecap="round"/><circle cx="22" cy="92" r="3.2" fill="${s}"/>${g}</svg>`;
};
const ODE = ['e4 e4 f4 g4 | g4 f4 e4 d4 |', 'c4 c4 d4 e4 | e4. d8 d2 |', 'e4 e4 f4 g4 | g4 f4 e4 d4 |', 'c4 c4 d4 e4 | d4. c8 c2 |'];
const fachbild = i => `<svg class="fb" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round">${FACHBILD[i]}</g><path d="M54 1l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#ffcd47" stroke="#332452" stroke-width="1.7"/></svg>`;
const BELBILD = {
  acai: '<path d="M5 30h54Q55 56 32 56T5 30z" fill="#ff994d"/><path d="M5 30Q10 14 32 14T59 30Z" fill="#6b2d8f"/><path d="M32 18Q16 14 18 5Q31 5 32 18Q36 3 48 7Q44 17 32 18" fill="#229978"/><path d="M14 37Q32 45 50 37" stroke="#fff3cd" stroke-width="4" fill="none"/><circle cx="22" cy="24" r="4" fill="#e0405e"/><circle cx="34" cy="21" r="4" fill="#ffd23f"/><circle cx="44" cy="26" r="4" fill="#e0405e"/>',
  spiel: '<path d="M18 20h28q12 0 13 18q0 12-8 12q-5 0-9-8H22q-4 8-9 8q-8 0-8-12Q6 20 18 20z" fill="#6955c7"/><path d="M20 26v10M15 31h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="27" r="3" fill="#ffd23f"/><circle cx="48" cy="33" r="3" fill="#ffb9d2"/>',
  funko: '<rect x="12" y="8" width="40" height="48" rx="4" fill="#ffd23f"/><rect x="17" y="13" width="30" height="34" rx="3" fill="#fff"/><circle cx="32" cy="27" r="9" fill="#8a5a3b"/><path d="M23 47q0-11 9-11t9 11z" fill="#3a4a8c"/><circle cx="29" cy="28" r="1.8" fill="#2b2049"/><circle cx="35" cy="28" r="1.8" fill="#2b2049"/>',
  kleid: '<path d="M22 12L6 22l7 11l6-4v24h26V29l6 4l7-11L42 12q-10 9-20 0z" fill="#ff7fa8"/>',
  schuhe: '<path d="M8 22q8 6 16-2q6 12 20 14q12 2 12 12H8z" fill="#3fa9d8"/><path d="M7 46h50v6H7z" fill="#fff" stroke="#2b2049" stroke-width="2"/><path d="M26 24l-5 5M32 29l-5 5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  insta: '<rect x="18" y="5" width="28" height="54" rx="6" fill="#2b2049"/><rect x="21" y="11" width="22" height="40" rx="2" fill="#c3b2ff"/><path d="M32 40q-9-6-9-12t9-1q9-5 9 1t-9 12z" fill="#e0405e"/>',
  ohr: '<circle cx="32" cy="36" r="15" fill="none" stroke="#e0ac14" stroke-width="6"/><path d="M32 8l5 8l-5 8l-5-8z" fill="#6fd3f0"/>',
  x: '<rect x="10" y="26" width="44" height="30" rx="4" fill="#ff7fa8"/><path d="M8 18h48v11H8z" fill="#e0405e"/><path d="M28 18h8v38h-8z" fill="#ffd23f"/><path d="M32 18Q18 16 20 8T32 18Q46 16 44 8T32 18z" fill="none" stroke="#ffd23f" stroke-width="4"/>'
};
const belbild = i => `<svg class="bb" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#f3efff"/><g transform="translate(4 4) scale(.875)">${BELBILD[i] || BELBILD.x}</g></svg>`;
const NAVBILD = { start: 'M2 5Q7 3 12 6Q17 3 22 5V19Q17 17 12 20Q7 17 2 19ZM12 6V20', shop: 'M4 11h16v10H4zM2 7h20v4H2zM12 7v14M12 7C2 8 6-4 12 7C18-4 22 8 12 7', look: 'M12 3a9 9 0 1 0 0 18q3 0 2-3t2-3h3q2 0 2-3a9 9 0 0 0-9-9zM8 10h.01M12 7h.01M16 10h.01', mama: 'M12 21C9 18 2 14 2 9C2 3 9 2 12 7C15 2 22 3 22 9C22 14 15 18 12 21Z', admin: 'M12 3l8 3v6q0 6-8 9q-8-3-8-9V6zM9 12l2 2l4-4' };
const navbild = i => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${NAVBILD[i]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const sterne = `<svg class="st" viewBox="0 0 720 240" preserveAspectRatio="none" aria-hidden="true">
  <g fill="#fff" opacity=".7">
    ${Array.from({length:44}, (_,i) => [(41+i*137)%720, (13+i*83)%189, i]).filter(([x,y]) => x > 300 || y < 16).map(([x,y,i]) => `<circle cx="${x}" cy="${y}" r="${i%3*.55+.9}" opacity="${i%4===0?.95:.48}"/>`).join('')}
  </g>
  <g fill="#fff1b7">
    ${[[302,15],[450,45],[683,148],[690,69],[432,152]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7"/>`).join('')}
  </g>
  <path d="M392 33l-78 24 75-28z" fill="#fff" opacity=".38"/><circle cx="392" cy="30" r="3" fill="white"/>
  <path d="M0 203Q105 180 214 215T436 210T720 180V240H0Z" fill="#fff" opacity=".12"/>
  <path d="M0 211Q139 194 265 220T505 217T720 199V240H0Z" fill="var(--v2)" opacity=".55"/>
  <path d="M0 216Q80 243 234 224T510 229T720 206V240H0Z" fill="var(--v2)"/>
  <g fill="var(--v2)">${[[11,227,1],[32,232,.66],[664,223,.68],[692,215,1.3],[714,215,.85]].map(([x,y,r])=>`<path transform="translate(${x} ${y}) scale(${r})" d="M0-36L-9-18H-5L-13-5H-3V4H3V-5H13L5-18H9Z"/>`).join('')}</g>
</svg><svg class="mond" viewBox="0 0 44 44" aria-hidden="true"><path d="M20 2A20 20 0 1 0 42 27A21 21 0 0 1 20 2" fill="#fff3c1"/></svg>`;
const konfetti = () => `<div class="kf" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${['#ffd23f', '#8fe3c0', '#ffb9d2', '#a9cdff', '#ff994d'][i % 5]};animation-delay:${(i % 9) * .12}s;animation-duration:${2.2 + (i % 5) * .35}s;${i % 3 ? '' : 'border-radius:50%'}"></i>`).join('')}</div>`;
