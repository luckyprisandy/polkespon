/* Menghitung cahaya A01 di muka: bayangan matahari dan keterbukaan langit untuk tiap verteks,
   serta peta cahaya tanah. Jalankan ulang setiap kali a01-massa.js atau daun.webp berubah.
   Dari akar repo: node rumahsakit/alat/cahaya.js [verteks|tanah|lantai]   (tanpa pilihan: semuanya; butuh python3 + Pillow untuk membaca/menulis gambar) */
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync, spawn } = require('child_process');
const akar = path.resolve(__dirname, '../..');
const THREE = global.THREE = require(path.join(akar, 'three.min.js'));
global.window = global;
THREE.TextureLoader.prototype.load = () => new THREE.Texture();
for (const f of ['a01-geometri.js', 'a01-massa.js', 'a02-alat.js', 'a09-taman.js', 'a02-igd.js', 'a02-poli.js', 'a02-lab.js', 'a02-farmasi.js', 'a03-lift.js']) (0, eval)(fs.readFileSync(path.join(akar, 'rumahsakit', f), 'utf8'));
VH.SIMPAN = true;
/* LANTAI=2 menghitung lantai 2 saja (berkas berakhiran -l2), LANTAI=0 basement (-b1), LANTAI=3 lantai 3 (-l3), LANTAI=4 lantai 4 (-l4), LANTAI=5 lantai 5 (-l5), LANTAI=6 rooftop (-l6). Lantai atas berdiri sendiri, jadi langit dan matahari masuk lewat jendelanya. */
const LT = process.env.LANTAI === undefined ? 1 : +process.env.LANTAI, AKHIR = LT !== 1 ? VH.LANTAI_GEDUNG[LT].akhiran : '';
/* rooftop (LANTAI=6) terbuka: atap dan sayap gedung ikut memberi bayangan */
const TERBUKA = LT !== 1 && !!(VH.LANTAI_GEDUNG[LT].luas || {}).luar, GEDUNG = [];
if (TERBUKA) { VH.bangun(new THREE.Scene()); for (const k of ['hub', 'sayap-barat', 'sayap-timur']) GEDUNG.push(...VH.zona[k].children); }
if (LT !== 1) {
  for (const f of VH.LANTAI_GEDUNG[LT].skrip) (0, eval)(fs.readFileSync(path.join(akar, 'rumahsakit', f), 'utf8'));
  const L = VH.bangunLantai(LT, new THREE.Scene());
  VH.zona = L.zona; VH.ALAT_BAGIAN = L.bagian; VH.lantaiKini = LT;
} else VH.bangun(new THREE.Scene());
const M = VH.semuaMesh();

const A = 512;
const bacaAlfa = f => execFileSync('python3', ['-c', `import sys;from PIL import Image;sys.stdout.buffer.write(Image.open(sys.argv[1]).convert('RGBA').getchannel('A').resize((${A},${A})).tobytes())`, path.join(akar, 'rumahsakit/tekstur', f)], { maxBuffer: 1 << 24 });
const alfa = { 2: bacaAlfa('daun.webp'), 6: bacaAlfa('tanaman.webp') };

/* ---- segitiga penghalang ---- */
const T = [], K = [], UV = [];                       // K: 0 padat, 1 tanah, 2 daun, 3 bercahaya, 6 tanaman
for (const m of [...M, ...GEDUNG]) {
  const k = m.name.slice(m.parent.name.length + 1), turun = GEDUNG.includes(m) ? VH.LANTAI_GEDUNG[LT].alas : 0;
  if (k === 'kaca' || k.startsWith('tanda') || m.parent.name.endsWith('-jauh')) continue;            // kaca dan papan tipis tidak menghalangi cahaya
  const p = m.geometry.attributes.position.array, t = m.geometry.attributes.uv.array, ix = m.geometry.index.array;
  const jenis = k === 'daun' ? 2 : k === 'tanaman' ? 6 : k === 'tanah' || k === 'trotoar' ? 1 : 0;
  for (let i = 0; i < ix.length; i += 3) {
    const v = [ix[i], ix[i + 1], ix[i + 2]];
    T.push(...v.flatMap(a => [p[a * 3], p[a * 3 + 1] - turun, p[a * 3 + 2]]));
    UV.push(...v.flatMap(a => [t[a * 2], t[a * 2 + 1]]));
    K.push(jenis === 0 && m.userData.dasar.l[v[0] * 2 + 1] < 0 ? 3 : jenis);
  }
}
const N = K.length, tri = new Float64Array(T);

