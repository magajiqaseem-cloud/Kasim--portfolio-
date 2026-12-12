(function(){
  'use strict';
  var still=function(src){return function(title, note, from, to, x, y){
    return {src:src,title:title,note:note,from:from||1,to:to||1.035,x:x||50,y:y||50};
  }};
  var waterfront=still('featured-estate-1600.webp'), gables=still('estate-1672.webp');
  function home(id){return still('homes/'+id+'-1600.webp')}
  function concept(id,title,note,x){var s=still('tour/key-biscayne-'+id+'.webp')(title,note,1,1.055,x);s.render=true;return s}
  // A close view must be genuinely visible in its own listing's source image.
  var scenes={
    p1:[home('p1')('Penthouse exterior','The glazed corner residence above Biscayne Bay.'),home('p1')('Living area through the glazing','A closer view into the illuminated reception rooms.',1.22,1.27,20,55),home('p1')('Wraparound terrace','Nightfall over the open bay.',1.16,1.22,81,72)],
    p2:[gables('Grand exterior','Pale stone and bronze accents along the palm-lined approach.'),gables('Entrance and reflecting water','A closer look at the steps, glazing and water feature.',1.19,1.25,80,65),gables('Upper terrace','Stone columns frame the glazed balcony.',1.18,1.24,86,28),gables('Exterior finale','The complete villa setting.',1,1.014,52,54)],
    p3:[home('p3')('Townhouse façade','Layered terraces and a quiet, tree-lined street.'),home('p3')('Roof terrace','The top-floor terrace and shade canopy.',1.22,1.28,66,14),home('p3')('Garden approach','A nearer view of the gate and courtyard planting.',1.19,1.25,62,80)],
    p4:[home('p4')('Oceanfront architecture','The building and its continuous glass balconies.'),home('p4')('Ocean-facing balconies','Deep terraces above the beachfront path.',1.20,1.26,58,38),home('p4')('Beachfront approach','The path and planting at the base of the building.',1.18,1.24,55,85)],
    p5:[waterfront('Grand exterior','Limestone, walnut screens and clean-lined waterfront architecture.',1.10,1.16,45,38),concept('living','Living room','A warm, open lounge leading onto the bayfront terrace.',43),concept('kitchen','Dining room and kitchen','Walnut cabinetry and a limestone island beside the dining table.',64),concept('bedroom','Primary bedroom','A quiet upstairs retreat looking out to Biscayne Bay.',31),concept('bathroom','Primary bathroom','A soaking tub, double vanity and honed limestone.',60),waterfront('Upper terrace','Glass balustrades and timber privacy screens.',1.18,1.25,52,25),waterfront('Infinity pool','The pool and lounge deck at the water’s edge.',1.17,1.25,62,83),waterfront('Exterior finale','The full estate, framed by palms and open water.',1,1.014,50,52)],
    p6:[home('p6')('Waterfront tower','The glazed tower overlooking the bay.'),home('p6')('Pool deck','The illuminated amenity terrace above the waterfront.',1.20,1.25,57,82)],
    r1:[home('r1')('Skyline living room','A furnished lounge with floor-to-ceiling glazing.'),home('r1')('Night skyline','A closer look at the city from the living room.',1.22,1.28,36,46)],
    r2:[home('r2')('Garden villa exterior','A Mediterranean-inspired villa with arched openings.'),home('r2')('Arched loggia','The garden-side arches leading out to the terrace.',1.18,1.24,72,60),home('r2')('Swimming pool','The pool beside the outdoor living area.',1.16,1.22,88,87),home('r2')('Garden and grounds','Landscaping around the villa and terrace.',1.17,1.23,32,82)],
    r3:[home('r3')('Townhouse exterior','A late-evening view of the contemporary townhouse.'),home('r3')('Roof terrace','An outdoor lounge framed by warm lighting.',1.19,1.25,69,32)]
  };
  var finale={
    p1:'The penthouse and terrace above the bay at night.',
    p3:'The townhouse and leafy streetscape in one view.',
    p4:'The oceanfront residence framed by palms.',
    p6:'The tower and illuminated pool deck from the bay.',
    r2:'The villa, pool and landscaped grounds together.',
    r3:'The townhouse and rooftop terrace after sunset.'
  };
  Object.keys(finale).forEach(function(id){
    scenes[id][0].to=1.075;
    scenes[id].push(home(id)('Exterior finale',finale[id],1,1.012));
  });

  var interiors={
    p1:['Warm seating beside the wraparound glazing.','Bronze and walnut finishes in the corner residence.','A quiet suite above the Brickell waterfront.','Warm stone fixtures and a walk-in shower.'],
    p2:['A limestone-framed lounge overlooking the palms.','A warm chef’s kitchen with a generous prep island.','Soft neutral finishes and a tree-lined outlook.','A calm, pale-stone primary bathroom.'],
    p3:['Shaded garden views from the main living area.','A townhouse kitchen with natural oak finishes.','A calm upper-floor bedroom with leafy views.','An understated bathroom with warm stone finishes.'],
    p4:['A relaxed oceanfront lounge with a sand-toned palette.','Driftwood tones and compact coastal kitchen details.','A coastal bedroom with gentle daylight.','An oceanfront home’s refined, sand-toned bathroom.'],
    p6:['Understated furnishings against the waterfront backdrop.','Warm cabinetry and streamlined surfaces for apartment living.','A quiet bedroom within the modern waterfront tower.','A tailored bathroom with clean lines and soft lighting.'],
    r1:['A furnished lounge overlooking the city at night.','A modern kitchen finished in warm walnut and gray.','A furnished bedroom in the Brickell apartment.','A contemporary bathroom in a charcoal and stone palette.'],
    r2:['An arched, garden-facing Mediterranean lounge.','Ivory plaster and warm oak in the family kitchen.','A restful bedroom with classic, softly arched details.','A garden-villa bathroom in warm neutral finishes.'],
    r3:['A townhouse lounge with warm wood and pale linen.','A contemporary kitchen in a compact townhouse footprint.','A quiet bedroom framed by leafy views.','A modern bathroom in taupe, wood and pale stone.']
  };
  function interior(id,key,title,note) {
    var frame=still('tour/interiors/'+id+'-'+key+'.webp')(title,note,1,1.028);
    frame.render=true;frame.room=key;return frame;
  }
  var availableInteriors=["p1-bathroom","p1-bedroom","p1-kitchen","p1-living","p2-bathroom","p2-bedroom","p2-kitchen","p2-living","p3-bathroom","p3-bedroom","p3-kitchen","p3-living","p4-bathroom","p4-bedroom","p4-kitchen","p4-living","p5-foyer","p5-guest","p6-bathroom","p6-bedroom","p6-kitchen","p6-living","r1-bathroom","r1-bedroom","r1-kitchen","r2-bathroom","r2-bedroom","r2-kitchen","r2-living","r3-bathroom","r3-bedroom","r3-kitchen","r3-living"]; // Matched renders committed with this preview.
  var roomKeys=['living','kitchen','bedroom','bathroom'];
  var roomTitles=['Living room','Kitchen','Primary bedroom','Bathroom & toilet'];
  Object.keys(interiors).forEach(function(id){
    var views=roomKeys.flatMap(function(k,i){return availableInteriors.includes(id+'-'+k)?[interior(id,k,roomTitles[i],interiors[id][i])]:[]});
    if(id==='r1'){
      scenes[id][0].room='living';scenes[id][0].render=true;
      scenes[id].splice(1,0,...views.filter(function(v){return v.room!=='living'}));
    }else{
      scenes[id].splice(id==='p2'?2:1,0,...views);
    }
  });
  if(availableInteriors.includes('p5-foyer'))scenes.p5.splice(1,0,interior('p5','foyer','Entrance & reception','The entrance opens onto honed limestone and vertical walnut finishes.'));
  if(availableInteriors.includes('p5-guest'))scenes.p5.splice(availableInteriors.includes('p5-foyer')?6:5,0,interior('p5','guest','Guest bathroom & toilet','A separate powder room with a sculptural vanity and warm lighting.'));
  scenes.p5.forEach(function(s){
    var m={'Living room':'living','Dining room and kitchen':'kitchen','Primary bedroom':'bedroom','Primary bathroom':'bathroom'};
    if(m[s.title])s.room=m[s.title];
  });
  window.PalmstoneTour={mount:function(dlg,actions){
    var guide=document.getElementById('ps-room-guide'), intro=dlg.querySelector('.ps-intro'), root=dlg.querySelector('.ps-tour'), stage=root.querySelector('.ps-stage');
    function el(id){return document.getElementById('ps-'+id)}
    var cards=el('room-cards'), start=el('start'), play=el('play'), prev=el('prev'), next=el('next'), sel=el('room'), fs=el('full'), bar=el('progress');
    var list=[], cache={}, index=-1, ticket=0, timer=0, remaining=3600, started=0, playing=false, done=false, open=false, current=null, point=null;
    var motion=matchMedia('(prefers-reduced-motion: reduce)');
    var wide=matchMedia('(min-width: 900px)'), reference=el('reference');
    function pair(){
      var active=list[index];
      if(!open||!wide.matches||!active){reference.hidden=true;return}
      // Pair the room with its own property, never another listing.
      var detail=list.find(function(v){return v.room&&v.src!==active.src});
      var other=active.src===list[0].src?detail:list[0];
      if(!other){reference.hidden=true;return}
      var version=ticket;
      load(other).then(function(base){
        if(!open||version!==ticket||!wide.matches)return;
        if(!base){reference.hidden=true;return}
        var img=base.cloneNode();img.alt='';
        var caption=document.createElement('figcaption');
        caption.textContent=other.title+' · Concept';
        reference.replaceChildren(img,caption);reference.hidden=false;
      });
    }
    wide.addEventListener('change',pair);
    function controls(){
      play.textContent=playing?'Pause':done?'Replay':'Play';play.setAttribute('aria-pressed',String(playing));
      stage.classList.toggle('is-paused',!playing||document.hidden);
      prev.disabled=index<=0;next.disabled=index>=list.length-1;
      var expanded=document.fullscreenElement===root||dlg.classList.contains('ps-expanded');
      fs.textContent=expanded?'Exit fullscreen':'Fullscreen';fs.setAttribute('aria-pressed',String(expanded));
    }
    function halt(remember){
      if(timer&&remember)remaining=Math.max(0,remaining-(performance.now()-started));
      clearTimeout(timer);timer=0;
    }
    function arm(){
      halt(false);if(!open||!playing||document.hidden||index<0)return;
      started=performance.now();timer=setTimeout(function(){timer=0;
        if(index+1<list.length)show(index+1,false);else{playing=false;done=true;controls()}
      },remaining);
    }
    function load(s){
      if(!cache[s.src]){
        var img=new Image();img.decoding='async';
        if(/^(featured-)?estate-\d+/.test(s.src)&&innerWidth*devicePixelRatio<=1050){
          img.src=s.src.replace(/-\d+/, '-1100');
        }else img.src=s.src;
        cache[s.src]=img.decode().then(function(){return img},function(){delete cache[s.src];return null});
      }
      return cache[s.src];
    }
    function show(pos,manual){
      if(!open||pos<0||pos>=list.length)return;
      halt(false);if(manual)playing=false;
      var s=list[pos], version=++ticket;
      controls();
      load(s).then(function(base){
        if(version!==ticket||!open)return;
        if(!base){
          playing=false;sel.value=String(Math.max(index,0));el('note').textContent='This image could not load. Select another view or try again.';controls();return;
        }
        var img=base.cloneNode();stage.style.aspectRatio=base.naturalWidth+' / '+base.naturalHeight;stage.style.setProperty('--ps-ratio',base.naturalWidth/base.naturalHeight);img.alt='';img.setAttribute('aria-hidden','true');
        img.style.setProperty('--from',s.from);img.style.setProperty('--to',s.to);img.style.setProperty('--px',s.x+'%');img.style.setProperty('--py',s.y+'%');
        var old=current;
        while(stage.children.length>1)stage.firstElementChild.remove();
        stage.append(img);void img.offsetWidth;img.classList.add('is-current');current=img;
        if(old){old.style.transform=getComputedStyle(old).transform;old.classList.replace('is-current','is-outgoing');setTimeout(function(){old.remove()},450)}
        index=pos;done=false;remaining=3600;
        sel.value=String(index);el('caption').textContent=s.title;el('note').textContent=s.note;
        el('count').textContent=(pos+1)+' / '+list.length+(s.render?' · Interior concept render':' · Concept property');
        bar.value=pos+1;bar.max=list.length;bar.setAttribute('aria-valuetext','Scene '+(pos+1)+' of '+list.length);
        controls();arm();pair();
        if(list[pos+1]&&!(navigator.connection&&navigator.connection.saveData))load(list[pos+1]);
      });
    }
    function exitFullscreen(){
      if(document.fullscreenElement===root&&document.exitFullscreen)document.exitFullscreen().catch(function(){});
      dlg.classList.remove('ps-expanded');controls();
    }
    function reset(){
      open=false;playing=false;done=false;index=-1;current=null;++ticket;halt(false);exitFullscreen();
      reference.replaceChildren();root.hidden=true;intro.hidden=false;guide.hidden=!cards.childElementCount;stage.replaceChildren();el('caption').textContent='';el('count').textContent='';el('note').textContent='';cache={};
    }
    function stop(restoreFocus){
      reset();actions.gallery(true);if(restoreFocus){start.focus({preventScroll:true});intro.scrollIntoView({block:'nearest'})}
    }
    function startTour(pos,auto){
      actions.gallery(false);open=true;root.hidden=false;intro.hidden=true;guide.hidden=true;
      playing=auto&&!motion.matches;el('caption').textContent='Loading tour…';show(pos,false);play.focus({preventScroll:true});dlg.scrollTop=0;
    }
    start.addEventListener('click',function(){startTour(0,true)});
    cards.addEventListener('click',function(e){
      var button=e.target.closest('[data-ps-room]');if(button)startTour(Number(button.dataset.psRoom),false)
    });el('back').addEventListener('click',function(){stop(true)});
    play.addEventListener('click',function(){
      if(playing){playing=false;halt(true);controls();return}
      playing=true;if(done||index<0)show(0,false);else{controls();arm()}
    });
    prev.addEventListener('click',function(){show(index-1,true)});next.addEventListener('click',function(){show(index+1,true)});
    sel.addEventListener('change',function(){show(Number(sel.value),true)});
    root.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&dlg.classList.contains('ps-expanded')){e.preventDefault();e.stopPropagation();exitFullscreen();return}
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.stopPropagation();if(e.target===sel)return;
      e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1),true);
    });
    stage.addEventListener('pointerdown',function(e){if(e.isPrimary&&e.pointerType!=='mouse')point=[e.clientX,e.clientY]});
    stage.addEventListener('pointercancel',function(){point=null});
    stage.addEventListener('pointerup',function(e){
      if(!point)return;var dx=e.clientX-point[0],dy=e.clientY-point[1];point=null;
      if(Math.abs(dx)>36&&Math.abs(dx)>1.45*Math.abs(dy))show(index+(dx<0?1:-1),true);
    });
    fs.addEventListener('click',function(){
      if(document.fullscreenElement===root||dlg.classList.contains('ps-expanded')){exitFullscreen();return}
      function expand(){if(open){dlg.classList.add('ps-expanded');controls()}}
      if(root.requestFullscreen&&document.fullscreenEnabled){try{root.requestFullscreen().then(controls,expand)}catch(e){expand()}}
      else expand();
    });
    document.addEventListener('fullscreenchange',controls);
    document.addEventListener('visibilitychange',function(){if(!open)return;if(document.hidden)halt(true);else arm();controls()});
    motion.addEventListener('change',function(){if(motion.matches&&playing){playing=false;halt(true);controls()}});
    el('details').addEventListener('click',function(){stop(false);actions.details()});
    el('viewing').addEventListener('click',function(){stop(false);actions.viewing()});
    el('contact').addEventListener('click',function(e){e.preventDefault();actions.contact()});
    intro.addEventListener('click',function(e){
      var button=e.target.closest('[data-ps-jump]');if(button)actions[button.dataset.psJump]();
      if(e.target.closest('[data-ps-contact]')){e.preventDefault();actions.contact()}
    });
    return {reset:reset,prepare:function(h){
      reset();list=scenes[h.id]||[];el('name').textContent=h.title;
      sel.replaceChildren();list.forEach(function(s,i){sel.append(new Option((i+1)+'. '+s.title,String(i)))});
      cards.replaceChildren();
      list.forEach(function(s,i){
        if(!s.room||i===0&&s.room!=='living')return;
        var button=document.createElement('button'), img=document.createElement('img'), label=document.createElement('span');
        button.type='button';button.dataset.psRoom=i;img.alt='';img.loading='lazy';img.decoding='async';img.src=s.src;
        label.textContent=s.title==='Dining room and kitchen'?'Kitchen & dining':s.title;
        button.append(img,label);cards.append(button);
      });
      guide.hidden=!cards.childElementCount;
      start.hidden=!list.length;start.textContent='Take a Tour';start.setAttribute('aria-label','Take a Tour: '+h.title);
    }};
  }};
})();

