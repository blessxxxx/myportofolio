/* ===== HALAMAN DALAM: hitung angka, skill, filter, lightbox, form ===== */
window.initPages=function(){
  const $$$=(s,r=document)=>[...r.querySelectorAll(s)];

  /* Profile: angka & bar skill */
  const animateBox=box=>{
    if(box.dataset.animated)return;
    box.dataset.animated='1';
    $$$('[data-count]',box).forEach(c=>{
      const to=+c.dataset.count,t0=performance.now();
      (function s(t){const p=Math.min((t-t0)/1200,1);c.textContent=Math.round(to*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(s)})(t0);
    });
    $$$('[data-w]',box).forEach(b=>requestAnimationFrame(()=>{b.style.width=b.dataset.w+'%'}));
  };
  $$$('.rv').forEach(box=>{
    if(box.classList.contains('in'))animateBox(box);
    else box.addEventListener('revealed',()=>animateBox(box),{once:true});
  });

  /* Project: filter */
  $$$('.chip').forEach(c=>c.onclick=()=>{
    $$$('.chip').forEach(x=>x.classList.toggle('on',x===c));
    $$$('#projects .card').forEach(card=>{
      const show=c.dataset.f==='all'||card.dataset.c===c.dataset.f;
      card.classList.toggle('hide',!show);
      show&&card.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'});
    });
  });

  /* Album: lightbox */
  const lb=document.getElementById('lb'),big=document.getElementById('big');
  if(lb){
    if(lb.parentElement!==document.body)document.body.appendChild(lb);
    $$$('.pic').forEach(p=>p.onclick=()=>{
      const imgSrc=(p.querySelector('img')?.getAttribute('src')||'').trim();
      const title=p.querySelector('span')?.textContent?.trim()||p.dataset.t||'';
      if(imgSrc){
        big.style.background='';
        big.innerHTML=`<img src="${imgSrc}" alt="${title}" onerror="this.remove()">${title?`<div class="lb-caption">${title}</div>`:''}`;
      }else{
        big.style.background=getComputedStyle(p).backgroundImage;
        big.textContent=title;
      }
      lb.classList.add('open');
    });
    lb.onclick=e=>{if(e.target===lb||e.target.tagName==='BUTTON')lb.classList.remove('open')};
  }

  /* Certificate & Project: preview modal */
  const certLb=document.getElementById('cert-lb');
  if(certLb){
    if(certLb.parentElement!==document.body)document.body.appendChild(certLb);
    const media=certLb.querySelector('.modal-media'),title=certLb.querySelector('h3'),meta=certLb.querySelector('.modal-cat'),desc=certLb.querySelector('p');
    const openCert=card=>{
      const th=card.querySelector('.thumb'),img=(card.dataset.img||th?.querySelector('img')?.getAttribute('src')||'').trim();
      const cs=getComputedStyle(th);
      media.style.setProperty('--c1',cs.getPropertyValue('--c1'));
      media.style.setProperty('--c2',cs.getPropertyValue('--c2'));
      const certTitle=card.querySelector('h3')?.textContent||'';
      const certMeta=card.querySelector('.meta')?.textContent||'';
      const certIssuer=card.querySelector('.body p')?.textContent||'';
      media.innerHTML=img
        ?`<img src="${img}" alt="${certTitle}" onerror="this.remove()">`
        :`<div class="cert-frame"><span class="cert-badge">Sertifikat · ${certMeta}</span><h4>${certTitle}</h4><p>${certIssuer}</p></div>`;
      meta.textContent=certMeta||'Sertifikat';
      title.textContent=certTitle;
      desc.textContent=card.dataset.desc||certIssuer;
      certLb.classList.add('open');
    };
    $$$('[data-preview="cert"]').forEach(card=>{
      card.querySelector('.preview-btn')?.addEventListener('click',()=>openCert(card));
    });
    certLb.onclick=e=>{if(e.target===certLb||e.target.closest('.lb-close'))certLb.classList.remove('open')};
  }

  const projLb=document.getElementById('proj-lb');
  if(projLb){
    if(projLb.parentElement!==document.body)document.body.appendChild(projLb);
    const media=projLb.querySelector('.modal-media'),cat=projLb.querySelector('.modal-cat'),title=projLb.querySelector('h3'),desc=projLb.querySelector('p'),tags=projLb.querySelector('.tags');
    const catNames={web:'Website',app:'Aplikasi',design:'Desain'};
    const openProj=card=>{
      const th=card.querySelector('.thumb'),img=(card.dataset.img||th?.querySelector('img')?.getAttribute('src')||'').trim();
      const cs=getComputedStyle(th);
      media.style.setProperty('--c1',cs.getPropertyValue('--c1'));
      media.style.setProperty('--c2',cs.getPropertyValue('--c2'));
      const projTitle=card.querySelector('h3')?.textContent||'';
      media.innerHTML=img?`<img src="${img}" alt="${projTitle}" onerror="this.remove()">`:`<span>${th?.textContent||projTitle}</span>`;
      cat.textContent=catNames[card.dataset.c]||'Project';
      title.textContent=projTitle;
      desc.textContent=card.dataset.desc||card.querySelector('.body p')?.textContent||'';
      tags.innerHTML=card.querySelector('.tags')?.innerHTML||'';
      projLb.classList.add('open');
    };
    $$$('[data-preview="project"]').forEach(card=>{
      card.querySelector('.preview-btn')?.addEventListener('click',()=>openProj(card));
    });
    projLb.onclick=e=>{if(e.target===projLb||e.target.closest('.lb-close'))projLb.classList.remove('open')};
  }

  /* Contact: form */
  const form=document.getElementById('form'),toast=document.getElementById('toast');
  if(toast&&toast.parentElement!==document.body)document.body.appendChild(toast);
  if(form)form.onsubmit=e=>{
    e.preventDefault();form.reset();
    const t=document.getElementById('toast');
    t.textContent='Pesan terkirim. Terima kasih!';t.classList.add('show');
    setTimeout(()=>t.classList.remove('show'),3200);
  };

  if(!window.__pagesEscBound){
    window.__pagesEscBound=true;
    addEventListener('keydown',e=>{
      if(e.key==='Escape')document.querySelectorAll('.lb.open').forEach(x=>x.classList.remove('open'));
    });
  }
};
window.initPages();
window.initPages();
