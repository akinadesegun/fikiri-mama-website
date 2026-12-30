/* Market reference prices: reads a published Google Sheet CSV when configured.
   Sheet columns: key,price,unit,source,date  (keys: cashew,soya,maize,cocoa,sesame,sorghum,hibiscus,ginger)
   If no sheet is configured or it cannot be reached, the table already on the page stays. */
(function () {
  var url = window.FM_PRICES_CSV;
  var tbody = document.getElementById('price-rows');
  if (!url || !tbody) return;
  var names = {
    en: {cashew:'Raw cashew nuts',soya:'Soya beans',maize:'Maize',cocoa:'Cocoa beans',sesame:'Sesame',sorghum:'Sorghum',hibiscus:'Hibiscus',ginger:'Ginger'},
    fr: {cashew:'Noix de cajou brutes',soya:'Graines de soja',maize:'Maïs',cocoa:'Fèves de cacao',sesame:'Sésame',sorghum:'Sorgho',hibiscus:'Hibiscus',ginger:'Gingembre'},
    ar: {cashew:'الكاجو الخام',soya:'فول الصويا',maize:'الذرة',cocoa:'حبوب الكاكاو',sesame:'السمسم',sorghum:'الذرة الرفيعة',hibiscus:'الكركديه',ginger:'الزنجبيل'},
    zh: {cashew:'生腰果',soya:'大豆',maize:'玉米',cocoa:'可可豆',sesame:'芝麻',sorghum:'高粱',hibiscus:'洛神花',ginger:'生姜'}
  };
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var dict = names[lang] || names.en;
  fetch(url).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (csv) {
    var lines = csv.trim().split(/\r?\n/).slice(1).filter(Boolean);
    if (!lines.length) return;
    var html = '', latest = '';
    lines.forEach(function (line) {
      var c = line.split(',').map(function (x) { return x.trim().replace(/^"|"$/g, ''); });
      if (!dict[c[0]]) return;
      html += '<tr><td><b>' + dict[c[0]] + '</b></td><td class="price">₦ ' + c[1] + ' <small>' + c[2] + '</small></td><td>' + c[3] + '</td><td>' + c[4] + '</td></tr>';
      latest = c[4];
    });
    if (html) {
      tbody.innerHTML = html;
      var u = document.querySelector('[data-price-updated]');
      if (u && latest) u.textContent = latest;
    }
  }).catch(function () { /* keep the table already on the page */ });
})();
