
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
 var g=document.getElementById('sh-grid');
 if(g){var G='all',Q='',items=[].slice.call(g.querySelectorAll('.bk'));
  function run(){var n=0;items.forEach(function(e){var ok=(G==='all'||e.dataset.genre===G)&&(!Q||e.dataset.title.indexOf(Q)>-1);e.classList.toggle('xhide',!ok);if(ok)n++});
   document.getElementById('sh-count').textContent=n+(n===1?' book':' books')+' shown';document.getElementById('sh-none').hidden=n>0}
  function sort(){var v=document.getElementById('sh-sort').value;items.sort(function(a,b){return v==='low'?a.dataset.price-b.dataset.price:v==='high'?b.dataset.price-a.dataset.price:a.dataset.title.localeCompare(b.dataset.title)});items.forEach(function(e){g.appendChild(e)})}
  document.querySelectorAll('.xchip').forEach(function(c){c.onclick=function(){G=c.dataset.g;document.querySelectorAll('.xchip').forEach(function(x){x.setAttribute('aria-pressed',x===c)});run()}});
  document.getElementById('sh-q').oninput=function(){Q=this.value.trim().toLowerCase();run()};document.getElementById('sh-sort').onchange=function(){sort()};sort();run()}
 var f=document.getElementById('bd-form');
 if(f){var B=[['k1','mystery','The first line is “Nobody lies like a lighthouse keeper.”','A coastal village keeps a secret under a flashing light.','Marian Voss','short'],
  ['k2','romance','Rivals who share a bakery. One oven. Zero chill.','A slow-burn story with jam, jokes and one very smug cat.','L. Finch','short'],
  ['k3','scifi','The last honeybees are in orbit. So is the problem.','Space station, mystery and a hum you’ll recognise.','R. Okonkwo','long'],
  ['k6','funny','A body, a biscuit tin and way too many suspects.','Cosy crime for people who laugh at funerals (sorry).','P. Calloway','short'],
  ['k5','twisty','The orchard keeps time. Unfortunately, so does someone else.','A fantasy with a twist you will not see coming.','T. Alder','long'],
  ['k7','cosy','Seventeen letters, one cat and a very tricky postcode.','Warm, gentle, sniffly in the right places.','H. Ito','short'],
  ['k8','tense','Nobody told the crew about the other ship.','A thriller in deep space with a ticking oxygen supply.','E. Marrow','long'],
  ['k10','thoughtful','A road made of salt and a promise made of glass.','A hushed, beautiful fantasy that lingers after the last page.','N. Kareem','long']];
  var P={k1:11.5,k2:9.5,k3:12,k6:9,k5:10.5,k7:10,k8:13,k10:12.5};
  var Gn={k1:'Mystery',k2:'Romance',k3:'Sci-fi',k6:'Mystery',k5:'Fantasy',k7:'Romance',k8:'Sci-fi',k10:'Fantasy'};
  f.addEventListener('change',function(e){if(e.target.name==='mood'){var c=f.querySelectorAll('[name=mood]:checked');if(c.length>2)e.target.checked=false;f.querySelectorAll('[name=mood]').forEach(function(x){x.disabled=!x.checked&&f.querySelectorAll('[name=mood]:checked').length>=2});}});
  f.addEventListener('submit',function(e){e.preventDefault();var m=[].map.call(f.querySelectorAll('[name=mood]:checked'),function(x){return x.value}),len=f.len.value,err=document.getElementById('bd-err');
   if(!m.length){err.hidden=false;return}err.hidden=true;
   var best=null,bs=-1;B.forEach(function(b){var s=(m.indexOf(b[1])>-1?3:0)+(len==='any'||b[5]===len?1:0);if(s>bs){bs=s;best=b}});
   var out=document.getElementById('bd-out');out.innerHTML='<h3></h3><div class="clue"><b>Clue 1:</b> <span></span></div><div class="clue"><b>Clue 2:</b> <span></span></div><div class="clue"><b>Clue 3:</b> <span></span></div><p class="price" style="margin-top:12px"></p><p style="margin-top:8px"><a class="btn" href="contact.html">Reserve this book</a></p>';
   var sp=out.querySelectorAll('.clue span');out.querySelector('h3').textContent='Wrapped book #'+(100+B.indexOf(best)*7);
   sp[0].textContent=best[2];sp[1].textContent=best[3];sp[2].textContent=Gn[best[0]]+' by an author whose name starts with “'+best[4].charAt(0)+'”';
   out.querySelector('.price').textContent='€'+P[best[0]].toFixed(2)+' wrapped, with a free bookmark';out.setAttribute('tabindex','-1');out.focus()})}
 var bx=document.getElementById('box-form');
 if(bx){var M=1,PL=[[14,'Two picture books for ages 3 to 7.'],[16,'One surprise novel, a bookmark and a treat.'],[28,'Two surprise novels, bookmarks and a treat.']];
  function calc(){var i=+bx.plan.value,d=M===12?.88:M===3?.95:1,p=PL[i][0]*d;document.getElementById('x-desc').textContent=PL[i][1];
   document.getElementById('x-price').textContent='€'+p.toFixed(2).replace('.00','');document.getElementById('x-per').textContent='Per month';
   document.getElementById('x-sub').textContent=M===1?'No commitment. Cancel any time.':'Prepay '+M+' months: €'+(p*M).toFixed(2).replace('.00','')+' in total.'}
  bx.addEventListener('change',calc);document.querySelectorAll('#term .xchip').forEach(function(b){b.onclick=function(){M=+b.dataset.m;document.querySelectorAll('#term .xchip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});calc()}});calc();
  window.boxCheck=function(form){return window.xvalidate(form)}}
})();
