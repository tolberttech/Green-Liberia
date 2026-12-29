/* Pledge card and clean-up planner. Everything happens in the browser. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};

/* ---------- Pledge card ---------- */
var cv=$('#card'),cx=cv.getContext('2d'),pf=$('#pledge-form'),st=$('#card-status');
var THEMES={wall:['#53c793','#08281c'],sun:['#ffd21a','#08281c'],sea:['#1b44b4','#ffffff'],leaf:['#0a5535','#ffffff']};
var crew=new Image(),logo=new Image();
function lines(t,max,g){
  g=g||cx;
  var out=[],cur='';
  t.split(' ').forEach(function(w){var n=cur?cur+' '+w:w;if(g.measureText(n).width>max&&cur){out.push(cur);cur=w}else cur=n});
  out.push(cur);return out;
}
function draw(){
  var d=new FormData(pf),c=THEMES[d.get('colour')]||THEMES.wall,W=1080,text=d.get('pledge'),name=(d.get('who')||'').trim();
  cx.fillStyle=c[0];cx.fillRect(0,0,W,W);cx.fillStyle=c[1];cx.textBaseline='alphabetic';
  var intro=name?name+' pledges to':'I pledge to',n=48;
  do{cx.font='650 '+n+'px Archivo, sans-serif';n-=2}while(cx.measureText(intro).width>W-128&&n>22);
  cx.fillText(intro,64,112);
  if(name)text=text.replace('my ','the ');
  var size=164,ls;
  do{size-=4;cx.font='800 '+size+'px "Archivo Display", "Arial Narrow", sans-serif';ls=lines(text+'.',W-128)}while((ls.length*size*.92>330||ls.some(function(l){return cx.measureText(l).width>W-128}))&&size>60);
  var y=128+size*.92;ls.forEach(function(l){cx.fillText(l,60,y);y+=size*.92});
  cx.fillStyle=c[0]==='#ffd21a'?'#53c793':'#ffd21a';cx.fillRect(0,938,W,142);
  if(crew.complete&&crew.naturalWidth){var w=960,h=w*crew.naturalHeight/crew.naturalWidth;cx.drawImage(crew,(W-w)/2,964-h,w,h)}
  cx.fillStyle='#08281c';
  if(logo.complete&&logo.naturalWidth)cx.drawImage(logo,56,974,92,92);
  cx.font='800 40px "Archivo Display", "Arial Narrow", sans-serif';cx.fillText('Voices for a Green Liberia',166,1034);
  cv.setAttribute('aria-label','Pledge card preview: '+intro+' '+text+'.');
}
crew.onload=logo.onload=draw;crew.src='cut-team-1346.webp';logo.src='vgl-logo-192.webp';
pf.addEventListener('input',draw);pf.addEventListener('submit',function(e){e.preventDefault()});
if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('800 60px "Archivo Display"'),document.fonts.load('650 30px Archivo')]).then(draw,draw);
draw();
function blob(cb,c){try{(c||cv).toBlob(function(b){b?cb(b):st.textContent='The picture could not be made in this browser.'},'image/png')}catch(e){st.textContent='The picture could not be made in this browser.'}}
$('#card-save').addEventListener('click',function(){blob(function(b){
  var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-green-liberia-pledge.png';document.body.append(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},4000);st.textContent='Picture saved. Look in your downloads.';
})});
var share=$('#card-share');
try{if(navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]}))share.hidden=false}catch(e){}
share.addEventListener('click',function(){blob(function(b){
  navigator.share({files:[new File([b],'my-green-liberia-pledge.png',{type:'image/png'})],text:'My pledge for a greener Liberia'}).catch(function(e){if(e.name!=='AbortError')st.textContent='Sharing did not work here. Save the picture instead.'});
})});

