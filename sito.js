(() => {
'use strict';
const ONDA = '0000000000000000000000000000000000000000000003zxzsttrvrroolm4jplpnnsl9nptnkprqi59susqdesnisroomoqrqqk44ak232118anvr9cqqpnlmg100000dwxmiobaptvwiplkopnnnolehmk510000000000000000bfrpjhfosnbhljg64iqsrg9nqmomqlgnnliehortdhiedc8200000017abajfrjd8eqpdgtusehqrfddfj9200000000007jh98llfipqxwksxwtlhjnnmminosmjjh7dd51000000000000000000000000000000000000000000000000000000000000000000000000pzzzvsyzszvsq712211100vwsmxzf3swyuhwnrrvxyzgvpbyuutavzvpticvzyzzmvsyvsnvzzzyvsrm3ky9kuq4ltu5hrzzmtqqpppmona1111000000000000000000000000000000000000000000000000000000000006wsjtzwwywetlsuvvrtzzxvtpqhprbou94put44nszunroonooqrn354211auftzttwzyxqututtuxvctj68cuuuwxtatxww9qwzzomrd8pvrnno8igg343211115vxx6lpmsyzs98pvvzymvzxtakldhga1111119anyyzxzi3kwvufqvrnll9imj11114oscpuyyespvxusvk2owuonog8ic1111110000kzvkrxvrqnir56oqvzyu5fyzjuzyspeelm5111100000000002ilmimmfik9fklkdgolosj51hsnokjjge5gd3100000000000000000000000000000000000000000000000000000000000000000qzpcaxyx51fpih100000000vxzwnlvubbsyxyywvbezzzwuzvpk10000000000000001hptrrnkoleffoponljnqk61100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003zzyrj35ejib1000000000ktqvzzwzwtwvyomuurn9drrso574215wsywsxwohuxutvo9wr4dribtyvstzyrtrk45321113vpjsnbspujhntsrggmqoxwzxyzvonnk3akhf800000009jqojlmimegopiecg71000000000000000000000000000000000000000000000000000000000zyvvl35gsnn500000000agrvpshqtxs9osihsurssrvrckpcnmmlhfefeg3000000000000000000000000000000000000004delztwmluvpn9dyslsonuvxusre57a510000000000000000000000000000000000000000000000000000000000000000000000000000000000000000pq8mzplzzvuo3hptlhi3000000000000000000000000000000000000000000000000000000000000000000trvwwwyjguyzyuxm2bwvuvuuh5vs36qn2evuombmigdf112111103sttukhrntwqmxzyrtusrwxqbtk9uzzwvvueghwxycquuutr7nvxqth6lmjhjk5111110aswsivpjqljheefh410000000007hlqngdhhfhghiibcgrurf6ll8100000000000000000000000000000000000000000000000000000000000000000000000000000000000000002zzqaxxr11goj61000000000000pwplxdznfqolk60000000000000cqzzuxvusnoppvp51110nzuzutvvt8qxa8rkbquplmppsrc222111rtxwwvzwjvfsqvxwkrmbnkelh800000nzzyuolhfd101100pvtuwyuyp4kxzzws47vwwusurvwreimzzeupuc7jjiffc11111007vv5ro9swvxxslwkswr43wzyvsvpkvzwtsp7qm7aliedgf21111100000000000000000ckxplryusuq90000000000000000000000000000000000000000000000000000000000000000000000000000000000000b7qyvvtrmwzz7gncsuqmidce311100000000000000000000000000000000000000000000000012zzrbwuk1cvv44432111kumavzouzrukqwpdqzwbsrvqmmdgk741000000016aafhhgilhb835khfjjniki947pqjdssmffokhbhmstnieghkieea16oigk9lpoe886mllb912dflpmkpe35kibmxzm87rh42knkmdaja100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000gznztdcdek91111100000xxxzlxn9nvarp6kvhwyxurzysstpotxpmr4aoyzxrvvhnhjo8dqtssp73jqq68632cvywzzoxq74qrhxzvjqouzyspyswd8rzzywltcwzzt8srsifywb38rvrssrqinj21211110002wtut87tl3jtxzzzw6nruzvvyo25qurptrso6qxzxmggyzlsspj5gpmlkok65312xzzvvssvvzusatntz9t4dpyzxaso3pzzzxoijllm222111110nt99utyyqoqqttshzzbwwdproruvdbooqh100000000000000007lne519d414ef727eosonsoswqkvrmmrqkij61000000000000000000000000000000000000000000000000000000000000000000311bzyfczu81eqh122111110rsnsk7lp4euvzzzsuuuwt8qvyxxxy67ssquuuk7tyxsehpzxbvsta7ppmnod543211oyzxwsrtvvubqprzwltggusqbth4qzzzzsllmnm800000000lwurn47mvhvrtvrmbtwtuevuvg69uwyup8rylruturqtwxui9swvwwzownyutnammh100000000000018txxwvsrusiehkmghm200000000000000000000000000000000000';
const FOGLIO = {"fermo1":[0,0,32,32],"fronte1":[32,0,32,32],"fermo2":[64,0,32,32],"fronte2":[96,0,32,32],"fermo3":[128,0,32,32],"fronte3":[160,0,32,32],"fucile":[192,0,32,32],"colpo":[224,0,8,6],"sparo1":[232,0,32,32],"sparo2":[264,0,32,32],"sparo3":[296,0,32,32],"sparo4":[328,0,32,32],"sparo5":[360,0,32,32],"sparo6":[392,0,32,32],"sparo7":[424,0,32,32],"ricarica1":[456,0,32,32],"ricarica2":[0,32,32,32],"ricarica3":[32,32,32,32],"ricarica4":[64,32,32,32],"ricarica5":[96,32,32,32],"ricarica6":[128,32,32,32],"rosso1":[160,32,32,32],"blu1":[192,32,32,32],"rosso2":[224,32,32,32],"blu2":[256,32,32,32],"rosso3":[288,32,32,32],"blu3":[320,32,32,32],"rosso4":[352,32,32,32],"blu4":[384,32,32,32],"rossogiu":[416,32,32,32],"blugiu":[448,32,32,32],"aquila1":[0,64,64,32],"aquila2":[64,64,64,32],"aquila3":[128,64,64,32],"aquila4":[192,64,64,32],"aquila5":[256,64,64,32],"aquila6":[320,64,64,32],"aquila7":[384,64,64,32],"uovo1":[448,64,32,32],"uovo2":[480,64,32,32],"uovo3":[0,96,32,32],"uovo4":[32,96,32,32],"uovo5":[64,96,32,32],"uovo6":[96,96,32,32],"uovo7":[128,96,32,32],"uovo8":[160,96,32,32],"uovo9":[192,96,32,32],"bomba1":[224,96,32,32],"bomba2":[256,96,32,32],"bomba3":[288,96,32,32],"bomba4":[320,96,32,32],"bomba5":[352,96,32,32],"bomba6":[384,96,32,32],"bomba7":[416,96,32,32],"bomba8":[448,96,32,32],"bomba9":[480,96,32,32],"bomba10":[0,128,32,32],"cuore":[32,128,32,32],"mezzo":[64,128,32,32],"vuoto":[96,128,32,32],"mirino":[128,128,32,32],"erba":[160,128,32,32],"cielo":[192,128,32,32]};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const radice = document.documentElement;
const limita = (v, a, b) => v < a ? a : v > b ? b : v;
const caso = (a, b) => a + Math.random() * (b - a);
const fogli = {};
/* immagini usate nei canvas */
const IMG = { agnolotti:'img/agnolotti.png', forchetta:'img/forchetta.png', coltello:'img/coltello.png', calice:'img/calice.png', grissini:'img/grissini.png',
  telefono:'img/telefono.png', gioco:'img/gioco.png', sala:'img/sala.webp', tovaglia:'img/tovaglia.png' };
const carica = n => fogli[n] || (fogli[n] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = IMG[n]; }));
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

