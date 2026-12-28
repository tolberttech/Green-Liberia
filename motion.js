/* Motion. The page is complete without this file: it is skipped entirely when the
   visitor asks for reduced motion, and nothing is hidden until it is running. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var head=$('.head'),root=document.documentElement;
var clamp=function(x){return x<0?0:x>1?1:x};

/* The header takes the color of whatever is passing beneath it */
var TONES={wall:'#53c793',sun:'#ffd21a',sea:'#1b44b4',leaf:'#0a5535',ink:'#08281c',mist:'#ebf6f0',paper:'#ffffff'};
var blocks=$$('main > *:not(dialog), .foot').map(function(el){
  var t=el.classList.contains('hero')?'wall':el.classList.contains('foot')||el.classList.contains('story')?'ink':(el.className.match(/on-(\w+)/)||[])[1]||(el.classList.contains('band-photo')?null:'paper');
  return {el:el,tone:t};
}).filter(function(b){return b.tone});
var tone='',theme=$('meta[name=theme-color]');
function setTone(){
  var y=head.offsetHeight-2,now=tone;
  for(var i=0;i<blocks.length;i++)if(blocks[i].el.getBoundingClientRect().top<=y+1)now=blocks[i].tone;
  if(!now)now=blocks[0].tone;
  if(now!==tone){tone=now;head.dataset.tone=now;if(theme)theme.content=TONES[now]}
}

var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var crowd=$('.hero-crowd img');

/* Story: photographs wipe upward and the clock runs between their real camera times */
var story=!still&&$('.story'),frames=[],clock,caps=[],lastTime='',lastCap=-1;
if(story){
  story.classList.add('live');
  frames=$$('figure',story);clock=$('.clock',story);caps=frames.map(function(f){return $('figcaption',f)});
}
function tell(){
  var r=story.getBoundingClientRect(),run=story.offsetHeight-innerHeight,p=clamp(-r.top/run);
  if(r.bottom<-200||r.top>innerHeight+200)return;
  var n=frames.length,seg=p*(n-.35),at=0,k=0;
  for(var i=1;i<n;i++){
    /* hold each photograph, then wipe the next one over it */
    var w=clamp((seg-(i-.55))/.5);w=w*w*(3-2*w);
    frames[i].style.clipPath='inset('+((1-w)*100).toFixed(2)+'% 0 0 0)';
    frames[i-1].firstElementChild.style.transform='translate3d(0,'+(-w*9).toFixed(2)+'%,0)';
    if(w>.5)at=i;if(w>0)k=i-1+w;
  }
  var a=Math.min(Math.floor(k),n-1),b=Math.min(a+1,n-1),t0=+frames[a].dataset.min,t1=+frames[b].dataset.min;
  var m=Math.round(t0+(t1-t0)*(k-a)),s=Math.floor(m/60)+':'+(m%60<10?'0':'')+m%60;
  if(s!==lastTime)clock.textContent=lastTime=s;
  if(at!==lastCap){caps.forEach(function(c,i){c.classList.toggle('on',i===at)});lastCap=at}
}

var queued=false;
function frame(){
  queued=false;setTone();
  if(still)return;
  if(crowd&&scrollY<innerHeight*1.2)crowd.style.transform=innerWidth<=900?'':'translate3d(0,'+(-scrollY*.13).toFixed(1)+'px,0)';
  if(story)tell();
}
function ask(){if(!queued){queued=true;requestAnimationFrame(frame)}}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
if(document.fonts)document.fonts.ready.then(ask);
frame();requestAnimationFrame(function(){requestAnimationFrame(function(){head.classList.add('eased')})});
if(still)return;

/* On air: a voice trace behind the presenter. It speaks once, then rests. */
$$('.hour').forEach(function(h){
  var w=document.createElement('div');w.className='wave';w.setAttribute('aria-hidden','true');
  for(var i=0;i<56;i++){
    var b=document.createElement('i'),env=.25+.75*Math.abs(Math.sin(i*.42)*Math.cos(i*.17+.6));
    b.style.cssText='--h:'+(env*(.55+.45*Math.random())).toFixed(2)+';--d:'+(-Math.random()*1.2).toFixed(2)+'s;--t:'+(.55+Math.random()*.6).toFixed(2)+'s';
    w.append(b);
  }
  h.prepend(w);
  var stop,speak=function(){w.classList.add('talk');clearTimeout(stop);stop=setTimeout(function(){w.classList.remove('talk')},4600)};
  new IntersectionObserver(function(e,o){if(e[0].isIntersecting){speak();o.disconnect()}},{threshold:.4}).observe(h);
  $$('.btn',h).forEach(function(b){b.addEventListener('pointerenter',speak)});
});

/* Sequences that explain an order: the six steps, and the partnership sum */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target)}})},{threshold:.35});
  $$('.steps, .section .sum').forEach(function(el){
    if(el.getBoundingClientRect().top<innerHeight*.8)return;
    el.classList.add('wait');io.observe(el);
  });
}
root.classList.add('moving');
})();
