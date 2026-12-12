(()=>{'use strict';const q=id=>document.getElementById(id),root=q('so-res'),eventForm=q('so-event-form'),dash=q('so-console');if(!root&&!eventForm&&!dash)return;
const base={today:'Today',week:'7 days',date:'Date',guests:'Guests',main:'Grand hall',terrace:'Terrace',vip:'Private suites',templateRes:'Sample reservation prepared',templateEvent:'Sample enquiry prepared',past:'Select a date that is not in the past.',pick:'Select an available table first.',fit:'No tables fit this party at the selected time. Try another area or time.',selected:'Selected',available:'Available',unavailable:'Unavailable',table:'Table',sales:'Sales & reports',res:'Reservations',orders:'Orders',inventory:'Inventory & guests',daily:'Daily revenue report',popular:'Popular dishes',preferences:'Guest preferences',stock:'Inventory alerts',volume:'Orders received',cover:'Reservations',occ:'Table occupancy',rev:'Net sales (USD)',prepared:'Sample request',seated:'Seated',queued:'Queued',prep:'Preparing',served:'Served',seat:'Mark seated',advance:'Advance order',empty:'No sample records.',eCorporate:'Corporate dinner',eBusiness:'Business conference',eWedding:'Wedding reception',eBirth:'Birthday celebration',ePrivate:'Private VIP dining',eCatering:'International catering',eHotels:'Hospitality partnership',ordinary:'Dinner',birthday:'Birthday',anniversary:'Anniversary',corporate:'Corporate dinner',veggie:'Vegetarian',halal:'Halal-friendly request',gluten:'Gluten-free request',localOrder:'Tasting cart',eventLog:'Event enquiries',reviewed:'Reviewed',review:'Mark reviewed',low:'Low stock',jollof:'Nigerian jollof rice',harira:'Moroccan tagine',matcha:'Matcha mocktail',sushi:'Japanese sushi',ices:'Tropical juices',rice:'Basmati rice',herbs:'Fresh mint'};
const translations={};const l=()=>({zh:'zh',ar:'ar',fr:'fr',es:'es'})[document.documentElement.lang.split('-')[0]]||'en';const tf={};document.querySelectorAll('[data-so]').forEach(x=>tf[x.dataset.so]??=x.textContent.trim());const tx=k=>translations[k]?.[l()]||base[k]||tf[k]||k;
const tables=[['A01','main',2],['A02','main',4],['A03','main',6],['A04','main',8],['T01','terrace',2],['T02','terrace',4],['T03','terrace',6],['T04','terrace',8],['V01','vip',4],['V02','vip',6],['V03','vip',10],['V04','vip',12]];
const types=['eCorporate','eBusiness','eWedding','eBirth','ePrivate','eCatering','eHotels'];
const day=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const date=n=>n?new Intl.DateTimeFormat(l(),{dateStyle:'medium'}).format(new Date(n+'T12:00:00')):'';
const num=n=>new Intl.NumberFormat(l()).format(n);const usd=n=>new Intl.NumberFormat(l(),{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const list=(...p)=>p.filter(x=>x!==''&&x!=null).join(' · ');
function make(t,s,c){const e=document.createElement(t);if(s)e.textContent=s;if(c)e.className=c;return e;}
function say(el,k,desc='',err=false){el.replaceChildren(make('strong',tx(k)));if(desc)el.append(make('span',desc));el.classList.toggle('err',err)}
const get=id=>q('so-'+id).value;
const dateEl=q('so-date'),ed=q('so-event-date'),map=q('so-map');for(const input of [dateEl,ed])if(input){input.min=day();input.value=day();}
let sel=null,pane='sales',replayRes=null,replayEvent=null;
const sampleBookings=[{id:'SV-010',when:'18:30',party:2,table:'A01',status:'prepared'},{id:'SV-011',when:'20:00',party:4,table:'T02',status:'seated'}];
const sampleOrders=[{id:'K-118',dish:'jollof',status:'prep'},{id:'K-119',dish:'sushi',status:'queued'},{id:'K-120',dish:'matcha',status:'served'}];
const KEY='kedg-savorea-ops-v1';
let bookings,orders,eventLog;
const presentDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T12:00:00'));
const idValid=(s,prefix)=>typeof s==='string'&&new RegExp('^'+prefix+'-\\d{1,9}$').test(s);
const inRange=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const firstRecords=(a,fn)=>Array.isArray(a)?a.filter(fn).slice(0,80):[];
function hydrate(){
 let old={};try{old=JSON.parse(window.sessionStorage.getItem(KEY)||'{}')||{}}catch{}
 bookings=firstRecords(old.bookings,b=>b&&idValid(b.id,'SV')&&tables.some(t=>t[0]===b.table)&&inRange(b.party,1,12)&&(!b.date||presentDate(b.date))&&typeof b.when==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(b.when)&&['prepared','seated'].includes(b.status));
 orders=firstRecords(old.orders,b=>b&&idValid(b.id,'K')&&['jollof','sushi','matcha','localOrder'].includes(b.dish)&&(!b.count||inRange(b.count,1,999))&&['queued','prep','served'].includes(b.status));
 eventLog=firstRecords(old.eventLog,b=>b&&idValid(b.id,'EV')&&types.includes(b.kind)&&inRange(b.count,2,320)&&presentDate(b.date)&&['prepared','reviewed'].includes(b.status));
 for(const b of sampleBookings)if(!bookings.some(x=>x.id===b.id))bookings.push({...b});
 for(const o of sampleOrders)if(!orders.some(x=>x.id===o.id))orders.push({...o});
}
function persist(){
 // Only simulated operational fields are shared in this tab. No contact or free-text fields are stored.
 const cap=(records,samples)=>records.slice(0,76).concat(records.filter((r,i)=>i>=76&&samples.some(s=>s.id===r.id)));
 try{window.sessionStorage.setItem(KEY,JSON.stringify({
  bookings:cap(bookings,sampleBookings).map(({id,date,when,party,table,status})=>({id,date,when,party,table,status})),
  orders:cap(orders,sampleOrders).map(({id,dish,count,status})=>({id,dish,count,status})),
  eventLog:eventLog.slice(0,80).map(({id,kind,date,count,status})=>({id,kind,date,count,status}))}));}catch{}
}
const nextId=(a,prefix,min)=>prefix+'-'+String(1+Math.max(min,...a.map(r=>Number(r.id.split('-').at(-1))||0))).padStart(3,'0');
hydrate();
function state(t){const n=Number(get('guests')),blocked=(t[0]==='A01'&&get('time')==='18:30')||(t[0]==='T02'&&get('time')==='20:00')||bookings.some(b=>b.date===get('date')&&b.when===get('time')&&b.table===t[0]);return Number.isInteger(n)&&n>0&&n<=t[2]&&!blocked;}
function renderMap(){if(!root||!map)return;
 const zone=get('area'),group=tables.filter(t=>t[1]===zone);if(!group.some(t=>t[0]===sel&&state(t)))sel=null;
 q('so-zone').textContent=tx(zone);const buttons=[];
 function notice(){q('so-map-note').textContent=sel?list(tx('selected'),tx('table')+' '+sel):group.some(state)?'':tx('fit')}
 for(const t of group){const b=make('button',t[0],'so-table'),c=make('small',num(t[2])+' '+tx('guests'));b.type='button';b.disabled=!state(t);b.dataset.table=t[0];b.append(c);b.setAttribute('aria-pressed',String(sel===t[0]));b.addEventListener('click',()=>{sel=t[0];for(const x of buttons)x.setAttribute('aria-pressed',String(sel===x.dataset.table));notice();});buttons.push(b)}
 map.setAttribute('aria-label',tx('layout'));map.replaceChildren(...buttons);notice();}
for(const id of ['so-date','so-time','so-guests','so-area'])q(id)?.addEventListener('input',renderMap);
function reservationText(r){return list(date(r.date),r.when,num(r.party)+' '+tx('guests'),tx(r.zone),tx('table')+' '+r.table,tx(r.occasion),r.vip?tx('vipPref'):'',r.diet)}
root?.addEventListener('submit',e=>{e.preventDefault();const o=q('so-res-status');if(get('date')<day()){say(o,'past','',true);return;}const t=tables.find(x=>x[0]===sel&&x[1]===get('area'));if(!t||!state(t)){say(o,'pick','',true);return;}
 const r={id:nextId(bookings,'SV',11),date:get('date'),when:get('time'),party:Number(get('guests')),table:sel,zone:t[1],occasion:get('occasion'),vip:q('so-vip').checked,diet:get('diet').trim(),status:'prepared'};
 bookings.unshift(r);persist();replayRes=r;say(o,'templateRes',reservationText(r));sel=null;renderMap();renderDashboard();});
const kind=q('so-kind');
function renderEvents(){const box=q('so-event-types');if(!eventForm||!box||!kind)return;const v=kind.value||types[0];kind.replaceChildren(...types.map(k=>new Option(tx(k),k)));kind.value=v;
 box.replaceChildren(...types.map(k=>{const b=make('button',tx(k));b.type='button';b.dataset.event=k;b.setAttribute('aria-pressed',String(v===k));b.addEventListener('click',()=>{kind.value=k;markEvent()});return b;}));}
function markEvent(){q('so-event-types').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.event===kind.value)))}
kind?.addEventListener('change',markEvent);
function eventText(r){return list(tx(r.kind),date(r.date),num(r.count)+' '+tx('guests'),r.notes)}
eventForm?.addEventListener('submit',e=>{e.preventDefault();const o=q('so-event-status');if(ed.value<day()){say(o,'past','',true);return;}replayEvent={kind:kind.value,date:ed.value,count:Number(get('event-guests')),notes:get('event-detail').trim()};eventLog.unshift({id:nextId(eventLog,'EV',100),kind:replayEvent.kind,date:replayEvent.date,count:replayEvent.count,status:'prepared'});persist();say(o,'templateEvent',eventText(replayEvent));renderDashboard();});
function metric(k,v){const m=make('div','','so-metric');m.append(make('strong',v),make('span',tx(k)));return m;}
const salesSets={today:[420,960,1350,1640,550],week:[3170,4520,4920,5110,5420,6100,6640]};
function rows(container,values){const ul=make('ul','','so-rows');values.forEach(a=>{const li=make('li','','so-row');li.append(make('span',a[0]),make('small',a[1]));if(a[2])li.append(a[2]);ul.append(li)});container.append(ul);}
function button(k,disabled,fn){const b=make('button',tx(k));b.type='button';b.disabled=disabled;b.addEventListener('click',fn);return b;}
function info(title){const d=make('div');d.append(make('h4',tx(title)));return d;}
const dashTabs=q('so-tabs');if(dashTabs&&!dashTabs.querySelector('[data-pane="events"]')){const b=make('button',tx('eventLog'));b.type='button';b.dataset.pane='events';b.dataset.so='eventLog';b.setAttribute('aria-pressed','false');dashTabs.append(b);}
function renderDashboard(){if(!dash||!q('so-report')||!q('so-kpis')||!dashTabs)return;const period=get('report'),today=period==='today',sample=salesSets[period],d=q('so-console');
 const seated=new Set(bookings.filter(b=>b.status==='seated'&&(!b.date||b.date===day())).map(b=>b.table)).size;
 q('so-kpis').replaceChildren(metric('rev',usd(sample.reduce((a,b)=>a+b,0))),metric('volume',num((today?36:212)+Math.max(0,orders.length-3))),metric('cover',num((today?21:132)+bookings.length-2)),metric('occ',new Intl.NumberFormat(l(),{style:'percent'}).format(Math.min(12,4+seated)/12)));
 q('so-tabs').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.pane===pane)));d.replaceChildren();
 if(pane==='sales'){
  const grid=make('div','','so-dash-grid'),graph=info('daily'),top=info('popular'),bars=make('div','','so-graph');
  sample.forEach((val,i)=>{const row=make('div','','so-bar'),v=make('i'),fill=make('b');v.setAttribute('aria-hidden','true');fill.style.width=Math.round(val/Math.max(...sample)*100)+'%';v.append(fill);
  row.append(make('span',today?String(17+i)+':00':new Intl.DateTimeFormat(l(),{weekday:'short'}).format(new Date(2024,0,i+1))),v,make('span',usd(val)));bars.append(row)});
  graph.append(bars);rows(top,[['jollof',21],['sushi',17],['harira',15],['matcha',12]].map(a=>[tx(a[0]),num(today?a[1]:a[1]*5)]));grid.append(graph,top);d.append(grid);
 }else if(pane==='reservations'){const card=info('res');rows(card,bookings.map(b=>[list(b.id,b.table,b.when,num(b.party)+' '+tx('guests')),tx(b.status),button('seat',b.status==='seated',()=>{b.status='seated';persist();renderDashboard()})]));d.append(card);
 }else if(pane==='orders'){const card=info('orders');rows(card,orders.map(o=>[list(o.id,tx(o.dish),o.count?num(o.count):''),tx(o.status),button('advance',o.status==='served',()=>{o.status=o.status==='queued'?'prep':'served';persist();renderDashboard()})]));d.append(card);
 }else if(pane==='events'){const card=info('eventLog');if(!eventLog.length)card.append(make('p',tx('empty'),'so-note'));else rows(card,eventLog.map(b=>[list(b.id,tx(b.kind),date(b.date),num(b.count)+' '+tx('guests')),tx(b.status),button('review',b.status==='reviewed',()=>{b.status='reviewed';persist();renderDashboard()})]));d.append(card);
 }else{const grid=make('div','','so-dash-grid'),stock=info('stock'),pref=info('preferences');stock.className='so-alert';rows(stock,[[tx('rice'),tx('low')],[tx('herbs'),tx('low')],[tx('ices'),num(8)]]);rows(pref,[[tx('veggie'),num(11)],[tx('halal'),num(8)],[tx('gluten'),num(4)]]);grid.append(stock,pref);d.append(grid);}}
