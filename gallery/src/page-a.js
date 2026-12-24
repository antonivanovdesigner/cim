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
var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target._rm.forEach(function(x){x.classList.add('in')});rio.unobserve(e.target)}})},{threshold:.05});
$$('.rm').forEach(function(e){var p=e.parentNode;(p._rm=p._rm||[]).push(e);rio.observe(p)});

/* видео */
$$('.ph[data-video]').forEach(function(p){if(calm)return;var sec=p.closest('section'),v=null,a=+p.getAttribute('data-from')||0,b=+p.getAttribute('data-to')||0;
 function make(){v=D.createElement('video');v.muted=true;v.loop=!a&&!b;v.playsInline=true;v.setAttribute('playsinline','');v.autoplay=true;v.preload='auto';
  v.addEventListener('playing',function(){p.classList.add('live');if(p.parentNode.closest('section')===sec&&(sec.id==='hero'||sec.id==='film'))sec.classList.add('live')});v.addEventListener('error',function(){v.remove()});
  if(a)v.addEventListener('loadedmetadata',function(){v.currentTime=a});
  if(b)v.addEventListener('timeupdate',function(){if(v.currentTime>=b||v.ended){v.currentTime=a;v.play().catch(function(){})}});
  v.addEventListener('ended',function(){v.currentTime=a;v.play().catch(function(){})});
  v.src=p.getAttribute('data-video');p.appendChild(v)}
 /* карточки программ на компьютере: в покое кадр, видео играет при наведении (и при фокусе с клавиатуры); на телефоне играет само */
 var card=p.closest('.rc');
 if(card&&matchMedia('(hover:hover) and (pointer:fine)').matches){var over=false;
  function on(){over=true;if(!v){make();v.autoplay=false;v.addEventListener('playing',function(){if(!over){v.pause();p.classList.remove('live')}})}else if(!v.paused||v.readyState>2)p.classList.add('live');v.play().catch(function(){})}
  function off(){over=false;p.classList.remove('live');if(v)v.pause()}
  card.addEventListener('pointerenter',on);card.addEventListener('pointerleave',off);
  card.addEventListener('focus',function(){if(card.matches(':focus-visible'))on()});card.addEventListener('blur',off);
  return}
 new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!v)make();v.play().catch(function(){})}else if(v)v.pause()})},{rootMargin:'200px 0px'}).observe(p.closest('.im,figure,.vid-m')||sec)});

/* фильтр карточек: плавная смена */
function filt(items,test){
 items.forEach(function(it){var show=test(it);if(show&&it.hidden){it.hidden=false;it.classList.add('out','in');requestAnimationFrame(function(){requestAnimationFrame(function(){it.classList.remove('out')})})}
  else if(!show&&!it.hidden){it.hidden=true}})}
function tabs(btns,on){btns.forEach(function(b){b.addEventListener('click',function(){btns.forEach(function(x){var a=x===b;x.classList.toggle('on',a);x.setAttribute('aria-selected',a)});on(b)})})}
var pcs=$$('#pgG .pc'),pgG=D.getElementById('pgG');

/* шторка программы */
var dr=D.getElementById('dr'),drC=D.getElementById('drC'),drP=dr.querySelector('.dr-p'),lastF=null;
function openDr(card){var k=card.getAttribute('data-d'),tp=D.getElementById('d-'+k)||D.getElementById('d-short');drC.innerHTML='';drC.appendChild(tp.content.cloneNode(true));
 if(tp.id==='d-short'){drC.querySelector('[data-k=title]').textContent=card.querySelector('h3').textContent;drC.querySelector('[data-k=mt]').textContent=card.querySelector('.mt').textContent}
 lastF=card;drP.scrollTop=0;dr.classList.add('open');dr.setAttribute('aria-hidden','false');D.documentElement.classList.add('dr-lock');setTimeout(function(){dr.querySelector('.dr-x button').focus({preventScroll:true})},50)}
function closeDr(){dr.classList.remove('open');dr.setAttribute('aria-hidden','true');D.documentElement.classList.remove('dr-lock');if(lastF)lastF.focus({preventScroll:true})}
pcs.concat($$('#exG .xc')).forEach(function(c){c.addEventListener('click',function(){if(c._drag||c.parentNode._mv)return;openDr(c)})});
$$('[data-close]',dr).forEach(function(b){b.addEventListener('click',closeDr)});
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&dr.classList.contains('open'))closeDr()});

