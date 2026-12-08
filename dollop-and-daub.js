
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
 var C={c1:['Tangerine Tantrum','#FF7A1A'],c2:['Bubblegum Riot','#FF6FB5'],c3:['Custard Cloud','#FFE066'],c4:['Raspberry Ripple','#C2185B'],c5:['Mint Mischief','#5EE3B1'],c6:['Puddle Blue','#3A86FF'],c7:['Grape Gossip','#7B2FF7'],c8:['Sky Hiccup','#8ECBFF'],c9:['Pebble Pocket','#C9C2B8'],c10:['Oat Latte','#E8D9C0'],c11:['Moss Whisper','#8FAE6A'],c12:['Midnight Mango','#2A1B4A']};
 var p=document.getElementById('painter');
 if(p){var wall=document.getElementById('wall');
  function calc(){var k=p.col.value,w=Math.max(1,+p.rw.value||0),h=Math.max(2,+p.rh.value||0),coats=+p.coats.value;
   wall.setAttribute('fill',C[k][1]);document.getElementById('p-name').textContent=C[k][0];document.getElementById('p-hex').textContent=C[k][1];
   var area=w*h,litres=Math.ceil(area*coats/10*2)/2;document.getElementById('p-area').textContent=area.toFixed(1).replace('.0','');document.getElementById('p-litres').textContent=litres.toFixed(1);
   var five=Math.floor(litres/5),rest=litres-five*5,two=Math.ceil(rest/2.5),tins=(five?five+' × 5L':'')+(five&&two?' + ':'')+(two?two+' × 2.5L':'');
   document.getElementById('p-tins').textContent=tins||'1 × 2.5L';
   var price=five*38+two*21;document.getElementById('p-price').textContent='€'+(price||21)}
  p.addEventListener('input',calc);p.addEventListener('change',calc);
  var m=location.search.match(/c=(c\d+)/);if(m&&C[m[1]]){document.getElementById('sw-'+m[1]).checked=true}
  calc()}
 var g=document.getElementById('cl-grid');
 if(g){var F='all',Q='';
  function run(){var n=0;g.querySelectorAll('.cl').forEach(function(e){var ok=(F==='all'||e.dataset.cat===F)&&(!Q||e.dataset.name.indexOf(Q)>-1);e.classList.toggle('xhide',!ok);if(ok)n++});
   document.getElementById('cl-count').textContent=n+(n===1?' colour':' colours')+' shown';document.getElementById('cl-none').hidden=n>0}
  document.querySelectorAll('.xchip').forEach(function(c){c.onclick=function(){F=c.dataset.f;document.querySelectorAll('.xchip').forEach(function(x){x.setAttribute('aria-pressed',x===c)});run()}});
  document.getElementById('cs').oninput=function(){Q=this.value.trim().toLowerCase();run()};
  g.addEventListener('click',function(e){var b=e.target.closest('.copy');if(!b)return;var h=b.dataset.hex;
   (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(h):Promise.reject()).then(function(){xtoast('Copied '+h)},function(){xtoast('Colour code: '+h)});b.textContent='Copied ✓'});
  run()}
})();