/* ---------- Animazioni: interruttore, preferenze di sistema, visibilità ---------- */
let mosse = !matchMedia('(prefers-reduced-motion:reduce)').matches;
try { const s = localStorage.getItem('animazioni'); if (s) mosse = s === 'si'; } catch (e) {}
const alCambio = [], giri = [];
function applica() {
  radice.classList.toggle('fermo-tutto', !mosse);
  $$('[data-animazioni]').forEach(b => b.setAttribute('aria-checked', mosse));
  alCambio.forEach(f => f());
}
$$('[data-animazioni]').forEach(b => b.addEventListener('click', () => { mosse = !mosse; try { localStorage.setItem('animazioni', mosse ? 'si' : 'no'); } catch (e) {} applica(); }));
const inVista = new Map();
const oss = new IntersectionObserver(v => v.forEach(e => { inVista.set(e.target, e.isIntersecting); (e.target._vista || []).forEach(f => f(e.isIntersecting)); }), { threshold: .05 });
function guarda(el, f) { (el._vista = el._vista || []).push(f || (() => {})); oss.observe(el); }

/* ---------- La sala: colore, luce della notte e una mappa di luce per ogni lampada ---------- */
const SALA = { w: 328, h: 220, lampade: [[145, 45.6], [187.1, 65], [234.6, 88.4], [272.6, 109.8], [94.8, 73], [155.9, 96.4], [212.9, 125.9], [96.1, 111.1], [147.7, 136.5]] };
const RETINO = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - .47);
let datiSala;
const preparaSala = () => datiSala || (datiSala = carica('sala').then(img => {
  const { w, h } = SALA, c = tela(w * 3, h * 3), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const F = []; for (let i = 0; i < 9; i++) F.push(x.getImageData(i % 3 * w, (i / 3 | 0) * h, w, h).data);
  const N = w * h, lin = new Float32Array(256), q = new Float32Array(256);
  for (let i = 0; i < 256; i++) { lin[i] = (i / 255) ** 2.2; q[i] = (i / 255) ** 2; }
  const stato = s => {
    const b = s * 4, alb = new Float32Array(N * 3), amb = new Float32Array(N), luci = [];
    for (let l = 0; l < 9; l++) luci.push(new Float32Array(N));
    for (let p = 0; p < N; p++) {
      for (let k = 0; k < 3; k++) alb[p * 3 + k] = lin[F[b][p * 4 + k]];
      amb[p] = q[F[b + 1][p * 4]] * 3; luci[0][p] = q[F[b + 1][p * 4 + 1]] * 4; luci[1][p] = q[F[b + 1][p * 4 + 2]] * 4;
      for (let k = 0; k < 3; k++) { luci[2 + k][p] = q[F[b + 2][p * 4 + k]] * 4; luci[5 + k][p] = q[F[b + 3][p * 4 + k]] * 4; }
      luci[8][p] = q[F[8][p * 4 + s]] * 4;
    }
    return { alb, amb, luci };
  };
  const padrone = new Uint8Array(N); for (let p = 0; p < N; p++) padrone[p] = F[8][p * 4 + 2] / 20 | 0;
  const uscita = new Uint8ClampedArray(4096); for (let i = 0; i < 4096; i++) { let v = i / 4095 * 3; v = v / (1 + v * .42); uscita[i] = Math.min(1, v) ** (1 / 2.2) * 255; }
  return { S: [stato(0), stato(1)], padrone, uscita, N };
}));
class Sala {
  constructor(d) { this.d = d; this.luce = new Float32Array(9); this.meta = new Float32Array(9); this.ospiti = new Uint8Array(9); this.t = tela(SALA.w, SALA.h); this.x = this.t.getContext('2d'); this.id = this.x.createImageData(SALA.w, SALA.h); this.componi(); }
  accendi(i, si = true) { this.meta[i] = si ? 1 : 0; this.ospiti[i] = si ? 1 : 0; }
  passo() { let m = false; for (let i = 0; i < 9; i++) { const d = this.meta[i] - this.luce[i]; if (Math.abs(d) > .01) { this.luce[i] += Math.abs(d) < .13 ? d : Math.sign(d) * .13; m = true; } } if (m) this.componi(); return m; }
  subito() { this.luce.set(this.meta); this.componi(); }
  componi() {
    const { S, padrone, uscita, N } = this.d, o = this.id.data, w = SALA.w, on = []; for (let i = 0; i < 9; i++) if (this.luce[i] > 0) on.push(i);
    for (let p = 0; p < N; p++) {
      const g = padrone[p]; if (!g) { o[p * 4 + 3] = 0; continue; }
      const s = S[g > 1 && this.ospiti[g - 2] ? 1 : 0]; let L = 0; for (const i of on) L += s.luci[i][p] * this.luce[i];
      const r = RETINO[(p / w | 0) % 4 * 4 + p % w % 4]; if (L > .012) { const k = Math.sqrt(L) * 7 + r * .85; L = k > 0 ? (Math.round(k) / 7) ** 2 : 0; }
      const a = s.amb[p], j = p * 3;
      o[p * 4] = uscita[Math.min(4095, s.alb[j] * (a * .088 + L) * 1.9 * 1365 | 0)];
      o[p * 4 + 1] = uscita[Math.min(4095, s.alb[j + 1] * (a * .126 + L * .62) * 1.9 * 1365 | 0)];
      o[p * 4 + 2] = uscita[Math.min(4095, s.alb[j + 2] * (a * .150 + L * .27) * 1.9 * 1365 | 0)];
      o[p * 4 + 3] = 255;
    }
    this.x.putImageData(this.id, 0, 0);
  }
}

