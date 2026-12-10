/*! DemoGallery: cinematic detail gallery for the Aureon and Palmstone concept demos.
    Kasim Elite Digital Global. Plain JS, no dependencies.

    Aureon-only edition: a view may supply its own src/srcset/alt for an interior
    concept reveal. Existing single-photo tours retain their original behavior.

    DemoGallery.mount(el, {
      src, srcset, sizes, alt,
      views: [{label:'Full view'}, {label:'Grille', x:.78, y:.6, s:2.1}, ...],  // x/y = focus point 0-1, s = zoom
      auto: true,          // glide through the views while on screen (off with reduced motion)
      note: 'Close-ups are details of the same image.'
    }) -> {go(i), destroy()}
*/
(function (w, d) {
  'use strict';
  var RM = w.matchMedia ? w.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var css = d.createElement('style');
  css.textContent = [
    '.gx{position:relative}',
    '.gx-stage .gx-img{opacity:1}.gx-stage .gx-img.gx-back{opacity:0}.gx-replay{position:absolute;right:12px;top:12px;z-index:2;min-height:44px;padding:0 14px;border:1px solid #ffffff66;border-radius:999px;background:#05070acc;color:#fff;cursor:pointer;font:500 13px system-ui}',
    '.gx-toolbar{position:absolute;top:0;left:0;width:100%;aspect-ratio:16/9;pointer-events:none}.gx-toolbar button{pointer-events:auto}.gx-reset{display:none}',
    '@media(max-width:760px){.gx-mobile-clear .gx-toolbar{position:static;aspect-ratio:auto;pointer-events:auto;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:10px 8px;background:#0c1016;border-bottom:1px solid #ffffff1a}.gx-mobile-clear .gx-toolbar button{position:static;inset:auto;transform:none;margin:0;min-height:44px;min-width:44px;border:1px solid #ffffff40;border-radius:8px;background:#151b24;color:#fff;font:500 12px system-ui;opacity:1;padding:0 10px}.gx-mobile-clear .gx-toolbar .gx-arrow{font-size:24px;width:44px;height:44px}.gx-mobile-clear .gx-reset{display:block}.gx-mobile-clear .gx-toolbar .gx-label{position:static;flex-basis:100%;margin:4px 0 0;padding:4px 0;background:none;backdrop-filter:none;text-align:center;font-size:11px}.gx-mobile-clear .gx-stage .gx-img{object-fit:contain}.gx-mobile-clear .gx-stage:after{display:none}}',
    '@media(max-width:760px){.gx-mobile-clear .gx-toolbar{display:grid;grid-template-columns:44px minmax(0,1fr) minmax(0,1fr) 44px}.gx-mobile-clear .gx-prev{grid-column:1;grid-row:1}.gx-mobile-clear .gx-play{grid-column:2;grid-row:1}.gx-mobile-clear .gx-replay{grid-column:3;grid-row:1}.gx-mobile-clear .gx-next{grid-column:4;grid-row:1}.gx-mobile-clear .gx-reset{grid-column:1/-1;grid-row:2}.gx-mobile-clear .gx-toolbar .gx-label{grid-column:1/-1;grid-row:3}}',
    '.gx-stage[data-contain] .gx-img{object-fit:contain}',
    '.gx-play{position:absolute;top:12px;left:12px;z-index:2;min-height:44px;padding:0 14px;border:1px solid #ffffff66;border-radius:999px;background:#05070acc;color:#fff;cursor:pointer;font:500 13px inherit}',
    '.gx-stage{position:relative;aspect-ratio:16/9;overflow:hidden;background:#07090C;border-radius:inherit;touch-action:pan-y}',
    // A wider desktop frame can keep its height without leaving black bars:
    // fill only the spare area with a subdued extension of the same shot.
    '.feat-gallery .gx-cinematic.gx-edge::before{content:"";position:absolute;inset:-22px;background-image:linear-gradient(#080a0f66,#080a0f99),var(--gx-backplate);background-position:center;background-size:cover;filter:blur(16px);pointer-events:none}',
    '.feat-gallery .gx-cinematic.gx-edge .gx-img{object-fit:contain;z-index:1}.feat-gallery .gx-cinematic.gx-edge .gx-door-reveal{background:transparent;z-index:1}',
    // Portrait and square shots get a taller frame on portrait phones instead
    // of being cropped to a landscape box. The stage remains width constrained.
    '@media(max-width:760px) and (orientation:portrait){.feat-gallery .gx-cinematic.gx-edge{aspect-ratio:var(--gx-ratio,1.6);max-height:72svh}.feat-gallery.gx-mobile-clear .gx-cinematic.gx-edge .gx-img{transform:var(--gx-frame-transform,none)!important}}',
    // Match the frame to the shot on laptops too. Bound the height on short
    // screens, and keep the overlay aligned with the centered picture.
    '@media(min-width:761px){.feat-gallery .gx-cinematic.gx-edge,.feat-gallery .gx-cinematic.gx-edge+.gx-toolbar{--gx-fit-width:min(100%,calc(var(--gx-ratio,1.6) * min(70svh,610px)));width:var(--gx-fit-width);aspect-ratio:var(--gx-ratio,1.6)}.feat-gallery .gx-cinematic.gx-edge{margin-inline:auto}.feat-gallery .gx-cinematic.gx-edge+.gx-toolbar{left:0;right:0;margin-inline:auto;z-index:2}}',
    '@media(min-width:761px) and (max-width:820px){.feat-gallery.gx-mobile-clear .gx-cinematic.gx-edge .gx-img{transform:var(--gx-frame-transform,none)!important}}',
    '.gx-opening-title{position:absolute;inset:0 0 auto;z-index:2;display:grid;justify-items:center;gap:3px;padding:clamp(18px,5%,35px) 10px 32px;color:#fff;background:linear-gradient(#07090cdb,transparent);opacity:0;pointer-events:none;transition:opacity .38s ease;text-align:center}',
    '.gx-opening-title.is-visible{opacity:1}.gx-opening-title small{font:600 clamp(9px,1.45vw,11px)/1.35 system-ui;letter-spacing:.24em;text-transform:uppercase;color:#f3d38e}.gx-opening-title strong{font:500 clamp(24px,3.8vw,44px)/1.02 Georgia,serif;letter-spacing:.01em;text-shadow:0 2px 16px #000}',
    '@media(max-width:760px){.gx-opening-title{padding:12px 10px 22px}}@media(prefers-reduced-motion:reduce){.gx-opening-title,.gx-opening-media{transition:none!important}}',
    '.gx-door-reveal{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:contain;background:#07090c;opacity:0;pointer-events:none;transition:opacity .35s ease}.gx-door-reveal.is-ready{opacity:1}.gx-door-reveal[hidden]{display:none}',
    '.gx-stage .gx-img{position:absolute;animation:none!important;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:50% 50%;will-change:transform;transition:transform 1.5s cubic-bezier(.65,0,.25,1),filter 1.5s}',
        '.gx-label{position:absolute;left:14px;bottom:14px;z-index:2;padding:6px 12px;border-radius:999px;font-family:inherit;font-size:12px;font-weight:600;line-height:1.2;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:rgba(5,7,10,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);transition:opacity .4s}',
    '.gx-arrow{position:absolute;top:50%;z-index:2;width:44px;height:44px;margin-top:-22px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(5,7,10,.5);color:#fff;font-family:inherit;font-size:22px;line-height:1;cursor:pointer;display:grid;place-items:center;opacity:.85;transition:opacity .2s,background .2s}',
    '.gx-arrow:hover{opacity:1;background:rgba(5,7,10,.75)}',
    '.gx-prev{left:12px}.gx-next{right:12px}',
    '.gx-thumbs{display:flex;gap:8px;margin-top:10px;overflow-x:auto;scrollbar-width:none;padding:2px}',
    '.gx-thumbs::-webkit-scrollbar{display:none}',
    '.gx-thumb{flex:0 0 auto;width:88px;aspect-ratio:16/9;border-radius:8px;border:2px solid transparent;background-repeat:no-repeat;cursor:pointer;padding:0;opacity:.62;transition:opacity .25s,border-color .25s,transform .25s}',
    '.gx-thumb:hover{opacity:.9}',
    '.gx-thumb[aria-current="true"]{opacity:1;border-color:var(--gx-accent,#E3A93C)}',
    '.gx-note{margin:8px 0 0;font-size:12px;line-height:1.4;opacity:.7}',
    '@media (max-width:640px){.gx-thumb{width:72px}.gx-arrow{width:40px;height:40px;margin-top:-20px}}',
    '@media (prefers-reduced-motion:reduce){.gx-stage .gx-img{transition:none}}'
  ].join('');
  d.head.appendChild(css);

  function place(v) {
    var s = v.s || 1, x = v.x == null ? .5 : v.x, y = v.y == null ? .5 : v.y;
    var lim = (s - 1) * 50, tx = Math.max(-lim, Math.min(lim, -s * (x - .5) * 100)), ty = Math.max(-lim, Math.min(lim, -s * (y - .5) * 100));
    return 'translate(' + tx.toFixed(2) + '%,' + ty.toFixed(2) + '%) scale(' + s + ')';
  }
  function thumbPos(v) {
    var s = v.s || 1; if (s <= 1) return '50% 50%';
    var px = Math.max(0, Math.min(100, ((v.x == null ? .5 : v.x) * s - .5) / (s - 1) * 100)),
        py = Math.max(0, Math.min(100, ((v.y == null ? .5 : v.y) * s - .5) / (s - 1) * 100));
    return px.toFixed(1) + '% ' + py.toFixed(1) + '%';
  }

  function mount(el, o) {
    var views = o.views && o.views.length ? o.views : [{ label: 'Full view' }];
    var first = views[0].opening ? views[0] : null;
    var initialSrc=first?first.src:o.src, initialSet=first?'':o.srcset;
    var id = 'gx' + Math.random().toString(36).slice(2, 7), i = 0, timer = 0, vis = false, user = !o.auto, request = 0, destroyed = false;
    el.innerHTML =
      '<div class="gx" role="group" aria-roledescription="gallery" aria-label="' + (o.label || 'Photo gallery') + '">' +
      '<div class="gx-stage' + (o.cinematic ? ' gx-cinematic' : '') + (o.stageClass ? ' ' + o.stageClass : '') + '"><img class="gx-img" src="' + initialSrc + '"' + (initialSet ? ' srcset="' + initialSet + '"' : '') + (o.sizes ? ' sizes="' + o.sizes + '"' : '') +
      ' width="1600" height="900" alt="' + (o.alt || '') + '" decoding="async">' +
      (views.length > 1 ? '<button type="button" class="gx-arrow gx-prev" aria-label="Previous view">&#8249;</button><button type="button" class="gx-arrow gx-next" aria-label="Next view">&#8250;</button>' : '') +
      (views.length > 1 ? '<button type="button" class="gx-play" aria-pressed="false">Pause tour</button><button type="button" class="gx-replay">Replay tour</button>' : '') +
      '<span class="gx-label" aria-live="polite"></span>' + (o.badge || '') + '</div>' +
      (views.length > 1 ? '<div class="gx-thumbs">' + views.map(function (v, k) {
        return '<button type="button" class="gx-thumb" id="' + id + k + '" aria-label="' + v.label + '" style="background-image:url(\'' + (v.thumb || v.src || o.thumb || o.src) + '\');background-size:' + ((v.s || 1) * 100) + '% auto;background-position:' + thumbPos(v) + '"></button>';
      }).join('') + '</div>' : '') +
      (views.length > 1 && o.note !== false ? '<p class="gx-note">' + (o.note || 'Close-ups are details of the same image.') + '</p>' : '') +
      '</div>';
    var img = el.querySelector('.gx-img'), label = el.querySelector('.gx-label'), thumbs = [].slice.call(el.querySelectorAll('.gx-thumb')), stage = el.querySelector('.gx-stage');
    var back = img.cloneNode(); back.classList.add('gx-back'); back.alt = ''; back.setAttribute('aria-hidden','true'); stage.insertBefore(back,img);
    var edgeFit=o.cinematic&&el.classList.contains('feat-gallery');
    if(edgeFit)stage.classList.add('gx-edge');
    function setFraming(width,height,source){
      if(!edgeFit||!width||!height)return;
      stage.parentElement.style.setProperty('--gx-ratio',Math.min(2.1,Math.max(.72,width/height)).toFixed(4));
      stage.style.setProperty('--gx-backplate','url('+JSON.stringify(source)+')');
    }
    img.addEventListener('load',function(){
      if(!destroyed&&!loading&&!mediaActive)setFraming(img.naturalWidth,img.naturalHeight,img.currentSrc||img.src);
    });
    var currentSource=initialSrc,loading=false,movement=null,media=null,mediaTicket=null,mediaActive=false,holdOverride=0,videoPaused=false,mediaLoadTimeout=0;
    var introTitle, introName, introRemaining=0, introSince=0, openingExit=0, parked=false, mediaOpening=false, introPlaying=false;
    if(first){
      introTitle=d.createElement('div');introTitle.className='gx-opening-title';introTitle.setAttribute('aria-hidden','true');
      var marque=d.createElement('small');marque.textContent='Aureon Motors';
      introName=d.createElement('strong');introTitle.append(marque,introName);
    }
    if(o.once){
      media=d.createElement('video');
      media.className='gx-door-reveal';media.hidden=true;media.muted=true;media.defaultMuted=true;media.playsInline=true;media.preload='auto';
      media.setAttribute('aria-hidden','true');
      stage.insertBefore(media,stage.querySelector('.gx-arrow'));
      if(introTitle)stage.insertBefore(introTitle,stage.querySelector('.gx-arrow'));
      media.addEventListener('loadeddata',function(){
        if(destroyed||mediaTicket!==request)return;
        if(mediaOpening)return; // Keep the hero's exact frame while the clip preloads.
        clearTimeout(mediaLoadTimeout);loading=false;
        setFraming(media.videoWidth,media.videoHeight,img.currentSrc||img.src);
        if(Number.isFinite(media.duration))holdOverride=Math.ceil(media.duration*1000)+250;
        syncMedia();schedule();
      });
      media.addEventListener('playing',function(){
        if(mediaTicket!==request)return;
        if(!mediaOpening){media.classList.add('is-ready');return;}
        var ticket=request;
        function reveal(){
          if(destroyed||ticket!==request||!mediaActive||media.paused||media.readyState<2)return;
          clearTimeout(mediaLoadTimeout);introPlaying=true;
          media.classList.add('is-ready');
          introTitle.classList.remove('is-visible');
        }
        if(media.requestVideoFrameCallback)media.requestVideoFrameCallback(reveal);
        else w.requestAnimationFrame(reveal);
      });
      media.addEventListener('ended',function(){
        if(!mediaOpening||mediaTicket!==request||!introPlaying)return;
        introPlaying=false;mediaOpening=false;
        if(!user&&vis&&!d.hidden&&!RM.matches)advance(1);
        else schedule();
      });
      media.addEventListener('error',function(){
        if(destroyed||mediaTicket!==request)return;
        if(mediaOpening){clearMedia();if(!introRemaining)animateOpening();schedule();return;}
        clearMedia();loading=false;schedule();
      });
    }
    function clearMedia(){
      clearTimeout(openingExit);parked=false;
      if(!media||media.hidden)return;
      clearTimeout(mediaLoadTimeout);mediaTicket=null;mediaActive=false;mediaOpening=false;introPlaying=false;media.pause();media.hidden=true;
      media.classList.remove('is-ready','gx-opening-media');media.removeAttribute('src');media.load();
    }
    function syncMedia(){
      if(!media||!mediaActive)return;
      if(!vis||d.hidden||RM.matches||videoPaused||(mediaOpening&&(introRemaining||user))){media.pause();return;}
      if(!media.ended&&media.paused)media.play().catch(function(){});
    }
    function animateOpening(){
      introTitle.classList.remove('is-visible');
      camera({s:1,glide:'opening',hold:2500});
    }
    function openingStart(){
      introRemaining=0;
      if(!mediaActive||!mediaOpening){animateOpening();schedule();return;}
      syncMedia();
      mediaLoadTimeout=setTimeout(function(){
        if(destroyed||!mediaOpening||introPlaying)return;
        clearMedia();animateOpening();schedule();
      },5000);
    }
    function finishFrame(v,ticket){
      camera(v);
      if(parked){
        media.classList.remove('is-ready');
        openingExit=setTimeout(clearMedia,400);
      }
      if(v.opening){
        introRemaining=3000;introSince=0;
        introName.textContent=v.opening;
        introTitle.classList.add('is-visible');
        if(v.media&&media&&!RM.matches){
          mediaOpening=true;mediaActive=true;mediaTicket=ticket;videoPaused=false;
          media.classList.add('gx-opening-media');
          media.hidden=false;media.src=v.media;media.load();
        }
        schedule();return;
      }
      if(v.media&&media&&!RM.matches){
        loading=true;mediaTicket=ticket;mediaActive=true;videoPaused=false;
        media.hidden=false;media.src=v.media;media.load();syncMedia();
        mediaLoadTimeout=setTimeout(function(){
          if(destroyed||mediaTicket!==request||!loading)return;
          clearMedia();loading=false;schedule();
        },5500);
      }
      schedule();
    }
    function camera(v) {
      if(edgeFit)img.style.setProperty('--gx-frame-transform',place(v));
      if(movement)movement.cancel();
      movement=null;
      img.style.transformOrigin=v.focus||'';
      if(o.cinematic&&v.glide&&!RM.matches&&img.animate){
        var frames=[{scale:'.952'},{scale:'1',offset:.56},{scale:'.975'}],time=v.hold||3600;
        if(v.glide==='opening')frames=[{scale:'1',easing:'ease-in-out'},{scale:'1.035'}];
        if(v.glide==='return')frames=[{scale:'1.045',easing:'ease-out'},{scale:'1'}];
        if(v.glide==='focus')frames=[{scale:'1',easing:'cubic-bezier(.28,0,.18,1)'},{scale:'1.12',offset:.23},{scale:'1.12'}];
        if(v.glide==='power')frames=[{scale:'.89',easing:'cubic-bezier(.28,0,.18,1)'},{scale:'1',offset:900/time},{scale:'1'}];
        movement=img.animate(frames,{duration:time,fill:'both'});
      }
    }
    function showView(v) {
      var src=v.src||o.src, ticket=++request;
      loading=false;holdOverride=0;introRemaining=0;introSince=0;
      if(introTitle)introTitle.classList.remove('is-visible');
      stage.toggleAttribute('data-opening',Boolean(v.opening));
      if(!v.media&&mediaActive&&media.classList.contains('gx-opening-media')&&media.classList.contains('is-ready')){
        media.pause();mediaActive=false;mediaTicket=null;parked=true;
      }else clearMedia();
      if(src===currentSource&&(!v.opening||(img.complete&&img.naturalWidth))){
        if(img.complete)setFraming(img.naturalWidth,img.naturalHeight,img.currentSrc||img.src);
        img.style.objectFit=v.contain?'contain':'';
        img.style.transform=place(v);finishFrame(v,ticket);return;
      }
      clearTimeout(timer);
      loading=true;
      var next=new Image();
      next.onload=function(){
        if(destroyed||ticket!==request)return;
        loading=false;
        var oldFit=getComputedStyle(img).objectFit;
        back.srcset=img.srcset;back.sizes=img.sizes;back.src=img.src;
        back.style.transform=img.style.transform;back.style.objectFit=oldFit;
        if(edgeFit)back.style.setProperty('--gx-frame-transform',img.style.getPropertyValue('--gx-frame-transform'));
        back.style.transition='none';back.style.opacity='1';
        img.style.transition='none';img.style.opacity='0';
        img.srcset=v.srcset||(!v.src?o.srcset:'')||'';img.sizes=o.sizes||'100vw';img.src=src;img.alt=v.alt||o.alt||'';
        img.style.objectFit=v.contain?'contain':'';
        setFraming(next.naturalWidth,next.naturalHeight,src);
        img.style.transform=place(v);void img.offsetWidth;
        img.style.transition=RM.matches||parked?'none':'opacity .56s ease, transform 1.35s ease';
        back.style.transition=RM.matches||parked?'none':'opacity .56s ease';img.style.opacity='1';back.style.opacity='0';
        currentSource=src;finishFrame(v,ticket);
      };
      next.onerror=function(){
        if(destroyed||ticket!==request)return;
        if(v.opening&&src!==o.src){showView(Object.assign({},v,{src:o.src,media:null}));return;}
        clearMedia();loading=false;user=true;clearTimeout(timer);label.textContent='View unavailable — choose another detail';updatePlay();
      };
      next.src=src;
    }

    // Keep the photograph unobstructed on phones; desktop controls retain their positions.
    if (o.mobileToolbar) {
      el.classList.add('gx-mobile-clear');
      var bar = d.createElement('div'); bar.className = 'gx-toolbar';
      bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Photo tour controls');
      stage.insertAdjacentElement('afterend', bar);
      ['.gx-prev', '.gx-play', '.gx-replay', '.gx-next', '.gx-label'].forEach(function(sel) {
        var control = el.querySelector(sel); if(control) bar.appendChild(control);
      });
      var reset = d.createElement('button'); reset.type = 'button'; reset.className = 'gx-reset';
      reset.textContent = 'Full view'; reset.addEventListener('click', function(){go(Math.max(0,views.findIndex(function(v){return v.label==='Full view'})),true);});
      bar.insertBefore(reset, bar.querySelector('.gx-next'));
    }
    var play = el.querySelector('.gx-play');
    function updatePlay(){if(play){play.hidden=RM.matches;var paused=user||RM.matches;play.textContent=paused?'Play tour':'Pause tour';play.setAttribute('aria-pressed',String(!paused));}}
    if(play)play.addEventListener('click',function(){user=!user;videoPaused=user;syncMedia();schedule();updatePlay();});
    var replay=el.querySelector('.gx-replay');
    if(replay)replay.addEventListener('click',function(){user=false;go(0);});
    var picker;
    if(o.details){
      var field=d.createElement('label');
      field.className='gx-detail-picker';
      field.textContent='Inspect a detail';
      picker=d.createElement('select');
      picker.add(new Option('Choose a detail',''));
      o.details.forEach(function(v,k){picker.add(new Option(v.label,k));});
      field.appendChild(picker);
      el.querySelector('.gx').appendChild(field);
      picker.addEventListener('change',function(){
        if(picker.value===''){go(i,true);return;}
        var detail=o.details[Number(picker.value)];
        if(o.once&&views.indexOf(detail)>=0){go(views.indexOf(detail),true);return;}
        user=true;clearTimeout(timer);
        stage.setAttribute('data-inspect','');
        stage.style.setProperty('--inspection-transform',place(detail));
        stage.removeAttribute('data-contain');
        showView(detail);
        label.textContent=detail.label+(detail.concept?' · Concept render':'');
        thumbs.forEach(function(t){t.removeAttribute('aria-current');});
        updatePlay();
      });
    }
    var subview=0;
    function advance(direction,byUser){
      var next=subview+direction, stages=views[i].stages;
      if(stages && next>=0 && next<stages.length){go(i,byUser,next);return;}
      if(o.once&&direction<0&&i===0)return;
      if(o.once&&direction>0&&i===views.length-1){
        user=true;clearTimeout(timer);updatePlay();
        if(!byUser&&o.onComplete)o.onComplete();
        return;
      }
      var target=(i+direction+views.length)%views.length;
      var last=direction<0 && views[target].stages;
      go(target,byUser,last?last.length-1:0);
    }
    function go(n, byUser, part) {
      i = (n + views.length) % views.length;
      if(picker)picker.value='';
      subview=part||0;
      var view=views[i], step=view.stages && view.stages[subview];
      var frame=step?Object.assign({},view,step):view;
      stage.toggleAttribute('data-inspect',Boolean(step||o.original||frame.contain));
      stage.style.setProperty('--inspection-transform',place(frame));
      stage.toggleAttribute('data-front',views[i].label==='Front detail');
      if(byUser){user=true;clearTimeout(timer);}
      stage.dataset.tourFrame=view.label;
      if(frame.closeHold)stage.dataset.closeHold=frame.closeHold;else delete stage.dataset.closeHold;
      showView(frame);
      stage.toggleAttribute('data-contain',Boolean(frame.contain));
      label.textContent = (o.details?(i+1)+' / '+views.length+' · ':'')+view.label+(step?' · '+(subview+1)+'/'+view.stages.length+' '+step.label:'')+(frame.concept?' · Concept render':'');
      thumbs.forEach(function (t, k) { if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
      if(!byUser)schedule();
      updatePlay();
    }
    function schedule() {
      clearTimeout(timer);
      if(introSince){
        introRemaining=Math.max(1,introRemaining-(performance.now()-introSince));introSince=0;
      }
      if(!o.auto||loading||user||!vis||RM.matches||d.hidden||views.length<2)return;
      if(introRemaining){
        introSince=performance.now();
        timer=setTimeout(function(){introSince=0;openingStart();},introRemaining);
      }else if(!mediaOpening){
        timer=setTimeout(function(){advance(1);},Math.max(holdOverride,views[i].hold||o.interval||4800));
      }
    }
    thumbs.forEach(function (t, k) { t.addEventListener('click', function () { go(k, true); }); });
    var pv = el.querySelector('.gx-prev'), nx = el.querySelector('.gx-next');
    if (pv) pv.addEventListener('click', function (e) { e.stopPropagation(); advance(-1, true); });
    if (nx) nx.addEventListener('click', function (e) { e.stopPropagation(); advance(1, true); });
    var onKey = function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
      e.preventDefault(); e.stopPropagation();
      advance(e.key === 'ArrowRight' ? 1 : -1, true);
      if (thumbs[i] && el.contains(d.activeElement) && d.activeElement.classList.contains('gx-thumb')) thumbs[i].focus();
    };
    el.addEventListener('keydown', onKey);
    var sx=0,sy=0,pointer=null;
    stage.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'||!e.isPrimary)return;
      pointer=e.pointerId;sx=e.clientX;sy=e.clientY;
      if(stage.setPointerCapture)stage.setPointerCapture(pointer);
    },{passive:true});
    stage.addEventListener('pointerup', function (e) {
      if(pointer!==e.pointerId)return;pointer=null;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) { advance(dx < 0 ? 1 : -1, true); if (o.onSwipe) o.onSwipe(); }
    }, { passive: true });
    ['pointercancel','lostpointercapture'].forEach(function(type){stage.addEventListener(type,function(){pointer=null;},{passive:true});});

    var io = 'IntersectionObserver' in w ? new w.IntersectionObserver(function (es) { vis = es[0].isIntersecting; syncMedia(); schedule(); }, { threshold: .35 }) : null;
    if (io) io.observe(stage); else vis = true;
    var onVis = function () { syncMedia();schedule(); };
    d.addEventListener('visibilitychange', onVis);
    var onMotion=function(){if(RM.matches&&movement)movement.cancel();syncMedia();schedule();updatePlay();};
    if(RM.addEventListener)RM.addEventListener('change',onMotion);
    go(0);
    return { go: function (n) { go(n, true); }, destroy: function () { destroyed=true;request++;clearMedia();if(movement)movement.cancel();el.removeEventListener('keydown', onKey); if(RM.removeEventListener)RM.removeEventListener('change',onMotion); clearTimeout(timer); if (io) io.disconnect(); d.removeEventListener('visibilitychange', onVis); } };
  }
  w.DemoGallery = { mount: mount };
})(window, document);
