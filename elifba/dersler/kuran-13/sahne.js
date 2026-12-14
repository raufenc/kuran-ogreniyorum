/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-13): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri {a, b, m:[...], isik:[[olay, sıra]], yesil, kucuk}. Diziler sağdan sola dizilir.
   Durak açıkken levhadaki yazı çekilir, durağın kendi harfleri görünür. İnsan figürü yoktur. Harfler yazıdır. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-13","goster":[{"a":"coz2","b":"son1","m":["ا","ب"],"isik":[["k_elif1",0],["k_be1",1]]},{"a":"son3","b":"ev","m":["ا","ب","ت","ث","ج","ح","خ","د","ذ","ر","ز","س","ش","ص","ض","ط","ظ","ع","غ","ف","ق","ك","ل","م","ن","و","ه","لا","ى"],"yesil":true,"kucuk":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.4,"w0_son":2.76,"w1":3.32,"w1_son":5.66,"sir1":6.22,"sir1_son":7.0,"sir2":7.56,"sir2_son":10.6,"sir3":11.16,"sir3_son":14.08,"sir4":14.64,"sir4_son":15.94,"bu":16.5,"bu_son":18.1,"bu2":18.66,"bu2_son":20.82,"bu3":21.38,"bu3_son":26.1,"bu4":26.66,"bu4_son":31.2,"soz":31.76,"soz_son":34.52,"g_isim0":35.08,"g_isim0_son":37.08,"g_isim1":37.64,"g_isim1_son":40.4,"d_isim":41.09,"g_kulak0":41.66,"g_kulak0_son":43.22,"g_kulak1":43.78,"g_kulak1_son":46.32,"d_kulak":47.01,"g_nokta0":47.58,"g_nokta0_son":49.14,"g_nokta1":49.7,"g_nokta1_son":51.5,"d_nokta":52.19,"g_ayir0":52.76,"g_ayir0_son":54.84,"d_ayir":55.53,"g_bagli0":56.1,"g_bagli0_son":57.98,"g_bagli1":58.54,"g_bagli1_son":60.32,"d_bagli":61.01,"g_sayfa0":61.58,"g_sayfa0_son":63.4,"g_sayfa1":63.96,"g_sayfa1_son":66.1,"d_sayfa":66.79,"coz1":67.36,"coz1_son":68.42,"coz2":68.98,"coz2_son":71.32,"k_elif1":71.76,"k_elif1_son":72.26,"k_be1":72.76,"k_be1_son":73.44,"coz3":74.26,"coz3_son":76.64,"son1":77.2,"son1_son":78.68,"son3":79.24,"son3_son":81.34,"oz0":81.9,"oz0_son":86.62,"ev":87.18,"ev_son":89.98,"gel":90.54,"gel_son":95.22,"emanet":95.78,"emanet_son":97.34};
    var liste = {};
    ['dunya', 'on', 'levha'].forEach(function (a) { liste[a] = api.yol('gorsel/' + a + '.webp'); });
    var hazir = T.yukle(liste, api.yukleniyor);
    var PG = 1696, PH = 954, AR = "'Amiri', serif", KOBALT = '#17307f', ALTIN = '#d9a93f', YESIL = '#2f7d4f';

    function ic(t, a, d) { return Math.min(1, Math.max(0, (t - a) / (d || 1))); }
    function yum(x) { return 0.5 - 0.5 * Math.cos(Math.PI * x); }
    function cik(x) { var u = 1 - x; return 1 - u * u * u; }
    function tw(t, a, d, e) { return (e || cik)(ic(t, a, d)); }
    function plaka(ad, o) { return T.ciz(ad, Object.assign({ g: PG, h: PH }, o || {})); }
    function zam(k) { return AN[k] != null ? AN[k] : null; }

    // levha: anlatımın ilk ders cümlesinden vedaya kadar
    var bas = ['hat1', 'onc1', 'bu'].map(zam).filter(function (x) { return x != null; });
    var L0 = Math.min.apply(null, bas.length ? bas : [3]) - 0.5, L1 = zam('ev') || 1e9;

    // her dizi için harf öğeleri ve yerleri
    var G = (CFG.goster || []).map(function (g) {
      var n = g.m.length, satir = n > 8 ? Math.ceil(n / 10) : 1, sutun = Math.ceil(n / satir);
      var boy = g.kucuk ? (n > 8 ? 86 : 120) : n <= 2 ? 230 : n <= 3 ? 200 : n <= 4 ? 170 : n <= 6 ? 140 : 120;
      var aralik = Math.min(g.kucuk ? 104 : 300, 980 / sutun);
      var ogeler = g.m.map(function (m, i) {
        var s = Math.floor(i / sutun), j = i % sutun, bu = Math.min(sutun, n - s * sutun);
        var e = E2('text', { 'text-anchor': 'middle', direction: 'rtl', 'font-family': AR, 'font-size': boy, fill: KOBALT, opacity: 0 }, svg);
        e.textContent = m; e.setAttribute('lang', 'ar');
        // sağdan sola: ilk öğe sağda
        return { e: e, x: 800 + ((bu - 1) / 2 - j) * aralik, y: 400 + (s - (satir - 1) / 2) * (boy * 1.25) + boy * 0.3 };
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
      if (lv > 0.002) T.ciz('levha', { x: 800, y: 350 + (1 - lv) * 600, g: 1180, d: 0, o: Math.min(1, lv * 1.5), parilti: 0.5 });
      T.izBitir();
      var isikVar = false;
      G.forEach(function (gg) {
        var g = gg.g, A_ = zam(g.a), B_ = zam(g.b);
        var o = (A_ == null || B_ == null || acik) ? 0 : tw(t, A_ - 0.2, 0.5) * (1 - tw(t, B_ - 0.25, 0.3)) * lv;
        var hangi = -1;
        (g.isik || []).forEach(function (s) { var z = zam(s[0]); if (z != null && t >= z - 0.1) hangi = s[1]; });
        gg.o.forEach(function (it, i) {
          var vurgu = hangi === i, sonuk = g.isik && hangi >= 0 && !vurgu;
          it.e.setAttribute('fill', g.yesil ? YESIL : vurgu ? '#0e2466' : KOBALT);
          yer(it.e, it.x, it.y + (vurgu ? Math.sin(a * 2.2) * 4 : 0), o * (sonuk ? 0.42 : 1), vurgu ? 1.12 : 1);
          if (vurgu && o > 0.05) { isikVar = true; yer(elmas, it.x, it.y + 70, o, 1); }
        });
      });
      if (!isikVar) elmas.setAttribute('opacity', 0);
    }
    return { hazir: hazir, ciz: ciz };
  };
})();