/* ---------- Sprite del gioco ---------- */
let F2; const pronto2 = carica('gioco').then(i => F2 = i);
function sprite(x, n, px, py, specchio) {
  const s = FOGLIO[n]; px = Math.round(px); py = Math.round(py);
  if (specchio) { x.save(); x.translate(px + s[2], py); x.scale(-1, 1); x.drawImage(F2, ...s, 0, 0, s[2], s[3]); x.restore(); } else x.drawImage(F2, ...s, px, py, s[2], s[3]);
}
/* paesaggio a gradini, in funzione della larghezza */
function paesaggio(w, h, prato) {
  const c = tela(w, h), x = c.getContext('2d'), base = h - prato;
  x.fillStyle = '#8ed3ee'; x.fillRect(0, 0, w, h);
  const fasce = [['#a5def3', .55], ['#bde8f6', .74], ['#d6f1f9', .9]];
  for (let y = 0; y < base; y++) for (let i = 0; i < w; i += 1) { const v = y / base; for (const [col, da] of fasce) { const t = (v - da) / .1 + .5; if (t > RETINO[y % 4 * 4 + i % 4] + .5) { x.fillStyle = col; x.fillRect(i, y, 1, 1); } } }
  const nube = (nx, ny, k) => { x.fillStyle = '#fff'; [[0, 4, 34, 5], [5, 1, 20, 4], [10, -2, 10, 4], [22, 2, 9, 3]].forEach(([a, b, l, z]) => x.fillRect(nx + a * k | 0, ny + b * k | 0, l * k | 0, z * k | 0)); x.fillStyle = '#d6f1f9'; x.fillRect(nx + 3 * k | 0, ny + 8 * k | 0, 28 * k | 0, 1); };
  nube(w * .60, h * .13, 1); nube(w * .87, h * .28, .8); nube(w * .30, h * .07, .7);
  const monti = (col, luce, y0, amp, f, s) => { for (let i = 0; i < w; i++) { const a = i / f + s, y = Math.round(y0 - amp * (.5 + .5 * Math.sin(a)) * (.65 + .35 * Math.sin(a * 2.3 + 1)) - amp * .16 * Math.abs(((i * .11 + s) % 2) - 1)); x.fillStyle = col; x.fillRect(i, y, 1, h - y); if (Math.cos(a) < .1) { x.fillStyle = luce; x.fillRect(i, y, 1, 2 + (i * 7 % 5)); } } };
  monti('#8fc4c6', '#b6dedd', base - 12, h * .24, 31, .7); monti('#5fa097', '#7fbcae', base - 5, h * .16, 22, 2.3);
  for (let i = -4; i < w; i += 7) { const a = 9 + (i * 13 % 7 + 7) % 7 + 4 * Math.sin(i * .07), b = base + 2; for (let k = 0; k < a; k++) { const l = Math.ceil((k % 4 + k * .55) * .62) + 1; x.fillStyle = '#245e48'; x.fillRect(i + 4 - l, b - a + k, l * 2, 1); x.fillStyle = '#38805d'; x.fillRect(i + 4 - l, b - a + k, 1, 1); } }
  if (F2) for (let i = 0; i < w; i += 32) for (let y = base; y < h; y += 32) { const e = FOGLIO.erba; x.drawImage(F2, e[0], e[1] + (y > base ? 16 : 0), 32, y > base ? 16 : 32, i, y, 32, y > base ? 16 : 32); if (y > base) x.drawImage(F2, e[0], e[1] + 16, 32, 16, i, y + 16, 32, 16); }
  return c;
}

/* ---------- Apertura: quattro scene, a fuoco solo quella che si guarda ---------- */
const LW = 240, LH = 152;
function archi(x, cx, cy, t, colore) { // onde dello squillo a gradini
  x.fillStyle = colore;
  for (let k = 0; k < 3; k++) { if ((t + k) % 4 > 2) continue; const r = 62 + k * 11; for (let a = -.62; a <= .62; a += .018) for (const s of [0, Math.PI]) { const px = Math.round(cx + Math.cos(a + s) * r), py = Math.round(cy + Math.sin(a + s) * r); x.fillRect(px, py, 2, 2); } }
}
const scene = {
  aldente: async () => {
    const [tv, pi, fo, co, ca, gr] = await Promise.all(['tovaglia', 'agnolotti', 'forchetta', 'coltello', 'calice', 'grissini'].map(carica));
    return (x, t) => { x.fillStyle = x.createPattern(tv, 'repeat'); x.fillRect(0, 0, LW, LH); x.drawImage(gr, 166, 104); x.drawImage(fo, 7, 4); x.drawImage(co, 186, 0); x.drawImage(ca, 196, -8); x.drawImage(pi, 38, -4);
      x.fillStyle = '#fff'; for (let k = 0; k < 3; k++) for (let i = 0; i < 26; i++) { const v = (i + t * .7 + k * 9) % 26; if ((i + k + (t >> 1)) % 3 === 0 && v > 3) { x.globalAlpha = .75 * (1 - v / 26); x.fillRect(Math.round(100 + k * 17 + Math.sin(v * .42 + k) * 4), Math.round(72 - v * 2.4), 2, 3); } } x.globalAlpha = 1; };
  },
  tavolio: async () => {
    const s = new Sala(await preparaSala()), ordine = [5, 8, 1, 7, 6, 4, 2, 0, 3]; s.accendi(5); s.subito(); let n = 1;
    return (x, t) => { if (mosse && t % 14 === 0 && t) { if (n < 9) s.accendi(ordine[n++]); else { for (let i = 0; i < 9; i++) if (i !== 5) s.accendi(i, false); n = 1; } } s.passo(); x.fillStyle = '#072a25'; x.fillRect(0, 0, LW, LH); x.drawImage(s.t, -36, -34); };
  },
  agente: async () => {
    const te = await carica('telefono');
    return (x, t) => { x.fillStyle = '#ffd23f'; x.fillRect(0, 0, LW, LH); const q = t % 24 < 12, d = mosse && q ? (t % 2 ? 1 : -1) : 0; if (q) archi(x, 120, 72, t, '#5d3fe0'); x.drawImage(te, 38 + d, -6); };
  },
  feathered: async () => {
    await pronto2; const f = paesaggio(LW, LH, 22);
    return (x, t) => { x.drawImage(f, 0, 0); const b = [1, 2, 3, 4][(t >> 1) % 4]; const a = [1, 2, 3, 5, 6, 7][(t >> 1) % 6];
      const X = n => ((n + t * 2.6) % 330) - 45; sprite(x, 'rosso' + b, 285 - X(40), 14); sprite(x, 'blu' + b, 285 - X(170), 34); sprite(x, 'rosso' + b, 285 - X(255), 92);
      sprite(x, 'aquila' + a, 88, 50 + Math.round(Math.sin(t * .3) * 2)); sprite(x, 'fronte' + (1 + (t >> 2) % 3), 104, LH - 22 - 30); };
  }
};
const quadri = $$('.quadro').map(el => ({ el, c: $('canvas', el), x: $('canvas', el).getContext('2d'), nome: el.className.match(/q-(\w+)/)[1], liv: 4, t: 0, b: tela(LW, LH) }));
let fuoco = 1, scelto = 0;
const stretto = () => innerWidth <= 820;
const mezzi = [2, 4, 8].map(k => tela(LW / k, LH / k));
function disegnaA(x, q, liv, sx = 0, sy = 0, sw = LW, sh = LH, dw = LW, dh = LH) { // riduce a blocchi e riporta su
  x.imageSmoothingEnabled = false; let da = q.b;
  if (liv > 1) for (const m of mezzi) { const y = m.getContext('2d'); y.imageSmoothingEnabled = true; y.drawImage(da, 0, 0, m.width, m.height); da = m; if (LW / m.width === liv) break; }
  else x.imageSmoothingEnabled = dw < sw;
  x.drawImage(da, sx / liv, sy / liv, sw / liv, sh / liv, 0, 0, dw, dh);
}
function mostra(q) { if (!q.scena) return; q.scena(q.b.getContext('2d'), q.t); disegnaA(q.x, q, q.liv); }
const lavori = $('#lavori'), fila = $('.quadri'), tacche = $$('.tacche button');
function misura() {
  const W = fila.clientWidth, H = fila.clientHeight;
  for (const q of quadri) { const s = q.c.parentNode, larg = stretto() ? s.clientWidth : W * .553, k = Math.max(larg / (stretto() ? 118 : LW), s.clientHeight / LH); q.c.style.width = LW * k + 'px'; q.c.style.height = LH * k + 'px'; }
  if (stretto()) segui();
}
function segna() { tacche.forEach((t, i) => i === fuoco ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')); }
function metti(i) { if (i === fuoco) return; fuoco = i; quadri.forEach((q, j) => q.el.classList.toggle('fuoco', i === j)); segna(); if (!mosse) quadri.forEach((q, j) => { q.liv = j === i ? 1 : 4; mostra(q); }); }
/* sul telefono si scorre col dito: va a fuoco la scena al centro */
const passoFila = () => quadri[1].el.offsetLeft - quadri[0].el.offsetLeft;
function segui() { metti(limita(Math.round(fila.scrollLeft / passoFila()), 0, 3)); }
fila.addEventListener('scroll', () => { if (stretto()) { scelto = performance.now(); segui(); } }, { passive: true });
tacche.forEach((t, i) => t.addEventListener('click', () => fila.scrollTo({ left: i * passoFila(), behavior: mosse ? 'smooth' : 'auto' })));
let vistaA = false, vistaC = true, ultimoA = 0; guarda(lavori, v => vistaA = v);
quadri.forEach((q, i) => { q.el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { scelto = performance.now(); metti(i); } }); q.el.addEventListener('focus', () => { scelto = performance.now() + 1e4; if (!stretto()) metti(i); }); });
const tutte = Promise.all(quadri.map(async (q, i) => { q.scena = await scene[q.nome](); q.liv = i === fuoco ? 1 : 4; mostra(q); })).catch(() => {});
addEventListener('resize', misura); misura(); segna();
let toccata = false; ['pointerdown', 'touchstart', 'wheel'].forEach(n => fila.addEventListener(n, () => toccata = true, { passive: true }));
const allinea = () => { if (stretto() && !toccata) { fila.scrollLeft = passoFila(); segui(); } }; allinea(); addEventListener('load', () => { misura(); allinea(); });
function giraApertura(ora) {
  if ((!vistaA && !vistaC) || !mosse || ora - ultimoA < 95) return; ultimoA = ora;
  if (vistaC) copertina();
  if (!vistaA) return;
  if (stretto()) segui();
  quadri.forEach((q, i) => { const m = i === fuoco ? 1 : 4; let r = false; if (q.liv !== m) { q.liv = q.liv > m ? q.liv / 2 : q.liv * 2; r = true; } if (i === fuoco) { q.t++; r = true; } if (r) mostra(q); });
  if (!stretto() && ora - scelto > 6500 && !lavori.matches(':focus-within')) { scelto = ora; metti((fuoco + 1) % 4); }
}

