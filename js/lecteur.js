// Relie les pages au lecteur. Sur ordinateur, on passe d'une page à l'autre sans le recharger : il reste à l'écran,
// seul le contenu de gauche change. Sans 3D (téléphone, tablette, vieux navigateur), les liens restent des liens normaux.
import {PROJETS} from './disques.js?v=8';
const html=document.documentElement,calme=matchMedia('(prefers-reduced-motion:reduce)'),grand=matchMedia('(min-width:1100px) and (min-height:560px)');
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const poste=$('.poste'),menu=$('.onglets'),onglets=$$('a',menu);
const fichier=u=>new URL(u,location.href).pathname.split('/').pop()||'index.html',rang=u=>PROJETS.findIndex(p=>p.page===fichier(u));
const dossier=u=>new URL(u,location.href).pathname.replace(/[^/]*$/,'');
const etat={cible:-1,leve:-1,dos:false,texte:'Choisissez un disque',droite:'',avance:null};
let main=$('main'),page=rang(location.href),route=null,machine=null; // page : -1 à l'accueil, sinon le rang du projet
const reveil=()=>machine?.reveil();

/* ---------- repère du menu ---------- */
const repere=document.createElement('span');repere.className='repere';repere.setAttribute('aria-hidden','true');repere.innerHTML='<i></i><b></b>';menu.append(repere);
const haut=e=>e.getBoundingClientRect().top+scrollY;
function suivre(){
 const fin=Math.max(1,html.scrollHeight-innerHeight);let n=3,t=scrollY/fin,id='';
 if(page<0){const s=onglets.map(a=>$(new URL(a.href).hash,main)),hs=s.map(haut),y=scrollY+innerHeight*.45;n=0;hs.forEach((h,i)=>{if(h<=y)n=i});if(scrollY>=fin-4)n=4;
  const a=n?hs[n]:innerHeight*.45,b=n<4?hs[n+1]:fin+innerHeight*.45;t=(y-a)/Math.max(1,b-a);id=s[n].id;if(id==='parcours'&&haut($('#diplomes',main))<=y)id='diplomes'}
 onglets.forEach((a,i)=>i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 const r=onglets[n].getBoundingClientRect(),x=r.left+r.width*Math.max(0,Math.min(1,t));repere.style.setProperty('--x',x+'px');repere.style.setProperty('--p',x/menu.clientWidth);
 regler(id,t)}

/* ---------- ce que le lecteur doit montrer ---------- */
function regler(id,t){
 etat.dos=false;etat.droite='';etat.avance=null;
 if(page<0){const real=$('#realisations',main);let k=-1;
  if(id==='realisations'){const m=innerHeight*.52,f=$$('.disque',real).map(d=>{const r=d.getBoundingClientRect();return Math.abs((r.top+r.bottom)/2-m)});k=f.indexOf(Math.min(...f))}
  real.dataset.ton=k<0?'clair':PROJETS[k].ton;etat.cible=k;etat.dos=id==='apropos';
  etat.texte=k>=0?PROJETS[k].nom:{accueil:'Choisissez un disque',apropos:'Profil',parcours:'Expériences',diplomes:'Diplômes',contact:'Contact'}[id];if(k>=0){etat.droite=`${k+1}/3`;etat.avance=(k+1)/3}}
 else{const m=$$('.mission',main),y=innerHeight*.5;let i=-1;m.forEach((s,j)=>{if(s.getBoundingClientRect().top<=y)i=j});const autres=$('.autres',main);
  etat.cible=page;etat.avance=t;etat.texte=PROJETS[page].nom;if(i>=0&&(!autres||autres.getBoundingClientRect().top>y)){etat.texte=$('h2',m[i])?.textContent.trim()||etat.texte;etat.droite=`${i+1}/${m.length}`}}
 if(route!=null){etat.cible=route;etat.dos=false;if(route>=0){etat.texte=PROJETS[route].nom;etat.droite=`${route+1}/3`;etat.avance=0}}
 else if(etat.leve>=0&&etat.leve!==etat.cible){etat.texte=PROJETS[etat.leve].nom;etat.droite=`${etat.leve+1}/3`}
 if(etat.entree){etat.texte='Sami Lemonnier';etat.droite='';etat.avance=0}
 poste.setAttribute('aria-label',etat.dos?'Le dos du lecteur, avec la fiche Profil de Sami Lemonnier':etat.cible>=0?`Le lecteur, avec le disque ${PROJETS[etat.cible].nom}`:'Un lecteur de disquettes, avec trois disques rangés sur le dessus');
 reveil()}
let prevu=0,y0=scrollY;const demander=()=>{prevu||=requestAnimationFrame(()=>{prevu=0;machine?.defile(Math.abs(scrollY-y0)*.012);y0=scrollY;suivre()})};
addEventListener('scroll',demander,{passive:true});addEventListener('resize',demander);
// Une seule règle : un lien vers un projet, où qu'il soit, soulève le disque de ce projet
const lever=k=>{if(k!==etat.leve){etat.leve=k;suivre()}};
const viseLien=e=>{const a=e.target.closest?.('a[href]');if(!poste.contains(e.target))lever(a&&main.contains(a)?rang(a.href):-1)};
document.addEventListener('pointerover',viseLien);document.addEventListener('focusin',viseLien);

/* ---------- ce qui se prépare à chaque page ---------- */
let volets=null,pas=0;
function preparer(){
 // les panneaux s'ouvrent une fois, comme sur le site
 volets?.disconnect();if(!calme.matches){volets=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){volets.unobserve(e.target);const t=$(':scope>.tole',e.target);t.addEventListener('animationend',()=>t.remove());t.classList.add('ouvre')}}),{threshold:.3});
  $$('.panneau,.frise .logo,.flux li',main).forEach(p=>{if(main.dataset.vu||p.closest('.tete,.profil,.fiche')||p.getBoundingClientRect().top<innerHeight*.9)return;const t=document.createElement('span');t.className='tole';t.setAttribute('aria-hidden','true');if(p.matches('.flux li'))t.style.setProperty('--retard',[...p.parentNode.children].indexOf(p)*.16+'s');p.append(t);volets.observe(p)})}
 $$('.tete .tole',main).forEach(t=>t.remove());
 $('.visionneuse')?.remove();if($('.vue',main))import(`./projet.js?v=8&page=${++pas}`);
 const f=$('#form',main);if(f&&!main.dataset.vu)f.addEventListener('submit',async e=>{e.preventDefault();const b=$('button',f),r=$('#retour',f);b.disabled=true;r.textContent='Envoi en cours…';
  try{const rep=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!rep.ok)throw 0;f.reset();r.textContent='Merci, votre message est envoyé.'}catch{r.textContent="Le message n'est pas parti. Réessayez ou écrivez-moi par e-mail."}b.disabled=false});
 main.dataset.vu='1'}

