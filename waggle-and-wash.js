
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
 if(document.getElementById('svc-grid')){xfilter({chips:'.xchip',items:'.svc',count:'#svc-count',one:'service',many:'services'})}
 var f=document.getElementById('quote-form');if(!f)return;
 var NAMES={dog:'dog',cat:'cat',small:'small pet'},SZ={S:'Small',M:'Medium',L:'Large'},MULT={S:1,M:1.25,L:1.5};
 var PRICE={bath:25,trim:20,nails:8,teeth:10,deshed:18,ears:6,bow:5,hutch:14};
 var LABEL={bath:'Bubble bath',trim:'Style & trim',nails:'Nail clip',teeth:'Teeth clean',deshed:'De-shedding spa',ears:'Ear & eye care',bow:'Bow or bandana',hutch:'Fluff & nail tidy'};
 function calc(){
  var pet=f.pet.value,size=f.size.value,m=(pet==='cat'?1.1:1)*(pet==='small'?1:MULT[size]);
  document.getElementById('q-who').textContent=(pet==='small'?'':SZ[size]+' ')+NAMES[pet];
  var ul=document.getElementById('q-lines'),tot=0,html='';
  f.querySelectorAll('[name=svc]:checked').forEach(function(c){var p=Math.round(PRICE[c.value]*m*(c.value==='bow'?1/m:1));tot+=p;html+='<li><span>'+LABEL[c.value]+'</span><b>€'+p+'</b></li>'});
  ul.innerHTML=html||'<li>No treats chosen yet.</li>';
  document.getElementById('q-total').textContent='€'+tot;
  document.getElementById('svc-err').hidden=tot>0||!f._tried;
 }
 f.addEventListener('change',calc);f.addEventListener('input',calc);
 window.waggleCheck=function(form){form._tried=true;var base=window.xvalidate(form);var any=form.querySelectorAll('[name=svc]:checked').length>0;document.getElementById('svc-err').hidden=any;
  if(!any){document.getElementById('svc-err').scrollIntoView({block:'center'})}
  var d=form['q-date'];if(d.value){var day=new Date(d.value+'T12:00:00').getDay();if(day===0||day===1){window.xvalidate(form);d.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent='We are closed Sunday and Monday. Pick Tuesday to Saturday.';d.parentNode.appendChild(s);d.focus();return false}}
  return any&&base};
 window.waggleDone=function(){xtoast('Slot reserved. See you soon! 🐾')};
 calc();
})();
