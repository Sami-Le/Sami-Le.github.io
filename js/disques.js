// Les trois disques : leurs projets, leurs matières et leurs étiquettes. C'est machine.js qui les place dans le lecteur.
const A='images/accueil/';
const projet=(page,type,nom,titre,ton,cle)=>({page,nom,titre,ton,cle,classList:['disque',type],dataset:{nom,lieu:`${A}lieu-${cle}.jpg`,apercu:[1,2,3].map(n=>`${A}apercu-${cle}-${n}.jpg`).join(' ')}});
export const PROJETS=[
 projet('portfolio-ministere-interieur.html','elearning',"Ministère de l'Intérieur",'Modules e-learning','gris','ministere'),
 projet('portfolio-espace93.html','graphisme','Espace 93','Supports de communication','noir','espace93'),
 projet('portfolio-licence-pro.html','web','École Estienne','Projets du BTS ERPC','clair','estienne')];
const N=PROJETS.length;
const POLICE=getComputedStyle(document.documentElement).getPropertyValue('--police').trim()||"'M PLUS 2'";
const COURSE=.55,MARGE=180,LG=3.6,HT=3.76,U=1280/LG,TX=1280,TY=Math.round(HT*U),X=x=>(x+LG/2)*U,Y=y=>(HT/2-y)*U;
const FINITIONS={
 elearning:{verre:true,coque:'#8b8f94',creux:'#54575b',creuxEtiq:'#777a7e',fleche:'#d5d7d9',points:'#b9bcc0',cote:0xa9adb2,volet:0xc4c7cb,vx:0,sigle:'#f8f9f9',led:'#f8f9f9',vis:true,ref:'MIN'},
 graphisme:{coque:'#1e2022',creux:'#131415',creuxEtiq:'#0c0d0e',fleche:'#8b8e92',points:'#777a7e',cote:0x17181a,volet:0xb6babe,vx:0,sigle:'#8b8e92',led:'#f8f9f9',vis:true,barres:0xdfe1e3,ref:'E93'},
 web:{coque:'#d6d8da',creux:'#a9acaf',creuxEtiq:'#a2a5a8',fleche:'#7b7e82',points:'#8b8e92',cote:0xd0d2d4,volet:0xe4e6e8,lisse:true,vx:0,sigle:'#1e2022',led:'#f8f9f9',ref:'EST',vis:true}};
const PAPIER='#f8f9f9',SOMBRE='#1e2022';

const toileDe=(l,h,f)=>{const c=document.createElement('canvas');c.width=l;c.height=h;f&&f(c.getContext('2d',{willReadFrequently:true}),l,h);return c};
const hasard=g=>()=>{g=g*16807%2147483647;return g/2147483647};
const image=u=>new Promise((ok,non)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=non;i.src=u});
function flou(s,l,h,r){const t=new Float32Array(s.length),d=new Float32Array(s.length),n=2*r+1;
 for(let y=0;y<h;y++){let a=0,o=y*l;for(let k=-r;k<=r;k++)a+=s[o+Math.min(l-1,Math.max(0,k))];for(let x=0;x<l;x++){t[o+x]=a/n;a+=s[o+Math.min(l-1,x+r+1)]-s[o+Math.max(0,x-r)]}}
 for(let x=0;x<l;x++){let a=0;for(let k=-r;k<=r;k++)a+=t[Math.min(h-1,Math.max(0,k))*l+x];for(let y=0;y<h;y++){d[y*l+x]=a/n;a+=t[Math.min(h-1,y+r+1)*l+x]-t[Math.max(0,y-r)*l+x]}}return d}