/* ---- BVH ---- */
const urut = Uint32Array.from({ length: N }, (_, i) => i), pusat = new Float64Array(N * 3);
for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) pusat[i * 3 + a] = (tri[i * 9 + a] + tri[i * 9 + 3 + a] + tri[i * 9 + 6 + a]) / 3;
const kotak = [], simpul = [];
(function bagi(a, b) {
  const id = simpul.length;
  simpul.push(null);
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], cl = [1e9, 1e9, 1e9], ch = [-1e9, -1e9, -1e9];
  for (let i = a; i < b; i++) for (let k = 0; k < 9; k++) {
    const v = tri[urut[i] * 9 + k], x = k % 3;
    if (v < lo[x]) lo[x] = v;
    if (v > hi[x]) hi[x] = v;
    if (k < 3) { const c = pusat[urut[i] * 3 + k]; if (c < cl[k]) cl[k] = c; if (c > ch[k]) ch[k] = c; }
  }
  kotak[id] = [...lo, ...hi];
  if (b - a <= 4) { simpul[id] = [-1, a, b]; return id; }
  const s = [0, 1, 2].sort((x, y) => (ch[y] - cl[y]) - (ch[x] - cl[x]))[0];
  urut.subarray(a, b).sort((x, y) => pusat[x * 3 + s] - pusat[y * 3 + s]);
  const m = (a + b) >> 1, l = bagi(a, m), r = bagi(m, b);
  simpul[id] = [l, r, 0];
  return id;
})(0, N);
const KB = Float64Array.from(kotak.flat()), SP = Int32Array.from(simpul.flat()), tumpuk = new Int32Array(128);

/* hasil: 0 lolos, 1 kena sisi depan, 2 kena tanah, 3 kena sisi belakang, 4 kena daun, 5 kena lampu. teduh=true berhenti di hit pertama */
function sinar(ox, oy, oz, dx, dy, dz, teduh) {
  const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz;
  let n = 1, dekat = 1e9, hasil = 0;
  tumpuk[0] = 0;
  while (n) {
    const s = tumpuk[--n], q = s * 6;
    let a = (KB[q] - ox) * ix, b = (KB[q + 3] - ox) * ix, lo = Math.min(a, b), hi = Math.max(a, b);
    a = (KB[q + 1] - oy) * iy; b = (KB[q + 4] - oy) * iy; lo = Math.max(lo, Math.min(a, b)); hi = Math.min(hi, Math.max(a, b));
    a = (KB[q + 2] - oz) * iz; b = (KB[q + 5] - oz) * iz; lo = Math.max(lo, Math.min(a, b)); hi = Math.min(hi, Math.max(a, b));
    if (hi < Math.max(lo, 0) || lo > dekat) continue;
    if (SP[s * 3] >= 0) { tumpuk[n++] = SP[s * 3]; tumpuk[n++] = SP[s * 3 + 1]; continue; }
    for (let i = SP[s * 3 + 1]; i < SP[s * 3 + 2]; i++) {
      const f = urut[i], o = f * 9;
      const ex = tri[o + 3] - tri[o], ey = tri[o + 4] - tri[o + 1], ez = tri[o + 5] - tri[o + 2];
      const fx = tri[o + 6] - tri[o], fy = tri[o + 7] - tri[o + 1], fz = tri[o + 8] - tri[o + 2];
      const px = dy * fz - dz * fy, py = dz * fx - dx * fz, pz = dx * fy - dy * fx, det = ex * px + ey * py + ez * pz;
      if (Math.abs(det) < 1e-10) continue;
      const tx = ox - tri[o], ty = oy - tri[o + 1], tz = oz - tri[o + 2], u = (tx * px + ty * py + tz * pz) / det;
      if (u < 0 || u > 1) continue;
      const qx = ty * ez - tz * ey, qy = tz * ex - tx * ez, qz = tx * ey - ty * ex, v = (dx * qx + dy * qy + dz * qz) / det;
      if (v < 0 || u + v > 1) continue;
      const t = (fx * qx + fy * qy + fz * qz) / det;
      if (t < 1e-3 || t > dekat) continue;
      if (K[f] === 2 || K[f] === 6) {
        const w = 1 - u - v, U = UV[f * 6] * w + UV[f * 6 + 2] * u + UV[f * 6 + 4] * v, W = UV[f * 6 + 1] * w + UV[f * 6 + 3] * u + UV[f * 6 + 5] * v;
        if (alfa[K[f]][Math.min(A - 1, (1 - W) * A | 0) * A + Math.min(A - 1, U * A | 0)] < 107) continue;
      }
      if (teduh) return 1;
      dekat = t;
      hasil = K[f] === 3 && det > 0 ? 5 : K[f] === 1 ? 2 : K[f] === 2 || K[f] === 6 ? 4 : det > 0 ? 1 : 3;
    }
  }
  return hasil;
}