document.addEventListener('savorea:order',e=>{const d=e.detail;if(!root||!d?.sample||!inRange(d.count,1,999))return;orders.unshift({id:nextId(orders,'K',120),dish:'localOrder',count:d.count,status:'queued'});persist();renderDashboard();});
dashTabs?.addEventListener('click',e=>{const b=e.target.closest('[data-pane]');if(b){pane=b.dataset.pane;renderDashboard()}});q('so-report')?.addEventListener('change',renderDashboard);
function updateOpsLocale(){document.querySelectorAll('[data-so]').forEach(e=>e.textContent=tx(e.dataset.so));renderMap();renderEvents();renderDashboard();if(replayRes)say(q('so-res-status'),'templateRes',reservationText(replayRes));if(replayEvent)say(q('so-event-status'),'templateEvent',eventText(replayEvent));}

// Local labels; the host sets document.documentElement.lang and dir.
const rowsLocale={
localOrder:['سلة التذوق','试菜购物车','Panier de dégustation','Cesta de degustación'],eventLog:['استفسارات المناسبات','活动咨询','Demandes événementielles','Consultas de eventos'],reviewed:['تمت المراجعة','已查看','Examinée','Revisada'],review:['تسجيل المراجعة','标记为已查看','Marquer comme examinée','Marcar como revisada'],empty:['لا توجد سجلات نموذجية.','暂无示例记录。','Aucun exemple pour le moment.','No hay registros de muestra.'],
rK:['٠٤ / حجوزات الطاولات','04 / 餐桌预订','04 / RÉSERVATIONS','04 / RESERVAS'],
rTitle:['طاولتك بانتظارك.','您的餐桌已为您准备。','Votre table vous attend.','Su mesa le espera.'],
rIntro:['تخيّل أمسيتك في القاعة الكبرى أو على الشرفة أو في جناح خاص. الطاولات المعروضة أمثلة فقط.','设想在大堂、露台或私人包厢度过美好夜晚。此处座位仅供演示。','Imaginez votre soirée dans la grande salle, sur la terrasse ou en salon privé. Les tables sont fictives.','Imagine su velada en el gran salón, la terraza o un comedor privado. Las mesas son de muestra.'],
rForm:['خطط لزيارتك','安排您的到访','Planifier votre visite','Planifique su visita'],
date:['التاريخ','日期','Date','Fecha'],time:['الوقت','时间','Heure','Hora'],guests:['الضيوف','位宾客','Convives','Comensales'],
area:['منطقة تناول الطعام','用餐区域','Espace','Zona del restaurante'],main:['القاعة الكبرى','主餐厅','Grande salle','Gran salón'],terrace:['الشرفة','露台','Terrasse','Terraza'],vip:['الأجنحة الخاصة','私人包厢','Salons privés','Comedores privados'],
occasion:['المناسبة','用餐场合','Occasion','Ocasión'],ordinary:['عشاء','晚餐','Dîner','Cena'],birthday:['عيد ميلاد','生日','Anniversaire','Cumpleaños'],anniversary:['ذكرى سنوية','纪念日','Anniversaire de couple','Aniversario'],corporate:['عشاء للشركات','商务晚宴','Dîner d’entreprise','Cena de empresa'],
vipPref:['طلب خدمة كبار الضيوف','申请贵宾服务','Demander un service VIP','Solicitar servicio VIP'],diet:['طلبات غذائية (اختياري)','饮食要求（可选）','Demandes alimentaires (facultatif)','Necesidades alimentarias (opcional)'],rSubmit:['معاينة الحجز','预览预订','Aperçu de la réservation','Previsualizar reserva'],
local:['محاكاة فقط. لا تُرسل بيانات ولا يُجرى حجز أو دفع.','仅供模拟。不会发送、预订或扣款。','Simulation. Aucun envoi, réservation ou paiement.','Simulación. No se envía, reserva ni cobra nada.'],
layoutK:['مخطط المطعم','餐厅平面图','PLAN DE SALLE','PLANO DEL RESTAURANTE'],layout:['اختر طاولة نموذجية','选择示例餐桌','Choisir une table de démonstration','Elija una mesa de muestra'],
layoutHelp:['تُعرض الطاولات حسب المنطقة وعدد الضيوف. اختر طاولة متاحة لإضافتها إلى المعاينة.','餐桌按区域和人数筛选，选择空闲餐桌加入预览。','Les tables sont filtrées par espace et par nombre de convives. Sélectionnez une table disponible.','Las mesas se filtran por zona y tamaño del grupo. Elija una disponible para la vista previa.'],
available:['متاحة','可用','Disponible','Disponible'],unavailable:['غير متاحة','不可用','Indisponible','No disponible'],selected:['مختارة','已选','Sélectionnée','Seleccionada'],table:['طاولة','桌号','Table','Mesa'],
templateRes:['تم إعداد نموذج الحجز','示例预订已生成','Réservation de démonstration préparée','Reserva de muestra preparada'],templateEvent:['تم إعداد نموذج الاستفسار','示例咨询已生成','Demande de démonstration préparée','Consulta de muestra preparada'],
past:['اختر تاريخ اليوم أو تاريخًا لاحقًا.','请选择今天或之后的日期。','Choisissez aujourd’hui ou une date ultérieure.','Seleccione la fecha de hoy o una posterior.'],pick:['اختر طاولة متاحة أولًا.','请先选择可用餐桌。','Choisissez une table disponible.','Elija primero una mesa disponible.'],fit:['لا توجد طاولات مناسبة. جرّب وقتًا أو منطقة أخرى.','没有合适的餐桌，请尝试其他区域或时段。','Aucune table adaptée. Essayez un autre espace ou horaire.','No hay mesas adecuadas. Pruebe otra zona u hora.'],
eK:['٠٥ / المناسبات الخاصة والضيافة','05 / 私人活动与餐饮服务','05 / ÉVÉNEMENTS PRIVÉS ET TRAITEUR','05 / EVENTOS PRIVADOS Y CATERING'],
eTitle:['مناسبة على طريقتك.','为您定制的场合。','Un moment à vous.','Una ocasión a su medida.'],eIntro:['من الاستقبال الكبير إلى عشاء هادئ مع الشيف، اختر ما يناسبك.','从盛大宴会到私密主厨晚餐，尽享专属空间。','D’une grande réception à un dîner intime, choisissez votre cadre.','De una gran recepción a una cena íntima, elija su espacio.'],
eForm:['جرّب الاستفسار عن مناسبة','试用活动咨询','Essayer une demande événementielle','Pruebe una consulta de eventos'],eType:['نوع المناسبة','活动类型','Type d’événement','Tipo de evento'],eDetail:['ملاحظات الخدمة (اختياري)','服务备注（可选）','Préférences de service (facultatif)','Notas de servicio (opcional)'],eSubmit:['معاينة استفسار المناسبة','预览活动咨询','Aperçu de la demande','Previsualizar consulta'],
eCorporate:['عشاء للشركات','企业晚宴','Dîner d’entreprise','Cena de empresa'],eBusiness:['مؤتمر أعمال','商务会议','Conférence professionnelle','Conferencia empresarial'],eWedding:['حفل زفاف','婚宴','Réception de mariage','Recepción de boda'],eBirth:['احتفال بعيد الميلاد','生日庆祝','Fête d’anniversaire','Fiesta de cumpleaños'],ePrivate:['عشاء خاص لكبار الضيوف','贵宾私宴','Dîner VIP privé','Cena privada VIP'],eCatering:['ضيافة دولية','国际餐饮外烩','Traiteur international','Catering internacional'],eHotels:['شراكات الضيافة','酒店餐饮合作','Partenariat hôtelier','Colaboración hotelera'],
dK:['٠٦ / إدارة المطعم','06 / 餐厅运营','06 / GESTION DU RESTAURANT','06 / GESTIÓN DEL RESTAURANTE'],dTitle:['خلف الكواليس.','服务幕后。','Dans les coulisses.','Entre bastidores.'],
dIntro:['اطّلع على القاعة والمطبخ والمبيعات اليومية. افتح الأقسام أو غيّر حالة لتجربة الأدوات.','查看餐厅、厨房和每日销售数据。打开栏目或更改状态以体验功能。','Suivez la salle, la cuisine et les ventes du jour. Changez un statut pour essayer les outils.','Consulte el salón, la cocina y las ventas del día. Cambie un estado para probar las herramientas.'],
dHead:['لوحة إدارة الخدمة','服务仪表板','Tableau de bord du service','Panel de servicio'],demoData:['بيانات توضيحية','演示数据','DONNÉES FICTIVES','DATOS ILUSTRATIVOS'],period:['الفترة','报告时段','Période','Período'],today:['اليوم','今日','Aujourd’hui','Hoy'],week:['٧ أيام','七天','7 jours','7 días'],
sales:['المبيعات والتقارير','销售与报告','Ventes et rapports','Ventas e informes'],res:['الحجوزات','预订','Réservations','Reservas'],orders:['الطلبات','订单','Commandes','Pedidos'],inventory:['المخزون والضيوف','库存与宾客','Stocks et clients','Inventario y clientes'],
dFoot:['بيانات وإجراءات افتراضية. تبقى التغييرات في علامة التبويب هذه.','所有数据和操作均为示例，变化仅保留在此标签页中。','Données et actions fictives. Les changements restent dans cet onglet.','Datos y acciones simulados. Los cambios quedan en esta pestaña.'],
daily:['تقرير الإيرادات اليومي','每日收入报告','Recettes quotidiennes','Informe diario de ingresos'],popular:['الأطباق الأكثر طلبًا','人气菜品','Plats populaires','Platos más populares'],preferences:['تفضيلات الضيوف','宾客偏好','Préférences des clients','Preferencias de clientes'],stock:['تنبيهات المخزون','库存预警','Alertes de stock','Alertas de inventario'],
volume:['الطلبات المستلمة','已接订单','Commandes reçues','Pedidos recibidos'],cover:['الحجوزات','预订','Réservations','Reservas'],occ:['إشغال الطاولات','餐桌占用率','Occupation des tables','Ocupación de mesas'],rev:['صافي المبيعات (دولار أمريكي)','净销售额（美元）','Ventes nettes (USD)','Ventas netas (USD)'],
prepared:['طلب نموذجي','示例请求','Demande simulée','Solicitud simulada'],seated:['تم الجلوس','已入座','Installés','Sentados'],queued:['قيد الانتظار','排队中','En attente','En espera'],prep:['قيد التحضير','制作中','En préparation','En preparación'],served:['تم التقديم','已上菜','Servi','Servido'],seat:['تسجيل جلوس الضيوف','标记为已入座','Marquer comme installés','Marcar como sentados'],advance:['تحديث حالة الطلب','推进订单状态','Mettre à jour la commande','Avanzar pedido'],
veggie:['نباتي','素食','Végétarien','Vegetariano'],halal:['طلب خيارات ملائمة للحلال','清真友好要求','Demande d’options compatibles halal','Solicitud de opciones aptas para halal'],gluten:['طلب خالٍ من الغلوتين','无麸质要求','Demande sans gluten','Solicitud sin gluten'],low:['مخزون منخفض','库存不足','Stock faible','Pocas existencias'],
jollof:['أرز جولوف نيجيري','尼日利亚乔洛夫饭','Riz jollof nigérian','Arroz jollof nigeriano'],harira:['طاجين مغربي','摩洛哥塔吉锅','Tajine marocain','Tajín marroquí'],matcha:['كوكتيل ماتشا خالٍ من الكحول','抹茶无酒精饮品','Cocktail sans alcool au matcha','Cóctel sin alcohol de matcha'],sushi:['سوشي ياباني','日式寿司','Sushis japonais','Sushi japonés'],ices:['عصائر استوائية','热带果汁','Jus tropicaux','Zumos tropicales'],rice:['أرز بسمتي','印度香米','Riz basmati','Arroz basmati'],herbs:['نعناع طازج','新鲜薄荷','Menthe fraîche','Menta fresca']
};
for(const [k,v] of Object.entries(rowsLocale))translations[k]=Object.fromEntries(['ar','zh','fr','es'].map((c,i)=>[c,v[i]]));
window.addEventListener('pageshow',e=>{if(e.persisted){hydrate();renderMap();renderDashboard();}});
new MutationObserver(updateOpsLocale).observe(document.documentElement,{attributeFilter:['lang']});updateOpsLocale();
})();