function normales(H,l,h,force){return toileDe(l,h,g=>{const I=g.createImageData(l,h),D=I.data;for(let y=0;y<h;y++)for(let x=0;x<l;x++){const i=y*l+x,a=(H[i-(x>0)]-H[i+(x<l-1)])*force,b=(H[y<h-1?i+l:i]-H[y>0?i-l:i])*force,n=1/Math.hypot(a,b,1),j=i*4;D[j]=(a*n+1)*127.5;D[j+1]=(b*n+1)*127.5;D[j+2]=(n+1)*127.5;D[j+3]=255}g.putImageData(I,0,0)})}
const boite=(g,x,y,l,h,r)=>{g.beginPath();g.roundRect(X(x),Y(y+h),l*U,h*U,r*U)};
function sigle(g,cx,cy,e){g.save();g.translate(X(cx),Y(cy));g.scale(e*U,e*U);g.transform(1,0,-.22,1,0,0);g.lineWidth=.3;g.lineJoin='miter';g.lineCap='butt';g.beginPath();g.moveTo(-.02,-.42);g.lineTo(-.8,-.42);g.lineTo(-.8,0);g.lineTo(-.17,0);g.lineTo(-.17,.42);g.lineTo(-.95,.42);g.moveTo(.3,-.57);g.lineTo(.3,.42);g.lineTo(.95,.42);g.stroke();g.restore()}
function barres(g,x,y,l,h,graine){const a=hasard(graine);let p=0;while(p<l){const w=l*(.008+a()*.022);g.fillRect(x+p,y,Math.min(w,l-p),h);p+=w+l*(.008+a()*.02)}}

// Relief moulé, commun aux trois coques
function moule(){const c=toileDe(TX,TY,g=>{const v=n=>`rgb(${n},${n},${n})`;g.fillStyle=v(128);g.fillRect(0,0,TX,TY);
  const creux=(n,...b)=>{g.fillStyle=v(n);boite(g,...b);g.fill()},rainure=(n,w,...b)=>{g.strokeStyle=v(n);g.lineWidth=w;boite(g,...b);g.stroke()};
  creux(96,-1.5,.56,2.42,1.6,.06);g.strokeStyle=v(84);g.lineWidth=4;for(const y of [.68,.74]){g.beginPath();g.moveTo(X(-1.44),Y(y));g.lineTo(X(.86),Y(y));g.stroke()}rainure(80,4,-1.44,.6,.13,1.5,.03);
  rainure(100,5,1.02,.6,.54,1.14,.06);rainure(72,9,-.35,.67,.56,1.01,.07);
  creux(150,-1.485,-1.815,2.97,2.31,.09);creux(92,-1.45,-1.78,2.9,2.24,.07);
  for(const s of [-1,1]){rainure(104,4,s*1.625-.085,-1.34,.17,1.72,.05);creux(30,s*1.755-.014,-.95,.028,1.35,.012);for(let i=0;i<9;i++)creux(166,s*1.625-.055,-.72-i*.062,.11,.026,.012)}
  g.strokeStyle=v(108);g.lineWidth=4;g.beginPath();g.moveTo(0,Y(.525));g.lineTo(TX,Y(.525));g.stroke();
  rainure(96,5,1.49,-1.76,.21,.27,.02);creux(70,-1.7,-1.76,.21,.27,.02);for(let i=0;i<4;i++)creux(120,-1.68,-1.72+i*.045,.17,.018,.004);
  g.fillStyle=v(100);g.beginPath();g.moveTo(X(-1.72),Y(1.5));g.lineTo(X(-1.54),Y(1.5));g.lineTo(X(-1.63),Y(1.66));g.fill();
  creux(84,1.07,.7,.44,.055,.027);g.strokeStyle=v(168);sigle(g,1.31,1.42,.2)});
 const D=c.getContext('2d').getImageData(0,0,TX,TY).data,H=new Float32Array(TX*TY);for(let i=0;i<H.length;i++)H[i]=D[i*4]/255;
 return{H:flou(H,TX,TY,1),large:flou(flou(H,TX,TY,9),TX,TY,9)}}

