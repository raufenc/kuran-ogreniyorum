/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-13): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri {a, b, m:[...], isik:[[olay, sıra]], yesil, kucuk}. Diziler sağdan sola dizilir.
   Durak açıkken levhadaki yazı çekilir, durağın harf satırı levhanın ortasına (okumaY) oturur. İnsan figürü yoktur. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-11","goster":[{"a":"be0","b":"be1","m":["ب"]},{"a":"be1","b":"nun0","m":["ب","ببب"],"isik":[["be1",1]]},{"a":"nun0","b":"cim0","m":["تتت","ثثث","ننن","ييى"]},{"a":"cim0","b":"he0","m":["ج","ججج"],"isik":[["cim1",1]]},{"a":"he0","b":"ayn0","m":["ه","ههه"],"isik":[["he1",1]]},{"a":"ayn0","b":"bg0","m":["ع","ععع"],"isik":[["ayn0",1]]},{"a":"bg1","b":"g_tani0","m":["ا","د","ذ","ر","ز","و"]},{"a":"coz2","b":"son1","m":["بسم"]},{"a":"oz0","b":"ev","m":["ببب","ججج","ههه"],"yesil":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.38,"w0_son":2.8,"w1":3.36,"w1_son":5.72,"sir1":6.28,"sir1_son":7.04,"sir2":7.6,"sir2_son":9.12,"sir3":9.68,"sir3_son":14.24,"sir4":14.8,"sir4_son":16.02,"hat1":16.58,"hat1_son":18.14,"hat2":18.7,"hat2_son":20.68,"d_hatirla":21.37,"onc1":21.94,"onc1_son":23.3,"onc2":23.86,"onc2_son":25.76,"d_onceden":26.45,"bu":27.02,"bu_son":29.26,"bu2":29.82,"bu2_son":34.98,"soz":35.54,"soz_son":39.62,"p0":40.18,"p0_son":42.26,"p1":42.82,"p1_son":44.68,"be0":45.24,"be0_son":47.5,"be1":48.06,"be1_son":50.62,"be2":51.18,"be2_son":52.52,"be3":53.08,"be3_son":55.96,"k_s_be1":56.4,"k_s_be1_son":57.07,"nun0":57.79,"nun0_son":60.73,"nun1":61.29,"nun1_son":64.97,"cim0":65.53,"cim0_son":66.35,"cim1":66.91,"cim1_son":70.33,"k_s_cim1":70.77,"k_s_cim1_son":71.56,"he0":72.28,"he0_son":74.44,"he1":75.0,"he1_son":77.86,"he2":78.42,"he2_son":81.04,"k_s_he1":81.48,"k_s_he1_son":82.21,"ayn0":82.93,"ayn0_son":84.97,"k_s_ayn1":85.41,"k_s_ayn1_son":86.45,"bg0":87.17,"bg0_son":91.17,"bg1":91.73,"bg1_son":96.01,"bg2":96.57,"bg2_son":100.05,"g_tani0":100.61,"g_tani0_son":102.67,"g_tani1":103.23,"g_tani1_son":105.73,"d_tani":106.42,"g_sekil0":106.99,"g_sekil0_son":108.11,"d_sekil":108.8,"g_bag0":109.37,"g_bag0_son":111.03,"g_bag1":111.59,"g_bag1_son":113.39,"d_bag":114.08,"g_kulak0":114.65,"g_kulak0_son":115.55,"g_kulak1":116.11,"g_kulak1_son":119.41,"d_kulak":120.1,"g_tek0":120.67,"g_tek0_son":122.21,"g_tek1":122.77,"g_tek1_son":125.19,"d_tek":125.88,"coz1":126.45,"coz1_son":127.49,"coz2":128.05,"coz2_son":129.95,"k_s_be2":130.39,"k_s_be2_son":131.06,"coz3":131.78,"coz3_son":137.08,"son1":137.64,"son1_son":139.08,"son3":139.64,"son3_son":141.66,"oz0":142.22,"oz0_son":145.8,"oz1":146.36,"oz1_son":152.6,"ev":153.16,"ev_son":156.44,"gel":157.0,"gel_son":159.8,"emanet":160.36,"emanet_son":161.94};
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
