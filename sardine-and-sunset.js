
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
(function(){if(!document.getElementById('info'))return;
const I={"alfama": ["Alfama", "Wind uphill from the river to the castle walls through the city's oldest streets.", ["\u26ea Lisbon Cathedral (S\u00e9)", "\ud83c\udfb6 Fado in a small tasca after dark", "\ud83c\udf05 Miradouro de Santa Luzia"]], "bairro": ["Bairro Alto", "A grid of narrow streets that turns into one big street party at night.", ["\ud83c\udf77 Petiscos and a glass of vinho verde", "\ud83d\udd2d Miradouro de S\u00e3o Pedro de Alc\u00e2ntara", "\ud83d\udecd Record shops on Rua da Rosa"]], "belem": ["Bel\u00e9m", "Allow a half-day for the monuments, the river and the pastries.", ["\ud83c\udfdb Jer\u00f3nimos Monastery", "\ud83d\uddfc Bel\u00e9m Tower", "\ud83e\udd67 Warm custard tarts with cinnamon"]], "lx": ["Alc\u00e2ntara", "Industrial buildings, colourful murals and creative spaces under the bridge.", ["\ud83d\udcda Bookshop in an old print works", "\ud83c\udf09 Views of the 25 de Abril Bridge", "\ud83e\udd50 Weekend brunch"]], "principe": ["Pr\u00edncipe Real", "Calm, leafy and full of independent shops and caf\u00e9s.", ["\ud83c\udf33 The cedar tree in Jardim do Pr\u00edncipe Real", "\ud83c\udf3f Botanical Garden", "\ud83e\uddf4 Portuguese design stores"]], "graca": ["Gra\u00e7a", "Climb up for the widest view across the city's red roofs.", ["\ud83c\udf07 Miradouro da Senhora do Monte", "\ud83d\ude8b Ride Tram 28 through the hills", "\u2615 Kiosk coffee in Largo da Gra\u00e7a"]]};
function show(k){const d=I[k];document.getElementById('info').innerHTML=`<span class="ey">Neighbourhood</span><h3>${d[0]}</h3><p>${d[1]}</p><ul>${d[2].map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="sardine-and-sunset-itinerary.html">Add to my plan</a>`;document.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',p.dataset.k==k))}
document.querySelectorAll('.pin').forEach(p=>p.onclick=()=>show(p.dataset.k));show('alfama');
})();
(function(){
 var hg=document.getElementById('hoods-grid');if(hg)xfilter({chips:'.xchip',items:'#hoods-grid .hood',count:'#count',one:'neighbourhood',many:'neighbourhoods'});
 var fg=document.getElementById('food-grid');if(fg)xfilter({chips:'.xchip',items:'#food-grid .xcard',count:'#count',one:'item',many:'items'});
 // itinerary tabs
 var tabs=[].slice.call(document.querySelectorAll('.daytabs a[role=tab]'));
 if(tabs.length){var blocks=[].slice.call(document.querySelectorAll('.dayblock'));
  function sel(id,push){if(!document.getElementById(id))id='day1';blocks.forEach(function(b){b.hidden=b.id!==id});tabs.forEach(function(t){var on=t.getAttribute('href')==='#'+id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});if(push&&history.replaceState)history.replaceState(null,'','#'+id)}
  tabs.forEach(function(t,i){t.addEventListener('click',function(e){e.preventDefault();sel(t.getAttribute('href').slice(1),true)});
   t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;if(n===null)return;n=(n+tabs.length)%tabs.length;tabs[n].focus();sel(tabs[n].getAttribute('href').slice(1),true)})});
  sel((location.hash||'#day1').slice(1));window.addEventListener('hashchange',function(){sel(location.hash.slice(1))})}
})();
