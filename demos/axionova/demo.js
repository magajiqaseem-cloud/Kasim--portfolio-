'use strict';
const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function menu(open){
  $('nav').classList.toggle('open',open);
  $('menu').setAttribute('aria-expanded',open);
}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
$('nav').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

// Animated signal paths. Stop drawing when the hero leaves the viewport.
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
const orb=document.querySelector('.art img');
let moving=!reduced, visible=false, raf, last=0;
function draw(t){
  raf=requestAnimationFrame(draw);
  if(t-last<40)return;
  last=t;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.clearRect(0,0,w,h);
  ctx.globalCompositeOperation='lighter';
  for(let i=1;i<=85;i++){
    const x=(.5+.5*Math.sin(i*325.7))*w;
    const y=(.5+.5*Math.cos(i*152.4))*h;
    if(w>700&&x<w*.44)continue;
    ctx.fillStyle='rgba(142,201,255,'+(.35+.27*Math.sin(t/1300+i))+')';
    ctx.fillRect(x,y,1.5,1.5);
  }
  for(let j=0;j<18;j++){
    const start=w*(w>700?.38:0);
    const y=x=>h*(.52+.23*Math.sin(x/w*7+j*.08+t/4800)+.009*j);
    ctx.beginPath();
    for(let x=start;x<=w;x+=6)ctx.lineTo(x,y(x));
    ctx.strokeStyle='rgba(96,151,255,.085)';
    ctx.stroke();
    const x=start+((t/6500+j*.237)%1)*(w-start);
    ctx.beginPath();ctx.arc(x,y(x),1.6,0,7);ctx.fillStyle='#82d9ff';ctx.fill();
  }
}
function motion(){
  cancelAnimationFrame(raf);
  orb.style.animationPlayState=moving?'running':'paused';
  $('motion').innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="'+(moving?'M3 2h3v12H3zM10 2h3v12h-3z':'M3 1v14l11-7z')+'"/></svg>';
  $('motion').setAttribute('aria-label',(moving?'Pause':'Start')+' background motion');
  if(moving&&visible)raf=requestAnimationFrame(draw);
}
$('motion').onclick=()=>{moving=!moving;motion()};
new IntersectionObserver(([e])=>{visible=e.isIntersecting;motion()}).observe(canvas);

const scenes=[
 ['Enterprise command center','See sales, service and workflow alerts together so a team lead can decide what needs attention first.',0],
 ['Business automation','Route routine requests automatically and send exceptions to a person for review.',1],
 ['AI customer service','Give agents a draft reply and the context they need to resolve a customer’s question.',2],
 ['Sales and lead management','Assign new enquiries to the right salesperson and set a follow-up date.',4],
 ['Predictive analytics','Compare projected demand with available capacity before planning the next shift.',3],
 ['Document processing','Extract key invoice fields and ask a reviewer to confirm any uncertain matches.',5],
 ['Cybersecurity monitoring','Bring unusual account activity to the attention of the security team.',6],
 ['Financial technology','Match payments to invoices and highlight transactions that need reconciliation.',7],
 ['Workflow orchestration','Coordinate approvals across teams while keeping a record of each handoff.',8],
 ['Digital transformation','Start with one measurable pilot. Expand only when the results justify the next step.',9]
];
const slide=document.querySelector('.frame img');
const asset=n=>'scene'+n+'.webp';
let current=0,paused=reduced,inView=false,timer;
function controls(id,labels,select){
  const buttons=labels.map((label,i)=>{
    const b=document.createElement('button');
    b.textContent=label;
    b.onclick=()=>select(i);
    return b;
  });
  $(id).replaceChildren(...buttons);
  return n=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
}
const mark=controls('ticks',scenes.map(()=>''),show);
Array.from($('ticks').children).forEach((b,i)=>{
  b.setAttribute('aria-label',scenes[i][0]);
  b.title=scenes[i][0];
  const pic=new Image();
  pic.alt='';
  pic.loading='lazy';
  pic.src=asset(scenes[i][2]);
  b.append(pic);
});
function schedule(){
  clearTimeout(timer);
  $('play').textContent=paused?'Resume':'Pause';
  const run=inView&&!paused&&!document.hidden;
  slide.style.animationPlayState=run?'running':'paused';
  if(run)timer=setTimeout(()=>show(current+1),4900);
  if(inView)new Image().src=asset(scenes[(current+1)%10][2]);
}
function show(n){
  current=(n+10)%10;
  const [title,description,img]=scenes[current];
  $('count').textContent=String(current+1).padStart(2,'0')+' / 10';
  $('topic').textContent=title;
  $('caption').textContent=description;
  const prior=slide.currentSrc;
  if(prior&&!reduced){
    const film=$('film');
    film.style.backgroundImage='url("'+prior+'")';
    film.getAnimations().forEach(a=>a.cancel());
    film.animate([{opacity:1},{opacity:0}],{duration:660,easing:'ease-in-out'});
  }
  slide.style.objectPosition=img===4?'50% 10%':'center';
  slide.src=asset(img);
  slide.getAnimations().forEach(a=>a.currentTime=0);
  const thumb=$('ticks').children[current];
  if(thumb)$('ticks').scrollTo({left:thumb.offsetLeft-($('ticks').clientWidth-thumb.offsetWidth)/2,behavior:reduced?'instant':'smooth'});
  mark(current);schedule();
}
$('prev').onclick=()=>show(current-1);
$('next').onclick=()=>show(current+1);
$('play').onclick=()=>{paused=!paused;schedule()};
$('tour').onkeydown=e=>{
  if(e.key==='ArrowRight')show(current+1);
  if(e.key==='ArrowLeft')show(current-1);
};
let touch;
$('tour').ontouchstart=e=>touch=e.touches[0];
$('tour').ontouchend=e=>{
  if(!touch||$('ticks').contains(e.target))return;
  const dx=e.changedTouches[0].clientX-touch.clientX;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-touch.clientY)*1.4)show(current-Math.sign(dx));
  touch=null;
};
show(0);
new IntersectionObserver(([e])=>{inView=e.intersectionRatio>=.4;schedule()},{threshold:.4}).observe($('tour'));
document.addEventListener('visibilitychange',schedule);

