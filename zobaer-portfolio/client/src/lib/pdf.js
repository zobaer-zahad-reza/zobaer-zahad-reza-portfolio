import { ME } from '../data/me';
import { LOGO } from '../assets/logos';

const W = 595, H = 842;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const tx = (d, t, x, y, o = {}) => {
  const { s = 11, c = '#111', f = 'helvetica', st = 'normal', w = W - x - 40, lh = 1.45 } = o;
  d.setFont(f, st); d.setFontSize(s); d.setTextColor(...rgb(c));
  const L = d.splitTextToSize(String(t), w);
  d.text(L, x, y);
  return y + L.length * s * lh;
};
const fl = (d, c, x, y, w, h, r) => { d.setFillColor(...rgb(c)); r ? d.roundedRect(x, y, w, h, r, r, 'F') : d.rect(x, y, w, h, 'F'); };

function cv(d) {
  fl(d, '#0B0D1A', 0, 0, W, 118);
  tx(d, ME.name, 40, 56, { s: 30, c: '#ffffff', st: 'bold' });
  tx(d, ME.sf.role + '  |  ' + ME.se.role, 40, 80, { s: 12, c: '#D4FF3A' });
  tx(d, [ME.email, ME.phone, ME.loc].join('   |   '), 40, 102, { s: 9.5, c: '#cfd3ea' });
  let y = 150;
  const h = (t) => { fl(d, '#2F3BFF', 40, y - 10, 22, 2); y = tx(d, t, 40, y + 8, { s: 12, st: 'bold', c: '#2F3BFF' }) + 2; };
  const job = (r, o, p, t) => { tx(d, r + ' - ' + o, 40, y, { s: 11, st: 'bold' }); tx(d, p, W - 150, y, { s: 9.5, c: '#666', w: 110 }); y = tx(d, t, 40, y + 14, { s: 10, c: '#444' }) + 8; };
  h('Summary'); y = tx(d, ME.letter, 40, y, { s: 10.5, c: '#333' }) + 14;
  h('Experience');
  job(ME.se.role, 'Startedge', ME.se.period, ME.se.about);
  job(ME.sf.role, 'Safaria Travels', ME.sf.period, ME.sf.about);
  job(ME.dl.role, 'Deshlink', ME.dl.period, ME.dl.about);
  y += 4;
  h('Selected projects'); ME.se.pj.forEach((p) => { y = tx(d, p[0] + ': ' + p[1] + ' (' + p[2] + ')', 40, y, { s: 10, c: '#333' }) + 1; }); y += 12;
  h('Skills'); y = tx(d, ME.skills.map((s) => s[0]).join('  |  '), 40, y, { s: 10.5, c: '#333' }) + 14;
  h('Education');
  ME.edu.forEach((e) => { tx(d, e[0], 40, y, { s: 10.5, st: 'bold' }); tx(d, e[2], W - 150, y, { s: 9.5, c: '#666', w: 110 }); y = tx(d, e[1], 40, y + 13, { s: 10, c: '#555' }) + 7; });
}

