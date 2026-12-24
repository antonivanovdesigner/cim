
/* концерты: плашки наезжают друг на друга, как на главной */
var cards=$$('.stc').map(function(el){return {el:el,ct:el.querySelector('.ct'),bar:el.querySelector('.bar i'),sh:el.querySelector('.shade'),v:''}});
function stackFx(){if(calm||!cards.length)return;var vh=innerHeight,rs=cards.map(function(c){return c.el.getBoundingClientRect()});
 if(rs[0].top>vh+100||rs[rs.length-1].bottom<-100)return;
 cards.forEach(function(c,i){var st=parseFloat(c.el.dataset.st)||0,e=clamp((vh*.85-rs[i].top)/(vh*.85-st),0,1);e=1-Math.pow(1-e,3);
  var k=i<cards.length-1?clamp((rs[i].height-(rs[i+1].top-rs[i].top))/rs[i].height,0,1):0;
  var v=e.toFixed(2)+' '+k.toFixed(3);if(v===c.v)return;c.v=v;
  c.ct.style.opacity=clamp(e*1.6-.6-k,0,1).toFixed(2);c.ct.style.transform='translate3d(0,'+Math.round((1-e)*60)+'px,0)';
  c.bar.style.transform='scaleX('+clamp(k/(1-(parseFloat(c.el.dataset.bt)||0)/rs[i].height),0,1).toFixed(3)+')';c.sh.style.opacity=(k*.8).toFixed(2)})}
function stackTop(){cards.forEach(function(c){c.el.dataset.st=parseFloat(getComputedStyle(c.el).top)||0;c.el.dataset.bt=c.el.querySelector('.bar').offsetTop;c.v=''})}
stackTop();addEventListener('resize',function(){stackTop();onScroll()});
var csSec=D.getElementById('concerts');
function menuFx(){if(!csSec)return;var r=csSec.getBoundingClientRect();D.documentElement.classList.toggle('keepmenu',r.top<=90&&r.bottom>innerHeight)}
D.addEventListener('mousedown',function(e){if(e.target.closest&&e.target.closest('a.stc'))e.preventDefault()});

var tk=false;
function onScroll(){if(tk)return;tk=true;requestAnimationFrame(function(){parFx();vidFx();stackFx();menuFx();tk=false})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
})();
