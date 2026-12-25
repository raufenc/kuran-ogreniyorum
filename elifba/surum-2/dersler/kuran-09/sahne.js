/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-13): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri {a, b, m:[...], isik:[[olay, sıra]], yesil, kucuk}. Diziler sağdan sola dizilir.
   Durak açıkken levhadaki yazı çekilir, durağın harf satırı levhanın ortasına (okumaY) oturur. İnsan figürü yoktur. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-09","goster":[{"a":"p0","b":"f0","m":["ث","ذ","ظ"],"isik":[["ad0",0],["ad1",1],["ad2",2]]},{"a":"f4","b":"f5","m":["ث","س"],"isik":[["f4",0],["k_sin1",1]]},{"a":"f5","b":"g_ikili0","m":["ذ","ز"],"isik":[["f5",0],["k_ze1",1]]},{"a":"oz0","b":"ev","m":["ث","ذ","ظ"],"yesil":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.4,"w0_son":3.68,"w1":4.24,"w1_son":5.72,"hat1":6.28,"hat1_son":7.78,"hat2":8.34,"hat2_son":10.22,"d_hatirla":10.91,"onc1":11.48,"onc1_son":12.76,"onc2":13.32,"onc2_son":15.74,"d_onceden":16.43,"bu":17.0,"bu_son":17.98,"bu2":18.54,"bu2_son":20.44,"soz":21.0,"soz_son":24.84,"p0":25.4,"p0_son":27.48,"p1":28.04,"p1_son":31.68,"p2":32.24,"p2_son":34.26,"ad0":34.82,"ad0_son":35.8,"k_p_se1":36.24,"k_p_se1_son":37.15,"k_p_se2":37.85,"k_p_se2_son":38.76,"sen0":39.38,"sen0_son":39.98,"ad1":42.74,"ad1_son":44.06,"k_p_zel1":44.5,"k_p_zel1_son":45.5,"k_p_zel2":46.2,"k_p_zel2_son":47.2,"sen1":47.82,"sen1_son":48.46,"ad2":51.22,"ad2_son":52.48,"k_p_zi1":52.92,"k_p_zi1_son":53.85,"kal":54.67,"kal_son":56.79,"k_p_zi2":57.23,"k_p_zi2_son":58.16,"sen2":58.78,"sen2_son":59.36,"f0":62.12,"f0_son":63.52,"f1":64.08,"f1_son":66.1,"f2":66.66,"f2_son":71.3,"f3":71.86,"f3_son":72.52,"f4":73.08,"f4_son":74.98,"k_p_se3":75.42,"k_p_se3_son":76.33,"k_sin1":76.93,"k_sin1_son":77.82,"f5":78.54,"f5_son":80.5,"k_p_zel3":80.94,"k_p_zel3_son":81.94,"k_ze1":82.54,"k_ze1_son":83.34,"f6":84.06,"f6_son":87.06,"f7":87.62,"f7_son":89.74,"g_ikili0":90.3,"g_ikili0_son":92.14,"g_ikili1":92.7,"g_ikili1_son":94.82,"d_ikili":95.51,"g_ayir0":96.08,"g_ayir0_son":97.72,"g_ayir1":98.28,"g_ayir1_son":99.54,"d_ayir":100.23,"g_av0":100.8,"g_av0_son":101.72,"g_av1":102.28,"g_av1_son":105.24,"d_av":105.93,"g_birlikte0":106.5,"g_birlikte0_son":108.42,"g_birlikte1":108.98,"g_birlikte1_son":111.0,"d_birlikte":111.69,"g_tek0":112.26,"g_tek0_son":113.78,"g_tek1":114.34,"g_tek1_son":118.26,"d_tek":118.95,"son1":119.52,"son1_son":120.94,"son3":121.5,"son3_son":123.58,"oz0":124.14,"oz0_son":127.18,"oz1":127.74,"oz1_son":130.28,"ev":130.84,"ev_son":134.12,"gel":134.68,"gel_son":137.0,"emanet":137.56,"emanet_son":139.04};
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
      if (/^sira-/.test(acik || '')) acik = null;   // "Sen de söyle": çocuğun söyleyeceği harf levhada kalır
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
