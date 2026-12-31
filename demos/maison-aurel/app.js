const $=q=>document.querySelector(q), main=$('main'), modal=$('dialog')
let state={lang:'en',currency:'USD',bag:[],wish:[],seen:[],compare:[],wrap:0,zone:0}
try{Object.assign(state,JSON.parse(localStorage.aurel||'{}'))}catch{}
const save=()=>{try{localStorage.aurel=JSON.stringify(state)}catch{}}
const langs={en:'English',ar:'العربية',fr:'Français',zh:'中文'}
const t=s=>s.split('|')[Object.keys(langs).indexOf(state.lang)]||s.split('|')[0]
const rates={USD:1,GBP:.78,EUR:.92,AED:3.67,SAR:3.75,KWD:.307,CNY:7.2,NGN:1500}
const money=n=>new Intl.NumberFormat(state.lang,{style:'currency',currency:state.currency,maximumFractionDigits:state.currency==='KWD'?3:2,minimumFractionDigits:0}).format(Math.round(n*rates[state.currency]*(state.currency==='KWD'?1000:100))/(state.currency==='KWD'?1000:100))
const genres=['Men|رجال|Homme|男士','Women|نساء|Femme|女士','Watches|ساعات|Montres|腕表','Fine Jewelry|مجوهرات|Joaillerie|高级珠宝','Handbags|حقائب|Sacs|手袋','Fragrances|عطور|Parfums|香水','Footwear|أحذية|Chaussures|鞋履','Accessories|إكسسوارات|Accessoires|配饰','Gifts|هدايا|Cadeaux|礼品','Limited Editions|إصدارات محدودة|Éditions limitées|限量系列']
const colors=['Camel|جملي|Camel|驼色','Black|أسود|Noir|黑色','Ivory|عاجي|Ivoire|象牙色','Navy|كحلي|Marine|藏青色','Burgundy|عنابي|Bordeaux|酒红色','Gold|ذهبي|Or|金色','Silver|فضي|Argent|银色','Green|أخضر|Vert|绿色','Amber|كهرماني|Ambre|琥珀色','Rose|وردي|Rose|粉色','Brown|بني|Brun|棕色']
const products=`Sablon;1850;0;Double-faced wool overcoat|معطف صوف مزدوج|Manteau en laine double face|双面羊毛大衣
Minuit;2450;1;Satin lapel wool dinner jacket|سترة صوف بياقة ساتان|Smoking à revers satin|缎面翻领羊毛礼服
Alpage;690;2;Cable-knit cashmere sweater|كنزة كشمير مضفرة|Pull torsadé en cachemire|绞花羊绒衫
Amiral;1650;3;Double-breasted wool blazer|سترة صوف مزدوجة الأزرار|Blazer croisé en laine|双排扣羊毛西装
Nocturne;2900;1;Off-shoulder crêpe gown|فستان كريب مكشوف الكتفين|Robe en crêpe à épaules nues|露肩绉纱礼裙
Lumière;2180;2;Tailored wool trouser suit|بدلة صوف مفصلة|Tailleur pantalon en laine|精裁羊毛套装
Grenat;1940;4;Bias-cut silk slip dress|فستان حرير بقصة مائلة|Robe en soie coupe en biais|斜裁真丝吊带裙
Rive;1570;0;Belted cotton gabardine trench|معطف غبردين قطني بحزام|Trench ceinturé en gabardine|系带棉质风衣
Éclipse;6500;1;Gold case, onyx dial and calfskin|هيكل ذهب وميناء عقيق وسوار جلد|Boîtier or, cadran onyx et veau|金壳玛瑙表盘小牛皮表带
Cadre;7800;5;Rectangular gold case on leather|ساعة ذهب مستطيلة بسوار جلد|Montre rectangulaire en or sur cuir|矩形金壳皮带腕表
Marée;3800;3;Brushed steel with sunburst dial|فولاذ مصقول وميناء شعاعي|Acier brossé et cadran soleillé|拉丝钢壳太阳纹表盘
Givre;9600;6;Diamond bezel, polished steel|إطار ألماس وفولاذ لامع|Lunette diamant et acier poli|钻石表圈抛光精钢
Lueur;4850;5;Round diamond solitaire in 18k gold|خاتم ألماس مستدير بذهب ١٨ قيراط|Solitaire diamant sur or 18 carats|18K金单钻戒指
Galbe;1480;5;Sculpted hollow gold hoops|أقراط ذهب مجوفة|Créoles sculptées en or creux|雕塑感空心金耳环
Jardin;5200;7;Step-cut emerald on gold chain|زمرد بقصة متدرجة على سلسلة ذهب|Émeraude à degrés sur chaîne en or|阶梯切割祖母绿金项链
Halo;3950;5;Open gold cuff set with diamonds|سوار ذهب مفتوح مرصع بالألماس|Jonc ouvert or et diamants|镶钻开口金手镯
Sélène;2680;4;Glazed calfskin top handle bag|حقيبة جلد عجل لامع بمقبض|Sac à poignée en veau glacé|亮面小牛皮手提包
Matelasse;2350;1;Quilted lambskin chain bag|حقيبة جلد حمل مبطنة بسلسلة|Sac chaîne en agneau matelassé|绗缝羊皮链条包
Voyage;1850;0;Grained leather market tote|حقيبة تسوق جلد محبب|Cabas en cuir grainé|粒面皮革托特包
Croissant;1650;2;Half-moon nappa shoulder bag|حقيبة كتف هلالية من جلد نابا|Demi-lune en cuir nappa|纳帕皮半月肩包
Ambre Soir;220;8;Warm amber, vanilla and resin|عنبر دافئ وفانيليا وراتنج|Ambre chaud, vanille et résine|暖琥珀香草树脂
Roseraie;190;9;Floral rose, peony and musk|ورد وفاوانيا ومسك|Rose, pivoine et musc|玫瑰牡丹麝香
Bois Secret;265;1;Woody oud, cedar and smoke|عود وأرز ودخان|Oud boisé, cèdre et fumée|木质沉香雪松烟熏
Verger;175;7;Fresh bergamot, fig and vetiver|برغموت منعش وتين ونجيل الهند|Bergamote fraîche, figue et vétiver|清新佛手柑无花果香根草
Rialto;790;1;Polished calfskin penny loafer|حذاء جلد عجل مصقول|Mocassin en veau poli|抛光小牛皮乐福鞋
Flamme;890;4;Patent leather pointed pump|حذاء مدبب من الجلد اللامع|Escarpin pointu en cuir verni|漆皮尖头高跟鞋
Dimanche;650;2;Low-top leather tennis shoe|حذاء رياضي جلدي|Basket basse en cuir|低帮皮革运动鞋
Terre;950;0;Stacked heel leather ankle boot|حذاء كاحل جلدي بكعب|Bottine en cuir à talon lamellé|叠跟皮革短靴
Azur;460;5;Gold-tone aviator sunglasses|نظارة شمسية بإطار ذهبي|Lunettes aviateur dorées|金框飞行员太阳镜
Ligne;390;1;Leather belt with brass buckle|حزام جلد بإبزيم نحاسي|Ceinture cuir et boucle laiton|黄铜扣皮带
Carrousel;340;4;Chain-print silk square|وشاح حرير بنقشة سلاسل|Carré de soie imprimé chaîne|链条印花真丝方巾
Pli;240;10;Slim grained leather card case|حافظة بطاقات جلدية رفيعة|Porte-cartes en cuir grainé|粒面皮革卡夹
Veillée;115;5;Cedar wax candle in brushed brass|شمعة أرز بوعاء نحاسي|Bougie au cèdre en laiton brossé|黄铜杯雪松蜡烛
Mémoire;165;4;Leather journal with gilt edges|دفتر جلدي بحواف مذهبة|Carnet en cuir à tranche dorée|烫金边皮革笔记本
Signature;580;5;Polished gold vermeil cufflinks|أزرار أكمام فضة مطلية بالذهب|Boutons de manchette en vermeil|镀金袖扣
Passage;420;1;Zipped pebble leather pouch|حقيبة صغيرة من جلد محبب بسحاب|Pochette zippée en cuir grainé|荔枝纹拉链包
Soleil;3100;5;Pleated metallic evening clutch|حقيبة سهرة معدنية مطوية|Minaudière métallisée plissée|褶裥金属晚宴包
Perlée;2650;2;Pearl and diamond drop earrings|أقراط لؤلؤ وألماس متدلية|Pendantes perles et diamants|珍珠钻石耳坠
Opéra;1190;4;Velvet loafer with brass bit|حذاء مخملي بزينة نحاسية|Mocassin en velours et laiton|黄铜扣天鹅绒乐福鞋
Encre;990;1;Lacquer fountain pen with gold nib|قلم حبر مطلي بريشة ذهب|Stylo laqué à plume en or|金尖漆面钢笔`.split('\n').map((row,id)=>{
 const [name,p,c,desc]=row.split(';')
 return {id,name,p:+p,c:+c,desc,g:id>>2}
})
const shop='Shop all|تسوق الكل|Tout voir|全部商品',club='Private Club|النادي الخاص|Club privé|私人俱乐部',journal='Journal|المجلة|Journal|期刊',wish='Wishlist|المفضلة|Favoris|心愿单',cart='Shopping bag|حقيبة التسوق|Panier|购物袋',search='Search|بحث|Recherche|搜索',tour='Take a tour|ابدأ الجولة|Visite guidée|探索精品店',style='Personal stylist|منسق الأزياء|Styliste privé|私人造型师',conc='Concierge|المساعد|Conciergerie|礼宾服务',about='About the Maison|عن الدار|La Maison|品牌故事',contact='Client services|خدمة العملاء|Service client|客户服务',shipping='Shipping & returns|الشحن والإرجاع|Livraison et retours|配送与退货',privacy='Privacy & demo|الخصوصية والعرض|Confidentialité et démo|隐私与演示',recent='Recently viewed|شوهد مؤخراً|Vus récemment|最近浏览',compare='Compare|مقارنة|Comparer|比较',newIn='New Arrivals|وصل حديثاً|Nouveautés|新品',checkout='Guest checkout · Demo|الدفع التجريبي|Commande invité · Démo|游客结账 · 演示',demo='KEDG concept · No real orders or payments|تصور تجريبي دون طلبات أو دفع حقيقي|Concept KEDG · Aucun achat réel|KEDG 概念店 · 无实际订单或付款',fx='Illustrative rates|أسعار صرف توضيحية|Taux indicatifs|示例汇率',budget='Maximum price|أقصى سعر|Prix maximum|最高价格',size='Size|المقاس|Taille|尺寸',color='Color|اللون|Couleur|颜色',craft='Discover the Craftsmanship|اكتشف الحرفية|Découvrez le savoir-faire|探索工艺',wrap='Gift wrapping|تغليف الهدايا|Emballage cadeau|礼品包装',add='Add to bag|أضف إلى الحقيبة|Ajouter au panier|加入购物袋',book='Private appointment|موعد خاص|Rendez-vous privé|私人预约',remove='Remove|حذف|Retirer|移除',collection='Build your luxury collection|كوّن مجموعتك الفاخرة|Composez votre collection|打造专属系列'
const paths={compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16 8l-2.6 5.4L8 16l2.6-5.4Z',menu:'M2 6h20M2 12h20M2 18h20',search:'M19 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M17 16l5 6',wish:'M12 21 3 12C-3 4 7 0 12 7 17 0 27 4 21 12Z',bag:'M4 7h16l1 15H3zM8 9V6a4 4 0 0 1 8 0v3',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2Z',play:'M7 4v16l12-8Z',star:'M10 4Q10 13 2 14Q10 15 10 23Q11 15 19 14Q11 13 10 4ZM19 1v8M15 5h8',left:'M16 4l-8 8 8 8',right:'M8 4l8 8-8 8',pause:'M8 5v14M16 5v14',zoom:'M2 9V2h7M15 2h7v7M22 15v7h-7M9 22H2v-7'}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
const link=(url,label,cls='')=>`<a class="${cls}" href="#${url}">${t(label)}</a>`
const btn=(action,label,cls='',body='')=>`<button type="button" data-act="${action}" aria-label="${t(label)}" class="${cls}">${body||t(label)}</button>`
const img=(id,alt='',eager=false)=>`<img src="i/${id}.webp" alt="${alt}" loading="${eager?'eager':'lazy'}">`
const select=(id,label,values,current)=>`<select aria-label="${t(label)}" id="${id}">${Object.entries(values).sort(([a],[b])=>a===''?-1:b===''?1:0).map(([k,v])=>`<option value="${k}" ${String(current)===k?'selected':''}>${t(v)}</option>`).join('')}</select>`
const title=s=>`<h1>${t(s)}</h1>`, heading=s=>`<h2>${t(s)}</h2>`, group=g=>products.filter(p=>p.g===g).map(p=>p.id)
const line=(id,l)=>link(id,l,'line'),cta=(id,l)=>link(id,l,'cta')
const mark='<img class="mark" src="mark.svg" alt="">'
const nav=[['shop',shop],[1,genres[1]],[0,genres[0]],[4,genres[4]],['jewel','Watches & Jewelry|ساعات ومجوهرات|Montres & Joaillerie|腕表与珠宝'],[5,genres[5]],[8,genres[8]],['journal',journal]]
const links=list=>list.map(([id,l])=>link(typeof id==='number'?'g'+id:id,l)).join('')
const dept=genres.map((s,i)=>[i,s]),help=[['contact',contact],['shipping',shipping],['privacy',privacy]],features=[['concierge',conc],['club',club],['journal',journal],['about',about],['wish',wish],['compare',compare],['recent',recent]]
function header(){
 $('header').innerHTML=`<div class="top"><div>${btn('menu','Menu|القائمة|Menu|菜单','',icon('menu'))}${btn('search',search,'',icon('search')+'<span>'+t(search)+'</span>')}</div><a class="logo" href="#home">${mark}MAISON AUREL</a><div>${btn('locale','Language & currency|اللغة والعملة|Langue et devise|语言和货币','',icon('globe')+'<span>'+state.lang.toUpperCase()+' / '+state.currency+'</span>')}<a href="#wish" aria-label="${t(wish)}">${icon('wish')}${state.wish.length?'<sup>'+state.wish.length+'</sup>':''}</a><a href="#cart" aria-label="${t(cart)}">${icon('bag')}<sup>${state.bag.reduce((s,b)=>s+b.qty,0)||''}</sup></a></div></div><nav>${links(nav)}</nav>`
}
function footer(){
 $('footer').innerHTML=`<div class="foot"><div>${mark}<h3>MAISON AUREL</h3>${t('The Art of Luxury Shopping|فن التسوق الفاخر|L’art du shopping de luxe|奢华购物的艺术')}<p>${btn('locale',langs[state.lang]+' / '+state.currency+' · '+t(fx),'line')}</p></div><div>${links(features)}</div><div>${links(help)}${link('acc','Handbags & Accessories|حقائب وإكسسوارات|Sacs et accessoires|手袋与配饰')}${btn('tour',tour)}</div><div>${heading('Maison letters|رسائل الدار|Lettres de la Maison|品牌通讯')}${btn('letters',state.news?'Subscribed · Demo ✓|مشترك تجريبي ✓|Inscrit · Démo ✓|已订阅演示 ✓':'Subscribe · Demo|اشتراك تجريبي|Inscription démo|模拟订阅','line')}</div></div><small>${t(demo)} · Designed &amp; Developed by <a href="https://kasimempire.com">Kasim Elite Digital Global (KEDG)</a> · <a href="mailto:hello@kasimempire.com">hello@kasimempire.com</a></small>`
}
const arrivals=[16,8,6,13,2,25,22,36]
function heart(id){return btn('heart:'+id,wish+'','heart '+(state.wish.includes(id)?'saved':''),icon('wish'))}
function grid(ids){return ids.length?'<div class="grid">'+ids.map(id=>{
 let p=products[id]
 return `<article>${heart(id)}<a href="#p${id}">${img(id,t(p.desc))}<h3>${p.name}</h3>${t(p.desc)}<b>${money(p.p)}</b></a></article>`
}).join('')+'</div>':`<p>${t('No pieces here yet|لا توجد قطع|Aucune pièce|暂无商品')} · ${line('shop',shop)}</p>`}
const slides=[['e5','The <i>Rouge</i> Edit|مجموعة <i>روج</i>|Sélection <i>Rouge</i>|<i>绯红</i>特辑','edit'],['e2','Sculpted <i>Light</i>|نحت الضوء|Lumière sculptée|雕琢光影','jewel'],['e1','After <i>Hours</i>|بعد الغروب|Après minuit|入夜时分','g0'],['e4','Amber <i>Veil</i>|حجاب العنبر|Voile ambré|琥珀轻纱','g5']]
let slide=0,timer,playing=false
const prev='Previous|السابق|Précédent|上一张',next='Next|التالي|Suivant|下一张',pause='Pause|توقف|Pause|暂停',play='Play|تشغيل|Lecture|播放'
const watch='Watch film|مشاهدة الفيلم|Voir le film|观看短片'
const verticalFilm='(max-width: 760px) and (orientation: portrait)'
function showcase(){
 const label=t('Maison Aurel cinematic showcase|عرض ميزون أوريل السينمائي|Film de la Maison Aurel|Maison Aurel 品牌短片')
 return `<section class="maison-film" id="film" aria-label="${label}">
   <video playsinline controls preload="none" aria-label="${label}" hidden>
    <track kind="captions" src="maison-en.vtt" srclang="en" label="English">
   </video>
   <button type="button" class="film-poster" data-act="watch" aria-label="${t(watch)} · Maison Aurel · 0:50">
    <picture><source media="${verticalFilm}" srcset="maison-portrait.webp">
    <img src="maison-wide.webp" alt="" width="1280" height="720"></picture>
    <span>${icon('play')}${t(watch)} <time dir="ltr" datetime="PT50S">0:50</time></span>
   </button>
   <p hidden role="alert"><a class="line">${t('Open video|فتح الفيديو|Ouvrir la vidéo|打开视频')} ↗</a></p>
 </section>`
}
function playFilm(){
 const film=$('#film'),video=film.querySelector('video'),poster=film.querySelector('button'),notice=film.querySelector('p')
 if(playing){stop();cycle(0)}
 if(!video.src||video.ended||video.error){
  const variant=matchMedia(verticalFilm).matches?'portrait':'wide'
  video.poster='maison-'+variant+'.webp'
  notice.querySelector('a').href='maison-'+variant+'.mp4'
  video.onerror=()=>{notice.hidden=false}
  video.onended=()=>{video.hidden=true;poster.hidden=false}
  video.src='maison-'+variant+'.mp4'
 }
 notice.hidden=true
 poster.hidden=true
 video.hidden=false
 film.scrollIntoView({block:'center',behavior:'instant'})
 video.focus({preventScroll:true})
 video.play().catch(err=>{if(err.name!=='AbortError')notice.hidden=false})
}
function hero(){
 let [src,name,url]=slides[slide]
 return `${img(src,'',true)}<div class="copy"><div class="eyebrow">${t('Autumn / Winter 2026|خريف / شتاء ٢٠٢٦|Automne / Hiver 2026|2026 秋冬')}</div>${title(name)}<div class="actions">${cta(url,'Shop the collection|تسوق المجموعة|Voir la collection|选购系列')}<span class="film-links">${btn('tour',tour,'play',icon('compass')+t(tour))}${btn('watch',watch,'play',icon('play')+t(watch))}</span></div></div><div class="progress" dir="ltr">${btn('prev',prev,'',icon('left'))} 0${slide+1}<span style="--done:${25*(slide+1)}%"></span>04 ${btn('next',next,'',icon('right'))}${btn('auto',playing?pause:play,'',icon(playing?'pause':'play'))}</div>`
}
function panels(data){return '<div class="panels">'+data.map(([id,l,url])=>`<a href="#${url}">${img('e'+id)}<h2>${t(l)} ↗</h2></a>`).join('')+'</div>'}
const band=(l,url,ids)=>`<section><div class="row">${heading(l)}${line(url,'View all|عرض الكل|Tout voir|查看全部')}</div>${grid(ids)}</section>`
function home(){return `<div class="hero">${hero()}</div>
${showcase()}
${band(newIn,'new',arrivals.slice(0,4))}
${panels([[5,genres[1],'g1'],[1,genres[0],'g0']])}
${band(nav[4][1],'jewel',[10,14,9,15])}
${panels([[4,genres[5],'scent'],[3,genres[8],'g8']])}
${band(genres[9],'g9',group(9))}
<div class="invitation">${img('e0')}<div>${mark}${heading(club)}<p>${t('Explore the salon, reserve a private fitting and meet AUREL, your personal luxury concierge.|اكتشف الصالون واحجز موعداً خاصاً وتعرّف على مساعدك أوريل.|Visitez le salon, réservez un essayage et rencontrez AUREL, votre concierge privé.|探索沙龙，预约私人试衣，认识您的私人礼宾顾问。')}</p>${cta('club',book)} ${line('concierge',conc)}</div></div>${state.seen.length?band(recent,'recent',state.seen.slice(0,4)):''}`}
let shade=0,route,pid,angle=0,query='',cat='',tone='',limit='',sort=0
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
function catalog(){
 const g=dept.find(([i])=>route==='g'+i)
 const pages={new:[newIn,arrivals],edit:[slides[0][1],[16,4,13,25,6,30,33,38]],acc:['Handbags & Accessories|حقائب وإكسسوارات|Sacs et accessoires|手袋与配饰',[...group(4),...group(7)]],jewel:[nav[4][1],[...group(2),...group(3)]]}
 const [l,ids]=g?[g[1],group(g[0])]:pages[route]||[shop,products.map(p=>p.id)]
 main.innerHTML=`<section>${title(l)}<div class="filters"><input type="search" id="query" aria-label="${t(search)}" placeholder="${t(search)}" value="${esc(query)}">${select('cat',shop,{'':shop,...Object.fromEntries(dept.filter(([i])=>ids.includes(i*4)))},cat)}${select('tone',color,{'':color,...colors},tone)}<input id="limit" type="number" min="0" aria-label="${t(budget)}" placeholder="${t(budget)} · ${state.currency}" value="${limit}">${select('sort','Sort|ترتيب|Trier|排序',['Featured|مختارات|Sélection|精选','Price ↑|السعر ↑|Prix ↑|价格 ↑','Price ↓|السعر ↓|Prix ↓|价格 ↓','A–Z'],sort)}${btn('reset','Reset|إعادة ضبط|Effacer|重置','line')}</div><div id="results"></div></section>`
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 function filter(){
  query=$('#query').value;cat=$('#cat').value;tone=$('#tone').value;limit=$('#limit').value;sort=$('#sort').value
  let list=ids.map(i=>products[i]).filter(p=>(!cat||p.g==cat)&&(!tone||p.c==tone||(p.g===4&&second(p)==tone))&&(!limit||p.p*rates[state.currency]<=+limit+.0001)&&norm(query.trim()).split(/\s+/).every(q=>norm([p.name,p.desc,genres[p.g],colors[p.c]].join(' ')).includes(q)))
  if(+sort)list.sort((a,b)=>sort==3?a.name.localeCompare(b.name):sort==1?a.p-b.p:b.p-a.p)
  $('#results').innerHTML=`<p aria-live="polite">${list.length} / ${ids.length} · ${state.currency} · ${t(fx)}</p>`+grid(list.map(p=>p.id))
 }
 $('.filters').oninput=filter;filter()
}
const second=p=>p.id%2?4:1
const variant=p=>p.g===4?[t(colors[p.c]),t(colors[second(p)])]:p.g<2?['XS','S','M','L','XL']:p.g===6||p.id===38?Array.from({length:10},(_,i)=>'EU '+(35+i)):p.g===5?['50 ml','100 ml']:p.id===12?['EU 50','EU 52','EU 54','EU 56']:p.g===2||p.id===15?['16 cm','18 cm','20 cm']:p.id===29?['80 cm','90 cm','100 cm']:p.id===14?['42 cm','48 cm']:p.id===32?['180 g','300 g']:p.id===39?['F','M','B']:['I','II']
const price=(p,v)=>p.p+(v===1&&p.g===5?95:v===1&&p.id===32?50:0)
const notes=[
'Turn the garment to see how the shoulder seam carries the line of the sleeve.|تتبّع خط الكتف حتى الكم من الخلف.|Au dos, suivez la couture de l’épaule jusqu’à la manche.|从背面观察肩线如何延伸至衣袖。',
'Compare the fall of the fabric at the waist and hem in both views.|قارن انسياب النسيج عند الخصر والحافة.|Comparez le tombé à la taille et à l’ourlet.|对比腰线与下摆的垂坠感。',
'Trace the transition from the polished bezel to the strap lugs.|تتبع اتصال الإطار اللامع بالسوار.|Observez la jonction de la lunette et des cornes.|观察表圈与表耳的衔接。',
'Follow the light along the rounded, mirror-polished edges.|تأمل انعكاس الضوء على الحواف المصقولة.|Suivez la lumière sur les arêtes polies miroir.|观察镜面抛光边缘的光泽。',
'Inspect the handle anchors and painted leather edges in profile.|تأمل تثبيت المقبض وحواف الجلد من الجانب.|Examinez les attaches et tranches teintées de profil.|从侧面观察提手固定点和皮革封边。',
'Explore the thickness of the glass base beneath the concentrated eau de parfum.|تأمل سماكة القاعدة الزجاجية أسفل العطر المركز.|Observez l’épaisseur du verre sous l’eau de parfum.|观察浓香水瓶底的玻璃厚度。',
'Follow the clean junction between upper and sole from toe to heel.|تتبّع التقاء الجلد بالنعل حتى الكعب.|Suivez la jonction entre tige et semelle.|沿鞋面与鞋底接缝观察至鞋跟。',
'Look closely at the edge finish and its contrast with the main surface.|دقق في تشطيب الحواف وتباينها مع السطح.|Observez le contraste entre bordure et surface.|细看边缘与主体表面的质感对比。']
const guide='Size guide|دليل المقاس|Guide des tailles|尺码指南'
function product(id){
 pid=id;angle=0;shade=0;let p=products[id],vs=variant(p)
 state.seen=[id,...state.seen.filter(i=>i!==id)].slice(0,16);save()
 return `<section><div class="product"><div><div class="photo">${img(id,t(p.desc),true)}${btn('zoom','Zoom|تكبير|Zoom|放大','',icon('zoom'))}</div><div class="thumbs">${[id,id+'b'].map((v,i)=>btn('angle:'+i,String(i+1),'',img(v,t(p.desc)))).join('')}</div></div>
 <div>${line('g'+p.g,genres[p.g])}${title(p.name)}<p>${t(p.desc)}</p><h3 id="price">${money(p.p)}</h3><small>${t('Available · Demo|متوفر · تجريبي|Disponible · Démo|有货 · 演示')} · ${t(fx)}</small>
 <p>${t(color)} · <span id="colorName">${t(colors[p.c])}</span></p><div class="swatches">${group(p.g).map(i=>`<a title="${products[i].name}" href="#p${i}" class="${i===id?'chosen':''}">${img(i,products[i].name+' '+t(colors[products[i].c]))}</a>`).join('')}</div><small>${t('Choose a design in this palette|اختر تصميماً بهذه الألوان|Choisir un modèle de cette palette|选择同系列配色款式')}</small>
 <p>${vs[0]==='I'?t('Ribbon · I Ivory / II Burgundy|شريط · I عاجي / II عنابي|Ruban · I Ivoire / II Bordeaux|缎带 · I 象牙色 / II 酒红色'):t(p.g===4?color:size)} ${select('variant',p.g===4?color:size,vs,0)} ${p.g===4?'':btn('guide',guide,'line')}</p>
 <div class="actions">${btn('add',add,'cta') }${heart(id)}${btn('compare:'+id,compare,'line')}</div>
 <details><summary>${t(craft)}</summary><p>${t(notes[Math.min(p.g,7)])}</p>${btn('macro','Macro · 2×','line')}</details>
 </div></div>${heading('You may also like|قد يعجبك أيضاً|Vous aimerez aussi|相关推荐')}${grid([...group(p.g).filter(i=>i!==id),p.g===4?30:16])}</section>`
}
function show(body,cls=''){
 $('#film video')?.pause()
 modal.className=cls
 modal.innerHTML=btn('close','Close|إغلاق|Fermer|关闭','close','×')+body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function zoom(scale){
 let src=pid+(shade?'x':'')+(angle?'b':'')
 show(`<div class="zoom">${img(src,products[pid].name,true)}</div><input type="range" min="1" max="3" step=".1" value="${scale}" aria-label="Zoom">`,'full')
 let box=$('.zoom'),pic=$('.zoom img')
 function magnify(){pic.style.width=100*$('.full input').value+'%';box.scrollTo((box.scrollWidth-box.clientWidth)/2,(box.scrollHeight-box.clientHeight)/2)}
 $('.full input').oninput=magnify;pic.onload=magnify;magnify()
 box.onpointermove=e=>{if(e.pointerType==='mouse'){box.scrollLeft=(e.clientX/innerWidth)*(box.scrollWidth-box.clientWidth);box.scrollTop=(e.clientY/innerHeight)*(box.scrollHeight-box.clientHeight)}}
}
const zones=['Standard · 5–7 days|عادي · ٥–٧ أيام|Standard · 5–7 jours|标准 · 5–7 天','Express · 2–3 days|سريع · ٢–٣ أيام|Express · 2–3 jours|加急 · 2–3 天','Salon · Paris|الصالون · باريس|Salon · Paris|巴黎店自提']
const total='Total|المجموع|Total|合计',promo='Promo code|رمز الخصم|Code promo|优惠码',ship='Delivery|التوصيل|Livraison|配送',confirmOrder='Confirm demo order|تأكيد الطلب التجريبي|Confirmer la démo|确认模拟订单'
function bill(){
 let sub=state.bag.reduce((a,b)=>a+price(products[b.id],b.v)*b.qty,0),discount=state.promo?sub*.1:0,delivery=[sub>=1000?0:25,55,0][state.zone],gift=state.wrap*15
 return [[cart,sub],[promo,-discount],[ship,delivery],[wrap,gift],[total,sub-discount+delivery+gift]].map(([k,v])=>`<p class="row">${t(k)}<b>${money(v||0)}</b></p>`).join('')
}
const wraps=['Ivory|عاجي|Ivoire|象牙色','Burgundy & ribbon|عنابي مع شريط|Bordeaux et ruban|酒红色缎带']
function basket(check){
 let list=state.bag.map(({id,v,qty},i)=>{
 let p=products[id]
 return `<div class="item"><a href="#p${id}">${img(p.g===4&&v?id+'x':id,p.name)}</a><div><h3>${p.name}</h3>${variant(p)[v]} · ${money(price(p,v)*qty)}<div>${check?'× '+qty:btn('minus:'+i,'−')+qty+btn('plus:'+i,'+')+btn('remove:'+i,remove,'line')}</div></div></div>`}).join('')
 return `<section>${title(check?checkout:cart)}${!list?cta('shop',shop):`<div class="product"><div>${list}</div><div><p>${t(demo)}</p>${check?`${t(zones[state.zone])} · ${t(wraps[state.wrap])} · ${line('cart',cart)}`:`<p>${t(ship)} ${select('zone',ship,zones,state.zone)}</p><p>${t(wrap)} ${select('wrap',wrap,wraps,state.wrap)}</p>${state.wrap?img('e3'):''}<form id="promo"><input aria-label="${t(promo)}" placeholder="AUREL10" value="${state.promo?'AUREL10':''}"><button>${t('Apply|تطبيق|Appliquer|应用')}</button></form><small>${t(promo)} · AUREL10 (−10%)</small>`}
 ${bill()}<p>${t(fx)}</p>${check?`<form id="order"><label>${t('Demo destination|وجهة تجريبية|Destination fictive|模拟目的地')} ${select('city','City|المدينة|Ville|城市',['Dubai','Riyadh','Kuwait City','London','Paris','New York','Shanghai','Lagos'],0)}</label><p><button class="cta">${t(confirmOrder)}</button></p></form>`:cta('checkout',checkout)}</div></div>`}</section>`
}
const moods=['Evening|مساء|Soirée|晚宴','Daywear|نهار|Journée|日间','Business|عمل|Affaires|商务','Weekend|عطلة|Week-end|周末']
const smells=['Warm|دافئ|Chaud|温暖','Floral|زهري|Floral|花香','Woody|خشبي|Boisé|木质','Fresh|منعش|Frais|清新']
const outfits=[[4,25,16,13,20,30],[5,26,18,14,21,31],[3,24,9,29,22,34],[2,27,28,10,23,35]]
const discover='Find your fragrance|اكتشف عطرك|Trouvez votre parfum|寻找香气'
function concierge(){
 const tasks=[style,'Gift finder|اختيار هدية|Idées cadeaux|礼品推荐',discover,'Matching accessories|إكسسوارات متناسقة|Accessoires assortis|搭配配饰',budget]
 main.innerHTML=`<section><div class="intro">${mark}<h1>AUREL</h1>${heading('Your Personal Luxury Concierge|مساعدك الشخصي للتسوق الفاخر|Votre concierge personnel|您的私人奢华礼宾顾问')}<p>${t('Catalog rules · Demo, no live AI|قواعد من الكتالوج · عرض بلا ذكاء اصطناعي مباشر|Démo par règles, sans IA en direct|目录规则推荐 · 非实时人工智能')}</p></div><div class="filters">${select('task',conc,tasks,route==='scent'?2:0)}<span id="choice"></span><input type="number" id="cap" min="0" aria-label="${t(budget)}" placeholder="${t(budget)} · ${state.currency}"></div><div id="advice"></div></section>`
 const advise=()=>{
 let task=+$('#task').value,n=+($('#pick')?.value||0),max=$('#cap').value
 let ids=[outfits[n],[32,33,34,35,39,21,31,37],[20+n],[...group(7),...group(3),...group(4)].filter(i=>i!==n).sort((a,b)=>score(b)-score(a)),products.map(p=>p.id).sort((a,b)=>products[b].p-products[a].p)][task]
 function score(i){return Number(products[n].c===products[i].c)*3+Number(outfits.some(o=>o.includes(i)&&o.includes(n)))}
 ids=ids.filter(i=>!max||products[i].p*rates[state.currency]<=+max).slice(0,8)
 $('#advice').innerHTML=heading(tasks[task])+grid(ids)+(ids.length?btn('saveSet',collection,'cta'):'')+' '+line('wish',wish)
 $('#advice').ids=ids
 }
 function task(){
 let choices=[moods,null,smells,products.map(p=>p.name),null][$('#task').value]
 $('#choice').innerHTML=choices?select('pick',style,choices,0):''
 advise()}
 $('#task').onchange=task;$('#choice').onchange=advise;$('#cap').oninput=advise;task()
}
let step=0,run=false,tourTimer
const stops=[['e0','The Paris salon|صالون باريس|Le salon parisien|巴黎沙龙','club'],['e5',slides[0][1],'edit'],['e1',genres[0],'g0'],[16,genres[4],'p16'],['16b',craft,'p16'],[8,genres[2],'p8'],['e2',genres[3],'g3'],['e4',genres[5],'scent'],['e3',wrap,'g8'],['e0',book,'club']]
function tourFrame(){
 clearTimeout(tourTimer)
 let [src,l,url]=stops[step]
 let focus=modal.open?document.activeElement.dataset.act:null
 show(`${img(src,'',true)}<div class="caption"><small>MAISON AUREL　 /　${step+1} — ${stops.length}</small>${heading(l)}${cta(url,'Explore|اكتشف|Explorer|探索')}<div dir="ltr">${btn('back',prev,'',icon('left'))}${btn('toggle',run?pause:play,'',icon(run?'pause':'play'))}${btn('forward',next,'',icon('right'))}</div></div>`,'tour '+(String(src).startsWith('e')?'':'still'))
 if(focus)modal.querySelector('[data-act='+focus+']')?.focus()
 if(run)tourTimer=setTimeout(()=>{step++;if(step===stops.length-1)run=false;tourFrame()},3900)
}
function move(by){step=(step+by+stops.length)%stops.length;if(step===stops.length-1)run=false;tourFrame()}
function clubPage(){
 return `<section><div class="product"><div>${img('e0')}</div><div>${title(club)}<p>${t('Join on this device to preview the numbered salon edit and plan a fitting. No booking is transmitted.|انضم على جهازك لمعاينة المجموعة وحجز تجريبي لا يتم إرساله.|Adhérez sur cet appareil et préparez un essayage fictif. Aucune réservation transmise.|在本机加入，预览限量系列并模拟预约。不发送预约。')}</p>${btn('join',state.member?'Leave club|مغادرة النادي|Quitter le club|退出俱乐部':'Join · Demo|انضم تجريبياً|Adhérer · Démo|模拟加入','cta')} ${btn('tour',tour,'line')}
 ${heading(book)}<form id="book"><input type="date" aria-label="${t(book)}" min="${new Date().toISOString().slice(0,10)}" required>${select('slot',book,['11:00 Paris','14:00 Paris','17:00 Paris'],0)}<button class="cta">${t('Reserve · Demo|حجز تجريبي|Réserver · Démo|模拟预约')}</button></form>${state.date?'<p>✓ '+esc(state.date)+' '+btn('cancel',remove,'line')+'</p>':''}</div></div>${state.member?heading('Salon preview · 01|معاينة الصالون · 01|Avant-première · 01|沙龙预览 · 01')+grid([36,4,37,39]):''}</section>`
}
const stories=[
[5,slides[0][1],'Start with the curve of a bare shoulder. Repeat it in a gold hoop and the handle of a dark red bag. Leave the neckline clear.|ابدئي بانحناءة الكتف وكرريها بقرط ذهبي ومقبض حقيبة حمراء داكنة واتركي العنق بلا عقد.|Répétez la courbe de l’épaule dans une créole puis dans l’anse grenat. Laissez le cou nu.|让金耳环和酒红提包的弧度呼应肩线，颈间留白。',[4,13,16,25]],
[1,slides[2][1],'A satin lapel catches the last light. Keep the rest matte and let one slim watch sit just inside the cuff.|تلتقط ياقة الساتان آخر ضوء. اختر قماشاً مطفياً وساعة رفيعة تحت الكم.|Un revers satiné accroche la lumière. Préférez des textures mates et une montre fine sous le poignet.|缎面翻领捕捉余晖，搭配哑光质感与袖口下的薄表。',[1,8,24,34]],
[4,slides[3][1],'Choose the note you want to linger. Resin brings warmth to evening silk. Fig and vetiver belong with crisp morning cotton.|اختر الأثر العطري الباقي. الراتنج لدفء الحرير مساءً والتين ونجيل الهند لقطن الصباح.|La résine réchauffe la soie du soir. Figue et vétiver accompagnent le coton du matin.|树脂为晚间丝绸添暖意，无花果和香根草适合清晨的棉布。',group(5)]]
const info={
 about:[about,'Maison Aurel is an original luxury retail concept by Kasim Elite Digital Global. A single burgundy thread connects the winter wardrobe, leather atelier and gift salon. All products and imagery are illustrative.|دار أوريل تصور أصلي من KEDG يربط الشتاء والجلد والهدايا باللون العنابي. المنتجات والصور توضيحية.|Concept original de KEDG, la Maison unit vestiaire, cuir et cadeaux par le bordeaux. Produits et images fictifs.|KEDG 原创奢侈品概念店。酒红色串联冬装、皮具与礼品。商品及图片均为示意。'],
 contact:[contact,'For website commissions, contact KEDG. There is no retail support desk or stock for sale.|لتصميم المواقع تواصل مع KEDG. لا توجد منتجات للبيع.|Contactez KEDG pour votre site. Aucun article en vente.|网站设计请联系 KEDG。商品不对外出售。'],
 shipping:[shipping,'Standard delivery is free above the threshold shown below, including the threshold, before discounts. Express has a flat fee. Salon pickup is free. Illustrative returns within 14 days, unused in original packaging. No goods are shipped.|التوصيل العادي مجاني من الحد أدناه قبل الخصم. السريع ثابت والاستلام مجاني. إرجاع تجريبي خلال ١٤ يوماً دون استعمال بالعبوة الأصلية. لا شحن فعلي.|Standard offert dès le seuil indiqué avant remise. Express forfaitaire, retrait gratuit. Retour fictif sous 14 jours en état neuf dans son emballage. Aucun envoi.|折前满以下金额免标准运费，加急固定收费，到店自提免费。模拟退货期限14天，需未使用且保留原包装。无实际发货。'],
 privacy:[privacy,'This KEDG demo stores preferences, shopping activity and mock reservations locally. No payment, email signup or order is transmitted. The concierge uses catalog rules. Prices and exchange rates are illustrative. Clear saved data below.|يحفظ العرض التفضيلات والتسوق والمواعيد محلياً. لا إرسال لمدفوعات أو اشتراكات أو طلبات. المساعد يعتمد على قواعد والأسعار تقريبية.|Préférences, activité et réservations fictives restent sur cet appareil. Aucun envoi de paiement, inscription ou commande. Conseils par règles et taux indicatifs.|偏好、购物和模拟预约仅保存在本机。不发送付款、订阅或订单。礼宾基于目录规则，价格与汇率仅供示例。']}
function render(){
 stop();$('#film video')?.pause();modal.close()
 let html='',r=route=location.hash==='#film'?'home':location.hash.slice(1)||'home'
 document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==='ar'?'rtl':'ltr'
 header();footer()
 if(r==='home')html=home()
 else if(/^p\d+$/.test(r)&&products[+r.slice(1)])html=product(+r.slice(1))
 else if(['cart','checkout'].includes(r))html=basket(r==='checkout')
 else if(['wish','recent','compare'].includes(r)){
 let ids=state[r==='recent'?'seen':r]
 html=`<section>${title({wish,recent,compare}[r])}${r==='wish'?line('concierge',collection):''}${grid(ids)}${r==='compare'?ids.map(i=>`<p>${products[i].name} · ${t(colors[products[i].c])} · ${variant(products[i]).join(' / ')} ${btn('compare:'+i,remove,'line')}</p>`).join(''):''}</section>`
 }else if(r==='club')html=clubPage()
 else if(r==='journal')html='<section>'+title(journal)+stories.map(([src,l,txt,ids])=>`<div class="story">${img('e'+src)}${heading(l)}<p>${t(txt)}</p>${grid(ids)}</div>`).join('')+'</section>'
 else if(Object.hasOwn(info,r))html=`<section class="intro">${mark}${title(info[r][0])}<p>${t(info[r][1])}</p>${r==='shipping'?money(1000)+' · '+t(zones[0])+' '+money(25)+' · '+t(zones[1])+' '+money(55):r==='privacy'?btn('clear',remove,'line'):r==='about'?img('e0'):'<a class="line" href="mailto:hello@kasimempire.com">hello@kasimempire.com</a>'}<p>${line('concierge',conc)} · ${line('club',club)}</p></section>`
 else if(['concierge','scent'].includes(r))concierge()
 else catalog()
 if(html)main.innerHTML=html
 document.title='MAISON AUREL — '+(r==='home'?'The Art of Luxury Shopping':$('h1')?.textContent||t(shop))
 $('.assist')?.remove()
 if(r==='home')$('.hero').insertAdjacentHTML('beforeend',assistantLink())
 $('.assist')?.setAttribute('aria-label',t(conc))
 if(location.hash==='#film')requestAnimationFrame(()=>$('#film')?.scrollIntoView({block:'center'}))
}
function stop(){clearInterval(timer);playing=false;clearTimeout(tourTimer)}
function assistantLink(){return link('concierge',icon('star')+'<span>'+t(conc)+'</span>','assist').replace('<a ','<a aria-label="'+t(conc)+'" ')}
function cycle(n){slide=(slide+n+4)%4;$('.hero').innerHTML=hero()+assistantLink()}
function toast(s){let box=$('[role=status]');box.textContent=t(s);clearTimeout(box.timeout);box.timeout=setTimeout(()=>box.textContent='',2500)}
function go(url){modal.close();if(location.hash==='#'+url)navigate();else location.hash=url}
function reset(){query=cat=tone=limit='';sort=0}
function navigate(){reset();render();scrollTo(0,0);main.focus({preventScroll:true})}
window.onhashchange=navigate
function click(action,el){
 const [a,x]=action.split(':'),i=+x
 if(a==='close'){clearTimeout(tourTimer);modal.close()}
 if(a==='menu')show(links([['shop',shop],...dept,...features,...help])+btn('locale',langs[state.lang]+' / '+state.currency),'menu')
 if(a==='search'){go('shop');setTimeout(()=>$('#query')?.focus(),80)}
 if(a==='locale')show(heading('Language & currency|اللغة والعملة|Langue et devise|语言和货币')+select('lang','Language',langs,state.lang)+select('currency','Currency',Object.fromEntries(Object.keys(rates).map(k=>[k,k])),state.currency)+'<p>'+t(fx)+'</p>'+btn('apply','Apply|تطبيق|Appliquer|应用','cta'))
 if(a==='apply'){state.lang=$('#lang').value;state.currency=$('#currency').value;limit='';render()}
 if(a==='auto'){playing=!playing;clearInterval(timer);if(playing)timer=setInterval(()=>cycle(1),6500);cycle(0);$('.hero [data-act=auto]').focus({preventScroll:true})}
 if(a==='next'||a==='prev'){cycle(a==='next'?1:-1);$('.hero [data-act='+a+']').focus({preventScroll:true})}
 if(a==='watch')playFilm()
 if(a==='tour'){if(playing){stop();cycle(0)}step=0;run=!matchMedia('(prefers-reduced-motion: reduce)').matches;tourFrame()}
 if(a==='toggle'){run=!run;if(step===stops.length-1)step=0;tourFrame()}
 if(a==='back'||a==='forward')move(a==='back'?-1:1)
 if(a==='reset'){reset();catalog()}
 if(a==='heart'||a==='compare'){
 let key=a==='heart'?'wish':'compare',id=x===undefined?pid:i,arr=state[key],had=arr.includes(id)
 state[key]=had?arr.filter(j=>j!==id):[id,...arr]
 if(key==='compare'&&!had)go(key)
 else if(route===key)render()
 else {header();el.classList.toggle('saved',!had);toast(had?remove:wish+'')}
 }
 if(a==='angle'){angle=i;$('.photo img').src='i/'+pid+(shade?'x':'')+(i?'b':'')+'.webp'}
 if(a==='zoom'||a==='macro')zoom(a==='zoom'?1:2)
 if(a==='guide')show(heading(guide)+'<p>'+variant(products[pid]).join(' · ')+'</p>'+t('Clothing · XS–XL chest (cm) 82 / 88 / 94 / 100 / 106. Shoes use EU sizing. Rings use inner circumference in mm. I and II select ribbon only. F / M / B indicate nib width.|الملابس · محيط الصدر بالسم 82 / 88 / 94 / 100 / 106. الأحذية أوروبية والخواتم بالمليمتر. I و II للشريط فقط. F/M/B عرض الريشة.|Vêtements · poitrine (cm) 82 / 88 / 94 / 100 / 106. Pointures UE. Bagues en mm de circonférence. I et II pour le ruban. F/M/B largeur de plume.|衣服胸围厘米 82 / 88 / 94 / 100 / 106。鞋用欧码，戒指用内周毫米。I 和 II 为缎带，F/M/B 为笔尖宽度。'))
 if(a==='add'){let v=+$('#variant').value,b=state.bag.find(b=>b.id===pid&&b.v===v);if(b)b.qty++;else state.bag.push({id:pid,v,qty:1});go('cart')}
 if(['minus','plus','remove'].includes(a)){let b=state.bag[i];b.qty+=a==='plus'?1:-1;if(!b.qty||a==='remove')state.bag.splice(i,1);render()}
 if(a==='saveSet'){state.wish=[...new Set([...$('#advice').ids,...state.wish])];go('wish')}
 if(a==='join'||a==='cancel'){if(a==='join')state.member=!state.member;else state.date='';render()}
 if(a==='letters')show(heading('Maison letters|رسائل الدار|Lettres de la Maison|品牌通讯')+'<p>'+t(info.privacy[1])+'</p>'+btn('subscribe',state.news?remove:'Subscribe · Demo|اشتراك تجريبي|Inscription démo|模拟订阅','cta'))
 if(a==='subscribe'){state.news=!state.news;footer();modal.close();toast('✓ MAISON AUREL')}
 if(a==='clear'){try{localStorage.removeItem('aurel')}catch{}location.reload();return}
 save()
}
document.onclick=e=>{
 const el=e.target.closest('[data-act]')
 if(el)click(el.dataset.act,el)
 if(e.target.closest('a')&&modal.open)modal.close()
}
modal.onclose=()=>clearTimeout(tourTimer)
document.onchange=e=>{
 let {id,value}=e.target
 if(id==='variant'&&products[pid].g===4){
  shade=+value
  let p=products[pid]
  $('#colorName').textContent=t(colors[shade?second(p):p.c])
  document.querySelectorAll('.thumbs img').forEach((im,i)=>im.src='i/'+pid+(shade?'x':'')+(i?'b':'')+'.webp')
  click('angle:'+angle)
 }
 if(id==='variant')$('#price').textContent=money(price(products[pid],+value))
 if(['zone','wrap'].includes(id)){state[id]=+value;save();render()}
}
document.onsubmit=e=>{
 e.preventDefault();let f=e.target
 if(f.id==='promo'){state.promo=f.querySelector('input').value.trim().toUpperCase()==='AUREL10';render();toast(state.promo?'✓ −10%':'× AUREL10')}
 if(f.id==='book'){state.date=f.querySelector('input').value+' · '+$('#slot').selectedOptions[0].text;render()}
 if(f.id==='order'&&state.bag.length){
 let receipt=bill(),city=$('#city').selectedOptions[0].text
 Object.assign(state,{bag:[],promo:false,wrap:0,zone:0})
 header();main.innerHTML=`<section class="intro">${mark}${title('Demo order confirmed|تم تأكيد الطلب التجريبي|Commande fictive confirmée|模拟订单已确认')}MA-${Date.now().toString().slice(-6)} · ${city}<p>${t(demo)}</p>${receipt}${cta('shop',shop)}</section>`;scrollTo(0,0)
 }
 save()
}
function arrow(n){if(modal.open){if(modal.classList.contains('tour'))move(n)}else if($('.hero')&&$('.hero').getBoundingClientRect().bottom>0)cycle(n);else if($('.photo'))click('angle:'+(1-angle))}
document.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)&&!['INPUT','SELECT','VIDEO'].includes(e.target.tagName))arrow(e.key==='ArrowRight'?1:-1)}
let touch
document.ontouchstart=e=>{touch=e.target.closest('.tour,.hero,.photo')?e.touches[0]:null}
document.ontouchend=e=>{if(touch){let d=e.changedTouches[0];if(Math.abs(touch.clientX-d.clientX)>Math.max(50,Math.abs(d.clientY-touch.clientY)))arrow(d.clientX<touch.clientX?1:-1)}}
render()