/* ---------- Invitation: reads the plan below ---------- */
var fl=$('#flyer'),fx=fl.getContext('2d'),team=new Image(),facts={place:'',when:'',time:''};
function fit(t,max,size,rows){var l;do{size-=4;fx.font='800 '+size+'px "Archivo Display", "Arial Narrow", sans-serif';l=lines(t,max,fx)}while((l.length>rows||l.some(function(x){return fx.measureText(x).width>max}))&&size>50);return {s:size,l:l}}
function invite(){
  var W=1080,H=1350,y,r;
  fx.fillStyle='#ffd21a';fx.fillRect(0,0,W,H);fx.fillStyle='#08281c';fx.textBaseline='alphabetic';
  r=fit(facts.place?'Let’s clean up '+facts.place:'Let’s clean up our street',W-128,176,3);y=50+r.s*.86;
  r.l.forEach(function(l){fx.fillText(l,60,y);y+=r.s*.92});
  y+=14;fx.font='650 44px Archivo, sans-serif';
  [facts.when||'Date to be announced',facts.time].forEach(function(t){fx.fillText(t,64,y);y+=58});
  fx.fillStyle='#53c793';fx.fillRect(0,1190,W,160);
  if(team.complete&&team.naturalWidth){var h=Math.min(640,1216-y),w=h*team.naturalWidth/team.naturalHeight;fx.drawImage(team,W-w-30,1222-h,w,h)}
  fx.fillStyle='#08281c';if(logo.complete&&logo.naturalWidth)fx.drawImage(logo,56,1226,96,96);
  fx.font='800 42px "Archivo Display", "Arial Narrow", sans-serif';fx.fillText('Bring gloves, water and closed shoes',172,1288);
  fl.setAttribute('aria-label','Invitation preview: Let’s clean up '+(facts.place||'our street')+'. '+(facts.when||'Date to be announced')+'. '+facts.time+'.');
}
team.onload=invite;team.src='cut-crew-1086.webp';logo.addEventListener('load',invite);
if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('800 60px "Archivo Display"'),document.fonts.load('650 30px Archivo')]).then(invite,invite);
var ist=$('#invite-status');
$('#invite-save').addEventListener('click',function(){blob(function(b){
  var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='clean-up-invitation.png';document.body.append(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},4000);ist.textContent='Invitation saved. Look in your downloads.';
},fl)});
var ish=$('#invite-share');ish.hidden=share.hidden;
ish.addEventListener('click',function(){blob(function(b){
  navigator.share({files:[new File([b],'clean-up-invitation.png',{type:'image/png'})],text:'Join our clean-up'}).catch(function(e){if(e.name!=='AbortError')ist.textContent='Sharing did not work here. Save the invitation instead.'});
},fl)});

/* ---------- Clean-up planner ---------- */
var f=$('#plan-form'),KEY='vgl-plan';
/* Starting estimates: a tool for every person who will use it, plus spares. */
var KIT={
 street:function(n,h){return [['Shovels',n/4],['Rakes and hoes',n/5],['Hard brooms',n/5],['Wheelbarrows',n/10],['Heavy sacks',n*h]]},
 beach:function(n,h){return [['Rakes',n/3],['Buckets',n/3],['Shovels',n/8],['Wheelbarrows',n/12],['Heavy sacks',n*h*.75]]},
 grounds:function(n,h){return [['Hard brooms',n/3],['Rakes',n/4],['Cutlasses, for adults only',n/10],['Wheelbarrows',n/12],['Heavy sacks',n*h*.75]]},
 verge:function(n,h){return [['Hoes and rakes',n/3],['Cutlasses, for adults only',n/6],['Shovels',n/6],['Wheelbarrows',n/10],['Heavy sacks',n*h]]}};
