/* оглавление: подсветка текущего раздела */
(function(){var L=$$('.pv-toc a'),S=L.map(function(a){return D.querySelector(a.getAttribute('href'))});if(!L.length||!('IntersectionObserver' in W))return;
 var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=S.indexOf(e.target);L.forEach(function(a,j){a.classList.toggle('on',j===i)})}})},{rootMargin:'-20% 0px -70% 0px'});S.forEach(function(s){if(s)io2.observe(s)})})();
})();