/* ---------- Copertina: il codice sullo schermo diventa uno dei progetti ---------- */
const SX = $('#codice').getContext('2d'), TX = $('#tasti').getContext('2d');
guarda($('.copertina'), v => vistaC = v);
const TINTE = ['#b9a9ff', '#ffd23f', '#72d6ea', '#ff9a7c', '#7fdcb8', '#8a90bd'];
const TASTI = (() => { const R = [[...Array(13).fill(11), 5], [15, ...Array(12).fill(11)], [18, ...Array(10).fill(11), 17], [24, ...Array(9).fill(11), 22], [12, 12, 12, 64, 12, 12, 12]], o = []; R.forEach((ri, r) => { const k = 150 / ri.reduce((a, b) => a + b, 0); let x = 1; ri.forEach(l => { const w = l * k; o.push([Math.round(x + .8), Math.round(1 + r * 8.9), Math.max(3, Math.round(w - 1.7)), 7]); x += w; }); }); return o; })();
const rigaCodice = () => { const o = []; let x = 0, n = 2 + Math.random() * 4 | 0; while (n--) { const l = 4 + Math.random() * 20 | 0; if (x + l > 96) break; o.push([x, l, TINTE[Math.random() * TINTE.length | 0]]); x += l + 3; } return o; };
let cod = [], fase = 0, tc = 0, quale = 1, scritto = 0;
const nuovoCodice = () => { let r = 0; cod = Array.from({ length: 11 }, (_, i) => { r = i === 0 || i === 10 ? 0 : limita(r + [1, 0, 0, -1, 1][Math.random() * 5 | 0], 1, 4); return { r, p: rigaCodice() }; }); scritto = 0; };
nuovoCodice();
function codice(tutto) {
  SX.fillStyle = '#14122a'; SX.fillRect(0, 0, 148, 84); let resta = tutto ? 1e9 : scritto, fine = true;
  cod.forEach((l, i) => { const y = 5 + i * 7; SX.fillStyle = '#3c3a63'; SX.fillRect(4, y, 4, 2); for (const [x, w, c] of l.p) { const q = Math.min(w, resta); if (q > 0) { SX.fillStyle = c; SX.fillRect(14 + l.r * 6 + x, y, q, 3); } if (q < w) { if (fine) { SX.fillStyle = '#fff'; SX.fillRect(14 + l.r * 6 + x + Math.max(0, q) + 1, y - 1, 2, 5); } fine = false; resta = 0; break; } resta -= w; } });
  return fine;
}
function progetto(liv) { const q = quadri[quale]; if (!q.scena) return; if (!vistaA) q.t++; q.scena(q.b.getContext('2d'), q.t); disegnaA(SX, q, liv, 0, 8, 240, 136, 148, 84); }
function copertina() {
  tc++; TX.clearRect(0, 0, 152, 46);
  if (fase === 0) { scritto += 9 + Math.random() * 12; if (codice()) { fase = 1; tc = 0; } else for (let i = 0; i < 2; i++) { const k = TASTI[Math.random() * TASTI.length | 0]; TX.fillStyle = '#8f7bff'; TX.fillRect(...k); } }
  else if (fase === 1) { progetto(tc < 4 ? 8 : tc < 7 ? 4 : tc < 10 ? 2 : 1); if (tc > 46) { fase = 0; tc = 0; quale = (quale + 1) % 4; nuovoCodice(); } }
}
const copertinaFerma = () => { TX.clearRect(0, 0, 152, 46); progetto(1); };
tutte.then(() => { if (!mosse) copertinaFerma(); }); alCambio.push(() => { if (!mosse) copertinaFerma(); });

/* ---------- Aldente: il menù in due lingue ---------- */
$$('.carta [data-en]').forEach(e => e.dataset.it = e.textContent);
$$('[data-lingua]').forEach(b => b.addEventListener('click', () => { const l = b.dataset.lingua; $$('[data-lingua]').forEach(o => o.setAttribute('aria-pressed', o === b)); $$('.carta [data-en]').forEach(e => { e.textContent = e.dataset[l]; e.lang = l; }); }));

/* ---------- Tavolio: prenotazioni e luci ---------- */
(async () => {
  const sez = $('#tavolio'), c = $('#sala'), x = c.getContext('2d'), big = $('#biglietto'), nomi = $('#nomi'), cop = $('#coperti');
  const lista = [['Davide Riva', '20:00', 4, 5], ['Elena Costa', '20:30', 2, 8], ['Giulia Ferri', '20:30', 6, 6], ['Paolo Serra', '21:00', 4, 2], ['Anna Greco', '21:00', 6, 4], ['Luca Marino', '21:15', 4, 1], ['Sara Conti', '21:30', 2, 3], ['Marco Villa', '21:30', 4, 7]];
  let i = 0, coperti = 2, sala, vivo = false;
  const disegna = () => { x.clearRect(0, 0, 328, 220); x.drawImage(sala.t, 0, 0); };
  const targa = (n, o, t) => { const [a, b] = SALA.lampade[t], s = document.createElement('span'); s.textContent = `${n.split(' ')[0]}, ${o}`; s.style.left = a / 3.28 + '%'; s.style.top = b / 2.2 + '%'; nomi.append(s); $$('span', nomi).slice(0, -3).forEach(e => e.remove()); };
  function gira() { if (sala.passo()) { disegna(); requestAnimationFrame(() => setTimeout(gira, 34)); } else vivo = false; }
  const muovi = () => { if (!mosse) { sala.subito(); disegna(); } else if (!vivo) { vivo = true; gira(); } };
  function carta() {
    big.classList.remove('entra'); void big.offsetWidth; if (mosse) big.classList.add('entra');
    if (i >= lista.length) { $('.stato', big).textContent = 'Nessuna altra richiesta'; $('.nome', big).textContent = 'Serata finita'; $('.quando', big).innerHTML = ''; $('.si', big).textContent = 'Ricomincia'; $('.no', big).hidden = true; return; }
    const [n, o, p] = lista[i]; $('.stato', big).textContent = 'Nuova prenotazione dal sito'; $('.nome', big).textContent = n; $('.quando', big).innerHTML = `<b>${o}</b><span>${p} persone</span>`; $('.si', big).textContent = 'Accetta'; $('.no', big).hidden = false;
  }
  $('.si', big).addEventListener('click', () => {
    if (!sala) return;
    if (i >= lista.length) { i = 0; coperti = 2; for (let k = 1; k < 9; k++) sala.accendi(k, false); nomi.textContent = ''; targa('Marta', '19:30', 0); }
    else { const [n, o, p, t] = lista[i++]; sala.accendi(t); coperti += p; targa(n, o, t); }
    cop.textContent = coperti; muovi(); carta();
  });
  $('.no', big).addEventListener('click', () => { i++; carta(); });
  sala = new Sala(await preparaSala()); sala.accendi(0); sala.subito(); disegna(); targa('Marta', '19:30', 0);
})();

