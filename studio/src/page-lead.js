(function(){
var D=document;
var NOTE='Вы можете написать на почту <a href="mailto:info@artcentre.moscow">info@artcentre.moscow</a>, позвонить по телефону <a href="tel:+74959899561">+7 (495) 989-95-61</a> в&nbsp;рабочие&nbsp;часы <span style="white-space:nowrap">(пн-сб&nbsp;с&nbsp;12:00&nbsp;до&nbsp;18:00)</span> или заполнить форму ниже';
var WHO=['От компании','От агентства','Как частное лицо'];
var GOALS=['Проекты в сфере искусства','Музейные пространства','Виртуальные пространства','Театрализованные аукционы','Наполнение музеев и галерей','Фестивали','Другое'];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
window.CIMLead=function(o){
 var m=D.querySelector(o.mount);if(!m||m.__cf)return;m.__cf=1;
 var u='cf'+Math.random().toString(36).slice(2,6);
 function grp(k,title,list,col){return '<fieldset class="cf-g" data-k="'+k+'"><legend>'+title+'</legend><div class="cf-opts'+(col?' cf-col':'')+'">'+list.map(function(t){return '<label class="cf-o"><input type="radio" name="'+u+k+'" value="'+esc(t)+'"><span>'+esc(t)+'</span></label>'}).join('')+'</div></fieldset>'}
 m.innerHTML='<div class="cf"><p class="cf-note">'+NOTE+'</p><form class="cf-f" novalidate>'
  +'<div class="cf-fld" data-k="name"><input id="'+u+'n" type="text" placeholder=" " autocomplete="name"><label for="'+u+'n">Имя</label></div>'
  +'<div class="cf-fld" data-k="contact"><input id="'+u+'c" type="text" placeholder=" " autocomplete="tel" inputmode="text"><label for="'+u+'c">Телефон / MAX / Telegram</label></div>'
  +grp('who','Вы обращаетесь от себя или от организации?',WHO)
  +(o.goal?'<div class="cf-fld cf-sel" data-k="goal"><select id="'+u+'g" required aria-label="Направление проекта"><option value="" disabled selected>Направление проекта</option>'+GOALS.map(function(t){return '<option value="'+esc(t)+'">'+esc(t)+'</option>'}).join('')+'</select></div>':'')
  +(o.details?'<div class="cf-fld cf-ta" data-k="details"><textarea id="'+u+'d" rows="2" placeholder="Расскажите про задачу: что за проект, сроки, пожелания" aria-label="Расскажите про задачу: что за проект, сроки, пожелания"></textarea></div>':'')
  +'<label class="cf-ok" data-k="ok"><input type="checkbox"><span>Я даю согласие на обработку персональных данных в соответствии с политикой конфиденциальности</span></label>'
  +'<button class="cf-btn" type="submit">'+(o.btn||'Отправить запрос')+'</button><p class="cf-err" aria-live="polite"></p></form></div>';
 var root=m.firstChild,f=root.querySelector('form'),err=f.querySelector('.cf-err');
 function el(k){return f.querySelector('[data-k="'+k+'"]')}
 function val(k){var e=el(k);if(!e)return null;if(k==='goal')return e.querySelector('select').value;if(k==='who'){var c=e.querySelector('input:checked');return c?c.value:''}if(k==='ok')return e.querySelector('input').checked;return e.querySelector('input,textarea').value.trim()}
 f.addEventListener('input',function(e){var p=e.target.closest('[data-k]');if(p){p.classList.remove('cf-bad')}});
 f.addEventListener('change',function(e){var p=e.target.closest('[data-k]');if(p){p.classList.remove('cf-bad')}});
 function check(){var bad=[],msg={name:'Укажите, как к вам обращаться',contact:'Оставьте телефон, MAX или Telegram',who:'Выберите, от кого вы обращаетесь',goal:'Выберите направление проекта',details:'Расскажите коротко о задаче',ok:'Нужно согласие на обработку данных'};
  ['name','contact','who','goal','details','ok'].forEach(function(k){var v=val(k);if(v===null)return;var good=k==='name'?v.length>1:k==='contact'?v.length>4:k==='ok'?v:k==='details'?v.length>2:!!v;el(k).classList.toggle('cf-bad',!good);if(!good)bad.push(k)});
  err.textContent=bad.length?(bad.length>1?'Заполните все поля, они обязательные':msg[bad[0]]):'';
  if(bad.length){var t=el(bad[0]);var i=t.querySelector('input,textarea');if(i&&i.type!=='radio')i.focus();else t.scrollIntoView({block:'center',behavior:'smooth'})}
  return !bad.length}
 function data(){return {name:val('name'),contact:val('contact'),who:val('who'),goal:val('goal'),details:val('details')}}
 function say(t){err.textContent=t}
 function finish(ok,txt){root.classList.remove('cf-busy');
  if(ok){root.innerHTML='<p class="cf-done">'+o.done+'</p>'}
  else{err.innerHTML=(txt?esc(txt)+'. ':'')+'Не получилось отправить заявку. Напишите на <a href="mailto:info@artcentre.moscow" style="color:inherit">info@artcentre.moscow</a> или позвоните <a href="tel:+74959899561" style="color:inherit;white-space:nowrap">+7 (495) 989-95-61</a>'}}
 function mailto(d){var b=['Имя: '+d.name,'Контакт: '+d.contact,'От кого: '+d.who];if(d.goal)b.push('Цель обращения: '+d.goal);if(d.details)b.push('Подробнее: '+d.details);
  location.href='mailto:info@artcentre.moscow?subject='+encodeURIComponent(o.subject)+'&body='+encodeURIComponent(b.join('\n'));finish(true)}
 f.addEventListener('submit',function(e){e.preventDefault();if(root.classList.contains('cf-busy')||!check())return;
  var d=data(),r=o.rec&&D.querySelector(o.rec),t=r&&r.querySelector('form');
  if(!t)return mailto(d);
  function put(k,v){var i=t.querySelector('[name="'+k+'"]');if(!i)return false;i.removeAttribute('data-tilda-rule');i.removeAttribute('data-tilda-req');i.removeAttribute('aria-required');i.removeAttribute('data-tilda-mask');i.value=v;return true}
  [].slice.call(t.querySelectorAll('[data-cf-x]')).forEach(function(x){x.remove()});
  function x(k,v){var i=D.createElement('input');i.type='hidden';i.name=k;i.value=v;i.setAttribute('data-cf-x','1');t.appendChild(i)}
  put(o.nameKey||'Name',d.name);put(o.contactKey||'Phone',d.contact);put('Email','');
  var tx=['Кто обращается: '+d.who];if(d.goal)tx.push('Направление: '+d.goal);if(d.details)tx.push('О задаче: '+d.details);tx.push('Контакт: '+d.contact);put('Textarea',tx.join('\n'));
  if(o.whoKey)put(o.whoKey,d.who);
  function sv(k,v){var i=t.querySelector('[name="'+k+'"]');if(i)i.value=v;else x(k,v)}sv('Кто_обращается',d.who);if(d.goal)sv('Цель_обращения',d.goal);if(d.details)sv('Подробнее_о_запросе',d.details);sv('Страница',o.page);
  root.classList.add('cf-busy');say('Отправляем…');
  var done=false,t0=Date.now(),rec=t.closest('.t-rec')||t;
  function fin(ok,txt){if(done)return;done=true;finish(ok,txt)}
  function shown(el){return el&&getComputedStyle(el).display!=='none'&&el.textContent.trim()}
  t.addEventListener('tildaform:aftersuccess',function(){fin(true)},{once:true});
  (function poll(){if(done)return;if(shown(rec.querySelector('.js-successbox')))return fin(true);var er=rec.querySelector('.js-errorbox-all');if(shown(er))return fin(false,er.textContent.trim().replace(/\s+/g,' '));if(Date.now()-t0>15000)return fin(false);setTimeout(poll,250)})();
  var b=t.querySelector('[type=submit],.t-submit,button');if(b)b.click();else if(t.requestSubmit)t.requestSubmit();
 });
};
})();
CIMLead({mount:"#cfMount",rec:'.t-rec[data-record-type="702"]',goal:1,details:1,btn:"Заказать проект",page:"/studio",subject:"Заявка для М-Студии",done:"Благодарим за обращение. Мы получили вашу заявку, персональный менеджер свяжется с вами"});
/* кнопки «Обсудить проект» на карточках выбирают направление в форме */
(function(){var sel=document.querySelector('#cfMount select');if(!sel)return;[].slice.call(document.querySelectorAll('.dc .more')).forEach(function(a){a.addEventListener('click',function(){var v=a.closest('.dc').getAttribute('data-dir');sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}))})})})();