function peindre(M,f){return toileDe(TX,TY,g=>{const plein=(c,...b)=>{g.fillStyle=c;boite(g,...b);g.fill()};
  g.fillStyle=f.coque;g.fillRect(0,0,TX,TY);
  plein(f.creux,-1.5,.56,2.42,1.6,.06);
  plein(f.creuxEtiq,-1.45,-1.78,2.9,2.24,.07);
  for(const s of [-1,1])plein('#08080a',s*1.755-.014,-.95,.028,1.35,.012);
  g.fillStyle=f.fleche;g.beginPath();g.moveTo(X(-1.72),Y(1.5));g.lineTo(X(-1.54),Y(1.5));g.lineTo(X(-1.63),Y(1.66));g.fill();
  plein('#0b0b0d',-1.27,1.24,.3,.13,.02);for(let i=0;i<5;i++)plein(f.points,-1.235+i*.05,1.265,.028,.08,.004);
  plein('#0b0b0d',1.07,.7,.44,.055,.027);plein(f.led,1.08,.712,.21,.031,.012);for(let i=0;i<3;i++)plein('#6d6d70',1.345+i*.05,.714,.026,.026,.006);
  if(f.ref==='E93'){g.fillStyle='#0a0a0c';boite(g,1.15,.92,.28,.16,.01);g.save();g.clip();g.strokeStyle='#3c3c42';g.lineWidth=5;for(let i=-2;i<14;i++){g.beginPath();g.moveTo(X(1.1+i*.035),Y(.9));g.lineTo(X(1.16+i*.035),Y(1.1));g.stroke()}g.restore()}
  g.strokeStyle=f.sigle;sigle(g,1.31,1.42,.2);
  plein('#050506',-1.7,-1.76,.21,.27,.02);for(let i=0;i<4;i++)plein('#5c6068',-1.68,-1.72+i*.045,.17,.018,.004);
  // ombres dans les creux, arêtes claires et grain, calculés d'après le relief
  const I=g.getImageData(0,0,TX,TY),D=I.data,a=hasard(77+f.ref.charCodeAt(0));for(let i=0,j=0;i<M.H.length;i++,j+=4){const c=(M.H[i]-M.large[i])*(f.verre?3:1.9),b=(a()-.5)*(f.verre?4:9);for(let k=0;k<3;k++){const v=D[j+k];D[j+k]=(c<0?v*(1+c):v+(255-v)*c*(f.ref==='E93'?.35:.8))+b}
   if(f.verre){const y=i/TX|0,x=i%TX,dansSigle=D[j]>225&&y<Y(1.1),noir=D[j]+D[j+1]+D[j+2]<150;D[j+3]=dansSigle||noir?245:Math.min(255,(y>Y(.47)?46:62)+Math.abs(c)*520)}}
  g.putImageData(I,0,0)})}

function globe(g,x,y,a,b){g.lineWidth=a*.075;g.beginPath();g.ellipse(x,y,a,b,0,0,7);for(const k of [.36,.72]){g.moveTo(x+a*k,y);g.ellipse(x,y,a*k,b,0,0,7)}g.moveTo(x,y-b);g.lineTo(x,y+b);for(const k of [-.62,-.22,.22,.62]){const w=a*Math.sqrt(1-k*k);g.moveTo(x-w,y+b*k);g.lineTo(x+w,y+b*k)}g.stroke()}
const VL=1.86,VH=1.36;
const imprimerVolet=(f,k)=>toileDe(1116,816,g=>{g.fillStyle='#fff';g.fillRect(0,0,1116,816);const a=hasard(9+k);for(let i=0;i<3000;i++){g.fillStyle=`rgba(120,120,120,${a()*.07})`;g.fillRect(a()*1500-400,a()*816,300+a()*900,1)}
 g.strokeStyle=g.fillStyle='#0d0c0e';globe(g,205,190,112,72);g.textBaseline='alphabetic';g.font=`700 46px ${POLICE},sans-serif`;g.fillText('Sami Lemonnier',92,650);g.font=`500 38px ${POLICE},sans-serif`;g.fillText(`Projet ${k+1} sur ${N}`,92,710);barres(g,500,676,146,38,31+k)});

