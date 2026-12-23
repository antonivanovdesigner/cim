
var tk=false;
var acs=$$('.faq .ac');
function acFx(){if(!acs.length)return;var vh=innerHeight,f=acs[0].parentNode.getBoundingClientRect();if(f.bottom<0||f.top>vh)return;var best=null,bd=1e9;acs.forEach(function(a){var r=a.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-vh*.5);if(d<bd){bd=d;best=a}});acs.forEach(function(a){a.classList.toggle('on',a===best)})}

function onScroll(){if(tk)return;tk=true;requestAnimationFrame(function(){parFx();stackFx();acFx();tk=false})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',function(){measure();onScroll()});measure();onScroll();
})();
