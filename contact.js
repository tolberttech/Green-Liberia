/* Prepares a message. Nothing is sent from this page. */
(function(){
'use strict';
var EMAIL='rufuscarneh@gmail.com',$=function(s){return document.querySelector(s)};
var form=$('#message'),draft=$('#draft'),topic=$('#topic');
var params=new URLSearchParams(location.search),want=params.get('topic'),about=params.get('about');
if(want){var o=[].find.call(topic.options,function(o){return o.dataset.key===want});if(o)topic.value=o.value}
if(about&&!$('#body').value)$('#body').value='About '+about.slice(0,60)+' in my community:\n\n';
form.addEventListener('submit',function(e){
  e.preventDefault();
  var name=$('#name').value.trim(),place=$('#place').value.trim(),reply=$('#reply').value.trim(),body=$('#body').value.trim();
  if(!name||!body){(name?$('#body'):$('#name')).focus();return}
  var text='Hello VGL Media,\n\n'+body+'\n\n'+name+(place?'\n'+place:'')+(reply?'\nReach me on: '+reply:'');
  $('#draft pre').textContent=text;
  $('#send-email').href='mailto:'+EMAIL+'?subject='+encodeURIComponent(topic.value+' for VGL Media')+'&body='+encodeURIComponent(text);
  $('#send-wa').href='https://wa.me/?text='+encodeURIComponent(topic.value+' for VGL Media\n\n'+text);
  draft.hidden=false;$('#copy-status').textContent='';draft.focus();draft.scrollIntoView({block:'nearest'});
});
$('#copy').addEventListener('click',function(){
  var s=$('#copy-status'),fail=function(){s.textContent='Copying is not available here. Select the text above instead.'};
  if(!navigator.clipboard)return fail();
  navigator.clipboard.writeText($('#draft pre').textContent).then(function(){s.textContent='Message copied. It has not been sent yet.'},fail);
});
})();
