// Account for navigation wrapping on small screens and at larger text sizes.
const siteHeader = document.querySelector('header');
function updateHeaderHeight() {
  document.documentElement.style.setProperty('--header-height', siteHeader.offsetHeight + 'px');
}
updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(siteHeader);

const choose=document.querySelector('.views'),product=document.querySelector('#product');
for(const view of ['Side','Front','Top']){
 const button=document.createElement('button');button.textContent=view+' view';button.setAttribute('aria-pressed',String(view==='Side'));
 button.onclick=()=>{product.src=view.toLowerCase()+'.webp';product.alt='Kela Sakthi '+view.toLowerCase()+' view';for(const b of choose.children)b.setAttribute('aria-pressed',String(b===button))};choose.append(button);
}
const hero=document.querySelector('.hero'),photo=document.querySelector('.herofigure img'),terrain=document.querySelector('.terrain'),story=document.querySelector('.scroller'),field=document.querySelector('.fieldpic'),machine=document.querySelector('.sceneprod'),motion=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=v=>Math.max(0,Math.min(1,v));
function render(){const h=hero.getBoundingClientRect(),s=story.getBoundingClientRect(),p=clamp((innerHeight*.3-s.top)/(s.height-innerHeight*.4)),travel=clamp(-h.top/h.height),reveal=clamp((p-.42)*5);
 terrain.style.transform=motion.matches?'none':'translateY('+travel*42+'px)';photo.style.transform=motion.matches?'none':'translateX('+travel*4+'%) rotate('+travel*-2+'deg)';
 const beat=(start,end)=>{const t=clamp((p-start)/(end-start));return t*t*(3-2*t)};
 const overhead=beat(.72,.86),dusk=beat(.19,.29)-beat(.30,.42);
 field.style.transform=motion.matches?'none':'scale('+(1+beat(0,.19)*.20)+') translateX('+(-beat(.09,.19)*3)+'%)';
 field.style.filter='brightness('+(1-dusk*.42)+') saturate('+(1-dusk*.35)+')';
 field.style.opacity=1-reveal;machine.style.opacity=reveal*(1-overhead);
 machine.style.transform=motion.matches?'none':'translateX('+((1-beat(.36,.61))*-30)+'%) scale('+(1+.10*beat(.61,.72))+')';
 const top=document.querySelector('.scenetop');top.style.opacity=overhead;
 top.style.transform=motion.matches?'none':'rotate('+((1-overhead)*6)+'deg) scale('+(1+.12*beat(.86,.95)-.12*beat(.95,1))+')';
}
let queued=false;function frame(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render()})}addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);motion.addEventListener('change',frame);render();

// The two overlays are transparent until the reader enters the field story.
// The static product image below still works without JavaScript.
function loadStoryViews() {
  for (const image of story.querySelectorAll('img[data-src]')) {
    image.loading = 'eager';
    image.src = image.dataset.src;
    image.removeAttribute('data-src');
  }
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      loadStoryViews();
      observer.disconnect();
    }
  }, {rootMargin:'0px'});
  observer.observe(story);
} else {
  loadStoryViews();
}
