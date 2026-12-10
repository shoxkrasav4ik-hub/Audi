/* Loader rings, nav, reveal, counters, parallax, hero canvas */
function rings(id,w,n,col,anim){const c=document.getElementById(id);if(!c)return;const x=c.getContext('2d'),r=c.height*.36,gap=r*1.15;let p=0;
 (function d(){x.clearRect(0,0,c.width,c.height);x.lineWidth=Math.max(2,r/6);x.strokeStyle=col;const s=(c.width-gap*3-2*r)/2;
  for(let i=0;i<4;i++){if(anim&&i>p)break;x.beginPath();x.arc(s+r+i*gap,c.height/2,r,0,7);x.stroke()}
  if(anim&&p<4){p+=.07;requestAnimationFrame(d)}else if(anim)p=9})()}
rings('rings',260,4,'#fff',true);rings('logoRings',70,4,'#fff');rings('adRings',90,4,'#fff');
$(window).on('load',()=>setTimeout(()=>$('#loader').addClass('done'),1200));setTimeout(()=>$('#loader').addClass('done'),3500);
$(window).on('scroll',()=>{$('#nav').toggleClass('solid',scrollY>60);$('#heroCar').css('margin-top',scrollY*.15+'px');
 let cur='';$('section[id],header[id]').each(function(){if(scrollY>=this.offsetTop-120)cur=this.id});$('.nav-link').removeClass('active').filter(`[href="#${cur}"]`).addClass('active')});
$(document).on('click','.nav-link',()=>$('#menu').collapse('hide'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target)}),{threshold:.12});
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,to=+el.dataset.to,dec=to%1?1:0;co.unobserve(el);let t0;
 (function f(t){t0=t0||t;const k=Math.min((t-t0)/1500,1);el.textContent=(to*k).toFixed(dec);k<1&&requestAnimationFrame(f)})(performance.now())}),{threshold:.5});
window.observeReveal=()=>{document.querySelectorAll('.reveal:not(.in)').forEach(e=>io.observe(e));document.querySelectorAll('[data-to]').forEach(e=>co.observe(e))};
/* hero canvas: drifting red light streaks */
(function(){const c=document.getElementById('heroFx'),x=c.getContext('2d');let S=[];const rs=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight;S=[...Array(40)].map(()=>({x:Math.random()*c.width,y:Math.random()*c.height,l:40+Math.random()*120,v:1+Math.random()*3}))};rs();addEventListener('resize',rs);
 (function d(){x.clearRect(0,0,c.width,c.height);x.strokeStyle='rgba(227,6,19,.35)';x.lineWidth=1.2;S.forEach(s=>{x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x-s.l,s.y);x.stroke();s.x+=s.v;if(s.x-s.l>c.width){s.x=0;s.y=Math.random()*c.height}});requestAnimationFrame(d)})()})();