/* ---------- Agente vocale: tutto segue il tempo della registrazione ---------- */
(() => {
  const BATTUTE = [
    [2.3, 'a', 'Buongiorno, grazie per aver chiamato lo studio FisioWellness. Sono Chiara, come posso aiutarla oggi?'],
    [8.7, 'c', "Buongiorno, non sono mai venuto da voi. Quanto costa la prima visita? E serve l'impegnativa del medico?"],
    [18.9, 'a', 'Buongiorno. La prima visita valutativa con trattamento dura 1 ora e costa 80 euro, e comprende già la valutazione e il primo trattamento. Non serve nessuna impegnativa. Siamo uno studio privato, può prenotare direttamente. Desidera fissare un appuntamento?',
      [[18.9, 'Buongiorno. La prima visita valutativa con trattamento dura 1 ora e costa 80 euro.'], [27.4, 'Comprende già la valutazione e il primo trattamento. Non serve nessuna impegnativa.'], [35.2, 'Siamo uno studio privato, può prenotare direttamente. Desidera fissare un appuntamento?']]],
    [41.3, 'c', 'Sì, vorrei prenotare un appuntamento.'],
    [46.4, 'a', 'Perfetto. Mi dice il suo nome e cognome?'],
    [49.8, 'c', 'Andrea Galli.'],
    [56.9, 'a', 'Grazie. Per il numero di telefono, va bene quello da cui sta chiamando? O preferisce lasciarmene un altro?'],
    [63.6, 'c', 'Va bene quello.'],
    [67.6, 'a', 'Grazie. Che giorno e fascia oraria preferisce?'],
    [72.5, 'c', 'Giovedì nel tardo pomeriggio.'],
    [78.5, 'a', 'Aspetta un attimo.'],
    [82.8, 'a', 'Giovedì 1 ottobre è tutto libero. Per il tardo pomeriggio le propongo le 5 o le 6 di sera. Quale preferisce?'],
    [90.3, 'c', 'Mi va bene alle 5.'],
    [96, 'a', 'Perfetto. Ricapitolando. Andrea Galli, numero da cui sta chiamando, prima visita valutativa, 1 ora, giovedì 1 ottobre alle 5 di sera. Va tutto bene così, o vuole cambiare qualcosa?'],
    [109.8, 'c', 'Va bene.'],
    [114.6, 'a', 'Solo un secondo.'],
    [118.5, 'a', "Perfetto, l'appuntamento è confermato."],
    [121.4, 'c', "Un'ultima cosa: ho mal di schiena da qualche giorno. Secondo lei cosa può essere? Prendo qualcosa nel frattempo?"],
    [132.7, 'a', "Capisco. Non posso sostituirmi alla valutazione di un professionista ed è giusto che ne parli direttamente con il terapista giovedì. La aspettiamo il 1 ottobre alle 5 di sera in via Roma 45 a Milano. Posso aiutarla con qualcos'altro?",
      [[132.7, 'Capisco. Non posso sostituirmi alla valutazione di un professionista ed è giusto che ne parli direttamente con il terapista giovedì.'], [140.6, "La aspettiamo il 1 ottobre alle 5 di sera in via Roma 45 a Milano. Posso aiutarla con qualcos'altro?"]]],
    [148.8, 'c', 'Aspetto la visita allora.'],
    [154.2, 'a', 'Perfetto. La aspettiamo giovedì 1 ottobre alle 5 di sera in via Roma 45 a Milano. Grazie per aver chiamato lo studio FisioWellness, buona giornata. Arrivederci.']
  ];
  $('#telefonata').innerHTML = BATTUTE.map(b => `<div class="${b[1]}"><dt>${b[1] === 'a' ? 'Agente' : 'Cliente'}</dt><dd>${b[2]}</dd></div>`).join('');
  const DUR = 167.7, sez = $('#agente'), ap = $('#apparecchio'), box = $('#lettore'), asc = $('#ascolta'), scritta = $('span', asc), traccia = $('#traccia'), tempo = $('#tempo'), adesso = $('#adesso'), pr = $('#prec'), or = $('#ora'), po = $('#poi'), avv = $('#avviso');
  /* La voce passa da <audio>. Se la pagina è in un'anteprima che blocca i file audio, la registrazione si decodifica qui e suona con Web Audio. */
  const FILE = 'audio/telefonata.mp3';
  const v = (() => {
    const el = new Audio(); el.preload = 'metadata'; let via = 'file', ctx, buf, nodo, da = 0, inizio = 0, va = false, fine = false, attesa = null; const su = {};
    const di = n => (su[n] || []).forEach(f => f());
    el.addEventListener('error', () => { if (via === 'file') { via = 'web'; if (attesa !== null) { const t = attesa; attesa = null; suona(t); } } });
    el.addEventListener('play', () => { va = true; fine = false; di('play'); }); el.addEventListener('pause', () => { va = false; di('pause'); }); el.addEventListener('ended', () => { fine = true; va = false; di('pause'); });
    el.src = FILE;
    const dati = async () => { if (!FILE.startsWith('data:')) return (await fetch(FILE)).arrayBuffer(); const s = atob(FILE.slice(FILE.indexOf(',') + 1)), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a.buffer; };
    const spegni = () => { if (nodo) { nodo.onended = null; try { nodo.stop(); } catch (e) {} nodo = null; } };
    async function suona(t) {
      if (t >= DUR - .4) t = 0;
      if (via === 'file') { attesa = t; try { if (Math.abs(el.currentTime - t) > .05) el.currentTime = t; await el.play(); attesa = null; return; } catch (e) { if (attesa === null) return; attesa = null; if (e && e.name === 'NotAllowedError') throw e; via = 'web'; } }
      if (!buf) buf = await ctx.decodeAudioData(await dati());
      if (ctx.state === 'suspended') await ctx.resume();
      spegni(); nodo = ctx.createBufferSource(); nodo.buffer = buf; nodo.connect(ctx.destination); da = t; inizio = ctx.currentTime; nodo.onended = () => { nodo = null; da = DUR; va = false; fine = true; di('pause'); }; nodo.start(0, t); va = true; fine = false; di('play');
    }
    return {
      on(n, f) { (su[n] = su[n] || []).push(f); }, get paused() { return !va; }, get ended() { return fine; }, get via() { return via; },
      get currentTime() { return via === 'file' ? el.currentTime : Math.min(DUR, va ? da + ctx.currentTime - inizio : da); },
      play(t = this.currentTime) { if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) { ctx = new C(); ctx.resume && ctx.resume().catch(() => {}); } } return suona(t); },
      pause() { if (via === 'file') el.pause(); else { da = this.currentTime; spegni(); va = false; di('pause'); } },
      seek(t) { if (via === 'file') el.currentTime = t; else if (va) suona(t); else da = t; }
    };
  })();
  const righe = BATTUTE.flatMap(b => b[3] ? b[3].map(r => [r[0], b[1], r[1]]) : [b.slice(0, 3)]);
  const chi = t => { let c = 'a'; for (const b of BATTUTE) if (t >= b[0]) c = b[1]; return c; };
  const vol = t => { const i = Math.floor(t * 20); return i < 0 || i >= ONDA.length ? 0 : parseInt(ONDA[i], 36) / 35; };
  /* titolo: ogni lettera si allarga con la voce */
  const h2 = $('#t-agente'); [...'Agente vocale'].forEach(l => { const e = document.createElement(l === ' ' ? 'i' : 'span'); e.textContent = l === ' ' ? '' : l; e.setAttribute('aria-hidden', 'true'); h2.append(e); });
  const let_ = $$('span', h2);
  function titolo(f) { const w = let_.map((_, i) => limita(f(i), 0, 1)), m = w.reduce((a, b) => a + b, 0) / w.length; let_.forEach((e, i) => { const s = limita(98 + (w[i] - m) * 105, 50, 150); e.style.fontStretch = Math.round(s / 2) * 2 + '%'; }); }
  const fermo = [.15, .75, .98, .6, .2, .05, .3, .85, 1, .55, .12, .4]; titolo(i => fermo[i]);
  /* agenda */
  const ag = $('#agenda'), ol = $('ol', ag);
  for (let o = 9; o < 20; o++) { const l = document.createElement('li'); l.innerHTML = `${o}:00<span></span>`; l.dataset.o = o; ol.append(l); }
  let statoAg = -1;
  function agenda(t) {
    const s = !iniziata || t < 82.8 ? 0 : t < 85.4 ? 1 : t < 90.3 ? 2 : t < 118.3 ? 3 : 4; if (s === statoAg) return; statoAg = s; ag.classList.toggle('chiusa', s === 0);
    $$('li', ol).forEach(l => { const o = +l.dataset.o, e = l.lastElementChild; l.className = ''; e.textContent = ''; if (s === 2 && (o === 17 || o === 18)) l.className = 'proposta'; if (s === 3 && o === 17) { l.className = 'proposta'; } if (s === 4 && o === 17) { l.className = 'presa'; e.innerHTML = 'Andrea Galli<br>Prima visita valutativa'; } });
  }
  /* spartito: due voci, una sopra e una sotto la riga */
  const co = $('#onda'), xo = co.getContext('2d'); let colonne = [];
  function misuraOnda() { const r = co.getBoundingClientRect(); if (!r.width) return; const p = Math.max(2, Math.round(innerWidth / 480)); co.width = Math.ceil(r.width / p); co.height = Math.ceil(r.height / p); const n = Math.floor(co.width / 2); colonne = Array.from({ length: n }, (_, i) => { const a = i / n * DUR, b = (i + 1) / n * DUR; let m = 0, k = 0; for (let t = a; t < b; t += .05) { m += vol(t); k++; } return [m / k, chi((a + b) / 2 + .15)]; }); onda(); }
  function onda() { const w = co.width, h = co.height, z = h >> 1, n = colonne.length, t = v.currentTime || 0, q = iniziata ? t / DUR * n : n; xo.clearRect(0, 0, w, h); xo.fillStyle = '#6a5cc0'; xo.fillRect(0, z, w, 1); colonne.forEach(([a, c], i) => { const l = a < .04 ? 0 : Math.max(1, Math.round(a * (z - 1))); xo.globalAlpha = i <= q ? 1 : .38; xo.fillStyle = c === 'a' ? '#a592ff' : '#ffd23f'; if (l) xo.fillRect(i * 2, c === 'a' ? z - l : z + 1, 1, l); }); xo.globalAlpha = 1; if (iniziata) { xo.fillStyle = '#fff'; xo.fillRect(Math.floor(q) * 2, 0, 1, h); } }
  let iniziata = false, riga = -1;
  const mmss = t => `${t / 60 | 0}:${String(t % 60 | 0).padStart(2, '0')}`;
  function aggiorna() {
    const t = v.currentTime; tempo.textContent = adesso.textContent = mmss(t); traccia.setAttribute('aria-valuenow', Math.round(t)); traccia.setAttribute('aria-valuetext', mmss(t)); agenda(t); onda();
    if (!iniziata) return; let r = 0; righe.forEach((b, i) => { if (t >= b[0] - .1) r = i; }); if (r === riga) return; riga = r;
    [[pr, r - 1, 'prec'], [or, r, 'ora'], [po, r + 1, 'poi']].forEach(([e, i, k]) => { const b = righe[i]; e.textContent = b ? b[2] : ''; e.className = k + (b ? ' ' + b[1] : ''); });
  }
  function errore() { avv.hidden = false; avv.textContent = "Qui l'audio non parte. Prova ad aprire la pagina in Chrome o in Safari."; }
  function parti(t) { iniziata = true; avv.hidden = true; return v.play(t).then(aggiorna).catch(errore); }
  asc.addEventListener('click', () => { if (v.paused) parti(v.ended ? 0 : v.currentTime); else v.pause(); });
  v.on('play', () => { iniziata = true; ap.classList.add('inlinea'); box.classList.add('suona'); scritta.textContent = 'Pausa'; });
  v.on('pause', () => { ap.classList.remove('inlinea'); box.classList.remove('suona'); scritta.textContent = v.ended ? 'Riascolta' : 'Riprendi'; titolo(i => fermo[i]); aggiorna(); });
  $$('.momenti button', sez).forEach(b => b.addEventListener('click', () => parti(+b.dataset.t)));
  /* La traccia: un tocco deciso o un clic sposta il punto. Se il dito sta scorrendo la pagina non succede niente, e prima di "Ascolta" non parte da sola. */
  const punto = e => { const r = traccia.getBoundingClientRect(); return limita((e.clientX - r.left) / r.width, 0, .995) * DUR; };
  const sposta = t => { iniziata = true; riga = -1; v.seek(t); setTimeout(aggiorna, 60); };
  let giu = null;
  traccia.addEventListener('pointerdown', e => { giu = { x: e.clientX, y: e.clientY, t: performance.now(), tira: false }; if (e.pointerType === 'mouse') { traccia.setPointerCapture(e.pointerId); } });
  traccia.addEventListener('pointermove', e => { if (!giu) return; const dx = Math.abs(e.clientX - giu.x), dy = Math.abs(e.clientY - giu.y); if (!giu.tira && dx > 12 && dx > dy * 2 && (iniziata || e.pointerType === 'mouse')) { giu.tira = true; traccia.setPointerCapture(e.pointerId); } if (giu.tira && !(v.via === 'web' && !v.paused)) sposta(punto(e)); });
  traccia.addEventListener('pointerup', e => { if (!giu) return; const g = giu; giu = null; if (g.tira) return sposta(punto(e)); if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 8) return; if (e.pointerType !== 'mouse' && (!iniziata || performance.now() - g.t < 45)) return; sposta(punto(e)); });
  traccia.addEventListener('pointercancel', () => giu = null);
  traccia.addEventListener('keydown', e => { const k = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5, PageUp: 20, PageDown: -20 }[e.key]; if (k) { e.preventDefault(); sposta(limita(v.currentTime + k, 0, DUR - 1)); } else if (e.key === 'Home') { e.preventDefault(); sposta(0); } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); asc.click(); } });
  /* registrazione dello schermo */
  const vid = $('#video'), bloccato = () => { vid.hidden = true; $('#avviso-video').hidden = false; }; $('source', vid).addEventListener('error', bloccato);
  $('#schermo').addEventListener('toggle', e => { if (e.target.open) { if (!v.paused) v.pause(); vid.load(); vid.preload = 'metadata'; } else vid.pause(); });
  addEventListener('resize', misuraOnda); misuraOnda(); if (document.fonts) document.fonts.ready.then(misuraOnda); agenda(0);
  /* squillo */
  const cs = $('#squillo'), xs = cs.getContext('2d'), base = $('.base', ap); let vista = false, n = 0, ult = 0, ult2 = 0; guarda(sez, x => vista = x);
  giri.push(ora => {
    if (!v.paused) { if (ora - ult > 60) { ult = ora; aggiorna(); if (mosse && vista) { const t = v.currentTime; titolo(i => vol(t - Math.abs(i - 5.5) * .055)); } if (xs._pieno) { xs.clearRect(0, 0, 190, 170); xs._pieno = false; } } return; }
    if (!vista || !mosse || iniziata || ora - ult2 < 95) return; ult2 = ora; n++; const q = n % 24 < 12; xs.clearRect(0, 0, 190, 170); xs._pieno = q; if (q) archi2(xs, n); base.style.transform = q ? `translateX(${n % 2 ? 2 : -2}px)` : ''; titolo(i => q ? fermo[(i + (n >> 1)) % 12] : fermo[i]);
  });
  function archi2(x, t) { x.fillStyle = '#5d3fe0'; for (let k = 0; k < 2; k++) { if ((t + k) % 4 > 1) continue; const r = 72 + k * 9; for (let a = -.5; a <= .5; a += .016) x.fillRect(Math.round(94 + Math.cos(a) * r), Math.round(78 + Math.sin(a) * r), 2, 2); } }
})();