let benih = 9;
const acak = () => (benih = benih * 16807 % 2147483647) / 2147483647;
const S = VH.SUN, s1 = new THREE.Vector3(0, 1, 0).cross(S).normalize(), s2 = S.clone().cross(s1);
const matahari = (x, y, z, n, r) => {
  let k = 0;
  for (let i = 0; i < n; i++) {
    const a = (i + acak()) / n * 6.2832, q = r * Math.sqrt(acak()), c = Math.cos(a) * q, d = Math.sin(a) * q;
    k += sinar(x, y, z, S.x + s1.x * c + s2.x * d, S.y + s1.y * c + s2.y * d, S.z + s1.z * c + s2.z * d, true) ? 0 : 1;
  }
  return k / n;
};
const NILAI = [1, .42, .62, 0, .38, 1.35];                 // cahaya yang datang dari tiap jenis hit
function langit(x, y, z, nx, ny, nz, n) {
  let k = 0, balik = 0;
  for (let i = 0; i < n; i++) {
    const c = 1 - 2 * (i + .5) / n, a = i * 2.39996 + acak(), r = Math.sqrt(1 - c * c);
    let dx = nx * 1.001 + r * Math.cos(a), dy = ny * 1.001 + c, dz = nz * 1.001 + r * Math.sin(a);
    const l = Math.hypot(dx, dy, dz) || 1;
    const h = sinar(x, y, z, dx / l, dy / l, dz / l, false);
    if (h === 3) balik++;
    k += h ? NILAI[h] : dy < 0 ? .62 : 1;
  }
  return balik > n * .35 ? -1 : k / n;
}

/* ---- lampu plafon ruang dalam ---- */
const LAMPU = [];
for (const m of M) {
  const { l, n, dalam } = m.userData.dasar, p = m.geometry.attributes.position.array, ix = m.geometry.index.array;
  if (!dalam || !m.name.endsWith('-padat')) continue;
  for (let i = 0; i < ix.length; i += 6) {                       // tiap muka kotak = dua segitiga
    const v = [...new Set(ix.slice(i, i + 6))];
    if (v.length !== 4 || l[v[0] * 2 + 1] >= 0 || n[v[0] * 3 + 1] > -.9) continue;
    const b = [0, 2].map(c => v.map(e => p[e * 3 + c])), x0 = Math.min(...b[0]), x1 = Math.max(...b[0]), z0 = Math.min(...b[1]), z1 = Math.max(...b[1]);
    if ((x1 - x0) * (z1 - z0) < 1) LAMPU.push({ x0, x1, z0, z1, y: p[v[0] * 3 + 1] - .01, luas: (x1 - x0) * (z1 - z0) });
  }
}
/* cahaya langsung lampu di satu titik, bayangannya lembut karena tiap lampu diambil di beberapa titik */
function lampu(x, y, z, nx, ny, nz, n) {
  let e = 0;
  for (const q of LAMPU) {
    const cx = (q.x0 + q.x1) / 2 - x, cz = (q.z0 + q.z1) / 2 - z;
    if (cx * cx + cz * cz > 50) continue;
    for (let i = 0; i < n; i++) {
      const dx = q.x0 + (q.x1 - q.x0) * ((i % 2) + acak()) / 2 - x, dz = q.z0 + (q.z1 - q.z0) * ((i >> 1) % 2 + acak()) / 2 - z, dy = q.y - y, d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2);
      const c = (dx * nx + dy * ny + dz * nz) / d;
      if (c <= 0 || dy <= 0) continue;
      const g = q.luas * c * dy / d / (Math.PI * d2);
      if (g < 2e-4 || sinar(x, y, z, dx / d * .985, dy / d * .985, dz / d * .985, true) && !terang(x, y, z, dx / d, dy / d, dz / d)) continue;
      e += g / n;
    }
  }
  return e * (.55 + .45 * Math.abs(ny));                       // dinding di dekat lampu tidak sampai menyala
}
const terang = (...a) => sinar(...a, false) === 5;
const gabung = (o, e) => (.72 * o + 7.5 * e) * 1.1;            // pantulan ruang + lampu langsung

