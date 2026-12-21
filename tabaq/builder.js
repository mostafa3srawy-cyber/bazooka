/* طبق — محرك منشئ الطبق البصري
   كل طبقة (عجينة/صوص/جبنة/إضافة) بتترسم على الطبق فورًا،
   والسعر بيتحسب من الاختيارات نفسها — نص وربع بيتحسبوا بنسبة من السعر. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const CX = 200, CY = 200;
  const el = (t, a, s) => { const e = document.createElementNS(NS, t); if (a) for (const k in a) e.setAttribute(k, a[k]); if (s) e.setAttribute('style', s); return e; };
  const rnd = (seed) => { let a = seed | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const money = n => Math.round(n).toLocaleString('en-US');

  /* شكل دائري عضوي (مش دائرة مثالية) */
  function blob(cx, cy, r, wob, seed, n) {
    n = n || 44;
    const R = rnd(seed), pts = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.2832, rr = r * (1 + (R() - .5) * wob);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    const mid = (p, q) => ((p[0] + q[0]) / 2).toFixed(1) + ',' + ((p[1] + q[1]) / 2).toFixed(1);
    let d = 'M' + mid(pts[n - 1], pts[0]);
    for (let i = 0; i < n; i++) d += 'Q' + pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1) + ' ' + mid(pts[i], pts[(i + 1) % n]);
    return d + 'Z';
  }

  /* ---------- أشكال الإضافات ---------- */
  const ART = {
    pepperoni(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('circle', { r: 15, fill: 'url(#pepG)' }));
      g.appendChild(el('circle', { r: 14.4, fill: 'none', stroke: '#6E180E', 'stroke-opacity': .55, 'stroke-width': 2.2 }));
      const r = rnd(7);
      for (let i = 0; i < 11; i++) {
        const a = r() * 6.28, d = 2 + r() * 10;
        g.appendChild(el('circle', { cx: Math.cos(a) * d, cy: Math.sin(a) * d, r: .7 + r() * 1.2, fill: '#571009', opacity: .5 }));
      }
      g.appendChild(el('ellipse', { cx: -4, cy: -5, rx: 6, ry: 4, fill: '#F0857A', opacity: .22 }));
      return g;
    },
    mushroom(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: 'M-12,1.5 C-12.6,-4.6 -8.4,-9.4 -2.6,-11.4 C1.2,-12.8 6.6,-11.6 9.6,-8.4 C12.6,-5.2 13.4,0.4 10.6,4.4 C7.4,9 0.6,11 -4.8,9.2 C-9.4,7.6 -11.6,4.8 -12,1.5 Z', fill: 'url(#mushG)', stroke: '#6B4A24', 'stroke-width': 1.1 }));
      g.appendChild(el('path', { d: 'M-8.6,0.6 C-6.4,-5.6 1.4,-8.4 6.4,-4.6 C8.6,-2.8 8.2,1.6 5.4,4 C2,6.8 -4.6,6.2 -7.4,3.4', fill: 'none', stroke: '#7A5530', 'stroke-width': .8, opacity: .5 }));
      g.appendChild(el('ellipse', { cx: -4.4, cy: -5.4, rx: 4.2, ry: 2.4, fill: '#F3E2C2', opacity: .38, transform: 'rotate(-24 -4.4 -5.4)' }));
      g.appendChild(el('ellipse', { cx: 3.6, cy: 3.2, rx: 2.6, ry: 1.4, fill: '#8A6337', opacity: .35 }));
      return g;
    },
    olive(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: 'M0,-10 A10,10 0 1,0 0.01,-10 Z M0,-4.3 A4.3,4.3 0 1,1 0.01,-4.3 Z', 'fill-rule': 'evenodd', fill: '#241C14' }));
      g.appendChild(el('path', { d: 'M-6,-6 A8,8 0 0 1 2,-8', stroke: '#6B5A46', 'stroke-width': 1.6, fill: 'none', opacity: .55 }));
      return g;
    },
    basil(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: 'M0,-13 C10,-9 12,4 0,13 C-12,4 -10,-9 0,-13 Z', fill: 'url(#basilG)' }));
      g.appendChild(el('path', { d: 'M0,-11 L0,11', stroke: '#255C1C', 'stroke-width': 1.1, opacity: .5 }));
      for (let i = -2; i <= 2; i++) g.appendChild(el('path', { d: `M0,${i * 4} L${i % 2 ? -5 : 5},${i * 4 + 3}`, stroke: '#255C1C', 'stroke-width': .7, opacity: .3 }));
      return g;
    },
    jalapeno(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: 'M0,-9 A9,9 0 1,0 0.01,-9 Z M0,-4 A4,4 0 1,1 0.01,-4 Z', 'fill-rule': 'evenodd', fill: 'url(#jalG)' }));
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3;
        g.appendChild(el('circle', { cx: Math.cos(a) * 6.4, cy: Math.sin(a) * 6.4, r: .8, fill: '#EFE7C9', opacity: .75 }));
      }
      return g;
    },
    onion(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: 'M-11,1 A11,11 0 0 1 11,1', stroke: '#B98BC4', 'stroke-width': 3.4, fill: 'none', 'stroke-linecap': 'round' }));
      g.appendChild(el('path', { d: 'M-6.5,1 A6.5,6.5 0 0 1 6.5,1', stroke: '#E0C8E6', 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round' }));
      return g;
    },
    pepper(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: 'M-12,0 C-6,-7 6,-7 12,0 C6,6 -6,6 -12,0 Z', fill: 'url(#bellG)' }));
      g.appendChild(el('path', { d: 'M-8,-1 C-4,-4 4,-4 8,-1', stroke: '#2C6B22', 'stroke-width': 1, fill: 'none', opacity: .45 }));
      return g;
    },
    cheese(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('ellipse', { rx: 12, ry: 9, fill: 'url(#cheeseG)', opacity: .95 }));
      g.appendChild(el('ellipse', { rx: 7, ry: 4.6, cx: -2, cy: -2, fill: '#FFF6D8', opacity: .55 }));
      return g;
    },
    fries(s) {
      const g = el('g', { transform: `scale(${s})` });
      const r = rnd(303);
      for (let i = 0; i < 11; i++) {
        const a = -62 + i * 12 + (r() - .5) * 10, len = 26 + r() * 12;
        const x = (r() - .5) * 12, y = (r() - .5) * 8;
        g.appendChild(el('rect', {
          x: -3.1, y: -len / 2, width: 6.2, height: len, rx: 2.6,
          fill: r() > .5 ? 'url(#fryG)' : '#E9B44E',
          transform: `translate(${x} ${y}) rotate(${a})`
        }));
      }
      return g;
    },
    wedges(s) {
      const g = el('g', { transform: `scale(${s})` });
      const r = rnd(313);
      for (let i = 0; i < 4; i++) {
        const a = i * 84 + r() * 20;
        g.appendChild(el('path', {
          d: 'M-4,-16 Q4,-18 6,-6 Q7,4 2,15 Q-3,16 -5,6 Q-8,-6 -4,-16 Z',
          fill: 'url(#fryG)', stroke: '#B87A2A', 'stroke-width': .8,
          transform: `rotate(${a}) translate(${(r() - .5) * 14} ${(r() - .5) * 12})`
        }));
      }
      return g;
    },
    slaw(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('ellipse', { cy: 9, rx: 15, ry: 5, fill: '#000', opacity: .28, filter: 'url(#blur3)' }));
      g.appendChild(el('path', { d: 'M-15,-2 L-11,14 Q0,17 11,14 L15,-2 Z', fill: '#F4EFE6' }));
      g.appendChild(el('path', { d: 'M-15,-2 L-11,14 Q0,17 11,14 L15,-2 Z', fill: 'none', stroke: '#CFC6B8', 'stroke-width': 1 }));
      g.appendChild(el('ellipse', { cy: -2, rx: 15, ry: 6, fill: 'url(#slawG)' }));
      const r = rnd(323);
      for (let i = 0; i < 16; i++) {
        const x = (r() - .5) * 24, y = -2 + (r() - .5) * 8;
        g.appendChild(el('rect', { x, y, width: 2 + r() * 5, height: 1.6, rx: .8, fill: r() > .5 ? '#F7F3EA' : '#E8A88E', opacity: .95, transform: `rotate(${r() * 180} ${x} ${y})` }));
      }
      return g;
    },
    bun(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('ellipse', { cy: 10, rx: 18, ry: 5, fill: '#000', opacity: .3, filter: 'url(#blur3)' }));
      g.appendChild(el('ellipse', { cy: 0, rx: 18, ry: 12, fill: 'url(#bunG)' }));
      g.appendChild(el('path', { d: 'M-17,2 Q0,9 17,2', stroke: '#B07A2E', 'stroke-width': 1.4, fill: 'none', opacity: .5 }));
      const r = rnd(333);
      for (let i = 0; i < 9; i++) {
        const a = r() * 6.28, d = r() * 11;
        g.appendChild(el('ellipse', { cx: Math.cos(a) * d, cy: Math.sin(a) * d * .7, rx: 1.5, ry: 1, fill: '#F6E0AE', opacity: .7 }));
      }
      return g;
    },
    drink(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('ellipse', { cy: 12, rx: 12, ry: 4, fill: '#000', opacity: .3, filter: 'url(#blur3)' }));
      g.appendChild(el('circle', { r: 12, fill: 'url(#drinkG)' }));
      g.appendChild(el('circle', { r: 8.5, fill: '#2A211A' }));
      g.appendChild(el('rect', { x: -1.6, y: -18, width: 3.2, height: 14, rx: 1.4, fill: '#F0E6D2', transform: 'rotate(12)' }));
      return g;
    },
    saucePool(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: blob(0, 0, 52, 0.34, 909, 40), fill: 'url(#saucePoolG)', opacity: .9 }));
      g.appendChild(el('path', { d: blob(0, 0, 52, 0.34, 909, 40), fill: 'none', stroke: '#6E120B', 'stroke-width': 1.6, opacity: .35 }));
      g.appendChild(el('ellipse', { cx: -12, cy: -12, rx: 20, ry: 11, fill: '#FFF', opacity: .13, filter: 'url(#blur8)' }));
      return g;
    },
    cheesePool(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: blob(0, 0, 50, 0.3, 919, 40), fill: 'url(#cheesePoolG)', opacity: .95 }));
      const r = rnd(343);
      for (let i = 0; i < 7; i++) {
        const a = r() * 6.28, d = r() * 40;
        g.appendChild(el('ellipse', { cx: Math.cos(a) * d, cy: Math.sin(a) * d * .8, rx: 6 + r() * 12, ry: 4 + r() * 8, fill: '#FFFBEA', opacity: .35 }));
      }
      return g;
    },
    chicken(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', {
        d: 'M-13,1 C-15,-4 -12,-9 -7,-11 C-4,-14 1,-13 4,-12 C8,-14 13,-10 14,-5 C16,-1 14,4 11,6 C9,10 4,12 0,11 C-4,13 -9,11 -11,8 C-14,6 -14,4 -13,1 Z',
        fill: 'url(#chickG)'
      }));
      const r = rnd(11);
      for (let i = 0; i < 26; i++) {
        const a = r() * 6.28, d = Math.sqrt(r()) * 11;
        g.appendChild(el('circle', { cx: Math.cos(a) * d, cy: Math.sin(a) * d * .85, r: .8 + r() * 1.6, fill: r() > .45 ? '#B9660F' : '#F8D08C', opacity: .5 }));
      }
      g.appendChild(el('ellipse', { cx: -3.5, cy: -4.5, rx: 5, ry: 3.2, fill: '#FFE0A8', opacity: .28, transform: 'rotate(-20 -3.5 -4.5)' }));
      return g;
    },
    fries(s) {
      const g = el('g', { transform: `scale(${s})` });
      const r = rnd(303);
      for (let i = 0; i < 11; i++) {
        const a = -62 + i * 12 + (r() - .5) * 10, len = 26 + r() * 12;
        const x = (r() - .5) * 12, y = (r() - .5) * 8;
        g.appendChild(el('rect', {
          x: -3.1, y: -len / 2, width: 6.2, height: len, rx: 2.6,
          fill: r() > .5 ? 'url(#fryG)' : '#E9B44E',
          transform: `translate(${x} ${y}) rotate(${a})`
        }));
      }
      return g;
    },
    wedges(s) {
      const g = el('g', { transform: `scale(${s})` });
      const r = rnd(313);
      for (let i = 0; i < 4; i++) {
        const a = i * 84 + r() * 20;
        g.appendChild(el('path', {
          d: 'M-4,-16 Q4,-18 6,-6 Q7,4 2,15 Q-3,16 -5,6 Q-8,-6 -4,-16 Z',
          fill: 'url(#fryG)', stroke: '#B87A2A', 'stroke-width': .8,
          transform: `rotate(${a}) translate(${(r() - .5) * 14} ${(r() - .5) * 12})`
        }));
      }
      return g;
    },
    slaw(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('ellipse', { cy: 9, rx: 15, ry: 5, fill: '#000', opacity: .28, filter: 'url(#blur3)' }));
      g.appendChild(el('path', { d: 'M-15,-2 L-11,14 Q0,17 11,14 L15,-2 Z', fill: '#F4EFE6' }));
      g.appendChild(el('path', { d: 'M-15,-2 L-11,14 Q0,17 11,14 L15,-2 Z', fill: 'none', stroke: '#CFC6B8', 'stroke-width': 1 }));
      g.appendChild(el('ellipse', { cy: -2, rx: 15, ry: 6, fill: 'url(#slawG)' }));
      const r = rnd(323);
      for (let i = 0; i < 16; i++) {
        const x = (r() - .5) * 24, y = -2 + (r() - .5) * 8;
        g.appendChild(el('rect', { x, y, width: 2 + r() * 5, height: 1.6, rx: .8, fill: r() > .5 ? '#F7F3EA' : '#E8A88E', opacity: .95, transform: `rotate(${r() * 180} ${x} ${y})` }));
      }
      return g;
    },
    bun(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('ellipse', { cy: 10, rx: 18, ry: 5, fill: '#000', opacity: .3, filter: 'url(#blur3)' }));
      g.appendChild(el('ellipse', { cy: 0, rx: 18, ry: 12, fill: 'url(#bunG)' }));
      g.appendChild(el('path', { d: 'M-17,2 Q0,9 17,2', stroke: '#B07A2E', 'stroke-width': 1.4, fill: 'none', opacity: .5 }));
      const r = rnd(333);
      for (let i = 0; i < 9; i++) {
        const a = r() * 6.28, d = r() * 11;
        g.appendChild(el('ellipse', { cx: Math.cos(a) * d, cy: Math.sin(a) * d * .7, rx: 1.5, ry: 1, fill: '#F6E0AE', opacity: .7 }));
      }
      return g;
    },
    drink(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('ellipse', { cy: 12, rx: 12, ry: 4, fill: '#000', opacity: .3, filter: 'url(#blur3)' }));
      g.appendChild(el('circle', { r: 12, fill: 'url(#drinkG)' }));
      g.appendChild(el('circle', { r: 8.5, fill: '#2A211A' }));
      g.appendChild(el('rect', { x: -1.6, y: -18, width: 3.2, height: 14, rx: 1.4, fill: '#F0E6D2', transform: 'rotate(12)' }));
      return g;
    },
    saucePool(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: blob(0, 0, 52, 0.34, 909, 40), fill: 'url(#saucePoolG)', opacity: .9 }));
      g.appendChild(el('path', { d: blob(0, 0, 52, 0.34, 909, 40), fill: 'none', stroke: '#6E120B', 'stroke-width': 1.6, opacity: .35 }));
      g.appendChild(el('ellipse', { cx: -12, cy: -12, rx: 20, ry: 11, fill: '#FFF', opacity: .13, filter: 'url(#blur8)' }));
      return g;
    },
    cheesePool(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: blob(0, 0, 50, 0.3, 919, 40), fill: 'url(#cheesePoolG)', opacity: .95 }));
      const r = rnd(343);
      for (let i = 0; i < 7; i++) {
        const a = r() * 6.28, d = r() * 40;
        g.appendChild(el('ellipse', { cx: Math.cos(a) * d, cy: Math.sin(a) * d * .8, rx: 6 + r() * 12, ry: 4 + r() * 8, fill: '#FFFBEA', opacity: .35 }));
      }
      return g;
    },
    chicken(s) {
      const g = el('g', { transform: `scale(${s})` });
      g.appendChild(el('path', { d: 'M-12,2 C-13,-7 -6,-12 1,-11 C9,-10 13,-4 12,2 C11,8 5,12 -1,11 C-7,10 -11,8 -12,2 Z', fill: 'url(#chickG)' }));
      const r = rnd(11);
      for (let i = 0; i < 16; i++) {
        const a = r() * 6.28, d = r() * 9;
        g.appendChild(el('circle', { cx: Math.cos(a) * d, cy: Math.sin(a) * d, r: .9 + r() * 1.2, fill: r() > .5 ? '#B96A18' : '#F6C97A', opacity: .4 }));
      }
      return g;
    }
  };

  /* ---------- هندسة الأجزاء ---------- */
  const quadrantOf = (x, y) => (x >= CX ? (y < CY ? 0 : 1) : (y < CY ? 3 : 2));
  const inPortion = (x, y, p, side, q) => {
    if (p === 'full') return true;
    if (p === 'half') return side === 'l' ? x < CX : x >= CX;
    return quadrantOf(x, y) === q;
  };

  function slotsFor(seed, count, R) {
    const r = rnd(seed), out = [];
    const rings = [[0.36, Math.round(count * 0.34)], [0.60, Math.round(count * 0.33)], [0.80, 0]];
    rings[2][1] = Math.max(0, count - rings[0][1] - rings[1][1]);
    rings.forEach(([rf, n], ri) => {
      const off = r() * 6.28;
      for (let i = 0; i < n; i++) {
        const a = off + (i / n) * 6.283 + (r() - .5) * .4;
        const d = R * rf * (0.93 + r() * 0.16);
        out.push({ x: CX + Math.cos(a) * d, y: CY + Math.sin(a) * d, rot: r() * 360, sc: 0.8 + r() * 0.4, ring: ri });
      }
    });
    return out;
  }

  const DEFS = `
    <radialGradient id="plateG" cx="42%" cy="34%" r="70%">
      <stop offset="0" stop-color="#2B241D"/><stop offset="72%" stop-color="#1C1712"/><stop offset="100%" stop-color="#0E0B09"/>
    </radialGradient>
    <radialGradient id="crustG" cx="36%" cy="28%" r="80%">
      <stop offset="0" stop-color="#E2AC66"/><stop offset="48%" stop-color="#CB8C3F"/><stop offset="82%" stop-color="#A9691F"/><stop offset="100%" stop-color="#7C4A13"/>
    </radialGradient>
    <radialGradient id="doughG" cx="40%" cy="30%" r="74%">
      <stop offset="0" stop-color="#F3D8A8"/><stop offset="62%" stop-color="#E7C088"/><stop offset="100%" stop-color="#CFA166"/>
    </radialGradient>
    <radialGradient id="sauceG" cx="34%" cy="28%" r="78%">
      <stop offset="0" stop-color="#D14A2E"/><stop offset="58%" stop-color="#B32B1B"/><stop offset="100%" stop-color="#7E170F"/>
    </radialGradient>
    <radialGradient id="sauceW" cx="34%" cy="28%" r="78%">
      <stop offset="0" stop-color="#FDFAF0"/><stop offset="100%" stop-color="#E2D6BC"/>
    </radialGradient>
    <radialGradient id="cheeseG" cx="38%" cy="30%" r="72%">
      <stop offset="0" stop-color="#FCEDBC"/><stop offset="55%" stop-color="#EFD491"/><stop offset="100%" stop-color="#CBA75F"/>
    </radialGradient>
    <radialGradient id="pepG" cx="34%" cy="28%" r="78%">
      <stop offset="0" stop-color="#E25A3C"/><stop offset="58%" stop-color="#C63A24"/><stop offset="100%" stop-color="#942515"/>
    </radialGradient>
    <radialGradient id="mushG" cx="34%" cy="24%" r="84%">
      <stop offset="0" stop-color="#C99A5F"/><stop offset="55%" stop-color="#A97C43"/><stop offset="100%" stop-color="#7A5326"/>
    </radialGradient>
    <radialGradient id="basilG" cx="34%" cy="24%" r="82%">
      <stop offset="0" stop-color="#63AE3E"/><stop offset="100%" stop-color="#2A6220"/>
    </radialGradient>
    <radialGradient id="jalG" cx="36%" cy="26%" r="82%">
      <stop offset="0" stop-color="#82C753"/><stop offset="100%" stop-color="#3A7A24"/>
    </radialGradient>
    <radialGradient id="bellG" cx="36%" cy="26%" r="82%">
      <stop offset="0" stop-color="#EA5B4E"/><stop offset="100%" stop-color="#A92820"/>
    </radialGradient>
    <radialGradient id="chickG" cx="36%" cy="28%" r="80%">
      <stop offset="0" stop-color="#EFB45E"/><stop offset="58%" stop-color="#CE8127"/><stop offset="100%" stop-color="#9A5412"/>
    </radialGradient>
    <radialGradient id="fryG" cx="34%" cy="24%" r="84%">
      <stop offset="0" stop-color="#FBD46B"/><stop offset="60%" stop-color="#EDB93F"/><stop offset="100%" stop-color="#C98C1E"/>
    </radialGradient>
    <radialGradient id="bunG" cx="34%" cy="26%" r="80%">
      <stop offset="0" stop-color="#F2D49A"/><stop offset="58%" stop-color="#DFAE63"/><stop offset="100%" stop-color="#B47C2F"/>
    </radialGradient>
    <radialGradient id="drinkG" cx="34%" cy="26%" r="80%">
      <stop offset="0" stop-color="#3B3129"/><stop offset="100%" stop-color="#151210"/>
    </radialGradient>
    <radialGradient id="slawG" cx="40%" cy="30%" r="76%">
      <stop offset="0" stop-color="#FBF7EC"/><stop offset="70%" stop-color="#EFE3D2"/><stop offset="100%" stop-color="#D9C6AE"/>
    </radialGradient>
    <radialGradient id="saucePoolG" cx="36%" cy="28%" r="78%">
      <stop offset="0" stop-color="#D4402A"/><stop offset="60%" stop-color="#B22B1A"/><stop offset="100%" stop-color="#7C150D"/>
    </radialGradient>
    <radialGradient id="cheesePoolG" cx="36%" cy="28%" r="78%">
      <stop offset="0" stop-color="#FFE9A8"/><stop offset="60%" stop-color="#F2C95F"/><stop offset="100%" stop-color="#D3A02C"/>
    </radialGradient>
    <radialGradient id="gloss" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <pattern id="check" width="13" height="13" patternUnits="userSpaceOnUse">
      <rect width="13" height="13" fill="#E7D8B6"/>
      <rect width="6.5" height="6.5" fill="#3A3226"/><rect x="6.5" y="6.5" width="6.5" height="6.5" fill="#3A3226"/>
    </pattern>
    <linearGradient id="boxG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2A231C"/><stop offset="100%" stop-color="#120F0C"/>
    </linearGradient>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="2.5" stdDeviation="2.6" flood-color="#3A1B05" flood-opacity=".5"/>
    </filter>
    <filter id="blur18"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="blur3"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="3" seed="9" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
    <filter id="mottle"><feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="4" seed="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
    <filter id="mottle2"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="17" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
  `;

  function buildSVG(state, cfg, placing) {
    const svg = el('svg', { viewBox: '0 0 400 400', id: 'dish', role: 'img', 'aria-label': 'الطبق' });
    const defs = el('defs'); defs.innerHTML = DEFS;
    svg.appendChild(defs);

    const size = cfg.sizes.find(s => s.id === state.size) || cfg.sizes[1];
    const R = 150 * size.scale;
    const cP = 'cp' + Math.random().toString(36).slice(2, 7);
    const clipPaths = el('defs');

    // الطبق (للبيتزا فقط)
    if (cfg.base !== 'box') {
    svg.appendChild(el('circle', { cx: CX, cy: CY + 6, r: R * 1.13, fill: 'url(#plateG)' }));
    svg.appendChild(el('circle', { cx: CX, cy: CY + 6, r: R * 1.13, fill: 'none', stroke: '#3A3026', 'stroke-width': 1.5, opacity: .8 }));
    svg.appendChild(el('circle', { cx: CX, cy: CY + 6, r: R * 1.06, fill: 'none', stroke: '#0B0908', 'stroke-width': 8, opacity: .45, filter: 'url(#blur3)' }));
    }

    // ظل البيتزا
    svg.appendChild(el('ellipse', { cx: CX, cy: CY + 10, rx: R * 1.0, ry: R * 0.97, fill: '#000', opacity: .62, filter: 'url(#blur18)' }));

    // ---- قاعدة الطبق: بيتزا أو بوكس ----
    if (cfg.base === 'box') {
      const bw = R * 1.72, bh = R * 1.5, rx = 16;
      const boxRect = (x, y, w, h, r2) => `M${x + r2},${y} H${x + w - r2} Q${x + w},${y} ${x + w},${y + r2} V${y + h - r2} Q${x + w},${y + h} ${x + w - r2},${y + h} H${x + r2} Q${x},${y + h} ${x},${y + h - r2} V${y + r2} Q${x},${y} ${x + r2},${y} Z`;
      const X = CX - bw / 2, Y = CY - bh / 2;
      svg.appendChild(el('path', { d: boxRect(X, Y + 10, bw, bh, rx), fill: '#000', opacity: .6, filter: 'url(#blur18)' }));
      svg.appendChild(el('path', { d: boxRect(X, Y, bw, bh, rx), fill: 'url(#boxG)' }));
      svg.appendChild(el('path', { d: boxRect(X + 7, Y + 7, bw - 14, bh - 14, rx - 5), fill: 'url(#check)', opacity: .55 }));
      svg.appendChild(el('path', { d: boxRect(X + 7, Y + 7, bw - 14, bh - 14, rx - 5), fill: '#000', opacity: .34 }));
      svg.appendChild(el('path', { d: boxRect(X + 7, Y + 7, bw - 14, bh - 14, rx - 5), fill: 'none', stroke: '#000', 'stroke-width': 12, opacity: .4, filter: 'url(#blur6)' }));
      svg.appendChild(el('path', { d: boxRect(X, Y, bw, bh, rx), fill: 'none', stroke: '#FFC400', 'stroke-width': 5, opacity: .95 }));
      const n = size.pieces || 3;
      const cols = n <= 3 ? 3 : 3, rows = Math.ceil(n / cols);
      const iw = bw - 56, ih = bh - 54;
      const rp = rnd(555);
      for (let i = 0; i < n; i++) {
        const c = i % cols, r = Math.floor(i / cols);
        const x = X + 28 + (iw / cols) * (c + .5) + (rp() - .5) * 10;
        const y = Y + 27 + (ih / rows) * (r + .5) + (rp() - .5) * 8;
        const psc = 2.5 * (R / 150);
        const art = ART.chicken(1);
        art.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(rp() * 40 - 20).toFixed(0)}) scale(${psc.toFixed(2)})`);
        art.setAttribute('filter', 'url(#soft)');
        const wg = el('g', { class: 'pop' }); wg.appendChild(art); svg.appendChild(wg);
      }
      svg.appendChild(el('path', { d: boxRect(X, Y, bw, bh, rx), fill: 'none', stroke: '#FFC400', 'stroke-width': 5, opacity: .95 }));
    }

    // ---- العجينة ----
    if (cfg.base !== 'box') {
    const crustD = blob(CX, CY, R, 0.045, 21);
    clipPaths.appendChild(Object.assign(el('clipPath', { id: cP + 'crust' }), { innerHTML: `<path d="${crustD}"/>` }));
    const gDough = el('g', { class: 'ly ly-dough' });
    gDough.appendChild(el('path', { d: crustD, fill: 'url(#crustG)' }));
    // حبيبات وتحمير العجينة
    gDough.appendChild(el('rect', { width: 400, height: 400, filter: 'url(#mottle)', opacity: .42, style: 'mix-blend-mode:multiply', 'clip-path': `url(#${cP}crust)` }));
    gDough.appendChild(el('rect', { width: 400, height: 400, filter: 'url(#grain)', opacity: .18, style: 'mix-blend-mode:overlay', 'clip-path': `url(#${cP}crust)` }));
    // فقاعات على الحرف
    const rb = rnd(77);
    for (let i = 0; i < 26; i++) {
      const a = rb() * 6.283, d = R * (0.90 + rb() * 0.07);
      const x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d;
      gDough.appendChild(el('ellipse', {
        cx: x, cy: y, rx: 2.4 + rb() * 5, ry: 1.8 + rb() * 3.4,
        fill: rb() > .45 ? '#F0C68A' : '#8A5520', opacity: .38,
        transform: `rotate(${rb() * 180} ${x} ${y})`
      }));
    }
    // تحمير الحرف
    const rc2 = rnd(91);
    for (let i = 0; i < 16; i++) {
      const a = rc2() * 6.283, d = R * (0.955 + rc2() * 0.03);
      const x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d;
      gDough.appendChild(el('ellipse', {
        cx: x, cy: y, rx: 5 + rc2() * 12, ry: 3.5 + rc2() * 7,
        fill: rc2() > .4 ? '#7A4614' : '#C98F45', opacity: .42, filter: 'url(#blur3)',
        style: 'mix-blend-mode:multiply', transform: `rotate(${rc2() * 180} ${x} ${y})`
      }));
    }
    // اللب
    const innerD = blob(CX, CY, R * 0.865, 0.03, 33);
    gDough.appendChild(el('path', { d: innerD, fill: 'url(#doughG)' }));
    gDough.appendChild(el('path', { d: innerD, fill: 'none', stroke: '#A9762F', 'stroke-opacity': .3, 'stroke-width': 4 }));
    if (state.crust === 'stuffed') {
      const rOut = blob(CX, CY, R * 0.965, 0.03, 141);
      const rIn = blob(CX, CY, R * 0.885, 0.03, 142);
      gDough.appendChild(el('path', { d: rOut + ' ' + rIn, 'fill-rule': 'evenodd', fill: '#F5DFA8', opacity: .97 }));
      gDough.appendChild(el('path', { d: rIn, fill: 'none', stroke: '#C08B3C', 'stroke-width': 2, opacity: .45 }));
      const rc = rnd(12);
      for (let i = 0; i < 18; i++) {
        const a = rc() * 6.283, d = R * (0.905 + rc() * 0.04);
        gDough.appendChild(el('ellipse', {
          cx: CX + Math.cos(a) * d, cy: CY + Math.sin(a) * d,
          rx: 3 + rc() * 6, ry: 2 + rc() * 4, fill: '#FFF6DA', opacity: .5,
          transform: `rotate(${rc() * 180} ${CX + Math.cos(a) * d} ${CY + Math.sin(a) * d})`
        }));
      }
    }
    svg.appendChild(gDough);
    }

    // ---- الصوص ----
    if (cfg.base !== 'box') {
    const sauce = cfg.sauces.find(s => s.id === state.sauce);
    const white = sauce && sauce.white;
    const rS = R * 0.868;
    const sauceD = blob(CX, CY, rS, 0.055, 44);
    clipPaths.appendChild(Object.assign(el('clipPath', { id: cP + 'sauce' }), { innerHTML: `<path d="${sauceD}"/>` }));
    const gSauce = el('g', { class: 'ly ly-sauce' });
    gSauce.appendChild(el('path', { d: sauceD, fill: white ? 'url(#sauceW)' : 'url(#sauceG)' }));
    gSauce.appendChild(el('rect', { width: 400, height: 400, filter: 'url(#mottle2)', opacity: .3, style: 'mix-blend-mode:multiply', 'clip-path': `url(#${cP}sauce)` }));
    // لمعان الصوص
    gSauce.appendChild(el('ellipse', { cx: CX - R * .3, cy: CY - R * .34, rx: R * .42, ry: R * .22, fill: 'url(#gloss)', opacity: .18, filter: 'url(#blur8)' }));
    svg.appendChild(gSauce);

    // ---- الجبنة ----
    const gCheese = el('g', { class: 'ly ly-cheese' });
    if (state.cheese !== 'none') {
      const rC = R * 0.795;
      const cheeseD = blob(CX, CY, rC, 0.075, 66);
      clipPaths.appendChild(Object.assign(el('clipPath', { id: cP + 'cheese' }), { innerHTML: `<path d="${cheeseD}"/>` }));
      gCheese.appendChild(el('path', { d: cheeseD, fill: 'url(#cheeseG)', opacity: .97 }));
      // أصابع الجبنة السايحة على الأطراف
      const rf = rnd(123);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.283 + rf() * .22, d = rC * (0.93 + rf() * 0.035);
        gCheese.appendChild(el('ellipse', {
          cx: CX + Math.cos(a) * d, cy: CY + Math.sin(a) * d,
          rx: 4 + rf() * 6, ry: 3 + rf() * 4, fill: 'url(#cheeseG)', opacity: .8,
          transform: `rotate(${rf() * 180} ${CX + Math.cos(a) * d} ${CY + Math.sin(a) * d})`
        }));
      }
      const r3 = rnd(51);
      // فتحات الصوص بين الجبنة
      for (let i = 0; i < 15; i++) {
        const a = r3() * 6.28, d = Math.sqrt(r3()) * rC * 0.86;
        const x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d;
        gCheese.appendChild(el('ellipse', {
          cx: x, cy: y, rx: 5 + r3() * 15, ry: 3.5 + r3() * 9,
          fill: white ? '#E3D5B6' : '#8E1D12', opacity: .62, filter: 'url(#blur3)',
          transform: `rotate(${r3() * 180} ${x} ${y})`
        }));
      }
      // بقع تحمير على الجبنة
      for (let i = 0; i < 7; i++) {
        const a = r3() * 6.28, d = Math.sqrt(r3()) * rC * 0.78;
        const x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d;
        gCheese.appendChild(el('ellipse', {
          cx: x, cy: y, rx: 7 + r3() * 14, ry: 5 + r3() * 9,
          fill: '#C89A4E', opacity: .45, filter: 'url(#blur3)', style: 'mix-blend-mode:multiply',
          transform: `rotate(${r3() * 180} ${x} ${y})`
        }));
      }
      // بقع تحمير الجبنة
      gCheese.appendChild(el('rect', { width: 400, height: 400, filter: 'url(#mottle2)', opacity: .5, style: 'mix-blend-mode:multiply', 'clip-path': `url(#${cP}cheese)` }));
      gCheese.appendChild(el('rect', { width: 400, height: 400, filter: 'url(#grain)', opacity: .16, style: 'mix-blend-mode:overlay', 'clip-path': `url(#${cP}cheese)` }));
      gCheese.appendChild(el('ellipse', { cx: CX - rC * .3, cy: CY - rC * .36, rx: rC * .4, ry: rC * .22, fill: 'url(#gloss)', opacity: .14, filter: 'url(#blur8)' }));
    }
    svg.appendChild(gCheese);
    }

    // إضاءة دافية على الطبق
    svg.appendChild(el('ellipse', {
      cx: CX - R * .34, cy: CY - R * .42, rx: R * .85, ry: R * .62,
      fill: 'url(#gloss)', opacity: .06, style: 'mix-blend-mode:screen', filter: 'url(#blur18)'
    }));

    // ---- الإضافات ----
    const gTop = el('g', { class: 'ly ly-top' });
    let drawn = 0;
    cfg.toppings.forEach(t => {
      const sel = state.toppings[t.id];
      if (!sel) return;
      if (t.surface) {
        const id = cP + 'surf' + t.id;
        const rq = (sel.p === 'full') ? { x: 0, y: 0, width: 400, height: 400 }
          : (sel.p === 'half') ? (sel.side === 'l' ? { x: 0, y: 0, width: CX, height: 400 } : { x: CX, y: 0, width: 200, height: 400 })
            : { x: (sel.q === 0 || sel.q === 1) ? CX : 0, y: (sel.q === 0 || sel.q === 3) ? 0 : CY, width: 200, height: 200 };
        clipPaths.appendChild(Object.assign(el('clipPath', { id }), { innerHTML: `<rect x="${rq.x}" y="${rq.y}" width="${rq.width}" height="${rq.height}"/>` }));
        const g = el('g', { 'clip-path': `url(#${id})`, class: 'pop' });
        const art = ART[t.art]((t.scale || 1.35) * (R / 150));
        art.setAttribute('transform', `translate(${CX},${CY})`);
        g.appendChild(art);
        gTop.appendChild(g);
        return;
      }
      if (t.fixed) {
        const g = el('g', { class: 'pop', filter: 'url(#soft)' });
        t.fixed.forEach(f => {
          const fsc = (f.sc || 1) * (R / 150);
          const art = ART[t.art](1);
          art.setAttribute('transform', `translate(${CX + f.x * R},${CY + f.y * R}) rotate(${f.rot || 0}) scale(${fsc.toFixed(2)})`);
          g.appendChild(art);
        });
        gTop.appendChild(g);
        return;
      }
      const count = Math.round((t.density || 1) * size.count);
      const sl = slotsFor(t.seed || 100, count, R);
      const g = el('g', { filter: 'url(#soft)' });
      sl.forEach(p => {
        if (!inPortion(p.x, p.y, sel.p, sel.side, sel.q)) return;
        const sc = p.sc * (R / 150);
        const art = ART[t.art](sc);
        art.setAttribute('transform', `translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) rotate(${p.rot.toFixed(0)}) scale(${sc.toFixed(2)})`);
        g.appendChild(art);
        drawn++;
      });
      if (g.childNodes.length) { g.setAttribute('class', 'pop'); gTop.appendChild(g); }
    });
    svg.appendChild(gTop);
    svg.appendChild(clipPaths);

    // دلائل التقسيم
    if (placing) {
      const guides = el('g', { class: 'guide', style: 'opacity:1' });
      [[CX, CY - R * .95, CX, CY + R * .95], [CX - R * .95, CY, CX + R * .95, CY]].forEach(l => {
        guides.appendChild(el('line', { x1: l[0], y1: l[1], x2: l[2], y2: l[3], stroke: '#FFC400', 'stroke-width': 1.6, 'stroke-dasharray': '7 7', opacity: .75 }));
      });
      [[CX + R * .48, CY - R * .48, 'يمين فوق'], [CX + R * .48, CY + R * .52, 'يمين تحت'], [CX - R * .48, CY + R * .52, 'شمال تحت'], [CX - R * .48, CY - R * .48, 'شمال فوق']].forEach(q => {
        const t = el('text', { x: q[0], y: q[1], fill: '#FFC400', 'font-size': 11, 'text-anchor': 'middle', 'font-weight': 700, opacity: .9, 'font-family': 'Cairo,sans-serif' });
        t.textContent = q[2];
        guides.appendChild(t);
      });
      svg.appendChild(guides);
    }
    return svg;
  }

  /* ---------- المحرك ---------- */
  function mount(host, cfg, opts) {
    opts = opts || {};
    const state = {
      size: opts.size || cfg.sizes[1].id,
      crust: opts.crust || cfg.crusts[0].id,
      sauce: opts.sauce || (cfg.sauces[0] || {}).id || null,
      cheese: opts.cheese || (cfg.cheeses[0] || {}).id || null,
      toppings: Object.assign({}, opts.toppings || {}),
      extras: new Set(opts.extras || []),
      step: opts.step || 0
    };
    let placing = null;

    const DEF = { size: 'المقاس', crust: 'العجينة', sauce: 'الصوص', cheese: 'الجبنة', toppings: 'الإضافات' };
    const steps = (cfg.stepList || ['size', 'crust', 'sauce', 'cheese', 'toppings'])
      .map(k => ({ key: k, label: (cfg.stepLabels && cfg.stepLabels[k]) || DEF[k] }));
    const portionLabel = (sel) => {
      if (sel.p === 'full') return 'كامل';
      if (sel.p === 'half') return sel.side === 'l' ? 'نص شمال' : 'نص يمين';
      return 'ربع ' + ['يمين فوق', 'يمين تحت', 'شمال تحت', 'شمال فوق'][sel.q];
    };
    const portionFactor = (p) => p === 'full' ? 1 : p === 'half' ? (cfg.halfFactor || 0.6) : (cfg.quarterFactor || 0.4);
    const round5 = n => Math.round(n / 5) * 5;

    function price() {
      const size = cfg.sizes.find(s => s.id === state.size);
      let total = size.price;
      total += (cfg.crusts.find(c => c.id === state.crust) || {}).price || 0;
      total += (cfg.sauces.find(c => c.id === state.sauce) || {}).price || 0;
      total += (cfg.cheeses.find(c => c.id === state.cheese) || {}).price || 0;
      cfg.toppings.forEach(t => { const sel = state.toppings[t.id]; if (sel) total += sel.p === 'full' ? t.price : round5(t.price * portionFactor(sel.p)); });
      cfg.extras.forEach(e => { if (state.extras.has(e.id)) total += e.price; });
      return total;
    }
    function ticketItems() {
      const size = cfg.sizes.find(s => s.id === state.size);
      const out = [{ k: 'المقاس', v: size.label }];
      const crust = cfg.crusts.find(c => c.id === state.crust); if (crust) out.push({ k: 'العجينة', v: crust.label });
      const sauce = cfg.sauces.find(c => c.id === state.sauce); if (sauce) out.push({ k: 'الصوص', v: sauce.label });
      const cheese = cfg.cheeses.find(c => c.id === state.cheese); if (cheese && cheese.id !== 'none') out.push({ k: 'الجبنة', v: cheese.label });
      cfg.toppings.forEach(t => { const s = state.toppings[t.id]; if (s) out.push({ k: 'إضافة', v: t.label + ' · ' + portionLabel(s) }); });
      cfg.extras.forEach(e => { if (state.extras.has(e.id)) out.push({ k: 'إضافة', v: e.label }); });
      return out;
    }

    host.innerHTML = '';
    const stage = document.createElement('div'); stage.className = 'stage';
    const wrap = document.createElement('div'); wrap.className = 'dishwrap';
    const chip = document.createElement('div'); chip.className = 'pricechip';
    const hint = document.createElement('div'); hint.className = 'hint';
    wrap.append(chip, hint); stage.appendChild(wrap);

    const ticket = document.createElement('div'); ticket.className = 'ticket';
    const stepsBar = document.createElement('div'); stepsBar.className = 'steps';
    const panel = document.createElement('div'); panel.className = 'panel';
    const bar = document.createElement('div'); bar.className = 'bar';
    host.append(stage, ticket, stepsBar, panel, bar);

    function renderDish(animate) {
      const old = wrap.querySelector('svg');
      const svg = buildSVG(state, cfg, !!placing);
      if (old) old.remove();
      wrap.insertBefore(svg, chip);
      if (animate) svg.classList.add('pop');
      wrap.classList.toggle('placing', !!placing);
      if (placing) {
        const sel = state.toppings[placing.id];
        hint.textContent = sel.p === 'quarter' ? 'اضغط على الربع اللي عايزها فيه' : 'اضغط على النص اللي عايزها فيه';
      }
    }
    function renderChip() {
      chip.innerHTML = money(price()) + ' <small>ج.م</small>';
      chip.classList.add('pop'); setTimeout(() => chip.classList.remove('pop'), 190);
    }
    function renderTicket() {
      ticket.innerHTML = '';
      ticketItems().forEach(it => {
        const c = document.createElement('div'); c.className = 'tchip';
        c.innerHTML = `${it.k} <b>${it.v}</b>`;
        ticket.appendChild(c);
      });
    }
    function renderSteps() {
      stepsBar.innerHTML = '';
      steps.forEach((s, i) => {
        const b = document.createElement('button');
        b.className = 'step' + (i === state.step ? ' on' : '') + (i < state.step ? ' done' : '');
        b.innerHTML = `<span class="dot">${i < state.step ? '✓' : i + 1}</span>${s.label}`;
        b.onclick = () => { state.step = i; renderSteps(); renderPanel(); };
        stepsBar.appendChild(b);
      });
    }
    function optionCards(list, current, onPick, grid) {
      const box = document.createElement('div'); box.className = 'opts ' + (grid || 'g3');
      list.forEach(o => {
        const b = document.createElement('button');
        b.className = 'opt' + (current === o.id ? ' on' : '');
        if (o.size) b.dataset.size = o.size;
        b.innerHTML = (o.size ? `<span class="sizecircle"></span>` : '') +
          `<span class="nm">${o.label}</span>` +
          (o.desc ? `<span class="ds">${o.desc}</span>` : '') +
          `<span class="pr">${o.price ? '+' + money(o.price) + ' ج.م' : 'الأساس'}</span>`;
        b.onclick = () => { onPick(o.id); renderDish(true); renderChip(); renderTicket(); renderSteps(); renderPanel(); renderBar(); };
        box.appendChild(b);
      });
      return box;
    }
    function renderPanel() {
      panel.innerHTML = '';
      const s = steps[state.step];
      const h = document.createElement('div'); h.className = 'ptitle';
      h.textContent = (cfg.stepTitles && cfg.stepTitles[s.key]) || s.label;
      const sub = document.createElement('div'); sub.className = 'psub';
      sub.textContent = (cfg.stepSubs && cfg.stepSubs[s.key]) || '';
      panel.append(h, sub);

      if (s.key === 'size') {
        panel.appendChild(optionCards(cfg.sizes.map(x => ({ id: x.id, label: x.label, desc: x.desc, price: x.price - cfg.sizes[0].price, size: x.id })), state.size, v => { state.size = v; }));
      } else if (s.key === 'crust') {
        panel.appendChild(optionCards(cfg.crusts, state.crust, v => { state.crust = v; }));
      } else if (s.key === 'sauce') {
        panel.appendChild(optionCards(cfg.sauces, state.sauce, v => { state.sauce = v; }));
      } else if (s.key === 'cheese') {
        panel.appendChild(optionCards(cfg.cheeses, state.cheese, v => { state.cheese = v; }));
      } else {
        const list = document.createElement('div');
        cfg.toppings.forEach(t => {
          const sel = state.toppings[t.id];
          const row = document.createElement('div');
          row.className = 'trow' + (sel ? ' on' : '');
          const ic = document.createElement('div'); ic.className = 'ic';
          const sv = el('svg', { viewBox: '-18 -18 36 36' });
          sv.appendChild(ART[t.art](1));
          ic.appendChild(sv);
          const meta = document.createElement('div'); meta.className = 'meta';
          meta.innerHTML = `<b>${t.label}</b><span>${t.desc || ''} · ${money(t.price)} ج.م</span>`;
          const add = document.createElement('button'); add.className = 'add'; add.textContent = sel ? '−' : '+';
          add.onclick = (ev) => {
            ev.stopPropagation();
            if (state.toppings[t.id]) { delete state.toppings[t.id]; if (placing && placing.id === t.id) placing = null; }
            else state.toppings[t.id] = { p: 'full', side: 'r', q: 0 };
            renderDish(true); renderChip(); renderTicket(); renderSteps(); renderPanel(); renderBar();
          };
          row.append(ic, meta, add);
          list.appendChild(row);

          if (sel) {
            const pr = document.createElement('div'); pr.className = 'portion show';
            [['full', 'كامل', '١٠٠٪'], ['half', 'نص', '٦٠٪'], ['quarter', 'ربع', '٤٠٪']].forEach(([p, lbl, sb]) => {
              const b = document.createElement('button');
              b.className = (sel.p === p ? 'on' : '');
              b.innerHTML = `${lbl}<span class="q">${sb}</span>`;
              b.onclick = () => {
                state.toppings[t.id].p = p;
                placing = p === 'full' ? null : { id: t.id };
                renderDish(true); renderChip(); renderTicket(); renderPanel(); renderBar();
              };
              pr.appendChild(b);
            });
            list.appendChild(pr);
            if (sel.p !== 'full') {
              const where = document.createElement('div'); where.className = 'portion show';
              const info = document.createElement('button');
              info.className = 'placing'; info.style.flex = '2';
              info.innerHTML = `مكانها: ${portionLabel(sel)} <span class="q">اضغط على الطبق أو هنا للتغيير</span>`;
              info.onclick = () => {
                if (sel.p === 'half') sel.side = sel.side === 'r' ? 'l' : 'r';
                else sel.q = (sel.q + 1) % 4;
                renderDish(true); renderTicket(); renderPanel();
              };
              where.appendChild(info);
              list.appendChild(where);
            }
          }
        });
        panel.appendChild(list);

        const ex = document.createElement('div');
        ex.className = 'psub'; ex.style.margin = '18px 0 8px'; ex.textContent = 'مع الطلب';
        panel.appendChild(ex);
        const chips = document.createElement('div'); chips.className = 'chips';
        cfg.extras.forEach(e => {
          const b = document.createElement('button');
          b.className = 'chip' + (state.extras.has(e.id) ? ' on' : '');
          b.innerHTML = `${e.label} <b>+${money(e.price)}</b>`;
          b.onclick = () => {
            if (state.extras.has(e.id)) state.extras.delete(e.id); else state.extras.add(e.id);
            renderChip(); renderTicket(); renderPanel(); renderBar();
          };
          chips.appendChild(b);
        });
        panel.appendChild(chips);
      }

      const nav = document.createElement('div');
      nav.style.cssText = 'display:flex;gap:9px;margin-top:18px';
      if (state.step > 0) {
        const p = document.createElement('button'); p.className = 'btn ghost'; p.textContent = 'السابق';
        p.onclick = () => { state.step--; renderSteps(); renderPanel(); };
        nav.appendChild(p);
      }
      if (state.step < steps.length - 1) {
        const n = document.createElement('button'); n.className = 'btn'; n.textContent = 'التالي: ' + steps[state.step + 1].label;
        n.onclick = () => { state.step++; renderSteps(); renderPanel(); };
        nav.appendChild(n);
      }
      panel.appendChild(nav);
    }
    function renderBar() {
      bar.innerHTML = '';
      const tot = document.createElement('div'); tot.className = 'tot';
      tot.innerHTML = `<b>${money(price())} ج.م</b><span>الإجمالي · ${ticketItems().length} اختيار</span>`;
      const btn = document.createElement('button'); btn.className = 'btn';
      btn.textContent = 'أضف للشنطة';
      btn.onclick = () => {
        (opts.onAdd || function () { })({ kind: 'build', name: cfg.name, price: price(), parts: ticketItems().map(i => i.v), ts: Date.now() });
      };
      bar.append(tot, btn);
    }

    wrap.addEventListener('click', (ev) => {
      if (!placing) return;
      const svg = wrap.querySelector('svg');
      const r = svg.getBoundingClientRect();
      const x = ((ev.clientX - r.left) / r.width) * 400;
      const y = ((ev.clientY - r.top) / r.height) * 400;
      const sel = state.toppings[placing.id];
      if (!sel) return;
      if (sel.p === 'half') sel.side = x >= CX ? 'r' : 'l';
      else sel.q = quadrantOf(x, y);
      placing = null;
      renderDish(true); renderChip(); renderTicket(); renderPanel();
    });

    renderDish(); renderChip(); renderTicket(); renderSteps(); renderPanel(); renderBar();

    return {
      get price() { return price(); },
      get state() { return state; },
      ticket: ticketItems,
      setStep(i) { state.step = i; renderSteps(); renderPanel(); },
      pick(toppingId, portion, side, q) {
        state.toppings[toppingId] = { p: portion || 'full', side: side || 'r', q: q || 0 };
        placing = null;
        renderDish(true); renderChip(); renderTicket(); renderSteps(); renderPanel(); renderBar();
      },
      setSize(id) { state.size = id; renderDish(true); renderChip(); renderTicket(); renderSteps(); renderPanel(); renderBar(); }
    };
  }

  window.TabaqBuilder = { mount };
})();
