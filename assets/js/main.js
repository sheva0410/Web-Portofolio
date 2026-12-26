const html = document.documentElement;
html.classList.add('js');
const $ = (id) => document.getElementById(id);

// Menu HP
const burger = document.querySelector('.burger'), menu = $('menu');
const bukaMenu = (buka) => { menu.classList.toggle('buka', buka); burger.setAttribute('aria-expanded', buka); };
burger.onclick = () => bukaMenu(!menu.classList.contains('buka'));
menu.onclick = (e) => { if (e.target.closest('a')) bukaMenu(false); };
addEventListener('keydown', (e) => { if (e.key === 'Escape') bukaMenu(false); });

const UCAPAN = {
  beranda: ['Halo! Aku Park Su Jin. Aku temani kamu keliling portofolio Arya.', "Hi! I'm Park Su Jin. I'll show you around Arya's portfolio."],
  tentang: ['Arya kuliah Teknologi Rekayasa Internet di Polinela.', 'Arya studies Internet Engineering Technology at Polinela.'],
  keahlian: ['Ini keahliannya: dari web, backend, jaringan, sampai IoT.', 'These are the skills: web, backend, networking, and IoT.'],
  proyek: ['Dari jaringan sampai sosialisasi keamanan siber. Tekan Detail proyek untuk lihat teknologinya.', 'From networking to cyber security outreach. Press Project details to see the tech used.'],
  sertifikat: ['Sebelas sertifikat. Tiap tombol membuka halaman penerbitnya.', 'Eleven certificates. Each button opens the issuer page.'],
  kontak: ['Mau ngobrol? Kirim email atau buka LinkedIn.', 'Want to talk? Send an email or open LinkedIn.'],
};
const urutan = Object.keys(UCAPAN);
let di = 'beranda';

// Bahasa dan tema, diingat di perangkat
let en = false;
try { en = localStorage.getItem('bahasa') === 'en'; } catch {}
try { html.classList.toggle('malam', localStorage.getItem('tema') === 'malam'); } catch {}

const bahasa = $('bahasa');
const teks = [...document.querySelectorAll('[data-en]')];
for (const el of teks) el.dataset.id = el.textContent;

function gambar() {
  html.lang = en ? 'en' : 'id';
  for (const el of teks) el.textContent = en ? el.dataset.en : el.dataset.id;
  bahasa.textContent = en ? 'ID' : 'EN';
  bahasa.lang = en ? 'id' : 'en';
  bahasa.setAttribute('aria-label', en ? 'Ganti ke Bahasa Indonesia' : 'Switch to English');
  const gelap = html.classList.contains('malam');
  $('malam').textContent = gelap ? (en ? 'Light' : 'Terang') : (en ? 'Dark' : 'Gelap');
  $('ucapan').textContent = UCAPAN[di][en ? 1 : 0];
  $('lanjut').textContent = di === 'kontak' ? (en ? 'Back to top' : 'Ke atas') : (en ? 'Next' : 'Lanjut');
  $('tutup').textContent = en ? 'Close' : 'Tutup';
  tulisSemua();
}

// Sertifikat: lima dulu, sisanya lewat tombol
const daftar = document.querySelector('.daftar'), semua = $('semua');
function tulisSemua() {
  const buka = daftar.classList.contains('semua');
  semua.textContent = buka ? (en ? 'Show fewer' : 'Ringkas') : (en ? `Show all ${daftar.children.length}` : `Lihat semua (${daftar.children.length})`);
  semua.setAttribute('aria-expanded', buka);
}
semua.onclick = () => { daftar.classList.toggle('semua'); tulisSemua(); };

// Pemandu Su Jin
const balon = $('balon'), sosok = $('sosok');
const bukaBalon = (buka) => { balon.hidden = !buka; sosok.setAttribute('aria-expanded', buka); };
sosok.onclick = () => bukaBalon(balon.hidden);
$('tutup').onclick = () => { bukaBalon(false); sosok.focus(); };
addEventListener('keydown', (e) => { if (e.key === 'Escape') bukaBalon(false); });
$('lanjut').onclick = () => {
  di = urutan[(urutan.indexOf(di) + 1) % urutan.length];
  $(di).scrollIntoView();
  gambar();
};

$('malam').onclick = () => {
  const gelap = html.classList.toggle('malam');
  try { localStorage.setItem('tema', gelap ? 'malam' : 'siang'); } catch {}
  gambar();
};