const catalog=[
 [['Enterprise AI automation','Route purchase requests by amount and department so approvals reach the right manager.'],['AI document processing','Capture invoice fields once and flag missing values before they enter the ledger.'],['Custom enterprise AI tools','Give staff a searchable guide to approved policies with links back to the source.'],['API and software integrations','Keep order details consistent across your storefront, warehouse and help desk.']],
 [['Custom AI assistants and chatbots','Answer common questions from your catalogue and hand complex requests to staff.'],['Intelligent customer support','Group duplicate tickets and surface urgent cases before they miss a deadline.'],['Multilingual AI assistants','Draft replies in a customer’s language with review for sensitive wording.']],
 [['Sales and CRM automation','Assign an owner and next action to each enquiry so fewer follow-ups slip through.'],['AI-powered lead generation','Organize opt-in enquiries by buying intent to help sellers prioritize relevant conversations.'],['E-commerce automation','Connect stock changes to customer updates and reduce manual order checks.'],['AI content generation','Turn approved product facts into channel-specific drafts for editorial review.']],
 [['Business intelligence dashboards','Compare order activity and support demand without combining spreadsheets by hand.'],['Financial technology automation','Match transfers to invoices and give finance teams a short list of exceptions.'],['Predictive analytics','Use previous seasonal demand to plan staffing and compare scenarios.']]
];
const categories=['Operations','Customer care','Sales & marketing','Finance & data'];
const choose=controls('categories',categories,i=>{
  choose(i);
  $('services').innerHTML=catalog[i].map(([title,copy],j)=>'<article class="card"><div class="label">0'+(j+1)+' / '+categories[i]+'</div><h3>'+title+'</h3><p>'+copy+'</p></article>').join('');
});
$('categories').firstChild.click();

