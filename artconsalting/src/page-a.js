(function(){
var D=document,W=window;D.documentElement.classList.add('js');
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function $$(s,r){return [].slice.call((r||D).querySelectorAll(s))}
// в прототипе ссылки ведут на живой сайт
if(!/artcentre|tilda\.ws/.test(location.hostname)){$$('main a[href^="/"],footer a[href^="/"]').forEach(function(a){a.href='https://artcentre.online'+a.getAttribute('href');a.target='_blank';a.rel='noopener'})}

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
$$('.ph[data-video]').forEach(function(p){if(calm)return;var sec=p.closest('section'),v=null;
 function make(){v=D.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.autoplay=true;v.preload='auto';
  v.addEventListener('playing',function(){sec.classList.add('live')});v.addEventListener('error',function(){v.remove()});v.src=p.getAttribute('data-video');p.appendChild(v)}
 new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!v)make();v.play().catch(function(){})}else if(v)v.pause()})},{rootMargin:'200px 0px'}).observe(sec)});