/* кнопки билетов в шторке и в шапке открывают то же окно TimePad */
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#dr a.tp-buy,a.cimh-cta,a.cimh-mcta,.cimh-sticky a');if(!a)return;
 if(!a.closest('#dr')&&!/timepad|#visit/.test(a.getAttribute('href')||''))return;var b=D.getElementById('buyBtn');if(!b)return;e.preventDefault();e.stopPropagation();if(a.closest('#dr'))closeDr();b.click()},true);

/* курсор «Смотреть» над карточками программ (как в нейролабе) */
(function(){if(!matchMedia('(hover:hover) and (pointer:fine)').matches||calm)return;var cur=D.getElementById('cur'),x=0,y=0,tx=0,ty=0,raf=0,inside=false;if(!cur)return;
 function loop(){x+=(tx-x)*.45;y+=(ty-y)*.45;cur.style.transform='translate3d('+x+'px,'+y+'px,0)';raf=(Math.abs(tx-x)+Math.abs(ty-y)>.3)?requestAnimationFrame(loop):0}
 function set(e){tx=e.clientX;ty=e.clientY;if(!raf)raf=requestAnimationFrame(loop)}
 $$('.lnk').forEach(function(a){
  a.addEventListener('pointerenter',function(e){inside=true;x=tx=e.clientX;y=ty=e.clientY;cur.style.transform='translate3d('+x+'px,'+y+'px,0)';cur.classList.add('on')});
  a.addEventListener('pointermove',set,{passive:true});
  a.addEventListener('pointerleave',function(){inside=false;cur.classList.remove('on')})});
 addEventListener('scroll',function(){if(!inside)return;var el=D.elementFromPoint(tx,ty);if(!el||!el.closest('.lnk')){inside=false;cur.classList.remove('on')}},{passive:true});
 D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.lnk')){cur.classList.remove('on');inside=false}});
})();

/* лента залов: колесо/тачпад, палец, перетаскивание мышью */
function track(tr,bar,home){
 function fx(){var m=tr.scrollWidth-tr.clientWidth,w=tr.clientWidth/tr.scrollWidth;bar.style.width=(w*100).toFixed(1)+'%';bar.style.transform='translateX('+(m>0?(tr.scrollLeft/m)*(1/w-1)*100:0).toFixed(1)+'%)'}
 var nav=D.createElement('div'),B=bar.parentNode;nav.className='tnav';B.parentNode.insertBefore(nav,B);nav.appendChild(B);
 var ar='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
 var pb=D.createElement('button'),nb=D.createElement('button');pb.type=nb.type='button';pb.className='tb';nb.className='tb nx';pb.innerHTML=nb.innerHTML=ar;pb.setAttribute('aria-label','Назад');nb.setAttribute('aria-label','Вперёд');nav.appendChild(pb);nav.appendChild(nb);
 if(home){var mq=matchMedia('(max-width:820px)');function place(){if(mq.matches)tr.parentNode.insertBefore(nav,tr.nextSibling);else home.appendChild(nav)}place();mq.addEventListener('change',place)}
 function step(d){var f=tr.querySelector('.rc,.nc,figure'),w=f?f.getBoundingClientRect().width+12:tr.clientWidth*.8;tr.scrollBy({left:d*Math.max(w,tr.clientWidth*.6),behavior:'smooth'})}
 pb.addEventListener('click',function(){step(-1)});nb.addEventListener('click',function(){step(1)});
 function ends(){var m=tr.scrollWidth-tr.clientWidth;pb.disabled=tr.scrollLeft<4;nb.disabled=tr.scrollLeft>m-4}
 tr.addEventListener('scroll',function(){fx();ends()},{passive:true});addEventListener('resize',function(){fx();ends()});fx();ends();
 var down=false,sx=0,sl=0,moved=false;
 tr.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=tr.scrollLeft});
 addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>4&&!moved){moved=true;tr.classList.add('drag')}if(moved)tr.scrollLeft=sl-dx});
 addEventListener('pointerup',function(){if(!down)return;down=false;tr._mv=moved;setTimeout(function(){tr.classList.remove('drag');tr._mv=false},0)});
 tr.addEventListener('dragstart',function(e){e.preventDefault()})}
