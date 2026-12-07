
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

(function(){
 // courses filter (age + topic)
 var grid=document.getElementById('courses-grid');
 if(grid){var f={age:'all',topic:'all'},items=grid.querySelectorAll('.course'),out=document.getElementById('count'),none=document.getElementById('none');
  function run(){var n=0;items.forEach(function(c){var k=c.dataset.cat.split(' ');var ok=(f.age==='all'||k.indexOf(f.age)>-1)&&(f.topic==='all'||k.indexOf(f.topic)>-1);c.classList.toggle('xhide',!ok);if(ok)n++});out.textContent=n+(n===1?' course':' courses')+' shown';none.hidden=n>0}
  document.querySelectorAll('.xchip[data-g]').forEach(function(b){b.addEventListener('click',function(){var g=b.dataset.g;f[g]=b.dataset.f;document.querySelectorAll('.xchip[data-g="'+g+'"]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});run()})});run()}
 // booking wizard
 var st=document.getElementById('stepper');if(!st)return;
 var step=0,panes=[].slice.call(document.querySelectorAll('.pane')),steps=[].slice.call(st.children),sel={n:'Game Makers',lo:10,hi:12,slot:'Sat 10:00'};
 function go(n){step=Math.max(0,Math.min(3,n));panes.forEach(function(p,i){p.classList.toggle('on',i===step)});steps.forEach(function(s,i){s.className=i<step?'done':i===step?'on':''});
  document.getElementById('next').textContent=step===2?'Confirm booking ✓':'Next step →';document.getElementById('back').style.visibility=step===0?'hidden':'visible';
  document.querySelector('.navbtns').style.display=step===3?'none':'flex';var h=panes[step].querySelector('h2');if(h){h.tabIndex=-1;if(step>0)h.focus({preventScroll:false})}}
 function pick(o){document.querySelectorAll('.opt').forEach(function(x){x.classList.remove('sel');x.setAttribute('aria-pressed','false')});o.classList.add('sel');o.setAttribute('aria-pressed','true');sel.n=o.dataset.n;sel.lo=+o.dataset.lo;sel.hi=+o.dataset.hi;
  document.getElementById('sc').textContent=o.dataset.n;document.getElementById('sa').textContent=o.dataset.a;document.getElementById('sp').textContent=o.dataset.p}
 document.querySelectorAll('.opt').forEach(function(o){o.addEventListener('click',function(){pick(o)})});
 var m=location.search.match(/course=([^&]+)/);if(m){var name=decodeURIComponent(m[1]);document.querySelectorAll('.opt').forEach(function(o){if(o.dataset.n===name)pick(o)})}
 document.querySelectorAll('.slot:not(.full)').forEach(function(o){o.setAttribute('aria-pressed',o.classList.contains('sel'));o.addEventListener('click',function(){document.querySelectorAll('.slot').forEach(function(x){x.classList.remove('sel');x.setAttribute('aria-pressed','false')});o.classList.add('sel');o.setAttribute('aria-pressed','true');document.getElementById('ss').textContent=o.dataset.s;sel.slot=o.dataset.s})});
 function validate(){var f=document.getElementById('bform');var ok=window.xvalidate(f);var a=document.getElementById('b-age');
  if(ok&&a.value){var age=+a.value;if(age<sel.lo||age>sel.hi){ok=false;a.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=sel.n+' is for ages '+sel.lo+'–'+sel.hi+'. Pick another course on step 1, or change the age.';a.parentNode.appendChild(s);a.focus()}}return ok}
 document.getElementById('next').addEventListener('click',function(){
  if(step===2){if(!validate())return;
   var kid=document.getElementById('b-child').value.trim().replace(/[<>&]/g,'');document.getElementById('done-h').textContent=kid+' is booked in!';
   document.getElementById('done-p').textContent=sel.n+' · '+sel.slot+' · first class free. A welcome pack is on its way to '+document.getElementById('b-email').value.trim().replace(/[<>&]/g,'')+'. (Concept demo: nothing was actually sent.)';go(3);document.getElementById('done-card').focus();return}
  go(step+1)});
 document.getElementById('back').addEventListener('click',function(){go(step-1)});
 var h=location.hash.match(/step(\d)/);go(h?+h[1]:0);
})();
