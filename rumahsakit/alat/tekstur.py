"""Membuat semua tekstur A01 secara prosedural (tanpa aset pihak ketiga).
Logo diambil dari avatar-logo-terang.png dan avatar-mark.png milik proyek.
Jalankan dari akar repo: python3 rumahsakit/alat/tekstur.py"""
import math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT = 'rumahsakit/tekstur/'
rng = np.random.default_rng(7)
random.seed(7)


def noise(w, h, beta):
    """Derau berulang tanpa sambungan, rentang 0..1."""
    fy, fx = np.meshgrid(np.fft.fftfreq(h) * h, np.fft.fftfreq(w) * w, indexing='ij')
    f = np.hypot(fx, fy)
    f[0, 0] = 1
    n = np.fft.ifft2(np.exp(2j * np.pi * rng.random((h, w))) / f ** beta).real
    lo, hi = np.percentile(n, [1, 99])
    return np.clip((n - lo) / (hi - lo), 0, 1)


def font(size, weight='Bold'):
    return ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{weight}.otf', size)


def simpan(a, nama, q=86):
    Image.fromarray(np.clip(a, 0, 255).astype('uint8')).save(OUT + nama, quality=q)


def batu():
    a = 208 + 34 * (noise(512, 512, .8) - .5) + 26 * (noise(512, 512, 1.7) - .5)
    y, baris = 0, [64, 64, 64, 64, 64, 64, 64, 64]
    for i, h in enumerate(baris):
        x = -random.randint(0, 90)
        batas = []
        while x < 512:
            batas.append(x)
            x += random.choice([96, 128, 160])
        for j, x0 in enumerate(batas):
            x1 = batas[j + 1] if j + 1 < len(batas) else 512 + batas[0]
            t = random.uniform(-15, 15)
            for s in (x0,):
                a[y:y + h, max(0, s):min(512, x1)] += t
            if x0 > 0:
                a[y:y + h, x0:x0 + 2] -= 48
                a[y:y + h, x0 + 2:x0 + 4] += 14
        a[y:y + 2] -= 48
        a[y + 2:y + 4] += 14
        y += h
    simpan(np.dstack([a, a, a]), 'batu.jpg')


def kayu():
    a = np.zeros((512, 512))
    for i in range(16):
        g = np.array(Image.fromarray((noise(32, 64, 1.0) * 255).astype('uint8')).resize((32, 512), Image.BICUBIC)) / 255.
        a[:, i * 32:(i + 1) * 32] = 205 + random.uniform(-20, 20) + 44 * (g - .5)
        a[:, i * 32:i * 32 + 2] = 105
        a[:, i * 32 + 2:i * 32 + 4] += 14
    simpan(np.dstack([a, a, a]), 'kayu.jpg')


def jendela():
    """Satu lantai: lebar 6 m, tinggi 4,5 m."""
    W = H = 512
    g = np.linspace(0, 1, H)[:, None, None]
    a = np.ones((H, W, 3)) * (np.array([96, 142, 150]) * (1 - g) + np.array([26, 52, 58]) * g)
    im = Image.fromarray(a.astype('uint8'))
    d = ImageDraw.Draw(im)
    for i in range(4):
        x = i * 128
        if i != 2:
            d.rectangle([x + 10, 150, x + 118, 158], fill=(255, 226, 170))
        if i in (0, 3):
            d.rectangle([x + 14, 240, x + 60, 420], fill=(150, 128, 92))
        if i == 1:
            d.rectangle([x + 10, 180, x + 54, 430], fill=(188, 198, 190))
        if i == 2:
            d.rectangle([x + 70, 300, x + 112, 430], fill=(64, 92, 80))
    im = im.filter(ImageFilter.GaussianBlur(9))
    a = np.asarray(im).astype(float)
    xx, yy = np.meshgrid(np.arange(W), np.arange(H))
    a += (((xx + yy * .55) % 256 < 62) * 16)[..., None]
    im = Image.fromarray(np.clip(a, 0, 255).astype('uint8'))
    d = ImageDraw.Draw(im)
    for i in range(5):
        d.rectangle([i * 128 - 4, 0, i * 128 + 4, H], fill=(28, 34, 36))
    d.rectangle([0, 352, W, 359], fill=(28, 34, 36))
    im.save(OUT + 'jendela.jpg', quality=88)


def tanah():
    a = 212 + 60 * (noise(512, 512, .45) - .5) + 34 * (noise(512, 512, 1.6) - .5)
    simpan(np.dstack([a, a, a]), 'tanah.jpg', 80)


def langit():
    W, H = 1024, 512
    v = np.linspace(1, 0, H)[:, None]          # 1 = zenit, 0 = kaki langit
    dasar = np.array([222, 238, 246]) * (1 - v[..., None] ** .55) + np.array([62, 132, 206]) * v[..., None] ** .55
    n = noise(W, H, 1.75)
    m = np.clip((n - .47) / .32, 0, 1) * np.clip(v / .12, 0, 1) * np.clip((.8 - v) / .35, 0, 1)
    terang = 236 + 19 * noise(W, H, 1.5)
    a = dasar * (1 - m[..., None] * .85) + terang[..., None] * m[..., None] * .85
    simpan(a, 'langit.jpg', 88)


# ---------- ornamen sulur ----------
def sulur(d, x, y, r, arah, putar, w, warna, lilit=1.45):
    """Satu sulur spiral yang menebal ke pangkal dan berujung bulat."""
    N = 190
    for i in range(N):
        t = i / (N - 1)
        q = r * (1 - t) ** .8 + r * .1
        a = arah + putar * t * lilit * 2 * math.pi
        px, py = x + math.cos(a) * q, y + math.sin(a) * q
        b = w * (1 - .55 * t)
        d.ellipse([px - b, py - b, px + b, py + b], fill=warna)
    b = w * 1.5
    d.ellipse([x - b, y - b, x + b, y + b], fill=warna)


def daun_ukir(d, x, y, a, p, warna):
    c, s = math.cos(a), math.sin(a)
    P = [(0, 0), (.35, .2), (.7, .17), (1, 0), (.62, -.06), (.3, -.12)]
    d.polygon([(x + (u * c - v * s) * p, y + (u * s + v * c) * p) for u, v in P], fill=warna)


def batang(d, P, w, warna):
    for (x0, y0), (x1, y1) in zip(P, P[1:]):
        n = max(2, int(math.hypot(x1 - x0, y1 - y0) / 2))
        for i in range(n):
            x, y = x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n
            d.ellipse([x - w, y - w, x + w, y + w], fill=warna)


def ukiran(w, h, dasar, warna, n, x0, x1, skala=1.):
    """Rangkaian sulur berselang-seling pada batang miring dari bawah (x0) ke atas (x1)."""
    S = 3
    im = Image.new('RGB', (w * S, h * S), dasar)
    d = ImageDraw.Draw(im)
    f = lambda t: ((x0 + (x1 - x0) * t + math.sin(t * n * math.pi) * .07) * w * S, (1 - t) * h * S)
    batang(d, [f(i / 80) for i in range(81)], w * S * .014, warna)
    for i in range(n):
        t = (i + .5) / n
        x, y = f(t)
        k = 1 if i % 2 else -1
        r = w * S * .15 * skala * (1.1 - .45 * t)
        sulur(d, x + k * r * 1.25, y, r, math.pi if k > 0 else 0, -k, r * .13, warna)
        for j, b in enumerate((-.9, -.35, .35)):
            daun_ukir(d, x + k * r * (1.25 + 1.1 * math.cos(b)), y + r * 1.1 * math.sin(b), b if k > 0 else math.pi - b, r * .75, warna)
        daun_ukir(d, x, y, -math.pi / 2 - k * .9, r * 1.2, warna)
        sulur(d, x - k * r * .8, y - r * .9, r * .45, 0 if k > 0 else math.pi, k, r * .1, warna, 1.1)
    return im.resize((w, h), Image.LANCZOS)


def pita():
    """Pita ukir berulang untuk lantai 5."""
    S, w, h = 3, 512, 128
    im = Image.new('RGB', (w * S, h * S), (92, 54, 32))
    d = ImageDraw.Draw(im)
    c = (206, 160, 112)
    d.rectangle([0, 0, w * S, 6 * S], fill=c)
    d.rectangle([0, (h - 6) * S, w * S, h * S], fill=c)
    for i in range(-1, 5):
        x = i * 128 * S
        k = 1 if i % 2 else -1
        sulur(d, x + 40 * S, (64 - k * 8) * S, 34 * S, math.pi / 2 * k, k, 4.6 * S, c)
        sulur(d, x + 100 * S, (64 + k * 16) * S, 22 * S, -math.pi / 2 * k, -k, 3.8 * S, c)
        daun_ukir(d, x + 70 * S, 64 * S, -k * 1.1, 46 * S, c)
        daun_ukir(d, x + 74 * S, 70 * S, k * 1.2, 42 * S, c)
    im.resize((w, h), Image.LANCZOS).save(OUT + 'pita.jpg', quality=88)


def tanda():
    A = Image.new('RGBA', (1024, 1024), (255, 255, 255, 0))
    # papan nama: tanda dan tulisan resmi AVATAR + "Virtual Hospital"
    L = Image.open('avatar-logo-terang.png').convert('RGBA')
    mk = L.crop((0, 0, 285, 301)).resize((275, 290), Image.LANCZOS)
    wm = L.crop((358, 26, 1386, 226)).resize((690, 134), Image.LANCZOS)
    A.paste(mk, (4, 4))
    A.paste(wm, (318, 18))
    d = ImageDraw.Draw(A)
    d.text((318, 262), 'Virtual Hospital', font=font(91, 'SemiBold'), fill=(255, 255, 255, 255), anchor='ls')
    # IGD: palang putih di atas merah (bukan lambang palang merah)
    d.rectangle([0, 300, 639, 449], fill=(158, 34, 38, 255))
    d.rectangle([72, 330, 102, 420], fill='white')
    d.rectangle([42, 360, 132, 390], fill='white')
    d.text((165, 418), 'IGD', font=font(116), fill='white', anchor='ls')
    d.text((400, 366), 'Instalasi', font=font(42, 'SemiBold'), fill='white', anchor='ls')
    d.text((400, 414), 'Gawat Darurat', font=font(33, 'SemiBold'), fill='white', anchor='ls')
    # prasasti
    n = (72 + 26 * (noise(640, 160, .9) - .5))[..., None] * np.array([1, 1.06, 1.1])
    A.paste(Image.fromarray(np.clip(n, 0, 255).astype('uint8')), (0, 450))
    m = Image.open('avatar-mark.png').convert('RGBA').resize((110, 110), Image.LANCZOS)
    A.alpha_composite(m, (24, 475))
    d.text((156, 520), 'Rumah Sakit Pendidikan', font=font(38, 'Medium'), fill='white', anchor='ls')
    d.text((156, 572), 'AVATAR Virtual Hospital', font=font(38, 'Bold'), fill='white', anchor='ls')
    # pelat pintu
    for i, t in enumerate(['Lobi utama', 'Pintu IGD', 'Akses servis', 'Pintu courtyard']):
        y = 300 + i * 100
        d.rectangle([640, y, 1023, y + 99], fill=(0, 92, 90, 255))
        d.rectangle([640, y, 651, y + 99], fill=(198, 220, 29, 255))
        d.text((670, y + 45), t, font=font(38), fill='white', anchor='ls')
        d.text((670, y + 83), 'Belum tersedia', font=font(30, 'SemiBold'), fill=(226, 240, 130), anchor='ls')
    # panel ukir
    A.paste(ukiran(400, 412, (0, 98, 96), (214, 190, 150), 8, .27, .84, .62), (0, 612))
    A.paste(ukiran(216, 412, (196, 176, 142), (150, 122, 86), 7, .72, .82, 1.3), (412, 612))
    A.save(OUT + 'tanda.webp', quality=86, alpha_quality=95, method=6, exact=True)