/* ---------- changer de page sans recharger le lecteur ---------- */
const pages=new Map([[fichier(location.href),{main,titre:document.title}]]);
async function charger(u){const f=fichier(u);if(!pages.has(f)){const r=await fetch(f);if(!r.ok)throw Error(r.status);const d=new DOMParser().parseFromString(await r.text(),'text/html');if(!pages.has(f))pages.set(f,{main:document.adoptNode(d.querySelector('main')),titre:d.title})}return pages.get(f)}
const attendre=ms=>new Promise(r=>setTimeout(r,ms));
let tour=0;
async function aller(url,{pousser=true,y=null}={}){
 const n=++tour,u=new URL(url,location.href),k=rang(u);if(pousser)history.replaceState({y:scrollY},'');
 route=k;etat.leve=-1;suivre();const part=()=>main.classList.add('part');let c;
 try{const p=charger(u);if(k>=0&&!calme.matches){await Promise.race([machine.insere(k),attendre(1500)]);if(n!==tour)return}part();[c]=await Promise.all([p,attendre(calme.matches?0:200)])}catch{location.href=u;return}
 if(n!==tour)return;
 if(pousser)history.pushState({y:0},'',u);
 main.classList.remove('part');main.replaceWith(c.main);main=c.main;main.classList.add('part');page=k;route=null;document.title=c.titre;if(k>=0)document.body.dataset.ton=PROJETS[k].ton;else delete document.body.dataset.ton;
 html.style.scrollBehavior='auto';const ancre=u.hash&&$(u.hash,main);if(y!=null)scrollTo(0,y);else if(ancre)ancre.scrollIntoView();else scrollTo(0,0);html.style.scrollBehavior='';y0=scrollY;
 preparer();suivre();const t=$('h1',main);if(pousser&&t&&!ancre){t.tabIndex=-1;t.focus({preventScroll:true})}
 main.getBoundingClientRect();main.classList.remove('part')}
