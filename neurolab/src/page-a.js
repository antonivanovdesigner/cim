(function(){
var D=document,W=window;D.documentElement.classList.add('js');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function $$(s,r){return [].slice.call((r||D).querySelectorAll(s))}
// в прототипе ссылки ведут на живой сайт
if(!/artcentre|tilda\.ws/.test(location.hostname)){$$('main a[href^="/"],footer a[href^="/"]').forEach(function(a){a.href='https://artcentre.moscow'+a.getAttribute('href');a.target='_blank';a.rel='noopener'})}

/* неразрывные пробелы */
(function(){var w=D.createTreeWalker(D.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentNode.closest('script,style,svg,template')?2:1}}),n,re=/(^|[\s («])(в|во|на|с|со|и|к|ко|о|об|у|для|от|до|по|за|из|без|а|но|не|ни|что|как|мы|при|под|над)\s/gi;
 while(n=w.nextNode()){var t=n.nodeValue;if(!/\S/.test(t))continue;var o=t.replace(re,'$1$2 ').replace(re,'$1$2 ');if(o!==t)n.nodeValue=o}})();
/* слова */
$$('.sp').forEach(function(el){var i=0;(function walk(n){[].slice.call(n.childNodes).forEach(function(c){
 if(c.nodeType===3){var f=D.createDocumentFragment();c.textContent.split(/([ \t\n\r]+)/).forEach(function(p){if(!p)return;if(/^[ \t\n\r]+$/.test(p)){f.appendChild(D.createTextNode(p));return}
  var w=D.createElement('span');w.className='w';var s=D.createElement('span');s.textContent=p;s.style.setProperty('--d',i++);w.appendChild(s);f.appendChild(w)});n.replaceChild(f,c)}
 else if(c.nodeType===1)walk(c)})})(el)});

/* построчное появление: задержка по номеру строки */
function lineDelay(){$$('.sp.lines').forEach(function(el){var top=-1,n=-1;$$('.w',el).forEach(function(w){var t=Math.round(w.getBoundingClientRect().top+scrollY);if(Math.abs(t-top)>8){top=t;n++}w.firstChild.style.setProperty('--d',n*7)})})}
lineDelay();if(D.fonts&&D.fonts.ready)D.fonts.ready.then(lineDelay);addEventListener('resize',lineDelay);
/* появление */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.sp').forEach(function(e){if(e.closest('#hero')){setTimeout(function(){e.classList.add('in')},150)}else io.observe(e)});
// .rm скрыт clip-path, поэтому наблюдаем за родителем
var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px 12% 0px'});
$$('.rm').forEach(function(e){rio.observe(e)});

function track(tr,bar,home){
 function fx(){var m=tr.scrollWidth-tr.clientWidth,w=tr.clientWidth/tr.scrollWidth;bar.style.width=(w*100).toFixed(1)+'%';bar.style.transform='translateX('+(m>0?(tr.scrollLeft/m)*(1/w-1)*100:0).toFixed(1)+'%)'}
 var nav=D.createElement('div'),B=bar.parentNode;nav.className='tnav';B.parentNode.insertBefore(nav,B);nav.appendChild(B);
 var ar='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
 var pb=D.createElement('button'),nb=D.createElement('button');pb.type=nb.type='button';pb.className='tb';nb.className='tb nx';pb.innerHTML=nb.innerHTML=ar;pb.setAttribute('aria-label','Назад');nb.setAttribute('aria-label','Вперёд');nav.appendChild(pb);nav.appendChild(nb);
 if(home){var mq=matchMedia('(max-width:820px)');function place(){if(mq.matches)tr.parentNode.insertBefore(nav,tr.nextSibling);else home.appendChild(nav)}place();mq.addEventListener('change',place)}
 function step(d){var f=tr.querySelector('figure'),w=f?f.getBoundingClientRect().width+12:tr.clientWidth*.8;tr.scrollBy({left:d*Math.max(w,tr.clientWidth*.6),behavior:'smooth'})}
 pb.addEventListener('click',function(){step(-1)});nb.addEventListener('click',function(){step(1)});
 function ends(){var m=tr.scrollWidth-tr.clientWidth;pb.disabled=tr.scrollLeft<4;nb.disabled=tr.scrollLeft>m-4}
 tr.addEventListener('scroll',function(){fx();ends()},{passive:true});addEventListener('resize',function(){fx();ends()});fx();ends();
 var down=false,sx=0,sl=0,moved=false;
 tr.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=tr.scrollLeft});
 addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>4&&!moved){moved=true;tr.classList.add('drag')}if(moved)tr.scrollLeft=sl-dx});
 addEventListener('pointerup',function(){if(!down)return;down=false;setTimeout(function(){tr.classList.remove('drag')},0)});
 tr.addEventListener('dragstart',function(e){e.preventDefault()})}

