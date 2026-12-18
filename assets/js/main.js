const html = document.documentElement;
html.classList.add('js');

// Menu HP
const burger = document.querySelector('.burger'), menu = document.getElementById('menu');
const bukaMenu = (buka) => { menu.classList.toggle('buka', buka); burger.setAttribute('aria-expanded', buka); };
burger.onclick = () => bukaMenu(!menu.classList.contains('buka'));
menu.onclick = (e) => { if (e.target.closest('a')) bukaMenu(false); };
addEventListener('keydown', (e) => { if (e.key === 'Escape') bukaMenu(false); });

// Bahasa dan pemandu
const $ = (id) => document.getElementById(id);
const UCAPAN = {
  beranda: ['Halo! Aku Park Su Jin. Aku temani kamu keliling portofolio Arya.', "Hi! I'm Park Su Jin. I'll show you around Arya's portfolio."],
  tentang: ['Arya kuliah Teknologi Rekayasa Internet di Polinela.', 'Arya studies Internet Engineering Technology at Polinela.'],
  keahlian: ['Ini isi inventarisnya: jaringan, cloud, sampai frontend.', 'This is the inventory: networking, cloud, and frontend.'],
  proyek: ['Dari jaringan sampai sosialisasi keamanan siber. Tekan Detail proyek untuk lihat teknologinya.', 'From networking to cyber security outreach. Press Project details to see the tech used.'],
  sertifikat: ['Sepuluh sertifikat. Tiap tombol membuka halaman penerbitnya.', 'Ten certificates. Each button opens the issuer page.'],
  kontak: ['Mau ngobrol? Kirim email atau buka LinkedIn.', 'Want to talk? Send an email or open LinkedIn.'],
};
const urutan = Object.keys(UCAPAN);
let en = false, di = 'beranda';
try { en = localStorage.getItem('bahasa') === 'en'; } catch {}

const bahasa = $('bahasa'), balon = $('balon'), sosok = $('sosok');
const teks = [...document.querySelectorAll('[data-en]')];
for (const el of teks) el.dataset.id = el.textContent;

function gambar() {
  html.lang = en ? 'en' : 'id';
  for (const el of teks) el.textContent = en ? el.dataset.en : el.dataset.id;
  bahasa.textContent = en ? 'ID' : 'EN';
  bahasa.lang = en ? 'id' : 'en';
  bahasa.setAttribute('aria-label', en ? 'Ganti ke Bahasa Indonesia' : 'Switch to English');
  $('ucapan').textContent = UCAPAN[di][en ? 1 : 0];
  $('lanjut').textContent = di === 'kontak' ? (en ? 'Back to top' : 'Ke atas') : (en ? 'Next' : 'Lanjut');
  $('tutup').textContent = en ? 'Close' : 'Tutup';
  const gelap = html.classList.contains('malam');
  $('malam').textContent = gelap ? (en ? 'Day' : 'Siang') : (en ? 'Night' : 'Malam');
  $('malam').setAttribute('aria-label', gelap ? (en ? 'Switch to day' : 'Ganti ke siang') : (en ? 'Switch to night' : 'Ganti ke malam'));
  $('malam').removeAttribute('aria-pressed');
  $('suara').textContent = bunyi ? (en ? 'Sound' : 'Suara') : (en ? 'Muted' : 'Bisu');
  $('suara').setAttribute('aria-label', bunyi ? (en ? 'Turn click sound off' : 'Matikan suara klik') : (en ? 'Turn click sound on' : 'Nyalakan suara klik'));
  for (const a of menu.querySelectorAll('a')) {
    if (a.hash === `#${di}`) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
}

// Suara klik buatan sendiri: nyala sejak awal, pilihan diingat
let bunyi = true, audio;
try { bunyi = localStorage.getItem('suara') !== 'mati'; } catch {}
function klik() {
  if (!bunyi) return;
  audio ||= new AudioContext();
  audio.resume();
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.type = 'square';
  o.frequency.setValueAtTime(520, t);
  o.frequency.exponentialRampToValueAtTime(180, t + 0.06);
  g.gain.setValueAtTime(0.08, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + 0.08);
}
addEventListener('click', (e) => { if (e.target.closest('button, a')) klik(); });
$('suara').addEventListener('click', () => {
  bunyi = !bunyi;
  try { localStorage.setItem('suara', bunyi ? 'nyala' : 'mati'); } catch {}
  klik();
  gambar();
});

// Siang atau malam, diingat di perangkat
try { html.classList.toggle('malam', localStorage.getItem('tema') === 'malam'); } catch {}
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

const bukaBalon = (buka) => { balon.hidden = !buka; sosok.setAttribute('aria-expanded', buka); };
sosok.onclick = () => bukaBalon(balon.hidden);
$('tutup').onclick = () => { bukaBalon(false); sosok.focus(); };
addEventListener('keydown', (e) => { if (e.key === 'Escape') bukaBalon(false); });
$('lanjut').onclick = () => {
  di = urutan[(urutan.indexOf(di) + 1) % urutan.length];
  $(di).scrollIntoView();
  gambar();
};
// Notifikasi pencapaian: sekali per bagian tiap kunjungan
const PENCAPAIAN = {
  tentang: ['Kenalan dulu', 'Nice to meet you'],
  keahlian: ['Inventaris dibuka', 'Inventory opened'],
  proyek: ['Proyek ditemukan', 'Projects found'],
  sertifikat: ['Sertifikat dikumpulkan', 'Certificates collected'],
  kontak: ['Sampai di dasar', 'Reached bedrock'],
};
const diraih = new Set();
let pewaktu;
function raih(bagian) {
  if (!PENCAPAIAN[bagian] || diraih.has(bagian)) return;
  diraih.add(bagian);
  const kotak = $('capai');
  kotak.innerHTML = `<small>${en ? 'Achievement' : 'Pencapaian'} ${diraih.size}/5</small>${PENCAPAIAN[bagian][en ? 1 : 0]}`;
  kotak.classList.add('muncul-capai');
  clearTimeout(pewaktu);
  pewaktu = setTimeout(() => kotak.classList.remove('muncul-capai'), 3000);
}

// Ucapan mengikuti bagian yang ada di tengah layar
const pelacak = new IntersectionObserver((list) => {
  for (const x of list) if (x.isIntersecting) { di = x.target.id; gambar(); raih(di); }
}, { rootMargin: '-50% 0px -50% 0px' });
urutan.forEach((id) => pelacak.observe($(id)));

gambar();
if (matchMedia('(min-width: 1200px)').matches) bukaBalon(true);

// Salin email
$('salin').onclick = async () => {
  let ok = true;
  try { await navigator.clipboard.writeText('putrawijaya1342@gmail.com'); } catch { ok = false; }
  $('status').textContent = ok
    ? (en ? 'Email copied.' : 'Email tersalin.')
    : (en ? 'Copy failed. Select the address above.' : 'Gagal menyalin. Blok alamat di atas lalu salin.');
};

// Miring 3D mengikuti kursor (hanya perangkat dengan mouse)
if (matchMedia('(hover: hover)').matches) for (const el of document.querySelectorAll('.tilt')) {
  el.onpointermove = (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
  };
  el.onpointerleave = () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); };
}