// à l'adresse « / », un lien vers « index.html#… » désigne la même page : y glisser, sans la recharger
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||!a.hash||a.target||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.origin!==location.origin||a.pathname===location.pathname||fichier(a.href)!==fichier(location.href))return;e.preventDefault();location.assign(a.hash)});
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||!machine||!grand.matches||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
 if(new URL(a.href).origin!==location.origin||dossier(a.href)!==dossier(location.href)||(fichier(a.href)!=='index.html'&&rang(a.href)<0))return;
 if(fichier(a.href)===fichier(location.href)&&route==null)return; // ancre dans la page : le navigateur s'en occupe
 e.preventDefault();aller(a.href)});
addEventListener('popstate',e=>{if(!machine)return;if(fichier(location.href)!==(page<0?'index.html':PROJETS[page].page)||route!=null)aller(location.href,{pousser:false,y:e.state?.y??null});
 else{const a=location.hash&&$(location.hash,main);if(e.state?.y!=null)scrollTo(0,e.state.y);else a?a.scrollIntoView():scrollTo(0,0)}});
let note=0;addEventListener('scroll',()=>{clearTimeout(note);note=setTimeout(()=>{if(machine&&route==null)history.replaceState({y:scrollY},'')},160)},{passive:true});

/* ---------- le lecteur à la souris ---------- */
const actions={prec:()=>page<0?null:PROJETS[(page+2)%3].page,suiv:()=>PROJETS[(page+1)%3].page,ejecter:()=>page<0?null:'index.html'};
const mots=r=>!r?'':r.role?{prec:page<0?'':`Projet précédent : ${PROJETS[(page+2)%3].nom}`,suiv:page<0?`Ouvrir ${PROJETS[0].nom}`:`Projet suivant : ${PROJETS[(page+1)%3].nom}`,ejecter:page<0?'':"Retirer le disque et revenir à l'accueil"}[r.role]:r.k>=0&&r.k!==page?`Ouvrir ${PROJETS[r.k].nom}`:'';
function brancher(toile){
 const bulle=document.createElement('p');bulle.className='bulle';bulle.setAttribute('aria-hidden','true');poste.append(bulle);let depart=null,glisse=false;
 const dire=(e,r)=>{const m=e&&e.pointerType==='mouse'?mots(r):'';toile.style.cursor=m?'pointer':r?'grab':'';bulle.classList.toggle('montree',!!m);if(!m)return;bulle.textContent=m;const b=poste.getBoundingClientRect(),x=e.clientX-b.left,l=bulle.offsetWidth;bulle.style.translate=`${Math.max(0,x+18+l>b.width-8?x-l-12:x+18)}px ${e.clientY-b.top+22}px`};
 addEventListener('pointermove',e=>{const b=poste.getBoundingClientRect();if(!calme.matches&&e.pointerType==='mouse')machine.pointer(Math.max(-1.6,Math.min(1,(e.clientX-b.left)/b.width*2-1)),(e.clientY-b.top)/b.height*2-1);
  if(depart&&e.pointerId===depart.id){if(!glisse&&Math.abs(e.clientX-depart.x)>6){glisse=true;toile.setPointerCapture?.(depart.id);machine.saisir(depart.x);dire()}if(glisse){toile.style.cursor='grabbing';machine.tirer(e.clientX)}}});
 const examiner=e=>{if(glisse)return;const r=machine.viser(e);machine.survoler(r?.role&&mots(r)?r.role:'');lever(r?.k>=0?r.k:-1);dire(e,r)};let encore=0;
 // le lecteur bouge un peu avec la souris : on regarde de nouveau une fois qu'il s'est posé
 toile.addEventListener('pointermove',e=>{examiner(e);clearTimeout(encore);encore=setTimeout(()=>examiner(e),350)});
 toile.addEventListener('pointerleave',()=>{clearTimeout(encore);if(glisse)return;machine.survoler('');lever(-1);dire()});
 toile.addEventListener('pointerdown',e=>{if(!e.button&&machine.viser(e)){depart={x:e.clientX,id:e.pointerId};glisse=false}});
 const fin=()=>{if(depart&&glisse)machine.lacher();depart=null};addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
 toile.addEventListener('click',e=>{if(glisse){glisse=false;return}const r=machine.viser(e),u=r?.role?actions[r.role]():r?.k>=0&&r.k!==page?PROJETS[r.k].page:null;if(!u)return;if(e.metaKey||e.ctrlKey)return void open(u);dire();aller(u)})}

