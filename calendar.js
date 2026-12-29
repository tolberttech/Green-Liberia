/* Environmental dates: the next one, a countdown, and calendar files. */
(function(){
'use strict';
var DAYS=[["02-02", "World Wetlands Day"],
["03-21", "International Day of Forests"],
["03-22", "World Water Day"],
["04-22", "Earth Day"],
["05-22", "International Day for Biological Diversity"],
["06-05", "World Environment Day"],
["06-08", "World Oceans Day"],
["07-03", "International Plastic Bag Free Day"],
["07-26", "World Mangrove Day"],
["09-20", "World Cleanup Day"],
["10-13", "International Day for Disaster Risk Reduction"],
["11-19", "World Toilet Day"],
["12-05", "World Soil Day"]];
var now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
function on(k){var p=k.split('-'),d=new Date(today.getFullYear(),p[0]-1,+p[1]);if(d<today)d.setFullYear(d.getFullYear()+1);return d}
var next=DAYS.map(function(d){return {k:d[0],t:d[1],d:on(d[0])}}).sort(function(a,b){return a.d-b.d})[0];
var left=Math.round((next.d-today)/864e5),away=left===0?'today':left===1?'tomorrow':'in '+left+' days';
var date=next.d.toLocaleDateString('en-GB',{day:'numeric',month:'long'});
var strip=document.querySelector('[data-next]');
if(strip){strip.querySelector('span').textContent='Next date to act on, '+away;strip.querySelector('b').textContent=next.t+', '+date;strip.href='calendar.html'+'#d'+next.k}
var up=document.querySelector('#next-up');
if(up){up.textContent='Next: '+next.t+', '+away+'.';up.hidden=false}
document.querySelectorAll('.days li').forEach(function(li){

  if(li.dataset.day===next.k)li.classList.add('next');
  var b=li.querySelector('[data-ics]');b.hidden=false;
  b.addEventListener('click',function(){
    var d=on(li.dataset.day),z=function(x){return ('0'+x).slice(-2)},f=function(x){return ''+x.getFullYear()+z(x.getMonth()+1)+z(x.getDate())};
    var e=new Date(d);e.setDate(e.getDate()+1);
    var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//VGL Media//Environmental dates//EN','BEGIN:VEVENT','UID:'+li.dataset.day+'@vgl-media','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),
      'DTSTART;VALUE=DATE:'+f(d),'DTEND;VALUE=DATE:'+f(e),'RRULE:FREQ=YEARLY','SUMMARY:'+li.dataset.title,'DESCRIPTION:'+location.href.split(/[?#]/)[0]+'#d'+li.dataset.day,
      'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+li.dataset.title+' is in two weeks','TRIGGER:-P14D','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
    var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download=li.dataset.title.toLowerCase().replace(/ /g,'-')+'.ics';
    document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
    var was=b.textContent;b.textContent='Saved. Open the file to add it.';setTimeout(function(){b.textContent=was},4000);
  });
});
if(location.hash&&document.querySelector('.days')){var t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView()}
})();