def tanda_dalam():
    A = Image.new('RGBA', (1024, 1024), (0, 92, 90, 255))
    d = ImageDraw.Draw(A)
    # direktori lantai, isi mengikuti DESIGN_SPEC bagian 3
    d.rectangle([0, 0, 599, 799], fill=(0, 72, 72, 255))
    d.text((36, 74), 'Direktori lantai', font=font(52), fill='white', anchor='ls')
    isi = [('5', 'Pusat akademik dan simulasi', ''), ('4', 'Rawat inap dewasa', ''), ('3', 'Ibu dan anak', ''),
           ('2', 'Kamar operasi, ICU,', 'NICU/PICU, persalinan'), ('1', 'Lobi, IGD, poliklinik, farmasi,', 'laboratorium, radiologi, hemodialisis'),
           ('B1', 'CSSD, laundry, logistik,', 'instalasi gizi')]
    for i, (n, a, b) in enumerate(isi):
        y = 110 + i * 104
        ini = n == '1'
        d.rounded_rectangle([28, y, 571, y + 92], 14, fill=(198, 220, 29, 255) if ini else (0, 98, 96, 255))
        w = (10, 50, 50) if ini else (255, 255, 255)
        d.text((78, y + 46), n, font=font(50), fill=w, anchor='mm')
        if b:
            d.text((134, y + 40), a, font=font(25, 'SemiBold'), fill=w, anchor='ls')
            d.text((134, y + 72), b, font=font(23, 'Medium'), fill=w, anchor='ls')
        else:
            d.text((134, y + 46), a, font=font(28, 'SemiBold'), fill=w, anchor='lm')
    d.text((36, 772), 'Sudah dibuka: lantai 1 dan sebagian lantai 2', font=font(27, 'SemiBold'), fill=(226, 240, 130), anchor='ls')
    # pelat
    for i, (a, b) in enumerate([('Lift', 'Pilih untuk masuk'), ('Koridor IGD', 'Silakan masuk'), ('Poliklinik', 'Silakan masuk'), ('Pendaftaran', 'Kios mandiri'), ('Ruang tunggu', ''), ('Informasi', ''), ('Lobi utama', 'Silakan masuk')]):
        y = i * 100
        d.rectangle([612, y, 1023, y + 98], fill=(0, 92, 90, 255))
        d.rectangle([612, y, 622, y + 98], fill=(198, 220, 29, 255))
        d.text((644, y + (46 if b else 50)), a, font=font(40), fill='white', anchor='ls' if b else 'lm')
        if b:
            d.text((644, y + 84), b, font=font(29, 'SemiBold'), fill=(226, 240, 130), anchor='ls')
    # layar kios dan monitor
    d.rectangle([612, 712, 851, 1023], fill=(238, 246, 246, 255))
    d.rectangle([612, 712, 851, 772], fill=(0, 107, 104, 255))
    d.text((732, 742), 'Pendaftaran', font=font(30), fill='white', anchor='mm')
    for i, t in enumerate(['Pasien baru', 'Pasien lama', 'Jadwal dokter']):
        d.rounded_rectangle([632, 792 + i * 74, 831, 852 + i * 74], 12, fill=(28, 166, 156, 255))
        d.text((732, 822 + i * 74), t, font=font(25, 'SemiBold'), fill='white', anchor='mm')
    A.save(OUT + 'tanda-dalam.webp', quality=88, method=6)