/* ---------- l'entrée du site : moins de trois secondes, et n'importe quel geste la termine ---------- */
async function entrer(){
 let fini=false,saute;const saut=new Promise(r=>saute=r),gestes=['pointerdown','wheel','touchstart','keydown'],passer=()=>{if(!fini){fini=true;html.classList.add('vite');saute()}};
 gestes.forEach(g=>addEventListener(g,passer,{passive:true}));const temps=ms=>fini?null:Promise.race([attendre(ms),saut]);
 await temps(180);machine.ecran();const d=performance.now()+150,l=d>1700?380:620; // plus court si le chargement a déjà fait attendre
 while(!fini&&etat.avance<1){await new Promise(requestAnimationFrame);etat.avance=Math.max(0,Math.min(1,(performance.now()-d)/l));reveil()}
 await temps(80);etat.entree=false;html.classList.add('allume');machine.allumer();suivre();
 await temps(360);const b=$$('.projets .btn',main),cv=$('.projets~.btn',main);
 // chaque disque qui touche le bac fait apparaître le bouton de son projet
 await Promise.all(b.map(async(e,k)=>{await temps(k*150);await Promise.race([machine.tomber(k),attendre(800),saut]);e.classList.add('arrive')}));
 await temps(110);cv.classList.add('arrive');await attendre(fini?320:460);
 gestes.forEach(g=>removeEventListener(g,passer));html.classList.remove('entree','allume','vite');[...b,cv].forEach(e=>e.classList.remove('arrive'));demander()}

async function demarrer(){
 etat.entree=html.classList.contains('entree');
 poste.setAttribute('role','img');suivre();const toile=document.createElement('canvas');poste.append(toile);
 try{const {monter}=await import('./machine.js?v=8');machine=await monter(toile,etat,calme)}catch(e){console.warn('Lecteur 3D indisponible',e);toile.remove();echec=true;etat.entree=false;html.classList.remove('entree');return mode()}
 poste.classList.add('pret');history.scrollRestoration='manual';brancher(toile);suivre();window.lecteur=machine;
 // si le lecteur a mis trop de temps à charger, la page s'est déjà affichée : pas d'entrée
 if(etat.entree){if(html.classList.contains('entree'))entrer();else{etat.entree=false;machine.allumer();PROJETS.forEach((_,k)=>machine.tomber(k));suivre()}}
 (window.requestIdleCallback||setTimeout)(()=>['index.html',...PROJETS.map(p=>p.page)].forEach(p=>charger(p).catch(()=>{})))}
// si la 3D ne peut pas marcher, on garde la mise en page avec l'image fixe, où rien n'est caché
let lance=false,echec=false;const mode=()=>{html.classList.toggle('avec-lecteur',grand.matches&&!echec);if(grand.matches&&!lance){lance=true;demarrer()}else machine?.montrer(grand.matches);suivre()};
grand.addEventListener('change',mode);preparer();mode();addEventListener('load',demander);
