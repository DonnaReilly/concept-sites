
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
 if(document.getElementById('bq-grid'))xfilter({chips:'.xchip',items:'.bq',count:'#bq-count',one:'bouquet',many:'bouquets'});
 var K={rose:['Rose','#E5195E',3.5],tulip:['Tulip','#FF8FB1',2.5],sun:['Sunflower','#FFB703',3],lilac:['Lilac','#9B5DE5',3],daisy:['Daisy','#FFFFFF',2]};
 var cnt={rose:0,tulip:0,sun:0,lilac:0,daisy:0},MAX=15;
 var box=document.getElementById('bq-svg');
 if(box){
  function flower(x,y,r,c){var s='';for(var i=0;i<8;i++)s+='<ellipse cx="'+x+'" cy="'+(y-r*.62)+'" rx="'+r*.34+'" ry="'+r*.62+'" fill="'+c+'" stroke="#3A1B2B" stroke-width="1.5" transform="rotate('+i*45+' '+x+' '+y+')"/>';return s+'<circle cx="'+x+'" cy="'+y+'" r="'+r*.3+'" fill="#FFD23F"/>'}
  function total(){return Object.keys(cnt).reduce(function(a,k){return a+cnt[k]},0)}
  function draw(){
   var list=[];Object.keys(cnt).forEach(function(k){for(var i=0;i<cnt[k];i++)list.push(k)});
   var wrap=document.querySelector('[name=wrap]:checked').value,n=list.length,h='<svg viewBox="0 0 320 300" role="img" aria-label="Preview of your bouquet with '+n+' stems">';
   h+='<rect width="320" height="300" rx="24" fill="#FFF1EC"/>';
   for(var i=0;i<n;i++){var a=n===1?0:(-60+120*i/(n-1)),rad=a*Math.PI/180,row=i%2,len=70+row*34,x=160+Math.sin(rad)*(len+30),y=150-Math.cos(rad)*(len)+ (row?18:0);
    h+='<path d="M'+x+' '+y+' Q'+(x+160)/2+' '+(y+90)+' 160 262" stroke="#2F7D4F" stroke-width="4" fill="none"/>'}
   for(var j=0;j<n;j++){var a2=n===1?0:(-60+120*j/(n-1)),r2=a2*Math.PI/180,rw=j%2,l2=70+rw*34,x2=160+Math.sin(r2)*(l2+30),y2=150-Math.cos(r2)*l2+(rw?18:0);h+=flower(x2,y2,25,K[list[j]][1])}
   h+='<path d="M92 190 L160 292 L228 190 L194 172 L160 190 L126 172Z" fill="'+wrap+'" stroke="#3A1B2B" stroke-width="2"/>';
   if(!n)h+='<text x="160" y="110" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#5B3A4B">Add some stems to begin</text>';
   box.innerHTML=h+'</svg>'}
  function calc(){var t=0,ul='',n=total();Object.keys(cnt).forEach(function(k){if(cnt[k]){var p=cnt[k]*K[k][2];t+=p;ul+='<li><span>'+cnt[k]+' × '+K[k][0]+'</span><b>€'+p.toFixed(2)+'</b></li>'}});
   var w=document.querySelector('[name=wrap]:checked').value==='#D3F0C8'?2:0;if(n&&w){t+=w;ul+='<li><span>Fern green paper</span><b>€2.00</b></li>'}
   if(n)t+=4,ul+='<li><span>Hand-tying &amp; card</span><b>€4.00</b></li>';
   document.getElementById('bq-lines').innerHTML=ul||'<li>No stems yet.</li>';document.getElementById('bq-total').textContent='€'+t.toFixed(2).replace('.00','');
   document.querySelectorAll('.stem').forEach(function(s){var k=s.dataset.k;document.getElementById('n-'+k).textContent=cnt[k];s.querySelector('.qm').disabled=cnt[k]===0;s.querySelector('.qp').disabled=n>=MAX});
   document.getElementById('stem-note').textContent='('+n+' of '+MAX+' stems)';draw()}
  document.querySelectorAll('.stem').forEach(function(s){var k=s.dataset.k;s.querySelector('.qp').onclick=function(){if(total()<MAX){cnt[k]++;calc()}};s.querySelector('.qm').onclick=function(){if(cnt[k]>0){cnt[k]--;calc()}}});
  document.querySelectorAll('[name=wrap]').forEach(function(r){r.addEventListener('change',calc)});
  window.ppCheck=function(f){var ok=window.xvalidate(f);if(total()<3){xtoast('Pick at least 3 stems first 🌷');return false}return ok};
  calc();
 }
 var pl=document.getElementById('months');
 if(pl){var P=[[18,'Weekly','A small posy every week.'],[28,'Fortnightly','A full bunch every two weeks.'],[40,'Monthly','A luxury bouquet once a month.']],M=1;
  function cl(){var i=+document.querySelector('[name=plan]:checked').value,d=M===6?.9:M===3?.95:1;var p=P[i][0]*d;
   document.getElementById('cl-price').textContent='€'+p.toFixed(2).replace('.00','');document.getElementById('cl-desc').textContent=P[i][1]+': '+P[i][2];
   document.getElementById('cl-sub').textContent=M===1?'Pay month by month, cancel any time.':'Prepaid for '+M+' months: save '+(M===6?'10%':'5%')+'.'}
  document.querySelectorAll('#months .xchip').forEach(function(b){b.onclick=function(){M=+b.dataset.m;document.querySelectorAll('#months .xchip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});cl()}});
  document.querySelectorAll('[name=plan]').forEach(function(r){r.addEventListener('change',cl)});cl()}
})();
