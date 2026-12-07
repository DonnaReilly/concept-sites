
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
 // menu page filter
 if(document.getElementById('grid')&&document.querySelector('.xchip'))xfilter({chips:'.xchip',items:'#grid .drink',count:'#count',one:'drink',many:'drinks'});
 // juice club plan buttons
 document.querySelectorAll('[data-plan]').forEach(function(b){b.addEventListener('click',function(){var s=document.getElementById('c-plan');if(!s)return;s.value=b.dataset.plan;document.getElementById('join').scrollIntoView({behavior:'smooth'});s.focus({preventScroll:true});xtoast(b.dataset.plan+' plan selected')})});
 var cs=document.getElementById('c-start');if(cs){var d=new Date();d.setDate(d.getDate()+1);var iso=function(x){return x.toISOString().slice(0,10)};cs.min=iso(d);var m=new Date();m.setDate(m.getDate()+60);cs.max=iso(m);cs.value=iso(d)}
 // order page
 var olist=document.getElementById('olist');if(!olist)return;
 var st={},fmt=function(v){return '€'+v.toFixed(2)},L=document.getElementById('lines'),T=document.getElementById('tot');
 function render(){var t=0,h='';Object.keys(st).forEach(function(n){var o=st[n];if(!o.q)return;t+=o.q*o.p;h+='<div class="line"><span>'+o.q+' × '+n+'</span><b>'+fmt(o.q*o.p)+'</b><button type="button" data-rm="'+n.replace(/"/g,'&quot;')+'" aria-label="Remove '+n+'">remove</button></div>'});
  L.innerHTML=h||'<div class="empty">Nothing here yet. Tap + to add a drink.</div>';T.textContent=fmt(t);return t}
 L.addEventListener('click',function(e){var b=e.target.closest('[data-rm]');if(!b)return;var n=b.dataset.rm;st[n].q=0;var it=document.querySelector('.oitem[data-name="'+n+'"]');if(it)it.querySelector('.qty b').textContent=0;render()});
 document.querySelectorAll('.oitem').forEach(function(it){var n=it.dataset.name,p=+it.dataset.price;st[n]={q:0,p:p};
  it.querySelectorAll('.qty button').forEach(function(b){b.addEventListener('click',function(){st[n].q=Math.max(0,st[n].q+ +b.dataset.d);it.querySelector('.qty b').textContent=st[n].q;render();if(+b.dataset.d>0)xtoast(n+' added 🍹')})})});
 document.querySelectorAll('.seg button').forEach(function(b){b.setAttribute('aria-pressed',b.classList.contains('on'));b.addEventListener('click',function(){document.querySelectorAll('.seg button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');document.querySelector('label[for=t]').textContent=b.textContent=='Pickup'?'Pickup time':'Delivery time'})});
 var err=document.getElementById('cart-err'),nm=document.getElementById('nm');
 document.getElementById('go').addEventListener('click',function(){err.style.display='none';nm.removeAttribute('aria-invalid');
  var t=render();if(!t){err.textContent='Your order is empty. Add a drink first.';err.style.display='block';return}
  if(!nm.value.trim()){nm.setAttribute('aria-invalid','true');err.textContent='Please add a name for the cup.';err.style.display='block';nm.focus();return}
  var sel=document.getElementById('t'),mode=document.querySelector('.seg .on').textContent.toLowerCase();
  var box=document.querySelector('aside.cart');box.innerHTML='<div class="fsuccess" role="status" tabindex="-1"><b>Order placed, '+nm.value.trim().replace(/[<>&]/g,'')+'!</b>'+fmt(t)+' for '+mode+' · '+sel.options[sel.selectedIndex].text+'. We will have your cups on the neon shelf. (Concept demo: nothing was actually sent or charged.)<br><button class="btn" type="button" onclick="location.reload()">Start a new order</button></div>';box.querySelector('.fsuccess').focus()});
 // builder
 var bf=document.getElementById('builder-form');
 function bstate(){var p=0,sz=bf.querySelector('[name=size]:checked'),bs=bf.querySelector('[name=base]:checked'),bo=bf.querySelector('[name=boost]:checked');p=+sz.dataset.p+ +bs.dataset.p+ +bo.dataset.p;
  var fr=[].slice.call(bf.querySelectorAll('[name=fruit]:checked'));document.getElementById('fcount').textContent='('+fr.length+' of 3 chosen)';
  bf.querySelectorAll('[name=fruit]').forEach(function(c){c.disabled=!c.checked&&fr.length>=3});
  var cols=fr.map(function(c){return c.dataset.c});var stops=document.querySelectorAll('.bcup linearGradient stop');if(stops.length){stops[0].setAttribute('stop-color',cols[0]||'#FFE14D');stops[1].setAttribute('stop-color',cols[1]||cols[0]||'#FF8A00')}
  var name=fr.length?sz.value+' '+fr.map(function(c){return c.value}).join(' + ')+' on '+bs.value.toLowerCase()+(bo.value!=='No boost'?' + '+bo.value.toLowerCase():''):'Pick some fruit!';
  document.getElementById('bname').textContent=name;document.getElementById('bprice').textContent=fmt(p);return {name:name,price:p,n:fr.length}}
 bf.addEventListener('change',bstate);bstate();
 document.getElementById('badd').addEventListener('click',function(){var s=bstate(),h=document.getElementById('bhint');if(!s.n){h.textContent='Choose at least one fruit first.';h.style.color='#FF9DB4';return}
  h.textContent='';var n='Custom: '+s.name;st[n]=st[n]||{q:0,p:s.price};st[n].q++;render();xtoast('Custom juice added to your order 🍹');document.getElementById('order-cols').scrollIntoView({behavior:'smooth'})});
 render();
})();
