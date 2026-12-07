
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
 var dl=document.getElementById('days-left');if(dl){var n=Math.ceil((new Date('2027-08-06T12:00:00')-new Date())/864e5);if(n>0)dl.textContent=n}
 // line-up filters (day + stage)
 var acts=document.getElementById('acts');
 if(acts){var day='all',stg='all',items=acts.querySelectorAll('.act'),out=document.getElementById('count');
  function run(){var n=0;items.forEach(function(a){var c=a.dataset.cat.split(' ');var ok=(day==='all'||c.indexOf(day)>-1)&&(stg==='all'||c.indexOf(stg)>-1);a.classList.toggle('xhide',!ok);if(ok)n++});out.textContent=n+(n===1?' act':' acts')+' shown'}
  document.querySelectorAll('.xchip[data-f]').forEach(function(c){c.addEventListener('click',function(){day=c.dataset.f;document.querySelectorAll('.xchip[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x===c)});run()})});
  document.querySelectorAll('.xchip[data-s]').forEach(function(c){c.addEventListener('click',function(){stg=c.dataset.s;document.querySelectorAll('.xchip[data-s]').forEach(function(x){x.setAttribute('aria-pressed',x===c)});run()})});run()}
 // schedule: tabs aria + saved count
 var slots=document.getElementById('slots');
 if(slots){var ml=document.getElementById('mylist');function cnt(){var n=slots.querySelectorAll('.fav.on').length;ml.textContent=n?('♥ '+n+' set'+(n>1?'s':'')+' saved to your list'):'Tap ♡ on a set to save it to your list.'}
  document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-pressed',x===t)})});t.setAttribute('aria-pressed',t.classList.contains('on'))});
  slots.addEventListener('click',function(e){var f=e.target.closest('.fav');if(f){setTimeout(function(){f.setAttribute('aria-pressed',f.classList.contains('on'));cnt()},0)}});
  document.querySelectorAll('.fav').forEach(function(f){f.setAttribute('aria-pressed',f.classList.contains('on'))});setTimeout(cnt,50);}
 // tickets
 var tf=document.getElementById('tix-form');if(!tf)return;
 var q=2,kids=0,fmt=function(v){return '€'+v.toFixed(2)};
 var TN={day:'Day pass',weekend:'Weekend ticket',glow:'Glow-up ticket'};
 function sum(){var ty=tf.querySelector('[name=type]:checked'),p=+ty.dataset.p,lines=[],tot=0;
  var dayv=tf.querySelector('[name=day]:checked').value;document.getElementById('daybox').style.display=ty.value==='day'?'':'none';
  lines.push([q+' × '+TN[ty.value]+(ty.value==='day'?' ('+dayv+')':''),q*p]);tot+=q*p;
  lines.push([q+' × booking fee (€4.50)',q*4.5]);tot+=q*4.5;
  if(kids)lines.push([kids+' × child under 12','Free']);
  tf.querySelectorAll('[name=x]:checked').forEach(function(x){var m=x.dataset.per==='ticket'?q:1,c=m*(+x.dataset.p);lines.push([(m>1?m+' × ':'')+x.value,c]);tot+=c});
  document.getElementById('tlines').innerHTML=lines.map(function(l){return '<div class="tl"><span>'+l[0]+'</span><b>'+(typeof l[1]==='number'?fmt(l[1]):l[1])+'</b></div>'}).join('');
  document.getElementById('ttot').textContent=fmt(tot);
  document.getElementById('tnote').textContent=(ty.value!=='day'&&tot>=150)?'Or pay in 3 instalments of '+fmt(tot/3)+'.':'';
  document.getElementById('qv').textContent=q;document.getElementById('kv').textContent=kids;return tot}
 tf.addEventListener('change',sum);
 document.getElementById('qm').onclick=function(){q=Math.max(1,q-1);sum()};document.getElementById('qp').onclick=function(){q=Math.min(8,q+1);sum()};
 document.getElementById('km').onclick=function(){kids=Math.max(0,kids-1);sum()};document.getElementById('kp').onclick=function(){kids=Math.min(4,kids+1);sum()};
 var m=location.search.match(/type=(day|weekend|glow)/);if(m){tf.querySelector('[name=type][value='+m[1]+']').checked=true}
 sum();
 window.tixCheck=function(){return true};
})();
