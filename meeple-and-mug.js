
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
 var g=document.getElementById('gf-grid');
 if(g){var pl=document.getElementById('gf-players'),pn=document.getElementById('gf-pn'),T=0,Vb='all';
  function run(){var n=+pl.value,c=0;pn.textContent=n;g.querySelectorAll('.game').forEach(function(e){var ok=n>=+e.dataset.min&&n<=+e.dataset.max&&(!T||+e.dataset.time<=T)&&(Vb==='all'||e.dataset.vibe===Vb);e.classList.toggle('xhide',!ok);if(ok)c++});
   document.getElementById('gf-count').textContent=c+(c===1?' game':' games')+' for '+n+(n===1?' player':' players');document.getElementById('gf-none').hidden=c>0}
  pl.addEventListener('input',run);
  document.querySelectorAll('#gf-time .xchip').forEach(function(b){b.onclick=function(){T=+b.dataset.t;document.querySelectorAll('#gf-time .xchip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});run()}});
  document.querySelectorAll('#gf-vibe .xchip').forEach(function(b){b.onclick=function(){Vb=b.dataset.v;document.querySelectorAll('#gf-vibe .xchip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});run()}});run()}
 if(document.getElementById('mn-grid'))xfilter({chips:'.xchip',items:'.menui',count:'#mn-count',one:'item',many:'items'});
 var f=document.getElementById('book-form');if(!f)return;var slot='';
 var X={guru:['Game guru',10],cake:['Birthday cake',15],pizza:['Pizza share',12]};
 function calc(){var n=+f.tsize.value,tot=n*5,h='<li><span>'+n+' players × €5</span><b>€'+n*5+'</b></li>';
  f.querySelectorAll('[name=extra]:checked').forEach(function(c){tot+=X[c.value][1];h+='<li><span>'+X[c.value][0]+'</span><b>€'+X[c.value][1]+'</b></li>'});
  if(slot)h+='<li><span>Time</span><b>'+slot+'</b></li>';
  document.getElementById('b-lines').innerHTML=h;document.getElementById('b-total').textContent='€'+tot}
 f.addEventListener('change',calc);
 document.querySelectorAll('.slotb').forEach(function(b){b.onclick=function(){slot=b.dataset.s;document.querySelectorAll('.slotb').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.getElementById('slot-err').hidden=true;calc()}});
 window.mmCheck=function(form){var ok=window.xvalidate(form);if(!slot){document.getElementById('slot-err').hidden=false;if(ok)document.getElementById('slots').scrollIntoView({block:'center'});return false}return ok};
 calc();
})();
