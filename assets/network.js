/* Animated polymer-network background: drifting nodes linked like chains. */
(function(){
  document.querySelectorAll('[data-network]').forEach(init);
  function init(host){
  var cv=document.createElement('canvas'); cv.setAttribute('aria-hidden','true'); host.appendChild(cv);
  var ctx=cv.getContext('2d'), dpr=Math.min(window.devicePixelRatio||1,2), W=0,H=0, nodes=[], run=true, raf=0;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mouse={x:-9999,y:-9999};
  var LINK=0;
  function rnd(a,b){return a+Math.random()*(b-a)}
  function build(){
    W=host.clientWidth; H=host.clientHeight; cv.width=W*dpr; cv.height=H*dpr; cv.style.width=W+'px'; cv.style.height=H+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    LINK=W<700?135:Math.max(120,Math.min(190,W/7));
    var n=Math.round(Math.min(110,Math.max(+(host.dataset.min||60),W*H/16000)));
    nodes=[];
    for(var i=0;i<n;i++){
      var t=Math.random(), kind=t<.16?'blue':t<.5?'ring':'dot';
      nodes.push({x:rnd(0,W),y:rnd(0,H),vx:rnd(-.18,.18),vy:rnd(-.18,.18),
        r:kind==='ring'?rnd(4,9):kind==='blue'?rnd(3,5):rnd(2,4.5)*(Math.random()<.12?2.2:1),kind:kind,z:rnd(.35,1)});
    }
  }
  function frame(){
    ctx.clearRect(0,0,W,H);
    var i,j,a,b,dx,dy,d;
    for(i=0;i<nodes.length;i++){
      a=nodes[i];
      if(!still){a.x+=a.vx*a.z; a.y+=a.vy*a.z;
        if(a.x<-20)a.x=W+20; if(a.x>W+20)a.x=-20; if(a.y<-20)a.y=H+20; if(a.y>H+20)a.y=-20;}
    }
    ctx.lineWidth=1;
    for(i=0;i<nodes.length;i++){a=nodes[i];
      for(j=i+1;j<nodes.length;j++){b=nodes[j]; dx=a.x-b.x; dy=a.y-b.y; d=dx*dx+dy*dy;
        if(d<LINK*LINK){var al=(1-Math.sqrt(d)/LINK)*.5*Math.min(a.z,b.z);
          ctx.strokeStyle=(a.kind==='blue'||b.kind==='blue')?'rgba(80,160,255,'+al+')':'rgba(200,210,225,'+al*.8+')';
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();}}
      dx=a.x-mouse.x; dy=a.y-mouse.y; d=Math.sqrt(dx*dx+dy*dy);
      if(d<LINK*1.3){ctx.strokeStyle='rgba(31,143,255,'+(1-d/(LINK*1.3))*.6+')'; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(mouse.x,mouse.y); ctx.stroke();}
    }
    for(i=0;i<nodes.length;i++){a=nodes[i];
      ctx.beginPath(); ctx.arc(a.x,a.y,a.r,0,Math.PI*2);
      if(a.kind==='ring'){ctx.strokeStyle='rgba(190,200,215,'+(.35+.5*a.z)+')'; ctx.lineWidth=1.6; ctx.stroke(); ctx.lineWidth=1;}
      else if(a.kind==='blue'){ctx.shadowColor='rgba(31,143,255,.9)'; ctx.shadowBlur=14; ctx.fillStyle='rgba(31,143,255,'+(.55+.45*a.z)+')'; ctx.fill(); ctx.shadowBlur=0;}
      else {ctx.fillStyle='rgba(235,240,248,'+(.3+.6*a.z)+')'; ctx.fill();}
    }
    if(run&&!still) raf=requestAnimationFrame(frame);
  }
  function start(){if(!raf&&!still){run=true; raf=requestAnimationFrame(frame);}}
  function stop(){run=false; cancelAnimationFrame(raf); raf=0;}
  build(); frame();
  var rt; window.addEventListener('resize',function(){clearTimeout(rt); rt=setTimeout(function(){build(); if(still) frame();},150)});
  host.parentElement.addEventListener('pointermove',function(e){var r=host.getBoundingClientRect(); mouse.x=e.clientX-r.left; mouse.y=e.clientY-r.top});
  host.parentElement.addEventListener('pointerleave',function(){mouse.x=mouse.y=-9999});
  if('IntersectionObserver' in window) new IntersectionObserver(function(es){es[0].isIntersecting?start():stop()}).observe(host);
  document.addEventListener('visibilitychange',function(){document.hidden?stop():start()});
}
})();