// Dos du disque : une planche avec trois productions du projet
async function peindreDos(fiche,f,k){const im=await Promise.all(fiche.dataset.apercu.split(' ').map(image));await document.fonts.load(`500 52px ${POLICE}`);
 return toileDe(TX,TY,g=>{const a=hasard(41+k),gx=70,gy=170,W=TX-2*gx,B=TY-gy-64;g.fillStyle=f.coque;g.fillRect(0,0,TX,TY);
  g.strokeStyle='#00000038';g.lineWidth=5;g.strokeRect(34,34,TX-68,TY-68);g.strokeStyle=f.sigle;g.save();g.translate(TX-150,102);g.scale(74,74);g.transform(1,0,-.22,1,0,0);g.lineWidth=.3;g.beginPath();g.moveTo(-.02,-.42);g.lineTo(-.8,-.42);g.lineTo(-.8,0);g.lineTo(-.17,0);g.lineTo(-.17,.42);g.lineTo(-.95,.42);g.moveTo(.3,-.57);g.lineTo(.3,.42);g.lineTo(.95,.42);g.stroke();g.restore();
  g.shadowColor='#0008';g.shadowBlur=16;g.shadowOffsetY=4;g.fillStyle=PAPIER;g.fillRect(gx,gy,W,B);g.shadowColor='transparent';
  g.fillStyle=SOMBRE;g.fillRect(gx,gy,W,92);g.fillStyle=PAPIER;g.fillRect(gx+30,gy+32,28,28);barres(g,gx+W-170,gy+26,140,40,61+k);
  // une grande image et deux petites : dessous si elle est large, à côté si elle est haute
  const e=18,m=26,l=W-2*m,h=B-92-2*m,r=im.map(i=>i.width/i.height),pos=[];
  if(r[0]>1){const h1=l/r[0],h2=(l-e)/(r[1]+r[2]);pos.push([0,0,l,h1],[0,h1+e,h2*r[1],h2],[h2*r[1]+e,h1+e,h2*r[2],h2])}
  else{const s=1/r[1]+1/r[2],w2=((l-e)/r[0]-e)/(s+1/r[0]),w1=l-e-w2;pos.push([0,0,w1,w1/r[0]],[w1+e,0,w2,w2/r[1]],[w1+e,w2/r[1]+e,w2,w2/r[2]])}
  const ht=Math.max(...pos.map(p=>p[1]+p[3])),z=Math.min(1,h/ht),ox=gx+m+(l-l*z)/2,oy=gy+92+m+(h-ht*z)/2;g.imageSmoothingQuality='high';
  pos.forEach(([x,y,w,q],i)=>{g.drawImage(im[i],ox+x*z,oy+y*z,w*z,q*z);g.strokeStyle='#12131540';g.lineWidth=2;g.strokeRect(ox+x*z,oy+y*z,w*z,q*z)})})}

const EL=1390,EH=1060;
async function etiquette(fiche,f,k){const lieu=await image(fiche.dataset.lieu);
 return toileDe(EL,EH,g=>{const a=hasard(5+k);g.fillStyle=PAPIER;g.fillRect(0,0,EL,EH);
  const croix=(x,y,c)=>{g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(x-17,y);g.lineTo(x+17,y);g.moveTo(x,y-17);g.lineTo(x,y+17);g.stroke()};
  {const L=EL-56,H=824,e=Math.max(L/lieu.width,H/lieu.height),w=lieu.width*e,h=lieu.height*e;g.save();g.beginPath();g.rect(28,28,L,H);g.clip();g.drawImage(lieu,28+(L-w)/2,28+(H-h)/2,w,h);g.restore();croix(84,84,'#fff');croix(EL-84,84,'#fff')}
  g.fillStyle=SOMBRE;g.fillRect(28,852,EL-56,180);g.fillStyle=PAPIER;g.fillRect(76,922,40,40);g.textBaseline='middle';g.font=`500 74px ${POLICE},sans-serif`;g.fillText(fiche.dataset.nom,148,946);barres(g,EL-250,906,166,72,101+k);
  const I=g.getImageData(0,0,EL,EH),D=I.data;for(let j=0;j<D.length;j+=4){const b=(a()-.5)*7;D[j]+=b;D[j+1]+=b;D[j+2]+=b}g.putImageData(I,0,0)})}