bahasa.onclick = () => {
  en = !en;
  try { localStorage.setItem('bahasa', en ? 'en' : 'id'); } catch {}
  gambar();
};

// Menu aktif dan ucapan mengikuti bagian di tengah layar
const pelacak = new IntersectionObserver((list) => {
  for (const x of list) if (x.isIntersecting) {
    di = x.target.id;
    gambar();
    for (const a of menu.querySelectorAll('a')) {
      if (a.hash === `#${di}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-50% 0px -50% 0px' });
urutan.forEach((id) => pelacak.observe($(id)));

gambar();
// Salin email
$('salin').onclick = async () => {
  let ok = true;
  try { await navigator.clipboard.writeText('putrawijaya1342@gmail.com'); } catch { ok = false; }
  $('status').textContent = ok
    ? (en ? 'Email copied.' : 'Email tersalin.')
    : (en ? 'Copy failed. Select the address above.' : 'Gagal menyalin. Blok alamat di atas lalu salin.');
};

// Saring proyek
const tombolSaring = document.querySelectorAll('[data-saring]');
for (const b of tombolSaring) b.onclick = () => {
  for (const x of tombolSaring) x.setAttribute('aria-pressed', x === b);
  for (const k of document.querySelectorAll('[data-jenis]')) k.hidden = b.dataset.saring !== '' && k.dataset.jenis !== b.dataset.saring;
};

// Detail proyek
for (const b of document.querySelectorAll('[data-detail]')) b.onclick = () => $(b.dataset.detail).showModal();

// Miring 3D mengikuti kursor atau sentuhan
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (const el of document.querySelectorAll('.panggung img')) {
  const miring = (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
  };
  const tegak = () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); };
  el.onpointerdown = el.onpointermove = miring;
  el.onpointerleave = el.onpointercancel = tegak;
}

// Topologi 3D: empat region dan data center dari proyek Global Network Infrastructure (susunan garis hanya skema).
// Berputar hanya saat kursor, sentuhan, atau guliran bergerak.
const topo = $('topo'), pena = topo.getContext('2d'), hero = topo.parentElement;
const simpul = [['Indonesia', -1, .35, .2], ['Singapore', -.35, -.45, -.7], ['Malaysia', .55, -.35, .6], ['Hong Kong', 1, .3, -.3], ['DC Polinela', 0, .55, .1]];
for (const [, x, y, z] of simpul.slice()) for (const [dx, dz] of [[-.22, .2], [.24, .12], [.02, -.26]]) simpul.push(['', x + dx, y + .28, z + dz]);
const garis = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], ...simpul.slice(5).map((_, i) => [Math.floor(i / 3), i + 5])];
let geserX = 0, geserY = 0;
function gambarTopo() {
  const w = topo.clientWidth, h = topo.clientHeight, skala = devicePixelRatio || 1;
  topo.width = w * skala; topo.height = h * skala; pena.scale(skala, skala);
  const a = .5 + geserX * 1.6 + scrollY / 400, b = .25 + geserY * .6, r = Math.min(w * .34, h * .48);
  const titik = simpul.map(([nama, x, y, z]) => {
    const x1 = x * Math.cos(a) - z * Math.sin(a), z1 = x * Math.sin(a) + z * Math.cos(a);
    const y1 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b);
    const f = 3 / (3 + z2);
    return [nama, w / 2 + x1 * r * f, h / 2 + y1 * r * f, f];
  });
  pena.strokeStyle = pena.fillStyle = getComputedStyle(html).getPropertyValue('--aksen').trim();
  for (const [i, j] of garis) { pena.beginPath(); pena.moveTo(titik[i][1], titik[i][2]); pena.lineTo(titik[j][1], titik[j][2]); pena.stroke(); }
  for (const [nama, x, y, f] of titik) {
    pena.beginPath(); pena.arc(x, y, (nama ? 7 : 3.5) * f, 0, 7); pena.fill();
  }
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('pointermove', (e) => {
    const k = hero.getBoundingClientRect();
    geserX = (e.clientX - k.left) / k.width - .5; geserY = (e.clientY - k.top) / k.height - .5;
    gambarTopo();
  });
  addEventListener('scroll', () => { if (scrollY < hero.offsetHeight + 100) gambarTopo(); }, { passive: true });
}
new ResizeObserver(gambarTopo).observe(topo);
$('malam').addEventListener('click', gambarTopo);