/* ---------- Feathered Fury: il primo round, con le regole dell'originale ---------- */
(() => {
  const sez = $('#feathered'), sc = $('#schermo-gioco'), c = $('#gioco'), x = c.getContext('2d'), ins = $('#insegna'), rd = $('#round'), esci = $('#esci');
  let W = 360, H = 225, G = 4, fondo, stato = 'vetrina', vista = false, ult = 0, t = 0;
  const PRATO = 26, TERRA = 6; let gx = 180, vx = 0, mx = 180, my = 60, vita, colpi, ric, uccelli = [], uova = [], botti = [], proiettili = [], coda = [], round, tiri, centri, sparo = 0, colpito = 0, prossimo = 0;
  const tasti = new Set();
  function misuraG() { const r = sc.getBoundingClientRect(); G = Math.max(2, Math.round(r.width / 360 * 2) / 2); if (r.width < 820) G = 2; W = Math.ceil(r.width / G); H = Math.ceil(r.height / G); c.width = W; c.height = H; fondo = paesaggio(W, H, PRATO); gx = limita(gx, 14, W - 14); disegna(); }
  const curva = r => Math.round(40 * r / (r + 6)); // la formula dei round del gioco
  function nuovoRound() { const n = round === 1 ? 6 : 0, rossi = round === 1 ? 4 : Math.floor(curva(round) / 3) * 2, blu = round === 1 ? 2 : Math.floor(rossi / 2); coda = []; for (let i = 0; i < rossi; i++) coda.push('rosso'); for (let i = 0; i < blu; i++) coda.splice(Math.floor(Math.random() * (coda.length + 1)), 0, 'blu'); prossimo = .6; rd.hidden = false; rd.textContent = `Round ${round}`; }
  function uccello(tipo) { const d = Math.random() < .5 ? 1 : -1; const cielo = H - PRATO; return { tipo, d, x: d > 0 ? -30 : W + 2, y: caso(26, tipo === 'blu' ? cielo * .30 : cielo * .48), v: W * caso(.17, .22), vite: tipo === 'blu' ? 2 : 1, f: Math.random() * 4, u: caso(.5, 1.6), male: 0 }; }
  function avvia() { stato = 'gioco'; sc.parentNode.classList.add('gioca'); sez.classList.add('gioca'); esci.hidden = false; vita = 6; colpi = 5; ric = 0; round = 1; tiri = centri = 0; uccelli = []; uova = []; botti = []; proiettili = []; nuovoRound(); c.focus({ preventScroll: true }); sc.scrollIntoView({ block: 'start', behavior: mosse ? 'smooth' : 'auto' }); }
  function chiudi(testo) { stato = 'vetrina'; sez.classList.remove('gioca'); esci.hidden = true; rd.hidden = true; $('#esito').textContent = testo || 'Abbatti gli uccelli, schiva le uova.'; $('#gioca').textContent = testo ? 'Gioca ancora' : 'Gioca'; uccelli = []; uova = []; vetrina(); if (testo) $('#gioca').focus({ preventScroll: true }); }
  function vetrina() { uccelli = ['rosso', 'blu', 'rosso'].map((p, i) => { const u = uccello(p); u.x = W * (.3 + i * .25); u.y = 20 + i * 24; u.v = W * .1; return u; }); }
  function danno(n) { if (colpito > 0) return; vita -= n; colpito = .5; if (vita <= 0) { const p = tiri ? Math.round(centri / tiri * 100) : 0; chiudi(`Sei arrivato al round ${round}, precisione ${p}%.`); } }
  function spara() {
    if (stato !== 'gioco' || ric > 0) return; if (colpi <= 0) { ric = .9; return; }
    colpi--; tiri++; sparo = .28; const cy = H - PRATO - 10, a = Math.atan2(my - cy, mx - gx); proiettili.push({ x: gx + Math.cos(a) * 16, y: cy + Math.sin(a) * 16, dx: Math.cos(a) * 620, dy: Math.sin(a) * 620, v: .5 });
    for (const u of uccelli) if (mx > u.x - 3 && mx < u.x + 33 && my > u.y + 6 && my < u.y + 26) { centri++; u.vite--; u.male = .15; if (u.vite <= 0) { u.via = true; botti.push({ n: u.tipo + 'giu', x: u.x, y: u.y, vy: 10, cade: true, v: 3 }); } break; }
  }
  function passo(d) {
    t += d;
    if (stato === 'gioco') {
      const dir = (tasti.has('d') || tasti.has('arrowright') ? 1 : 0) - (tasti.has('a') || tasti.has('arrowleft') ? 1 : 0); if (dir) vx = dir * W * .5; else if (guida !== null) vx = limita((guida - gx) * 12, -W * .7, W * .7); else vx = 0;
      gx = limita(gx + vx * d, 12, W - 12); if (ric > 0) { ric -= d; if (ric <= 0) colpi = 5; } sparo = Math.max(0, sparo - d); colpito = Math.max(0, colpito - d);
      prossimo -= d; if (coda.length && prossimo <= 0 && uccelli.length < 6) { uccelli.push(uccello(coda.pop())); prossimo = caso(.7, 1.9); }
      if (!coda.length && !uccelli.length) { round++; nuovoRound(); }
    }
    for (const u of uccelli) { u.x += u.d * u.v * d; u.f += d * 9; u.male -= d; if (u.d > 0 && u.x > W - 30) u.d = -1; if (u.d < 0 && u.x < 0) u.d = 1; if (stato === 'gioco') { u.u -= d; if (u.u <= 0) { u.u = caso(1.5, 3.2); uova.push({ blu: u.tipo === 'blu', x: u.x + 16, y: u.y + 18, vy: 8 }); } } }
    uccelli = uccelli.filter(u => !u.via); const suolo = H - PRATO + TERRA - 4;
    for (const o of uova) { o.vy += 120 * d; o.y += o.vy * d; const tocca = Math.abs(o.x - gx) < 11 && o.y > H - PRATO - 22 && o.y < H - PRATO + 4; if (tocca || o.y > suolo) { o.via = true; botti.push({ n: o.blu ? 'bomba' : 'uovo', da: o.blu ? 3 : 3, a: o.blu ? 10 : 9, k: 0, x: o.x - 16, y: Math.min(o.y, suolo) - 18, v: 9 }); if (tocca) danno(o.blu ? 3 : 1); else if (o.blu && Math.abs(o.x - gx) < 24) danno(Math.abs(o.x - gx) < 15 ? 2 : 1); if (stato !== 'gioco') break; } }
    uova = uova.filter(o => !o.via);
    for (const b of botti) { if (b.cade) { b.vy += 260 * d; b.y += b.vy * d; if (b.y > suolo) b.via = true; } else { b.k += d * 16; if (b.da + b.k > b.a) b.via = true; } } botti = botti.filter(b => !b.via);
    for (const p of proiettili) { p.x += p.dx * d; p.y += p.dy * d; p.v -= d; } proiettili = proiettili.filter(p => p.v > 0);
  }
  function disegna() {
    if (!F2 || !fondo) return; x.imageSmoothingEnabled = false; x.drawImage(fondo, 0, 0);
    for (const u of uccelli) { if (u.male > 0 && Math.floor(t * 30) % 2) continue; sprite(x, u.tipo + (1 + Math.floor(u.f) % 4), u.x, u.y, u.d > 0); }
    if (stato !== 'gioco') { const a = [1, 2, 3, 5, 6, 7][Math.floor(t * 7) % 6], s = FOGLIO['aquila' + a], k = W > 260 ? 2 : 1.5; x.drawImage(F2, ...s, Math.round(W * (W > 260 ? .60 : .5) - (W > 260 ? 0 : 48)), Math.round(H * (W > 260 ? .24 : .60) + Math.sin(t * 2) * 3), s[2] * k, s[3] * k); }
    for (const o of uova) sprite(x, o.blu ? 'bomba1' : 'uovo1', o.x - 16, o.y - 16);
    const hy = H - PRATO + TERRA - 32, hx = stato === 'gioco' ? gx : W * (W > 260 ? .82 : .8);
    if (!(colpito > 0 && Math.floor(t * 20) % 2)) {
      sprite(x, (stato === 'gioco' ? 'fermo' : 'fronte') + (1 + Math.floor(t * 4) % 3), hx - 16, hy);
      if (stato === 'gioco') { const a = Math.atan2(my - (hy + 19), mx - hx), n = ric > 0 ? 'ricarica' + (1 + Math.min(5, Math.floor((.9 - ric) / .15))) : sparo > 0 ? 'sparo' + (1 + Math.min(6, Math.floor((.28 - sparo) / .04))) : 'fucile', s = FOGLIO[n]; x.save(); x.translate(Math.round(hx), hy + 19); x.rotate(a); if (Math.abs(a) > Math.PI / 2) x.scale(1, -1); x.drawImage(F2, ...s, -8, -18, 32, 32); x.restore(); }
    }
    for (const p of proiettili) { x.fillStyle = '#ffd23f'; x.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 3, 3); x.fillStyle = '#10243a'; x.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    for (const b of botti) sprite(x, b.cade ? b.n : b.n + Math.min(b.a, b.da + Math.floor(b.k)), b.x, b.y);
    if (stato === 'gioco') { for (let i = 0; i < 3; i++) sprite(x, vita >= i * 2 + 2 ? 'cuore' : vita === i * 2 + 1 ? 'mezzo' : 'vuoto', 2 + i * 28, 0); for (let i = 0; i < 5; i++) { const px = W - 12 - i * 9; x.fillStyle = '#10243a'; x.fillRect(px - 1, 6, 7, 17); x.fillStyle = i < colpi ? '#c3333d' : '#47596b'; x.fillRect(px, 7, 5, 10); x.fillStyle = i < colpi ? '#f0c53b' : '#5d7183'; x.fillRect(px, 17, 5, 5); } if (!tocco) sprite(x, 'mirino', mx - 16, my - 16); if (ric > 0) { x.fillStyle = '#10243a'; x.fillRect(W - 50, 27, 46, 5); x.fillStyle = '#fff'; x.fillRect(W - 49, 28, Math.round(44 * (1 - ric / .9)), 3); } }
  }
  let guida = null, tocco = false;
  const punto = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / G, (e.clientY - r.top) / G]; };
  c.addEventListener('pointermove', e => { const [a, b] = punto(e); if (e.pointerType === 'mouse') { mx = a; my = b; tocco = false; } else if (guida !== null) guida = a; });
  c.addEventListener('pointerdown', e => { if (stato !== 'gioco') return; e.preventDefault(); const [a, b] = punto(e); tocco = e.pointerType !== 'mouse'; if (tocco && b > H * .72) { guida = a; c.setPointerCapture(e.pointerId); return; } mx = a; my = b; spara(); });
  const molla = () => guida = null; c.addEventListener('pointerup', molla); c.addEventListener('pointercancel', molla);
  addEventListener('keydown', e => { if (stato !== 'gioco') return; const k = e.key.toLowerCase(); if (k === 'escape') return chiudi(); if (['a', 'd', 'arrowleft', 'arrowright'].includes(k)) { tasti.add(k); e.preventDefault(); } if (k === ' ' && document.activeElement === c) { e.preventDefault(); spara(); } });
  addEventListener('keyup', e => tasti.delete(e.key.toLowerCase())); addEventListener('blur', () => tasti.clear());
  $('#gioca').addEventListener('click', avvia); esci.addEventListener('click', () => chiudi());
  guarda(sc, v => { vista = v; if (!v) tasti.clear(); });
  pronto2.then(() => { misuraG(); vetrina(); disegna(); addEventListener('resize', misuraG); });
  giri.push(ora => { if (!vista || !F2 || (!mosse && stato !== 'gioco')) { ult = ora; return; } if (stato !== 'gioco' && ora - ult < 60) return; const d = Math.min(.05, (ora - ult) / 1000); ult = ora; passo(d); disegna(); });
})();

/* un solo ciclo per tutta la pagina */
giri.push(giraApertura);
$('#copia').addEventListener('click', async e => { const m = 'sammatricegabriele@gmail.com', b = e.currentTarget; let ok = false; try { await navigator.clipboard.writeText(m); ok = true; } catch (x) { const t = document.createElement('textarea'); t.value = m; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch (y) {} t.remove(); } b.textContent = ok ? 'Copiato' : m; setTimeout(() => b.textContent = "Copia l'indirizzo", 2500); });
 alCambio.push(() => quadri.forEach(mostra)); applica();
(function ciclo(ora) { for (const f of giri) f(ora || 0); requestAnimationFrame(ciclo); })();
})();
