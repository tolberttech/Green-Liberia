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

/* Story: the photographs change by themselves, with bars, swipe and a pause button.
   It rests while off screen, in a hidden tab, or while someone is using its controls. */
var HOLD=5000,WIPE=900,story=!still&&$('.story');
if(story)(function(){
  var pin=$('.story-pin',story),frames=$$('figure',story),clock=$('.clock',story),n=frames.length;
  var caps=frames.map(function(f){return $('figcaption',f)}),mins=frames.map(function(f){return +f.dataset.min});
  var at=0,spent=0,last=0,wipe=null,paused=false,seen=false,held=false,z=1;
  story.classList.add('live');
  $$('img',story).forEach(function(i){i.loading='eager'});
  var bars=document.createElement('div');bars.className='bars';
  frames.forEach(function(f,i){
    var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show photograph '+(i+1)+' of '+n);b.innerHTML='<i></i>';
    b.addEventListener('click',function(){go(i)});bars.append(b);
  });
  var stop=document.createElement('button');stop.type='button';stop.className='hold';
  var PAUSE='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',PLAY='<svg class="i solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  function label(){stop.innerHTML=paused?PLAY:PAUSE;stop.setAttribute('aria-label',paused?'Play the photographs':'Pause the photographs')}
  stop.addEventListener('click',function(){paused=!paused;label()});label();
  pin.append(bars,stop);
  var fills=$$('i',bars);
  function time(m){var s=Math.floor(m/60)+':'+(m%60<10?'0':'')+m%60;if(clock.textContent!==s)clock.textContent=s}
  function mark(){
    caps.forEach(function(c,i){c.classList.toggle('on',i===at)});
    frames.forEach(function(f,i){f.setAttribute('aria-hidden',String(i!==at))});
    [].forEach.call(bars.children,function(b,i){i===at?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});
  }
  function go(i){
    i=(i+n)%n;spent=0;if(i===at)return;
    if(wipe)frames[at].style.clipPath='none';
    wipe={from:at,to:i,t:0};at=i;
    frames[i].style.zIndex=++z;frames[i].style.clipPath='inset(100% 0 0 0)';mark();
  }
  function tick(now){
    var d=Math.min(now-last,100);last=now;
    if(wipe){
      wipe.t+=d;var w=clamp(wipe.t/WIPE),e=1-Math.pow(1-w,3);
      frames[wipe.to].style.clipPath=w<1?'inset('+((1-e)*100).toFixed(2)+'% 0 0 0)':'none';
      frames[wipe.from].firstElementChild.style.transform=w<1?'translate3d(0,'+(-e*9).toFixed(2)+'%,0)':'';
      time(Math.round(mins[wipe.from]+(mins[wipe.to]-mins[wipe.from])*e));
      if(w===1)wipe=null;
    }else if(!paused&&!held){
      var ready=$('img',frames[(at+1)%n]).complete;
      spent=Math.min(spent+d,HOLD);if(spent>=HOLD&&ready)go(at+1);
    }
    fills.forEach(function(f,i){f.style.transform='scaleX('+(i<at?1:i>at?0:(spent/HOLD).toFixed(3))+')'});
    if(seen&&!document.hidden)requestAnimationFrame(tick);else running=false;
  }
  var running=false;
  function start(){if(running||!seen||document.hidden)return;running=true;last=performance.now();requestAnimationFrame(tick)}
  new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;start()},{threshold:.25}).observe(pin);
  document.addEventListener('visibilitychange',start);
  pin.addEventListener('focusin',function(e){held=e.target.matches(':focus-visible')});pin.addEventListener('focusout',function(){held=false});
  var x0=null,y0=0;
  pin.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;held=true},{passive:true});
  pin.addEventListener('touchend',function(e){
    held=false;if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)go(at+(dx<0?1:-1));
  },{passive:true});
  pin.addEventListener('touchcancel',function(){held=false;x0=null},{passive:true});
  time(mins[0]);mark();
})();

var queued=false;
function frame(){
  queued=false;setTone();
  if(still)return;
  if(crowd&&scrollY<innerHeight*1.2)crowd.style.transform=innerWidth<=900?'':'translate3d(0,'+(-scrollY*.13).toFixed(1)+'px,0)';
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