/* «Подробнее» и «Как устроено»: боковая шторка (на телефоне снизу) */
var dr=D.getElementById('dr'),drC=D.getElementById('drC'),drP=dr.querySelector('.dr-p'),lastB=null;
function openDr(b){var tp=D.getElementById('d-'+b.getAttribute('data-d'));if(!tp)return;drC.innerHTML='';drC.appendChild(tp.content.cloneNode(true));
 $$('img[loading=lazy]',drC).forEach(function(i){i.loading='eager'});
 lastB=b;drP.scrollTop=0;dr.classList.add('open');dr.setAttribute('aria-hidden','false');D.documentElement.classList.add('dr-lock');setTimeout(function(){dr.querySelector('.dr-x button').focus({preventScroll:true})},50)}
function closeDr(){dr.classList.remove('open');dr.setAttribute('aria-hidden','true');D.documentElement.classList.remove('dr-lock');if(lastB)lastB.focus({preventScroll:true})}
$$('[data-d]').forEach(function(b){b.addEventListener('click',function(){openDr(b)})});
$$('[data-close]',dr).forEach(function(b){b.addEventListener('click',closeDr)});
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&dr.classList.contains('open'))closeDr()});

/* якоря на карточках форматов: плавный переход с учётом шапки */
$$('a[href^="#f"]').forEach(function(a){a.addEventListener('click',function(e){var t=D.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();var y=t.getBoundingClientRect().top+scrollY-(parseInt(getComputedStyle(D.documentElement).getPropertyValue('--hdr'))||64);scrollTo({top:y,behavior:calm?'auto':'smooth'});history.replaceState(null,'',a.getAttribute('href'))})});

/* видео на первом экране */
$$('.ph[data-video]').forEach(function(p){if(calm)return;var sec=p.closest('section'),v=D.createElement('video');
 v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.autoplay=true;v.preload='auto';
 v.addEventListener('playing',function(){sec.classList.add('live')});v.addEventListener('error',function(){v.remove()});v.src=p.getAttribute('data-video');p.appendChild(v);
 new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)v.play().catch(function(){});else v.pause()})},{rootMargin:'200px 0px'}).observe(sec)});

/* параллакс */
var pxs=$$('.px').map(function(p){return {el:p,img:p.querySelector('img'),z:p.classList.contains('big')?1.32:1.12,k:p.classList.contains('big')?-13:-5,on:false}});
var pio=new IntersectionObserver(function(es){es.forEach(function(e){e.target._px.on=e.isIntersecting})},{rootMargin:'80px 0px'});
pxs.forEach(function(p){p.el._px=p;pio.observe(p.el)});
function parFx(){if(calm)return;var vh=innerHeight;pxs.forEach(function(p){if(!p.on)return;var r=p.el.getBoundingClientRect(),c=(r.top+r.height/2-vh/2)/vh;p.img.style.transform='translate3d(0,'+(c*p.k).toFixed(2)+'%,0) scale('+p.z+')'})}
/* блок «Как договориться» на экране: прячем нижнюю кнопку шапки */
(function(){var r=D.getElementById('contact');if(!r)return;new IntersectionObserver(function(es){D.documentElement.classList.toggle('rq-in',es[0].isIntersecting)},{threshold:.15}).observe(r)})();

/* стопка карточек форматов */
var cards=$$('.card').map(function(el){return {el:el,img:el.querySelector('.ph img'),ct:el.querySelector('.ct'),bar:el.querySelector('.bar i'),sh:el.querySelector('.shade'),top:84,h:0}});
function measure(){var hdr=parseFloat(getComputedStyle(D.documentElement).getPropertyValue('--hdr'))||84;hdr=0;cards.forEach(function(c){c.top=hdr;c.h=c.el.offsetHeight})}
var stackOn=false;
function stackFx(){if(calm||!stackOn||!cards.length)return;var vh=innerHeight,tops=cards.map(function(c){return c.el.getBoundingClientRect().top});
 cards.forEach(function(c,i){var e=clamp(1-(tops[i]-c.top)/(vh*.85),0,1);e=1-Math.pow(1-e,3);var k=i<cards.length-1?clamp((c.h-(tops[i+1]-tops[i]))/c.h,0,1):0;
  c.img.style.transform='scale('+(1.2-0.14*e-0.04*k).toFixed(4)+')';
  c.ct.style.opacity=clamp(e*1.6-.6-k,0,1).toFixed(3);c.ct.style.transform='translate3d(0,'+((1-e)*60).toFixed(1)+'px,0)';
  c.bar.style.transform='scaleX('+e.toFixed(3)+')';c.sh.style.opacity=(k*.8).toFixed(3)})}
