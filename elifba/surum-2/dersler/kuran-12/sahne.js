/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-15): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri. Diziler sağdan sola dizilir. İnsan figürü yoktur; kalem kendi başına yazar.

   Bir dizi: {a, b, m:[...], isik:[[olay, sıra]], isikP:[[olay, sıra, halka]], yesil, kalemsiz}
     m öğesi: "ب" (yalın yazı) veya {par:["ب‍","‍ب‍","‍ب"], ad:[...]} (halkaları bitişik, konum renginde zincir).
   Dönüşüm dizisi: {a, b, don:{tek:"ب", par:[baş, orta, son], kes:0.3, k:[olay1, olay2, olay3]}}
     a'da harf yalın yazılır; olay1'de kuyruğu kısalır, baştaki kılığına girer; olay2'de ortadaki, olay3'te
     sondaki halka kalemle eklenir. k öğesi "olay" veya ["olay", gecikme] olabilir.
   Harfler yazı tipiyle belirmez, kamış kalemle yazılır: yazı gizli bir tuvalde çizilir, mürekkebin omurgası
   çıkarılır, kalem o omurga boyunca yürürken yazı açılır (KalemKur). Zincire dokununca halkalar ayrılır.
   Durak açıkken levhadaki yazı çekilir, durağın harf satırı levhanın ortasına (okumaY) oturur. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-12","goster":[{"a":"ck1","b":"ck2","m":["سـ","شـ","صـ","ضـ","فـ","قـ","لـ"]},{"a":"ck2","b":"ck3","m":["ـس","ـش","ـص","ـض","ـف","ـق","ـل"]},{"a":"ck3","b":"cim0","m":[{"par":["ط‍","‍ط‍","‍ط"]},{"par":["ظ‍","‍ظ‍","‍ظ"]}]},{"a":"cim0","b":"cim4","don":{"tek":"ج","par":["ج‍","‍ج‍","‍ج"],"kes":0.4,"k":["cim1","cim2","cim3"]}},{"a":"cim4","b":"g_cimsec0","m":[{"par":["ج‍","‍ج‍","‍ج"]},{"par":["ح‍","‍ح‍","‍ح"]},{"par":["خ‍","‍خ‍","‍خ"]}]},{"a":"ayn0","b":"ayn4","don":{"tek":"ع","par":["ع‍","‍ع‍","‍ع"],"kes":0.4,"k":["ayn1","ayn2","ayn3"]}},{"a":"ayn4","b":"he0","m":[{"par":["ع‍","‍ع‍","‍ع"]},{"par":["غ‍","‍غ‍","‍غ"]}]},{"a":"he0","b":"g_nerede0","don":{"tek":"ه","par":["ه‍","‍ه‍","‍ه"],"k":["he1","he2","he3"]}},{"a":"kef0","b":"mim0","don":{"tek":"ك","par":["ك‍","‍ك‍","‍ك"],"k":["kef1",["kef1",1.7],"kef2"]}},{"a":"mim0","b":"g_tani0","don":{"tek":"م","par":["م‍","‍م‍","‍م"],"kes":0.45,"k":["mim1",["mim1",1.6],"mim2"]}},{"a":"oz0","b":"ev","m":[{"par":["ج‍","‍ج‍","‍ج"]},{"par":["ع‍","‍ع‍","‍ع"]},{"par":["ه‍","‍ه‍","‍ه"]},{"par":["ك‍","‍ك‍","‍ك"]},{"par":["م‍","‍م‍","‍م"]}],"kalemsiz":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.41,"w0_son":2.87,"w1":3.43,"w1_son":8.33,"hat1":8.89,"hat1_son":10.37,"hat2":10.93,"hat2_son":12.85,"d_hatirla":13.54,"onc1":14.11,"onc1_son":15.49,"onc2":16.05,"onc2_son":18.37,"d_onceden":19.06,"bu":19.63,"bu_son":23.17,"bu2":23.73,"bu2_son":28.45,"soz":29.01,"soz_son":32.13,"p0":32.69,"p0_son":36.41,"ck0":36.97,"ck0_son":37.91,"ck1":38.47,"ck1_son":46.03,"ck2":46.59,"ck2_son":47.97,"ck3":50.13,"ck3_son":52.19,"cim0":54.15,"cim0_son":56.59,"cim1":57.15,"cim1_son":59.71,"cim2":60.27,"cim2_son":61.09,"cim3":61.65,"cim3_son":62.91,"k_s_cim1":63.35,"k_s_cim1_son":64.14,"sen0":64.56,"sen0_son":65.2,"cim4":67.76,"cim4_son":71.2,"cim5":71.76,"cim5_son":76.4,"g_cimsec0":76.96,"g_cimsec0_son":78.0,"d_cimsec":78.69,"ayn0":79.26,"ayn0_son":80.82,"ayn1":81.38,"ayn1_son":83.56,"ayn2":84.12,"ayn2_son":85.62,"ayn3":86.18,"ayn3_son":88.3,"k_s_ayn1":88.74,"k_s_ayn1_son":89.78,"sen1":90.2,"sen1_son":90.84,"ayn4":93.4,"ayn4_son":96.18,"he0":98.04,"he0_son":100.16,"he1":100.72,"he1_son":101.94,"he2":102.5,"he2_son":105.42,"he3":105.98,"he3_son":108.4,"he4":108.96,"he4_son":111.36,"k_s_he1":111.8,"k_s_he1_son":112.53,"sen2":112.95,"sen2_son":113.59,"g_nerede0":116.15,"g_nerede0_son":117.27,"g_nerede1":117.83,"g_nerede1_son":121.79,"d_nerede":122.48,"kef0":123.05,"kef0_son":126.73,"kef1":127.29,"kef1_son":130.97,"kef2":131.53,"kef2_son":133.21,"k_s_kef1":133.65,"k_s_kef1_son":134.45,"sen3":134.87,"sen3_son":135.51,"mim0":138.07,"mim0_son":139.69,"mim1":140.25,"mim1_son":142.99,"mim2":143.55,"mim2_son":144.99,"k_s_mim1":145.43,"k_s_mim1_son":146.53,"sen4":146.95,"sen4_son":147.59,"g_tani0":150.15,"g_tani0_son":152.03,"g_tani1":152.59,"g_tani1_son":154.89,"d_tani":155.58,"g_kulak0":156.15,"g_kulak0_son":157.03,"g_kulak1":157.59,"g_kulak1_son":160.71,"d_kulak":161.4,"g_tek0":161.97,"g_tek0_son":163.49,"g_tek1":164.05,"g_tek1_son":166.45,"d_tek":167.14,"son1":167.71,"son1_son":169.07,"son3":169.63,"son3_son":171.27,"oz0":171.83,"oz0_son":178.25,"oz1":178.81,"oz1_son":182.65,"ev":183.21,"ev_son":186.85,"gel":187.41,"gel_son":190.45,"emanet":191.01,"emanet_son":192.49};
    var liste = {}, GORSELLER = ['dunya', 'on', 'levha'];
    GORSELLER.forEach(function (a) { liste[a] = api.yol('gorsel/' + a + '.webp'); });
    var PG = 1696, PH = 954, LY = 350, AR = "'Amiri', serif", KOBALT = '#17307f', ALTIN = '#d9a93f', YESIL = '#2f7d4f';
    var KONUM = ['#17307f', '#1f9c9c', '#d8452b'], KAD = ['başta', 'ortada', 'sonda'], ZWJ = '\u200d';

    function ic(t, a, d) { return Math.min(1, Math.max(0, (t - a) / (d || 1))); }
    function yum(x) { return 0.5 - 0.5 * Math.cos(Math.PI * x); }
    function cik(x) { var u = 1 - x; return 1 - u * u * u; }
    function tw(t, a, d, e) { return (e || cik)(ic(t, a, d)); }
    function kr(a, b, k) { return a + (b - a) * k; }
    function plaka(ad, o) { return T.ciz(ad, Object.assign({ g: PG, h: PH }, o || {})); }
    function zam(k) { return AN[k] != null ? AN[k] : null; }
    function zamK(k) { return Array.isArray(k) ? (zam(k[0]) == null ? null : zam(k[0]) + k[1]) : zam(k); }

    /* ------------------------------------------------------------------ kamış kalemle yazılış */
    function KalemKur() {
      var OLC = 0.5, bellek = {}, sayi = 0, defs = E2('defs', {}, svg);
      var olcTuval = document.createElement('canvas').getContext('2d');
      // yön sağdan sola olmalı: yoksa baştaki ve sondaki birleştirici (ZWJ) ayrı yöne düşer, halka yalın ölçülür
      function gen(metin, boy) { olcTuval.font = '100px ' + AR; olcTuval.direction = 'rtl'; return olcTuval.measureText(metin).width * boy / 100; }

      function analiz(metin, boy) {
        var anahtar = metin + '|' + boy; if (bellek[anahtar]) return bellek[anahtar];
        var f = Math.max(48, Math.round(boy * OLC)), k = f / boy;
        var c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
        x.font = f + 'px ' + AR;
        var adv = x.measureText(metin).width;
        var W = Math.ceil(adv + f * 1.6), H = Math.round(f * 2.6), BY = Math.round(f * 1.45);
        c.width = W; c.height = H;
        x.font = f + 'px ' + AR; x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#000';
        x.fillText(metin, W / 2, BY);
        var d = x.getImageData(0, 0, W, H).data, N = W * H, B = new Uint8Array(N), i, p, q, j;
        for (i = 0; i < N; i++) if (d[i * 4 + 3] > 100) B[i] = 1;
        for (i = 0; i < W; i++) { B[i] = 0; B[N - 1 - i] = 0; }
        for (i = 0; i < H; i++) { B[i * W] = 0; B[i * W + W - 1] = 0; }
        var KD = [-W - 1, -W, -W + 1, -1, 1, W - 1, W, W + 1];
        // bağlı bileşenler: gövdeler ve noktalar
        var L = new Int32Array(N), yg = new Int32Array(N), C = [];
        for (i = 0; i < N; i++) {
          if (!B[i] || L[i]) continue;
          var o = { id: C.length + 1, a: 0, x0: W, x1: 0, y0: H, y1: 0, sx: 0, sy: 0 }, sp = 0;
          yg[sp++] = i; L[i] = o.id;
          while (sp) {
            p = yg[--sp]; var px = p % W, py = (p / W) | 0;
            o.a++; o.sx += px; o.sy += py;
            if (px < o.x0) o.x0 = px; if (px > o.x1) o.x1 = px; if (py < o.y0) o.y0 = py; if (py > o.y1) o.y1 = py;
            for (j = 0; j < 8; j++) { q = p + KD[j]; if (B[q] && !L[q]) { L[q] = o.id; yg[sp++] = q; } }
          }
          C.push(o);
        }
        var canli = C.filter(function (o) { return o.a >= 4; });
        var enb = canli.reduce(function (m, o) { return !m || o.a > m.a ? o : m; }, null);
        var govde = [], nokta = [];
        canli.forEach(function (o) {
          var satirda = o.y0 <= BY && o.y1 >= BY - 0.07 * f;   // satır çizgisine değen parça gövdedir
          var kucuk = o.a < 0.06 * f * f && Math.max(o.x1 - o.x0, o.y1 - o.y0) < 0.45 * f;
          o.govde = !(o !== enb && kucuk && !satirda);
          (o.govde ? govde : nokta).push(o);
        });
        var S = new Uint8Array(N);
        for (i = 0; i < N; i++) if (B[i] && C[L[i] - 1].govde) S[i] = 1;
        // kalınlık: gövdenin içinde kenara uzaklık
        var DT = new Float32Array(N);
        for (i = 0; i < N; i++) DT[i] = S[i] ? 1e4 : 0;
        for (i = W + 1; i < N - W - 1; i++) if (S[i]) DT[i] = Math.min(DT[i], DT[i - 1] + 1, DT[i - W] + 1, DT[i - W - 1] + 1.41, DT[i - W + 1] + 1.41);
        for (i = N - W - 2; i > W; i--) if (S[i]) DT[i] = Math.min(DT[i], DT[i + 1] + 1, DT[i + W] + 1, DT[i + W + 1] + 1.41, DT[i + W - 1] + 1.41);
        // omurga: Zhang-Suen inceltme
        var deg = true, sil = [], adim, xx, yy;
        while (deg) {
          deg = false;
          for (adim = 0; adim < 2; adim++) {
            sil.length = 0;
            for (yy = 1; yy < H - 1; yy++) for (xx = 1; xx < W - 1; xx++) {
              p = yy * W + xx; if (!S[p]) continue;
              var p2 = S[p - W], p3 = S[p - W + 1], p4 = S[p + 1], p5 = S[p + W + 1], p6 = S[p + W], p7 = S[p + W - 1], p8 = S[p - 1], p9 = S[p - W - 1];
              var bn = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9; if (bn < 2 || bn > 6) continue;
              var an = (!p2 && p3 ? 1 : 0) + (!p3 && p4 ? 1 : 0) + (!p4 && p5 ? 1 : 0) + (!p5 && p6 ? 1 : 0) + (!p6 && p7 ? 1 : 0) + (!p7 && p8 ? 1 : 0) + (!p8 && p9 ? 1 : 0) + (!p9 && p2 ? 1 : 0);
              if (an !== 1) continue;
              if (adim === 0 ? (p2 * p4 * p6 || p4 * p6 * p8) : (p2 * p4 * p8 || p2 * p6 * p8)) continue;
              sil.push(p);
            }
            for (i = 0; i < sil.length; i++) S[sil[i]] = 0;
            if (sil.length) deg = true;
          }
        }
        function kom(p) { var r = [], j2, q2; for (j2 = 0; j2 < 8; j2++) { q2 = p + KD[j2]; if (S[q2]) r.push(q2); } return r; }
        function ucMu(p) {
          var n = kom(p); if (n.length === 1) return true; if (n.length !== 2) return false;
          return Math.abs(n[0] % W - n[1] % W) + Math.abs(((n[0] / W) | 0) - ((n[1] / W) | 0)) === 1;
        }
        var V = new Uint8Array(N);
        function yuru(bas) {
          var yol = [bas], cur = bas; V[bas] = 1;
          for (;;) {
            var ks = kom(cur).filter(function (z) { return !V[z]; }); if (!ks.length) break;
            var nx = ks[0];
            if (ks.length > 1) {
              var g = yol[Math.max(0, yol.length - 7)], dx = cur % W - g % W, dy = ((cur / W) | 0) - ((g / W) | 0), en = -1e9;
              ks.forEach(function (z) {
                var zx = z % W - cur % W, zy = ((z / W) | 0) - ((cur / W) | 0), u = Math.hypot(zx, zy);
                var s = (dx || dy) ? (dx * zx + dy * zy) / u : (-zx - zy) / u;   // yön yoksa sola ve yukarı
                if (u === 1) s += 0.01;                                          // köşegenden önce düz komşu
                if (s > en) { en = s; nx = z; }
              });
            }
            V[nx] = 1; yol.push(nx); cur = nx;
          }
          return yol;
        }
        function uzunluk(P) { var u = 0, j3; for (j3 = 1; j3 < P.length; j3++) u += Math.hypot(P[j3][0] - P[j3 - 1][0], P[j3][1] - P[j3 - 1][1]); return u; }
        function noktala(yol) {
          var P = [], j3, t2;
          for (j3 = 0; j3 < yol.length; j3 += 2) P.push([yol[j3] % W, (yol[j3] / W) | 0]);
          var son = yol[yol.length - 1]; if ((yol.length - 1) % 2) P.push([son % W, (son / W) | 0]);
          for (t2 = 0; t2 < 2; t2++) for (j3 = 1; j3 < P.length - 1; j3++) P[j3] = [(P[j3 - 1][0] + P[j3][0] * 2 + P[j3 + 1][0]) / 4, (P[j3 - 1][1] + P[j3][1] * 2 + P[j3 + 1][1]) / 4];
          return P.map(function (z) { return [(z[0] - W / 2) / k, (z[1] - BY) / k]; });
        }
        var adimlar = [], zwjBas = metin.charAt(0) === ZWJ;
        govde.sort(function (a, b) { return b.x1 - a.x1; });
        nokta.sort(function (a, b) { return b.sx / b.a - a.sx / a.a || a.y0 - b.y0; });
        govde.forEach(function (o, gi) {
          var ip = []; for (i = 0; i < N; i++) if (S[i] && L[i] === o.id) ip.push(i);
          if (ip.length) {
            var gx = o.x1, gy = zwjBas && gi === 0 ? BY - 0.04 * f : o.y0, kal = 0;
            ip.forEach(function (z) { if (DT[z] > kal) kal = DT[z]; });
            var uzak = function (z) { return Math.hypot(z % W - gx, ((z / W) | 0) - gy); };
            var enYakin = function (a) { return a.reduce(function (m, z) { return m == null || uzak(z) < uzak(m) ? z : m; }, null); };
            var uclar = ip.filter(ucMu), bas;
            if (uclar.length >= 2) bas = enYakin(uclar);
            else if (uclar.length === 1 && uzak(uclar[0]) < 0.3 * f) bas = uclar[0];
            else if (uclar.length === 1) {   // tek uç kuyruktur: yazı, kuyruğa en uzak yerden (halkadan) başlar
              var D = {}, kuyruk = [uclar[0]], h = 0, son2 = uclar[0]; D[uclar[0]] = 1;
              while (h < kuyruk.length) { son2 = kuyruk[h++]; kom(son2).forEach(function (z) { if (!D[z]) { D[z] = 1; kuyruk.push(z); } }); }
              bas = son2;
            } else bas = enYakin(ip);
            var ilk = true, enaz = 0.1 * f;
            for (;;) {
              var yol = yuru(bas);
              if (ilk || yol.length >= enaz) {
                var P = noktala(yol);
                if (P.length >= 2) adimlar.push({ tur: 'cizgi', P: P, uz: Math.max(1, uzunluk(P)), kal: (kal * 2.3 + 3) / k });
              }
              ilk = false;
              var aday = ip.filter(function (z) { return !V[z] && kom(z).some(function (y2) { return V[y2]; }); });
              if (!aday.length) aday = ip.filter(function (z) { return !V[z]; });
              if (!aday.length) break;
              bas = enYakin(aday);
            }
          }
          // gövdenin noktaları gövdeden hemen sonra konur
          nokta.forEach(function (n) {
            var cx = n.sx / n.a; if (n.kondu) return;
            if (gi < govde.length - 1 && cx < o.x0 - 0.1 * f) return;
            n.kondu = true;
            adimlar.push({ tur: 'nokta', x: (cx - W / 2) / k, y: (n.sy / n.a - BY) / k, r: (Math.hypot(n.x1 - n.x0, n.y1 - n.y0) / 2 + 2) / k, uz: 0.22 * boy });
          });
        });
        var bas2 = 0, ara = 0.1 * boy;
        adimlar.forEach(function (s, n) {
          s.bas = bas2 + (n ? ara : 0); bas2 = s.bas + s.uz;
          if (s.tur === 'cizgi') { s.kum = [0]; for (j = 1; j < s.P.length; j++) s.kum.push(s.kum[j - 1] + Math.hypot(s.P[j][0] - s.P[j - 1][0], s.P[j][1] - s.P[j - 1][1])); }
        });
        var tum = canli.length ? canli : [{ x0: W / 2, x1: W / 2, y0: BY, y1: BY }];
        var A = {
          adv: adv / k, adimlar: adimlar, L: bas2,
          x0: (Math.min.apply(null, tum.map(function (o) { return o.x0; })) - W / 2) / k, x1: (Math.max.apply(null, tum.map(function (o) { return o.x1; })) - W / 2) / k,
          y0: (Math.min.apply(null, tum.map(function (o) { return o.y0; })) - BY) / k, y1: (Math.max.apply(null, tum.map(function (o) { return o.y1; })) - BY) / k,
          kutu: [-W / 2 / k, -BY / k, W / k, H / k]
        };
        bellek[anahtar] = A; return A;
      }
      function adimUcu(s, fr) {
        if (s.tur === 'nokta') return [s.x, s.y];
        var hedef = fr * s.kum[s.kum.length - 1], j = 1;
        while (j < s.kum.length - 1 && s.kum[j] < hedef) j++;
        var u = (hedef - s.kum[j - 1]) / Math.max(1e-6, s.kum[j] - s.kum[j - 1]);
        return [kr(s.P[j - 1][0], s.P[j][0], u), kr(s.P[j - 1][1], s.P[j][1], u)];
      }
      /* Bir yazı: ust grubunun içinde kendi yerinde durur. ciz(p, x, y, o, sabitNokta) kalemin ucunu (yerel) döndürür. */
      function yaz(metin, boy, renk, ust) {
        var A = analiz(metin, boy), id = 'kdkalem-' + CFG.id + '-' + (++sayi);
        var g = E2('g', { opacity: 0 }, ust || svg), icg = E2('g', {}, g);
        var e = E2('text', { 'text-anchor': 'middle', direction: 'rtl', 'font-family': AR, 'font-size': boy, fill: renk }, icg);
        e.textContent = metin; e.setAttribute('lang', 'ar');
        var mk = E2('mask', { id: id, maskUnits: 'userSpaceOnUse', x: A.kutu[0].toFixed(0), y: A.kutu[1].toFixed(0), width: A.kutu[2].toFixed(0), height: A.kutu[3].toFixed(0) }, defs);
        var ogeler = A.adimlar.map(function (s) {
          if (s.tur === 'nokta') return E2('circle', { cx: s.x.toFixed(1), cy: s.y.toFixed(1), r: 0, fill: '#fff' }, mk);
          return E2('path', { d: 'M' + s.P.map(function (z) { return z[0].toFixed(1) + ' ' + z[1].toFixed(1); }).join('L'), fill: 'none', stroke: '#fff', 'stroke-width': s.kal.toFixed(1),
            'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1, opacity: 0 }, mk);
        });
        var maskeli = false;
        return {
          A: A, e: e,
          renk: function (r) { e.setAttribute('fill', r); },
          ciz: function (p, x, y, o, sabitNokta) {
            var gor = p > 0 && o > 0.003;
            g.setAttribute('opacity', gor ? Math.min(1, o).toFixed(3) : 0);
            if (!gor) return null;
            g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
            if (p >= 1 || !A.L) { if (maskeli) { icg.removeAttribute('mask'); maskeli = false; } return null; }
            if (!maskeli) { icg.setAttribute('mask', 'url(#' + id + ')'); maskeli = true; }
            var git = p * A.L, uc = null, n, s, fr;
            for (n = 0; n < A.adimlar.length; n++) {
              s = A.adimlar[n]; fr = Math.max(0, Math.min(1, (git - s.bas) / s.uz));
              if (s.tur === 'nokta') { if (sabitNokta) fr = 1; ogeler[n].setAttribute('r', (s.r * Math.min(1, fr * 1.4)).toFixed(1)); }
              else { ogeler[n].setAttribute('stroke-dashoffset', (1 - fr).toFixed(4)); ogeler[n].setAttribute('opacity', fr > 0 ? 1 : 0); }
              if (fr > 0 && fr < 1 && !(sabitNokta && s.tur === 'nokta')) uc = adimUcu(s, fr);
              else if (!uc && git < s.bas && n > 0) {   // kalem havada: önceki adımın sonundan bu adımın başına
                var once = A.adimlar[n - 1], u = (git - (once.bas + once.uz)) / Math.max(1e-6, s.bas - once.bas - once.uz);
                var a1 = adimUcu(once, 1), a2 = adimUcu(s, 0);
                uc = [kr(a1[0], a2[0], u), kr(a1[1], a2[1], u) - Math.sin(Math.PI * u) * 0.08 * boy];
              }
            }
            return uc ? [x + uc[0], y + uc[1]] : null;
          }
        };
      }
      return { yaz: yaz, gen: gen, analiz: analiz };
    }
    /* kamış kalem: ucu (0, 0) noktasındadır, gövdesi sağ yukarı uzanır */
    function kalemCiz() {
      var g = E2('g', { opacity: 0 }, svg), ic2 = E2('g', { transform: 'rotate(33)' }, g);
      E2('path', { d: 'M-3 0 L3 0 L9 -40 L9 -206 Q9 -214 0 -214 Q-9 -214 -9 -206 L-9 -40Z', fill: '#bb8548', stroke: '#6b4423', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, ic2);
      E2('path', { d: 'M-4 -52 V-200', stroke: '#e0b57a', 'stroke-width': 3.2, 'stroke-linecap': 'round', opacity: 0.75, fill: 'none' }, ic2);
      E2('path', { d: 'M-9 -92 H9 M-9 -150 H9', stroke: '#8a5a2b', 'stroke-width': 2.4, fill: 'none' }, ic2);
      E2('path', { d: 'M-3 0 L3 0 L6 -20 L-6 -20Z', fill: '#2b2419' }, ic2);
      E2('path', { d: 'M0 -6 V-34', stroke: '#2b2419', 'stroke-width': 1.2, fill: 'none' }, ic2);
      return g;
    }

    /* ------------------------------------------------------------------ levha ve diziler */
    var bas = ['hat1', 'onc1', 'bu'].map(zam).filter(function (x) { return x != null; });
    var L0 = Math.min.apply(null, bas.length ? bas : [3]) - 0.5, L1 = zam('ev') || 1e9;
    var K = null, G = [], kalem = null, elmas = null, sonA = 0;

    function konumNo(m) { var b = m.charAt(0) === ZWJ, s = m.charAt(m.length - 1) === ZWJ; return b && s ? 1 : b ? 2 : 0; }
    /* Birim: tek yazı ya da bitişik halkalar. Halkalar sağdan sola, ilerleme genişliklerine göre yan yana oturur. */
    function birimKur(m, boy, renk, kat) {
      var par = typeof m === 'string' ? [m] : m.par, zincir = typeof m !== 'string';
      var g = E2('g', {}, kat), gens = par.map(function (x) { return K.gen(x, boy); }), top = gens.reduce(function (a, b) { return a + b; }, 0), sag = top / 2;
      var hal = par.map(function (x, j) {
        var no = konumNo(x), y = K.yaz(x, boy, zincir && !renk ? KONUM[no] : (renk || KOBALT), g), dx = sag - gens[j] / 2; sag -= gens[j];
        var ad = zincir && (m.ad ? m.ad[j] : (m.etiket ? KAD[no] : null)), et = null;
        if (ad) { et = E2('text', { 'text-anchor': 'middle', 'font-family': "'Nunito', sans-serif", 'font-weight': 800, 'font-size': Math.round(boy * 0.17), fill: KONUM[no], opacity: 0 }, g); et.textContent = ad; }
        return { y: y, dx: dx, no: no, et: et, uz: y.A.L, orta: 1 - j };
      });
      // etiketler halkanın altında durur; dar halkalarda üst üste binmesin diye aralarında en az bir etiket boyu yer açılır
      var enAz = boy * 0.6, ex = [], kay = 0;
      hal.forEach(function (h, j) { ex.push(j ? Math.min(h.dx, ex[j - 1] - enAz) : h.dx); kay += h.dx - ex[j]; });
      hal.forEach(function (h, j) { h.etx = ex[j] + kay / hal.length; });
      var y0 = Math.min.apply(null, hal.map(function (h) { return h.y.A.y0; })), y1 = Math.max.apply(null, hal.map(function (h) { return h.y.A.y1; }));
      return { g: g, hal: hal, gen: top, zincir: zincir, boy: boy, y0: y0, y1: y1, uz: hal.reduce(function (a, h) { return a + h.uz; }, 0), ayri: 0, ayriHedef: 0, x: 800, yb: LY };
    }
    function kur() {
      K = KalemKur();
      var kat = E2('g', {}, svg);
      G = (CFG.goster || []).map(function (g) {
        var A_ = zam(g.a), B_ = zam(g.b);
        if (g.don) {
          var boyD = 190, u = birimKur({ par: g.don.par, etiket: true }, boyD, null, kat);
          var tek = K.yaz(g.don.tek, boyD, KOBALT, u.g);
          var ks = (g.don.k || []).map(zamK);
          u.yb = LY - (Math.min(u.y0, tek.A.y0) + Math.max(u.y1, tek.A.y1)) / 2 - 18;
          return { g: g, A: A_, B: B_, don: { u: u, tek: tek, k: ks, kes: g.don.kes == null ? 1 : g.don.kes } };
        }
        var n = g.m.length, boy = n <= 2 ? 230 : n <= 3 ? 200 : n <= 4 ? 170 : n <= 6 ? 140 : 112, bos, top, bir;
        for (;;) {   // satır levhaya sığana kadar küçülür
          bos = boy * (n > 5 ? 0.3 : 0.42);
          top = g.m.reduce(function (a, m) { return a + (typeof m === 'string' ? [m] : m.par).reduce(function (c, x) { return c + K.gen(x, boy); }, 0); }, 0) + bos * (n - 1);
          if (top <= 1010 || boy <= 70) break; boy = Math.round(boy * 0.92);
        }
        bir = g.m.map(function (m) { return birimKur(m, boy, g.yesil ? YESIL : null, kat); });
        var sag = 800 + top / 2, y0 = Math.min.apply(null, bir.map(function (b) { return b.y0; })), y1 = Math.max.apply(null, bir.map(function (b) { return b.y1; }));
        var etiketli = bir.some(function (b) { return b.hal.some(function (h) { return h.et; }); });
        bir.forEach(function (b) { b.x = sag - b.gen / 2; sag -= b.gen + bos; b.yb = LY - (y0 + y1) / 2 - (etiketli ? 16 : 0); });
        // yazış süresi: kalem saniyede yaklaşık 1,7 harf boyu yürür; satır cümlesinin en çok %65'ini tutar
        var hiz = boy * 1.7, sure = bir.reduce(function (a, b) { return a + b.uz; }, 0) / hiz + 0.12 * (n - 1);
        var sinir = Math.max(0.6, Math.min(5.5, ((B_ || 0) - (A_ || 0)) * 0.65)), oran = sure > sinir ? sinir / sure : 1, z = 0;
        bir.forEach(function (b) { b.z0 = z; b.sure = b.uz / hiz * oran; z += b.sure + 0.12 * oran; });
        return { g: g, A: A_, B: B_, bir: bir };
      });
      elmas = E2('path', { d: 'M0 -15 L17 0 L0 15 L-17 0Z', fill: '#f3d584', stroke: ALTIN, 'stroke-width': 2, opacity: 0 }, svg);
      kalem = kalemCiz();
    }
    var yazi = document.fonts && document.fonts.load ? Promise.race([document.fonts.load("100px 'Amiri'", 'ابجد هوز'), new Promise(function (c) { setTimeout(c, 5000); })]).catch(function () {}) : Promise.resolve();
    var hazir = Promise.all([T.yukle(liste, api.yukleniyor), yazi]).then(function () {
      try { kur(); } catch (h) { console.error('kodDers sahnesi: yazı kurulamadı', h); G = []; kalem = null; }   // dünya yine de oynar
    });

    /* Bir birimi çizer: p birimin yazılış ilerlemesi (0..1), o görünürlük. Kalemin ucunu döndürür. */
    function birimCiz(b, p, o, olcek, vurguHalka, acilan) {
      b.g.setAttribute('transform', 'translate(' + b.x.toFixed(1) + ' ' + b.yb.toFixed(1) + ')' + (olcek && olcek !== 1 ? ' scale(' + olcek.toFixed(3) + ')' : ''));
      var git = p * b.uz, gec = 0, uc = null, ac = b.ayri * b.boy * 0.34;
      b.hal.forEach(function (h, j) {
        var hp = b.uz ? Math.max(0, Math.min(1, (git - gec) / Math.max(1, h.uz))) : 1; gec += h.uz;
        var vur = vurguHalka === j, x = h.dx + h.orta * ac;
        var u = h.y.ciz(p >= 1 ? 1 : hp, x, 0, vurguHalka != null && !vur ? o * 0.4 : o);
        if (u) uc = [b.x + u[0] * (olcek || 1), b.yb + u[1] * (olcek || 1)];
        if (h.et) {
          h.et.setAttribute('transform', 'translate(' + kr(h.etx, x, b.ayri).toFixed(1) + ' ' + (b.y1 + b.boy * 0.3).toFixed(1) + ')');
          h.et.setAttribute('opacity', (o * (acilan ? (acilan[j] ? 1 : 0) : (hp >= 1 || p >= 1 ? 1 : 0))).toFixed(3));
        }
      });
      return uc;
    }
    function ciz(t, a) {
      var acik = api.acikDurak(), dt = Math.min(0.1, Math.max(0, a - sonA)); sonA = a;
      if (/^sira-/.test(acik || '')) acik = null;   // "Sen de söyle": çocuğun söyleyeceği harf levhada kalır
      T.bas(a, { x: 800, y: 450, z: 1.08 - 0.08 * tw(t, 0, 14, yum) });
      plaka('dunya', { d: 0.4, parilti: 0.6 });
      plaka('on', { d: 1.05, ruzgar: 0.35, y: 455 });
      var lv = tw(t, L0, 0.9) * (1 - tw(t, L1 - 0.2, 0.9));
      if (lv > 0.002) T.ciz('levha', { x: 800, y: LY + (1 - lv) * 600, g: 1180, d: 0, o: Math.min(1, lv * 1.5), parilti: 0.5 });
      T.izBitir();
      if (!kalem) return;
      var isikVar = false, uc = null, az = api.azHareket;
      G.forEach(function (gg) {
        var g = gg.g, A_ = gg.A, B_ = gg.B;
        var o = (A_ == null || B_ == null || acik) ? 0 : tw(t, A_ - 0.2, 0.3) * (1 - tw(t, B_ - 0.25, 0.3)) * lv;
        if (gg.don) {
          var D = gg.don, u = D.u, k1 = D.k[0], k2 = D.k[1] != null ? D.k[1] : k1 + 1.7, k3 = D.k[2] != null ? D.k[2] : k2 + 1.3;
          u.ayri += (u.ayriHedef - u.ayri) * Math.min(1, dt * 9); if (o <= 0.003) { u.ayri = 0; u.ayriHedef = 0; }
          u.x = 800; u.g.setAttribute('transform', 'translate(' + u.x + ' ' + u.yb.toFixed(1) + ')');
          var ac = u.ayri * u.boy * 0.34, bh = u.hal[0];
          // 1) yalın harf yazılır  2) kuyruğu kısalır, baştaki halkanın yerine kayar, kılık değiştirir
          var yaz1 = az ? 1 : ic(t, A_, Math.min(1.3, Math.max(0.6, (k1 - A_) * 0.6)));
          var kay = tw(t, k1 + 0.05, 0.9, yum), kis = ic(t, k1 + 0.25, 0.9), gec = ic(t, k1 + 1.0, 0.45);
          var hedefX = bh.dx + bh.y.A.x1 - D.tek.A.x1, tx = kr(0, hedefX, kay);
          var tp = t < k1 ? yaz1 : kr(1, D.kes, yum(kis));
          var u1 = D.tek.ciz(tp, tx, 0, o * (1 - gec), t >= k1);
          if (u1 && t < k1) uc = [u.x + u1[0], u.yb + u1[1]];
          bh.y.ciz(1, bh.dx + bh.orta * ac, 0, o * gec);
          [[u.hal[1], k2], [u.hal[2], k3]].forEach(function (c) {
            if (!c[0]) return;
            var hp = az ? (t >= c[1] ? 1 : 0) : ic(t, c[1], Math.max(0.7, c[0].uz / (u.boy * 1.5)));
            var u2 = c[0].y.ciz(hp, c[0].dx + c[0].orta * ac, 0, o);
            if (u2) uc = [u.x + u2[0], u.yb + u2[1]];
            c[0].p = hp;
          });
          bh.p = gec >= 1 ? 1 : 0;
          u.hal.forEach(function (h) {
            if (!h.et) return;
            h.et.setAttribute('transform', 'translate(' + kr(h.etx, h.dx + h.orta * ac, u.ayri).toFixed(1) + ' ' + (u.y1 + u.boy * 0.32).toFixed(1) + ')');
            h.et.setAttribute('opacity', (o * (h.p >= 1 ? 1 : 0)).toFixed(3));
          });
          return;
        }
        // isik: birimi vurgular. isikP: zincirin bir halkasını vurgular, o halkanın adı altında belirir ve kalır.
        var hangi = -1, halka = null, acilan = g.isikP ? {} : null;
        (g.isik || []).forEach(function (s) { var z = zamK(s[0]); if (z != null && t >= z - 0.1) { hangi = s[1]; halka = null; } });
        (g.isikP || []).forEach(function (s) { var z = zamK(s[0]); if (z != null && t >= z - 0.1) { hangi = s[1]; halka = s[2]; (acilan[s[1]] = acilan[s[1]] || {})[s[2]] = true; } });
        if (g.isikSon && zam(g.isikSon) != null && t >= zam(g.isikSon)) { hangi = -1; halka = null; }
        gg.bir.forEach(function (b, i) {
          b.ayri += (b.ayriHedef - b.ayri) * Math.min(1, dt * 9); if (o <= 0.003) { b.ayri = 0; b.ayriHedef = 0; }
          var p = az || g.kalemsiz || g.yesil ? 1 : ic(t, A_ + b.z0, b.sure);
          // vurgulanan birim biraz büyür; ötekiler solar (saydamlaşmaz, satır ortalı kalır)
          var vurgu = hangi === i, sonuk = (g.isik || g.isikP) && hangi >= 0 && !vurgu;
          var u3 = birimCiz(b, p, o * (sonuk ? 0.42 : 1), vurgu && halka == null ? 1.1 : 1, vurgu ? halka : null, acilan ? (acilan[i] || {}) : null);
          if (u3) uc = u3;
          if (vurgu && halka == null && o > 0.05) { isikVar = true; elmas.setAttribute('transform', 'translate(' + b.x.toFixed(1) + ' ' + (b.yb + b.y1 + 46).toFixed(1) + ')'); elmas.setAttribute('opacity', o.toFixed(3)); }
        });
      });
      if (!isikVar) elmas.setAttribute('opacity', 0);
      if (uc && !acik) {
        kalem.setAttribute('transform', 'translate(' + uc[0].toFixed(1) + ' ' + uc[1].toFixed(1) + ') rotate(' + (Math.sin(a * 11) * 2.2).toFixed(2) + ')');
        kalem.setAttribute('opacity', 1);
      } else kalem.setAttribute('opacity', 0);
    }
    /* Levhadaki zincire dokununca halkaları ayrılır, bir daha dokununca birleşir */
    function dokun(x, y) {
      if (api.acikDurak() || !G.length) return false;
      var t = api.t(), bulundu = false;
      G.forEach(function (gg) {
        if (bulundu || gg.A == null || gg.B == null || t < gg.A || t > gg.B - 0.2) return;
        var bs = gg.don ? [gg.don.u] : gg.bir.filter(function (b) { return b.zincir && b.hal.length > 1; });
        bs.forEach(function (b) {
          if (bulundu || Math.abs(x - b.x) > b.gen / 2 + 60 || y < b.yb + b.y0 - 40 || y > b.yb + b.y1 + 70) return;
          b.ayriHedef = b.ayriHedef ? 0 : 1; bulundu = true;
        });
      });
      return bulundu;
    }
    // okuma durağının harf satırı da levhanın ortasına oturur
    return { hazir: hazir, ciz: ciz, okumaY: LY, dokun: dokun };
  };
})();
