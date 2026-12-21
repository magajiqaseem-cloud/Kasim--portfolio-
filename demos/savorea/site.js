'use strict';
(()=>{
const keys='skip brandline menu tour concierge events studio language reserveShort collection line1 line2 tag menuCTA reserveCTA tourCTA signatureCTA passport1 passport2 passport3 sigK sigTitle sigIntro africa jollof arabia kabsa latin ceviche tourK tourHeading tourIntro prev next play pause replay disclaimer attribution kedg'.split(' ');
const strings={
en:'Skip to content|International dining|Menu|Tour|Concierge|Events|Operations|Language|Reserve|KEDG global collection · No. 12|Exceptional Flavours.|Extraordinary Experiences.|The World at One Table.|Explore Our Menu|Reserve Your Table|Take a Tour|Discover Our Signature Dishes|Seven culinary collections|A ten-scene dining tour|One international table|01 / The signature table|Three plates worth travelling for.|From smoky Nigerian jollof to citrus-dressed Peruvian ceviche, these are a first taste of the SAVORÉA menu.|AFRICA|Nigerian jollof|ARABIA|Saudi lamb kabsa|LATIN AMERICA|Peruvian ceviche|02 / The dining rooms|An evening at SAVORÉA.|From the first welcome to the last light on the terrace. Swipe, choose a room or let the tour unfold.|Previous room|Next room|Play tour|Pause tour|Replay tour|Fictional hospitality portfolio concept. Dishes, images, prices, bookings and operational data are illustrative. No orders, payments or reservations are processed.|Designed and Developed by Kasim Elite Digital Global.|Explore KEDG',
ar:'انتقل إلى المحتوى|مذاقات عالمية|القائمة|جولة|الكونسيرج|المناسبات|إدارة المطعم|اللغة|احجز طاولة|مجموعة KEDG العالمية · رقم ١٢|نكهات استثنائية.|تجارب لا تُنسى.|العالم على مائدة واحدة.|استكشف القائمة|احجز طاولتك|تجوّل في المطعم|اكتشف أطباقنا المميزة|سبع مجموعات من المطابخ|جولة في عشرة مشاهد|مائدة عالمية واحدة|٠١ / أطباقنا المميزة|ثلاثة أطباق تستحق الرحلة.|من أرز الجولوف النيجيري المدخّن إلى السيفيتشي البيروفي بالحمضيات، تذوّق أولى نكهات قائمتنا.|أفريقيا|جولوف نيجيري|الجزيرة العربية|كبسة لحم سعودية|أمريكا اللاتينية|سيفيتشي بيروفي|٠٢ / قاعات الطعام|أمسية في SAVORÉA.|من الاستقبال إلى أضواء الشرفة. اسحب لاختيار المشهد أو دع الجولة تستمر تلقائياً.|القاعة السابقة|القاعة التالية|ابدأ الجولة|أوقف الجولة مؤقتاً|أعد الجولة|نموذج ضيافة خيالي. الأطباق والصور والأسعار والحجوزات والبيانات التشغيلية توضيحية. لا تُنفَّذ أي طلبات أو مدفوعات أو حجوزات حقيقية.|تصميم وتطوير Kasim Elite Digital Global.|استكشف KEDG',
zh:'跳转到内容|国际餐饮|菜单|导览|餐饮礼宾|活动|运营|语言|订座|KEDG 全球作品集 · 第 12 号|非凡风味。|难忘体验。|一桌汇聚世界风味。|探索菜单|预订餐桌|参观餐厅|发现招牌菜|七大美食系列|十个餐厅场景|一席国际美食|01 / 招牌餐桌|值得专程品味的三道菜。|从烟香浓郁的尼日利亚乔洛夫饭到柑橘风味的秘鲁酸橘汁腌鱼，每一道都是 SAVORÉA 的风味序章。|非洲|尼日利亚乔洛夫饭|阿拉伯地区|沙特羊肉卡布萨饭|拉丁美洲|秘鲁酸橘汁腌鱼|02 / 用餐空间|在 SAVORÉA 共度一晚。|从迎宾到露台最后一盏灯。滑动、选择场景，或自动播放导览。|上一场景|下一场景|播放导览|暂停导览|重新播放|本网站为虚构的餐饮作品案例。菜品、图像、价格、预订及运营数据仅供演示。不处理任何真实订单、付款或预订。|由 Kasim Elite Digital Global 设计与开发。|探索 KEDG',
fr:'Aller au contenu|Cuisine internationale|Menu|Visite|Conciergerie|Événements|Gestion|Langue|Réserver|Collection mondiale KEDG · N° 12|Des saveurs exceptionnelles.|Des expériences extraordinaires.|Le monde à une seule table.|Explorer le menu|Réserver votre table|Visiter le restaurant|Découvrir nos plats signatures|Sept collections culinaires|Une visite en dix scènes|Une table internationale|01 / La table signature|Trois plats qui valent le voyage.|Du riz jollof fumé du Nigeria au ceviche péruvien aux agrumes, voici un premier aperçu de notre carte.|AFRIQUE|Jollof nigérian|PÉNINSULE ARABIQUE|Kabsa saoudienne à l’agneau|AMÉRIQUE LATINE|Ceviche péruvien|02 / Les salles|Une soirée chez SAVORÉA.|Du premier accueil aux dernières lueurs de la terrasse. Balayez, choisissez une salle ou laissez la visite défiler.|Salle précédente|Salle suivante|Lancer la visite|Mettre en pause|Revoir la visite|Concept d’hospitalité fictif. Les plats, images, prix, réservations et données sont indicatifs. Aucune commande, aucun paiement et aucune réservation ne sont traités.|Conçu et développé par Kasim Elite Digital Global.|Découvrir KEDG',
es:'Saltar al contenido|Cocina internacional|Menú|Recorrido|Concierge|Eventos|Operaciones|Idioma|Reservar|Colección global KEDG · N.º 12|Sabores excepcionales.|Experiencias extraordinarias.|El mundo en una sola mesa.|Explorar el menú|Reservar tu mesa|Recorrer el restaurante|Descubrir nuestros platos insignia|Siete colecciones culinarias|Un recorrido en diez escenas|Una mesa internacional|01 / La mesa insignia|Tres platos que merecen el viaje.|Del arroz jollof nigeriano ahumado al ceviche peruano con cítricos, estos platos presentan la carta de SAVORÉA.|ÁFRICA|Jollof nigeriano|PENÍNSULA ARÁBIGA|Kabsa saudí de cordero|AMÉRICA LATINA|Ceviche peruano|02 / Los salones|Una velada en SAVORÉA.|Desde la bienvenida hasta la última luz de la terraza. Desliza, elige una sala o deja que avance el recorrido.|Sala anterior|Sala siguiente|Iniciar recorrido|Pausar recorrido|Repetir recorrido|Concepto ficticio de hostelería. Los platos, imágenes, precios, reservas y datos son ilustrativos. No se tramitan pedidos, pagos ni reservas reales.|Diseñado y desarrollado por Kasim Elite Digital Global.|Explorar KEDG'
};
const film={
 en:['SAVORÉA on Film','A fictional dining concept.','Play tour images','Pause tour images','Request a similar site'],
 ar:['فيلم SAVORÉA','نموذج لمطعم خيالي.','شغّل صور الجولة','أوقف صور الجولة مؤقتًا','اطلب تصميم موقع مماثل'],
 zh:['SAVORÉA 影片','虚构的餐饮概念。','播放导览图片','暂停导览图片','咨询类似网站的设计'],
 fr:['SAVORÉA en images','Un concept de restaurant fictif.','Lancer le défilement','Mettre le défilement en pause','Demander un site similaire'],
 es:['SAVORÉA en vídeo','Un concepto de restaurante ficticio.','Reproducir las imágenes del recorrido','Pausar las imágenes del recorrido','Solicitar un sitio web similar']
};
const names={
en:'Grand entrance|Reception|Main dining hall|International stations|Open kitchen|Private VIP suites|Rooftop terrace|Dinner for two|Dessert & beverage lounge|The restaurant at night',
ar:'المدخل الرئيسي|الاستقبال|قاعة الطعام الرئيسية|محطات الطهي العالمية|المطبخ المفتوح|أجنحة كبار الضيوف|شرفة السطح|عشاء لشخصين|صالة الحلويات والمشروبات|المطعم ليلاً',
zh:'宏伟入口|迎宾区|主餐厅|国际料理台|开放式厨房|贵宾包间|屋顶露台|双人晚餐|甜点与饮品吧|餐厅夜景',
fr:'Entrée principale|Réception|Grande salle|Stations internationales|Cuisine ouverte|Salons privés VIP|Terrasse sur le toit|Dîner à deux|Salon de desserts et boissons|Le restaurant de nuit',
es:'Entrada principal|Recepción|Salón principal|Estaciones internacionales|Cocina abierta|Salones VIP|Terraza en la azotea|Cena para dos|Salón de postres y bebidas|El restaurante de noche'
};
const additions={
en:['Explore','Return to dining','Fictional dining concept · Generated imagery · Simulated service','Eight Signature Dishes','Follow the smoke of suya, the fragrance of kabsa and the bright citrus of ceviche. Eight plates, each with a story of its own.'],
ar:['استكشف','العودة إلى المطعم','نموذج مطعم خيالي · صور مولَّدة · خدمة محاكاة','حول العالم في ثمانية أطباق مميّزة','من عبق السُّويا المشوي إلى رائحة الكبسة وحموضة السيفيتشي المنعشة. ثمانية أطباق، لكل منها حكاية.'],
zh:['探索','返回餐厅','虚构餐饮概念 · 生成图像 · 模拟服务','八道招牌菜，品味全世界','从苏亚烤肉的烟香、卡布萨饭的香料气息，到秘鲁酸橘汁腌鱼的清新酸香。八道菜，各有故事。'],
fr:['Explorer','Retour au restaurant','Restaurant fictif · Images générées · Service simulé','Le tour du monde en huit plats signatures','Le fumé du suya, les épices de la kabsa et la fraîcheur du ceviche : huit assiettes, huit histoires.'],
es:['Explorar','Volver al restaurante','Restaurante ficticio · Imágenes generadas · Servicio simulado','La vuelta al mundo en ocho platos de autor','Del aroma ahumado del suya a las especias de la kabsa y la frescura del ceviche. Ocho platos, cada uno con su historia.']
};
const fullscreenLabels={
 en:['Full screen','Exit full screen','Choose a room','Turn your phone sideways for a wider view.','Tour progress'],
 ar:['ملء الشاشة','الخروج من ملء الشاشة','اختر مشهداً','أدر هاتفك جانبياً لعرض أوسع.','تقدّم الجولة'],
 zh:['全屏','退出全屏','选择场景','横向旋转手机以获得更宽的视野。','导览进度'],
 fr:['Plein écran','Quitter le plein écran','Choisir une salle','Tournez votre téléphone pour une vue plus large.','Progression de la visite'],
 es:['Pantalla completa','Salir de pantalla completa','Elegir una sala','Gira el teléfono para ampliar la vista.','Progreso del recorrido']
};
const e=id=>document.getElementById(id), stage=e('tour-stage'), controls=e('tour-scenes'), play=e('tour-play'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
const viewer=e('tour-viewer'), dock=e('tour-dock'), dialog=e('tour-dialog'), full=e('tour-full'), pick=e('tour-pick');
let focusBefore=null;
const layers=stage?[...stage.querySelectorAll('img')]:[], path=n=>'assets/tour-'+String(n+1).padStart(2,'0')+'.webp';
const dwell=4800;
let locale='en',label={},roomNames=[],i=0,current=0,busy=0,playing=false,manual=false,timer=0,final=false,remaining=dwell,tickAt=0,swapping=false,outTimer=0;
function localize(l){
 locale=strings[l]?l:'en';const row=strings[locale].split('|');
 label=Object.fromEntries(keys.map((key,k)=>[key,row[k]]));roomNames=names[locale].split('|');
 [label.filmTitle,label.filmNote,label.filmPlay,label.filmPause,label.filmEnquiry]=film[locale];
 [label.browseNav,label.returnDining,label.conceptStrip,label.sigTitle,label.sigIntro]=additions[locale];
 [label.fullScreen,label.exitFull,label.chooseScene,label.rotateHint,label.sceneProgress]=fullscreenLabels[locale];
 document.documentElement.lang=locale;document.documentElement.dir=locale==='ar'?'rtl':'ltr';e('lang').value=locale;
 try{sessionStorage.setItem('savorea:locale',locale);}catch{}
 document.querySelectorAll('[data-t]').forEach(el=>{const text=label[el.dataset.t];if(text)el.textContent=text;});
 document.querySelectorAll('[data-a]').forEach(el=>{if(label[el.dataset.a])el.setAttribute('aria-label',label[el.dataset.a]);});
 if(!stage)return;
 pick.replaceChildren(...roomNames.map((name,k)=>new Option(String(k+1).padStart(2,'0')+' · '+name,String(k))));
 syncFull();
 controls.replaceChildren(...roomNames.map((s,j)=>{let b=document.createElement('button'),num=document.createElement('b');b.type='button';num.textContent=String(j+1).padStart(2,'0');b.append(num,document.createTextNode(s));b.addEventListener('click',()=>jump(j));return b;}));paint();
}
function paint(){
 if(pick.value!==String(i))pick.value=String(i);
 e('tour-count').textContent=String(i+1).padStart(2,'0')+' / 10';e('tour-name').textContent=roomNames[i];if(e('tour-progress').value!==i+1)e('tour-progress').value=i+1;
 [...controls.children].forEach((b,k)=>{if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
 play.textContent=label[playing?'pause':final?'replay':'play'];
}
const cache=new Map();
function load(n){if(!cache.has(n)){let img=new Image();img.src=path(n);cache.set(n,img.decode().then(()=>true).catch(()=>{cache.delete(n);return false;}));}return cache.get(n);}
async function show(n) {
 const token=++busy;
 if(n===i){paint();return true;}
 if(!await load(n)||token!==busy)return false;
 const outgoing=layers[current], incoming=layers[1-current];
 clearTimeout(outTimer);
 incoming.className='tour-img';
 incoming.src=path(n);
 try{await incoming.decode();}catch{return false;}
 if(token!==busy)return false;
 await new Promise(resolve=>requestAnimationFrame(resolve));
 if(token!==busy)return false;
 outgoing.style.transform=getComputedStyle(outgoing).transform;
 incoming.style.transform='';
 outgoing.className='tour-img is-out';incoming.className='tour-img is-on';
 outTimer=setTimeout(()=>outgoing.classList.remove('is-out'),850);
 current=1-current;i=n;paint();return true;
}
function stopTimer(){if(timer){remaining=Math.max(0,remaining-(performance.now()-tickAt));clearTimeout(timer);timer=0;}}
function queue(){
 if(timer)clearTimeout(timer);timer=0;
 if(!playing||document.hidden||swapping)return;
 tickAt=performance.now();
 timer=setTimeout(async()=>{
  timer=0;remaining=dwell;
  if(i===9){final=true;set(false);return;}
  swapping=true;const success=await show(i+1);swapping=false;
  if(!success){if(playing)set(false);return;}
  if(i<9)load(i+1);queue();
 },remaining);
}
function set(v){
 if(!v)stopTimer();
 playing=v;stage.classList.toggle('playing',v);stage.classList.toggle('paused',!v);
 if(v)stage.classList.add('has-motion');
 if(v&&i<9)load(i+1);
 paint();queue();
}
async function jump(j){manual=true;set(false);final=false;remaining=dwell;stage.classList.remove('has-motion');await show((j+10)%10);paint();}
e('lang').addEventListener('change',event=>{localize(event.target.value);document.querySelector('.mobile-nav')?.removeAttribute('open');});
let nav=document.querySelector('.mobile-nav');
nav?.addEventListener('click',event=>{if(event.target.closest('a'))nav.removeAttribute('open');});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav?.open){nav.open=false;nav.querySelector('summary').focus();}});
document.addEventListener('pointerdown',event=>{if(nav?.open&&!nav.contains(event.target))nav.open=false;},{passive:true});
const mast=document.querySelector('.mast');
if('ResizeObserver' in window&&mast)new ResizeObserver(([bar])=>document.documentElement.style.setProperty('--mast-offset',(bar.target.getBoundingClientRect().height+12)+'px')).observe(mast);
function syncFull(){
 if(!full)return;
 const active=document.fullscreenElement===viewer||dialog.open;
 const name=label[active?'exitFull':'fullScreen'];
 full.setAttribute('aria-pressed',String(active));
 if(name){full.setAttribute('aria-label',name);full.title=name;}
}
if(stage){
 function restore(){
  if(viewer.parentElement!==dock)dock.append(viewer);
  document.documentElement.classList.remove('tour-overlay-open');
  syncFull();(focusBefore||full).focus({preventScroll:true});focusBefore=null;
 }
 full.addEventListener('click',async()=>{
  if(document.fullscreenElement===viewer){await document.exitFullscreen();return;}
  if(dialog.open){dialog.close();return;}
  focusBefore=document.activeElement;
  if(viewer.requestFullscreen&&document.fullscreenEnabled){try{await viewer.requestFullscreen();syncFull();return;}catch{}}
  if(typeof dialog.showModal!=='function')return;
  // Preserve the one running tour; the fallback moves that same viewer into a modal.
  dialog.showModal();dialog.append(viewer);document.documentElement.classList.add('tour-overlay-open');full.focus({preventScroll:true});syncFull();
 });
 dialog.addEventListener('close',restore);
 document.addEventListener('fullscreenchange',()=>{syncFull();if(!document.fullscreenElement&&focusBefore){focusBefore.focus({preventScroll:true});focusBefore=null;}});
 pick.addEventListener('change',()=>jump(Number(pick.value)));
 e('tour-prev').addEventListener('click',()=>jump(i-1));e('tour-next').addEventListener('click',()=>jump(i+1));
 play.addEventListener('click',async()=>{manual=true;if(playing){set(false);return;}if(final){final=false;remaining=dwell;await show(0);}set(true);});
 let touch=null;
 stage.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')touch=[e.clientX,e.clientY,e.pointerId];},{passive:true});
 stage.addEventListener('pointercancel',()=>{touch=null;});
 stage.addEventListener('pointerup',e=>{if(!touch||touch[2]!==e.pointerId)return;let dx=e.clientX-touch[0],dy=e.clientY-touch[1];touch=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)jump(i+(dx<0?1:-1)*(locale==='ar'?-1:1));},{passive:true});
 controls.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+((e.key==='ArrowRight')!==(locale==='ar')?1:9))%10;jump(n);controls.children[n].focus();}});
 if('IntersectionObserver' in window){let observer=new IntersectionObserver(rows=>{for(const entry of rows){
   const visible=entry.intersectionRect.height;
   const target=Math.min(entry.boundingClientRect.height,innerHeight)*.55;
   if(visible>=target&&!reduce.matches&&!manual){manual=true;set(true);}
   if(!entry.isIntersecting&&playing)set(false);
  }},{threshold:[0,.15,.25,.35,.45,.55,.65,.75,1]});observer.observe(stage);}
 reduce.addEventListener?.('change',e=>{if(e.matches)set(false);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTimer();else queue();stage.classList.toggle('hidden-tab',document.hidden);});
 document.querySelector('.film')?.addEventListener('toggle',event=>{if(!event.currentTarget.open)event.currentTarget.querySelector('video')?.pause();});
}
let initial='en';try{initial=sessionStorage.getItem('savorea:locale')||initial;}catch{}
localize(initial);
})();
