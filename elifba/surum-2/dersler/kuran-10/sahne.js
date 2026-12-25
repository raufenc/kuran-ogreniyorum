/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-13): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri {a, b, m:[...], isik:[[olay, sıra]], yesil, kucuk}. Diziler sağdan sola dizilir.
   Durak açıkken levhadaki yazı çekilir, durağın harf satırı levhanın ortasına (okumaY) oturur. İnsan figürü yoktur. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-10","goster":[{"a":"p0","b":"sen0","m":["خ","ص","ض","ط","ظ","غ","ق"],"isik":[["ad0",0],["ad1",1],["ad2",2],["ad3",3],["ad4",4],["ad5",5],["ad6",6]],"kucuk":true},{"a":"sen0","b":"f0","m":["خ","ص","ض","ط","ظ","غ","ق"],"yesil":true,"kucuk":true},{"a":"f2","b":"f3","m":["س","ص"],"isik":[["f2",0],["k_sin1_son",1]]},{"a":"f3","b":"f4","m":["ت","ط"],"isik":[["f3",0],["k_te1_son",1]]},{"a":"f4","b":"g_ikili0","m":["ك","ق"],"isik":[["f4",0],["k_kef1_son",1]]},{"a":"oz0","b":"ev","m":["خ","ص","ض","ط","ظ","غ","ق"],"yesil":true,"kucuk":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.39,"w0_son":2.41,"w1":2.97,"w1_son":4.99,"hat1":5.55,"hat1_son":7.07,"hat2":7.63,"hat2_son":9.51,"d_hatirla":10.2,"onc1":10.77,"onc1_son":12.11,"onc2":12.67,"onc2_son":15.01,"d_onceden":15.7,"bu":16.27,"bu_son":17.35,"bu2":17.91,"bu2_son":21.15,"soz":21.71,"soz_son":25.25,"p0":25.81,"p0_son":26.99,"p1":27.55,"p1_son":30.65,"p2":31.21,"p2_son":33.55,"p3":34.11,"p3_son":36.89,"ad0":37.45,"ad0_son":37.71,"k_kl_hi1":38.15,"k_kl_hi1_son":39.07,"ad1":39.99,"ad1_son":40.37,"k_kl_sad1":40.81,"k_kl_sad1_son":42.07,"ad2":42.99,"ad2_son":43.35,"k_kl_dad1":43.79,"k_kl_dad1_son":45.03,"ad3":45.95,"ad3_son":46.17,"k_kl_ti1":46.61,"k_kl_ti1_son":47.3,"ad4":48.22,"ad4_son":48.44,"k_kl_zi1":48.88,"k_kl_zi1_son":49.81,"ad5":50.73,"ad5_son":51.27,"k_kl_gayn1":51.71,"k_kl_gayn1_son":52.71,"ad6":53.63,"ad6_son":54.01,"k_kl_kaf1":54.45,"k_kl_kaf1_son":55.3,"sen0":56.22,"sen0_son":57.94,"f0":64.5,"f0_son":66.64,"f1":67.2,"f1_son":70.72,"f2":71.28,"f2_son":73.12,"k_sin1":73.56,"k_sin1_son":74.45,"k_kl_sad2":75.05,"k_kl_sad2_son":76.31,"f3":77.03,"f3_son":78.73,"k_te1":79.17,"k_te1_son":79.88,"k_kl_ti2":80.48,"k_kl_ti2_son":81.17,"f4":81.89,"f4_son":83.75,"k_kef1":84.19,"k_kef1_son":85.03,"k_kl_kaf2":85.63,"k_kl_kaf2_son":86.48,"f5":87.2,"f5_son":92.28,"g_ikili0":92.84,"g_ikili0_son":93.98,"g_ikili1":94.54,"g_ikili1_son":97.82,"d_ikili":98.51,"g_ayir0":99.08,"g_ayir0_son":100.7,"g_ayir1":101.26,"g_ayir1_son":102.38,"d_ayir":103.07,"g_av0":103.64,"g_av0_son":104.54,"g_av1":105.1,"g_av1_son":108.5,"d_av":109.19,"g_birlikte0":109.76,"g_birlikte0_son":111.76,"g_birlikte1":112.32,"g_birlikte1_son":114.36,"d_birlikte":115.05,"g_tek0":115.62,"g_tek0_son":117.1,"g_tek1":117.66,"g_tek1_son":120.26,"d_tek":120.95,"son1":121.52,"son1_son":122.94,"son3":123.5,"son3_son":125.9,"oz0":126.46,"oz0_son":134.26,"oz1":134.82,"oz1_son":137.36,"ev":137.92,"ev_son":141.32,"gel":141.88,"gel_son":145.42,"emanet":145.98,"emanet_son":147.46};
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