// Deterministic local sample series, aggregated for each reporting period.
const reports=[
 ['Revenue',['Revenue · USD','Active customers','New leads'],['Compare daily revenue against enquiry volume before adjusting staffing.','Check whether the strongest sales days coincide with campaign dates.']],
 ['Sales',['New leads','Qualified','Follow-ups due'],['Review unassigned enquiries before the next shift.','Compare monthly qualification volume with follow-up capacity.']],
 ['Support',['Support tickets','Resolved','Awaiting reply'],['Review open cases with the support lead.','Inspect recurring ticket topics before updating the help center.']],
 ['Operations',['AI tasks','Automated runs','Manual checks'],['Review flagged document matches before posting.','Use manual review volume to plan the next workflow pilot.']]
];
const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
let tab=0;
const activate=controls('tabs',reports.map(a=>a[0]),i=>{tab=i;dashboard()});
function plotSeries(data){
  const high=Math.max(...data);
  const points=data.map((v,i)=>[(i+.5)*100/data.length,96-v/high*87]);
  const path='M'+points.map(p=>p.join(',')).join(' L');
  $('graph').innerHTML='<svg preserveAspectRatio="none" viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#16c7ff" stop-opacity=".45"/><stop offset="1" stop-color="#7950ff" stop-opacity=".02"/></linearGradient></defs><path d="'+path+' V100 H'+points[0][0]+'Z" fill="url(#fade)"/><path d="'+path+'" fill="none" stroke="#5cdcff" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>';
  const cells=data.map((v,i)=>{
    const b=document.createElement('button');
    const text='Day '+(i+1)+' · '+(tab===0?'$':'')+fmt(v);
    b.setAttribute('aria-label',text);
    b.style.setProperty('--y',points[i][1]+'%');
    b.onpointerenter=b.onfocus=b.onclick=()=>{
      $('point').textContent=text;
      cells.forEach(c=>c.classList.toggle('selected',c===b));
    };
    return b;
  });
  $('chart').replaceChildren(...cells);
  cells[cells.length-1].click();
}
function dashboard(){
  activate(tab);
  const long=$('period').selectedIndex;
  const [name,labels,notes]=reports[tab];
  const series=category=>Array.from({length:30},(_,i)=>Math.round((30+i+12*Math.sin(i*1.6+category)+7*Math.cos(i*.8))*[116,1,3,12][category])).slice(long?0:-7);
  const daily=series(tab);
  const total=daily.reduce((a,b)=>a+b);
  const values=[[total,long?3750:954,series(1).reduce((a,b)=>a+b)],[total,Math.round(total*.42),Math.round(total*.09)],[total,Math.floor(total*.92),total-Math.floor(total*.92)],[total,Math.round(total*.8),Math.round(total*.05)]][tab];
  $('metrics').innerHTML=labels.map((s,i)=>'<div><small>'+s+'</small><strong>'+(!tab&&!i?'$':'')+fmt(values[i])+'</strong></div>').join('');
  $('chartTitle').textContent=labels[0]+' per day';
  plotSeries(daily);
  $('health').innerHTML=['CRM sync','Support queue','Document workflow'].map((s,i)=>'<div>'+s+'<span>'+['Online','Active',tab===3?'Review':'Running'][i]+'</span></div>').join('');
  $('report').textContent=name+' report · '+notes[long];
}
$('period').onchange=dashboard;
dashboard();

