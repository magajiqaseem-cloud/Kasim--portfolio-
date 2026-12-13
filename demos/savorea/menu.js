'use strict';
(() => {
const $=id=>document.getElementById(id);
const root=$('menu'), conc=$('concierge');
if(!root||!conc)return;
const D=[
 ['jollof',1,'Nigerian Jollof Rice',19,'Smoky party-style rice, slow-cooked in a roasted tomato and red pepper base.','long-grain rice, tomato, red pepper, onion, thyme', 'vgh','',1],
 ['suya',1,'Grilled Beef Suya',28,'Charcoal-kissed beef with an aromatic yaji crust and fresh red onion.','beef, peanut, ginger, cayenne, onion, lime','h','peanuts',1],
 ['tagine',1,'Moroccan Chicken Tagine',24,'Slow-cooked chicken with preserved lemon, olives and saffron.','chicken, carrot, courgette, olives, preserved lemon, saffron','h',''],
 ['misir',1,'Ethiopian Misir Wot',20,'Slow-simmered red lentils with berbere, served with teff injera.','red lentil, teff, berbere, garlic, onion','vgh',''],
 ['egusi',1,'Egusi & Spinach Stew',23,'A creamy West African melon-seed stew with leafy greens and pounded yam.','melon seed, spinach, tomato, palm oil, yam','vgh',''],
 ['kabsa',2,'Saudi Lamb Kabsa',31,'Spiced basmati with slow-cooked lamb, dried lime and toasted almonds.','lamb, basmati rice, dried lime, almond, tomato','h','nuts',1],
 ['machboos',2,'Emirati Seafood Machboos',36,'Prawns over fragrant rice with loomi and whole spices.','prawn, basmati rice, dried lime, cardamom, tomato','h','shellfish'],
 ['lebanese-grill',2,'Lebanese Mixed Grill',38,'Lamb kofta and chicken tawook with sumac onions and warm flatbread.','chicken, lamb, wheat flatbread, yoghurt, sumac, onion','h','wheat,milk'],
 ['mandi',2,'Roasted Chicken Mandi',37,'Spiced Yemeni rice with roast chicken and a gentle smoky finish.','chicken, basmati rice, saffron, raisin, cardamom','h',''],
 ['hummus',2,'Whipped Hummus',13,'Silky chickpeas and tahini with olive oil and warm flatbread.','chickpea, sesame, lemon, olive oil, wheat flatbread','vgh','sesame,wheat'],
 ['shawarma',2,'Chicken Shawarma',23,'Marinated chicken shaved into flatbread with garlic sauce.','chicken, garlic, wheat flatbread, yoghurt, pickle','h','wheat,milk'],
 ['pasta',3,'Mushroom Tagliatelle',28,'Silky ribbons with roasted mushrooms, tomato and aged vegetarian cheese.','wheat pasta, egg, mushroom, tomato, vegetarian cheese, cream','v','wheat,egg,milk'],
 ['pizza',3,'Margherita Pizza',22,'Blistered crust with San Marzano tomato, mozzarella and basil.','wheat flour, tomato, mozzarella, basil','v','wheat,milk'],
 ['duck',3,'French Duck à l’Orange',43,'Rosy duck breast, orange jus and a buttery potato purée.','duck, orange, potato, butter, shallot','','milk',1],
 ['seafood',3,'Mediterranean Seafood Plate',42,'Prawns, mussels and calamari with herb oil and charred lemon.','prawns, mussels, squid, olive oil, parsley, lemon','h','shellfish,molluscs'],
 ['steak',3,'Herb-Grilled Ribeye',46,'Marbled ribeye with rosemary butter and roasted baby potatoes.','beef ribeye, butter, rosemary, potato','h','milk'],
 ['mapo',4,'Sichuan Mapo Tofu',22,'Silky tofu and minced beef with chilli bean paste and fragrant Sichuan pepper.','tofu, beef, fermented bean paste, wheat, Sichuan pepper','h','soy,wheat',1],
 ['sushi',4,'Japanese Sushi Selection',35,'Salmon, tuna and avocado with seasoned sushi rice and soy.','salmon, tuna, avocado, rice, soy sauce, sesame','h','fish,soy,sesame,wheat'],
 ['biryani',4,'Indian Chicken Biryani',29,'Layered basmati, fragrant chicken and saffron under a crisp onion finish.','chicken, basmati rice, yoghurt, onion, saffron, cashew','h','milk,nuts'],
 ['thai',4,'Thai Green Chicken Curry',23,'Coconut curry with chicken, Thai basil and aubergine.','chicken, coconut milk, aubergine, fish sauce, basil, jasmine rice','h','fish'],
 ['bulgogi',4,'Korean Beef Bulgogi',32,'Thin slices of beef caramelised with pear, sesame and spring onion.','beef, pear, soy sauce, wheat, sesame, spring onion','h','soy,wheat,sesame'],
 ['burger',5,'SAVORÉA Gourmet Burger',27,'Griddled beef, aged cheddar and pickles on a toasted brioche bun.','beef, cheddar, brioche, pickle, egg, mustard','h','wheat,milk,egg,mustard',1],
 ['barbecue',5,'Oak-Smoked Beef Brisket',36,'Slow-smoked brisket with tangy barbecue glaze and crunchy slaw.','beef brisket, tomato, vinegar, cabbage, mustard, egg','h','mustard,egg'],
 ['salmon',5,'Maple-Grilled Salmon',34,'Maple-glazed salmon with charred greens and creamy mash.','salmon, maple syrup, broccolini, butter, potato','h','fish,milk'],
 ['striploin',5,'Signature New York Striploin',47,'Grilled striploin with a peppercorn cream sauce and golden potatoes.','beef, cream, black pepper, potato','h','milk'],
 ['tacos',6,'Mexican Street Tacos',21,'Charred beef, onion and coriander with lime in corn tortillas.','corn tortilla, beef, coriander, onion, lime','h',''],
 ['picanha',6,'Brazilian Grilled Picanha',42,'Sea-salted cap steak with toasted cassava flour and fresh tomato vinaigrette.','beef picanha, cassava, tomato, onion, lime','h','',1],
 ['chimichurri',6,'Argentine Chimichurri Steak',43,'Chargrilled beef with a vivid parsley, oregano and garlic chimichurri.','beef, parsley, oregano, garlic, vinegar, potato','h',''],
 ['ceviche',6,'Peruvian Citrus Ceviche',32,'Sea bass dressed in lime and ají with sweet potato and toasted corn.','sea bass, lime, ají, red onion, sweet potato, corn','h','fish'],
 ['pastry',7,'French Berry Tartlet',14,'Buttery shortcrust, vanilla custard and a crown of fresh berries.','wheat flour, butter, milk, egg, vanilla, berries','v','wheat,milk,egg',1],
 ['baklava',7,'Pistachio Baklava',13,'Thin golden filo brushed with orange-blossom syrup and pistachios.','filo, butter, pistachio, orange-blossom syrup','v','wheat,milk,nuts'],
 ['chocolate',7,'Dark Chocolate Fondant',15,'Warm chocolate cake with a molten centre and cocoa ice cream.','chocolate, cream, egg, cocoa, wheat flour','v','milk,egg,wheat'],
 ['coffee',7,'Artisan Flat White',7,'Toasted espresso with silky steamed milk.','roasted coffee, milk','v','milk'],
 ['juice',7,'Pressed Tropical Juice',9,'Mango, passion fruit and lime served over ice.','passion fruit, mango, lime','vgh',''],
 ['mocktail',7,'Emerald Citrus Mocktail',12,'An alcohol-free lime, orange and mint spritz.','orange, lime, mint, sparkling water','vgh','',1]
];
const C={
 en:['All cuisines','African','Arabian & Middle Eastern','European','Asian','North American','Latin American','Desserts & drinks'],
 ar:['جميع المطابخ','أفريقي','عربي وشرق أوسطي','أوروبي','آسيوي','أمريكي شمالي','أمريكي لاتيني','حلويات ومشروبات'],
 zh:['全部菜系','非洲风味','阿拉伯与中东风味','欧洲风味','亚洲风味','北美风味','拉丁美洲风味','甜点与饮品'],
 fr:['Toutes les cuisines','Africaine','Arabe et moyen-orientale','Européenne','Asiatique','Nord-américaine','Latino-américaine','Desserts et boissons'],
 es:['Todas las cocinas','Africana','Árabe y de Oriente Medio','Europea','Asiática','Norteamericana','Latinoamericana','Postres y bebidas']
};
const keys='menuK menuH menuP search diet currency rate cart total order safety close conK conP cuisine guests occasion ingredient wantDessert wantDrink recommend placeholder ingredientExample any vegetarian vegan halal chef view add empty noResults more shown ingredients allergens none budget greeting yourRequest suggested suggestFail party addTasting sampleReady realNo general date business birthday wedding qtyDown qtyUp limit'.split(' ');
const T={
 en:'THE MENU · SEVEN COLLECTIONS|A table without borders.|Find a familiar favourite or discover something new. This is an illustrative menu, not a real ordering service.|Search dishes|Dietary preference|Display currency|Illustrative prices and fixed demo exchange rates. No payments.|Your tasting cart|Illustrative total|Prepare sample order|Ingredients and allergens are illustrative only. Cross-contact is not assessed. Halal-friendly indicates a suggested recipe, not certification or verified sourcing.|Close|THE TASTING STUDIO · SIMULATED|Tell us what you enjoy. This rule-based demo suggests a tasting selection. Your answers aren’t sent anywhere.|Cuisine|Guests|Occasion|Favourite ingredient|Include dessert|Include a drink|Recommend a tasting|Dish, ingredient or cuisine|For example, mango|Any preference|Vegetarian|Vegan|Halal-friendly|Chef’s pick|Dish details|Add|Your cart is empty.|No dishes match. Try a different search or filter.|Show more dishes|dishes shown|Ingredients|Illustrative allergens|None listed in this sample recipe|Budget per guest|Tell me your preferences and I’ll suggest a tasting for your table.|Your preferences|Suggested tasting per guest|I couldn’t fit a tasting into those preferences. Try raising the budget or changing the cuisine or dietary filter.|Illustrative total for the table|Add this tasting for the table|Sample order prepared. Nothing was sent and no payment was taken.|Demonstration only. No order or payment is sent.|Casual dining|Date night|Business dinner|Birthday|Reception|Decrease quantity|Increase quantity|This would exceed the demo quantity limit.',
 ar:'القائمة · سبع مجموعات|مائدة بلا حدود.|اختر طبقاً مألوفاً أو جرّب نكهة جديدة. هذه قائمة توضيحية وليست خدمة طلب حقيقية.|ابحث عن طبق|التفضيلات الغذائية|عملة العرض|الأسعار وأسعار الصرف توضيحية وثابتة. لا توجد مدفوعات.|سلة التذوق|الإجمالي التوضيحي|إعداد طلب تجريبي|المكونات ومسببات الحساسية توضيحية فقط ولم يُقيّم التلامس العرضي. مناسب للحلال وصف للوصفة وليس شهادة أو تحققاً من المصدر.|إغلاق|استوديو التذوق · محاكاة|أخبرنا بما تحب. يقترح هذا العرض القائم على قواعد أطباقاً للتذوق ولا تُرسل إجاباتك.|المطبخ|الضيوف|المناسبة|المكوّن المفضّل|إضافة حلوى|إضافة مشروب|اقتراح قائمة تذوق|طبق أو مكوّن أو مطبخ|مثلاً المانجو|دون تفضيل|نباتي|نباتي صرف|مناسب للحلال|اختيار الشيف|تفاصيل الطبق|إضافة|السلة فارغة.|لا توجد أطباق مطابقة. غيّر البحث أو التصفية.|عرض المزيد|طبق ظاهر|المكونات|مسببات الحساسية التوضيحية|لا توجد مسببات مدرجة في الوصفة التجريبية|الميزانية لكل ضيف|أخبرني بتفضيلاتك لأقترح أطباق تذوّق لطاولتك.|تفضيلاتك|قائمة تذوق مقترحة لكل ضيف|لم نجد خياراً ضمن هذه التفضيلات. ارفع الميزانية أو غيّر المطبخ أو التفضيل الغذائي.|الإجمالي التوضيحي للطاولة|إضافة هذه القائمة للطاولة|تم إعداد طلب تجريبي. لم يُرسل شيء ولم يتم الدفع.|عرض توضيحي فقط، لا طلبات أو مدفوعات.|عشاء عادي|عشاء رومانسي|عشاء عمل|عيد ميلاد|حفل استقبال|إنقاص الكمية|زيادة الكمية|تتجاوز الكمية الحد المسموح في العرض.',
 zh:'菜单 · 七大系列|一桌品世界。|重温熟悉风味，或探索新滋味。此为示例菜单，非真实点餐服务。|搜索菜品|饮食偏好|显示货币|价格与固定换算汇率仅供演示，不收取任何费用。|品鉴餐篮|示例合计|生成示例订单|配料和过敏原仅为示例，未评估交叉接触。「清真友好」仅指示例配方，非清真认证或来源核实。|关闭|品鉴工作室 · 模拟|告诉我们你的喜好。此规则驱动演示会推荐品鉴搭配，答案不会被发送。|菜系|用餐人数|用餐场合|偏爱的食材|包含甜点|包含饮品|推荐品鉴搭配|菜名、食材或菜系|例如芒果|不限|蛋奶素|纯素|清真友好|主厨推荐|菜品详情|加入|餐篮为空。|没有符合条件的菜品，请尝试其他搜索或筛选。|查看更多菜品|道菜品已显示|配料|示例过敏原|此示例配方未列出过敏原|人均预算|告诉我你的偏好，为全桌搭配一份品鉴菜单。|你的偏好|每位宾客的推荐菜品|未找到符合条件的搭配，请提高预算或调整菜系和饮食偏好。|全桌示例总价|为全桌加入此搭配|已生成示例订单。未发送，也未收费。|仅供演示，不发送订单或付款。|日常用餐|浪漫约会|商务晚宴|生日|招待会|减少数量|增加数量|超出演示的数量上限。',
 fr:'LE MENU · SEPT COLLECTIONS|Une table sans frontières.|Retrouvez un plat familier ou découvrez une autre saveur. Ce menu est illustratif et ne permet aucune commande réelle.|Rechercher un plat|Préférence alimentaire|Devise d’affichage|Tarifs et taux de change fixes à titre indicatif. Aucun paiement.|Votre panier dégustation|Total indicatif|Préparer une commande fictive|Ingrédients et allergènes à titre indicatif. Les contacts croisés ne sont pas évalués. Une recette adaptée à un régime halal n’est ni certifiée ni vérifiée.|Fermer|L’ATELIER DE DÉGUSTATION · SIMULATION|Parlez-nous de vos goûts. Cette démo à règles propose une dégustation sans transmettre vos réponses.|Cuisine|Convives|Occasion|Ingrédient préféré|Inclure un dessert|Inclure une boisson|Proposer une dégustation|Plat, ingrédient ou cuisine|Par exemple, mangue|Sans préférence|Végétarien|Végétalien|Adapté à un régime halal|Choix du chef|Détails du plat|Ajouter|Votre panier est vide.|Aucun résultat. Modifiez la recherche ou les filtres.|Voir plus de plats|plats affichés|Ingrédients|Allergènes indicatifs|Aucun allergène listé dans cette recette d’exemple|Budget par personne|Indiquez-moi vos préférences pour composer une dégustation.|Vos préférences|Suggestion par personne|Aucune dégustation ne correspond. Augmentez le budget ou modifiez la cuisine ou le régime.|Total indicatif de la table|Ajouter la dégustation pour la table|Commande fictive prête. Rien n’a été envoyé ni payé.|Démo uniquement. Aucune commande ni paiement.|Repas décontracté|Dîner en tête-à-tête|Dîner d’affaires|Anniversaire|Réception|Diminuer la quantité|Augmenter la quantité|Cela dépasse la quantité maximale de la démo.',
 es:'LA CARTA · SIETE COLECCIONES|Una mesa sin fronteras.|Encuentra un plato conocido o descubre un sabor nuevo. Esta carta es ilustrativa y no permite pedidos reales.|Buscar platos|Preferencia alimentaria|Moneda de visualización|Precios y tipos de cambio fijos e ilustrativos. No se realizan pagos.|Tu cesta de degustación|Total ilustrativo|Preparar pedido de muestra|Ingredientes y alérgenos ilustrativos. No se ha evaluado el contacto cruzado. Las recetas aptas para halal no están certificadas ni verificadas.|Cerrar|EL ESTUDIO DE DEGUSTACIÓN · SIMULACIÓN|Cuéntanos qué te gusta. Esta demo basada en reglas sugiere una degustación sin enviar tus respuestas.|Cocina|Comensales|Ocasión|Ingrediente favorito|Incluir un postre|Incluir una bebida|Recomendar una degustación|Plato, ingrediente o cocina|Por ejemplo, mango|Sin preferencia|Vegetariano|Vegano|Apto para halal|Elección del chef|Detalles del plato|Añadir|Tu cesta está vacía.|No hay coincidencias. Prueba otra búsqueda o filtro.|Ver más platos|platos visibles|Ingredientes|Alérgenos ilustrativos|No se indican alérgenos en esta receta de muestra|Presupuesto por persona|Indícame tus preferencias para sugerir una degustación.|Tus preferencias|Sugerencia por comensal|No hay una degustación que encaje. Aumenta el presupuesto o cambia la cocina o la dieta.|Total ilustrativo para la mesa|Añadir degustación para toda la mesa|Pedido de muestra listo. No se ha enviado ni cobrado nada.|Solo demostración. No se envían pedidos ni pagos.|Comida informal|Cena romántica|Cena de negocios|Cumpleaños|Recepción|Disminuir cantidad|Aumentar cantidad|Esto supera el límite de cantidad de la demo.'
};
const ALLERGENS={
 en:{wheat:'Wheat / gluten',milk:'Milk',egg:'Egg',fish:'Fish',shellfish:'Crustacean shellfish',molluscs:'Molluscs',nuts:'Tree nuts',peanuts:'Peanuts',soy:'Soy',sesame:'Sesame',mustard:'Mustard'},
 ar:{wheat:'قمح / غلوتين',milk:'حليب',egg:'بيض',fish:'سمك',shellfish:'قشريات',molluscs:'رخويات',nuts:'مكسرات',peanuts:'فول سوداني',soy:'صويا',sesame:'سمسم',mustard:'خردل'},
 zh:{wheat:'小麦 / 麸质',milk:'乳制品',egg:'鸡蛋',fish:'鱼类',shellfish:'甲壳类',molluscs:'软体类',nuts:'树坚果',peanuts:'花生',soy:'大豆',sesame:'芝麻',mustard:'芥末'},
 fr:{wheat:'Blé / gluten',milk:'Lait',egg:'Œuf',fish:'Poisson',shellfish:'Crustacés',molluscs:'Mollusques',nuts:'Fruits à coque',peanuts:'Arachides',soy:'Soja',sesame:'Sésame',mustard:'Moutarde'},
 es:{wheat:'Trigo / gluten',milk:'Leche',egg:'Huevo',fish:'Pescado',shellfish:'Crustáceos',molluscs:'Moluscos',nuts:'Frutos de cáscara',peanuts:'Cacahuetes',soy:'Soja',sesame:'Sésamo',mustard:'Mostaza'}
};
const RATE={USD:1,GBP:.79,EUR:.92,AED:3.67,SAR:3.75,KWD:.307,NGN:1550};
const data=new Map(D.map(row=>[row[0],row]));
const cart=new Map();
const money=(usd,currency,locale)=>new Intl.NumberFormat(locale,{style:'currency',currency,maximumFractionDigits:currency==='KWD'?3:currency==='NGN'?0:2}).format(usd*RATE[currency]);
const simplify=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase().trim();
const dietOk=(d,filter)=>!filter||d[6].includes(filter);
const isDrink=d=>d[1]===7&&['coffee','juice','mocktail'].includes(d[0]);
const isSweet=d=>d[1]===7&&!isDrink(d);
const tLookup=Object.fromEntries(Object.entries(T).map(([l,v])=>[l,Object.fromEntries(v.split('|').map((s,i)=>[keys[i],s]))]));
let category=0, currency='USD', lang='en', limit=9, selectedDish=null, recommendation=null, orderReady=false;
const txt=k=>tLookup[lang][k]||tLookup.en[k]||k;
const price=n=>money(n,currency,lang);
const dish=d=>window.SAVOREA_DISH_L10N?.[d[0]]?.[lang]||[d[2],d[4],d[5]];
const sig=['jollof','suya','kabsa','machboos','mapo','sushi','duck','ceviche'];
const sigNames={en:['Jollof','Suya','Kabsa','Machboos','Mapo tofu','Sushi','Duck','Ceviche'],ar:['جولوف','سويا','كبسة','مجبوس','مابو توفو','سوشي','بط','سيفيتشي'],zh:['乔洛夫饭','苏亚','卡布萨饭','马赫布斯饭','麻婆豆腐','寿司','鸭胸','酸橘汁腌鱼'],fr:['Jollof','Suya','Kabsa','Machboos','Mapo tofu','Sushis','Canard','Ceviche'],es:['Jollof','Suya','Kabsa','Machboos','Mapo tofu','Sushi','Pato','Ceviche']};
const origins={
 en:'Nigeria|Nigeria|Saudi Arabia|United Arab Emirates|Sichuan, China|Japan|France|Peru',
 ar:'نيجيريا|نيجيريا|السعودية|الإمارات العربية المتحدة|سيتشوان، الصين|اليابان|فرنسا|بيرو',
 zh:'尼日利亚|尼日利亚|沙特阿拉伯|阿联酋|中国四川|日本|法国|秘鲁',
 fr:'Nigeria|Nigeria|Arabie saoudite|Émirats arabes unis|Sichuan, Chine|Japon|France|Pérou',
 es:'Nigeria|Nigeria|Arabia Saudí|Emiratos Árabes Unidos|Sichuan, China|Japón|Francia|Perú'
};
const platedJollof={
 src:'assets/signature-jollof-party.webp',
 note:{
  en:'Party serving suggestion: jollof with vegetables, grilled chicken, beef and fish. The vegan menu dish contains no meat or fish.',
  ar:'اقتراح للتقديم في المناسبات: أرز جولوف بالخضروات مع الدجاج المشوي ولحم البقر والسمك. لا يحتوي طبق الجولوف النباتي في القائمة على لحم أو سمك.',
  zh:'宴席摆盘示例：乔洛夫饭配蔬菜、烤鸡、牛肉和鱼。菜单上的纯素乔洛夫饭不含肉或鱼。',
  fr:'Suggestion de présentation festive : riz jollof aux légumes, avec poulet grillé, bœuf et poisson. Le jollof végan du menu ne contient ni viande ni poisson.',
  es:'Sugerencia de presentación festiva: arroz jollof con verduras, pollo a la parrilla, carne de res y pescado. El jollof vegano del menú no contiene carne ni pescado.'
 }
};
let sigIndex=0,sigChange=0,selectedServing=false;
function signature(){
 const stage=$('sig-stage');if(!stage)return;
 const d=data.get(sig[sigIndex]),words=dish(d),image=stage.querySelector('img'),key=d[0],t=++sigChange,withPartyPlating=key==='jollof',src=withPartyPlating?platedJollof.src:'assets/dish-'+key+'.webp';
 $('sig-region').textContent=String(sigIndex+1).padStart(2,'0')+' / 08 · '+origins[lang].split('|')[sigIndex];
 $('sig-name').textContent=words[0];$('sig-story').textContent=words[1];$('sig-view').textContent=txt('view');
 for(const b of stage.querySelectorAll('[data-sv-action="details"]')){b.dataset.svId=key;b.setAttribute('aria-label',txt('view')+': '+words[0]);}
 const serving=$('sig-serving');serving.hidden=!withPartyPlating;serving.textContent=withPartyPlating?platedJollof.note[lang]:'';
 image.alt=withPartyPlating?words[0]+'. '+platedJollof.note[lang]:words[0];
 if(image.getAttribute('src')!==src){let im=new Image();im.src=src;im.decode().then(()=>{if(t===sigChange){image.src=src;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)image.animate([{opacity:.55},{opacity:1}],{duration:420});}}).catch(()=>{});}
 const tabs=$('sig-tabs');
 if(tabs.childElementCount!==sig.length){sig.forEach((_,n)=>{let b=make('button');b.type='button';b.addEventListener('click',()=>{sigIndex=n;signature();});tabs.append(b);});}
 [...tabs.children].forEach((b,n)=>{b.textContent=sigNames[lang][n];if(n===sigIndex)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');b.setAttribute('aria-label',dish(data.get(sig[n]))[0]);});
}
function openDish(d,serving=false){if(!d)return;detail(d,serving);const dialog=$('sv-dish-dialog');if(typeof dialog.showModal==='function'){if(!dialog.open)dialog.showModal();}else dialog.setAttribute('open','');}

const make=(tag,cls,content)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(content!==undefined)x.textContent=content;return x;};
const button=(label,style,act,id)=>{const x=make('button','sv-btn'+(style?' '+style:''),label);x.type='button';x.dataset.svAction=act;if(id)x.dataset.svId=id;return x;};
function photo(d,eager=false){
 const im=make('img','sv-media');im.width=640;im.height=640;im.alt=dish(d)[0];im.lang=lang;im.decoding='async';im.loading=eager?'eager':'lazy';
 if(!eager){
  im.sizes='(max-width:365px) 93vw, (max-width:959px) 46vw, (max-width:1159px) 33vw, min(24vw,330px)';
  im.srcset='assets/small/dish-'+d[0]+'.webp 368w, assets/dish-'+d[0]+'.webp 640w';
  im.addEventListener('error',()=>im.removeAttribute('srcset'),{once:true});
 }
 im.src='assets/dish-'+d[0]+'.webp';return im;
}
function badges(d){
 const x=make('p','sv-badges');
 if(d[8])x.append(make('span','sv-badge chef',txt('chef')));
 if(d[6].includes('g'))x.append(make('span','sv-badge',txt('vegan')));
 else if(d[6].includes('v'))x.append(make('span','sv-badge',txt('vegetarian')));
 if(d[6].includes('h'))x.append(make('span','sv-badge',txt('halal')));
 return x;
}
function detail(d,serving=false){
 const gallery=$('sv-dish-details');
 const name=make('h3',null,dish(d)[0]);name.id='sv-dish-name';name.lang=lang;
 const description=make('p',null,dish(d)[1]);description.lang=lang;
 const ingredient=make('p');const ingredients=make('span',null,dish(d)[2]);ingredients.lang=lang;
 ingredient.append(make('b',null,txt('ingredients')+': '),ingredients);
 const allergens=d[7]?d[7].split(',').map(a=>ALLERGENS[lang][a]).join(', '):txt('none');
 const picture=photo(d,true);
 if(serving){picture.src=platedJollof.src;picture.alt=dish(d)[0]+'. '+platedJollof.note[lang];}
 const servingNote=serving?[make('p','sv-note',platedJollof.note[lang])]:[];
 gallery.replaceChildren(picture,...servingNote,name,description,badges(d),ingredient,make('p',null,txt('allergens')+': '+allergens),make('p','sv-price',price(d[3])),button(txt('add'),'sv-gold','add',d[0]));
 selectedDish=d;selectedServing=serving;
}
function options(el,items){
 const prev=el.value;
 el.replaceChildren(...items.map(([value,label])=>new Option(label,value)));
 if(items.some(x=>x[0]===prev))el.value=prev;
}
function cards(){
 const q=simplify($('sv-search').value), pref=$('sv-diet').value, list=$('sv-dishes');
 const rows=D.filter(d=>(!category||category===d[1])&&dietOk(d,pref)&&(!q||simplify(dish(d).join(' ')+' '+d[2]+' '+d[4]+' '+d[5]+' '+C[lang][d[1]]+' '+C.en[d[1]]).includes(q)));
 list.replaceChildren();
 $('sv-menu-status').textContent=rows.length?String(Math.min(rows.length,limit))+' / '+rows.length+' '+txt('shown'):txt('noResults');
 for(const d of rows.slice(0,limit)){
  const article=make('article','sv-card');
  const top=make('div','sv-card-top'), name=make('h3',null,dish(d)[0]);name.lang=lang;
  top.append(name,make('b','sv-price',price(d[3])));
  const description=make('p','sv-note',dish(d)[1]);description.lang=lang;
  const actions=make('div','sv-card-actions');
  const see=button(txt('view'),'','details',d[0]), add=button(txt('add'),'sv-gold','add',d[0]);
  see.setAttribute('aria-label',txt('view')+': '+dish(d)[0]);add.setAttribute('aria-label',txt('add')+': '+dish(d)[0]);actions.append(see,add);
  const picture=button('', 'sv-image-btn','details',d[0]);picture.setAttribute('aria-label',txt('view')+': '+dish(d)[0]);picture.append(photo(d));article.append(picture,top,badges(d),description,actions);list.append(article);
 }
 if(rows.length>limit)list.append(button(txt('more'),'','more'));
}
const total=()=>[...cart].reduce((sum,[id,n])=>sum+data.get(id)[3]*n,0);
function refreshCart(focusId,act){
 const list=$('sv-cart-items');list.replaceChildren();
 if(!cart.size)list.append(make('li','sv-note',txt('empty')));
 for(const [id,n] of cart){
  const d=data.get(id), li=make('li'), name=make('strong',null,dish(d)[0]);name.lang=lang;
  const q=make('div','sv-quantity'), minus=button('−','','minus',id), plus=button('+','','plus',id);
  minus.setAttribute('aria-label',txt('qtyDown')+': '+dish(d)[0]);plus.setAttribute('aria-label',txt('qtyUp')+': '+dish(d)[0]);plus.disabled=n>=40;
  q.append(minus,make('span',null,n),plus,make('b','sv-price',price(d[3]*n)));li.append(name,q);list.append(li);
 }
 $('sv-total').textContent=price(total());$('sv-prepare').disabled=!cart.size||orderReady;
 $('sv-order-result').textContent=orderReady?txt('sampleReady')+' '+price(total()):'';
 if(focusId)(list.querySelector('[data-sv-id="'+focusId+'"][data-sv-action="'+act+'"]:not(:disabled)')||$('sv-prepare')).focus({preventScroll:true});
}
function change(id,step,keepFocus){
 if(!data.has(id))return;
 const qty=(cart.get(id)||0)+step; if(qty>40){$('sv-order-result').textContent=txt('limit');return;}
 if(qty<=0)cart.delete(id);else cart.set(id,qty);
 orderReady=false;refreshCart(keepFocus?id:null,step<0?'minus':'plus');
}
function recommendationFor(spec){
 const eligible=D.filter(d=>dietOk(d,spec.diet));
 const required=Number(spec.sweet)+Number(spec.sip);
 const keywords=simplify(spec.ingredient).split(/[ ,]+/).filter(Boolean);
 const score=d=>12*keywords.filter(k=>simplify(dish(d).join(' ')+' '+d[5]+' '+d[2]).includes(k)).length+(spec.occasion==='business'||spec.occasion==='date'?5:2)*Number(Boolean(d[8]));
 const main=eligible.filter(d=>d[1]!==7&&(!spec.cuisine||spec.cuisine===d[1]));
 const sweets=spec.sweet?eligible.filter(isSweet):[null];
 const sips=spec.sip?eligible.filter(isDrink):[null];
 let result=null;
 for(const m of main)for(const sweet of sweets)for(const sip of sips){
  const picks=[m,sweet,sip].filter(Boolean), spend=picks.reduce((s,d)=>s+d[3],0);
  if(picks.length!==1+required||spend>spec.max+1e-7)continue;
  const weight=picks.reduce((s,d)=>s+score(d),0)*100+spend;
  if(!result||weight>result.weight)result={picks,spend,weight,guests:spec.guests,spec};
 }
 return result;
}
function conversation(){
 const log=$('sv-conversation');
 log.replaceChildren(make('p','sv-bubble',txt('greeting')));
 if(!recommendation)return;
 const {spec,result}=recommendation;
 log.append(make('p','sv-bubble sv-user',txt('yourRequest')+': '+C[lang][spec.cuisine]+' · '+spec.guests+' '+txt('guests')+' · '+price(spec.max)+' / '+txt('budget')));
 const answer=make('div','sv-bubble');
 if(!result)answer.append(make('p',null,txt('suggestFail')));
 else{
  answer.append(make('strong',null,txt('suggested')));
  const ul=make('ul');
  result.picks.forEach(d=>{const item=make('li',null,dish(d)[0]+' · '+price(d[3]));item.lang=lang;ul.append(item);});
  answer.append(ul,make('p',null,txt('party')+': '+price(result.spend*result.guests)),button(txt('addTasting'),'sv-gold','addTasting'));
 }
 log.append(answer);
}
function renderLang(){
 lang=document.documentElement.lang.split('-')[0].toLowerCase();if(!C[lang])lang='en';
 root.querySelectorAll('[data-sv]').forEach(el=>el.textContent=txt(el.dataset.sv));
 conc.querySelectorAll('[data-sv]').forEach(el=>el.textContent=txt(el.dataset.sv));
 $('sv-search').placeholder=txt('placeholder');$('sv-ingredient').placeholder=txt('ingredientExample');
 const diets=[['',txt('any')],['v',txt('vegetarian')],['g',txt('vegan')],['h',txt('halal')]];
 options($('sv-diet'),diets);options($('sv-prefer-diet'),diets);options($('sv-prefer-cuisine'),C[lang].map((s,i)=>[String(i),s]));
 options($('sv-occasion'),['general','date','business','birthday','wedding'].map(s=>[s,txt(s)]));
 $('sv-budget-label').textContent=txt('budget')+' ('+currency+')';
 const cats=$('sv-categories');
 cats.replaceChildren(...C[lang].map((s,i)=>{const item=button(s,'','category',String(i));item.setAttribute('aria-pressed',String(i===category));return item;}));
 cards();refreshCart();conversation();signature();if(selectedDish&&$('sv-dish-dialog').open)detail(selectedDish,selectedServing);
}
$('sig-stage')?.addEventListener('click',event=>{const btn=event.target.closest('[data-sv-action="details"]');if(btn)openDish(data.get(btn.dataset.svId),btn.matches('.sig-image')&&btn.dataset.svId==='jollof');});
root.addEventListener('click',e=>{
 const b=e.target.closest('[data-sv-action]');if(!b)return;
 const id=b.dataset.svId;
 switch(b.dataset.svAction){
  case 'category':
   category=Number(id);limit=9;
   [...$('sv-categories').children].forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.svId===id)));cards();break;
  case 'more':{
   const first=limit;limit+=9;cards();$('sv-dishes').children[first]?.querySelector('button')?.focus();break;
  }
  case 'details':
   openDish(data.get(id));break;
  case 'add':change(id,1);break;
  case 'plus':change(id,1,true);break;
  case 'minus':change(id,-1,true);break;
 }
});
$('sv-dismiss').addEventListener('click',()=>{const dialog=$('sv-dish-dialog');if(dialog.close)dialog.close();else dialog.removeAttribute('open');});
$('sv-search').addEventListener('input',()=>{limit=9;cards();});
$('sv-diet').addEventListener('change',()=>{limit=9;cards();});
// Keep one reference amount so switching currencies never compounds rounding.
let budgetUSD=Number($('sv-budget').value)/RATE[currency];
$('sv-budget').addEventListener('input',event=>{
 budgetUSD=Number(event.target.value)/RATE[currency];
});
$('sv-currency').addEventListener('change',()=>{
 const input=$('sv-budget'), next=$('sv-currency').value;
 input.value=Math.max(1,Math.min(10000000,Math.round((budgetUSD||70)*RATE[next])));
 currency=next; renderLang();
});
$('sv-prepare').addEventListener('click',()=>{
 if(!cart.size||orderReady)return;
 orderReady=true;refreshCart();
 document.dispatchEvent(new CustomEvent('savorea:order',{detail:{count:[...cart.values()].reduce((a,b)=>a+b,0),usd:total(),sample:true}}));
});
$('sv-concierge-form').addEventListener('submit',e=>{
 e.preventDefault();
 const spec={cuisine:Number($('sv-prefer-cuisine').value),diet:$('sv-prefer-diet').value,max:Number($('sv-budget').value)/RATE[currency],guests:Number($('sv-guests').value),occasion:$('sv-occasion').value,ingredient:$('sv-ingredient').value,sweet:$('sv-sweet').checked,sip:$('sv-sip').checked};
 if(!Number.isFinite(spec.max)||spec.max<=0||!Number.isInteger(spec.guests)||spec.guests<1||spec.guests>40)return;
 recommendation={spec,result:recommendationFor(spec)};conversation();
});
conc.addEventListener('click',e=>{
 if(!e.target.closest('[data-sv-action="addTasting"]')||!recommendation?.result)return;
 const {picks,guests}=recommendation.result;
 if(picks.some(d=>(cart.get(d[0])||0)+guests>40)){ $('sv-conversation').append(make('p','sv-bubble',txt('limit')));return; }
 picks.forEach(d=>cart.set(d[0],(cart.get(d[0])||0)+guests));orderReady=false;refreshCart();$('sv-cart').scrollIntoView({block:'start'});
});
new MutationObserver(renderLang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
renderLang();
})();
