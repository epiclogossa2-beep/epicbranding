
(function(){
 var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,
     hd=document.querySelector('header'),up=document.querySelector('.up'),
     menu=document.querySelector('.menu'),links=document.getElementById('links'),raf;
 document.getElementById('yr').textContent=new Date().getFullYear();
 function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
 function go(y){
  cancelAnimationFrame(raf);
  if(rm){scrollTo(0,y);return}
  var s=scrollY,d=y-s,t0=performance.now(),dur=Math.min(1400,500+Math.abs(d)*.35);
  function step(n){var p=Math.min((n-t0)/dur,1);scrollTo(0,s+d*ease(p));if(p<1)raf=requestAnimationFrame(step)}
  raf=requestAnimationFrame(step);
 }
 ['wheel','touchstart','keydown'].forEach(function(e){addEventListener(e,function(){cancelAnimationFrame(raf)},{passive:true})});
 document.addEventListener('click',function(e){
  var a=e.target.closest('a[href*="#"],a[href="index.html"]');if(!a)return;
  var u=new URL(a.href,location.href),nm=function(p){return p.replace(/index\.html$/,'')};
  if(u.origin!==location.origin||nm(u.pathname)!==nm(location.pathname))return;
  var id=u.hash||'#top',el=id==='#top'?document.body:document.querySelector(id);if(!el)return;
  e.preventDefault();
  var y=id==='#top'?0:el.getBoundingClientRect().top+scrollY-96;
  go(y);history.replaceState(null,'',id);
  links.classList.remove('open');menu.setAttribute('aria-expanded','false');
 });
 menu.addEventListener('click',function(){var o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
 up.addEventListener('click',function(){go(0)});
 function onScroll(){
  var h=document.documentElement.scrollHeight-innerHeight,p=h>0?scrollY/h:0;
  hd.classList.toggle('scrolled',scrollY>20);
  up.classList.toggle('show',scrollY>500);
  up.style.setProperty('--p',(p*100).toFixed(1)+'%');
 }
 addEventListener('scroll',onScroll,{passive:true});onScroll();
})();
