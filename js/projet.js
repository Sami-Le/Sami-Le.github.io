// Images en grand : clic sur une image, puis flèches du clavier ou boutons
const vues=[...document.querySelectorAll('.vue a')];
if(vues.length){
 const d=document.createElement('dialog');d.className='visionneuse';d.setAttribute('aria-label','Image en grand');
 d.innerHTML='<div class="scene"><img alt=""></div><div class="bas"><p aria-live="polite"></p><button class="btn" type="button" data-pas="-1">Précédente</button><button class="btn" type="button" data-pas="1" autofocus>Suivante</button><button class="btn" type="button" data-fermer>Fermer</button></div>';
 document.body.append(d);
 const img=d.querySelector('img'),texte=d.querySelector('p');let n=0;
 const montrer=i=>{n=(i+vues.length)%vues.length;const a=vues[n];img.src=a.href;img.alt=a.querySelector('img').alt;texte.textContent=`${a.closest('.vue').querySelector('figcaption').textContent.trim()} (${n+1} sur ${vues.length})`};
 vues.forEach((a,i)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();montrer(i);d.showModal()}));
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(b?.dataset.pas)montrer(n+ +b.dataset.pas);else if(b||e.target.classList.contains('scene'))d.close()});
 d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')montrer(n+1);if(e.key==='ArrowLeft')montrer(n-1)});
 d.addEventListener('close',()=>{vues[n].focus({preventScroll:true});vues[n].scrollIntoView({block:'nearest'});img.removeAttribute('src')});
}

// Vidéos YouTube : le lecteur remplace l'image au clic
document.querySelectorAll('.film').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1`;f.title=b.dataset.titre;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';b.replaceWith(f);f.focus()}));
