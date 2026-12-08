
/* логотипы: бегущая строка без шва */
(function(){var r=D.querySelector('.lg-r');if(!r)return;[].slice.call(r.children).forEach(function(im){var c=im.cloneNode(true);c.alt='';c.setAttribute('aria-hidden','true');r.appendChild(c)})})();

/* окно с фильмом */
var vm=D.getElementById('vm'),vmF=D.getElementById('vmF'),fb=D.getElementById('filmBtn');
function openVm(){vmF.innerHTML='<iframe src="'+fb.getAttribute('data-embed')+'?autoplay=1" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen title="Фильм"></iframe>';vm.classList.add('open');vm.setAttribute('aria-hidden','false');D.documentElement.classList.add('vm-lock');setTimeout(function(){vm.querySelector('.vm-x').focus({preventScroll:true})},50)}
function closeVm(){vm.classList.remove('open');vm.setAttribute('aria-hidden','true');D.documentElement.classList.remove('vm-lock');setTimeout(function(){vmF.innerHTML=''},400);fb.focus({preventScroll:true})}
fb.addEventListener('click',openVm);
$$('[data-close]',vm).forEach(function(b){b.addEventListener('click',closeVm)});
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&vm.classList.contains('open'))closeVm()});

/* заявка: на Тильде данные уходят через исходную форму страницы (её получатели и CRM), в прототипе — письмом */
(function(){var f=D.getElementById('rqForm'),msg=D.getElementById('rqMsg');if(!f)return;var msg0=msg.innerHTML;
 var nm=f.elements.name,ph=f.elements.phone;
 function tf(){return [].slice.call(D.querySelectorAll('form')).filter(function(x){return x!==f&&x.querySelector('input[name=Phone],input[name=phone]')})[0]}
 function say(t,c){msg.className='fine '+(c||'');msg.innerHTML=t}
 function shown(el){return el&&getComputedStyle(el).display!=='none'&&el.textContent.trim()}
 [nm,ph].forEach(function(i){i.addEventListener('input',function(){i.classList.remove('bad')})});
 f.addEventListener('submit',function(e){e.preventDefault();
  var okN=nm.value.trim().length>1,okP=ph.value.replace(/\D/g,'').length>=10;nm.classList.toggle('bad',!okN);ph.classList.toggle('bad',!okP);
  if(!okN||!okP){say(!okN?'Укажите, как к&nbsp;вам обращаться':'Укажите телефон полностью, вместе с&nbsp;кодом','err');(okN?ph:nm).focus();return}
  var t=tf();
  if(!t){location.href='mailto:info@artcentre.moscow?subject='+encodeURIComponent('Заявка: арт-консалтинг')+'&body='+encodeURIComponent('Имя: '+nm.value.trim()+'\nТелефон: '+ph.value.trim());say(msg0);return}
  function put(n,v){var i=t.querySelector('input[name='+n+']')||t.querySelector('input[name='+n.toLowerCase()+']');if(!i)return;i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}
  put('Name',nm.value.trim());put('Phone',ph.value.trim());
  f.classList.add('busy');say('Отправляем…');
  var done=false,t0=Date.now(),rec=t.closest('.t-rec')||t;
  function fin(ok,txt){if(done)return;done=true;f.classList.remove('busy');
   if(ok){f.reset();say('Спасибо! Персональный менеджер свяжется с&nbsp;вами в&nbsp;ближайшее время.','ok')}
   else say((txt?txt+'. ':'')+'Не&nbsp;получилось отправить заявку. Позвоните нам: <a href="tel:+74959899561">+7&nbsp;(495)&nbsp;989&nbsp;95&nbsp;61</a>','err')}
  t.addEventListener('tildaform:aftersuccess',function(){fin(true)},{once:true});
  (function poll(){if(done)return;
   if(shown(rec.querySelector('.js-successbox')))return fin(true);
   var er=rec.querySelector('.js-errorbox-all');if(shown(er))return fin(false,er.textContent.trim().replace(/\s+/g,' '));
   if(Date.now()-t0>15000)return fin(false);setTimeout(poll,250)})();
  var b=t.querySelector('[type=submit],.t-submit,button');if(b)b.click();else if(t.requestSubmit)t.requestSubmit();
 });
})();

/* параллакс */
var pxs=$$('.px').map(function(p){return {el:p,img:p.querySelector('img'),z:1.12,on:false}});
var pio=new IntersectionObserver(function(es){es.forEach(function(e){e.target._px.on=e.isIntersecting})},{rootMargin:'80px 0px'});
pxs.forEach(function(p){p.el._px=p;pio.observe(p.el)});
function parFx(){if(calm)return;var vh=innerHeight;pxs.forEach(function(p){if(!p.on)return;var r=p.el.getBoundingClientRect(),c=(r.top+r.height/2-vh/2)/vh;p.img.style.transform='translate3d(0,'+(c*-5).toFixed(2)+'%,0) scale('+p.z+')'})}
/* видео-блок: лёгкое приближение при прокрутке */
var vs=D.getElementById('film');
function vidFx(){if(calm||!vs)return;var r=vs.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;var p=clamp((vh-r.top)/(vh+r.height),0,1);vs.querySelector('.ph').style.transform='scale('+(1.12-0.12*p).toFixed(4)+')'}