/* ---- verteks ---- */
const mau = process.argv[2];
const bagian = process.argv[3] === undefined ? -1 : +process.argv[3], NB = Math.max(1, Math.min(4, os.cpus().length));
const sementara = i => path.join(os.tmpdir(), `a01-cahaya${AKHIR}-${i}.json`);
/* pekerjaan dibagi rata ke beberapa proses menurut jumlah verteks */
const milik = new Map(), beban = Array(NB).fill(0);
for (const m of [...M].sort((a, b) => b.userData.dasar.l.length - a.userData.dasar.l.length)) { const i = beban.indexOf(Math.min(...beban)); milik.set(m, i); beban[i] += m.userData.dasar.l.length; }
if (!mau || mau === 'verteks') (async () => {
console.time('verteks');
const hasilMesh = {};
/* titik periksa: dulu bagian dalam segitiga, lalu rapat di sepanjang tepinya supaya celah sempit tidak terlewat */
const CONTOH = [];
for (let g = 0; g < 5; g++) for (let h = 0; h < 5 - g; h++) CONTOH.push([(g + .4) / 5.2, (h + .4) / 5.2]);
for (let g = 0; g < 10; g++) { const q = (g + .5) / 10 * .98 + .005; CONTOH.push([q, .006], [.006, q], [q * .988 + .003, (1 - q) * .988 + .003]); }
let buruk = 0;
if (bagian < 0) {
  await Promise.all(beban.map((_, i) => new Promise((ok, gagal) => spawn(process.execPath, [__filename, 'verteks', i], { stdio: 'inherit' }).on('exit', c => c ? gagal(Error('proses ' + i)) : ok()))));
  for (let i = 0; i < NB; i++) { const j = JSON.parse(fs.readFileSync(sementara(i))); buruk += j.buruk; Object.assign(hasilMesh, j.hasilMesh); fs.unlinkSync(sementara(i)); }
} else for (const m of M) {
  if (milik.get(m) !== bagian) continue;
  const tampak = [];
  const k = m.name.slice(m.parent.name.length + 1), { l, n } = m.userData.dasar, p = m.geometry.attributes.position.array, J = l.length / 2;
  const a = new Float32Array(J * 2).fill(1), alat = m.parent.name in VH.ALAT_BAGIAN;   // alat kecil cukup dengan sampel lebih sedikit
  if (k !== 'kaca' && k !== 'tanah' && k !== 'trotoar' && !m.parent.name.endsWith('-jauh')) {
    for (let i = 0; i < J; i++) {
      if (l[i * 2 + 1] < 0) continue;
      const nx = n[i * 3], ny = n[i * 3 + 1], nz = n[i * 3 + 2], d = k === 'daun' || k === 'tanaman';
      const x = p[i * 3] + nx * .07, y = Math.max(.02, p[i * 3 + 1] + ny * .07 + (d ? .15 : 0)), z = p[i * 3 + 2] + nz * .07;
      let o = d ? langit(x, y, z, 0, 1, 0, 24) : langit(x, y, z, nx, ny, nz, m.userData.dasar.dalam && !alat ? 96 : alat ? 40 : 64);
      if (o >= 0 && m.userData.dasar.dalam) o = gabung(o, d ? .03 : lampu(x, y, z, nx, ny, nz, alat ? 2 : 4));
      a[i * 2 + 1] = d ? Math.max(.45, Math.abs(o)) : o;
      a[i * 2] = d ? .35 + .65 * matahari(x, y, z, 8, .12) : l[i * 2 + 1] > 0 ? matahari(x, y, z, 12, .05) : 0;
    }
    const asli = Array.from({ length: J }, (_, i) => a[i * 2 + 1] < 0);
    /* verteks yang terbenam di benda lain mengambil nilai tetangganya */
    const ix = m.geometry.index.array;
    for (let u = 0; u < 12; u++) {
      const jml = new Map();
      for (let i = 0; i < ix.length; i += 3) for (let q = 0; q < 3; q++) {
        const t = ix[i + q];
        if (a[t * 2 + 1] >= 0) continue;
        for (const e of [ix[i + (q + 1) % 3], ix[i + (q + 2) % 3]]) if (a[e * 2 + 1] >= 0) { const g = jml.get(t) || [0, 0, 0]; g[0] += a[e * 2]; g[1] += a[e * 2 + 1]; g[2]++; jml.set(t, g); }
      }
      if (!jml.size) break;
      for (const [t, g] of jml) { a[t * 2] = g[0] / g[2]; a[t * 2 + 1] = g[1] / g[2]; }
    }
    /* segitiga yang ketiga titiknya terbenam: periksa bagian tengahnya, karena sudutnya saja yang bisa tertutup */
    const titik = i => [0, 1, 2].map(c => p[i * 3 + c]), isi = new Map();
    for (let i = 0; i < ix.length; i += 3) {
      const v = [ix[i], ix[i + 1], ix[i + 2]];
      if (!v.every(e => asli[e])) { tampak.push(1); continue; }
      const P = v.map(titik), e = v[0], nx = n[e * 3], ny = n[e * 3 + 1], nz = n[e * 3 + 2];
      let jml = 0, so = 0, ss = 0;
      for (const [s, t] of CONTOH) {
        const w = 1 - s - t;
        const [x, y, z] = [0, 1, 2].map(c => P[0][c] * w + P[1][c] * s + P[2][c] * t + [nx, ny, nz][c] * .02);
        const o = langit(x, Math.max(.02, y), z, nx, ny, nz, 24);
        if (o >= 0) { jml++; so += m.userData.dasar.dalam ? gabung(o, lampu(x, y, z, nx, ny, nz, 1)) : o; ss += l[e * 2 + 1] > 0 ? matahari(x, y, z, 4, .05) : 0; if (jml > 5) break; }
      }
      tampak.push(jml ? 1 : 0);
      if (jml) for (const e of v) if (a[e * 2 + 1] < 0) { const q = isi.get(e) || [0, 0, 0]; q[0] += ss; q[1] += so; q[2] += jml; isi.set(e, q); }
      if (!jml) buruk++;
    }
    for (const [e, q] of isi) { a[e * 2] = q[0] / q[2]; a[e * 2 + 1] = q[1] / q[2]; }
    for (let i = 0; i < J; i++) if (a[i * 2 + 1] < 0) { a[i * 2] = 0; a[i * 2 + 1] = .35; }
  }
  else for (let i = 0; i < m.geometry.index.count; i += 3) tampak.push(1);
  hasilMesh[m.name] = [Array.from(a, v => Math.round(Math.min(1, v) * 255)), tampak];
}
if (bagian >= 0) { fs.writeFileSync(sementara(bagian), JSON.stringify({ buruk, hasilMesh })); return; }
const keluar = M.map(m => hasilMesh[m.name][0]), tampak = M.flatMap(m => hasilMesh[m.name][1]);
/* pengaman: segitiga yang bersinggungan dengan segitiga terlihat tetap disimpan */
{
  const kunci = (m, v) => [0, 1, 2].map(c => Math.round(m.geometry.attributes.position.array[v * 3 + c] * 50)).join();
  const lihat = new Set(), ubah = [];
  for (const babak of [0, 1]) {
    let t = 0;
    for (const m of M) {
      const ix = m.geometry.index.array;
      for (let i = 0; i < ix.length; i += 3, t++) for (let q = 0; q < 3; q++) {
        const h = m.id + ':' + kunci(m, ix[i + q]);
        if (babak === 0) { if (tampak[t]) lihat.add(h); } else if (!tampak[t] && lihat.has(h)) { ubah.push(t); break; }
      }
    }
  }
  for (const t of ubah) tampak[t] = 1;
  console.log('dibuang setelah pengaman', tampak.filter(v => !v).length);
}
const bit = Buffer.alloc(Math.ceil(tampak.length / 8));
tampak.forEach((v, i) => { if (v) bit[i >> 3] |= 1 << (i & 7); });
fs.writeFileSync(path.join(akar, `rumahsakit/cahaya${AKHIR}.bin`), Buffer.concat([...keluar.map(b => Buffer.from(b)), bit]));
console.timeEnd('verteks');
console.log('segitiga', N, '| segitiga dibuang', buruk);
})().catch(e => { console.error(e); process.exit(1); });

