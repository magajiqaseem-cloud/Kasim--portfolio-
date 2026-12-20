const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const dialog=$('dialog'), body=$('#content'), lang=$('#lang'), t=k=>words[k][lang.selectedIndex]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const prices={6:380,5:680,4:1450}, rooms=[6,5,4], galleries={6:[6,8,7],5:[5,19,7],4:[4,18,8,7]}
const offers=[
 ['dining',12,'food',[12,13]],['wellness',14,'spa',[14,15,11]],['events',16,'wedding',[16,10]],['business',17,'meeting',[17,19]],['transfer',3,'car',[3,1]],['beach',10,'sea',[10,11,9]]]
const select=(el,items)=>el.innerHTML=items.map(([v,label])=>`<option value="${v}">${label}</option>`).join('')
const choices=ids=>ids.map(id=>[id,t(id)])
const wa='https://wa.me/2347033255503?text='+encodeURIComponent('Hello KEDG, I saw Veloria Grand and would like to discuss a hospitality website.')
$('.wa').href=wa
const type=$('#type'), price=$('#price'), guests=$('#guests'), units=$('#units'), start=$('#arrival'), end=$('#departure')
for(const el of [guests,units])select(el,Array.from({length:el===guests?8:4},(_,i)=>[i+1,i+1]))
guests.value=2
const date=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const tomorrow=s=>new Date(Date.parse(s)+86400000).toISOString().slice(0,10)
start.min=date(new Date())
start.value=tomorrow(start.min)
function dates(){if(!start.value)return
 end.min=tomorrow(start.value)
 if(end.value<end.min)end.value=end.min}
