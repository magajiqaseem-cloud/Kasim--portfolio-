(function(){
  'use strict';
  var stage=document.querySelector('.pavilion-stage');
  if(!stage)return;
  var tools=document.querySelector('.pavilion-tools'),play=tools.querySelector('[data-pavilion-play]'),
      replay=tools.querySelector('[data-pavilion-replay]'),pictures=Array.from(stage.querySelectorAll('.pavilion-shot')),
      picks=Array.from(tools.querySelectorAll('[data-pavilion-pick]'));
  var motion=matchMedia('(prefers-reduced-motion: reduce)'), index=0, duration=6600, elapsed=0,
      started=0,timer=0,visible=false,userPaused=motion.matches,finished=false,camera=null;
  // An entrance uses the same amount of screen time when the tab or section is revisited.
  function active(){return visible&&!document.hidden&&!userPaused&&!finished;}
  function show(i,animate){
    index=i;
    pictures.forEach(function(shot,k){shot.classList.toggle('is-current',k===i);});
    picks.forEach(function(button,k){if(k===i)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');});
    if(camera)camera.cancel();
    camera=null;
    var image=pictures[i].querySelector('img');
    if(animate&&!motion.matches&&image.animate){
      camera=image.animate(i===0?[{transform:'scale(1)'},{transform:'scale(1.075)'}]:
        [{transform:'scale(1.065)'},{transform:'scale(1)'}],
        {duration:duration,easing:'ease-in-out',fill:'both'});
      camera.pause();camera.currentTime=0;
    }
  }
  function sync(){
    if(timer){clearTimeout(timer);timer=0;elapsed+=performance.now()-started;}
    if(active()){
      started=performance.now();
      if(camera)camera.play();
      timer=setTimeout(function(){
        timer=0;
        if(index+1===pictures.length){finished=true;elapsed=duration;sync();return;}
        elapsed=0;show(index+1,true);sync();
      },Math.max(0,duration-elapsed));
    }else if(camera)camera.pause();
    play.textContent=finished?'Play entrance':userPaused?'Resume':'Pause';
  }
  play.addEventListener('click',function(){
    if(finished){reset();return;}
    userPaused=!userPaused;sync();
  });
  function reset(){
    if(timer){clearTimeout(timer);timer=0;}
    finished=false;elapsed=0;userPaused=false;
    show(0,true);sync();
  }
  replay.addEventListener('click',reset);
  picks.forEach(function(button,i){button.addEventListener('click',function(){
    clearTimeout(timer);timer=0;userPaused=true;finished=false;elapsed=0;
    show(i,false);sync();
  });});
  motion.addEventListener('change',function(){
    if(motion.matches){userPaused=true;if(camera)camera.cancel();camera=null;}
    sync();
  });
  document.addEventListener('visibilitychange',sync);
  show(0,true);
  tools.hidden=false;
  if('IntersectionObserver'in window)new IntersectionObserver(function(entries){
    visible=entries[0].isIntersecting;sync();
  },{threshold:0.25}).observe(stage);else{visible=true;sync();}
})();
