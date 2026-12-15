(function(){
var d=document,root=d.documentElement,RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');
/* ---- branded loader: Home only, once per session, never simulated ---- */
function loader(){
  if(!d.body||!d.body.hasAttribute('data-loader')||RM)return;
  var seen=false;try{seen=sessionStorage.getItem('clscg-intro')==='1';sessionStorage.setItem('clscg-intro','1')}catch(e){}
  if(seen||d.readyState==='complete')return;
  var el=d.createElement('div');el.className='ld';el.setAttribute('aria-hidden','true');
  el.innerHTML='<div class="w">CL SCG</div><div class="m">Research. Analyze. Understand.</div><div class="bar"><i></i></div>';
  d.body.appendChild(el);
  var bar=el.querySelector('i'),total=0,done=0,imgs=[].slice.call(d.images||[]);
  function prog(){var p=total?done/total:0;bar.style.setProperty('--p',Math.max(.08,Math.min(1,p)).toFixed(2))}
  imgs.forEach(function(im){if(!im.complete){total++;im.addEventListener('load',function(){done++;prog()},{once:true});im.addEventListener('error',function(){done++;prog()},{once:true})}});prog();
  var closed=false;function close(){if(closed)return;closed=true;bar.style.setProperty('--p',1);setTimeout(function(){el.classList.add('out');setTimeout(function(){el.remove()},850)},160)}
  window.addEventListener('load',close,{once:true});setTimeout(close,2500);
}
/* ---- staggered reveals ---- */
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -4% 0px',threshold:0}):null;
function sweep(){var h=innerHeight;[].forEach.call(d.querySelectorAll('[data-r]:not(.in)'),function(el){var r=el.getBoundingClientRect();if(r.top<h*0.98&&r.bottom>0){el.classList.add('in');io&&io.unobserve(el)}})}
window.addEventListener('scroll',function(){requestAnimationFrame(sweep)},{passive:true});window.addEventListener('load',sweep);setTimeout(sweep,400);
function reveal(scope){[].forEach.call((scope||d).querySelectorAll('[data-r]:not(.obs)'),function(el){el.classList.add('obs');if(io&&!RM)io.observe(el);else el.classList.add('in')})}
/* ---- hero network (2D canvas, no WebGL) ---- */
function globe(){
  var cv=d.querySelector('canvas[data-globe]');if(!cv||cv.dataset.on)return;cv.dataset.on=1;
  var ctx=cv.getContext('2d');if(!ctx){cv.remove();return}
  var N=118,P=[],E=[],ga=Math.PI*(3-Math.sqrt(5)),seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  for(var i=0;i<N;i++){var y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),th=ga*i+rnd()*.5;var x=Math.cos(th)*r,z=Math.sin(th)*r;var l=Math.hypot(x,y,z);P.push([x/l,y/l,z/l,rnd()<.08])}
  for(i=0;i<N;i++){var ds=[];for(var j=0;j<N;j++)if(j!==i){var a=P[i],b=P[j];ds.push([(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2,j])}ds.sort(function(p,q){return p[0]-q[0]});for(var k=0;k<4;k++){var jj=ds[k][1];if(i<jj)E.push([i,jj])}}
  var W,H,dpr,mx=0,my=0,tx=0,ty=0,t0=performance.now(),vis=true,raf=0;
  function size(){var r=cv.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  function frame(now){
    var t=(now-t0)/1000;tx+=(mx-tx)*.06;ty+=(my-ty)*.06;
    var sc=(window.scrollY||0)/900,ay=(RM?0:t*.06)+tx*.6+sc*.8,ax=-.35+ty*.4;
    var ca=Math.cos(ay),sa=Math.sin(ay),cb=Math.cos(ax),sb=Math.sin(ax),R=Math.min(W,H)*.36,cx=W/2,cy=H*.46,f=2.6;
    var Q=P.map(function(p){var x=p[0]*ca+p[2]*sa,z=-p[0]*sa+p[2]*ca,y=p[1]*cb-z*sb;z=p[1]*sb+z*cb;var s=f/(f-z);return[cx+x*R*s,cy-y*R*s,z,p[3]]});
    ctx.clearRect(0,0,W,H);
    ctx.lineWidth=1;
    for(var e=0;e<E.length;e++){var A=Q[E[e][0]],B=Q[E[e][1]],zz=(A[2]+B[2])/2;ctx.strokeStyle='rgba(233,226,247,'+(.08+.5*((zz+1)/2)).toFixed(3)+')';ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.stroke()}
    for(i=0;i<Q.length;i++){var q=Q[i],al=.25+.75*((q[2]+1)/2);ctx.fillStyle=q[3]?'rgba(244,176,0,'+al.toFixed(3)+')':'rgba(255,255,255,'+al.toFixed(3)+')';ctx.beginPath();ctx.arc(q[0],q[1],(q[3]?3.2:1.6)*(.7+.5*(q[2]+1)/2),0,6.283);ctx.fill()}
    if(!RM&&vis)raf=requestAnimationFrame(frame);
  }
  size();window.addEventListener('resize',function(){size();if(RM)frame(performance.now())});
  cv.parentNode.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5});
  cv.parentNode.addEventListener('pointerleave',function(){mx=0;my=0});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!RM){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}}).observe(cv);
  frame(performance.now());
}
/* ---- keyword filters (services, policies, faq) ---- */
d.addEventListener('input',function(e){
  var f=e.target.closest&&e.target.closest('[data-filter]');if(!f)return;
  var q=f.value.trim().toLowerCase(),scope=d.querySelector(f.dataset.filter),n=0;if(!scope)return;
  [].forEach.call(scope.querySelectorAll('[data-k]'),function(it){var hit=!q||it.dataset.k.indexOf(q)>-1||it.textContent.toLowerCase().indexOf(q)>-1;it.hidden=!hit;if(hit)n++;if(q&&hit&&it.tagName==='DETAILS')it.open=true});
  [].forEach.call(scope.querySelectorAll('[data-group]'),function(g){var any=g.querySelector('[data-k]:not([hidden])');g.hidden=!any;if(q&&any)g.open=true});
  [].forEach.call(scope.querySelectorAll('.fband'),function(g){g.hidden=!g.querySelector('[data-group]:not([hidden])')});
  var c=f.dataset.count&&d.querySelector(f.dataset.count);if(c)c.textContent=q?(n+' match'+(n===1?'':'es')+' for “'+f.value.trim()+'”'):'';
});
/* ---- copy with confirmation ---- */
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-copy]');if(!b)return;var v=b.dataset.copy,done=function(){var o=b.innerHTML;b.classList.add('ok');b.textContent='Copied';setTimeout(function(){b.innerHTML=o;b.classList.remove('ok')},1600)};try{navigator.clipboard.writeText(v).then(done,done)}catch(x){done()}});
/* ---- tabs (portal views, policy reader) ---- */
d.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-tab]');if(!t)return;e.preventDefault();var g=t.closest('[data-tabs]');if(!g)return;[].forEach.call(g.querySelectorAll('[data-tab]'),function(x){x.classList.toggle('on',x===t);x.setAttribute('aria-selected',x===t)});[].forEach.call(g.querySelectorAll('[data-pane]'),function(p){p.hidden=p.dataset.pane!==t.dataset.tab});var s=g.querySelector('[data-pane="'+t.dataset.tab+'"]');if(s)reveal(s)});
function tilt(){[].forEach.call(d.querySelectorAll('[data-tilt]:not([data-t2])'),function(el){el.setAttribute('data-t2',1);if(RM)return;var p=el.parentNode;p.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--tx',(x*8).toFixed(2)+'deg');el.style.setProperty('--ty',(-y*8).toFixed(2)+'deg')});p.addEventListener('pointerleave',function(){el.style.setProperty('--tx','0deg');el.style.setProperty('--ty','0deg')})})}

/* ---- neural net with a ship, inside the footer band ---- */
function net(){[].forEach.call(d.querySelectorAll('canvas[data-net]'),function(cv){if(cv.dataset.on)return;cv.dataset.on=1;
var c=cv.getContext('2d'),W,H,N=[],dpr=Math.min(window.devicePixelRatio||1,2),rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0)}
size();var n=Math.max(26,Math.round(W*H/9000));for(var i=0;i<n;i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,p:Math.random()*6.28});
var ship={a:0,b:1,t:0,trail:[]};
function near(k){var best=[],o=N[k];N.forEach(function(m,j){if(j===k)return;var dd=(m.x-o.x)*(m.x-o.x)+(m.y-o.y)*(m.y-o.y);best.push([dd,j])});best.sort(function(a,b){return a[0]-b[0]});
var cand=best.slice(0,4).map(function(x){return x[1]});var fwd=cand.filter(function(j){return N[j].x>o.x-20});var pool=fwd.length?fwd:cand;return pool[Math.floor(Math.random()*pool.length)]}
ship.b=near(0);var L=150;
function frame(ts){c.clearRect(0,0,W,H);
N.forEach(function(o){o.x+=o.vx;o.y+=o.vy;if(o.x<0||o.x>W)o.vx*=-1;if(o.y<0||o.y>H)o.vy*=-1;o.p+=.03});
for(var i=0;i<N.length;i++)for(var j=i+1;j<N.length;j++){var dx=N[i].x-N[j].x,dy=N[i].y-N[j].y,dd=Math.sqrt(dx*dx+dy*dy);if(dd<L){c.strokeStyle='rgba(185,139,255,'+(0.35*(1-dd/L))+')';c.lineWidth=1;c.beginPath();c.moveTo(N[i].x,N[i].y);c.lineTo(N[j].x,N[j].y);c.stroke()}}
N.forEach(function(o,k){var on=(k===ship.a||k===ship.b);c.fillStyle=on?'#F4B000':'rgba(255,255,255,'+(.45+.25*Math.sin(o.p))+')';c.beginPath();c.arc(o.x,o.y,on?3.6:2,0,6.28);c.fill()});
var A=N[ship.a],B=N[ship.b];ship.t+=0.012;if(ship.t>=1){ship.t=0;ship.a=ship.b;ship.b=near(ship.a);A=N[ship.a];B=N[ship.b]}
var e=ship.t<.5?2*ship.t*ship.t:1-Math.pow(-2*ship.t+2,2)/2,x=A.x+(B.x-A.x)*e,y=A.y+(B.y-A.y)*e,ang=Math.atan2(B.y-A.y,B.x-A.x);
c.strokeStyle='rgba(244,176,0,.9)';c.lineWidth=1.6;c.setLineDash([4,5]);c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke();c.setLineDash([]);
ship.trail.push([x,y]);if(ship.trail.length>40)ship.trail.shift();
for(var q=1;q<ship.trail.length;q++){c.strokeStyle='rgba(244,176,0,'+(q/ship.trail.length*.7)+')';c.lineWidth=q/ship.trail.length*3;c.beginPath();c.moveTo(ship.trail[q-1][0],ship.trail[q-1][1]);c.lineTo(ship.trail[q][0],ship.trail[q][1]);c.stroke()}
c.save();c.translate(x,y);c.rotate(ang);var g=c.createRadialGradient(0,0,0,0,0,22);g.addColorStop(0,'rgba(244,176,0,.45)');g.addColorStop(1,'rgba(244,176,0,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,22,0,6.28);c.fill();
c.fillStyle='#fff';c.beginPath();c.moveTo(11,0);c.lineTo(-7,-6);c.lineTo(-4,0);c.lineTo(-7,6);c.closePath();c.fill();
c.fillStyle='#F4B000';c.beginPath();c.moveTo(-5,-2.5);c.lineTo(-11-Math.random()*5,0);c.lineTo(-5,2.5);c.closePath();c.fill();c.restore();
if(!rm)requestAnimationFrame(frame)}
window.addEventListener('resize',size);requestAnimationFrame(frame)})}
function hashTab(){var h=(location.hash||'').slice(1);if(!h)return;var t=d.querySelector('[data-tab="'+h+'"]');if(t)t.click()}
window.addEventListener('hashchange',hashTab);
function extras(){
 if(!d.getElementById('sprog')){var b=d.createElement('div');b.id='sprog';d.body.appendChild(b);var up=function(){var h=d.documentElement,m=h.scrollHeight-h.clientHeight;b.style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')'};window.addEventListener('scroll',up,{passive:true});up()}
 [].forEach.call(d.querySelectorAll('[data-to]'),function(el){if(el.dataset.done)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.disconnect();el.dataset.done=1;var to=+el.dataset.to,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})});io.observe(el)});
 [].forEach.call(d.querySelectorAll('.idx'),function(x){if(x.dataset.cy)return;x.dataset.cy=1;var li=x.querySelectorAll('li'),k=0,hold=false;x.addEventListener('mouseenter',function(){hold=true;[].forEach.call(li,function(l){l.classList.remove('cur')})});x.addEventListener('mouseleave',function(){hold=false});
  setInterval(function(){if(hold||!li.length)return;[].forEach.call(li,function(l){l.classList.remove('cur')});li[k%li.length].classList.add('cur');k++},2200)});
}
function flows(){[].forEach.call(d.querySelectorAll('[data-flow]'),function(f){if(f.dataset.on)return;f.dataset.on=1;var li=f.querySelectorAll('li'),n=li.length;
function set(k){f.style.setProperty('--p',n>1?k/(n-1):1);f.classList.add('picked');[].forEach.call(li,function(l,i){l.classList.toggle('done',i<k);l.classList.toggle('cur',i===k)})}
[].forEach.call(li,function(l,i){l.addEventListener('mouseenter',function(){set(i)});l.addEventListener('click',function(){set(i)});l.addEventListener('focus',function(){set(i)})})})}
function init(){flows();extras();loader();reveal();globe();net();tilt();setTimeout(hashTab,0);if(window.CLSCG_PAGE)window.CLSCG_PAGE()}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
if('MutationObserver' in window)new MutationObserver(function(){reveal();globe();net()}).observe(d.documentElement,{childList:true,subtree:true});
})();