start.onchange=dates
dates()
function cards(){
 $('#cards').innerHTML=rooms.filter(id=>(!type.value||type.value==id)&&prices[id]<=+price.value).map(id=>`
 <article><button class="photo" data-gallery="${id}" aria-label="${t('gallery')} · ${t(id)}"><img loading="lazy" alt="${t(id)}" src="${id}.webp"><span>＋</span></button>
 <h3>${t(id)}</h3><p>${{6:58,5:96,4:240}[id]} m²　·　USD ${prices[id]} ${t('night')}</p>
 <button class="line" data-gallery="${id}">${t('gallery')}</button> <button class="line" data-reserve="${id}">${t('book')} ↗</button></article>`).join('')||t('empty')
}
type.onchange=price.onchange=cards
function language(){
 document.documentElement.lang=lang.value
 document.documentElement.dir=lang.value==='ar'?'rtl':'ltr'
 all('[data-t]').forEach(el=>el.textContent=t(el.dataset.t))
 all('[data-label]').forEach(el=>el.ariaLabel=t(el.dataset.label))
 select(type,[['',t('all')],...choices(rooms)])
 select(price,[[2000,t('all')],[400,'≤ USD 400'],[700,'≤ USD 700']])
 cards()
 $('#experiences').innerHTML=offers.map(([id,n,key])=>`<article id="${id}"><button class="photo" data-offer="${id}" aria-label="${t(n)}"><img loading="lazy" alt="${t(n)}" src="${n}.webp"><span>＋</span></button><h3>${t(n)}</h3><p>${t(key)}</p></article>`).join('')+`<button id="film" class="line">▷　${t('film')}</button>`
}
lang.onchange=language
language()
const menu=$('#menu')
function toggle(open){$('#links').classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
let timer,sequence=0
function clear(){clearInterval(timer);sequence++;dialog.onkeydown=null;body.querySelector('video')?.pause()}
function openBox(html,wide=false,film=false){
 clear();dialog.classList.toggle('wide',wide);dialog.classList.toggle('film-dialog',film);body.innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('#close').focus({preventScroll:true})
}
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{clear();body.replaceChildren()}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const note=()=>`<p class="fine">${t('demo')}</p>`
function panel(title,html){openBox(`<div class="panel"><h2 id="title">${t(title)}</h2>${html}${note()}</div>`)}
function concierge(){
 panel('help',`<p>${t('ask')}</p><div class="topics">${['times','food','spa','wedding','meeting','car','sea'].map((key,i)=>`<button class="line" data-answer="${key}">${t(i?offers[i-1][1]:'times')}</button>`).join('')}</div><p id="answer" role="status"></p><a class="line" href="${wa}">${t('wa')} · WhatsApp ↗</a>`)
}
function reserve(id){
 const count=+units.value, people=+guests.value
 if(!$('#stay').reportValidity())return
 if(people<count||people>count*2){guests.setCustomValidity(t('capacity'));guests.reportValidity();return}
 const nights=(end.valueAsNumber-start.valueAsNumber)/86400000
 panel('review',`<p dir="ltr">${start.value} → ${end.value}</p><p>${t('nights')} · ${nights}　${t('guests')} · ${people}　${t('units')} · ${count}</p><label>${t('rooms')}<select id="choice"></select></label><h3 id="total" aria-live="polite"></h3><button class="dark" id="confirm">${t('confirm')}</button>`)
 const choice=$('#choice')
 select(choice,rooms.map(n=>[n,t(n)+' · USD '+prices[n]]))
 choice.value=id||type.value||6
 choice.onchange=()=>$('#total').textContent=t('total')+' · USD '+prices[choice.value]*nights*count
 choice.onchange()
 $('#confirm').onclick=()=>panel('done',`<p>${t(choice.value)} · ${$('#total').textContent}</p><p dir="ltr">${start.value} → ${end.value}</p>`)
}
guests.onchange=units.onchange=()=>guests.setCustomValidity('')
$('#stay').onsubmit=e=>{e.preventDefault();reserve()}
function gallery(list,tour=false){
 let pos=0,playing=tour&&!reduced.matches
 openBox(`<div class="stage"></div><div class="caption"><div><small id="number"></small><h2 id="title"></h2></div><div class="controls" dir="ltr"><button class="circle" id="prev" aria-label="${t('prev')}">←</button><button class="circle" id="play"></button><button class="circle" id="next" aria-label="${t('next')}">→</button></div></div>`,true)
 const stage=$('.stage'),play=$('#play')
 async function frame(delta){
  pos=(list.length+pos+delta)%list.length
  const stamp=++sequence,layer=document.createElement('div')
  layer.className='layer'+(tour?' paired':'')
  const side=[11,3,19,18,5,18,11,10,13,15,9,11]
  const pics=(tour&&innerWidth>=850?[list[pos],side[pos]]:[list[pos]]).map(n=>{
   let img=new Image();img.alt=t(n);img.src=n+'.webp';layer.append(img);return img.decode().catch(()=>{})})
  await Promise.all(pics)
  if(sequence!==stamp||!dialog.open)return
  const old=stage.lastElementChild
  stage.append(layer);if(old)setTimeout(()=>old.remove(),850)
  $('#number').textContent=String(pos+1).padStart(2,'0')+' / '+list.length
  $('#title').textContent=t(list[pos])
  if(playing&&pos===list.length-1)run(false)
  else if(playing){const next=new Image();next.src=list[pos+1]+'.webp'}
 }
 function run(on){playing=on;clearInterval(timer);stage.classList.toggle('moving',on);play.innerHTML=on?'<svg width="16" height="18" fill="currentColor"><path d="M2 1h4v16H2zM10 1h4v16h-4z"/></svg>':'▷';play.ariaLabel=t(on?'pause':'play');if(on)timer=setInterval(()=>{if(!document.hidden)frame(1)},3800)}
 function move(n){run(false);frame(n)}
 $('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1)
 play.onclick=()=>{if(!playing&&pos===list.length-1)frame(1);run(!playing)}
 dialog.onkeydown=e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}
 swipe(stage,move);frame(0);run(playing)
}
function swipe(el,fn){
 let x,y
 el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 el.ontouchend=e=>{let p=e.changedTouches[0],dx=p.clientX-x;if(Math.abs(dx)>Math.max(45,Math.abs(p.clientY-y)))fn(dx<0?1:-1)}
}
$('#tour').onclick=()=>gallery([0,1,2,4,6,7,8,9,12,14,10,20],true)
let slide=0
async function hero(n){
 slide=(slide+n+3)%3
 const index=slide,img=new Image()
 img.src=['hero.webp','8.webp','20.webp'][index];img.alt='';img.className='back'
 await img.decode()
 if(index!==slide)return
 const old=$('.back');old.before(img);old.classList.add('out');setTimeout(()=>old.remove(),900)
 $('#counter').textContent='0'+(slide+1);$('em').style.width=(slide+1)*100/3+'%'
}
$('#back').onclick=()=>hero(-1);$('#forward').onclick=()=>hero(1)
swipe($('#hero'),hero)
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return
 if(el!==menu)toggle(false)
 const d=el.dataset
 if('help'in d)concierge()
 if(d.answer)$('#answer').textContent=t(d.answer==='times'?'hours':d.answer)
 if('book'in d||d.reserve){$('#stay').scrollIntoView({block:'center'});start.focus({preventScroll:true});if(d.reserve){type.value=d.reserve;price.value=2000;cards()}}
 if(d.gallery)gallery(galleries[d.gallery])
 if(d.offer)gallery(offers.find(a=>a[0]===d.offer)[3])
 if(el.id==='film'||'film'in d)cinematicFilm()
})

