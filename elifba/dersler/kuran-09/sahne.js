/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-13): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri {a, b, m:[...], isik:[[olay, sıra]], yesil, kucuk}. Diziler sağdan sola dizilir.
   Durak açıkken levhadaki yazı çekilir, durağın harf satırı levhanın ortasına (okumaY) oturur. İnsan figürü yoktur. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-09","goster":[{"a":"p0","b":"f0","m":["ث","ذ","ظ"],"isik":[["ad0",0],["ad1",1],["ad2",2]]},{"a":"f4","b":"f5","m":["ث","س"],"isik":[["f4",0],["k_sin1",1]]},{"a":"f5","b":"g_ikili0","m":["ذ","ز"],"isik":[["f5",0],["k_ze1",1]]},{"a":"coz2","b":"son1","m":["ث"]},{"a":"oz0","b":"ev","m":["ث","ذ","ظ"],"yesil":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.4,"w0_son":3.68,"w1":4.24,"w1_son":5.72,"sir1":6.28,"sir1_son":7.06,"sir2":7.62,"sir2_son":10.06,"sir3":10.62,"sir3_son":15.12,"sir4":15.68,"sir4_son":16.84,"hat1":17.4,"hat1_son":18.9,"hat2":19.46,"hat2_son":21.34,"d_hatirla":22.03,"onc1":22.6,"onc1_son":23.88,"onc2":24.44,"onc2_son":26.86,"d_onceden":27.55,"bu":28.12,"bu_son":29.1,"bu2":29.66,"bu2_son":31.56,"soz":32.12,"soz_son":35.96,"p0":36.52,"p0_son":38.6,"p1":39.16,"p1_son":42.8,"p2":43.36,"p2_son":45.38,"ad0":45.94,"ad0_son":46.92,"k_p_se1":47.36,"k_p_se1_son":48.27,"k_p_se2":48.97,"k_p_se2_son":49.88,"sen0":50.5,"sen0_son":51.1,"ad1":53.86,"ad1_son":55.18,"k_p_zel1":55.62,"k_p_zel1_son":56.62,"k_p_zel2":57.32,"k_p_zel2_son":58.32,"sen1":58.94,"sen1_son":59.58,"ad2":62.34,"ad2_son":63.6,"k_p_zi1":64.04,"k_p_zi1_son":64.97,"kal":65.79,"kal_son":67.91,"k_p_zi2":68.35,"k_p_zi2_son":69.28,"sen2":69.9,"sen2_son":70.48,"f0":73.24,"f0_son":74.64,"f1":75.2,"f1_son":77.22,"f2":77.78,"f2_son":82.42,"f3":82.98,"f3_son":83.64,"f4":84.2,"f4_son":86.1,"k_p_se3":86.54,"k_p_se3_son":87.45,"k_sin1":88.05,"k_sin1_son":88.94,"f5":89.66,"f5_son":91.62,"k_p_zel3":92.06,"k_p_zel3_son":93.06,"k_ze1":93.66,"k_ze1_son":94.46,"f6":95.18,"f6_son":98.18,"f7":98.74,"f7_son":100.86,"g_ikili0":101.42,"g_ikili0_son":103.26,"g_ikili1":103.82,"g_ikili1_son":105.94,"d_ikili":106.63,"g_ayir0":107.2,"g_ayir0_son":108.84,"g_ayir1":109.4,"g_ayir1_son":110.66,"d_ayir":111.35,"g_av0":111.92,"g_av0_son":112.84,"g_av1":113.4,"g_av1_son":116.36,"d_av":117.05,"g_birlikte0":117.62,"g_birlikte0_son":119.54,"g_birlikte1":120.1,"g_birlikte1_son":122.12,"d_birlikte":122.81,"g_tek0":123.38,"g_tek0_son":124.9,"g_tek1":125.46,"g_tek1_son":129.38,"d_tek":130.07,"coz1":130.64,"coz1_son":131.66,"coz2":132.22,"coz2_son":135.14,"k_p_se4":135.58,"k_p_se4_son":136.49,"coz3":137.21,"coz3_son":140.47,"son1":141.03,"son1_son":142.45,"son3":143.01,"son3_son":145.09,"oz0":145.65,"oz0_son":148.69,"oz1":149.25,"oz1_son":151.79,"ev":152.35,"ev_son":155.63,"gel":156.19,"gel_son":158.51,"emanet":159.07,"emanet_son":160.55};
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