track(D.getElementById('hlTrack'),D.getElementById('hlBar'));
/* «12» по высоте четырёх строк заголовка (мобильная) */
(function(){var n=D.querySelector('#halls .num'),h=D.querySelector('#halls .sec-h .h2');if(!n||!h)return;
 function cap(el){var cs=getComputedStyle(el),c=D.createElement('canvas').getContext('2d');c.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;var m=c.measureText(el===n?'12':'Д');return {a:m.actualBoundingBoxAscent,d:m.actualBoundingBoxDescent}}
 function fit(){n.style.fontSize='';n.style.marginTop='';h.style.marginTop='';if(innerWidth>820)return;
  var hs=getComputedStyle(h),fs=parseFloat(hs.fontSize),lh=parseFloat(hs.lineHeight)||fs*1.1,k=cap(h),c=D.createElement('canvas').getContext('2d');c.font=hs.fontWeight+' '+fs+'px '+hs.fontFamily;var fm=c.measureText('Д');
  var asc=fm.fontBoundingBoxAscent||fs*.8,desc=fm.fontBoundingBoxDescent||fs*.2,base=(lh-(asc+desc))/2+asc; // базовая линия в строке
  var lines=Math.round(h.getBoundingClientRect().height/lh),top=base-k.a,bot=(lines-1)*lh+base,H=bot-top;
  var ns=getComputedStyle(n),nf=parseFloat(ns.fontSize),r=cap(n).a/nf;var F=H/r;n.style.fontSize=F.toFixed(1)+'px';
  var nl=parseFloat(getComputedStyle(n).lineHeight),c2=D.createElement('canvas').getContext('2d');c2.font=ns.fontWeight+' '+F+'px '+ns.fontFamily;var m2=c2.measureText('12'),na=m2.fontBoundingBoxAscent||F*.8,nd=m2.fontBoundingBoxDescent||F*.2,nbase=(nl-(na+nd))/2+na,ntop=nbase-m2.actualBoundingBoxAscent;
  n.style.marginTop=(top-ntop).toFixed(1)+'px'}
 fit();if(D.fonts&&D.fonts.ready)D.fonts.ready.then(fit);addEventListener('resize',fit)})();

track(D.getElementById('stripTrack'),D.getElementById('stripBar'));

track(D.getElementById('pgG'),D.getElementById('pgBar'));track(D.getElementById('ncG'),D.getElementById('ncBar'));

/* схема */
(function(){var halls=$$('.plan-map [data-n]'),bs=$$('.plan-list button'),t=D.getElementById('planTitle'),dsc=D.getElementById('planDesc');
 function sel(n){halls.forEach(function(h){h.classList.toggle('on',h.getAttribute('data-n')==n)});bs.forEach(function(b){b.classList.toggle('on',b.getAttribute('data-n')==n)});
  var b=bs.filter(function(x){return x.getAttribute('data-n')==n})[0];if(!b)return;t.textContent=b.getAttribute('data-title');dsc.textContent=b.getAttribute('data-desc')}
 halls.forEach(function(h){h.addEventListener('mouseenter',function(){sel(h.getAttribute('data-n'))});h.addEventListener('click',function(){sel(h.getAttribute('data-n'))})});
 bs.forEach(function(b){b.addEventListener('mouseenter',function(){sel(b.getAttribute('data-n'))});b.addEventListener('click',function(){sel(b.getAttribute('data-n'))})});
 sel('13')})();

/* параллакс */
var pxs=$$('.px').map(function(p){return {el:p,img:p.querySelector('img'),z:1.12,on:false}});
var pio=new IntersectionObserver(function(es){es.forEach(function(e){e.target._px.on=e.isIntersecting})},{rootMargin:'80px 0px'});
pxs.forEach(function(p){p.el._px=p;pio.observe(p.el)});
function parFx(){if(calm)return;var vh=innerHeight;pxs.forEach(function(p){if(!p.on)return;var r=p.el.getBoundingClientRect(),c=(r.top+r.height/2-vh/2)/vh;p.img.style.transform='translate3d(0,'+(c*-5).toFixed(2)+'%,0) scale('+p.z+')'})}
/* видео-блок: лёгкое приближение при прокрутке */
var vs=D.getElementById('film');
function vidFx(){if(calm)return;var r=vs.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;var p=clamp((vh-r.top)/(vh+r.height),0,1);vs.querySelector('.ph').style.transform='scale('+(1.14-0.14*p).toFixed(4)+')'}

