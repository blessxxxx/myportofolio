/* ===== HOME: animasi judul, efek ketik, bintang luar angkasa, parallax ===== */
window.initHome=function(){
  const h1=document.querySelector('.hero h1');
  if(h1&&!h1.dataset.split){
    h1.dataset.split='1';
    let n=0;
    h1.innerHTML=h1.textContent.trim().split(/\s+/).map(w=>`<span class="w"><span style="--i:${n++}">${w}</span></span>`).join(' ');
  }

  clearTimeout(window.__homeTypeTimer);
  const roles=['Web Developer','UI/UX Designer','Problem Solver'],el=document.getElementById('role');
  if(el){
    let ri=0,ci=0,del=false;
    (function type(){
      if(!document.body.contains(el))return;
      const w=roles[ri];
      el.textContent=w.slice(0,ci+=del?-1:1);
      let d=del?45:90;
      if(!del&&ci===w.length){del=true;d=1500}
      else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=400}
      window.__homeTypeTimer=setTimeout(type,d);
    })();
  }

  /* Saat scroll: background tetap mengikuti, isi hero perlahan menghilang ke atas */
  const updateHeroOnScroll=()=>{
    const heroBox=document.querySelector('.hero'),heroSec=document.querySelector('.hero-section'),scrollHint=document.querySelector('.scroll-hint');
    if(!heroBox||!heroSec||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const h=heroSec.offsetHeight||innerHeight;
    const p=Math.min(Math.max(scrollY/(h*0.62),0),1);
    heroBox.style.opacity=(1-p).toFixed(3);
    heroBox.style.transform=`translateY(${(-p*72).toFixed(1)}px) scale(${(1-p*0.04).toFixed(3)})`;
    heroBox.style.pointerEvents=p>0.85?'none':'auto';
    if(scrollHint)scrollHint.style.opacity=Math.max(0,0.6-p*1.6).toFixed(3);
  };
  if(!window.__homeScrollBound){
    window.__homeScrollBound=true;
    let ticking=false;
    addEventListener('scroll',()=>{
      if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;updateHeroOnScroll()})}
    },{passive:true});
  }
  updateHeroOnScroll();

  /* Parallax lembut mengikuti kursor (desktop saja) */
  if(!window.__homeMouseBound&&matchMedia('(hover:hover) and (min-width:861px)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    window.__homeMouseBound=true;
    addEventListener('mousemove',e=>{
      const vis=document.querySelector('.visual');
      if(!vis)return;
      const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
      vis.style.transform=`translate(${x*22}px,${y*22}px)`;
    });
  }
};
window.initHome();
