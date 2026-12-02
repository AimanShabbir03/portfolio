const b=document.querySelector('.burger'),n=document.getElementById('menu');
function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',()=>set(!n.classList.contains('open')));
n.addEventListener('click',e=>{if(e.target.tagName==='A')set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});

document.documentElement.className='js';
document.querySelectorAll('.filters button').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('active',x===btn));
 const f=btn.dataset.f;
 document.querySelectorAll('.proj').forEach(c=>c.classList.toggle('hide',f!=='all'&&c.dataset.cat!==f));
}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,n=+el.dataset.n;let i=0;el.textContent=0;const t=setInterval(()=>{i++;el.textContent=i;if(i>=n)clearInterval(t)},120);cio.unobserve(el)}),{threshold:.3});
document.querySelectorAll('[data-n]').forEach(el=>cio.observe(el));
const toTop=document.querySelector('.top');
addEventListener('scroll',()=>toTop.classList.toggle('show',scrollY>500),{passive:true});

document.querySelectorAll('img[data-f]').forEach(im=>im.addEventListener('error',()=>{if(!im.dataset.fb){im.dataset.fb=1;im.src='images/'+im.dataset.f+'.svg'}}));
