(function(){
'use strict';
var items=[].slice.call(document.querySelectorAll('.shots button')),v=document.querySelector('#viewer');
var img=v.querySelector('img'),cap=v.querySelector('#v-cap'),at=0,x0=null;
function show(i){
  at=(i+items.length)%items.length;var b=items[at],t=b.querySelector('img');
  img.src=b.dataset.full;img.alt=t.alt;
  cap.textContent=(at+1)+' of '+items.length+'. '+b.closest('figure').querySelector('figcaption').textContent.replace(/\s+/g,' ').trim();
  new Image().src=items[(at+1)%items.length].dataset.full;
}
items.forEach(function(b,i){b.addEventListener('click',function(){show(i);v.showModal()})});
v.querySelector('[data-prev]').addEventListener('click',function(){show(at-1)});
v.querySelector('[data-next]').addEventListener('click',function(){show(at+1)});
v.querySelector('[data-x]').addEventListener('click',function(){v.close()});
v.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)});
v.addEventListener('pointerdown',function(e){x0=e.clientX});
v.addEventListener('pointerup',function(e){if(x0===null)return;var d=e.clientX-x0;x0=null;if(Math.abs(d)>50)show(at+(d<0?1:-1))});
v.addEventListener('close',function(){items[at].focus()});
})();
