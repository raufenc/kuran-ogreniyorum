/* Kur'ân Yolu alıştırma dersi sahnesi (Ders 9-13): "Yaşayan Minyatür". Yeni harf yok, nesne yok.
   Dersin dünyası arkada, ön plan önde; anlatım boyunca ortada levha durur. CFG.goster: anlatıcının cümlelerine
   bağlı harf dizileri {a, b, m:[...], isik:[[olay, sıra]], yesil, kucuk}. Diziler sağdan sola dizilir.
   Durak açıkken levhadaki yazı çekilir, durağın harf satırı levhanın ortasına (okumaY) oturur. İnsan figürü yoktur. */
(function () {
  'use strict';
  var DO = window.DO;
  var CFG = {"id":"kuran-14","goster":[{"a":"bu","b":"p0","m":["خ","س","غ","ن","ب"]},{"a":"oz0","b":"ev","m":["ذ","ص","ق","و","ت"],"yesil":true}]};
  DO.KodDersSahne[CFG.id] = function (api) {
    var T = api.tuval, svg = api.svg, E2 = api.ciz.ogeler;
    var AN = {"w0":0.41,"w0_son":2.97,"w1":3.53,"w1_son":6.57,"onc1":7.13,"onc1_son":8.45,"onc2":9.01,"onc2_son":11.93,"d_onceden":12.62,"bu":13.19,"bu_son":17.11,"bu2":17.67,"bu2_son":22.53,"soz":23.09,"soz_son":26.57,"p0":27.01,"p0_son":31.25,"p1":31.57,"p1_son":36.47,"g_sayfa0":37.03,"g_sayfa0_son":37.85,"d_sayfa":38.54,"g_kulak0":39.11,"g_kulak0_son":39.97,"g_kulak1":40.53,"g_kulak1_son":43.77,"d_kulak":44.46,"g_ayir0":45.03,"g_ayir0_son":46.77,"g_ayir1":47.33,"g_ayir1_son":48.63,"d_ayir":49.32,"g_av0":49.89,"g_av0_son":50.79,"g_av1":51.35,"g_av1_son":54.79,"d_av":55.48,"g_tek0":56.05,"g_tek0_son":57.49,"g_tek1":58.05,"g_tek1_son":60.71,"d_tek":61.4,"g_hiz0":61.97,"g_hiz0_son":62.71,"g_hiz1":63.27,"g_hiz1_son":66.41,"d_hiz":67.1,"son1":67.67,"son1_son":69.11,"son3":69.67,"son3_son":71.39,"oz0":71.95,"oz0_son":74.59,"ev":75.15,"ev_son":78.21,"gel":78.77,"gel_son":81.51,"emanet":82.07,"emanet_son":83.59};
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