function mag(d) {
  const L = (a, x, y, w, h) => d.addImage(LOGO[a], 'JPEG', x, y, w, h);
  const serif = (t, x, y, s, c, st = 'bold') => tx(d, t, x, y, { s, c, f: 'times', st, lh: 1.05 });
  let y;
  // cover
  fl(d, '#0B0D1A', 0, 0, W, H); d.setFillColor(...rgb('#D4FF3A')); d.circle(470, 210, 110, 'F'); d.setFillColor(...rgb('#2F3BFF')); d.circle(520, 330, 70, 'F');
  tx(d, 'THE PERSONAL ISSUE  |  2026', 50, 70, { s: 10, c: '#D4FF3A', st: 'bold' });
  serif('Zobaer', 50, 500, 84, '#ffffff'); serif('Zahad Reza', 50, 585, 64, '#ffffff', 'italic'); fl(d, '#D4FF3A', 50, 620, 80, 5);
  tx(d, 'Code at Startedge. Journeys at Safaria Travels.', 50, 660, { s: 14, c: '#cfd3ea' });
  // welcome
  d.addPage(); fl(d, '#F6F5F1', 0, 0, W, H); serif('Welcome', 50, 110, 48, '#0B0D1A');
  y = tx(d, ME.letter, 50, 150, { s: 13, c: '#333', w: 420, lh: 1.6 });
  serif('In this issue', 50, y + 40, 26, '#2F3BFF'); y += 70;
  [['Startedge: where I write code', '3'], ['Safaria Travels: where I help people travel', '4'], ['Deshlink: where it all started', '5'], ['My life so far', '6'], ['Beyond work: skills and education', '7']].forEach(([t, p]) => {
    tx(d, t, 50, y, { s: 12, c: '#0B0D1A' }); tx(d, p, W - 80, y, { s: 12, c: '#FF692E', st: 'bold' }); d.setDrawColor(200); d.line(50, y + 8, W - 50, y + 8); y += 30;
  });
  // startedge
  d.addPage(); fl(d, '#FF692E', 0, 0, W, 270); L('sta', 50, 70, 260, 65); serif('Chapter one: Code', 50, 215, 44, '#ffffff', 'italic');
  y = tx(d, ME.se.role + '  |  ' + ME.se.period, 50, 320, { s: 11, c: '#FF692E', st: 'bold' });
  y = tx(d, ME.se.about, 50, y + 8, { s: 12, c: '#333', w: 460, lh: 1.6 }) + 16;
  serif('What I do', 50, y + 10, 24, '#0B0D1A'); y += 34;
  ME.se.pts.forEach((p) => { y = tx(d, '-  ' + p[1], 56, y, { s: 11, c: '#333', w: 440 }) + 4; });
  serif('Things I have shipped', 50, y + 24, 24, '#0B0D1A'); y += 48;
  ME.se.pj.forEach((p) => { tx(d, p[0], 56, y, { s: 11, st: 'bold' }); y = tx(d, p[1] + '  (' + p[2] + ')', 150, y, { s: 10, c: '#555', w: 380 }) + 3; });
  // safaria
  d.addPage(); fl(d, '#DCEEFF', 0, 0, W, 270); fl(d, '#ffffff', 40, 50, 250, 100, 14); L('saf', 55, 60, 220, 87); serif('Chapter two: Journeys', 50, 215, 40, '#0A2A5E', 'italic');
  y = tx(d, ME.sf.role + '  |  ' + ME.sf.period, 50, 320, { s: 11, c: '#1FA3FF', st: 'bold' });
  y = tx(d, ME.sf.about, 50, y + 8, { s: 12, c: '#333', w: 460, lh: 1.6 }) + 16;
  serif('From first call to approved visa', 50, y + 10, 24, '#0A2A5E'); y += 36;
  ME.sf.steps.forEach((s, i) => { d.setFillColor(...rgb('#1FA3FF')); d.circle(62, y - 4, 9, 'F'); tx(d, String(i + 1), 59, y, { s: 10, c: '#fff', st: 'bold' }); tx(d, s[1], 82, y, { s: 11, st: 'bold' }); y = tx(d, s[2], 200, y, { s: 10, c: '#555', w: 320 }) + 8; });
  serif('Destinations', 50, y + 20, 24, '#0A2A5E'); tx(d, ME.sf.dest.map((x) => x[0]).join('  |  '), 50, y + 44, { s: 11, c: '#333', w: 480 });
  // deshlink
  d.addPage(); fl(d, '#06201A', 0, 0, W, 270); serif('deshlink', 50, 120, 60, '#3DDC97'); serif('Chapter three: Where it all started', 50, 215, 34, '#ffffff', 'italic');
  y = tx(d, ME.dl.role + '  |  ' + ME.dl.period, 50, 320, { s: 11, c: '#1FB57A', st: 'bold' });
  y = tx(d, ME.dl.about, 50, y + 8, { s: 12, c: '#333', w: 460, lh: 1.6 }) + 16;
  serif('What my first year taught me', 50, y + 10, 24, '#06201A'); y += 40;
  ME.dl.learn.forEach((p) => { tx(d, p[1], 56, y, { s: 11, st: 'bold' }); y = tx(d, p[2], 230, y, { s: 10, c: '#555', w: 300 }) + 10; });
  // life
  d.addPage(); fl(d, '#F6F5F1', 0, 0, W, H); serif('My life so far', 50, 110, 46, '#0B0D1A'); y = 165;
  ME.life.forEach(([wn, , t, x, c]) => { fl(d, c, 50, y - 9, 10, 10, 5); tx(d, wn, 72, y, { s: 9.5, c: '#777', st: 'bold', w: 90 }); tx(d, t, 170, y, { s: 12, st: 'bold', c: '#0B0D1A' }); y = tx(d, x, 170, y + 15, { s: 10, c: '#555', w: 360 }) + 12; });
  // beyond
  d.addPage(); fl(d, '#0B0D1A', 0, 0, W, H); serif('Beyond work', 50, 110, 46, '#ffffff'); y = 160;
  ME.skills.forEach(([t, v]) => { tx(d, t, 50, y, { s: 11, c: '#fff' }); fl(d, '#252a4a', 230, y - 8, 260, 7, 3); fl(d, '#D4FF3A', 230, y - 8, (260 * v) / 100, 7, 3); y += 28; });
  serif('Education', 50, y + 30, 26, '#D4FF3A'); y += 56;
  ME.edu.forEach((e) => { y = tx(d, e[0] + ', ' + e[1] + ' (' + e[2] + ')', 50, y, { s: 11, c: '#cfd3ea', w: 480 }) + 6; });
  serif('Say hello', 50, y + 40, 26, '#D4FF3A'); tx(d, [ME.email, ME.phone, ME.loc].join('\n'), 50, y + 68, { s: 12, c: '#ffffff' });
}

async function make(kind) {
  const { jsPDF } = await import('jspdf');
  const d = new jsPDF({ unit: 'pt', format: 'a4' });
  kind === 'cv' ? cv(d) : mag(d);
  return d.output('blob');
}
function save(name, blob) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
export async function downloadCv() { save('Zobaer-Zahad-Reza-CV.pdf', await make('cv')); }
export async function downloadMagazine() { save('Zobaer-Zahad-Reza-Magazine.pdf', await make('mag')); }