const conversations={
 en:['What would you like to automate?','Ask a question',['Sales','Support','Cost','Consultation','Automation'],[
 'Connect website enquiries to your CRM, assign an owner and draft a follow-up for review. Try Sales follow-up in the builder.',
 'Start with recurring questions from your help desk. Draft replies from approved policies and escalate exceptions to a person.',
 'Cost depends on volume, access and integrations. Estimate time saved below, then request a scoped quote.',
 'Use the consultation form to share one bottleneck, your existing tools and a preferred time zone.',
 'Pick one repetitive task, measure time per case and test a small batch with human review.']],
 ar:['ما المهمة التي تريد أتمتتها؟','اكتب سؤالك',['المبيعات','الدعم','التكلفة','استشارة','الأتمتة'],[
 'اربط استفسارات الموقع بنظام إدارة العملاء وعيّن مسؤولاً للمتابعة.','ابدأ بالأسئلة المتكررة وحوّل الحالات المعقدة إلى موظف.','تعتمد التكلفة على حجم العمل والأنظمة المطلوبة. اطلب عرض سعر.','اذكر أداتك الحالية والوقت المناسب في نموذج الاستشارة.','اختر مهمة متكررة وقس الوقت اللازم لها قبل تجربة الأتمتة.']],
 fr:['Que souhaitez-vous automatiser ?','Votre question',['Ventes','Assistance','Prix','Consultation','Automatisation'],[
 'Reliez le formulaire au CRM et attribuez chaque demande à un commercial.','Préparez les réponses fréquentes et confiez les exceptions à un agent.','Le prix dépend du volume et des outils à intégrer. Demandez un devis.','Indiquez vos outils, votre objectif et votre fuseau horaire dans le formulaire.','Mesurez une tâche répétitive puis testez un petit lot avec validation humaine.']],
 zh:['您希望自动化哪些工作？','请输入问题',['销售','客服','费用','咨询','自动化'],[
 '将网站咨询同步到客户管理系统，并分配跟进人员。','从常见问题开始，复杂请求转交人工处理。','费用取决于工作量和系统集成需求，请申请报价。','请在咨询表中填写目标、现有工具和时区。','选择一项重复工作，记录耗时，小范围测试并安排人工审核。']]
};
function message(text,own=false){
  const p=document.createElement('p');
  p.textContent=text;
  if(own)p.className='own';
  $('log').append(p);
  $('log').scrollTop=$('log').scrollHeight;
}
function talk(q,i){
  const c=conversations[$('lang').value];
  message(q,true);
  message(c[3][i]||c[0]+' '+c[2].join(' / '));
}
function language(){
  const lang=$('lang').value;
  const [hello,hint,topics]=conversations[lang];
  $('chat').lang=lang;
  $('chat').dir=lang==='ar'?'rtl':'ltr';
  $('log').replaceChildren();
  $('query').value='';
  $('query').placeholder=hint;
  message(hello);
  controls('prompts',topics,i=>talk(topics[i],i));
}
$('lang').onchange=language;
language();
$('ask').onsubmit=e=>{
  e.preventDefault();
  const q=$('query').value.trim();
  if(!q)return;
  const rules=[/lead|sales?|crm|ventes?|مبيعات|بيع|销售/i,/support|assistanc|chat|customer|دعم|عميل|客服/i,/cost|pric|budget|quote|how much|prix|tarif|coût|تكلف|سعر|费用|价/i,/contact|book|consult|project|enquir|projet|استشار|موعد|咨询/i,/automat|workflow|service|solution|document|integrat|أتمت|خدمات|自动化/i];
  talk(q,rules.findIndex(r=>r.test(q)));
  $('query').value='';
};

const samples=[
  ['“Can I view the blue coupé in Dubai on Friday?”',
   'A new dealership enquiry arrives from the website.',
   'The assistant identifies a viewing request for Friday in Dubai.',
   'The CRM assigns the enquiry to the showroom team. Availability needs confirmation.',
   '“We can check Friday’s availability for the blue coupé. Would you prefer morning or afternoon?”'],
  ['“My shipment is still in transit. Can you confirm the new arrival time?”',
   'A shipping enquiry arrives in the support inbox.',
   'The assistant identifies an arrival time request with no tracking reference.',
   'The support team receives a draft asking for the tracking number.',
   'The report records one shipment enquiry awaiting a reference. No delivery date was promised.'],
  ['Invoice AX-104 · 12 items at $80 each · Total shown $980',
   'A sample invoice is queued for review.',
   'The line items total $960. The invoice is $20 higher.',
   'The invoice goes to a reviewer to check for shipping charges or a billing error.',
   'The report flags a $20 discrepancy. Payment remains on hold for review.']
];
let interval;
function build(){
  clearInterval(interval);
  const route=$('channel').value;
  const paths=[
    ['Website enquiry','AI assistant · classify','CRM · sales pipeline',route+' · draft reply'],
    [route+' · message','AI assistant · summarize','Customer support','Business analytics'],
    [route+' · documents','AI assistant · extract','Staff approval','Business analytics']
  ];
  $('nodes').innerHTML=paths[$('process').selectedIndex].map((s,i)=>'<div><small>0'+(i+1)+(i<3?' →':'')+'</small>'+s+'</div>').join('');
  $('source').textContent=samples[$('process').selectedIndex][0];
  $('outcome').textContent='Run the simulation to see how this request moves through the team.';
  $('result').textContent='Ready to simulate';
}
$('process').onchange=$('channel').onchange=build;
build();
$('run').onclick=()=>{
  build();
  let step=0;
  const advance=()=>{
    const node=$('nodes').children[step++];
    node.classList.add('active');
    $('outcome').textContent=samples[$('process').selectedIndex][step];
    $('result').textContent='Processing '+node.lastChild.textContent;
    if(step===4){
      clearInterval(interval);
      $('result').textContent='Simulation complete · No data sent';
    }
  };
  interval=setInterval(advance,reduced?1:3300);
  advance();
};
function calculate(){
  if(!$('inputs').checkValidity()){
    $('savings').textContent='Enter valid numbers. Use 1–1,000,000 employees, 0–168 hours, $0–100,000 and 0–100%.';
    return;
  }
  const [people,hours,cost,share]=Array.from($('inputs').elements,x=>x.valueAsNumber);
  const annual=people*hours*52*share/100;
  const money=n=>n.toLocaleString('en-US',{style:'currency',currency:$('currency').value});
  $('savings').innerHTML=['Hours saved / month','Hours saved / year','Potential savings / month','Potential savings / year'].map((s,i)=>'<div><small>'+s+'</small><strong>'+[fmt(annual/12),fmt(annual),money(annual*cost/12),money(annual*cost)][i]+'</strong></div>').join('');
}
$('currency').onchange=()=>{
  $('unit').textContent=$('currency').value;
  calculate();
};
$('shareEstimate').onclick=e=>{
  if(!$('inputs').reportValidity()){e.preventDefault();return}
  $('include').hidden=false;
  $('include').firstElementChild.checked=true;
};
$('inputs').oninput=calculate;
$('inputs').onsubmit=e=>e.preventDefault();
calculate();

