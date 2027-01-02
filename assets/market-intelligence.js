(function(){
var lang=(document.documentElement.lang||'en').slice(0,2);
var months={en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
fr:['Janv.','Févr.','Mars','Avr.','Mai','Juin','Juil.','Août','Sept.','Oct.','Nov.','Déc.'],
ar:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
zh:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']}[lang]||[];
var guide={
en:{loss:'Negative margin. Procurement at this price is not recommended; renegotiation or deferral should be considered.',thin:'Limited margin. Deferral, renegotiation or partial sale to a confirmed buyer should be considered.',healthyPeak:'Favourable margin during the principal procurement period. Procurement should proceed only after quality testing and confirmation of payment terms.',healthyLean:'Favourable margin outside the principal procurement period. Retention or partial sale may be considered, subject to storage and finance costs.'},
fr:{loss:'Signal de perte. N’achetez pas à ce prix ; renégociez ou attendez.',thin:'Marge faible. Attendez, négociez ou vendez en parties avec acheteur confirmé.',healthyPeak:'Marge saine en pleine saison. Achetez après test qualité et paiement confirmé.',healthyLean:'Marge saine hors saison. Stockez ou vendez en parties ; surveillez les coûts.'},
ar:{loss:'إشارة خسارة. لا تشترِ بهذا السعر؛ أعد التفاوض أو انتظر.',thin:'هامش ضعيف. انتظر أو تفاوض أو بع على أجزاء لمشترٍ مؤكد فقط.',healthyPeak:'هامش صحي في ذروة الموسم. اشترِ فقط بعد اختبار الجودة وتأكيد الدفع.',healthyLean:'هامش صحي خارج الذروة. احتفظ أو بع على أجزاء وراقب تكاليف التخزين والتمويل.'},
zh:{loss:'亏损信号。不要以此价格买入；重新谈判或等待。',thin:'利润薄。等待、谈判，或仅在买家确认后分批出售。',healthyPeak:'旺季利润健康。质量测试和付款条件确认后再买入。',healthyLean:'淡季利润健康。持有或分批出售；注意仓储和融资成本。'}}[lang];
var data=[
{key:'cashew',hot:[1,2,3],mid:[0,4,5],
 en:['Raw cashew nuts','Principal procurement period: February–April','Raw cashew nuts supplied to processors in Vietnam and India. Valuation is determined principally by kernel outturn ratio, nut count and moisture content.','KOR 45–48 lbs, nut count, moisture 10% maximum, SGS inspection.','Vietnam and India processors, exporters'],
 fr:['Noix de cajou brutes','Achat principal févr.–avr.','Noix de cajou brutes pour les transformateurs du Vietnam et de l’Inde. Le prix dépend du KOR, du calibre et de l’humidité.','KOR 45–48 lbs, calibre, humidité 10 % maximum, inspection SGS.','Transformateurs du Vietnam et de l’Inde, exportateurs'],
 ar:['الكاجو الخام','ذروة الشراء فبراير–أبريل','كاجو خام لمصانع فيتنام والهند. يتحدد السعر بـ KOR وعدد الحبات والرطوبة.','KOR 45–48 رطلاً، عدد الحبات، رطوبة 10٪ كحد أقصى، فحص SGS.','مصانع فيتنام والهند والمصدّرون'],
 zh:['生腰果','采购高峰 2–4月','面向越南和印度加工商的生腰果。价格由 KOR、粒数和水分决定。','KOR 45–48 lbs、粒数、水分最高10%、SGS检验。','越南和印度加工商、出口商']},
{key:'soya',hot:[9,10,11],mid:[0,1],
 en:['Soyabean','Harvest period: October–December','Soyabeans for domestic crushers, feed mills and export buyers.','Moisture, foreign matter, protein and oil content.','Domestic crushers, feed mills, export buyers'],
 fr:['Soja','Récolte oct.–déc.','Soja pour triturateurs locaux, provenderies et acheteurs export.','Humidité, impuretés, protéines et huile.','Triturateurs locaux, provenderies, export'],
 ar:['فول الصويا','الحصاد أكتوبر–ديسمبر','فول صويا للمعاصر المحلية ومصانع الأعلاف ومشتري التصدير.','الرطوبة والشوائب والبروتين والزيت.','المعاصر المحلية ومصانع الأعلاف والتصدير'],
 zh:['大豆','收获 10–12月','面向国内压榨厂、饲料厂和出口买家的大豆。','水分、杂质、蛋白和含油量。','国内压榨厂、饲料厂、出口买家']},
{key:'cocoa',hot:[9,10,11,0],mid:[3,4,5,6],
 en:['Cocoa beans','Main crop: October–December','Cocoa beans for exporters and processors, with a light crop from April to July.','Fermentation, grade, moisture and traceability.','Exporters, processors, European and United States buyers'],
 fr:['Fèves de cacao','Récolte principale oct.–déc.','Fèves de cacao pour exportateurs et transformateurs, petite récolte avr.–juil.','Fermentation, grade, humidité et traçabilité.','Exportateurs, transformateurs, Europe et USA'],
 ar:['حبوب الكاكاو','المحصول الرئيسي أكتوبر–ديسمبر','حبوب كاكاو للمصدّرين والمصانع، مع محصول خفيف أبريل–يوليو.','التخمير والدرجة والرطوبة والتتبع.','المصدّرون والمصانع ومشتري أوروبا وأمريكا'],
 zh:['可可豆','主季 10–12月','面向出口商和加工商的可可豆，4–7月为小季。','发酵、等级、水分和可追溯性。','出口商、加工商、欧洲和美国买家']},
{key:'sesame',hot:[9,10,11,0],mid:[1,2],
 en:['Sesame / beniseed','Principal procurement period: October–January','Sesame supplied to buyers in China, Japan, Türkiye and other export markets. Cleaned, laboratory-tested lots command stronger valuations.','Purity, moisture, colour, foreign matter and laboratory testing.','China, Japan, Türkiye and other export buyers'],
 fr:['Sésame / beniseed','Achat principal oct.–janv.','Sésame pour la Chine, le Japon, la Turquie et l’export. Les lots nettoyés et testés valent mieux.','Pureté, humidité, couleur, impuretés et test laboratoire.','Chine, Japon, Turquie et export'],
 ar:['السمسم','ذروة الشراء أكتوبر–يناير','سمسم للصين واليابان وتركيا ومشتري التصدير. الدفعات المنظفة والمفحوصة مخبرياً تحصل على سعر أفضل.','النقاء والرطوبة واللون والشوائب والفحص المخبري.','الصين واليابان وتركيا والتصدير'],
 zh:['芝麻','采购高峰 10–1月','面向中国、日本、土耳其等出口买家的芝麻。清选并经实验室检测的批次价格更好。','纯度、水分、颜色、杂质和实验室检测。','中国、日本、土耳其和出口买家']},
{key:'hibiscus',hot:[10,11,0,1],mid:[2,3],
 en:['Hibiscus / zobo','Selling season: November–April','Hibiscus for beverage and food buyers in Mexico, the United States and Europe. Container volume utilisation makes grade and packing material to valuation.','Whole flower percentage, broken percentage, colour, cleanliness and packing.','buyers in Mexico, the United States and Europe'],
 fr:['Hibiscus / zobo','Saison de vente nov.–avr.','Hibiscus pour le Mexique, les USA et l’Europe. Volumineux en conteneur : grade et emballage comptent.','Fleurs entières, casse, couleur, propreté et emballage.','Mexique, USA et Europe'],
 ar:['الكركديه','موسم البيع نوفمبر–أبريل','كركديه لمشتري المكسيك وأمريكا وأوروبا. حجمه كبير في الحاوية، لذا الدرجة والتعبئة مهمتان.','نسبة الزهرة الكاملة والكسر واللون والنظافة والتعبئة.','المكسيك وأمريكا وأوروبا'],
 zh:['木槿','销售季 11–4月','面向墨西哥、美国和欧洲饮料食品买家的木槿。集装箱体积大，等级和包装很重要。','整花比例、破碎率、颜色、清洁度和包装。','墨西哥、美国和欧洲买家']},
{key:'paddy',hot:[9,10,11],mid:[3,4],
 en:['Paddy rice','Wet-season harvest: October–December','Paddy rice for domestic mills and processors. Dry-season production occurs around April–May in irrigated areas.','Moisture, variety, foreign matter and milling recovery.','Domestic rice mills and processors'],
 fr:['Riz paddy','Récolte humide oct.–déc.','Riz paddy pour rizeries et transformateurs locaux. Récolte sèche vers avr.–mai en zones irriguées.','Humidité, variété, impuretés et rendement à l’usinage.','Rizeries et transformateurs locaux'],
 ar:['الأرز الشعير','حصاد الموسم الرطب أكتوبر–ديسمبر','أرز شعير للمطاحن والمصانع المحلية. محصول موسم جاف حول أبريل–مايو في مناطق الري.','الرطوبة والصنف والشوائب ونسبة الطحن.','مطاحن الأرز والمصانع المحلية'],
 zh:['稻谷','雨季收获 10–12月','面向国内米厂和加工商的稻谷。灌溉区旱季作物约在4–5月。','水分、品种、杂质和出米率。','国内米厂和加工商']}
];
var current=data[0];
var tabs=document.getElementById('miTabs');
function fmt(n){return '₦'+Math.round(n).toLocaleString('en-NG');}
function calc(){
 var buy=+document.getElementById('miBuy').value||0,sell=+document.getElementById('miSell').value||0,
 cost=+document.getElementById('miCost').value||0,loss=+document.getElementById('miLoss').value||0,
 qty=+document.getElementById('miQty').value||0;
 var perKg=sell*(1-loss/100)-buy-cost;
 document.getElementById('miPerKg').textContent=fmt(perKg)+'/kg';
 document.getElementById('miPerMt').textContent=fmt(perKg*1000)+'/metric tonne';
 document.getElementById('miTotal').textContent=fmt(perKg*1000*qty);
 var m=new Date().getMonth(),peak=current.hot.indexOf(m)>-1;
 document.getElementById('miGuide').textContent=perKg<=0?guide.loss:(perKg<50?guide.thin:(peak?guide.healthyPeak:guide.healthyLean));
}
function show(item,btn){
 current=item;
 var t=item[lang]||item.en;
 document.querySelectorAll('.mi-tabs button').forEach(function(b){b.classList.remove('active');b.setAttribute('aria-selected','false');});
 if(btn){btn.classList.add('active');btn.setAttribute('aria-selected','true');}
 document.getElementById('miSignal').textContent=t[1];
 document.getElementById('miTitle').textContent=t[0];
 document.getElementById('miDesc').textContent=t[2];
 document.getElementById('miSpec').textContent=t[3];
 document.getElementById('miBuyers').textContent=t[4];
 document.getElementById('miMonths').innerHTML=months.map(function(m,i){
   var c=item.hot.indexOf(i)>-1?'hot':(item.mid.indexOf(i)>-1?'mid':'');
   return '<div class="mi-month '+c+'">'+m+'</div>';}).join('');
 calc();
}
data.forEach(function(item,i){
 var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');
 b.textContent=(item[lang]||item.en)[0];
 b.addEventListener('click',function(){show(item,b);});
 tabs.appendChild(b);
 if(i===0)show(item,b);
});
['miBuy','miSell','miCost','miLoss','miQty'].forEach(function(id){
 document.getElementById(id).addEventListener('input',calc);
});
calc();
})();
