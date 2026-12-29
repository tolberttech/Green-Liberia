/* Shared behaviour: menu, search, click-to-load embeds, offline support. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var base=new URL('.',document.currentScript.src).href;

/* Menu */
var menu=$('.menu'),nav=$('.nav');
if(menu&&nav){
  var setMenu=function(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)};
  menu.addEventListener('click',function(){setMenu(menu.getAttribute('aria-expanded')!=='true')});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('click',function(e){if(!e.target.closest('.head'))setMenu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
}

/* Search. Titles and keywords only; nothing leaves the page. */
var INDEX=[
['Home','index.html','The front page','start main'],
['Dates to act on','calendar.html','Environmental days, with reminders','calendar events world environment day earth day'],
['Quiz','issues.html#quiz','Six questions about Liberia’s environment','test game questions'],
['Make a clean-up invitation','action.html#invite','A picture with your place, date and time','flyer poster invite'],
['Who we are','about.html','Vision, mission, founder and organization facts','about history registered monrovia'],
['Our ten objectives','about.html#objectives','What VGL Media was founded to do','goals aims commitments'],
['Rufus Divine Carneh Jr.','about.html#founder','Founder and Executive Director','leader team director'],
['Our work','work.html','Six areas, from journalism to advocacy','services programs journalism digital youth'],
['How a clean-up becomes change','work.html#model','The six-step community model','approach awareness accountability documentation'],
['The Environmental Hour','environmental-hour.html','Our environmental radio program','radio show broadcast listen love fm studio'],
['Come on the program','environmental-hour.html#take-part','Be a guest or suggest a subject','guest interview expert speak'],
['Broadcast schedule','environmental-hour.html#schedule','Ask when the program airs','time day when air'],
['Newsroom','newsroom.html','Broadcasts, campaigns and documented action','news videos stories press youtube facebook'],
['Gallery','gallery.html','Photographs from VGL clean-ups','photos pictures images'],
['Partner with us','partners.html','How institutions and businesses work with VGL','sponsor donate support fund ngo government company'],
['Contact','contact.html','Phone, email and office address','call telephone whatsapp address location sinkor'],
['Send a story idea','contact.html?topic=story#write','Tell us about an issue where you live','report tip news'],
['Volunteer','contact.html?topic=volunteer#write','Offer your time and skills','join youth help'],
['Make a pledge card','action.html#pledge','Choose a pledge and share it as a picture','share picture whatsapp promise'],
['Plan a clean-up','action.html#clean-up','Work out tools, roles and timing','planner checklist tools community sanitation'],
['Waste management','issues.html#waste','Issue guide','garbage dirt trash dump rubbish collection'],
['Flooding','issues.html#flooding','Issue guide','rain drain drainage water'],
['Plastic pollution','issues.html#plastic','Issue guide','bags bottles single-use'],
['Sanitation','issues.html#sanitation','Issue guide','toilet latrine hygiene water wash'],
['Climate change','issues.html#climate','Issue guide','weather heat emissions ndc'],
['Coastal erosion','issues.html#coast','Issue guide','sea beach west point sand mining'],
['Biodiversity','issues.html#biodiversity','Issue guide','forest sapo wildlife hippo animals trees'],
['Mangrove protection','issues.html#mangroves','Issue guide','wetland mesurado marshall swamp fish'],
['Environmental health','issues.html#health','Issue guide','smoke burning mosquito malaria disease'],
['Sustainable development','issues.html#development','Issue guide','energy solar jobs economy'],
['Privacy','privacy.html','What this website does and does not collect','data cookies']];
var dlg,input,list;
function results(q){
  var words=q.toLowerCase().split(/\s+/).filter(Boolean);
  var hits=INDEX.map(function(r){
    var t=r[0].toLowerCase(),all=(r[0]+' '+r[2]+' '+r[3]).toLowerCase(),score=0;
    if(!words.every(function(w){return all.indexOf(w)>-1}))return null;
    words.forEach(function(w){score+=t.indexOf(w)===0?3:t.indexOf(w)>-1?2:1});
    return [score,r];
  }).filter(Boolean);
  if(words.length)hits.sort(function(a,b){return b[0]-a[0]});
  list.textContent='';
  hits.slice(0,words.length?8:6).forEach(function(h){
    var li=document.createElement('li'),a=document.createElement('a'),b=document.createElement('b'),s=document.createElement('span');
    a.href=base+h[1][1];b.textContent=h[1][0];s.textContent=h[1][2];a.append(b,s);li.append(a);list.append(li);
  });
  $('.none',dlg).textContent=hits.length?'':'Nothing matches that. Try a shorter word, such as “flood” or “radio”.';
}
function openSearch(){
  if(!dlg){
    dlg=document.createElement('dialog');dlg.className='find';dlg.setAttribute('aria-label','Search this website');
    dlg.innerHTML='<form role="search"><label class="sr" for="find-q">Search this website</label><input id="find-q" type="search" autocomplete="off" placeholder="Search pages and issues"><button type="button" class="btn line" data-x>Close</button></form><ul></ul><p class="none" role="status"></p>';
    document.body.append(dlg);input=$('input',dlg);list=$('ul',dlg);
    input.addEventListener('input',function(){results(input.value)});
    $('form',dlg).addEventListener('submit',function(e){e.preventDefault();var a=$('a',list);if(a&&input.value.trim())a.click()});
    dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('a,[data-x]'))dlg.close()});
    dlg.addEventListener('keydown',function(e){
      if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
      var f=[input].concat($$('a',list)),i=f.indexOf(document.activeElement);e.preventDefault();
      f[(i+(e.key==='ArrowDown'?1:f.length-1))%f.length].focus();
    });
  }
  input.value='';results('');if(!dlg.open)dlg.showModal();input.focus();
}
$$('[data-search]').forEach(function(b){b.hidden=false;b.addEventListener('click',openSearch)});
document.addEventListener('keydown',function(e){
  if(e.ctrlKey||e.metaKey||e.altKey||e.key!=='/'||$('dialog[open]')||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))return;
  e.preventDefault();openSearch();
});

