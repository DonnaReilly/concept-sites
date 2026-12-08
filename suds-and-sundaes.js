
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
 if(document.getElementById('sn-grid'))xfilter({chips:'.xchip',items:'.sun',count:'#sn-count',one:'sundae',many:'sundaes'});
 var g=document.getElementById('m-grid');
 if(g){var K='all';
  function filt(){var n=0;g.querySelectorAll('.mach').forEach(function(m){var ok=K==='all'||m.dataset.kind===K||(K==='free'&&m.dataset.state!=='running');m.classList.toggle('xhide',!ok);if(ok)n++});document.getElementById('m-count').textContent=n+(n===1?' machine':' machines')+' shown'}
  document.querySelectorAll('#m-chips .xchip').forEach(function(c){c.onclick=function(){K=c.dataset.k;document.querySelectorAll('#m-chips .xchip').forEach(function(x){x.setAttribute('aria-pressed',x===c)});filt()}});
  g.querySelectorAll('.mach').forEach(function(m){var b=m.querySelector('.go'),st=m.querySelector('.st'),lf=m.querySelector('.left'),sel=m.querySelector('.cyc'),t=null,rem=0;
   function fmt(s){return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
   function done(){clearInterval(t);m.dataset.state='done';st.textContent='Finished';lf.textContent='';b.disabled=false;b.textContent='Collect & reset';b.dataset.mode='collect';sel.disabled=false;filt()}
   b.onclick=function(){
    if(b.dataset.mode==='collect'){m.dataset.state='free';st.textContent='Free';b.textContent='Start cycle';b.dataset.mode='';filt();return}
    if(b.dataset.mode==='running'){clearInterval(t);m.dataset.state='free';st.textContent='Free';lf.textContent='';b.textContent='Start cycle';b.dataset.mode='';sel.disabled=false;filt();return}
    rem=+sel.value*60;m.dataset.state='running';st.textContent='Running';lf.textContent=fmt(rem)+' left';b.textContent='Cancel cycle';b.dataset.mode='running';sel.disabled=true;filt();
    t=setInterval(function(){rem-=1;lf.textContent=fmt(rem)+' left';if(rem<=0)done()},1000/60)}});
  filt()}
 var e=document.getElementById('est');
 if(e){var kg=document.getElementById('kg');
  function calc(){var w=+kg.value,mode=e.mode.value,t=0,h='';document.getElementById('kg-n').textContent=w;
   if(mode==='self'){var big=w>8,loads=Math.ceil(w/(big?12:8)),wash=loads*(big?6.5:4.5);t+=wash;h+='<li><span>'+loads+' × '+(big?'12':'8')+' kg wash</span><b>€'+wash.toFixed(2)+'</b></li>';
    if(e.querySelector('#x-dry').checked){var dl=Math.ceil(w/(w>10?16:10)),dp=dl*(w>10?4:3);t+=dp;h+='<li><span>'+dl+' × dry</span><b>€'+dp.toFixed(2)+'</b></li>'}}
   else{var f=w*2.8;t+=f;h+='<li><span>Wash &amp; fold '+w+' kg × €2.80</span><b>€'+f.toFixed(2)+'</b></li>';if(e.querySelector('#x-dry').checked){var d2=w*.5;t+=d2;h+='<li><span>Tumble dry '+w+' kg × €0.50</span><b>€'+d2.toFixed(2)+'</b></li>'}}
   if(e.querySelector('#x-soap').checked){t+=1;h+='<li><span>Fabric softener</span><b>€1.00</b></li>'}
   if(e.querySelector('#x-duvet').checked){t+=9;h+='<li><span>Duvet</span><b>€9.00</b></li>'}
   document.getElementById('e-lines').innerHTML=h;document.getElementById('e-total').textContent='€'+t.toFixed(2);
   document.getElementById('e-note').textContent=mode==='fold'?'Ready in 4 hours. Pick up any time before 7pm.':'Machines take about '+(w>8?'60':'45')+' minutes to wash.'}
  e.addEventListener('input',calc);e.addEventListener('change',calc);calc()}
})();
