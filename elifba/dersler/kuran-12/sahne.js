/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-13): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri {a, b, m:[...], isik:[[olay, sıra]], yesil, kucuk}. Diziler sağdan sola dizilir.
   Durak açıkken levhadaki yazı çekilir, durağın kendi harfleri görünür. İnsan figürü yoktur. Harfler yazıdır. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-12","goster":[{"a":"bu","b":"p0","m":["خ","س","غ","ن","ب"]},{"a":"coz2","b":"son1","m":["م"]},{"a":"oz0","b":"ev","m":["ذ","ص","ق","و","ت"],"yesil":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.41,"w0_son":2.97,"w1":3.53,"w1_son":6.57,"sir1":7.13,"sir1_son":7.87,"sir2":8.43,"sir2_son":11.87,"sir3":12.43,"sir3_son":16.47,"sir4":17.03,"sir4_son":18.23,"onc1":18.79,"onc1_son":20.11,"onc2":20.67,"onc2_son":23.59,"d_onceden":24.28,"bu":24.85,"bu_son":28.77,"bu2":29.33,"bu2_son":34.19,"soz":34.75,"soz_son":38.23,"p0":38.79,"p0_son":42.23,"p1":42.79,"p1_son":47.69,"g_sayfa0":48.25,"g_sayfa0_son":49.07,"d_sayfa":49.76,"g_kulak0":50.33,"g_kulak0_son":51.19,"g_kulak1":51.75,"g_kulak1_son":54.99,"d_kulak":55.68,"g_ayir0":56.25,"g_ayir0_son":57.99,"g_ayir1":58.55,"g_ayir1_son":59.85,"d_ayir":60.54,"g_av0":61.11,"g_av0_son":62.01,"g_av1":62.57,"g_av1_son":66.01,"d_av":66.7,"g_tek0":67.27,"g_tek0_son":68.71,"g_tek1":69.27,"g_tek1_son":71.93,"d_tek":72.62,"g_hiz0":73.19,"g_hiz0_son":73.93,"g_hiz1":74.49,"g_hiz1_son":77.63,"d_hiz":78.32,"coz1":78.89,"coz1_son":79.91,"coz2":80.47,"coz2_son":82.67,"k_s_mim1":83.11,"k_s_mim1_son":84.21,"son1":84.93,"son1_son":86.37,"son3":86.93,"son3_son":88.65,"oz0":89.21,"oz0_son":91.85,"ev":92.41,"ev_son":95.47,"gel":96.03,"gel_son":98.77,"emanet":99.33,"emanet_son":100.85};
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