var up=function(x){return Math.max(1,Math.ceil(x-1e-9))};
function clock(m){m=(m+1440)%1440;var h=Math.floor(m/60),x=m%60;return (h%12||12)+':'+(x<10?'0':'')+x+(h<12?' am':' pm')}
function plan(){
  var n=+f.people.value,h=+f.hours.value,site=f.site.value,t=(f.start.value||'08:00').split(':'),s=+t[0]*60+ +t[1],end=s+h*60;
  var kit=KIT[site](n,h).map(function(k){return [k[0],up(k[1])]});
  kit.push(['Pairs of work gloves',n],['High-visibility vests',site==='street'||site==='verge'?n:up(n/5)],['Drinking water, liters',up(n*h*.5)],['First-aid kits',up(n/40)]);
  var roles=[['Overall lead',1],['Team leaders, one for each ten people',up(n/10)],['Safety and first aid',up(n/40)],['Photographs and records',n>30?2:1]];
  if(site==='street'||site==='verge')roles.push(['Traffic watch',up(n/25)]);
  var times=[[s-30,'Leads arrive. Lay out tools, check the site for hazards.'],[s,'Welcome, safety talk, split into teams. Take the “before” photograph.'],[s+20,'Work begins.']];
  if(h>=2)times.push([s+Math.round(h*30/5)*5+10,'Water break. Move people to where help is needed.']);
  times.push([end-20,'Gather sacks at one point. Count tools back in.'],[end,'Take the “after” photograph from the same spot. Thank everyone and agree the next date.']);
  return {n:n,h:h,site:f.site.selectedOptions[0].textContent,place:f.place.value.trim(),date:f.date.value,s:s,end:end,kit:kit,roles:roles,times:times};
}
function nice(d){if(!d)return '';var p=d.split('-');return new Date(+p[0],p[1]-1,+p[2]).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
function rows(sel,data,fn){var tb=$(sel);tb.textContent='';data.forEach(function(r){var tr=tb.insertRow();fn(r).forEach(function(c){tr.insertCell().textContent=c})})}
function render(save){
  var p=plan();$('#people-n').textContent=p.n;$('#hours-n').textContent=p.h===1?'1 hour':p.h+' hours';
  $('#plan-title').textContent=p.place?'Clean-up at '+p.place:'Your clean-up';
  $('#plan-sub').textContent=[nice(p.date),clock(p.s)+' to '+clock(p.end),p.n+' people'].filter(Boolean).join(', ');
  facts={place:p.place,when:nice(p.date),time:clock(p.s)+' to '+clock(p.end)};invite();
  rows('#kit',p.kit,function(r){return r});rows('#roles',p.roles,function(r){return r});rows('#times',p.times,function(r){return [clock(r[0]),r[1]]});
  if(save)try{localStorage.setItem(KEY,JSON.stringify({people:p.n,hours:p.h,site:f.site.value,place:f.place.value,date:f.date.value,start:f.start.value,done:$$('#safety input').map(function(c){return c.checked})}))}catch(e){}
}
function asText(){
  var p=plan();
  return [$('#plan-title').textContent,$('#plan-sub').textContent,'',"What to bring"].concat(p.kit.map(function(k){return '- '+k[0]+': '+k[1]}),['','Roles'],p.roles.map(function(k){return '- '+k[0]+': '+k[1]}),['','Timing'],p.times.map(function(k){return clock(k[0])+' '+k[1]})).join('\n');
}
try{
  var old=JSON.parse(localStorage.getItem(KEY)||'null');
  if(old){['people','hours','site','place','date','start'].forEach(function(k){if(old[k]!=null)f[k].value=old[k]});$$('#safety input').forEach(function(c,i){c.checked=!!(old.done||[])[i]})}
}catch(e){}
f.addEventListener('input',function(){render(true)});f.addEventListener('submit',function(e){e.preventDefault()});
$('#safety').addEventListener('change',function(){render(true)});
$('#plan-print').addEventListener('click',function(){document.documentElement.classList.add('printing-plan');print();document.documentElement.classList.remove('printing-plan')});
$('#plan-wa').addEventListener('click',function(){open('https://wa.me/?text='+encodeURIComponent(asText()),'_blank','noopener')});
$('#plan-copy').addEventListener('click',function(){
  var s=$('#plan-status'),bad=function(){s.textContent='Copying is not available here. Print the plan instead.'};
  if(!navigator.clipboard)return bad();navigator.clipboard.writeText(asText()).then(function(){s.textContent='Plan copied.'},bad);
});
render(false);
})();