/* ---- peta cahaya tanah ---- */
if (LT === 1 && (!mau || mau === 'tanah')) {
console.time('tanah');
const R = 1024, r = 256, L = VH.CAHAYA.luas, H = VH.CAHAYA, ao = new Float32Array(r * r);
for (let j = 0; j < r; j++) for (let i = 0; i < r; i++) ao[j * r + i] = Math.abs(langit((i + .5) / r * 2 * L - L, .06, (j + .5) / r * 2 * L - L, 0, 1, 0, 48));
const g = Buffer.alloc(R * R * 3), srgb = v => v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055;
for (let j = 0; j < R; j++) for (let i = 0; i < R; i++) {
  const tepi = i < 2 || j < 2 || i > R - 3 || j > R - 3;
  const s = tepi ? 1 : matahari((i + .5) / R * 2 * L - L, .06, (j + .5) / R * 2 * L - L, 6, .025);
  const u = Math.max(0, Math.min(r - 1.001, (i + .5) / R * r - .5)), v = Math.max(0, Math.min(r - 1.001, (j + .5) / R * r - .5)), a = u | 0, b = v | 0, x = u - a, y = v - b;
  const o = tepi ? 1 : (ao[b * r + a] * (1 - x) + ao[b * r + a + 1] * x) * (1 - y) + (ao[(b + 1) * r + a] * (1 - x) + ao[(b + 1) * r + a + 1] * x) * y;
  for (let c = 0; c < 3; c++) g[(j * R + i) * 3 + c] = Math.round(255 * srgb(Math.min(1, (H.langit[c] * .6 * o + H.matahari[c] * S.y * s) / H.skala)));
}
execFileSync('python3', ['-c', `import sys;from PIL import Image;Image.frombytes('RGB',(${R},${R}),sys.stdin.buffer.read()).save(sys.argv[1],quality=88)`, path.join(akar, 'rumahsakit/tekstur/cahaya-tanah.jpg')], { input: g });
console.timeEnd('tanah');
}

