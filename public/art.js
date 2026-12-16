'use strict';
(()=>{
 const hero=$('#home'),motion=$('#motion'),sound=$('#sound'),expand=$('#expand');
 // Frames 86–168 of the 25 fps reel show the shared gallery. Keep both players in the portrait crop.
 const film=$('#film');
 function frameGallery(time){
  hero.classList.toggle('galleryShot',time>=3.44 && time<6.76);
 }
 if(film.requestVideoFrameCallback){
  const frame=(_,data)=>{frameGallery(data.mediaTime);film.requestVideoFrameCallback(frame)};
  film.requestVideoFrameCallback(frame);
 }else{
  film.addEventListener('timeupdate',()=>frameGallery(film.currentTime));
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clips=new Set();
 let stop=reduced.matches||Boolean(navigator.connection?.saveData),inView=new Set();
 const update=()=>{
  document.documentElement.classList.toggle('still-page',stop||reduced.matches);
  const text=stop?t('Play motion','Reprodueix','Reproducir'):t('Pause motion','Pausa','Pausa');
  motion.innerHTML=ico(stop?'play':'pause');
  motion.title=text;motion.setAttribute('aria-label',text);
  for(const v of clips){
   const show=inView.has(v)&&!document.hidden&&!dialog.open&&(v.id!=='film'||slide===0);
   if(stop||!show){v.pause();v.classList.remove('playing');continue}
   if(!v.getAttribute('src'))v.src='media/'+v.dataset.film+'.mp4';
   if(document.documentElement.classList.contains('opening')){
     v.preload='auto';
     continue;
   }
   v.muted=true;
   v.play().catch(e=>{if(e.name==='NotAllowedError'){stop=true;update()}});
  }
 };
 const io=new IntersectionObserver(entries=>{
   for(const e of entries)e.isIntersecting?inView.add(e.target):inView.delete(e.target);
   update();
 },{threshold:.02});
 function watchClip(c){
   clips.add(c);
   c.addEventListener('playing',()=>{if(!c.paused)c.classList.add('playing')});
   c.addEventListener('error',()=>c.classList.remove('playing'));
   io.observe(c);
 }
 $$('video[data-film]').forEach(watchClip);
 // A search or year selection replaces the archive rows while the rest stays mounted.
 const resultsPanel=$('#results');
 new MutationObserver(()=>{
   for(const c of clips)if(!c.isConnected){
     c.pause();io.unobserve(c);inView.delete(c);clips.delete(c);
   }
   for(const reel of resultsPanel.querySelectorAll('video[data-film]')){
     if(!clips.has(reel))watchClip(reel);
   }
 }).observe(resultsPanel,{childList:true,subtree:true});
 new MutationObserver(update).observe(hero,{attributes:true,attributeFilter:['data-slide']});
 new MutationObserver(update).observe(dialog,{attributes:true,attributeFilter:['open']});
 reduced.addEventListener('change',()=>{stop=reduced.matches;update()});
 window.addEventListener('immensiva-ready',update,{once:true});
 motion.onclick=()=>{stop=!stop;update()};
 update();
 // Only animate content as it enters from below. A restored scroll position or
 // direct navigation should leave the reader's current section in place.
 function finishEntrance(el){
   el.classList.remove('arriving');
   el.style.removeProperty('--lag');
 }
 const entrances=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting,boundingClientRect:r} of entries){
     if(!isIntersecting)continue;
     entrances.unobserve(target);
     if(stop||reduced.matches||!r.width||r.top<innerHeight*.32||target.matches(':focus-within'))continue;
     if(target.matches('.works a')){
       const col=Math.round((r.left-target.parentElement.getBoundingClientRect().left)/r.width);
       target.style.setProperty('--lag',col*65+'ms');
     }
     target.classList.add('arriving');
   }
 },{rootMargin:'0px 0px 18px'});
 document.addEventListener('DOMContentLoaded',()=>{
   if(stop)return;
   $$('#about h2,#about p,#about img,.intro>*,.events a,.feature,.sectionHead,.works a,.edition,#credits .credits,.sponsors,footer>div')
     .forEach(el=>entrances.observe(el));
 });
 document.addEventListener('animationend',e=>{
   if(e.target.classList.contains('arriving'))finishEntrance(e.target);
 });
 document.addEventListener('focusin',e=>{
   const el=e.target.closest('.arriving');
   if(el)finishEntrance(el);
 });
 expand.onclick=()=>{
  const mode=document.body.classList.toggle('expanded');
  document.body.querySelector('main').inert=false;
  for(const e of $$('header,main>section:not(#home),footer,.copy,.slider'))e.inert=mode;
  if(mode)scrollTo({top:0,behavior:'instant'});
  expand.innerHTML=ico(mode?'shrink':'expand');
  const label=mode?t('Exit immersive view','Surt de la vista immersiva','Salir de la vista inmersiva'):full;
  expand.setAttribute('aria-label',label);expand.title=label;
 };
 window.addEventListener('hashchange',()=>{if(document.body.classList.contains('expanded'))expand.click()});
 // A quiet spatial chord. Horizontal movement changes stereo position, height changes the harmonics.
 let ctx,bus,stereo,timbre,on=false,timer;
 function start(){
  ctx=new AudioContext();
  bus=ctx.createGain();bus.gain.value=0;
  stereo=ctx.createStereoPanner();timbre=ctx.createBiquadFilter();timbre.frequency.value=500;
  timbre.connect(stereo).connect(bus).connect(ctx.destination);
  [98,146.83,195.55,220,294.14,392.65,493.88,587.33].forEach((hz,i)=>{
    const tone=ctx.createOscillator(),level=ctx.createGain(),lfo=ctx.createOscillator(),depth=ctx.createGain();
    tone.frequency.value=hz;level.gain.value=.30/(i+1);depth.gain.value=level.gain.value*.82;
    lfo.frequency.value=.035+i*.011;lfo.connect(depth).connect(level.gain);lfo.start();
    tone.connect(level).connect(timbre);tone.start();
  });
 }
 sound.onclick=async()=>{
  if(!ctx)start();
  on=!on;clearTimeout(timer);
  if(on)await ctx.resume();
  bus.gain.setTargetAtTime(on?.23:0,ctx.currentTime,on?.45:.06);
  if(!on)timer=setTimeout(()=>ctx.suspend(),450);
  sound.setAttribute('aria-pressed',String(on));
  sound.setAttribute('aria-label',on?soundOn:soundOff);
  sound.lastElementChild.textContent=on?soundOn:soundOff;
 };
 document.addEventListener('visibilitychange',()=>{
   update();if(ctx&&on)document.hidden?ctx.suspend():ctx.resume();
 });
 hero.addEventListener('pointermove',e=>{
   if(!on)return;
   stereo.pan.setTargetAtTime((e.clientX/innerWidth-.5)*1.5,ctx.currentTime,.25);
   timbre.frequency.setTargetAtTime(175+800*(1-e.clientY/innerHeight),ctx.currentTime,.3);
 });
})();
