
var tk=false;
function onScroll(){if(tk)return;tk=true;requestAnimationFrame(function(){parFx();tk=false})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
})();