if(D.querySelector('.stack')){new IntersectionObserver(function(es){stackOn=es[0].isIntersecting;if(stackOn)onScroll()},{rootMargin:'100px 0px'}).observe(D.querySelector('.stack'))}
addEventListener('resize',measure);measure();

/* курсор «Смотреть» */
(function(){if(!matchMedia('(hover:hover) and (pointer:fine)').matches||calm)return;var cur=D.getElementById('cur'),x=0,y=0,tx=0,ty=0,raf=0,inside=false;if(!cur)return;
 function loop(){x+=(tx-x)*.45;y+=(ty-y)*.45;cur.style.transform='translate3d('+x+'px,'+y+'px,0)';raf=(Math.abs(tx-x)+Math.abs(ty-y)>.3)?requestAnimationFrame(loop):0}
 function set(e){tx=e.clientX;ty=e.clientY;if(!raf)raf=requestAnimationFrame(loop)}
 $$('.lnk').forEach(function(a){
  a.addEventListener('pointerenter',function(e){inside=true;x=tx=e.clientX;y=ty=e.clientY;cur.style.transform='translate3d('+x+'px,'+y+'px,0)';cur.classList.add('on')});
  a.addEventListener('pointermove',set,{passive:true});
  a.addEventListener('pointerleave',function(){inside=false;cur.classList.remove('on')})});
 addEventListener('scroll',function(){if(!inside)return;var el=D.elementFromPoint(tx,ty);if(!el||!el.closest('.lnk')){inside=false;cur.classList.remove('on')}},{passive:true});
})();

/* вопросы и ответы: раскрываются на месте */
$$('.ac-h').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',o?'false':'true')})});

/* форма: в прототипе только показывает благодарность */
(function(){var f=D.getElementById('reqForm');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();
 var n=f.elements.name.value.trim(),p=D.getElementById('thx');if(n)p.textContent='Благодарим, '+n+'. Мы свяжемся с вами, чтобы обсудить вашу идею.';D.getElementById('formWrap').classList.add('done')})})();

(function(){var b=D.getElementById('ldb'),m=D.getElementById('ldm');if(!b)return;b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.firstChild.textContent=o?'Свернуть':'Читать полностью'})})();

/* консультанты: раскрытие */
$$('.pc-b').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',o?'false':'true');b.nextElementSibling.classList.toggle('open',!o)})});

/* консультанты: подсказка по значку «i» */
$$('.pc-i-b').forEach(function(b){var t=D.getElementById(b.getAttribute('aria-controls'));
 b.addEventListener('click',function(e){e.stopPropagation();var o=b.getAttribute('aria-expanded')==='true';$$('.pc-i-b[aria-expanded=true]').forEach(function(x){x.setAttribute('aria-expanded','false');D.getElementById(x.getAttribute('aria-controls')).classList.remove('open')});if(!o){b.setAttribute('aria-expanded','true');t.classList.add('open')}})});
D.addEventListener('click',function(e){if(e.target.closest('.pc-tip'))return;$$('.pc-i-b[aria-expanded=true]').forEach(function(x){x.setAttribute('aria-expanded','false');D.getElementById(x.getAttribute('aria-controls')).classList.remove('open')})});
D.addEventListener('keydown',function(e){if(e.key==='Escape')$$('.pc-tip.open').forEach(function(t){t.classList.remove('open')})});

/* консультанты: полоса прогресса и подсказка «листайте» */
(function(){var g=$$('.sc-g')[0],h=$$('.sc-h')[0];if(!g||!h)return;var th=h.querySelector('.sc-t i');
 function u(){var m=g.scrollWidth-g.clientWidth;if(m<=0)return;var r=g.scrollLeft/m;th.style.transform='translateX('+(r*(100/0.34-100))+'%)';if(g.scrollLeft>10)h.classList.add('used')}
 g.addEventListener('scroll',u,{passive:true});u();
 if('IntersectionObserver' in window){var done=0,io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!done&&innerWidth<=820&&g.scrollLeft<5){done=1;setTimeout(function(){g.style.scrollSnapType='none';g.scrollTo({left:70,behavior:'smooth'});setTimeout(function(){g.scrollTo({left:0,behavior:'smooth'});setTimeout(function(){g.style.scrollSnapType=''},500)},700)},500);io.disconnect()}})},{threshold:.6});io.observe(g)}
})();