// Bukit di hero bergeser mengikuti kursor
const hero = document.querySelector('.hero');
if (matchMedia('(hover: hover)').matches) hero.onpointermove = (e) => hero.style.setProperty('--px', e.clientX / innerWidth - 0.5);

// Saring proyek
const tombolSaring = document.querySelectorAll('[data-saring]');
for (const b of tombolSaring) b.onclick = () => {
  for (const x of tombolSaring) x.setAttribute('aria-pressed', x === b);
  for (const k of document.querySelectorAll('[data-jenis]')) k.hidden = b.dataset.saring !== '' && k.dataset.jenis !== b.dataset.saring;
};

// Detail proyek
for (const b of document.querySelectorAll('[data-detail]')) b.onclick = () => $(b.dataset.detail).showModal();

// Muncul saat digulir
const pengamat = new IntersectionObserver((list) => {
  for (const x of list) if (x.isIntersecting) { x.target.classList.add('tampak'); pengamat.unobserve(x.target); }
});
document.querySelectorAll('.muncul').forEach((el) => pengamat.observe(el));

// Tekstur piksel 32x32 buatan sendiri: tiap 8x8 satu balok kecil, terang di atas-kiri dan gelap di bawah-kanan
function tile(warna) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
    const n = (x * 73 + y * 151 + x * y * 37) % 11;
    g.fillStyle = warna(y >> 1, n);
    g.fillRect(x * 2, y * 2, 2, 2);
    const tepi = x % 16 === 0 || y % 16 === 0 ? 'rgba(255,255,255,.14)' : x % 16 === 15 || y % 16 === 15 ? 'rgba(0,0,0,.28)' : '';
    if (tepi) { g.fillStyle = tepi; g.fillRect(x * 2, y * 2, 2, 2); }
  }
  return `url(${c.toDataURL()})`;
}
const hijau = ['#4d7a2a', '#5c9132', '#3f6622'], cokelat = ['#5a3d29', '#6b4a32', '#4a3222'], abu = ['#6a6a6a', '#777777', '#5c5c5c'];
const tekstur = {
  tanah: (y, n) => cokelat[n % 3],
  batu: (y, n) => abu[n % 3],
  daun: (y, n) => hijau[n % 3],
  samping: (y, n) => (y < 3 + (n % 3) ? hijau : cokelat)[n % 3],
  rumput: (y, n) => (y < 4 + (n % 4) ? hijau : cokelat)[n % 3],
};
for (const [nama, warna] of Object.entries(tekstur)) html.style.setProperty(`--${nama}`, tile(warna));
