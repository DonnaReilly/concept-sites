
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
 if(document.getElementById('rm-grid'))xfilter({chips:'.xchip',items:'.room',count:'#rm-count',one:'room',many:'rooms'});
 var lb=document.getElementById('lb');
 if(lb){var body=lb.tBodies[0];
  function sort(k){var rows=[].slice.call(body.rows);rows.sort(function(a,b){if(k==='team')return a.dataset.team.localeCompare(b.dataset.team);var d=(+a.dataset[k])-(+b.dataset[k]);return d||(+a.dataset.time)-(+b.dataset.time)});
   rows.forEach(function(r,i){body.appendChild(r);r.querySelector('.rk').textContent=k==='team'?'–':i+1});
   document.getElementById('lb-note').textContent='Sorted by '+({time:'fastest time',hints:'fewest hints',team:'team name'})[k]+'.'}
  document.querySelectorAll('#sorts .xchip').forEach(function(b){b.onclick=function(){document.querySelectorAll('#sorts .xchip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});sort(b.dataset.k)}});sort('time')}
 var f=document.getElementById('book-form');if(!f)return;
 var R={lab:['The Mad Fruit Lab',22,2,6],heist:['Heist at the Jam Museum',24,3,6],space:['Space Pineapple 9',26,3,6],haunt:['Grandma’s Haunted Kitchen',24,2,6],kids:['Teddy Bear Time Machine',16,2,5],final:['The Last Pineapple',30,3,6]};
 var team=4,slot='';
 function calc(){var r=R[f.room.value];team=Math.max(r[2],Math.min(r[3],team));
  document.getElementById('t-n').textContent=team;document.getElementById('t-note').textContent='Allowed: '+r[2]+'–'+r[3]+' players';
  document.getElementById('t-m').disabled=team<=r[2];document.getElementById('t-p').disabled=team>=r[3];
  var t=team*r[1],h='<li><span>'+team+' × €'+r[1]+'</span><b>€'+t+'</b></li>';
  if(document.getElementById('b-photo').checked){t+=team*3;h+='<li><span>Photo &amp; trophy</span><b>€'+team*3+'</b></li>'}
  if(slot)h+='<li><span>Time</span><b>'+slot+'</b></li>';
  document.getElementById('s-room').textContent=r[0];document.getElementById('s-lines').innerHTML=h;document.getElementById('s-total').textContent='€'+t}
 document.getElementById('t-m').onclick=function(){team--;calc()};document.getElementById('t-p').onclick=function(){team++;calc()};
 f.addEventListener('change',calc);
 document.querySelectorAll('.slotb').forEach(function(b){b.onclick=function(){slot=b.dataset.s;document.querySelectorAll('.slotb').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.getElementById('slot-err').hidden=true;calc()}});
 window.ppCheck=function(form){var ok=window.xvalidate(form);if(!slot){document.getElementById('slot-err').hidden=false;return false}return ok};
 var m=location.search.match(/room=([a-z]+)/);if(m&&R[m[1]]){document.getElementById('rm-'+m[1]).checked=true}
 calc();
})();
