'use strict';
(() => {
 const root = document.querySelector('.tour');
 if (!root) return;
 const scenes = [
  ['The private terminal','The full aircraft, seen from the apron.','Caelivaro X14 parked in the private terminal hangar'],
  ['Grand cabin','Ivory leather, walnut finishes and a clear aisle through the cabin.','Wide aisle and facing cream leather seats inside the concept aircraft'],
  ['Flight deck','Twin pilot seats and a concept avionics layout.','Two-seat cockpit with instrument displays at blue hour'],
  ['Executive seating','A facing arrangement for a quiet meeting in the air.','Ivory executive seats around a walnut meeting table'],
  ['Private rest suite','A lie-flat bed and restrained lighting for long journeys.','Private suite with a bed and softly lit aircraft windows']
 ];
 const imgs=[...root.querySelectorAll('.tour-shot')], buttons=[...root.querySelectorAll('.tour-scenes button')];
 const start=document.querySelector('#tour-start'), stage=document.querySelector('#tour-stage'), full=document.querySelector('#tour-full');
 const name=document.querySelector('#tour-name'),desc=document.querySelector('#tour-desc'),count=document.querySelector('#tour-count'),a11y=document.querySelector('#tour-a11y');
 const prev=document.querySelector('#tour-prev'),next=document.querySelector('#tour-next'),zoom=document.querySelector('#tour-zoom');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let autoAttempted=false, expanded=false;
 function detail(value){root.classList.toggle('is-detail',value);zoom.setAttribute('aria-pressed',String(value));zoom.textContent=value?'Zoom out':'Zoom in';}
 let i=0, timer=0, active=false, finished=false, sequence=0, drag=null;
 function show(n, announce=true) {
  if(n<0 || n>=scenes.length)return;
  detail(false);i=n; const token=++sequence, frame=imgs[i]; frame.loading='eager';
  const nextFrame=imgs[i+1]; if(nextFrame)nextFrame.loading='eager';
  const paint=()=>{if(token!==sequence)return;
   imgs.forEach((im,k)=>{im.classList.toggle('is-on',k===i);im.alt=k===i?scenes[k][2]:'';});
   buttons.forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
   name.textContent=scenes[i][0];desc.textContent=scenes[i][1];count.textContent=String(i+1).padStart(2,'0')+' / 05';
   root.querySelector('.tour-line').setAttribute('aria-valuenow',String(i+1));root.querySelector('.tour-line i').style.width=(20*(i+1))+'%';
   if(announce)a11y.textContent='View '+(i+1)+' of 5: '+scenes[i][0];
  };
  if(frame.complete&&frame.naturalWidth)paint();else if(frame.decode)frame.decode().then(paint).catch(()=>{if(token===sequence)a11y.textContent='Image unavailable. Choose another scene.';});
 }
 function setPlaying(value){active=value;root.classList.toggle('is-playing',value);root.classList.toggle('is-paused',!value);start.textContent=value?'Pause tour':finished?'Replay tour':i===0?'Play tour':'Resume tour';}
 function queue(){clearTimeout(timer);if(active&&!document.hidden)timer=setTimeout(()=>{if(i===scenes.length-1){finished=true;setPlaying(false);return;}show(i+1,false);queue();},4600);}
 function jump(n){autoAttempted=true;clearTimeout(timer);finished=false;show((n+scenes.length)%scenes.length);setPlaying(false);}
 start.addEventListener('click',()=>{autoAttempted=true;detail(false);if(active){setPlaying(false);clearTimeout(timer);return;}if(finished){finished=false;show(0);}setPlaying(true);queue();});
 prev.addEventListener('click',()=>jump(i-1));next.addEventListener('click',()=>jump(i+1));
 buttons.forEach((b,k)=>b.addEventListener('click',()=>jump(k)));
 root.addEventListener('keydown',(e)=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(i+(e.key==='ArrowRight'?1:-1));}});
 stage.addEventListener('pointerdown',(e)=>{if(e.pointerType==='touch'||e.pointerType==='pen')drag=[e.clientX,e.clientY,e.pointerId];},{passive:true});
 stage.addEventListener('pointercancel',()=>{drag=null;});
 stage.addEventListener('pointerup',(e)=>{if(!drag||e.pointerId!==drag[2])return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=null;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.35)jump(i+(dx<0?1:-1));},{passive:true});
 zoom.addEventListener('click',()=>{
  autoAttempted=true; const nextDetail=!root.classList.contains('is-detail');
  clearTimeout(timer);setPlaying(false);detail(nextDetail);
 });
 function overlay(value){
  expanded=value;root.classList.toggle('is-expanded',value);document.body.classList.toggle('tour-expanded',value);
  full.setAttribute('aria-label',value?'Exit expanded tour':'Expand tour');full.textContent=value?'×':'⛶';
  if(!value)full.focus({preventScroll:true});
 }
 full.addEventListener('click',async()=>{
  if(expanded){overlay(false);return;}
  if(document.fullscreenElement){await document.exitFullscreen().catch(()=>{});return;}
  if(document.fullscreenEnabled&&root.requestFullscreen){try{await root.requestFullscreen();return;}catch{}}
  overlay(true);
 });
 document.addEventListener('fullscreenchange',()=>{
  const isFull=document.fullscreenElement===root;
  full.setAttribute('aria-label',isFull?'Exit fullscreen tour':'Expand tour');full.textContent=isFull?'×':'⛶';
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded)overlay(false);});
 if('IntersectionObserver' in window&&!reduced.matches){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)&&!autoAttempted){autoAttempted=true;setPlaying(true);queue();observer.disconnect();}
   else if(autoAttempted)observer.disconnect();
  },{threshold:.35});
  observer.observe(stage);
 }
 reduced.addEventListener?.('change',e=>{if(e.matches&&active){clearTimeout(timer);setPlaying(false);}});

 document.addEventListener('visibilitychange',queue);
 document.querySelector('.film').addEventListener('toggle',(e)=>{if(!e.currentTarget.open)e.currentTarget.querySelector('video').pause();});
})();
