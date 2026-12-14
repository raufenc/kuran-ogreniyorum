/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-13): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri {a, b, m:[...], isik:[[olay, sıra]], yesil, kucuk}. Diziler sağdan sola dizilir.
   Durak açıkken levhadaki yazı çekilir, durağın harf satırı levhanın ortasına (okumaY) oturur. İnsan figürü yoktur. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-10","goster":[{"a":"p0","b":"sen0","m":["خ","ص","ض","ط","ظ","غ","ق"],"isik":[["ad0",0],["ad1",1],["ad2",2],["ad3",3],["ad4",4],["ad5",5],["ad6",6]],"kucuk":true},{"a":"sen0","b":"f0","m":["خ","ص","ض","ط","ظ","غ","ق"],"yesil":true,"kucuk":true},{"a":"f2","b":"f3","m":["س","ص"],"isik":[["f2",0],["k_sin1_son",1]]},{"a":"f3","b":"f4","m":["ت","ط"],"isik":[["f3",0],["k_te1_son",1]]},{"a":"f4","b":"g_ikili0","m":["ك","ق"],"isik":[["f4",0],["k_kef1_son",1]]},{"a":"coz2","b":"son1","m":["ص"]},{"a":"oz0","b":"ev","m":["خ","ص","ض","ط","ظ","غ","ق"],"yesil":true,"kucuk":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.39,"w0_son":2.41,"w1":2.97,"w1_son":4.99,"sir1":5.55,"sir1_son":6.31,"sir2":6.87,"sir2_son":9.97,"sir3":10.53,"sir3_son":15.49,"sir4":16.05,"sir4_son":17.25,"hat1":17.81,"hat1_son":19.33,"hat2":19.89,"hat2_son":21.77,"d_hatirla":22.46,"onc1":23.03,"onc1_son":24.37,"onc2":24.93,"onc2_son":27.27,"d_onceden":27.96,"bu":28.53,"bu_son":29.61,"bu2":30.17,"bu2_son":33.41,"soz":33.97,"soz_son":37.51,"p0":38.07,"p0_son":39.25,"p1":39.81,"p1_son":42.91,"p2":43.47,"p2_son":45.81,"p3":46.37,"p3_son":49.15,"ad0":49.71,"ad0_son":49.97,"k_kl_hi1":50.41,"k_kl_hi1_son":51.33,"ad1":52.25,"ad1_son":52.63,"k_kl_sad1":53.07,"k_kl_sad1_son":54.33,"ad2":55.25,"ad2_son":55.61,"k_kl_dad1":56.05,"k_kl_dad1_son":57.29,"ad3":58.21,"ad3_son":58.43,"k_kl_ti1":58.87,"k_kl_ti1_son":59.56,"ad4":60.48,"ad4_son":60.7,"k_kl_zi1":61.14,"k_kl_zi1_son":62.07,"ad5":62.99,"ad5_son":63.53,"k_kl_gayn1":63.97,"k_kl_gayn1_son":64.97,"ad6":65.89,"ad6_son":66.27,"k_kl_kaf1":66.71,"k_kl_kaf1_son":67.56,"sen0":68.48,"sen0_son":70.2,"f0":76.76,"f0_son":78.9,"f1":79.46,"f1_son":82.98,"f2":83.54,"f2_son":85.38,"k_sin1":85.82,"k_sin1_son":86.71,"k_kl_sad2":87.31,"k_kl_sad2_son":88.57,"f3":89.29,"f3_son":90.99,"k_te1":91.43,"k_te1_son":92.14,"k_kl_ti2":92.74,"k_kl_ti2_son":93.43,"f4":94.15,"f4_son":96.01,"k_kef1":96.45,"k_kef1_son":97.29,"k_kl_kaf2":97.89,"k_kl_kaf2_son":98.74,"f5":99.46,"f5_son":104.54,"g_ikili0":105.1,"g_ikili0_son":106.24,"g_ikili1":106.8,"g_ikili1_son":110.08,"d_ikili":110.77,"g_ayir0":111.34,"g_ayir0_son":112.96,"g_ayir1":113.52,"g_ayir1_son":114.64,"d_ayir":115.33,"g_av0":115.9,"g_av0_son":116.8,"g_av1":117.36,"g_av1_son":120.76,"d_av":121.45,"g_birlikte0":122.02,"g_birlikte0_son":124.02,"g_birlikte1":124.58,"g_birlikte1_son":126.62,"d_birlikte":127.31,"g_tek0":127.88,"g_tek0_son":129.36,"g_tek1":129.92,"g_tek1_son":132.52,"d_tek":133.21,"coz1":133.78,"coz1_son":134.76,"coz2":135.32,"coz2_son":138.38,"k_kl_sad3":138.82,"k_kl_sad3_son":140.08,"coz3":140.8,"coz3_son":143.54,"son1":144.1,"son1_son":145.52,"son3":146.08,"son3_son":148.48,"oz0":149.04,"oz0_son":156.84,"oz1":157.4,"oz1_son":159.94,"ev":160.5,"ev_son":163.9,"gel":164.46,"gel_son":168.0,"emanet":168.56,"emanet_son":170.04};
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
