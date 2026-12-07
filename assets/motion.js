(function(){
var R=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
// split big headlines into masked lines (by words, regrouped per rendered line)
function split(h){
  var words=h.textContent.trim().split(/\s+/);h.innerHTML=words.map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');
  var lines=[],top=null;[].forEach.call(h.querySelectorAll('.w'),function(s){if(s.offsetTop!==top){lines.push([]);top=s.offsetTop}lines[lines.length-1].push(s.textContent)});
  h.innerHTML=lines.map(function(l,i){return '<span class="ln"><span style="--d:'+(i*.09)+'s">'+l.join(' ')+'</span></span>'}).join('');
}
document.querySelectorAll('.d1,.d2').forEach(function(h){if(!h.querySelector('sup,img,br'))split(h)});
// tag reveal targets with stagger
var sel='.lbl,.d1,.d2,main p,.trio>div,.card,.ev,.panel,.tlink,.btn,form,.ctl,.ft .wrap>div';
document.querySelectorAll(sel).forEach(function(el){
  if(el.closest('.rv'))return;
  el.classList.add('rv');
  var sib=el.parentElement?[].indexOf.call(el.parentElement.children,el):0;
  if(el.matches('.card,.trio>div,.ev,.ft .wrap>div'))el.style.setProperty('--d',(Math.min(sib,5)*.08)+'s');
});
document.querySelectorAll('main img:not(.ph)').forEach(function(i){if(!i.closest('.card'))i.classList.add('rvimg')});
var bf=document.querySelector('.big-foot');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
document.querySelectorAll('.rv,.rvimg').forEach(function(el){io.observe(el)});
if(bf)io.observe(bf);
// hide header on scroll down, show on up
var hd=document.querySelector('.hd'),ly=0;
addEventListener('scroll',function(){var y=scrollY;if(hd&&!document.querySelector('.nav.open'))hd.classList.toggle('hide',y>ly&&y>120);ly=y},{passive:true});
// page transition: dot-matrix wipe (fallback when View Transitions unsupported)
if(R||document.startViewTransition&&CSS.supports('selector(::view-transition)')&&'onpagereveal' in window)return;
var pt=document.createElement('div');pt.className='pt';pt.innerHTML='<i></i>';document.body.appendChild(pt);
document.addEventListener('click',function(e){
  var a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
  var u=new URL(a.href,location);if(u.origin!==location.origin||u.pathname===location.pathname||a.hasAttribute('download')||/\.(pdf|webp|jpg|png)$/i.test(u.pathname))return;
  e.preventDefault();pt.classList.add('on');setTimeout(function(){location.href=a.href},320);
});
addEventListener('pageshow',function(){pt.classList.remove('on')});
})();
