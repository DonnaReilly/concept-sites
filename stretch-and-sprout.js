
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
 var tabs=document.querySelectorAll('.dtab');
 if(tabs.length){var D=0,T='all',booked={};
  function show(){document.querySelectorAll('.daypane').forEach(function(p,i){p.hidden=i!==D});var n=0;
   document.querySelectorAll('#day-'+D+' .cls').forEach(function(c){var ok=T==='all'||c.dataset.cat===T;c.classList.toggle('xhide',!ok);if(ok)n++});
   document.getElementById('tt-count').textContent=n+(n===1?' class':' classes')+' on '+tabs[D].textContent}
  tabs.forEach(function(t){t.onclick=function(){D=+t.dataset.d;tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-pressed',on);x.setAttribute('aria-selected',on)});show()}});
  document.querySelectorAll('#type-chips .xchip').forEach(function(c){c.onclick=function(){T=c.dataset.t;document.querySelectorAll('#type-chips .xchip').forEach(function(x){x.setAttribute('aria-pressed',x===c)});show()}});
  function list(){var h='',n=0;Object.keys(booked).forEach(function(k){n++;h+='<li>'+booked[k]+'</li>'});document.getElementById('bk-n').textContent=n;document.getElementById('bk-list').innerHTML=h||'<li>Nothing booked yet.</li>'}
  document.querySelectorAll('.cls').forEach(function(c,i){c.id='cls-'+i;var b=c.querySelector('.bk'),sp=c.querySelector('.sp'),base=+c.dataset.spots;
   b.onclick=function(){var on=b.getAttribute('aria-pressed')==='true';on=!on;b.setAttribute('aria-pressed',on);b.textContent=on?'Booked ✓ (tap to cancel)':'Book';c.classList.toggle('booked',on);sp.textContent=on?base-1:base;
    var day=tabs[+c.closest('.daypane').id.slice(4)].textContent;
    if(on)booked[c.id]=day+' '+c.querySelector('.pill').textContent.split(' ')[0]+' · '+c.querySelector('h3').textContent;else delete booked[c.id];list()}});
  document.getElementById('day-0').hidden=false;show();list()}
 var btn=document.getElementById('breath-btn');
 if(btn){var P={calm:[['Breathe in',4],['Breathe out',6]],box:[['Breathe in',4],['Hold',4],['Breathe out',4],['Hold',4]],sleep:[['Breathe in',4],['Hold',7],['Breathe out',8]]},cur='calm',run=false,t=null,n=0,i=0,c=document.getElementById('breath-circle'),l=document.getElementById('breath-label');
  function step(){if(!run)return;var s=P[cur][i%P[cur].length];l.textContent=s[0];c.style.transitionDuration=s[1]+'s';
   if(s[0]==='Breathe in'){c.className='in'}else if(s[0]==='Breathe out'){c.className='out'}
   t=setTimeout(function(){i++;if(i%P[cur].length===0){n++;document.getElementById('breath-n').textContent=n}step()},s[1]*1000)}
  btn.onclick=function(){run=!run;btn.textContent=run?'Stop':'Start';if(run){i=0;step()}else{clearTimeout(t);l.textContent='Ready';c.className=''}};
  document.querySelectorAll('#patterns .xchip').forEach(function(b){b.onclick=function(){cur=b.dataset.p;document.querySelectorAll('#patterns .xchip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});if(run){clearTimeout(t);i=0;step()}}})}
})();