/* Embeds load only when asked for */
$$('[data-embed]').forEach(function(box){
  var b=$('button',box);if(!b)return;
  b.addEventListener('click',function(){
    var f=document.createElement('iframe');
    f.src=box.dataset.embed;f.title=box.dataset.title;f.allow='encrypted-media; picture-in-picture; web-share; fullscreen';
    f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
    box.classList.add('on');box.replaceChildren(f);f.focus();
  });
});

/* Issue guides: open the one the link points at, and share links */
function openTarget(){
  var id=decodeURIComponent(location.hash.slice(1)),d=id&&document.getElementById(id);
  if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}
}
if($('details.guide')){openTarget();addEventListener('hashchange',openTarget)}
$$('[data-share]').forEach(function(b){
  b.addEventListener('click',function(){
    var url=location.href.split(/[?#]/)[0]+'#'+b.dataset.share,was='Share this guide';
    var done=function(t){b.textContent=t;setTimeout(function(){b.textContent=was},2500)};
    if(navigator.share)return navigator.share({title:b.dataset.title,text:b.dataset.title+' in Liberia: what is happening and what you can do',url:url}).catch(function(){});
    if(!navigator.clipboard)return done('Sharing is not available here');
    navigator.clipboard.writeText(url).then(function(){done('Link copied')},function(){done('Sharing is not available here')});
  });
});

/* Read a guide aloud with the device's own voice */
if('speechSynthesis' in window&&window.SpeechSynthesisUtterance){
  var talking=null;
  var quiet=function(){if(!talking)return;var t=talking;talking=null;speechSynthesis.cancel();t.textContent='Listen to this guide';t.removeAttribute('aria-pressed')};
  $$('[data-listen]').forEach(function(b){
    b.hidden=false;
    b.addEventListener('click',function(){
      if(talking===b)return quiet();
      quiet();
      var g=b.closest('.guide'),parts=[$('summary h2',g).textContent+'.'];
      $$('.guide-in h3, .guide-in p:not(.source), .guide-in li',g).forEach(function(n){var t=n.textContent.trim();parts.push(/[.?!]$/.test(t)?t:t+'.')});
      talking=b;b.setAttribute('aria-pressed','true');b.innerHTML='<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>Stop';
      /* one utterance per sentence group: long ones are cut off by some browsers */
      parts.forEach(function(t,i){var u=new SpeechSynthesisUtterance(t);u.lang='en';u.rate=.95;if(i===parts.length-1)u.onend=function(){if(talking===b)quiet()};u.onerror=function(){if(talking===b)quiet()};speechSynthesis.speak(u)});
    });
  });
  $$('.guide').forEach(function(g){g.addEventListener('toggle',function(){if(!g.open&&talking&&g.contains(talking))quiet()})});
  addEventListener('pagehide',quiet);
}

/* Offline */
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register(base+'sw.js').catch(function(){});
var bar;
function net(){
  if(navigator.onLine){if(bar)bar.remove();bar=null;return}
  if(bar)return;
  bar=document.createElement('p');bar.className='offline';bar.setAttribute('role','status');
  bar.textContent='You are offline. Pages you have already opened still work.';document.body.append(bar);
}
addEventListener('online',net);addEventListener('offline',net);net();
$$('[data-year]').forEach(function(y){y.textContent=new Date().getFullYear()});
})();
