
var tk=false;
function onScroll(){if(tk)return;tk=true;requestAnimationFrame(function(){parFx();stackFx();tk=false})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',function(){measure();onScroll()});measure();onScroll();
})();