const sectors=[
 ['Banking and fintech','Route payment discrepancies to reviewers with a record of each decision.','Vaultra','https://vaultra-dashboard-kedg.lovable.app'],
 ['Automotive dealerships','Match vehicle enquiries to inventory and prepare test-drive reminders.','Aureon Motors','demos/aureon'],
 ['Real estate','Shortlist properties by budget and schedule viewing follow-ups.','Palmstone Estates','demos/palmstone'],
 ['Shipping and logistics','Flag delayed consignments and draft updates with the latest tracking event.','Dunemark Logistics','demos/dunemark'],
 ['Healthcare','Coordinate appointment reminders and route administrative requests to staff.','Vitanova Global','demos/vitanova'],
 ['Aviation','Organize charter enquiries by route, departure date and passenger count.','CAELIVARO Global Aviation','demos/caelivaro'],
 ['Hospitality','Turn guest requests into assigned tasks before check-in.','Veloria Grand','demos/veloria'],
 ['Luxury e-commerce','Check stock before recommending complementary pieces.','Maison Aurel','demos/maison-aurel'],
 ['Corporate enterprises','Send purchasing requests through departmental approval limits.'],
 ['Education','Group admissions questions by programme and identify incomplete applications.']
];
$('fields').innerHTML=sectors.map(([industry,copy,brand,url])=>'<details><summary>'+industry+'</summary><p>'+copy+'</p>'+(url?'<a href="'+(url.startsWith('https')?url:'https://kasimempire.com/'+url+'/')+'">Explore '+brand+' →</a>':'<a href="#contact">Discuss a pilot →</a>')+'</details>').join('');
$('brief').onsubmit=e=>{
  e.preventDefault();
  const [kind,name,email,details]=Array.from(e.target.elements,x=>x.value.trim());
  if(!name||!details){$('notice').textContent='Include your name and project details.';return}
  const lines=['Hello KEDG,',kind,name,email,details];
  if($('include').firstElementChild.checked){
    if(!$('inputs').checkValidity()){$('notice').textContent='Correct the calculator inputs or remove the estimate.';return}
    const [people,hours,rate,share]=Array.from($('inputs').elements,x=>x.value);
    lines.push('Illustrative estimate for '+people+' employees, '+hours+' weekly hours each at '+rate+' '+$('currency').value+' per hour, '+share+'% automated. Estimated annual time value before costs '+$('savings').querySelectorAll('strong')[3].textContent+'.');
  }
  const body=encodeURIComponent(lines.join('\n\n'));
  $('notice').textContent='Send the draft in your app. If it does not open, email hello@kasimempire.com.';
  if(e.submitter?.value==='wa')window.open('https://wa.me/2347033255503?text='+body,'_blank','noopener,noreferrer');
  else location.href='mailto:hello@kasimempire.com?subject='+encodeURIComponent('Enterprise AI | '+kind)+'&body='+body;
};