def tanda_igd():
    """Papan masuk modul (gambar kartu milik proyek), pelat zona, dan layar monitor."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    isi = [('m-triase', 'Kecelakaan', 'lalu lintas'), ('m-triase-bus', 'Bus terguling', ''), ('m-triase-motor', 'Tabrakan', 'beruntun motor'),
           ('m-triase-mobil', 'Tabrakan', 'beruntun mobil'), ('m-bhd', 'BHD dan RJP', 'dewasa')]
    for i, (f, a, b) in enumerate(isi):
        x, y = i % 3 * 341, i // 3 * 330
        d.rectangle([x, y, x + 339, y + 328], fill=(0, 72, 72))
        d.rectangle([x + 10, y + 10, x + 329, y + 170], fill=(226, 242, 240))
        g = Image.open(f'img/{f}.png').convert('RGBA')
        g.thumbnail((312, 152), Image.LANCZOS)
        A.paste(g, (x + 170 - g.width // 2, y + 90 - g.height // 2), g)
        d.text((x + 18, y + 208), a, font=font(33), fill='white', anchor='ls')
        d.text((x + 18, y + 246), b, font=font(33), fill='white', anchor='ls')
        d.rounded_rectangle([x + 14, y + 268, x + 326, y + 316], 24, fill=(198, 220, 29))
        d.text((x + 170, y + 292), 'Buka modul', font=font(27), fill=(10, 50, 50), anchor='mm')
    # layar monitor pasien
    x, y = 682, 330
    d.rectangle([x, y, 1023, y + 328], fill=(8, 18, 22))
    for j, (w, n, u) in enumerate([((70, 220, 110), '82', 'HR'), ((90, 200, 240), '98', 'SpO2'), ((240, 200, 80), '18', 'RR')]):
        yy = y + 62 + j * 100
        P = []
        for t in range(0, 226, 2):
            f = t % 56 / 56
            v = {0: (60 * math.exp(-((f - .4) / .03) ** 2) - 14 * math.exp(-((f - .48) / .03) ** 2) + 9 * math.exp(-((f - .7) / .07) ** 2)),
                 1: 34 * math.sin(math.pi * min(1, f * 1.6)) ** 2, 2: 22 * math.sin(t / 34)}[j]
            P.append((x + 10 + t, yy + 22 - v * .8))
        d.line(P, fill=w, width=4)
        d.text((x + 330, yy + 26), n, font=font(56), fill=w, anchor='rs')
        d.text((x + 330, yy - 28), u, font=font(20, 'SemiBold'), fill=w, anchor='rs')
    # pelat
    P = [('Zona merah', 'Resusitasi', (176, 32, 38), 'white'), ('Zona kuning', 'Gawat', (244, 196, 48), (40, 34, 10)), ('Zona hijau', 'Kasus ringan', (46, 125, 60), 'white'),
         ('IGD', 'Silakan masuk', (158, 34, 38), 'white'), ('Triase', 'Pemilahan pasien', (0, 92, 90), 'white'), ('Pos perawat', '', (0, 92, 90), 'white'),
         ('Lab dan radiologi', 'Silakan masuk', (0, 92, 90), 'white'), ('Latihan triase START', 'Pilih kejadian', (0, 92, 90), 'white'), ('Lobi utama', 'Lewat koridor ini', (0, 92, 90), 'white')]
    for i, (a, b, w, t) in enumerate(P):
        x, y = i % 3 * 341, 662 + i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        u = 40
        while font(u).getlength(a) > 304:
            u -= 1
        d.text((x + 18, y + (56 if b else 59)), a, font=font(u), fill=t, anchor='ls' if b else 'lm')
        if b:
            d.text((x + 18, y + 96), b, font=font(28, 'SemiBold'), fill=t, anchor='ls')
    A.save(OUT + 'tanda-igd.webp', quality=88, method=6)


# ---------- daun ----------
def daun():
    W = 1024
    S = 2
    rgb = Image.new('RGB', (W * S, W * S), (58, 104, 48))
    al = Image.new('L', (W * S, W * S), 0)
    dr, da = ImageDraw.Draw(rgb), ImageDraw.Draw(al)

    def helai(x, y, a, p, l, warna, tulang=True):
        c, s = math.cos(a), math.sin(a)
        K = [(0, 0), (.15, .55), (.4, 1), (.7, .75), (1, 0), (.7, -.75), (.4, -1), (.15, -.55)]
        T = lambda u, v: ((x + u * p * c - v * l * s) * S, (y + u * p * s + v * l * c) * S)
        P = [T(*k) for k in K]
        dr.polygon(P, fill=warna)
        da.polygon(P, fill=255)
        dr.polygon([T(*k) for k in K[:5]], fill=tuple(int(q * .82) for q in warna))
        if tulang:
            dr.line([T(0, 0), T(.95, 0)], fill=tuple(min(255, int(q * 1.3)) for q in warna), width=S)

    def hijau(t):
        return tuple(int(q) for q in (np.array([38, 84, 36]) * (1 - t) + np.array([134, 178, 66]) * t))

    # pelepah palem 0,0 1024x256, pangkal di kiri
    for i in range(74):
        t = i / 74
        x = 30 + t * 930
        for k in (-1, 1):
            p = 190 * math.sin(math.pi * min(1, .16 + t * .84)) ** .6 + 25
            helai(x, 128, k * (1.05 - .55 * t), p * .72, 7.5, hijau(random.uniform(.25, .8)), False)
    for d_, c in ((dr, (140, 150, 80)), (da, 255)):
        d_.line([(0, 128 * S), (985 * S, 128 * S)], fill=c, width=7 * S)
    # gugus tajuk 0,256 512x512
    for i in range(640):
        r = 215 * math.sqrt(random.random())
        a = random.random() * 6.283
        x, y = 256 + r * math.cos(a), 512 + r * math.sin(a) * .95
        t = np.clip(.45 - (y - 512) / 560 + random.uniform(-.22, .22) + i / 2600, 0, 1)
        helai(x, y, random.random() * 6.283, random.uniform(36, 48), 13, hijau(t))
    # perdu daun lebar 512,256 512x384; perdu berbunga 512,640 512x384
    for oy, bunga in ((640, False), (1024, True)):
        for i in range(74):
            a = -math.pi / 2 + random.uniform(-1.25, 1.25)
            p = random.uniform(130, 245) * (1 - .25 * abs(a + math.pi / 2))
            x = 768 + random.uniform(-120, 120)
            helai(x, oy - 4 - random.uniform(0, 70), a, p, random.uniform(17, 27), hijau(random.uniform(.05, .85)))
        if bunga:
            for i in range(9):
                x, h = 768 + random.uniform(-190, 190), random.uniform(170, 300)
                for d_, c in ((dr, (90, 120, 50)), (da, 255)):
                    d_.line([(x * S, (oy - 60) * S), (x * S, (oy - h) * S)], fill=c, width=5 * S)
                for j in range(6):
                    helai(x, oy - h + j * 15, -math.pi / 2 + (1 if j % 2 else -1) * .65, 46, 9, (206 - j * 8, 40 + j * 5, 44))
    # sulur gantung 0,768 512x256, pangkal di atas
    for i in range(46):
        x, h = random.uniform(16, 496), random.uniform(90, 235)
        y = 0
        while y < h:
            helai(x + math.sin(y / 30 + i) * 5, 768 + y, random.uniform(.2, 2.9), 22, 8, hijau(random.uniform(.2, .95) * (1 - y / 400)), False)
            y += 9
    dr.rectangle([0, 768 * S, 512 * S, 780 * S], fill=hijau(.6))
    da.rectangle([4 * S, 768 * S, 508 * S, 780 * S], fill=255)
    rgb = rgb.resize((W, W), Image.LANCZOS)
    al = al.resize((W, W), Image.LANCZOS)
    rgb.putalpha(al)
    rgb.save(OUT + 'daun.webp', quality=86, alpha_quality=95, method=6, exact=True)


def lantai_dalam():
    """Teraso terang 60 x 60 cm dengan nat tipis; satu gambar = 2 x 2 ubin."""
    n = 512
    a = 236 + 9 * (noise(n, n, 1.5) - .5)
    im = Image.new('L', (n * 2, n * 2), 128)
    d = ImageDraw.Draw(im)
    for _ in range(5200):
        x, y, r = random.uniform(0, n * 2), random.uniform(0, n * 2), random.uniform(1, 5)
        d.ellipse([x - r, y - r * random.uniform(.5, 1), x + r, y + r], fill=int(random.choice([96, 108, 118, 146, 152])))
    a = a + (np.asarray(im.resize((n, n), Image.LANCZOS), float) - 128) * .55
    for i, j, k in ((0, 0, 0), (0, 1, 4), (1, 0, 3), (1, 1, -3)):
        a[i * 256:i * 256 + 256, j * 256:j * 256 + 256] += k
    for q in (0, 256):
        a[q:q + 2, :] -= 46
        a[:, q:q + 2] -= 46
    simpan(np.dstack([a, a * .995, a * .975]), 'lantai.jpg', 88)


def plafon():
    """Plafon akustik 60 x 60 cm dengan rangka putih; satu gambar = 2 x 2 panel."""
    n = 512
    a = 226 + 10 * (noise(n, n, .5) - .5)
    im = Image.new('L', (n, n), 0)
    d = ImageDraw.Draw(im)
    for _ in range(2600):
        x, y, r = random.uniform(0, n), random.uniform(0, n), random.uniform(.5, 1.5)
        d.ellipse([x - r, y - r, x + r, y + r], fill=random.randint(20, 60))
    a -= np.asarray(im, float) * .6
    for q in (0, 256):
        for s, v in ((0, 246), (10, 176)):
            if s:
                a[q + 10:q + 13, :] = v
                a[:, q + 10:q + 13] = v
                a[(q - 3) % n:(q - 3) % n + 3, :] = 196
                a[:, (q - 3) % n:(q - 3) % n + 3] = 196
    for q in (0, 256):
        a[q:q + 10, :] = 246
        a[:, q:q + 10] = 246
    simpan(np.dstack([a, a, a * .985]), 'plafon.jpg', 88)


def pantul_ruang():
    """Panorama kecil ruangan berlampu untuk pantulan logam."""
    w, h = 512, 256
    A = Image.new('RGB', (w, h), (214, 205, 190))
    d = ImageDraw.Draw(A)
    d.rectangle([0, 0, w, 100], fill=(188, 188, 180))
    for i in range(8):
        for y0, y1, l in ((18, 34, 34), (56, 66, 24), (80, 85, 16)):
            d.rectangle([i * 64 + 32 - l // 2, y0, i * 64 + 32 + l // 2, y1], fill=(255, 255, 255))
    d.rectangle([0, 128, w, 150], fill=(120, 96, 74))
    d.rectangle([0, 150, w, h], fill=(150, 150, 142))
    for x, l, f in ((40, 30, (40, 50, 54)), (130, 46, (0, 92, 90)), (250, 26, (60, 48, 38)), (330, 60, (232, 236, 234)), (440, 34, (36, 44, 48))):
        d.rectangle([x, 104, x + l, 156], fill=f)
    A.filter(ImageFilter.GaussianBlur(2.2)).save(OUT + 'pantul-ruang.jpg', quality=88)


def tanda_lab():
    """Pelat ruang lab dan radiologi, serta citra buatan: rontgen dada, irisan CT, layar analisis, dan sel darah."""
    n = 1024
    A = Image.new('RGB', (n, n), (0, 92, 90))
    d = ImageDraw.Draw(A)
    P = [('Rontgen', '', (30, 88, 150)), ('CT scan', '', (30, 88, 150)), ('Laboratorium klinik', '', (92, 62, 142)), ('Pengambilan sampel', '', (0, 92, 90)), ('Bank darah', '', (158, 34, 38)),
         ('Ruang baca', 'Radiologi', (30, 88, 150)), ('IGD', 'Lewat pintu ini', (158, 34, 38)), ('Awas radiasi', 'Jangan masuk saat lampu menyala', (240, 190, 30)), ('Lab dan radiologi', 'Lantai 1', (0, 92, 90))]
    for i, (a, b, w) in enumerate(P):
        x, y = i % 3 * 341, i // 3 * 120
        t = (40, 34, 10) if i == 7 else 'white'
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        u, v = 42, 28
        while font(u).getlength(a) > 304:
            u -= 1
        while b and font(v, 'SemiBold').getlength(b) > 304:
            v -= 1
        d.text((x + 18, y + (56 if b else 59)), a, font=font(u), fill=t, anchor='ls' if b else 'lm')
        if b:
            d.text((x + 18, y + 96), b, font=font(v, 'SemiBold'), fill=t, anchor='ls')

    def elips(w, h, cx, cy, rx, ry, tepi=.12, putar=0.0):
        yy, xx = np.mgrid[0:h, 0:w]
        c, s = math.cos(putar), math.sin(putar)
        u, v = ((xx - cx) * c + (yy - cy) * s) / rx, (-(xx - cx) * s + (yy - cy) * c) / ry
        return np.clip((1 - np.hypot(u, v)) / tepi, 0, 1)

    # rontgen dada
    w, h = 330, 400
    f = np.zeros((h, w))
    f += 120 * np.maximum(elips(w, h, 165, 260, 150, 250, .25), elips(w, h, 165, 90, 62, 90, .3))
    for s in (-1, 1):
        f -= 82 * elips(w, h, 165 + s * 66, 205, 52, 128, .3, s * -.1)
        for i in range(8):
            im = Image.new('L', (w, h), 0)
            q = ImageDraw.Draw(im)
            y = 78 + i * 28
            q.arc([165 - 128 - i * 2, y - 26, 165 + 128 + i * 2, y + 64], 188 if s < 0 else 280, 260 if s < 0 else 352, fill=255, width=9)
            f += np.asarray(im.filter(ImageFilter.GaussianBlur(2.2)), float) / 255 * 34
        im = Image.new('L', (w, h), 0)
        ImageDraw.Draw(im).line([(165 + s * 12, 74), (165 + s * 70, 54), (165 + s * 128, 62)], fill=255, width=11)
        f += np.asarray(im.filter(ImageFilter.GaussianBlur(2)), float) / 255 * 60
        f += 80 * elips(w, h, 165 + s * 70, 372, 84, 60, .5)
    f += 66 * elips(w, h, 184, 262, 58, 66, .4, .5) + 50 * elips(w, h, 165, 210, 15, 230, .5)
    for i in range(15):
        f += 22 * elips(w, h, 165, 44 + i * 24, 13, 8, .4)
    f = np.clip(f + 5 * noise(w, h, .6), 0, 235)
    A.paste(Image.fromarray(np.dstack([f * .93, f * .98, f]).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)), (0, 364))
    d.text((14, 374), 'R', font=font(26), fill='white', anchor='lt')
    # irisan CT dada
    w = h = 330
    f = 108 * elips(w, h, 165, 170, 150, 112, .05) + 34 * elips(w, h, 165, 170, 134, 97, .06)
    for s in (-1, 1):
        f = np.where(elips(w, h, 165 + s * 70, 168, 50, 74, .05, s * .12) > .3, 24, f)
        for i in range(7):
            a = -1.1 + i * .37
            f += 100 * elips(w, h, 165 + s * 141 * math.cos(a), 170 + 103 * math.sin(a), 13, 6, .4, s * (a + 1.57))
    f += 24 * elips(w, h, 176, 140, 46, 40, .2) + 110 * elips(w, h, 165, 236, 21, 17, .3) + 60 * elips(w, h, 165, 262, 7, 20, .4)
    f -= 60 * elips(w, h, 165, 236, 0.1 + 5, 5, .4)
    f = np.clip(f + 14 * (noise(w, h, .4) - .5) * (f > 12), 0, 245)
    A.paste(Image.fromarray(np.dstack([f, f, f]).astype('uint8')), (341, 364))
    # layar analisis
    x, y = 682, 364
    d.rectangle([x, y, x + 341, y + 199], fill=(238, 246, 246))
    d.rectangle([x, y, x + 341, y + 34], fill=(0, 92, 90))
    d.text((x + 12, y + 18), 'Kimia klinik', font=font(21), fill='white', anchor='lm')
    for i, (a, v) in enumerate([('Glukosa', .55), ('Kolesterol', .72), ('Ureum', .38), ('Kreatinin', .3), ('SGOT', .46)]):
        yy = y + 54 + i * 30
        d.text((x + 12, yy), a, font=font(18, 'SemiBold'), fill=(20, 60, 60), anchor='lm')
        d.rounded_rectangle([x + 130, yy - 8, x + 326, yy + 8], 8, fill=(208, 224, 224))
        d.rounded_rectangle([x + 130, yy - 8, x + 130 + int(196 * v), yy + 8], 8, fill=(28, 166, 156))
    # layar kendali
    x, y = 682, 570
    d.rectangle([x, y, x + 341, y + 199], fill=(16, 30, 38))
    for i, (a, b) in enumerate([('Tegangan', 'kV'), ('Arus', 'mA'), ('Waktu', 'ms')]):
        d.rounded_rectangle([x + 12 + i * 110, y + 14, x + 112 + i * 110, y + 92], 8, fill=(30, 56, 66))
        d.text((x + 62 + i * 110, y + 34), a, font=font(16, 'SemiBold'), fill=(150, 200, 205), anchor='mm')
        d.text((x + 62 + i * 110, y + 66), b, font=font(30), fill='white', anchor='mm')
    d.rounded_rectangle([x + 12, y + 112, x + 162, y + 180], 10, fill=(198, 220, 29))
    d.text((x + 87, y + 146), 'Siap', font=font(28), fill=(10, 50, 50), anchor='mm')
    d.rounded_rectangle([x + 178, y + 112, x + 330, y + 180], 10, fill=(158, 34, 38))
    d.text((x + 254, y + 146), 'Berhenti', font=font(24), fill='white', anchor='mm')
    # apusan darah
    im = Image.new('RGB', (320, 320), (246, 236, 232))
    q = ImageDraw.Draw(im)
    for _ in range(120):
        a, b, r = random.uniform(0, 320), random.uniform(0, 320), random.uniform(13, 17)
        q.ellipse([a - r, b - r, a + r, b + r], fill=(222, 132, 130), outline=(204, 108, 110))
        q.ellipse([a - r * .42, b - r * .42, a + r * .42, b + r * .42], fill=(238, 178, 172))
    for a, b in ((96, 120), (230, 214)):
        q.ellipse([a - 30, b - 30, a + 30, b + 30], fill=(212, 190, 226))
        for u, v in ((-9, -8), (10, -4), (0, 11)):
            q.ellipse([a + u - 12, b + v - 11, a + u + 12, b + v + 11], fill=(104, 60, 150))
    A.paste(im.filter(ImageFilter.GaussianBlur(.9)), (341, 700))
    A.save(OUT + 'tanda-lab.webp', quality=88, method=6)


def tanda_farmasi():
    """Pelat ruang farmasi dan hemodialisis, layar mesin, kartu modul ginjal, antrean, nomor tempat, dan dua papan edukasi obat."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    teal, biru, hijau = (0, 92, 90), (30, 88, 150), (46, 112, 54)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    P = [('Farmasi', '', hijau), ('Ruang racik', '', hijau), ('Gudang obat', '', hijau), ('Hemodialisis', '', biru), ('Pengolahan air', '', biru),
         ('Poliklinik', 'Lewat pintu ini', teal), ('Penerimaan resep', 'Loket 1', hijau), ('Penyerahan obat', 'Loket 2', hijau), ('Informasi obat', 'Loket 3', hijau),
         ('Farmasi dan hemodialisis', 'Silakan masuk', teal)]
    for i, (a, b, w) in enumerate(P):
        x, y = (i % 3 * 341, i // 3 * 120) if i < 9 else (390, 720)
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.text((x + 18, y + (56 if b else 59)), a, font=muat(a, 42, 304), fill='white', anchor='ls' if b else 'lm')
        if b:
            d.text((x + 18, y + 96), b, font=muat(b, 28, 304, 'SemiBold'), fill='white', anchor='ls')
    d.rectangle([640, 625, 979, 714], fill=biru)
    d.text((810, 670), 'Pos perawat', font=font(42), fill='white', anchor='mm')
    # layar mesin hemodialisis: angka contoh pengaturan
    d.rectangle([0, 364, 336, 616], fill=(12, 30, 42))
    d.rectangle([0, 364, 336, 400], fill=(30, 88, 150))
    d.text((12, 382), 'Dialisis berjalan', font=font(20), fill='white', anchor='lm')
    for i, (a, b, u, w) in enumerate([('Aliran darah', '200', 'mL/menit', (240, 120, 120)), ('Aliran dialisat', '500', 'mL/menit', (120, 200, 240)), ('Sisa waktu', '3:20', 'jam', (198, 220, 29)), ('Suhu', '36,5', '\u00b0C', (240, 200, 110))]):
        x, y = 8 + i % 2 * 163, 408 + i // 2 * 104
        d.rounded_rectangle([x, y, x + 157, y + 97], 8, fill=(24, 52, 68))
        d.text((x + 10, y + 17), a, font=font(17, 'SemiBold'), fill=(190, 214, 224), anchor='lm')
        d.text((x + 10, y + 53), b, font=font(38), fill=w, anchor='lm')
        d.text((x + 10, y + 83), u, font=font(15, 'SemiBold'), fill=(150, 180, 192), anchor='lm')
    # kartu modul ginjal
    x, y = 341, 364
    d.rectangle([x, y, x + 254, y + 254], fill=(0, 72, 72))
    d.rectangle([x + 8, y + 8, x + 246, y + 142], fill=(226, 242, 240))
    g = Image.open('img/m-ginjal.png').convert('RGBA')
    g.thumbnail((230, 128), Image.LANCZOS)
    A.paste(g, (x + 127 - g.width // 2, y + 75 - g.height // 2), g)
    for j, t in enumerate(('Uro-genital', 'dan ginjal')):
        d.text((x + 12, y + 170 + j * 28), t, font=font(26), fill='white', anchor='ls')
    d.rounded_rectangle([x + 10, y + 208, x + 244, y + 246], 19, fill=(198, 220, 29))
    d.text((x + 127, y + 227), 'Buka modul', font=font(22), fill=(10, 50, 50), anchor='mm')
    # antrean obat
    x, y = 600, 364
    d.rectangle([x, y, x + 255, y + 255], fill=(8, 34, 38))
    d.text((x + 128, y + 30), 'Antrean obat', font=font(25), fill=(198, 220, 29), anchor='mm')
    for j, (a, b) in enumerate([('R021', 'Loket 2'), ('R022', 'Loket 2'), ('N014', 'Loket 1'), ('N015', 'Loket 1')]):
        d.text((x + 14, y + 80 + j * 46), a, font=font(30), fill='white', anchor='lm')
        d.text((x + 124, y + 80 + j * 46), b, font=font(23, 'SemiBold'), fill=(190, 226, 222), anchor='lm')
    for i in range(10):
        d.rectangle([i * 64, 640, i * 64 + 62, 702], fill=biru)
        d.text((i * 64 + 31, 671), str(i + 1), font=font(40), fill='white', anchor='mm')
    # papan edukasi: Tanya Lima O dan DAGUSIBU
    d.rectangle([0, 720, 380, 1010], fill=(250, 248, 240))
    d.rectangle([0, 720, 380, 776], fill=hijau)
    d.text((18, 748), 'Tanya Lima O', font=font(34), fill='white', anchor='lm')
    for i, t in enumerate(('Obat ini apa nama dan kandungannya?', 'Obat ini apa khasiatnya?', 'Obat ini berapa dosisnya?', 'Obat ini bagaimana cara pakainya?', 'Obat ini apa efek sampingnya?')):
        yy = 802 + i * 44
        d.ellipse([14, yy - 16, 46, yy + 16], fill=hijau)
        d.text((30, yy), str(i + 1), font=font(20), fill='white', anchor='mm')
        d.text((56, yy), t, font=muat(t, 21, 312, 'SemiBold'), fill=(24, 52, 40), anchor='lm')
    d.rectangle([390, 845, 770, 1015], fill=(250, 248, 240))
    d.rectangle([390, 845, 770, 889], fill=biru)
    d.text((406, 867), 'DAGUSIBU', font=font(28), fill='white', anchor='lm')
    for i, t in enumerate(('Dapatkan obat dengan benar', 'Gunakan obat dengan benar', 'Simpan obat dengan benar', 'Buang obat dengan benar')):
        d.text((406, 908 + i * 29), t, font=font(22, 'SemiBold'), fill=(20, 48, 84), anchor='lm')
    A.save(OUT + 'tanda-farmasi.webp', quality=88, method=6)


def tanda_lift():
    """Panel dan penunjuk lift, pelat dan direktori lantai 2, kartu modul GENESIS, serta layar CTG."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    teal, ungu, rosa, abu = (0, 92, 90), (92, 62, 142), (150, 48, 92), (84, 96, 100)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    P = [('Kamar bersalin 1', '', rosa), ('Kamar bersalin 2', '', rosa), ('Pos bidan', '', rosa), ('NICU', 'Perawatan intensif neonatus', ungu), ('Ruang tunggu', 'Keluarga pasien', teal),
         ('Lift', 'Pilih untuk masuk', teal), ('ICU dan kamar operasi', 'Belum tersedia', abu), ('Kamar operasi', 'Belum tersedia', abu), ('Persalinan dan NICU', 'Silakan masuk', teal),
         ('Cuci tangan', 'Sebelum masuk NICU', ungu), ('Lobi lift', 'Lantai 2', teal), ('Lantai 1', 'Lobi utama', teal)]
    for i, (a, b, w) in enumerate(P):
        x, y = i % 3 * 341, i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.text((x + 18, y + (56 if b else 59)), a, font=muat(a, 42, 304), fill='white', anchor='ls' if b else 'lm')
        if b:
            d.text((x + 18, y + 96), b, font=muat(b, 28, 304, 'SemiBold'), fill='white', anchor='ls')
    # panel tombol kabin: 5 4 / 3 2 / 1 B1
    d.rectangle([0, 490, 255, 909], fill=(206, 212, 213))
    d.text((128, 520), 'Pilih lantai', font=font(32), fill=(20, 40, 44), anchor='mm')
    for i, t in enumerate(('5', '4', '3', '2', '1', 'B1')):
        x, y = 70 + i % 2 * 116, 606 + i // 2 * 122
        d.ellipse([x - 49, y - 49, x + 49, y + 49], fill=(0, 107, 104), outline=(198, 220, 29), width=5)
        d.text((x, y), t, font=font(46), fill='white', anchor='mm')
    # direktori lantai 2
    x, y = 270, 490
    d.rectangle([x, y, x + 319, y + 419], fill=(0, 72, 72))
    d.text((x + 18, y + 34), 'Lantai 2', font=font(38), fill='white', anchor='lm')
    for i, (a, b, ada) in enumerate((('Kamar bersalin', 'Sayap timur', 1), ('NICU', 'Sayap timur', 1), ('ICU, HCU, PICU', 'Sayap barat', 1), ('Kamar operasi', 'Sayap barat', 1))):
        yy = y + 70 + i * 86
        d.rounded_rectangle([x + 12, yy, x + 307, yy + 76], 10, fill=(198, 220, 29) if ada else (0, 98, 96))
        w = (10, 50, 50) if ada else (214, 230, 228)
        d.text((x + 26, yy + 34), a, font=font(27), fill=w, anchor='ls')
        d.text((x + 26, yy + 62), b, font=font(22, 'SemiBold'), fill=w, anchor='ls')
    # kartu modul GENESIS
    x, y = 600, 490
    d.rectangle([x, y, x + 254, y + 254], fill=(0, 72, 72))
    d.rectangle([x + 8, y + 8, x + 246, y + 142], fill=(226, 242, 240))
    g = Image.open('img/m-genesis.png').convert('RGBA')
    g.thumbnail((230, 128), Image.LANCZOS)
    A.paste(g, (x + 127 - g.width // 2, y + 75 - g.height // 2), g)
    for j, t in enumerate(('AVATAR', 'GENESIS')):
        d.text((x + 12, y + 170 + j * 28), t, font=font(26), fill='white', anchor='ls')
    d.rounded_rectangle([x + 10, y + 208, x + 244, y + 246], 19, fill=(198, 220, 29))
    d.text((x + 127, y + 227), 'Buka modul', font=font(22), fill=(10, 50, 50), anchor='mm')
    # layar CTG: denyut jantung janin di atas, kontraksi di bawah
    x, y = 600, 760
    d.rectangle([x, y, x + 330, y + 160], fill=(253, 246, 240))
    for i in range(1, 17):
        d.line([(x + i * 20, y), (x + i * 20, y + 160)], fill=(244, 214, 200))
    for i in range(1, 8):
        d.line([(x, y + i * 20), (x + 330, y + i * 20)], fill=(244, 214, 200))
    d.line([(x + i, y + 46 + 5 * math.sin(i * .55) + 3 * math.sin(i * 1.7) - 16 * max(0, math.sin(i * .045)) ** 6) for i in range(0, 331, 2)], fill=(20, 60, 110), width=3)
    d.line([(x + i, y + 138 - 44 * max(0, math.sin(i * .04)) ** 4) for i in range(0, 331, 2)], fill=(160, 40, 70), width=3)
    d.text((x + 322, y + 66), '142', font=font(26), fill=(20, 60, 110), anchor='rt')
    # penunjuk lantai di atas pintu
    for i in range(6):
        d.rectangle([i * 170, 930, i * 170 + 160, 994], fill=(14, 26, 28))
        d.text((i * 170 + 80, 962), f'Lantai {i + 1}' if i < 5 else 'Basement', font=font(34 if i < 5 else 29), fill=(198, 220, 29), anchor='mm')
    A.save(OUT + 'tanda-lift.webp', quality=88, method=6)


def tanda_kritis():
    """Pelat ICU, HCU, PICU, kartu modul Pengkajian awal, layar ventilator dan monitor sentral, serta gambar dinding PICU."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    teal, biru, hijau, jingga = (0, 92, 90), (30, 74, 128), (24, 98, 84), (176, 84, 22)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    P = [('ICU', 'Perawatan intensif dewasa', biru), ('HCU', 'Perawatan intermediat', hijau), ('PICU', 'Perawatan intensif anak', jingga),
         ('ICU, HCU, dan PICU', 'Silakan masuk', teal), ('Kamar operasi', 'Silakan masuk', hijau), ('Cuci tangan', 'Sebelum dan sesudah merawat', biru)]
    for i, (a, b, w) in enumerate(P):
        x, y = i % 3 * 341, i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.text((x + 18, y + 56), a, font=muat(a, 42, 304), fill='white', anchor='ls')
        d.text((x + 18, y + 96), b, font=muat(b, 28, 304, 'SemiBold'), fill='white', anchor='ls')
    # kartu modul Pengkajian awal
    x, y = 0, 370
    d.rectangle([x, y, x + 254, y + 254], fill=(0, 72, 72))
    d.rectangle([x + 8, y + 8, x + 246, y + 142], fill=(226, 242, 240))
    for i, (h, w) in enumerate(zip('ABCDE', ((194, 59, 59), (217, 120, 40), (47, 98, 168), (92, 62, 142), (63, 143, 74)))):
        d.rounded_rectangle([x + 16 + i * 45, y + 50, x + 57 + i * 45, y + 100], 9, fill=w)
        d.text((x + 37 + i * 45, y + 75), h, font=font(32), fill='white', anchor='mm')
    for j, t in enumerate(('Pengkajian awal', 'A sampai E')):
        d.text((x + 12, y + 170 + j * 28), t, font=font(26), fill='white', anchor='ls')
    d.rounded_rectangle([x + 10, y + 208, x + 244, y + 246], 19, fill=(198, 220, 29))
    d.text((x + 127, y + 227), 'Buka modul', font=font(22), fill=(10, 50, 50), anchor='mm')
    # layar ventilator: tekanan, aliran, volume
    x, y = 270, 370
    d.rectangle([x, y, x + 319, y + 239], fill=(10, 20, 28))
    for j, (w, n) in enumerate((((240, 200, 60), 'Paw'), ((90, 200, 240), 'Flow'), ((120, 220, 130), 'Vol'))):
        y0 = y + (66, 134, 222)[j]
        d.line([(x + 8, y0), (x + 216, y0)], fill=(50, 66, 76))
        L = []
        for i in range(0, 208, 2):
            f = i % 70 / 70
            tarik = f < .38
            if j == 0:
                v = 8 + 40 * (min(1, f * 9) if tarik else math.exp(-(f - .38) * 22))
            elif j == 1:
                v = 34 - 40 * f if tarik else -30 * math.exp(-(f - .38) * 9)
            else:
                v = 48 * (min(1, f / .36) if tarik else math.exp(-(f - .38) * 8))
            L.append((x + 8 + i, y0 - v))
        d.line(L, fill=w, width=3)
        d.text((x + 12, y0 - 62), n, font=font(16), fill=w)
    for j, (a, b, w) in enumerate((('PEEP', '5', (240, 200, 60)), ('RR', '16', (90, 200, 240)), ('VT', '420', (120, 220, 130)), ('FiO2', '40', (240, 240, 240)))):
        d.rounded_rectangle([x + 224, y + 6 + j * 58, x + 313, y + 58 + j * 58], 7, fill=(26, 42, 52))
        d.text((x + 230, y + 20 + j * 58), a, font=font(14), fill=(170, 190, 196), anchor='lm')
        d.text((x + 306, y + 41 + j * 58), b, font=font(28), fill=w, anchor='rm')
    # monitor sentral: delapan tempat tidur
    x, y = 600, 370
    d.rectangle([x, y, x + 419, y + 239], fill=(8, 16, 22))
    for i in range(8):
        a, b = x + 6 + i % 2 * 208, y + 6 + i // 2 * 58
        d.rectangle([a, b, a + 200, b + 52], fill=(16, 30, 38))
        d.text((a + 6, b + 12), f'TT {i + 1}', font=font(14), fill=(198, 220, 29), anchor='lm')
        for w, yy, h in (((110, 230, 130), b + 30, 14), ((90, 200, 240), b + 44, 7)):
            d.line([(a + 6 + q, yy - h * max(0, math.sin((q + i * 9) * .21)) ** (14 if h == 14 else 2)) for q in range(0, 130)], fill=w, width=2)
        d.text((a + 194, b + 16), str(72 + i * 5 % 23), font=font(22), fill=(110, 230, 130), anchor='rm')
        d.text((a + 194, b + 40), str(96 + i % 4), font=font(18), fill=(90, 200, 240), anchor='rm')
    # gambar dinding PICU: bukit, pohon, matahari, balon udara
    G = Image.new('RGB', (2048, 400), (198, 230, 240))
    g = ImageDraw.Draw(G)
    g.ellipse([1700, 40, 1840, 180], fill=(250, 208, 92))
    for a, b in ((180, 70), (760, 50), (1330, 90)):
        for q, r in ((0, 34), (44, 46), (92, 36)):
            g.ellipse([a + q - r, b - r, a + q + r, b + r], fill=(246, 251, 252))
    for f, k, t, u in (((150, 206, 176), .0031, 250, 46), ((104, 180, 138), .0047, 300, 36), ((62, 146, 108), .0068, 346, 22)):
        g.polygon([(0, 400)] + [(i, t - u * math.sin(i * k + t)) for i in range(0, 2049, 8)] + [(2048, 400)], fill=f)
    for i, a in enumerate(range(90, 2048, 210)):
        b = 330 + i % 3 * 14
        g.rectangle([a - 7, b - 60, a + 7, b + 30], fill=(140, 96, 62))
        for q, r in ((-30, 30), (30, 30), (0, 42)):
            g.ellipse([a + q - r, b - 90 - r, a + q + r, b - 90 + r], fill=((44, 120, 84), (84, 160, 88), (230, 150, 70))[i % 3])
    for a, b, f in ((420, 120, (224, 96, 72)), (1030, 96, (92, 110, 190)), (1540, 140, (236, 170, 60))):
        g.ellipse([a - 60, b - 70, a + 60, b + 60], fill=f)
        g.ellipse([a - 24, b - 70, a + 24, b + 60], fill=(252, 244, 228))
        for s in (-1, 1):
            g.line([(a + s * 34, b + 50), (a + s * 14, b + 92)], fill=(110, 90, 70), width=4)
        g.rounded_rectangle([a - 18, b + 90, a + 18, b + 118], 6, fill=(150, 100, 62))
    A.paste(G.resize((1024, 200), Image.LANCZOS), (0, 640))
    A.save(OUT + 'tanda-kritis.webp', quality=88, method=6)


def tanda_bedah():
    """Pelat kamar operasi, papan keselamatan bedah, batas zona bersih, dan layar laparoskopi."""
    A = Image.new('RGB', (1024, 1024), (24, 98, 84))
    d = ImageDraw.Draw(A)
    hijau, biru, ungu, merah = (24, 98, 84), (30, 74, 128), (92, 62, 142), (168, 40, 40)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    P = [('Kamar operasi 1', 'Bedah umum', hijau), ('Kamar operasi 2', 'Bedah laparoskopi', hijau), ('Ruang pulih', 'Pemantauan setelah operasi', biru),
         ('Cuci bedah', 'Sebelum masuk kamar operasi', biru), ('Ruang ganti', 'Baju, topi, dan alas kaki', ungu), ('Zona bersih', 'Kenakan pakaian bedah', merah)]
    for i, (a, b, w) in enumerate(P):
        x, y = i % 3 * 341, i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.text((x + 18, y + 56), a, font=muat(a, 42, 304), fill='white', anchor='ls')
        d.text((x + 18, y + 96), b, font=muat(b, 28, 304, 'SemiBold'), fill='white', anchor='ls')
    # papan keselamatan bedah: tiga tahap
    x, y, w, h = 0, 250, 1024, 440
    d.rectangle([x, y, x + w, y + h], fill=(246, 248, 246))
    d.rectangle([x, y, x + w, y + 70], fill=(0, 92, 90))
    d.text((x + 24, y + 36), 'Keselamatan bedah: tiga tahap pemeriksaan', font=font(38), fill='white', anchor='lm')
    T = [('Sign in', 'Sebelum pembiusan', biru, ('Identitas pasien', 'Lokasi dan prosedur', 'Persetujuan tindakan', 'Riwayat alergi')),
         ('Time out', 'Sebelum sayatan', (176, 84, 22), ('Tim saling mengenal', 'Pasien dan lokasi benar', 'Antibiotik pencegahan', 'Risiko perdarahan')),
         ('Sign out', 'Sebelum pasien keluar', (24, 98, 84), ('Nama tindakan', 'Jumlah alat dan kasa', 'Label spesimen', 'Rencana pemulihan'))]
    for i, (a, b, f, L) in enumerate(T):
        q = x + 16 + i * 336
        d.rounded_rectangle([q, y + 86, q + 320, y + 424], 14, fill=(255, 255, 255), outline=f, width=4)
        d.rounded_rectangle([q, y + 86, q + 320, y + 180], 14, fill=f)
        d.text((q + 18, y + 126), a, font=font(38), fill='white', anchor='ls')
        d.text((q + 18, y + 164), b, font=font(25, 'SemiBold'), fill='white', anchor='ls')
        for j, t in enumerate(L):
            r = y + 214 + j * 54
            d.rectangle([q + 18, r - 12, q + 42, r + 12], outline=f, width=4)
            d.line([(q + 22, r), (q + 29, r + 7), (q + 39, r - 8)], fill=f, width=4)
            d.text((q + 54, r), t, font=muat(t, 25, 254, 'SemiBold'), fill=(30, 44, 48), anchor='lm')
    # layar laparoskopi: pandangan bulat dan dua alat
    x, y = 0, 704
    G = Image.new('RGB', (840, 600), (6, 8, 10))
    g = ImageDraw.Draw(G)
    for r in range(280, 0, -4):
        k = 1 - (r / 280) ** 2
        g.ellipse([420 - r, 300 - r, 420 + r, 300 + r], fill=(int(120 + 110 * k), int(44 + 86 * k), int(44 + 70 * k)))
    for a, b, r, f in ((330, 370, 92, (196, 104, 78)), (480, 400, 110, (214, 128, 92)), (420, 230, 80, (226, 150, 116))):
        g.ellipse([a - r, b - r * .7, a + r, b + r * .7], fill=f)
        g.ellipse([a - r * .5, b - r * .5, a - r * .1, b - r * .3], fill=(246, 206, 186))
    for a, b, s in ((170, 150, 1), (676, 140, -1)):
        g.line([(a, b), (420 - s * 40, 290)], fill=(166, 176, 182), width=20)
        g.line([(420 - s * 46, 284), (420 - s * 12, 296)], fill=(220, 226, 230), width=9)
        g.line([(420 - s * 46, 290), (420 - s * 18, 320)], fill=(220, 226, 230), width=9)
    A.paste(G.resize((420, 300), Image.LANCZOS), (x, y))
    A.save(OUT + 'tanda-bedah.webp', quality=88, method=6)


def tanda_basement():
    """Pelat basement, label bak IPAL dan wadah limbah, layar IPAL, Isi Piringku, kartu Sanitation Explorer, petunjuk arah, dan suhu aman makanan."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    teal, biru, hijau, jingga, abu, cokelat = (0, 92, 90), (30, 74, 128), (46, 112, 54), (176, 84, 22), (84, 96, 100), (112, 72, 40)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    P = [('Instalasi gizi', 'Silakan masuk', hijau), ('Sanitasi dan IPAL', 'Silakan masuk', biru), ('Dapur produksi', 'Persiapan, masak, pemorsian', hijau),
         ('Gudang bahan', 'Bahan kering dan dingin', cokelat), ('Ahli gizi', 'Konsultasi dan rencana diet', hijau), ('Cuci alat makan', 'Dari kotor ke bersih', biru),
         ('IPAL', 'Pengolahan air limbah', biru), ('Limbah medis', 'Pemilahan dan penyimpanan', jingga), ('Kesehatan lingkungan', 'Pemantauan air dan udara', teal),
         ('CSSD dan laundry', 'Belum tersedia', abu), ('Logistik dan IPSRS', 'Belum tersedia', abu), ('Lobi lift', 'Basement', teal)]
    for i, (a, b, w) in enumerate(P):
        x, y = i % 3 * 341, i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.text((x + 18, y + 56), a, font=muat(a, 42, 304), fill='white', anchor='ls')
        d.text((x + 18, y + 96), b, font=muat(b, 28, 304, 'SemiBold'), fill='white', anchor='ls')
    # label bak IPAL, lalu label wadah limbah medis
    for i, t in enumerate(('1  Pengumpul', '2  Ekualisasi', '3  Aerasi', '4  Pengendapan', '5  Disinfeksi')):
        d.rectangle([i * 204, 484, i * 204 + 200, 543], fill=(20, 44, 70))
        d.text((i * 204 + 100, 514), t, font=muat(t, 27, 184), fill='white', anchor='mm')
    for i, (t, w, f) in enumerate((('Infeksius', (240, 200, 40), (40, 34, 10)), ('Sitotoksik', (112, 62, 150), 'white'), ('Kimia dan farmasi', (128, 82, 48), 'white'), ('Radioaktif', (190, 40, 40), 'white'), ('Umum', (36, 40, 42), 'white'))):
        d.rectangle([i * 204, 548, i * 204 + 200, 607], fill=w)
        d.text((i * 204 + 100, 578), t, font=muat(t, 27, 184), fill=f, anchor='mm')
    # layar panel IPAL: alur dan angka pemantauan
    x, y = 0, 612
    d.rectangle([x, y, x + 399, y + 259], fill=(10, 26, 34))
    d.text((x + 14, y + 22), 'Pemantauan IPAL', font=font(24), fill=(198, 220, 29), anchor='lm')
    for i, w in enumerate(((120, 100, 70), (110, 116, 84), (86, 132, 110), (70, 144, 140), (70, 160, 200))):
        q = x + 14 + i * 76
        d.rectangle([q, y + 52, q + 60, y + 108], outline=(150, 176, 184), width=3)
        d.rectangle([q + 3, y + 66 + i % 2 * 4, q + 57, y + 105], fill=w)
        d.text((q + 30, y + 88), str(i + 1), font=font(22), fill='white', anchor='mm')
        if i < 4:
            d.line([(q + 62, y + 80), (q + 74, y + 80)], fill=(198, 220, 29), width=5)
    for i, (a, b) in enumerate((('pH', '7,2'), ('Oksigen larut', '3,4 mg/L'), ('Sisa klorin', '0,5 mg/L'), ('Debit', '6 m³/jam'))):
        q, r = x + 14 + i % 2 * 190, y + 122 + i // 2 * 68
        d.rounded_rectangle([q, r, q + 180, r + 60], 8, fill=(22, 46, 56))
        d.text((q + 10, r + 17), a, font=font(17, 'SemiBold'), fill=(170, 200, 206), anchor='lm')
        d.text((q + 10, r + 42), b, font=font(25), fill=(120, 230, 150), anchor='lm')
    # Isi Piringku
    x, y = 410, 612
    G = Image.new('RGB', (520, 520), (238, 246, 240))
    g = ImageDraw.Draw(G)
    g.ellipse([30, 80, 490, 540 - 40], fill=(255, 255, 255), outline=(190, 206, 200), width=6)
    K = [52, 102, 468, 478]
    for a, b, w in ((-90, 30, (96, 166, 76)), (30, 90, (230, 120, 60)), (90, 150, (190, 84, 70)), (150, 270, (232, 196, 104))):
        g.pieslice(K, a, b, fill=w, outline=(255, 255, 255), width=6)
    for t, a, b in (('Sayur', 350, 210), ('Buah', 312, 400), ('Lauk', 208, 400), ('Makanan', 166, 196), ('pokok', 166, 228)):
        g.text((a, b), t, font=font(32), fill='white' if t in ('Sayur', 'Buah', 'Lauk') else (70, 50, 10), anchor='mm')
    g.text((260, 40), 'Isi Piringku', font=font(48), fill=(0, 92, 90), anchor='mm')
    A.paste(G.resize((260, 260), Image.LANCZOS), (x, y))
    # kartu Sanitation Explorer
    x, y = 680, 612
    d.rectangle([x, y, x + 254, y + 254], fill=(0, 72, 72))
    d.rectangle([x + 8, y + 8, x + 246, y + 142], fill=(226, 242, 240))
    g = Image.open('img/m-sanitasi.png').convert('RGBA')
    g.thumbnail((230, 128), Image.LANCZOS)
    A.paste(g, (x + 127 - g.width // 2, y + 75 - g.height // 2), g)
    for j, t in enumerate(('Sanitation', 'Explorer')):
        d.text((x + 12, y + 170 + j * 28), t, font=font(26), fill='white', anchor='ls')
    d.rounded_rectangle([x + 10, y + 208, x + 244, y + 246], 19, fill=(198, 220, 29))
    d.text((x + 127, y + 227), 'Buka modul', font=font(22), fill=(10, 50, 50), anchor='mm')
    # petunjuk arah di lobi: pengunjung membelakangi lift
    x, y = 0, 878
    d.rectangle([x, y, x + 499, y + 145], fill=(0, 72, 72))
    for j, (t, s, w) in enumerate((('Instalasi gizi', -1, hijau), ('Sanitasi dan IPAL', 1, biru))):
        r = y + 10 + j * 64
        d.rounded_rectangle([x + 12, r, x + 488, r + 58], 8, fill=w)
        a = x + 44 if s < 0 else x + 456
        d.line([(a - 14, r + 29), (a + 14, r + 29)], fill='white', width=7)
        d.line([(a, r + 15), (a + s * 15, r + 29), (a, r + 43)], fill='white', width=7)
        d.text((x + 78, r + 29) if s < 0 else (x + 422, r + 29), t, font=font(34), fill='white', anchor='lm' if s < 0 else 'rm')
    # suhu aman makanan
    x, y = 510, 878
    d.rectangle([x, y, x + 513, y + 145], fill=(250, 250, 246))
    d.text((x + 14, y + 22), 'Suhu aman makanan', font=font(27), fill=(0, 92, 90), anchor='lm')
    for j, (a, b, w) in enumerate((('Dingin', 'di bawah 5 °C', (47, 110, 178)), ('Bahaya', '5 sampai 60 °C', (194, 59, 59)), ('Panas', 'di atas 60 °C', (217, 120, 40)))):
        q = x + 10 + j * 167
        d.rounded_rectangle([q, y + 44, q + 160, y + 134], 10, fill=w)
        d.text((q + 80, y + 74), a, font=font(29), fill='white', anchor='mm')
        d.text((q + 80, y + 108), b, font=font(20, 'SemiBold'), fill='white', anchor='mm')
    A.save(OUT + 'tanda-basement.webp', quality=88, method=6)


def tanda_akademik():
    """Pelat lantai 5, pelat enam stasiun OSCE, layar waktu, aturan OSCE, layar kamera, langkah RJP, dan petunjuk arah."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    teal, biru, hijau, jingga = (0, 92, 90), (30, 74, 128), (46, 112, 54), (176, 84, 22)
    lime = (198, 220, 29)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    P = [('Skill lab', 'Silakan masuk', teal), ('Stasiun OSCE', 'Silakan masuk', biru), ('Alat simulasi', 'Penyimpanan manekin', teal),
         ('Pengarahan OSCE', 'Ruang tunggu peserta', biru), ('Ruang pantau', 'Khusus penguji', jingga), ('Virtual classroom', 'Kelas dengan headset VR', teal),
         ('Debriefing', 'Refleksi setelah latihan', jingga), ('IPE Center', 'Belajar antarjurusan', biru), ('Galeri anatomi', 'Model organ 3D', hijau),
         ('Lobi lift', 'Lantai 5', teal), ('Lengan infus', 'Meja latihan 1', teal), ('Jalan napas', 'Meja latihan 2', teal)]
    S = [('Keperawatan', 'Tanda vital', (30, 88, 150)), ('Kebidanan', 'Pemeriksaan kehamilan', (150, 48, 92)), ('Kesehatan gigi', 'Pemeriksaan gigi', (0, 104, 110)),
         ('Lab medis', 'Darah dan mikroskop', (92, 62, 142)), ('Gizi', 'Ukur tubuh, konseling', (46, 112, 54)), ('Kesling', 'Uji air dan cahaya', (138, 78, 18))]
    for i, (a, b, w) in enumerate(P):
        x, y = i % 3 * 341, i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.text((x + 18, y + 56), a, font=muat(a, 42, 304), fill='white', anchor='ls')
        d.text((x + 18, y + 96), b, font=muat(b, 28, 304, 'SemiBold'), fill='white', anchor='ls')
    for i, (a, b, w) in enumerate(S):
        x, y = i % 3 * 341, 480 + i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.ellipse([x + 12, y + 17, x + 96, y + 101], fill='white')
        d.text((x + 54, y + 59), str(i + 1), font=font(58), fill=w, anchor='mm')
        d.text((x + 110, y + 56), a, font=muat(a, 36, 220), fill='white', anchor='ls')
        d.text((x + 110, y + 92), b, font=muat(b, 24, 220, 'SemiBold'), fill='white', anchor='ls')
    # layar waktu stasiun
    x, y = 0, 724
    d.rectangle([x, y, x + 219, y + 109], fill=(12, 22, 26))
    d.text((x + 110, y + 24), 'Sisa waktu', font=font(22, 'SemiBold'), fill=(190, 226, 222), anchor='mm')
    d.text((x + 110, y + 70), '08:00', font=font(58), fill=lime, anchor='mm')
    # layar aturan
    x, y = 224, 724
    d.rectangle([x, y, x + 359, y + 219], fill=(0, 72, 72))
    d.text((x + 18, y + 30), 'Alur ujian OSCE', font=font(31), fill=lime, anchor='lm')
    for j, t in enumerate(('Baca soal di depan pintu', 'Masuk saat bel berbunyi', 'Kerjakan tugas di stasiun', 'Pindah saat bel berikutnya')):
        q = y + 72 + j * 38
        d.ellipse([x + 16, q - 15, x + 46, q + 15], fill='white')
        d.text((x + 31, q), str(j + 1), font=font(22), fill=teal, anchor='mm')
        d.text((x + 58, q), t, font=muat(t, 25, 290, 'SemiBold'), fill='white', anchor='lm')
    # layar kamera keenam stasiun
    x, y = 588, 724
    d.rectangle([x, y, x + 435, y + 219], fill=(10, 20, 24))
    for i, (a, b, w) in enumerate(S):
        q, r = x + 6 + i % 3 * 144, y + 6 + i // 3 * 106
        d.rectangle([q, r, q + 137, r + 100], fill=(206, 200, 186))
        d.rectangle([q, r + 62, q + 137, r + 100], fill=(150, 150, 142))
        d.rectangle([q + 30, r + 48, q + 106, r + 72], fill=w)
        d.ellipse([q + 14, r + 34, q + 30, r + 50], fill=(80, 60, 50))
        d.rectangle([q + 12, r + 50, q + 32, r + 82], fill=(240, 240, 236))
        d.rectangle([q, r, q + 137, r + 20], fill=(10, 20, 24))
        d.text((q + 6, r + 10), f'{i + 1} {a}', font=muat(f'{i + 1} {a}', 16, 112), fill='white', anchor='lm')
        d.ellipse([q + 122, r + 5, q + 132, r + 15], fill=(230, 50, 50))
    # langkah RJP dewasa, sama dengan modul BHD
    x, y = 588, 948
    d.rectangle([x, y, x + 435, y + 75], fill=(158, 34, 38))
    d.text((x + 14, y + 22), 'RJP dewasa', font=font(25), fill='white', anchor='lm')
    t = '30 : 2  ·  5 sampai 6 cm  ·  100 sampai 120 per menit'
    d.text((x + 14, y + 54), t, font=muat(t, 24, 408, 'SemiBold'), fill='white', anchor='lm')
    # petunjuk arah: pengunjung membelakangi lift
    x, y = 0, 948
    d.rectangle([x, y, x + 583, y + 75], fill=(0, 72, 72))
    for j, (t, s, w) in enumerate((('Skill lab', -1, teal), ('Stasiun OSCE', 1, biru))):
        q = x + 6 + j * 288
        d.rounded_rectangle([q, y + 6, q + 283, y + 69], 8, fill=w)
        a = q + 34 if s < 0 else q + 249
        d.line([(a - 14, y + 38), (a + 14, y + 38)], fill='white', width=7)
        d.line([(a, y + 24), (a + s * 15, y + 38), (a, y + 52)], fill='white', width=7)
        d.text((q + 66, y + 38) if s < 0 else (q + 216, y + 38), t, font=font(31), fill='white', anchor='lm' if s < 0 else 'rm')
    A.save(OUT + 'tanda-akademik.webp', quality=88, method=6)


def tanda_kelas():
    """Kartu modul, layar kelas, layar debriefing, kasus IPE, kartu peran enam jurusan, dan pelat galeri anatomi."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    lime, tua = (198, 220, 29), (0, 72, 72)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    for i, (f, a, b) in enumerate((('journey', 'AVATAR', 'Human Journey'), ('bankdata', 'Bank data', 'model 3D'), ('', 'Dasbor dosen', 'Pimpin kelas VR'))):
        x, y = i * 256, 0
        d.rectangle([x, y, x + 254, y + 254], fill=tua)
        d.rectangle([x + 8, y + 8, x + 246, y + 142], fill=(226, 242, 240))
        if f:
            g = Image.open(f'img/m-{f}.png').convert('RGBA')
            g.thumbnail((230, 128), Image.LANCZOS)
            A.paste(g, (x + 127 - g.width // 2, y + 75 - g.height // 2), g)
        else:
            d.rounded_rectangle([x + 58, y + 26, x + 196, y + 108], 8, fill=(20, 60, 64))
            d.text((x + 127, y + 67), 'KODE', font=font(34), fill=lime, anchor='mm')
            d.rectangle([x + 119, y + 108, x + 135, y + 124], fill=(20, 60, 64))
            d.rectangle([x + 92, y + 122, x + 162, y + 129], fill=(20, 60, 64))
        for j, t in enumerate((a, b)):
            d.text((x + 12, y + 170 + j * 28), t, font=muat(t, 26, 230), fill='white', anchor='ls')
        d.rounded_rectangle([x + 10, y + 208, x + 244, y + 246], 19, fill=lime)
        d.text((x + 127, y + 227), 'Buka modul', font=font(22), fill=(10, 50, 50), anchor='mm')

    def daftar(x, y, w, judul, isi, warna):
        d.rectangle([x, y, x + w - 1, y + 291], fill=(247, 249, 246))
        d.rectangle([x, y, x + w - 1, y + 57], fill=warna)
        d.text((x + 20, y + 29), judul, font=muat(judul, 33, w - 40), fill='white', anchor='lm')
        for j, (a, b) in enumerate(isi):
            q = y + 98 + j * 76
            d.ellipse([x + 18, q - 25, x + 68, q + 25], fill=warna)
            d.text((x + 43, q), str(j + 1), font=font(30), fill='white', anchor='mm')
            d.text((x + 84, q - 13), a, font=font(26), fill=(16, 50, 52), anchor='lm')
            d.text((x + 84, q + 16), b, font=muat(b, 22, w - 100, 'SemiBold'), fill=(70, 88, 90), anchor='lm')

    daftar(0, 260, 520, 'Masuk kelas VR bersama', (('Pakai headset atau buka laptop', 'Buka salah satu modul AVATAR'), ('Pilih Ruang Bersama', 'Lalu tekan Gabung'), ('Masukkan kode dari dosen', 'Semua peserta melihat model yang sama')), (0, 92, 90))
    daftar(524, 260, 500, 'Tiga langkah debriefing', (('Reaksi', 'Apa yang Anda rasakan tadi?'), ('Analisis', 'Apa yang sudah baik, dan apa yang belum?'), ('Rangkuman', 'Apa yang akan Anda lakukan lain kali?')), (176, 84, 22))
    # contoh kasus IPE
    S = [('Keperawatan', 'Memantau tanda vital', (30, 88, 150)), ('Kebidanan', 'Memeriksa kehamilan', (150, 48, 92)), ('Kesehatan gigi', 'Memeriksa gigi dan gusi', (0, 104, 110)),
         ('Lab medis', 'Memeriksa ulang kadar Hb', (92, 62, 142)), ('Gizi', 'Menyusun rencana makan', (46, 112, 54)), ('Kesling', 'Menilai air dan sanitasi rumah', (138, 78, 18))]
    x, y = 0, 556
    d.rectangle([x, y, x + 519, y + 291], fill=(247, 249, 246))
    d.rectangle([x, y, x + 519, y + 84], fill=(30, 74, 128))
    d.text((x + 20, y + 28), 'Satu pasien, enam peran', font=font(32), fill='white', anchor='lm')
    d.text((x + 20, y + 62), 'Contoh kasus: ibu hamil 32 minggu dengan kadar Hb rendah', font=muat('Contoh kasus: ibu hamil 32 minggu dengan kadar Hb rendah', 22, 480, 'SemiBold'), fill=(214, 228, 244), anchor='lm')
    for i, (a, b, w) in enumerate(S):
        q, r = x + 10 + i % 2 * 252, y + 94 + i // 2 * 65
        d.rounded_rectangle([q, r, q + 246, r + 58], 8, fill=w)
        d.text((q + 12, r + 19), a, font=font(23), fill='white', anchor='lm')
        d.text((q + 12, r + 42), b, font=muat(b, 18, 224, 'SemiBold'), fill='white', anchor='lm')
    # kartu peran di meja
    for i, (a, b, w) in enumerate(S):
        q, r = 524 + i % 3 * 167, 556 + i // 3 * 97
        d.rectangle([q, r, q + 163, r + 93], fill=w)
        d.text((q + 82, r + 47), a, font=muat(a, 28, 146), fill='white', anchor='mm')
    # pelat organ dan sumber model
    for i, t in enumerate(('Jantung', 'Paru dan diafragma', 'Sistem digesti', 'Ginjal', 'Otak')):
        q, r = 524 + i % 2 * 252, 752 + i // 2 * 66
        d.rectangle([q, r, q + 247, r + 61], fill=(20, 52, 56))
        d.text((q + 124, r + 31), t, font=muat(t, 32, 226), fill='white', anchor='mm')
    d.rectangle([0, 852, 519, 907], fill=(20, 52, 56))
    for j, t in enumerate(('Model: BodyParts3D © DBCLS, CC BY 4.0, disederhanakan', 'Pilih sebuah organ untuk membuka modulnya')):
        d.text((260, 868 + j * 24), t, font=muat(t, 20, 500, 'SemiBold'), fill='white', anchor='mm')
    A.save(OUT + 'tanda-kelas.webp', quality=88, method=6)


def tanda_ibuanak():
    """Pelat ruangan dan direktori lantai 3, serta empat poster edukasi ibu dan anak."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    teal, ungu, rosa, jingga, biru, hijau = (0, 92, 90), (92, 62, 142), (150, 48, 92), (176, 84, 22), (30, 88, 150), (46, 112, 54)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    P = [('Perawatan ibu', 'Silakan masuk', teal), ('Perawatan anak', 'Silakan masuk', teal), ('Nifas 1', 'Rawat gabung ibu dan bayi', rosa),
         ('Nifas 2', 'Rawat gabung ibu dan bayi', rosa), ('Perinatologi', 'Perawatan bayi baru lahir', ungu), ('Konseling', 'Menyusui, KB, dan gizi', hijau),
         ('Rawat inap anak', 'Empat tempat tidur', jingga), ('Kamar anak', 'Dua tempat tidur', jingga), ('Ruang bermain', 'Didampingi keluarga', hijau),
         ('Ruang tindakan anak', 'Pemeriksaan dan tindakan', biru), ('Pos bidan', 'Perawatan nifas', rosa), ('Pos perawat', 'Perawatan anak', biru),
         ('Lobi lift', 'Lantai 3', teal), ('Cuci tangan', 'Sebelum menyentuh bayi', ungu), ('Ruang menyusui', 'Ketuk pintu dulu', hijau)]
    for i, (a, b, w) in enumerate(P):
        x, y = i % 3 * 341, i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.text((x + 18, y + 56), a, font=muat(a, 42, 304), fill='white', anchor='ls')
        d.text((x + 18, y + 96), b, font=muat(b, 28, 304, 'SemiBold'), fill='white', anchor='ls')
    # direktori lantai 3
    x, y = 0, 604
    d.rectangle([x, y, x + 319, y + 419], fill=(0, 72, 72))
    d.text((x + 18, y + 34), 'Lantai 3', font=font(38), fill='white', anchor='lm')
    for i, (a, b) in enumerate((('Nifas, konseling', 'Sayap timur'), ('Perinatologi', 'Sayap timur'), ('Rawat inap anak', 'Sayap barat'), ('Ruang bermain', 'Sayap barat'))):
        yy = y + 70 + i * 86
        d.rounded_rectangle([x + 12, yy, x + 307, yy + 76], 10, fill=(198, 220, 29))
        d.text((x + 26, yy + 34), a, font=font(27), fill=(10, 50, 50), anchor='ls')
        d.text((x + 26, yy + 62), b, font=font(22, 'SemiBold'), fill=(10, 50, 50), anchor='ls')
    # poster edukasi
    S = [('Perlekatan yang baik', hijau, ('Mulut bayi terbuka lebar', 'Dagu menempel payudara', 'Bibir bawah terputar keluar', 'Ibu tidak merasa nyeri')),
         ('Bahaya pada bayi baru lahir', rosa, ('Tidak mau menyusu', 'Napas cepat atau sesak', 'Demam atau badan dingin', 'Kejang atau makin kuning')),
         ('KB setelah melahirkan', teal, ('AKDR dan implan', 'Pil atau suntik progestin', 'Kondom, MAL, dan steril', 'Pilih bersama bidan')),
         ('Cegah anak jatuh', jingga, ('Pagar tempat tidur terpasang', 'Roda tempat tidur terkunci', 'Lantai selalu kering', 'Anak selalu didampingi'))]
    for i, (t, w, isi) in enumerate(S):
        x, y = 328 + i % 2 * 348, 604 + i // 2 * 210
        d.rectangle([x, y, x + 343, y + 205], fill=(249, 250, 246))
        d.rectangle([x, y, x + 343, y + 45], fill=w)
        d.text((x + 14, y + 23), t, font=muat(t, 27, 316), fill='white', anchor='lm')
        for j, b in enumerate(isi):
            q = y + 66 + j * 38
            d.ellipse([x + 14, q - 9, x + 32, q + 9], fill=w)
            d.text((x + 44, q), b, font=muat(b, 23, 290, 'SemiBold'), fill=(24, 48, 50), anchor='lm')
    A.save(OUT + 'tanda-ibuanak.webp', quality=88, method=6)


def tanda_dewasa():
    """Pelat ruangan dan direktori lantai 4, serta poster APD, cegah jatuh, dan lima momen cuci tangan."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    teal, merah, jingga, biru, hijau = (0, 92, 90), (156, 40, 40), (150, 84, 22), (30, 74, 128), (24, 98, 84)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    P = [('Interna dan geriatri', 'Silakan masuk', teal), ('Bedah dan rehabilitasi', 'Silakan masuk', teal), ('Rawat inap interna', 'Penyakit dalam', biru),
         ('Geriatri', 'Perawatan lanjut usia', jingga), ('Rawat inap bedah', 'Perawatan setelah operasi', hijau), ('Isolasi', 'Lapor ke perawat dulu', merah),
         ('Rehabilitasi', 'Latihan gerak dan jalan', teal), ('Pos perawat', 'Interna dan geriatri', biru), ('Pos perawat', 'Bedah dan isolasi', hijau),
         ('Ruang antara', 'Pakai APD di sini', merah), ('Ruang isolasi', 'Tutup kembali pintunya', merah), ('Lobi lift', 'Lantai 4', teal),
         ('Tekanan negatif', 'Udara mengalir ke dalam', biru)]
    for i, (a, b, w) in enumerate(P):
        x, y = i % 3 * 341, i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.text((x + 18, y + 56), a, font=muat(a, 42, 304), fill='white', anchor='ls')
        d.text((x + 18, y + 96), b, font=muat(b, 28, 304, 'SemiBold'), fill='white', anchor='ls')
    # direktori lantai 4
    x, y = 0, 604
    d.rectangle([x, y, x + 319, y + 419], fill=(0, 72, 72))
    d.text((x + 18, y + 34), 'Lantai 4', font=font(38), fill='white', anchor='lm')
    for i, (a, b) in enumerate((('Interna, geriatri', 'Sayap timur'), ('Rawat inap bedah', 'Sayap barat'), ('Isolasi', 'Sayap barat'), ('Rehabilitasi', 'Sayap barat'))):
        yy = y + 70 + i * 86
        d.rounded_rectangle([x + 12, yy, x + 307, yy + 76], 10, fill=(198, 220, 29))
        d.text((x + 26, yy + 34), a, font=font(27), fill=(10, 50, 50), anchor='ls')
        d.text((x + 26, yy + 62), b, font=font(22, 'SemiBold'), fill=(10, 50, 50), anchor='ls')
    # poster edukasi: lima baris, bernomor bila berurutan
    S = [('Urutan memakai APD', biru, 1, ('Cuci tangan', 'Gaun pelindung', 'Masker atau respirator', 'Pelindung mata', 'Sarung tangan')),
         ('Urutan melepas APD', merah, 1, ('Sarung tangan', 'Pelindung mata', 'Gaun pelindung', 'Masker, setelah keluar ruangan', 'Cuci tangan')),
         ('Cegah lansia jatuh', jingga, 0, ('Lantai kering dan terang', 'Alas kaki tidak licin', 'Barang mudah dijangkau', 'Duduk dulu sebelum berdiri', 'Tekan bel jika perlu bantuan')),
         ('Lima momen cuci tangan', hijau, 1, ('Sebelum menyentuh pasien', 'Sebelum tindakan aseptik', 'Setelah terkena cairan tubuh', 'Setelah menyentuh pasien', 'Setelah menyentuh sekitar pasien'))]
    for i, (t, w, nomor, isi) in enumerate(S):
        x, y = 328 + i % 2 * 348, 604 + i // 2 * 210
        d.rectangle([x, y, x + 343, y + 205], fill=(249, 250, 246))
        d.rectangle([x, y, x + 343, y + 41], fill=w)
        d.text((x + 14, y + 21), t, font=muat(t, 27, 316), fill='white', anchor='lm')
        for j, b in enumerate(isi):
            q = y + 59 + j * 32
            d.ellipse([x + 12, q - 13, x + 38, q + 13] if nomor else [x + 16, q - 8, x + 32, q + 8], fill=w)
            if nomor:
                d.text((x + 25, q), str(j + 1), font=font(19), fill='white', anchor='mm')
            d.text((x + 48, q), b, font=muat(b, 22, 286, 'SemiBold'), fill=(24, 48, 50), anchor='lm')
    A.save(OUT + 'tanda-dewasa.webp', quality=88, method=6)


def tanda_dukungan():
    """Pelat ruangan CSSD, laundry, logistik, dan IPSRS, poster alur kerja, layar sterilisasi, tanda bahaya listrik, dan petunjuk arah lobi basement."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)
    teal, merah, jingga, biru, hijau, cokelat = (0, 92, 90), (156, 40, 40), (150, 84, 22), (30, 74, 128), (24, 98, 84), (112, 72, 40)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    P = [('CSSD dan laundry', 'Silakan masuk', teal), ('Logistik dan IPSRS', 'Silakan masuk', cokelat), ('Dekontaminasi', 'CSSD, alat kotor', merah),
         ('Pengemasan', 'CSSD, periksa dan kemas', biru), ('Gudang steril', 'CSSD, alat siap pakai', hijau), ('Linen kotor', 'Laundry, pilah dan timbang', merah),
         ('Ruang cuci', 'Laundry, cuci dan keringkan', biru), ('Linen bersih', 'Laundry, setrika dan simpan', hijau), ('Penerimaan barang', 'Logistik, periksa dan catat', jingga),
         ('Gudang logistik', 'Obat, alat, dan bahan', cokelat), ('Bengkel alat', 'IPSRS, perbaikan dan uji', teal), ('Panel listrik', 'IPSRS, khusus petugas', jingga)]
    for i, (a, b, w) in enumerate(P):
        x, y = i % 3 * 341, i // 3 * 120
        d.rectangle([x, y, x + 339, y + 118], fill=w)
        d.text((x + 18, y + 56), a, font=muat(a, 42, 304), fill='white', anchor='ls')
        d.text((x + 18, y + 96), b, font=muat(b, 28, 304, 'SemiBold'), fill='white', anchor='ls')
    # poster alur kerja, lima langkah bernomor
    S = [('Alur alat steril', biru, ('Bersihkan dan cuci', 'Keringkan dan periksa', 'Kemas dan beri indikator', 'Sterilkan dengan uap', 'Simpan kering dan tertutup')),
         ('Alur linen rumah sakit', hijau, ('Pisahkan linen infeksius', 'Timbang dan catat', 'Cuci dengan air panas', 'Keringkan dan setrika', 'Simpan di lemari bersih')),
         ('Barang masuk', cokelat, ('Cocokkan dengan pesanan', 'Periksa kemasan dan jumlah', 'Periksa tanggal kedaluwarsa', 'Catat di sistem gudang', 'Simpan sesuai jenisnya')),
         ('Sebelum alat dipakai lagi', teal, ('Bersihkan dan disinfeksi', 'Perbaiki kerusakan', 'Uji keamanan listrik', 'Kalibrasi hasil ukur', 'Tempel label layak pakai'))]
    for i, (t, w, isi) in enumerate(S):
        x, y = i % 2 * 348, 484 + i // 2 * 210
        d.rectangle([x, y, x + 343, y + 205], fill=(249, 250, 246))
        d.rectangle([x, y, x + 343, y + 41], fill=w)
        d.text((x + 14, y + 21), t, font=muat(t, 27, 316), fill='white', anchor='lm')
        for j, b in enumerate(isi):
            q = y + 59 + j * 32
            d.ellipse([x + 12, q - 13, x + 38, q + 13], fill=w)
            d.text((x + 25, q), str(j + 1), font=font(19), fill='white', anchor='mm')
            d.text((x + 48, q), b, font=muat(b, 22, 286, 'SemiBold'), fill=(24, 48, 50), anchor='lm')
    # layar mesin sterilisasi uap
    x, y = 700, 484
    d.rectangle([x, y, x + 319, y + 199], fill=(10, 26, 34))
    d.text((x + 14, y + 22), 'Sterilisasi uap', font=font(25), fill=(198, 220, 29), anchor='lm')
    for i, (a, b) in enumerate((('Suhu', '134 °C'), ('Tekanan', '2,1 bar'))):
        q = x + 14 + i * 150
        d.text((q, y + 52), a, font=font(18, 'SemiBold'), fill=(170, 200, 206), anchor='lm')
        d.text((q, y + 80), b, font=font(32), fill=(120, 230, 150), anchor='lm')
    K = [(0, 80), (30, 30), (45, 60), (62, 22), (78, 56), (120, 6), (205, 6), (235, 70), (290, 80)]
    d.line([(x + 14 + a, y + 108 + b) for a, b in K], fill=(240, 190, 70), width=4, joint='curve')
    d.line([(x + 14, y + 190), (x + 306, y + 190)], fill=(90, 120, 130), width=2)
    # tanda bahaya listrik
    x, y = 700, 690
    d.rectangle([x, y, x + 319, y + 99], fill=(244, 200, 30))
    d.polygon([(x + 50, y + 10), (x + 92, y + 86), (x + 8, y + 86)], fill=(30, 30, 30))
    d.polygon([(x + 50, y + 22), (x + 82, y + 80), (x + 18, y + 80)], fill=(244, 200, 30))
    d.polygon([(x + 56, y + 32), (x + 40, y + 56), (x + 50, y + 56), (x + 44, y + 77), (x + 62, y + 50), (x + 52, y + 50)], fill=(30, 30, 30))
    d.text((x + 106, y + 38), 'Bahaya listrik', font=muat('Bahaya listrik', 32, 200), fill=(30, 30, 30), anchor='lm')
    d.text((x + 106, y + 70), 'Khusus petugas', font=muat('Khusus petugas', 24, 200, 'SemiBold'), fill=(30, 30, 30), anchor='lm')
    # syarat ruang simpan steril
    x, y = 700, 796
    d.rectangle([x, y, x + 319, y + 99], fill=(249, 250, 246))
    d.text((x + 14, y + 20), 'Ruang simpan steril', font=font(24), fill=hijau, anchor='lm')
    for i, (a, b) in enumerate((('Suhu', '18–22 °C'), ('Kelembapan', '35–75%'))):
        q = x + 10 + i * 153
        d.rounded_rectangle([q, y + 38, q + 146, y + 93], 8, fill=hijau)
        d.text((q + 73, y + 52), a, font=font(17, 'SemiBold'), fill='white', anchor='mm')
        d.text((q + 73, y + 76), b, font=font(24), fill='white', anchor='mm')
    # petunjuk arah di lobi: pengunjung membelakangi lift, jadi sayap timur ada di kirinya
    x, y = 0, 904
    d.rectangle([x, y, x + 639, y + 119], fill=(0, 72, 72))
    for j, (t, s, w) in enumerate((('Instalasi gizi', -1, (46, 112, 54)), ('Sanitasi dan IPAL', 1, biru), ('CSSD dan laundry', -1, teal), ('Logistik dan IPSRS', 1, cokelat))):
        q, r = x + 6 + j % 2 * 316, y + 6 + j // 2 * 55
        d.rounded_rectangle([q, r, q + 311, r + 51], 8, fill=w)
        a = q + 32 if s < 0 else q + 279
        d.line([(a - 13, r + 26), (a + 13, r + 26)], fill='white', width=6)
        d.line([(a, r + 13), (a + s * 13, r + 26), (a, r + 39)], fill='white', width=6)
        d.text((q + 58, r + 26) if s < 0 else (q + 253, r + 26), t, font=muat(t, 28, 240), fill='white', anchor='lm' if s < 0 else 'rm')
    # label rak gudang
    for i, (t, w) in enumerate((('Obat', biru), ('APD', hijau), ('Kertas', jingga), ('Kebersihan', teal), ('Suku cadang', cokelat), ('Linen', merah))):
        x, y = 650 + i % 3 * 124, 904 + i // 3 * 60
        d.rectangle([x, y, x + 119, y + 55], fill=w)
        d.text((x + 60, y + 28), t, font=muat(t, 25, 106), fill='white', anchor='mm')
    A.save(OUT + 'tanda-dukungan.webp', quality=88, method=6)


def tanda_poli():
    """Papan modul tiap poli (gambar kartu milik proyek), pelat nama, dan layar antrean."""
    A = Image.new('RGB', (1024, 1024), (0, 92, 90))
    d = ImageDraw.Draw(A)

    def muat(teks, u, lebar, tebal='Bold'):
        while font(u, tebal).getlength(teks) > lebar:
            u -= 1
        return font(u, tebal)

    isi = [('jantung', 'Jantung', ''), ('sirkulasi', 'Peredaran darah', ''), ('tekanan', 'Tekanan darah', ''), ('respirasi', 'Respirasi', ''),
           ('napas', 'Mekanika napas', ''), ('digesti', 'Sistem digesti', ''), ('hepar', 'Hepar, empedu,', 'dan pankreas'), ('endokrin', 'Sistem endokrin', ''),
           ('genesis', 'AVATAR', 'GENESIS'), ('gigi', 'Perjalanan ke', 'dalam mulut'), ('absorpsi', 'Digesti dan', 'absorpsi')]
    for i, (f, a, b) in enumerate(isi):
        x, y = i % 4 * 256, i // 4 * 256
        d.rectangle([x, y, x + 254, y + 254], fill=(0, 72, 72))
        d.rectangle([x + 8, y + 8, x + 246, y + 142], fill=(226, 242, 240))
        g = Image.open(f'img/m-{f}.png').convert('RGBA')
        g.thumbnail((230, 128), Image.LANCZOS)
        A.paste(g, (x + 127 - g.width // 2, y + 75 - g.height // 2), g)
        for j, t in enumerate([a, b] if b else [a]):
            d.text((x + 12, y + (170 if b else 184) + j * 28), t, font=muat(t, 26, 230), fill='white', anchor='ls')
        d.rounded_rectangle([x + 10, y + 208, x + 244, y + 246], 19, fill=(198, 220, 29))
        d.text((x + 127, y + 227), 'Buka modul', font=font(22), fill=(10, 50, 50), anchor='mm')
    # layar antrean
    x, y = 768, 512
    d.rectangle([x, y, x + 255, y + 255], fill=(8, 34, 38))
    d.text((x + 128, y + 30), 'Nomor antrean', font=font(25), fill=(198, 220, 29), anchor='mm')
    for j, (a, b) in enumerate([('A012', 'Poli gigi'), ('B007', 'KIA dan KB'), ('C015', 'Poli jantung'), ('D004', 'Poli gizi')]):
        yy = y + 80 + j * 46
        d.text((x + 14, yy), a, font=font(30), fill='white', anchor='lm')
        d.text((x + 104, yy), b, font=font(21, 'SemiBold'), fill=(190, 226, 222), anchor='lm')
    # pelat nama
    P = [('Poli gigi', (0, 92, 90)), ('Poli KIA dan KB', (150, 48, 92)), ('Poli jantung', (158, 34, 38)), ('Poli paru', (30, 88, 150)),
         ('Penyakit dalam', (138, 78, 18)), ('Poli gizi', (46, 112, 54)), ('Pendaftaran', (0, 92, 90)), ('Pintu keluar', (0, 92, 90))]
    for i, (a, w) in enumerate(P):
        x, y = i % 4 * 256, 768 + i // 4 * 128
        d.rectangle([x, y, x + 254, y + 126], fill=w)
        d.text((x + 127, y + 63), a, font=muat(a, 46, 224), fill='white', anchor='mm')
    A.save(OUT + 'tanda-poli.webp', quality=88, method=6)


for f in (batu, kayu, jendela, tanah, langit, pita, tanda, tanda_dalam, tanda_igd, daun, tanda_poli, lantai_dalam, plafon, pantul_ruang, tanda_lab, tanda_farmasi, tanda_lift, tanda_kritis, tanda_bedah, tanda_basement, tanda_akademik, tanda_kelas, tanda_ibuanak, tanda_dewasa, tanda_dukungan):
    f()
