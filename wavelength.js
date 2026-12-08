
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
 if(document.getElementById('ls-grid'))xfilter({chips:'.xchip',items:'.lesson',count:'#ls-count',one:'lesson',many:'lessons'});
 var uf=document.getElementById('u-ft'),um=document.getElementById('u-m');
 if(uf&&um){function setu(m){uf.setAttribute('aria-pressed',!m);um.setAttribute('aria-pressed',m);document.querySelectorAll('.wh').forEach(function(e){var ft=+e.dataset.ft;e.textContent=m?(ft*0.3048).toFixed(1)+' m':ft+' ft'})}
  uf.onclick=function(){setu(false)};um.onclick=function(){setu(true)}}
 var q=document.getElementById('quiz');if(!q)return;
 var R={'never-kid':['mini','Mini Rippers','Games, shallow water and lifeguards for ages 6 to 12.','€35 · 60 min'],
  'few-kid':['mini','Mini Rippers','Games, shallow water and lifeguards for ages 6 to 12.','€35 · 60 min'],'reg-kid':['mini','Mini Rippers','Games, shallow water and lifeguards for ages 6 to 12.','€35 · 60 min'],
  'never-nerv':['private','Private 1-to-1','Your own coach and your own pace. Perfect if the sea feels a bit big.','€90 · 90 min'],
  'never-fun':['first','First Wave','Your very first stand-up in a small, friendly group.','€45 · 90 min'],
  'few-nerv':['sunrise','Sunrise Session','Calm early waves and a hot chocolate afterwards.','€55 · 90 min'],
  'few-fun':['green','Green Wave Club','Link turns and learn to read the waves.','€55 · 120 min'],
  'reg-nerv':['green','Green Wave Club','Link turns and learn to read the waves.','€55 · 120 min'],
  'reg-fun':['adv','Barrel Lab','Video review, positioning and paddling fitness.','€70 · 120 min']};
 q.addEventListener('submit',function(e){e.preventDefault();
  var a=q.exp.value,b=q.who.value,c=q.feel.value,err=document.getElementById('quiz-err');
  if(!a||!b||!c){err.hidden=false;return}err.hidden=true;
  var key=(b==='kid'?a+'-kid':a+'-'+c),r=R[key];
  var out=document.getElementById('qresult');out.innerHTML='<h3></h3><p></p><p class="price" style="margin-top:8px"></p><p style="margin-top:12px"><a class="btn" href="contact.html">Ask to book</a></p>';
  out.querySelector('h3').textContent=r[1];out.querySelectorAll('p')[0].textContent=r[2];out.querySelector('.price').textContent=r[3];
  out.setAttribute('tabindex','-1');out.focus()});
})();
