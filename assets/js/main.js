(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function chips(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var T=2,AC=0,CO={};var LV=[[1,'Light','A fleece or softshell','Fleece or light softshell',''],[2,'Moderate','A light insulated jacket','Light synthetic or thin down jacket','Thin fleece or long-sleeve top'],[3,'Warm','A mid-weight puffer','Mid-weight down or synthetic puffer','Fleece or wool jumper'],[4,'Very warm','A heavy insulated jacket','Heavy down jacket with hood','Thick fleece or two thin layers'],[5,'Expedition','A long insulated parka','Long expedition parka with insulated hood','Thick fleece plus insulated vest']];
function wa(){$('wa-tv').innerHTML=T+'&deg;C';var eff=T+AC-(CO.wind?5:0)-(CO.wet?3:0)-(CO.snow?2:0);var i=eff>=12?0:eff>=6?1:eff>=-2?2:eff>=-12?3:4,l=LV[i];
 [].slice.call(document.querySelectorAll('.wm-level i')).forEach(function(x,k){x.classList.toggle('on',k<=i);});$('wa-k').textContent='warmth level '+l[0]+' of 5';$('wa-h').textContent=l[2];
 var li=['<li><b>Base</b>'+(eff<4?'Merino or synthetic thermal top':'Breathable T-shirt')+'</li>'];if(l[4])li.push('<li><b>Mid</b>'+l[4]+'</li>');li.push('<li><b>Outer</b>'+l[3]+(CO.wet?' with a waterproof shell':CO.wind?' with a windproof face fabric':'')+'</li>');if(eff<0)li.push('<li><b>Extras</b>Hat, gloves and wool socks</li>');$('wa-l').innerHTML=li.join('');
 $('wa-x').textContent='Feels like about '+eff+'°C for your body. '+(AC>=10?'You will warm up fast, so choose layers you can open or remove.':'Standing still feels colder than you expect, so err on the warmer side.');}
if($('wa-h')){$('wa-t').addEventListener('input',function(){T=+this.value;wa();});chips('wa-a',function(v){AC=+v;},wa);[].slice.call(document.querySelectorAll('#wa-c button')).forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');CO[b.dataset.v]=b.classList.contains('on');wa();});});wa();}
var C=96,U=8,F=0,SZ=[[0,88,'XS'],[88,94,'S'],[94,102,'M'],[102,110,'L'],[110,118,'XL'],[118,126,'2XL'],[126,999,'3XL']];
function ft(){$('ft-cv').textContent=C+' cm';var e=U+F+6,g=C+e,i=0;for(var k=0;k<SZ.length;k++)if(C+U/2-4>=SZ[k][0]&&C+U/2-4<SZ[k][1])i=k;[].slice.call(document.querySelectorAll('#ft-s span')).forEach(function(s,k){s.classList.toggle('on',k===i);});
 $('ft-g').textContent=g;$('ft-e').textContent=e;$('ft-x').textContent='Look for a jacket size '+SZ[i][2]+' with a garment chest of about '+g+' cm. '+(U>=12?'Insulated jackets are often cut roomy, so check the size chart before sizing up.':'Sizes vary by maker, so always compare with the size chart.');}
if($('ft-g')){$('ft-c').addEventListener('input',function(){C=+this.value;ft();});chips('ft-u',function(v){U=+v;},ft);chips('ft-f',function(v){F=+v;},ft);ft();}
})();