const plateau=()=>toileDe(1024,1024,g=>{const c=512,d=g.createRadialGradient(c,c,60,c,c,512);[[0,'#30343a'],[.2,'#202225'],[.6,'#141617'],[.97,'#26292b'],[1,'#eef0f1']].forEach(a=>d.addColorStop(...a));g.fillStyle=d;g.beginPath();g.arc(c,c,512,0,7);g.fill();
 for(let r=120;r<500;r+=3){g.strokeStyle=`rgba(190,215,225,${.03+.05*Math.sin(r*.7)**2})`;g.lineWidth=1;g.beginPath();g.arc(c,c,r,0,7);g.stroke()}
 g.strokeStyle='#cfe3e8aa';g.lineWidth=2;for(const [r,n,h] of [[462,72,18],[308,48,16]])for(let i=0;i<n;i++){const t=i/n*6.2832;g.beginPath();g.moveTo(c+Math.cos(t)*r,c+Math.sin(t)*r);g.lineTo(c+Math.cos(t)*(r+h),c+Math.sin(t)*(r+h));g.stroke()}
 g.lineWidth=4;for(const r of [490,298,130]){g.strokeStyle='#c9e6ee88';g.beginPath();g.arc(c,c,r,0,7);g.stroke()}for(const [t,w,o] of [[.3,.5,.34],[1.5,.22,.22],[2.5,.62,.3],[3.9,.3,.36],[5.1,.45,.24]]){const s=g.createConicGradient(t,c,c),q=w/6.2832;s.addColorStop(0,'#dff3ff00');s.addColorStop(q/2,`rgba(223,243,255,${o})`);s.addColorStop(q,'#dff3ff00');g.fillStyle=s;g.beginPath();g.arc(c,c,500,0,7);g.arc(c,c,120,0,7,true);g.fill()}
 g.fillStyle='#b9c3c9';g.beginPath();g.arc(c,c,104,0,7);g.fill();g.fillStyle='#3b4248';g.beginPath();g.arc(c,c,38,0,7);g.fill()});
const reflets=()=>toileDe(1024,1024,g=>{const I=g.createImageData(1024,1024),D=I.data;for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){const u=x-512,v=y-512,r=Math.hypot(u,v)/512;if(r>.985||r<.22)continue;const t=Math.atan2(v,u);
 const force=Math.max(0,Math.cos(t*2))**5+.75*Math.max(0,Math.cos(t*3+1.1))**9+.5*Math.max(0,Math.cos(t*5+2.4))**14+.13,h=(r*2.1+t*.16+.55)*6.2832,sillon=.82+.18*Math.sin(r*820),j=(y*1024+x)*4;
 for(let k=0;k<3;k++)D[j+k]=255*Math.min(1,force*sillon*(.44+.46*Math.cos(h-k*2.0944)));D[j+3]=255}g.putImageData(I,0,0)});
const ombre=()=>toileDe(256,256,g=>{const l=256,A=new Float32Array(l*l);for(let y=44;y<212;y++)for(let x=44;x<212;x++)A[y*l+x]=1;const F=flou(flou(flou(A,l,l,9),l,l,9),l,l,9),I=g.createImageData(l,l);for(let i=0;i<A.length;i++)I.data[i*4+3]=F[i]*255;g.putImageData(I,0,0)});

