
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
 var g=document.getElementById('r-grid');
 if(g){var G='all',D='all',Q='',items=g.querySelectorAll('.rec'),chipsE=document.querySelectorAll('.xchip');
  function run(){var n=0;items.forEach(function(e){var ok=(G==='all'||e.dataset.genre===G)&&(D==='all'||e.dataset.dec===D)&&(!Q||e.dataset.name.indexOf(Q)>-1);e.classList.toggle('xhide',!ok);if(ok)n++});
   document.getElementById('r-count').textContent=n+(n===1?' record':' records')+' shown';document.getElementById('r-none').hidden=n>0}
  chipsE.forEach(function(c){c.onclick=function(){G=c.dataset.g;chipsE.forEach(function(x){x.setAttribute('aria-pressed',x===c)});run()}});
  document.getElementById('r-dec').onchange=function(){D=this.value;run()};
  document.getElementById('r-search').oninput=function(){Q=this.value.trim().toLowerCase();run()};run();
  var cart={},code='',E=function(n){return '€'+(Math.round(n*100)/100).toString()};
  function draw(){var ul=document.getElementById('c-lines'),h='',sub=0,n=0;
   Object.keys(cart).forEach(function(id){var c=cart[id];sub+=c.p*c.q;n+=c.q;h+='<li><span>'+c.t+' × '+c.q+'</span><b>'+E(c.p*c.q)+'</b><button type="button" data-rm="'+id+'">Remove</button></li>'});
   ul.innerHTML=h||'<li>Your crate is empty.</li>';
   var disc=code==='GROOVY10'?sub*.1:0,ship=sub===0?0:(sub-disc>=50?0:4);
   document.getElementById('c-n').textContent=n;document.getElementById('c-sub').textContent=E(sub);document.getElementById('c-disc').textContent='−'+E(disc);
   document.getElementById('c-ship').textContent=ship?E(ship):'Free';document.getElementById('c-total').textContent=E(sub-disc+ship)}
  g.addEventListener('click',function(e){var b=e.target.closest('.add');if(!b)return;var r=b.closest('.rec'),id=r.dataset.id;
   if(cart[id]){xtoast('One copy only. It’s already in your crate!');return}
   cart[id]={t:r.querySelector('h3').textContent,p:+r.dataset.price,q:1};b.textContent='In your crate ✓';b.disabled=true;draw()});
  document.getElementById('c-lines').addEventListener('click',function(e){var id=e.target.getAttribute('data-rm');if(!id)return;delete cart[id];var btn=g.querySelector('[data-id='+id+'] .add');if(btn){btn.disabled=false;btn.textContent='Add to crate'}draw()});
  document.getElementById('c-apply').onclick=function(){var v=document.getElementById('c-code').value.trim().toUpperCase(),m=document.getElementById('c-msg');
   if(v==='GROOVY10'){code=v;m.textContent='Code applied: 10% off!'}else{code='';m.textContent=v?'Sorry, that code doesn’t work.':'Enter a code first.'}draw()};
  document.getElementById('c-go').onclick=function(){if(!Object.keys(cart).length){xtoast('Add a record first 🎵');return}xtoast('Concept shop: no payment is taken. Thanks for digging!')};
  draw()}
})();
