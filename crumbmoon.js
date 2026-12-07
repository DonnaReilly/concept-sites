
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
 // ---------- menu: category tabs + allergen filter
 var grid=document.getElementById('mgrid');
 if(grid){var cat='all',hide={},items=grid.querySelectorAll('.mi'),tabs=document.querySelectorAll('.tab'),out=document.getElementById('count'),none=document.getElementById('none');
  items.forEach(function(m){m._al=[].slice.call(m.querySelectorAll('.al b')).map(function(b){return b.textContent.trim()})});
  function run(){var n=0;items.forEach(function(m){var ok=(cat==='all'||m.dataset.cat===cat)&&!m._al.some(function(a){return hide[a]});m.classList.toggle('xhide',!ok);if(ok)n++});out.textContent=n+(n===1?' treat':' treats')+' shown';none.hidden=n>0}
  tabs.forEach(function(t){t.setAttribute('aria-pressed',t.classList.contains('on'));t.addEventListener('click',function(){cat=t.dataset.c;tabs.forEach(function(x){x.classList.toggle('on',x===t);x.setAttribute('aria-pressed',x===t)});run()})});
  document.querySelectorAll('.alg').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);hide[b.dataset.a]=on;run()})});run()}
 // ---------- cakes estimator
 var qs=document.getElementById('qs');
 if(qs){var f=document.getElementById('quote');function q(){var base=+qs.value,t=base,bits=[qs.options[qs.selectedIndex].text.split(' · ')[0]+' cake'];
   bits.push(document.getElementById('qsp').value+' sponge');bits.push(document.getElementById('qf').value+' filling');
   if(document.getElementById('qgf').checked){t+=6;bits.push('gluten-free')}if(document.getElementById('qmsg').checked){t+=4;bits.push('piped message')}if(document.getElementById('qfl').checked){t+=5;bits.push('edible flowers')}
   document.getElementById('qdesc').innerHTML=bits.join(', ');document.getElementById('qtot').textContent='€'+t}
  f.addEventListener('change',q);q()}
 // ---------- pre-order
 var pk=document.querySelectorAll('.pk'),lines=document.getElementById('lines');
 if(pk.length){var pd=document.getElementById('pdate'),pt=document.getElementById('ptime'),bag=document.querySelector('aside.bag'),errEl=document.getElementById('bagerr');
  function iso(d){var m=d.getMonth()+1,dd=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(dd<10?'0':'')+dd}
  var today=new Date();today.setHours(12,0,0,0);var min=new Date(today);min.setDate(min.getDate()+1);var max=new Date(today);max.setDate(max.getDate()+14);
  pd.min=iso(min);pd.max=iso(max);
  function openDay(d){var w=d.getDay();return w!==1&&w!==2}
  var first=new Date(min);while(!openDay(first))first.setDate(first.getDate()+1);pd.value=iso(first);
  var DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function fmtD(s){var d=new Date(s+'T12:00:00');return DN[d.getDay()]+' '+d.getDate()+' '+MN[d.getMonth()]}
  var qd=document.getElementById('quickdates');var shown=0,dd=new Date(min);while(shown<4&&dd<=max){if(openDay(dd)){(function(x){var b=document.createElement('button');b.type='button';b.textContent=fmtD(iso(x));b.addEventListener('click',function(){pd.value=iso(x);upd()});qd.appendChild(b)})(new Date(dd));shown++}dd.setDate(dd.getDate()+1)}
  function qtyTotal(){var t=0,n=0,cake=false;pk.forEach(function(p){var q=+p.querySelector('.q span').textContent;if(q){t+=q*(+p.dataset.p);n+=q;if(/Cake/.test(p.dataset.n))cake=true}});return {t:t,n:n,cake:cake}}
  function upd(){var h='',s=qtyTotal();pk.forEach(function(p){var q=+p.querySelector('.q span').textContent,pr=+p.dataset.p;if(q)h+='<div class="l"><span>'+q+' × '+p.dataset.n+'</span><b>€'+(q*pr).toFixed(2)+'</b></div>'});
   lines.innerHTML=h||'<p style="opacity:.8">Your box is empty. Add something sweet.</p>';document.getElementById('tot').textContent='€'+s.t.toFixed(2);
   document.getElementById('when').innerHTML='🗓 Pickup <b>'+(pd.value?fmtD(pd.value):'choose a date')+'</b> at <b>'+(pt.value||'choose a time')+'</b><br>📍 Crumbmoon bakery counter'}
  pk.forEach(function(p){p.querySelectorAll('.q button').forEach(function(b){b.addEventListener('click',function(){var s=p.querySelector('.q span');s.textContent=Math.max(0,Math.min(20,+s.textContent+ +b.dataset.d));upd()})})});
  pd.addEventListener('change',upd);pt.addEventListener('change',upd);upd();
  function showErr(m){errEl.textContent=m;errEl.hidden=false}
  document.getElementById('go').addEventListener('click',function(){errEl.hidden=true;var s=qtyTotal(),f=document.getElementById('f');
   if(!s.n){showErr('Your box is empty. Add at least one treat.');return}
   var ok=window.xvalidate(f);
   if(pd.value){var d=new Date(pd.value+'T12:00:00'),why='';
    if(!openDay(d))why='We’re closed on Mondays and Tuesdays. Please pick Wednesday to Sunday.';
    else if(s.cake){var c=new Date(today);c.setDate(c.getDate()+2);if(d<c)why='Cakes need 48 hours’ notice. Pick a later date or remove the cake.'}
    if(why){ok=false;pd.setAttribute('aria-invalid','true');var o=pd.parentNode.querySelector('.xerr');if(o)o.remove();var e=document.createElement('span');e.className='xerr';e.setAttribute('role','alert');e.textContent=why;pd.parentNode.appendChild(e);pd.focus()}}
   if(!ok){showErr('Please check the highlighted fields.');return}
   var name=document.getElementById('n').value.trim().replace(/[<>&]/g,'');
   bag.innerHTML='<div class="fsuccess" role="status" tabindex="-1"><b>Thank you, '+name+'!</b>Your pre-order for '+fmtD(pd.value)+' at '+pt.value+' is in. Total €'+s.t.toFixed(2)+', payable at pickup. (Concept demo: nothing was actually sent.)<br><button class="btn" type="button" onclick="location.reload()" style="margin-top:14px">Start another</button></div>';
   bag.querySelector('.fsuccess').focus()})}
})();