/* KEDG cinematic tour: square desktop film, original portrait film on narrow screens. */
function cinematicFilm(){
 const left=[0,1,2,9,10,20],right=[4,6,7,8,12,14]
 const sideMedia=matchMedia('(min-width: 700px) and (min-aspect-ratio: 1/1)')
 const desktopFile='Veloria_Grand_Suites_Desktop_Cinematic.mp4',portraitFile='Veloria_Grand_Suites_GitHub_Optimized.mp4'
 const desktopPoster='Veloria_Desktop_Poster.webp',portraitPoster='veloria-film-poster.webp'
 const wide=sideMedia.matches
 let position=0,playing=!reduced.matches,revision=0
 const slideMarkup=n=>`<figure class="film-slide"><img src="${n}.webp" alt=""><figcaption>${t(n)}</figcaption></figure>`
 openBox(`<div class="film-stage${wide?' film-desktop-source':''}" dir="ltr">
  <div class="film-side" id="film-left">${slideMarkup(left[0])}</div>
  <div class="film-center"><h2 class="film-title" id="title">${t('film')}</h2><video playsinline controls preload="none" width="720" height="${wide?720:1280}" src="${wide?desktopFile:portraitFile}" poster="${wide?desktopPoster:portraitPoster}" aria-labelledby="title"></video></div>
  <div class="film-side" id="film-right">${slideMarkup(right[0])}</div>
  <button type="button" id="film-slides-toggle" class="film-slides-toggle" aria-pressed="false"></button>
 </div>`,false,true)
 const stage=$('.film-stage'),toggle=$('#film-slides-toggle'),video=stage.querySelector('video')
 const stamp=sequence
 function selectFilm(on){
  if(!stage.isConnected||!dialog.open)return
  const path=on?desktopFile:portraitFile
  if(video.getAttribute('src')===path)return
  const time=video.currentTime,wasPlaying=!video.paused
  stage.classList.toggle('film-desktop-source',on)
  video.height=on?720:1280
  video.poster=on?desktopPoster:portraitPoster
  video.src=path
  video.addEventListener('loadedmetadata',()=>{
   if(video.getAttribute('src')!==path||!stage.isConnected)return
   if(Number.isFinite(video.duration))video.currentTime=Math.min(time,Math.max(0,video.duration-.1))
   if(wasPlaying)video.play().catch(()=>{})
  },{once:true})
  video.load()
 }
 const onMedia=e=>selectFilm(e.matches)
 sideMedia.addEventListener('change',onMedia)
 dialog.addEventListener('close',()=>sideMedia.removeEventListener('change',onMedia),{once:true})
 video.addEventListener('error',()=>{if(video.getAttribute('src')===desktopFile)selectFilm(false)})
 function frame(){
  if(!sideMedia.matches||document.hidden||!dialog.open)return
  position=(position+1)%left.length
  const current=++revision
  ;[[stage.querySelector('#film-left'),left[position]],[stage.querySelector('#film-right'),right[position]]].forEach(async ([side,n])=>{
   const figure=document.createElement('figure')
   figure.className='film-slide film-enter'
   const img=new Image(),caption=document.createElement('figcaption')
   img.alt='';img.src=n+'.webp';caption.textContent=t(n);figure.append(img,caption)
   try{await img.decode()}catch{return}
   if(sequence!==stamp||revision!==current||!dialog.open||!stage.isConnected)return
   // Keep the previous opaque image underneath until the new image has fully faded in.
   const finish=()=>{while(side.contains(figure)&&side.firstElementChild!==figure)side.firstElementChild.remove()}
   figure.addEventListener('animationend',finish,{once:true})
   side.append(figure)
   if(reduced.matches)finish()
  })
 }
 function run(on){
  playing=on;clearInterval(timer)
  toggle.textContent=(on?'❚❚ ':'▷ ')+t(on?'pause':'play')+' · '+t('gallery')
  toggle.setAttribute('aria-pressed',String(!on))
  if(on)timer=setInterval(frame,4000)
 }
 toggle.onclick=()=>run(!playing)
 run(playing)
 video.play().catch(()=>{/* Native controls remain available when autoplay is blocked. */})
}
