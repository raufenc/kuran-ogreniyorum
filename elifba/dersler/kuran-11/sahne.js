/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-13): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri {a, b, m:[...], isik:[[olay, sıra]], yesil, kucuk}. Diziler sağdan sola dizilir.
   Durak açıkken levhadaki yazı çekilir, durağın harf satırı levhanın ortasına (okumaY) oturur. İnsan figürü yoktur. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-11","goster":[{"a":"be0","b":"be1","m":["ب"]},{"a":"be1","b":"nun0","m":["ب","ببب"],"isik":[["be1",1]]},{"a":"nun0","b":"cim0","m":["تتت","ثثث","ننن","ييى"]},{"a":"cim0","b":"he0","m":["ج","ججج"],"isik":[["cim1",1]]},{"a":"he0","b":"ayn0","m":["ه","ههه"],"isik":[["he1",1]]},{"a":"ayn0","b":"bg0","m":["ع","ععع"],"isik":[["ayn0",1]]},{"a":"bg1","b":"g_tani0","m":["ا","د","ذ","ر","ز","و"]},{"a":"oz0","b":"ev","m":["ببب","ججج","ههه"],"yesil":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.38,"w0_son":2.8,"w1":3.36,"w1_son":5.72,"hat1":6.28,"hat1_son":7.84,"hat2":8.4,"hat2_son":10.38,"d_hatirla":11.07,"onc1":11.64,"onc1_son":13.0,"onc2":13.56,"onc2_son":15.46,"d_onceden":16.15,"bu":16.72,"bu_son":18.96,"bu2":19.52,"bu2_son":24.68,"soz":25.24,"soz_son":29.32,"p0":29.88,"p0_son":31.96,"p1":32.52,"p1_son":34.38,"be0":34.94,"be0_son":37.2,"be1":37.76,"be1_son":40.32,"be2":40.88,"be2_son":42.22,"be3":42.78,"be3_son":45.66,"k_s_be1":46.1,"k_s_be1_son":46.77,"nun0":47.49,"nun0_son":50.43,"nun1":50.99,"nun1_son":54.67,"cim0":55.23,"cim0_son":56.05,"cim1":56.61,"cim1_son":60.03,"k_s_cim1":60.47,"k_s_cim1_son":61.26,"he0":61.98,"he0_son":64.14,"he1":64.7,"he1_son":67.56,"he2":68.12,"he2_son":70.74,"k_s_he1":71.18,"k_s_he1_son":71.91,"ayn0":72.63,"ayn0_son":74.67,"k_s_ayn1":75.11,"k_s_ayn1_son":76.15,"bg0":76.87,"bg0_son":80.87,"bg1":81.43,"bg1_son":85.71,"bg2":86.27,"bg2_son":89.75,"g_tani0":90.31,"g_tani0_son":92.37,"g_tani1":92.93,"g_tani1_son":95.43,"d_tani":96.12,"g_sekil0":96.69,"g_sekil0_son":97.81,"d_sekil":98.5,"g_bag0":99.07,"g_bag0_son":100.73,"g_bag1":101.29,"g_bag1_son":103.09,"d_bag":103.78,"g_kulak0":104.35,"g_kulak0_son":105.25,"g_kulak1":105.81,"g_kulak1_son":109.11,"d_kulak":109.8,"g_tek0":110.37,"g_tek0_son":111.91,"g_tek1":112.47,"g_tek1_son":114.89,"d_tek":115.58,"son1":116.15,"son1_son":117.59,"son3":118.15,"son3_son":120.17,"oz0":120.73,"oz0_son":124.31,"oz1":124.87,"oz1_son":131.11,"ev":131.67,"ev_son":134.95,"gel":135.51,"gel_son":138.31,"emanet":138.87,"emanet_son":140.45};
    var liste = {}, GORSELLER = ['dunya', 'on', 'levha'];
    GORSELLER.forEach(function (a) { liste[a] = api.yol('gorsel/' + a + '.webp'); });
    var hazir = T.yukle(liste, api.yukleniyor);
    var PG = 1696, PH = 954, LY = 350, AR = "'Amiri', serif", KOBALT = '#17307f', ALTIN = '#d9a93f', YESIL = '#2f7d4f';

    function ic(t, a, d) { return Math.min(1, Math.max(0, (t - a) / (d || 1))); }
    function yum(x) { return 0.5 - 0.5 * Math.cos(Math.PI * x); }
    function cik(x) { var u = 1 - x; return 1 - u * u * u; }
    function tw(t, a, d, e) { return (e || cik)(ic(t, a, d)); }
    function plaka(ad, o) { return T.ciz(ad, Object.assign({ g: PG, h: PH }, o || {})); }
    function zam(k) { return AN[k] != null ? AN[k] : null; }

    // levha: anlatımın ilk ders cümlesinden vedaya kadar
    var bas = ['hat1', 'onc1', 'bu'].map(zam).filter(function (x) { return x != null; });
    var L0 = Math.min.apply(null, bas.length ? bas : [3]) - 0.5, L1 = zam('ev') || 1e9;

    // her dizi tek satır: harfler levhanın ortasına (y = LY) oturur, dizi yatayda ortalanır, ilk öğe sağda
    var G = (CFG.goster || []).map(function (g) {
      var n = g.m.length;
      var boy = n <= 2 ? 230 : n <= 3 ? 200 : n <= 4 ? 170 : n <= 6 ? 140 : 112;
      var aralik = Math.min(300, 1000 / n);
      var ogeler = g.m.map(function (m, i) {
        var e = E2('text', { 'text-anchor': 'middle', direction: 'rtl', 'font-family': AR, 'font-size': boy, fill: KOBALT, opacity: 0 }, svg);
        e.textContent = m; e.setAttribute('lang', 'ar');
        if (api.ciz.harfOrtala) api.ciz.harfOrtala(e);   // (0, 0) harfin mürekkep ortası
        return { e: e, x: 800 + ((n - 1) / 2 - i) * aralik, y: LY };
      });
      return { g: g, o: ogeler };
    });
    var elmas = E2('path', { d: 'M0 -15 L17 0 L0 15 L-17 0Z', fill: '#f3d584', stroke: ALTIN, 'stroke-width': 2, opacity: 0 }, svg);

    function yer(e, x, y, o, s) {
      e.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' + (s ? ' scale(' + s.toFixed(3) + ')' : ''));
      e.setAttribute('opacity', Math.max(0, Math.min(1, o)).toFixed(3));
    }
    function ciz(t, a) {
      var acik = api.acikDurak();
      T.bas(a, { x: 800, y: 450, z: 1.08 - 0.08 * tw(t, 0, 14, yum) });
      plaka('dunya', { d: 0.4, parilti: 0.6 });
      plaka('on', { d: 1.05, ruzgar: 0.35, y: 455 });
      var lv = tw(t, L0, 0.9) * (1 - tw(t, L1 - 0.2, 0.9));
      if (lv > 0.002) T.ciz('levha', { x: 800, y: LY + (1 - lv) * 600, g: 1180, d: 0, o: Math.min(1, lv * 1.5), parilti: 0.5 });
      T.izBitir();
      var isikVar = false;
      G.forEach(function (gg) {
        var g = gg.g, A_ = zam(g.a), B_ = zam(g.b);
        var o = (A_ == null || B_ == null || acik) ? 0 : tw(t, A_ - 0.2, 0.5) * (1 - tw(t, B_ - 0.25, 0.3)) * lv;
        var hangi = -1;
        (g.isik || []).forEach(function (s) { var z = zam(s[0]); if (z != null && t >= z - 0.1) hangi = s[1]; });
        gg.o.forEach(function (it, i) {
          // vurgulanan harf koyu ve biraz büyük; ötekiler açık renge döner (saydamlaşmaz, satır ortalı kalır)
          var vurgu = hangi === i, sonuk = g.isik && hangi >= 0 && !vurgu;
          it.e.setAttribute('fill', g.yesil ? YESIL : vurgu ? '#0e2466' : sonuk ? '#9aa6c8' : KOBALT);
          yer(it.e, it.x, it.y, o, vurgu ? 1.12 : 1);
          if (vurgu && o > 0.05) { isikVar = true; yer(elmas, it.x, it.y + 150, o, 1); }
        });
      });
      if (!isikVar) elmas.setAttribute('opacity', 0);
    }
    // okuma durağının harf satırı da levhanın ortasına oturur
    return { hazir: hazir, ciz: ciz, okumaY: LY };
  };
})();