export {POLICE,PAPIER,SOMBRE,toileDe,hasard,image,sigle,barres};
export async function fabriquer(T,parent){
 await Promise.all([500,700].map(n=>document.fonts.load(`${n} 70px ${POLICE}`)));
 const tex=(c,couleur=true)=>{const t=new T.CanvasTexture(c);if(couleur)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 // les formes extrudées ont des UV en unités de scène : on les ramène sur la texture
 const caler=(t,l,h)=>{t.repeat.set(1/l,1/h);t.offset.set(.5,.5);return t};
 const rect=(C,x,y,l,h,r)=>{const s=new C();s.moveTo(x+r,y);s.lineTo(x+l-r,y);s.quadraticCurveTo(x+l,y,x+l,y+r);s.lineTo(x+l,y+h-r);s.quadraticCurveTo(x+l,y+h,x+l-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
 const contour=()=>{const s=new T.Shape(),a=1.78,b=1.86,r=.07,k=.33,e=.045;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,.74);s.lineTo(a-e,.77);s.lineTo(a-e,.93);s.lineTo(a,.96);s.lineTo(a,b-k);s.lineTo(a-k,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,.96);s.lineTo(-a+e,.93);s.lineTo(-a+e,.77);s.lineTo(-a,.74);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);s.holes.push(rect(T.Path,1.51,-1.74,.17,.23,.015),rect(T.Path,-.32,.7,.5,.95,.05));return s};
 const ext=(s,d,b,n=4)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:n,curveSegments:10});
 const gCoque=ext(contour(),.13,.022),gFond=new T.ShapeGeometry(contour()),gDos=(s=>{s.holes.splice(1);return new T.ShapeGeometry(s)})(contour()),sV=rect(T.Shape,-VL/2,-VH/2,VL,VH,.035);sV.holes.push(rect(T.Path,.25,-.53,.46,1.06,.03));
 const gVolet=ext(sV,.05,.014),gEtiq=ext(rect(T.Shape,-1.39,-1.06,2.78,2.12,.05),.012,.007,2),gOmbre=new T.PlaneGeometry(1,1),gPlateau=new T.CircleGeometry(1.7,96),gVis=new T.CylinderGeometry(.052,.058,.03,24).rotateX(Math.PI/2),gFente=new T.BoxGeometry(.07,.014,.006),sOV=rect(T.Shape,-1.31,-.99,2.62,1.98,.02),gBarre=ext(rect(T.Shape,-.026,-.27,.052,.54,.024),.012,.006,3);

 sOV.holes.push(rect(T.Path,.22,-.48,.46,1.06,.03));const gOmbreVolet=new T.ShapeGeometry(sOV),tOmbreVolet=caler(tex(ombre()),2.62,1.98);
 const gZone=new T.PlaneGeometry(3.56,3.72);
 const M=moule(),relief=caler(tex(normales(M.H,TX,TY,7),false),LG,HT),tOmbre=tex(ombre()),tPlateau=tex(plateau()),tReflets=tex(reflets());
 const brosse=caler(tex(toileDe(1024,512,g=>{const a=hasard(3);g.fillStyle='#8a8a8a';g.fillRect(0,0,1024,512);for(let i=0;i<9000;i++){const v=70+a()*140|0;g.fillStyle=`rgba(${v},${v},${v},.16)`;g.fillRect(a()*1500-450,a()*512,300+a()*800,1)}}),false),VL,VH);
 // Plastique transparent : les reflets restent opaques même là où la matière est presque invisible
 const verre=m=>{m.transparent=true;m.depthWrite=false;m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','vec3 refl=max(outgoingLight-totalDiffuse,vec3(0.));float a0=diffuseColor.a,a1=clamp(a0+max(refl.r,max(refl.g,refl.b)),0.,1.);outgoingLight=(totalDiffuse*a0+refl)/max(a1,.001);diffuseColor.a=a1;\n#include <opaque_fragment>')};return m};

 const disques=await Promise.all(PROJETS.map(async(fi,k)=>{
  const f=FINITIONS[fi.classList[1]],G=new T.Group(),R=new T.Group(),couches=[];G.add(R);
  const add=(g,m,x,y,z,ordre=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.userData.ordre=ordre;couches.push(o);R.add(o);return o};
  const noir=o=>new T.MeshBasicMaterial({map:tOmbre,transparent:true,opacity:o,depthWrite:false,toneMapped:false});
  const sol=add(gOmbre,noir(.5),.07,-.13,-.24);sol.scale.set(5.5,5.75,1);G.add(sol);
  const peau=caler(tex(peindre(M,f)),LG,HT);let plat=null,irise=null;
  const face=new T.MeshPhysicalMaterial({map:peau,normalMap:relief,normalScale:new T.Vector2(.9,.9),roughness:f.verre?.16:f.ref==='EST'?.5:.44,clearcoat:f.verre?1:.25,clearcoatRoughness:f.verre?.06:.4,envMapIntensity:f.verre?.55:1}),cote=new T.MeshPhysicalMaterial({color:f.cote,roughness:f.verre?.08:.42,clearcoat:f.verre?1:.3,opacity:f.verre?.42:1,iridescence:0});
  if(f.verre){verre(face);verre(cote);
   add(gFond,new T.MeshBasicMaterial({color:0x26282b,transparent:true,opacity:.5,depthWrite:false}),0,0,-.09,1);
  }
  plat=add(gPlateau,new T.MeshPhysicalMaterial({map:tPlateau,metalness:.55,roughness:.32}),0,0,-.02,2);
  irise=add(gPlateau,new T.MeshBasicMaterial({map:tReflets,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.8}),0,0,-.012,3);
  add(gCoque,[face,cote],0,0,-.07,4);
  const vx=f.vx,vy=1.24;
  const volet=[add(gOmbreVolet,new T.MeshBasicMaterial({map:tOmbreVolet,transparent:true,opacity:.62,depthWrite:false,toneMapped:false}),vx+.03,vy-.05,.088,6),
  add(gVolet,[new T.MeshPhysicalMaterial({color:f.volet,map:caler(tex(imprimerVolet(f,k)),VL,VH),metalness:1,roughness:f.lisse?.3:.5,roughnessMap:f.lisse?null:brosse,bumpMap:brosse,bumpScale:.1,anisotropy:.75}),new T.MeshPhysicalMaterial({color:f.volet,metalness:1,roughness:.22})],vx,vy,.115,7)];volet.forEach(o=>o.userData.x=o.position.x);
  add(gOmbre,noir(f.verre?.45:.35),0,-.68,.0875,6).scale.set(4.16,3.16,1);
  add(gEtiq,[new T.MeshPhysicalMaterial({map:caler(tex(await etiquette(fi,f,k)),2.78,2.12),roughness:.42,clearcoat:.7,clearcoatRoughness:.16,envMapIntensity:.6}),new T.MeshPhysicalMaterial({color:0xf8f9f9,roughness:.4})],0,-.67,.09,7);
  if(f.vis)for(const [x,y] of [[-1.63,.62],[1.63,.44],[-1.63,-1.42],[1.63,-1.42]]){add(gVis,new T.MeshPhysicalMaterial({color:0xb9bcc2,metalness:1,roughness:.3}),x,y,.095,7);const o=add(gFente,new T.MeshBasicMaterial({color:0x111113}),x,y,.111,8);o.rotation.z=x+y}
  if(f.barres)for(const s of [-1,1])add(gBarre,new T.MeshPhysicalMaterial({color:f.barres,emissive:f.barres,emissiveIntensity:.35,roughness:.25,clearcoat:1}),s*1.625,-.1,.088,7);
  // Le dos n'est visible que de derrière ; sa planche se charge quand la page est tranquille
  const dos=add(gDos,new T.MeshPhysicalMaterial({color:f.coque,roughness:.5,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.6,side:T.BackSide}),0,0,-.1,9);
  const planche=async()=>{const t=tex(await peindreDos(fi,f,k));t.wrapS=T.RepeatWrapping;t.repeat.set(-1/LG,1/HT);t.offset.set(.5,.5);dos.material.map=t;dos.material.color.set(0xffffff);dos.material.needsUpdate=true};
  const zone=new T.Mesh(gZone,new T.MeshBasicMaterial({visible:false}));zone.position.z=.12;zone.userData.k=k;G.add(zone);
  parent.add(G);return{G,R,sol,planche,couches,plat,irise,volet,zone,o:0,vo:0,tour:k*2,elan:0,leve:0,a:0,va:0,but:0,b:0,vb:0}}));

 return{disques,tex,caler,rect,ext,verre,tOmbre,gVis,gFente};
}
