/* Quiz. Answers must match the figures in issues.html. The first option listed is correct; order is shuffled. */
(function(){
'use strict';
var Q=[
['How much of Monrovia’s waste did a World Bank review say is collected?',['About 45%','About 80%','Almost all of it'],'The review put it at roughly 45%. The rest is burned, buried or left behind.','waste'],
['How much rain does Monrovia get in a year?',['About 4,600 mm','About 2,000 mm','About 900 mm'],'It is often put at about 4,600 mm, which makes it one of the wettest capitals in the world.','flooding'],
['Which protected wetland lies inside Monrovia?',['Mesurado Wetlands','Lake Piso','Kpatawee'],'The Mesurado Wetlands are recognized under the international Ramsar Convention.','mangroves'],
['How much of its mangroves did Liberia lose between 2000 and 2021, according to an EPA official?',['26%','6%','60%'],'More than a quarter, through construction, sand mining and pollution.','mangroves'],
['Liberia holds the largest remaining part of which forest?',['Upper Guinean forest','Congo Basin forest','Miombo woodland'],'About 42% of what is left of it is often said to be in Liberia.','biodiversity'],
['How many homes in West Point does UNDP say erosion has destroyed?',['670','70','170'],'670 homes, along with 30 meters of shoreline.','coast']];
var box=document.querySelector('#quiz-box'),at=0,score=0;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function ask(focus){
  var q=Q[at];box.textContent='';
  box.append(el('p','count','Question '+(at+1)+' of '+Q.length));
  var h=el('h3','',q[0]);h.tabIndex=-1;box.append(h);
  var o=el('div','opts'),say=el('div','say');say.setAttribute('role','status');
  mix(q[1]).forEach(function(t){
    var b=el('button','',t);b.type='button';o.append(b);
    b.addEventListener('click',function(){
      if(o.classList.contains('done'))return;o.classList.add('done');
      var right=t===q[1][0];if(right)score++;
      [].forEach.call(o.children,function(c){c.setAttribute('aria-disabled','true');if(c.textContent===q[1][0])c.classList.add('right');else if(c===b)c.classList.add('wrong')});
      say.append(el('p','',(right?'Correct. ':'Not quite. The answer is '+q[1][0].replace(/^About/,'about')+'. ')+q[2]));
      var row=el('div','btns'),n=el('button','btn sun',at+1<Q.length?'Next question':'See your score');n.type='button';
      n.addEventListener('click',function(){at++;at<Q.length?ask(true):end()});
      var a=el('a','btn line','Read the guide');a.href='#'+q[3];row.append(n,a);box.append(row);
    });
  });
  box.append(o,say);if(focus)h.focus({preventScroll:true});
}
function end(){
  box.textContent='';
  var h=el('p','score',score+' out of '+Q.length);h.tabIndex=-1;box.append(h);
  box.append(el('p','lead',score===Q.length?'Every one right. You should be on the radio.':score>=4?'You know more than most. Pass it on.':'Now you know where to start. Open a guide and try again.'));
  var url=location.href.split('#')[0]+'#quiz',row=el('div','btns');
  var s=el('a','btn sun','Challenge a friend on WhatsApp');s.href='https://wa.me/?text='+encodeURIComponent('I got '+score+' out of '+Q.length+' on the Liberia environment quiz. Can you beat me? '+url);s.target='_blank';s.rel='noopener noreferrer';
  var r=el('button','btn line','Try again');r.type='button';r.addEventListener('click',function(){at=score=0;ask(true)});
  row.append(s,r);box.append(row);h.focus({preventScroll:true});
}
ask(false);
})();