/* ---- peta cahaya lantai dalam dan peta pantulan plafon ---- */
if (!mau || mau === 'lantai') (async () => {
const Q = VH.luasLantai(LT), H = VH.CAHAYA, LX = 1024 * Math.round((Q.x1 - Q.x0) / 40), LZ = Math.round(LX * (Q.z1 - Q.z0) / (Q.x1 - Q.x0)), y = VH.LANTAI_LOBI + .03;
const X = i => Q.x0 + (i + .5) / LX * (Q.x1 - Q.x0), Z = j => Q.z0 + (j + .5) / LZ * (Q.z1 - Q.z0);
if (bagian >= 0) {
  const j0 = Math.floor(LZ / 2 * bagian / NB) * 2, j1 = Math.floor(LZ / 2 * (bagian + 1) / NB) * 2, g = new Float32Array((j1 - j0) * LX * 3);
  benih += bagian * 7919;
  for (let j = j0; j < j1; j += 2) for (let i = 0; i < LX; i += 2) {
    const x = X(i + .5), z = Z(j + .5), samping = !TERBUKA && (LT === 0 || LT === 5 || Math.abs(x) > 16.9 || VH.diLift(x, z));
    if (!(TERBUKA ? Math.abs(x) < 38.9 && z > -28.9 && z < 25.5 : VH.tinggi(x, z))) continue;
    let o = langit(x, y, z, 0, 1, 0, 44);
    if (o < 0) continue;
    if (TERBUKA) o = .45 + .55 * o;                            // pantulan dinding dan lantai terang di bawah atap teras
    //                                       // di dalam perabot atau dinding
    for (const a of [0, 1]) for (const b of [0, 1]) {
      const e = lampu(X(i + a), y, Z(j + b), 0, 1, 0, 2), s = samping ? 0 : matahari(X(i + a), y, Z(j + b), 4, .03), k = ((j - j0 + b) * LX + i + a) * 3;
      for (let c = 0; c < 3; c++) g[k + c] = samping ? gabung(o, e) * H.lampu[c] * .85 : H.langit[c] * (TERBUKA ? .6 : .85) * o + H.matahari[c] * S.y * s + 3 * e;
    }
  }
  fs.writeFileSync(sementara('l' + bagian), Buffer.from(g.buffer));
  return;
}
console.time('lantai');
await Promise.all(beban.map((_, i) => new Promise((ok, gagal) => spawn(process.execPath, [__filename, 'lantai', i], { stdio: 'inherit' }).on('exit', c => c ? gagal(Error('proses ' + i)) : ok()))));
const berkas = beban.map((_, i) => sementara('l' + i)), kotakLampu = LAMPU.map(q => [q.x0, q.x1, q.z0, q.z1]);
/* bagian di bawah dinding diisi warna tetangganya supaya tepi ruangan tidak bergaris gelap */
execFileSync('python3', ['-c', `
import sys, json, numpy as np
from PIL import Image, ImageDraw, ImageFilter
W, H, skala, keluar, Q, L, F, A = json.loads(sys.argv[1])
g = np.concatenate([np.fromfile(f, 'f4') for f in F])
g = np.pad(g, (0, max(0, W * H * 3 - g.size)))[:W * H * 3].reshape(H, W, 3)
ada = (g.sum(2) > .06).astype('f4')
def kabur(a, r):
    k = np.ones(2 * r + 1, 'f4') / (2 * r + 1)
    for ax in (0, 1):
        a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, 'edge'), k, 'valid'), ax, a)
    return a
w = kabur(ada, 1)
h = np.dstack([kabur(g[..., c] * ada, 1) for c in range(3)]) / np.maximum(w, 1e-4)[..., None]
w2 = kabur(ada, 7)
isi = np.dstack([kabur(g[..., c] * ada, 7) for c in range(3)]) / np.maximum(w2, 1e-4)[..., None]
h = np.where((w > .2)[..., None], h, np.where((w2 > .01)[..., None], isi, .5))
h = np.clip(h / skala, 0, 1)
# bayangan di bawah perabot dipertegas, area terbuka tetap
terang = h.mean(2, keepdims=True)
h = np.clip(h * (terang / .8).clip(.05, 1.12) ** .9, 0, 1)
h = np.where(h <= .0031308, h * 12.92, 1.055 * h ** (1 / 2.4) - .055)
Image.fromarray((h * 255 + .5).astype('uint8')).save(keluar + 'cahaya-lantai' + A + '.jpg', quality=86)
if A == '-l6': sys.exit()                                      # ruang terbuka tidak punya pantulan plafon
P = Image.new('RGB', (W, H), (196, 190, 178))
d = ImageDraw.Draw(P)
px = lambda x: (x - Q['x0']) / (Q['x1'] - Q['x0']) * W
pz = lambda z: (z - Q['z0']) / (Q['z1'] - Q['z0']) * H
if A != '-b1':
    d.rectangle([px(-16), pz(-4), px(16), pz(6)], fill=(206, 222, 224))
for z in range(9, 27, 3) if not A else ():
    for x in (-3.4, 1.4, 14):
        d.rectangle([px(x - .9), pz(z - .14), px(x + .9), pz(z + .14)], fill=(255, 255, 255))
for a, b, e, f in L:
    d.rectangle([px(a), pz(e), px(b), pz(f)], fill=(255, 255, 255))
P.filter(ImageFilter.GaussianBlur(5)).resize((W // 2, H // 2), Image.LANCZOS).save(keluar + 'pantul-lantai' + A + '.jpg', quality=85)
`, JSON.stringify([LX, LZ, H.skala, path.join(akar, 'rumahsakit/tekstur/'), Q, kotakLampu, berkas, AKHIR])]);
berkas.forEach(f => fs.unlinkSync(f));
console.log('lampu', LAMPU.length);
console.timeEnd('lantai');
})().catch(e => { console.error(e); process.exit(1); });
