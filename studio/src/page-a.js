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
 new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!v)make();v.play().catch(function(){})}else if(v)v.pause()})},{rootMargin:'200px 0px'}).observe(p.closest('.im,figure,.vid-m')||sec)});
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
track(D.getElementById('dirTrack'),D.getElementById('dirBar'),D.querySelector('#directions .sec-h'));

/* логотипы: бегущая строка без шва */
(function(){var r=D.querySelector('.lg-r');if(!r)return;[].slice.call(r.children).forEach(function(im){var c=im.cloneNode(true);c.alt='';c.setAttribute('aria-hidden','true');r.appendChild(c)})})();

/* направление в заявке: чипы и кнопки «Обсудить проект» на карточках */
var chips=$$('#request .chip');
function pick(v){chips.forEach(function(c){var on=c.getAttribute('data-v')===v&&!c.classList.contains('on');c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)})}
chips.forEach(function(c){c.setAttribute('aria-pressed','false');c.addEventListener('click',function(){pick(c.getAttribute('data-v'))})});
$$('.dc .more').forEach(function(a){a.addEventListener('click',function(){var v=a.closest('.dc').getAttribute('data-dir');chips.forEach(function(c){c.classList.remove('on')});pick(v)})});

/* заявка: на Тильде данные уходят через исходную форму страницы («Заявка для M-СТУДИИ», её получатели), в прототипе — письмом */
(function(){var f=D.getElementById('rqForm'),msg=D.getElementById('rqMsg');if(!f)return;var msg0=msg.innerHTML;
 var co=f.elements.company,nm=f.elements.name,ph=f.elements.phone,em=f.elements.email;
 function tf(){return [].slice.call(D.querySelectorAll('form')).filter(function(x){return x!==f&&x.querySelector('[name=Name]')&&x.querySelector('[name=Email]')})[0]}
 function say(t,c){msg.className='fine '+(c||'');msg.innerHTML=t}
 function shown(el){return el&&getComputedStyle(el).display!=='none'&&el.textContent.trim()}
 [nm,ph,em].forEach(function(i){i.addEventListener('input',function(){i.classList.remove('bad')})});
 f.addEventListener('submit',function(e){e.preventDefault();
  var d=ph.value.replace(/\D/g,''),okN=nm.value.trim().length>1,okP=d.length>=10,okE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim());
  nm.classList.toggle('bad',!okN);ph.classList.toggle('bad',!okP);em.classList.toggle('bad',!okE);
  if(!okN||!okP||!okE){say(!okN?'Укажите, как к&nbsp;вам обращаться':!okP?'Укажите телефон полностью, вместе с&nbsp;кодом':'Проверьте адрес почты','err');(!okN?nm:!okP?ph:em).focus();return}
  var on=D.querySelector('#request .chip.on'),dir=on?on.getAttribute('data-v'):'';
  var org=co.value.trim()+(dir?(co.value.trim()?'. ':'')+'Направление: '+dir:'');
  var t=tf();
  if(!t){location.href='mailto:info@artcentre.moscow?subject='+encodeURIComponent('Заявка для М-Студии')+'&body='+encodeURIComponent('Компания: '+co.value.trim()+(dir?'\nНаправление: '+dir:'')+'\nИмя: '+nm.value.trim()+'\nТелефон: '+ph.value.trim()+'\nПочта: '+em.value.trim());say(msg0);return}
  function put(sel,v){var i=t.querySelector(sel);if(!i)return;i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}
  // телефон: поле с маской «(000) 000-00-00» без +7, плюс скрытое Phone целиком
  var loc=d.length===11&&/^[78]/.test(d)?d.slice(1):d;
  put('[name=Textarea]',org);put('[name=Name]',nm.value.trim());put('[name=Email]',em.value.trim());
  put('[name="tildaspec-phone-part[]"]',loc);put('input[name=Phone]','+7 '+loc);
  var cb=t.querySelector('[name=Checkbox]');if(cb&&!cb.checked){cb.checked=true;cb.dispatchEvent(new Event('change',{bubbles:true}))}
  f.classList.add('busy');say('Отправляем…');
  var done=false,t0=Date.now(),rec=t.closest('.t-rec')||t;
  function fin(ok,txt){if(done)return;done=true;f.classList.remove('busy');
   if(ok){f.reset();chips.forEach(function(c){c.classList.remove('on')});say('Спасибо! Персональный менеджер свяжется с&nbsp;вами в&nbsp;ближайшее время','ok')}
   else say((txt?txt+'. ':'')+'Не&nbsp;получилось отправить заявку. Напишите нам на&nbsp;<a href="mailto:info@artcentre.moscow">info@artcentre.moscow</a> или позвоните: <a href="tel:+74959899561">+7&nbsp;(495)&nbsp;989&nbsp;95&nbsp;61</a>','err')}
  t.addEventListener('tildaform:aftersuccess',function(){fin(true)},{once:true});
  (function poll(){if(done)return;
   if(shown(rec.querySelector('.js-successbox')))return fin(true);
   var er=rec.querySelector('.js-errorbox-all');if(shown(er))return fin(false,er.textContent.trim().replace(/\s+/g,' '));
   if(Date.now()-t0>15000)return fin(false);setTimeout(poll,250)})();
  var b=t.querySelector('[type=submit],.t-submit');if(b)b.click();else if(t.requestSubmit)t.requestSubmit();
 });
})();

/* форма на экране: прячем нижнюю кнопку «Заказать проект» */
(function(){var r=D.getElementById('request');if(!r)return;new IntersectionObserver(function(es){D.documentElement.classList.toggle('rq-in',es[0].isIntersecting)},{threshold:.15}).observe(r)})();

/* параллакс */
var pxs=$$('.px').map(function(p){return {el:p,img:p.querySelector('img'),z:1.12,on:false}});
var pio=new IntersectionObserver(function(es){es.forEach(function(e){e.target._px.on=e.isIntersecting})},{rootMargin:'80px 0px'});
pxs.forEach(function(p){p.el._px=p;pio.observe(p.el)});
function parFx(){if(calm)return;var vh=innerHeight;pxs.forEach(function(p){if(!p.on)return;var r=p.el.getBoundingClientRect(),c=(r.top+r.height/2-vh/2)/vh;p.img.style.transform='translate3d(0,'+(c*-5).toFixed(2)+'%,0) scale('+p.z+')'})}
/* видео-блок: лёгкое приближение при прокрутке */
var vs=D.getElementById('film');
function vidFx(){if(calm||!vs)return;var r=vs.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;var p=clamp((vh-r.top)/(vh+r.height),0,1);vs.querySelector('.ph').style.transform='scale('+(1.14-0.14*p).toFixed(4)+')'}

