// Le lecteur, version détaillée : coque grise, façade noire vitrée, mécanisme visible, bac où les trois disques attendent.
// Il ne connaît que « etat » : quel disque lire, lequel soulever, de face ou de dos, et quoi écrire sur son écran.
import {PROJETS,fabriquer,POLICE,PAPIER,SOMBRE,toileDe,hasard,image,barres} from './disques.js?v=8';
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.min.js';
const mix=(a,b,t)=>a+(b-a)*t,borne=t=>Math.max(0,Math.min(1,t)),doux=t=>t*t*(3-2*t);
const HAUT=2.38,BAS=-2.95,LEVE=HAUT+1.88+.22; // haut et bas de la coque, hauteur où un disque dégage le bac

export async function monter(toile,etat,calme){
 const T=await import(THREE_URL),sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,80),mach=new T.Group(),axe=new T.Group();axe.add(mach);sc.add(axe);
 const rendu=new T.WebGLRenderer({canvas:toile,antialias:true,alpha:true});rendu.toneMapping=T.NeutralToneMapping;
 // Même studio que sur le site : une pièce sombre et des panneaux lumineux pour les reflets
 const st=new T.Scene();st.add(new T.Mesh(new T.SphereGeometry(20,24,16),new T.MeshBasicMaterial({color:0x4a4a4c,side:T.BackSide})));
 for(const [x,y,z,l,h,v] of [[-9,5,7,3,10,8],[8,2,9,1.4,11,7],[0,12,3,13,3,6],[3,-9,6,10,2,1.4],[-3,3,14,1.6,9,3.4],[4.5,-1,14,.7,10,3]]){const m=new T.Mesh(new T.PlaneGeometry(l,h),new T.MeshBasicMaterial({color:new T.Color(v,v,v),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);st.add(m)}
 sc.environment=new T.PMREMGenerator(rendu).fromScene(st,.02).texture;
 const cle=new T.DirectionalLight(0xffffff,1.9);cle.position.set(-4,6,7);sc.add(cle);
 // un liseré vient de l'arrière, à droite, pour détacher la coque des fonds sombres
 const lisere=new T.DirectionalLight(0xffffff,1.05);lisere.position.set(8,3,-1.2);sc.add(lisere);
 const {disques,tex,rect,ext,verre,tOmbre,gVis,gFente,caler}=await fabriquer(T,mach);
 disques.forEach(q=>{q.sol.visible=false;q.e=0;q.arrive=calme.matches?0:1});
 // à l'entrée du site, le lecteur est éteint, de face, et les disques attendent au-dessus
 let nuit=0,noir=0,clarte=1,ecranOn=1,face=false;if(etat.entree){nuit=noir=1;clarte=ecranOn=0;face=true;disques.forEach(q=>{q.arrive=1.55;q.tenu=true})}

 /* ---------- la coque ---------- */
 const pose=(g,m,x=0,y=0,z=0,p=mach)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
 const mat=(c,r=.55,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,clearcoat:.15,clearcoatRoughness:.5,envMapIntensity:.75,...o});
 const uni=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
 // le coin coupé en haut à droite reprend la forme des disques
 const profil=(a,b0,b1,r=.16,k=.34)=>{const s=new T.Shape();s.moveTo(-a+r,b0);s.lineTo(a-r,b0);s.quadraticCurveTo(a,b0,a,b0+r);s.lineTo(a,b1-k);s.lineTo(a-k,b1);s.lineTo(-a+r,b1);s.quadraticCurveTo(-a,b1,-a,b1-r);s.lineTo(-a,b0+r);s.quadraticCurveTo(-a,b0,-a+r,b0);return s};
 const grain=tex(toileDe(256,256,g=>{const a=hasard(11),I=g.createImageData(256,256);for(let i=0;i<65536;i++){const v=96+a()*64+(a()>.93?46:0);I.data.set([v,v,v,255],i*4)}g.putImageData(I,0,0)}),false);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(.9,.9);
 const peint={bumpMap:grain,bumpScale:.55};
 // une vis : un logement sombre, une tête presque à fleur, une fente toujours à 45 degrés
 const metalV=new T.MeshPhysicalMaterial({color:0xc4c7cc,metalness:1,roughness:.32}),gLog=new T.RingGeometry(.03,.056,32),gTete=new T.CylinderGeometry(.036,.043,.012,32).rotateX(Math.PI/2),gFend=new T.BoxGeometry(.062,.013,.004),noirV=new T.MeshBasicMaterial({color:0x0b0c0d,toneMapped:false});
 const visser=(x,y,z,p=mach,e=1)=>{const v=new T.Group();v.position.set(x,y,z);v.scale.setScalar(e);p.add(v);pose(gLog,noirV,0,0,.002,v);pose(gTete,metalV,0,0,.005,v);pose(gFend,noirV,0,0,.0105,v).rotation.z=Math.PI/4};
 const gris=mat(0xa9adb1,.5,peint),grisF=mat(0x85898d,.58,peint),noirM=mat(0x0d0e10,.42,{clearcoat:.5,clearcoatRoughness:.25}),creux=uni(0x060607),metal=new T.MeshPhysicalMaterial({color:0xb9bcc2,metalness:1,roughness:.3});
 const avant=profil(2.44,BAS+.06,HAUT-.06);avant.holes.push(rect(T.Path,-1.98,-2.02,3.96,4.04,.1));
 pose(ext(avant,.56,.06,6),gris,0,0,-.14);
 // le dos est creusé pour recevoir le cadre noir, dont le coin coupé suit celui de la coque
 const corps=profil(2.28,BAS+.12,HAUT-.06),creuxDos=profil(2.11,BAS+.29,HAUT-.23,.08,.24);corps.holes.push(new T.Path(creuxDos.getPoints(10)));
 pose(ext(corps,1.5,.06,6),grisF,0,0,-2.02);
 // entre la façade et le corps, un joint noir creusé par la baie
 const joint=profil(2.33,BAS+.1,HAUT-.02);joint.holes.push(rect(T.Path,-1.98,-2.02,3.96,4.04,.1));
 pose(new T.ExtrudeGeometry(joint,{depth:.3,bevelEnabled:false,curveSegments:10}),mat(0x141517,.7,{envMapIntensity:.5}),0,0,-.48);
 const facade=profil(2.24,BAS+.26,HAUT-.26,.08,.23);facade.holes.push(rect(T.Path,-1.88,-1.94,3.76,3.88,.07));
 pose(ext(facade,.035,.012,3),noirM,0,0,.475);
 // un filet de métal brossé autour de la vitre
 const brosse=tex(toileDe(512,512,g=>{const a=hasard(5);g.fillStyle='#8c8c8c';g.fillRect(0,0,512,512);for(let i=0;i<5200;i++){const v=60+a()*150|0;g.fillStyle=`rgba(${v},${v},${v},.17)`;g.fillRect(a()*760-250,a()*512,160+a()*420,1)}}),false);brosse.wrapS=brosse.wrapT=T.RepeatWrapping;brosse.repeat.set(.5,.5);
 const alu=new T.MeshPhysicalMaterial({color:0xa4a8ad,metalness:1,roughness:.55,roughnessMap:brosse,bumpMap:brosse,bumpScale:.35,envMapIntensity:.8});
 const filet=rect(T.Shape,-1.925,-1.985,3.85,3.97,.09);filet.holes.push(rect(T.Path,-1.88,-1.94,3.76,3.88,.07));pose(ext(filet,.02,.008,2),alu,0,0,.515);
 for(const x of [-1.75,1.75])for(const z of [.05,-1.7])pose(new T.CylinderGeometry(.24,.2,.2,32),mat(0x1a1c1e,.8),x,BAS-.1,z);
 // flancs : deux plaques vissées, des aérations vraiment creusées et le sigle gravé
 const LP=1.4,plaque=rect(T.Shape,-LP/2,-2.72,LP,2.06,.05),haut=rect(T.Shape,-LP/2,-.6,LP,2.46,.05);for(let i=0;i<8;i++)plaque.holes.push(rect(T.Path,-.61+i*.1625,-2.36,.0825,1.34,.041));
 const tranche=mat(0x3f4246,.6,{envMapIntensity:.4}),gPlaque=ext(plaque,.035,.012,3),gHaut=ext(haut,.035,.012,3);
 const grave=tex(toileDe(512,512,g=>{const trait=(c,d)=>{g.save();g.translate(256+d*.5,256+d);g.scale(190,190);g.transform(1,0,-.22,1,0,0);g.lineWidth=.3;g.lineJoin='miter';g.strokeStyle=c;g.beginPath();g.moveTo(-.02,-.42);g.lineTo(-.8,-.42);g.lineTo(-.8,0);g.lineTo(-.17,0);g.lineTo(-.17,.42);g.lineTo(-.95,.42);g.moveTo(.3,-.57);g.lineTo(.3,.42);g.lineTo(.95,.42);g.stroke();g.restore()};trait('rgba(255,255,255,.42)',5);trait('#3b3f43',0)}));
 for(const s of [-1,1]){const F=new T.Group();F.rotation.y=s*Math.PI/2;F.position.set(s*2.343,0,-1.27);mach.add(F);
  pose(gPlaque,[grisF,tranche],0,0,0,F);pose(gHaut,[grisF,tranche],0,0,0,F);pose(new T.PlaneGeometry(1.3,1.5),creux,0,-1.69,.004,F);
  pose(new T.PlaneGeometry(.62,.62),new T.MeshBasicMaterial({map:grave,transparent:true,depthWrite:false,toneMapped:false}),.22*s,1.42,.0482,F);
  for(const [x,y] of [[-.6,-2.62],[.6,-2.62],[-.6,-.76],[.6,-.76],[-.6,1.76],[.6,1.76]])visser(x,y,.0475,F)}
 for(const [x,y] of [[-2.34,-2.79],[2.34,-2.79],[-2.34,2.22],[2.2035,2.0835]])visser(x,y,.4805);
 // le bac et la fente, sur le dessus
 const sur=HAUT+.004,plat=(l,p,m,z,y=sur)=>{const o=pose(new T.PlaneGeometry(l,p),m,0,y,z);o.rotation.x=-Math.PI/2;return o};
 plat(3.8,1.62,creux,-1.1);for(const z of [-.36,-.86,-1.34,-1.84])pose(new T.BoxGeometry(3.8,.07,.05),grisF,0,sur,z);
 plat(3.76,.34,creux,.14);
 // la baie : une plaque de châssis percée, l'axe qui entraîne le CD, une tête de lecture sur deux tiges
 const somb=(c,r=.5,o={})=>new T.MeshPhysicalMaterial({color:c,metalness:.65,roughness:r,envMapIntensity:.5,...o});
 pose(new T.PlaneGeometry(3.96,4.04),creux,0,0,-.455);
 const chassis=rect(T.Shape,-1.98,-2.02,3.96,4.04,.05);chassis.holes.push(rect(T.Path,-.68,-1.86,1.36,1.6,.09),(()=>{const p=new T.Path();p.absarc(0,.1,.68,0,Math.PI*2);return p})());
 const grav=caler(tex(toileDe(1024,1045,g=>{const a=hasard(9),u=1024/3.96,X=x=>512+x*u,Y=y=>522.5-y*u;g.fillStyle='#6d6e70';g.fillRect(0,0,1024,1045);for(let i=0;i<2600;i++){const v=60+a()*110|0;g.fillStyle=`rgba(${v},${v},${v},.1)`;g.fillRect(a()*1024,a()*1400-200,1,120+a()*420)}
  g.lineWidth=3;g.strokeStyle='#d5d7d9';g.fillStyle='#d5d7d9';g.beginPath();g.arc(X(0),Y(.1),1.62*u,0,7);g.stroke();for(let i=0;i<72;i++){const t=i/72*6.2832,r=(i%6?1.66:1.71)*u;g.beginPath();g.moveTo(X(0)+Math.cos(t)*1.62*u,Y(.1)+Math.sin(t)*1.62*u);g.lineTo(X(0)+Math.cos(t)*r,Y(.1)+Math.sin(t)*r);g.stroke()}
  for(let i=0;i<3;i++){g.globalAlpha=1-i*.28;const y=Y(1.3+i*.15);g.beginPath();g.moveTo(X(-.13),y);g.lineTo(X(.13),y);g.lineTo(X(0),y+.1*u);g.fill()}g.globalAlpha=1;
  const d=g.createRadialGradient(512,470,120,512,500,760);d.addColorStop(0,'rgba(0,0,0,0)');d.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=d;g.fillRect(0,0,1024,1045)})),3.96,4.04);
 pose(ext(chassis,.05,.012,3),[somb(0xb9babc,.5,{metalness:.25,envMapIntensity:.85,map:grav,bumpMap:grain,bumpScale:.4}),somb(0x4a4d51,.4)],0,0,-.39);
 for(const [x,y] of [[-1.3,-1.72],[1.3,-1.72],[-1.3,1.66],[1.3,1.66]])visser(x,y,-.327,mach,1.15)
 // deux rails verticaux guident le disque jusqu'aux butées du bas
 for(const s of [-1,1]){pose(ext(rect(T.Shape,-.07,-1.9,.14,3.84,.02),.12,.012,2),alu,s*1.66,0,-.2);pose(new T.BoxGeometry(.035,3.7,.02),creux,s*1.66,.02,-.066);pose(ext(rect(T.Shape,-.24,-.05,.48,.12,.02),.3,.012,2),mat(0x1a1c1e,.85),s*1.05,-1.95,-.08)}
 // l'axe : il avance pour saisir le CD
 const axeM=new T.Group();axeM.position.set(0,.1,-.3);axeM.scale.set(1.38,1.38,1);mach.add(axeM);const rond=(r1,r2,h,m,z)=>{const o=pose(new T.CylinderGeometry(r1,r2,h,64),m,0,0,z,axeM);o.rotation.x=Math.PI/2;return o};
 rond(.45,.46,.07,somb(0x74787d,.38,{envMapIntensity:.9}),0);rond(.385,.385,.075,mat(0x0f1011,.9),0);rond(.2,.23,.16,metal,.06);rond(.07,.09,.05,somb(0x2a2c2f,.4),.16);
 for(let i=0;i<3;i++){const t=i*2.094;pose(new T.SphereGeometry(.035,16,12),metal,Math.cos(t)*.2,Math.sin(t)*.2,.09,axeM)}for(let i=0;i<24;i++){const t=i*.2618,b=pose(new T.BoxGeometry(.03,.012,.004),uni(0xb9bcc0),Math.cos(t)*.42,Math.sin(t)*.42,.037,axeM);b.rotation.z=t}
 // la tête de lecture
 for(const s of [-1,1]){const o=pose(new T.CylinderGeometry(.028,.028,1.5,20),metal,s*.5,-1.1,-.36)}
 const tete=new T.Group();tete.position.set(0,-.95,-.33);tete.scale.set(1.24,1.24,1.1);mach.add(tete);
 pose(ext(rect(T.Shape,-.47,-.2,.94,.4,.05),.07,.014,3),somb(0xa9adb1,.4,{metalness:.35,envMapIntensity:.9}),0,0,-.02,tete);pose(ext(rect(T.Shape,-.2,-.15,.4,.3,.03),.05,.01,2),mat(0x141517,.5),0,0,.06,tete);
 const len=pose(new T.SphereGeometry(.12,32,20),new T.MeshPhysicalMaterial({color:0x0c0d0f,metalness:.3,roughness:.03,clearcoat:1,envMapIntensity:1.5}),0,0,.115,tete);len.scale.z=.42;pose(new T.TorusGeometry(.125,.014,12,40),metal,0,0,.125,tete);
 for(const s of [-1,1])visser(s*.35,0,.0645,tete,.8);
 // deux griffes sortent des bords et se referment sur le disque, sous son volet
 const gGriffe=(()=>{const s=new T.Shape();s.moveTo(0,-.12);s.lineTo(.07,-.21);s.lineTo(.47,-.21);s.lineTo(.47,.21);s.lineTo(.07,.21);s.lineTo(0,.12);s.closePath();return ext(s,.045,.012,3)})();
 const griffes=[-1,1].map(s=>{const o=new T.Group();o.rotation.z=s>0?0:Math.PI;o.position.set(s*1.93,-.86,.285);mach.add(o);pose(gGriffe,mat(0xc9ccd0,.4,{clearcoat:.4}),0,0,0,o);visser(.16,0,.0575,o,.9);return{o,s}});
 // la lumière du bac, au-dessus de la vitre
 const spot=new T.PointLight(0xffffff,0,5.5,1.1);spot.position.set(0,1.72,.36);mach.add(spot);
 // ombre portée du cadre sur ce qui est derrière la vitre
 const cadre=toileDe(512,512,g=>{for(const [x0,y0,x1,y1,o] of [[0,0,0,90,.6],[0,0,60,0,.55],[512,0,470,0,.4],[0,512,0,470,.35]]){const d=g.createLinearGradient(x0,y0,x1,y1);d.addColorStop(0,`rgba(0,0,0,${o})`);d.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=d;g.fillRect(0,0,512,512)}});
 pose(new T.PlaneGeometry(3.94,4.02),new T.MeshBasicMaterial({map:tex(cadre),transparent:true,depthWrite:false,toneMapped:false}),0,0,.4).renderOrder=60;
 // la vitre, avec un reflet en biais
 const vitre=pose(new T.PlaneGeometry(3.9,3.98),verre(new T.MeshPhysicalMaterial({color:0x0a0a0a,roughness:.04,opacity:.03,envMapIntensity:.5})),0,0,.455);vitre.renderOrder=61;
 const biais=toileDe(512,512,g=>{const d=g.createLinearGradient(0,0,512,512);for(const [p,o] of [[.1,0],[.16,.34],[.27,.2],[.28,0],[.32,0],[.33,.15],[.37,.09],[.38,0]])d.addColorStop(p,`rgba(255,255,255,${o})`);g.fillStyle=d;g.fillRect(0,0,512,512)});
 pose(new T.PlaneGeometry(3.76,3.88),new T.MeshBasicMaterial({map:tex(biais),transparent:true,opacity:.5,depthWrite:false,toneMapped:false}),0,0,.46).renderOrder=62;
 // la lampe de la baie s'allume quand un disque est lu
 const lueur=toileDe(256,256,g=>{const d=g.createLinearGradient(0,0,0,256);d.addColorStop(0,'rgba(255,255,255,.55)');d.addColorStop(.5,'rgba(255,255,255,.08)');d.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=d;g.fillRect(0,0,256,256)});
 const lampe=pose(new T.PlaneGeometry(3.76,3.88),new T.MeshBasicMaterial({map:tex(lueur),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),0,0,-.3);
 const neon=pose(new T.BoxGeometry(3.3,.035,.03),uni(0x3a3d40),0,1.9,.43);
 const texte=(l,h,f)=>new T.MeshBasicMaterial({map:tex(toileDe(l,h,f)),transparent:true,depthWrite:false,toneMapped:false});
 const temoin=pose(new T.CylinderGeometry(.045,.045,.02,24).rotateX(Math.PI/2),uni(0x55585c),1.5,2.03,.53);

 /* ---------- l'écran et les trois boutons ---------- */
 const EC=toileDe(1180,232),g=EC.getContext('2d'),tEc=tex(EC),yP=-2.325;
 pose(ext(rect(T.Shape,-1.42,-.29,2.84,.58,.03),.012,.008,2),mat(0x2a2c2f,.5),-.72,yP,.505);
 const mEc=new T.MeshBasicMaterial({map:tEc,toneMapped:false});pose(new T.PlaneGeometry(2.76,.5427),mEc,-.72,yP,.53);
 let ecrit='';const ecrire=()=>{const p=etat.avance==null?-1:Math.round(etat.avance*48),c=etat.texte+'|'+(etat.droite||'')+'|'+p;if(c===ecrit)return false;ecrit=c;
  g.fillStyle='#eceeef';g.fillRect(0,0,1180,232);g.fillStyle=SOMBRE;g.fillRect(40,80,44,44);g.textBaseline='middle';g.font=`500 78px ${POLICE},sans-serif`;const l=etat.droite?890:1030;let s=78;while(g.measureText(etat.texte).width>l&&s>44){s-=4;g.font=`500 ${s}px ${POLICE},sans-serif`}g.fillText(etat.texte,112,106);
  if(etat.droite){g.font=`500 60px ${POLICE},sans-serif`;g.textAlign='right';g.fillText(etat.droite,1140,106);g.textAlign='left'}
  for(let i=0;i<48;i++){g.globalAlpha=i<p?1:.2;g.fillRect(40+i*22.95,184,15,18)}g.globalAlpha=1;tEc.needsUpdate=true;return true};
 const icone=f=>texte(128,128,g=>{g.fillStyle='#121315';g.beginPath();f(g);g.fill()});
 const touches=[['prec',.99,g=>{g.moveTo(84,30);g.lineTo(84,98);g.lineTo(36,64)}],['suiv',1.41,g=>{g.moveTo(44,30);g.lineTo(44,98);g.lineTo(92,64)}],['ejecter',1.87,g=>{g.moveTo(64,28);g.lineTo(104,74);g.lineTo(24,74);g.rect(24,86,80,14)}]].map(([role,x,f])=>{const b=new T.Group();b.position.set(x,yP,.5);mach.add(b);
  pose(ext(rect(T.Shape,-.165,-.24,.33,.48,.04),.05,.018,3),mat(0xc2c5c8,.45),0,0,0,b);pose(new T.PlaneGeometry(.26,.26),icone(f),0,0,.071,b);const z=pose(new T.PlaneGeometry(.42,.6),new T.MeshBasicMaterial({visible:false}),0,0,.09,b);z.userData.role=role;return{role,b,z,h:0}});

 /* ---------- le dos : la fiche Profil ---------- */
 const portrait=await image('images/accueil/portrait.jpg').catch(()=>null);
 const profilT=toileDe(1000,1290,g=>{g.fillStyle=PAPIER;g.fillRect(0,0,1000,1290);
  if(portrait){const h=880*portrait.height/portrait.width;g.save();g.beginPath();g.rect(0,84,1000,900);g.clip();g.filter='brightness(1.08)';g.drawImage(portrait,60,130,880,h);g.restore();g.filter='none';g.fillStyle='#12131512';for(let y=84;y<984;y+=8)g.fillRect(0,y,1000,2)}
  g.fillStyle=SOMBRE;g.fillRect(0,0,1000,84);g.fillRect(0,984,1000,4);g.fillStyle=PAPIER;g.fillRect(36,30,26,26);g.textBaseline='middle';g.font=`500 40px ${POLICE},sans-serif`;g.fillText('Profil',86,44);
  g.fillStyle='#121315';[['Formation','Master, Paris 8'],['Recherche','Stage ou alternance'],['Ville','Clichy-sous-Bois']].forEach(([a,b],i)=>{const y=1044+i*82;g.textAlign='left';g.font=`400 42px ${POLICE},sans-serif`;g.fillText(a,40,y);g.textAlign='right';g.font=`700 42px ${POLICE},sans-serif`;g.fillText(b,960,y)})});
 const dosG=new T.Group(),YP=(BAS+.29+HAUT-.23)/2;dosG.rotation.y=Math.PI;dosG.position.z=-2.02;mach.add(dosG);
 const fond=pose(new T.ShapeGeometry(creuxDos,10),new T.MeshPhysicalMaterial({color:0x0d0e10,roughness:.42,clearcoat:.5,clearcoatRoughness:.25,envMapIntensity:.75,side:T.BackSide}),0,0,0,dosG);fond.rotation.y=Math.PI;for(const [x,y] of [[-2.19,-2.74],[2.19,-2.74],[2.19,2.23],[-2.05,2.09]])visser(x,y,.0605,dosG);
 pose(ext(rect(T.Shape,-1.67,-2.149,3.34,4.298,.03),.02,.006,2),mat(0xf0f1f2,.5),0,YP,.006,dosG);
 pose(new T.PlaneGeometry(3.3,4.257),new T.MeshPhysicalMaterial({map:tex(profilT),roughness:.45,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.45}),0,YP,.0335,dosG);
 for(const s of [-1,1])for(let i=0;i<14;i++)pose(new T.BoxGeometry(.24,.05,.02),mat(0x3a3d40,.6),s*1.89,YP+1.69-i*.26,.006,dosG);
 // ombre au sol
 const sol=pose(new T.PlaneGeometry(7.6,4.6),new T.MeshBasicMaterial({map:tOmbre,transparent:true,opacity:.42,depthWrite:false,toneMapped:false}),0,BAS-.2,-.75);sol.rotation.x=-Math.PI/2;sol.renderOrder=-50;

 /* ---------- place des disques ---------- */
 const BAC=[{x:-.07,y:HAUT+2.05-1.88,z:-.61,rz:.016},{x:.07,y:HAUT+2.34-1.88,z:-1.1,rz:-.02},{x:-.02,y:HAUT+2.63-1.88,z:-1.59,rz:.014}],DANS=.16;
 // 0 : rangé dans le bac. Il se lève, avance, puis descend derrière la vitre. 1 : en place.
 function placer(q,k){const r=BAC[k],e=q.e,a=doux(borne(e/.36)),b=doux(borne((e-.3)/.28)),c=borne((e-.55)/.45)**1.8;
  q.G.position.set(mix(r.x,0,b),mix(mix(r.y,LEVE,a),0,c)+q.leve*.5*(1-a)+q.arrive*3.4,mix(r.z,DANS,b));q.G.rotation.set(-.03*(1-b),0,r.rz*(1-b));
  const ordre=q.G.position.z*10;for(const o of q.couches)o.renderOrder=ordre+o.userData.ordre*.1;for(const o of q.volet)o.position.x=o.userData.x-.55*q.o;q.plat.rotation.z=-q.tour;q.irise.rotation.z=.4-q.tour*.6+axe.rotation.y*2}

 /* ---------- boucle : ne calcule que s'il se passe quelque chose ---------- */
 let L=0,H=0,boucle=0,avantT=0,lum=0,serre=0,lect=0,choc=0,vChoc=0,ang=base(),vAng=0,sx=0,sy=0,cx=0,cy=0,prise=null,montre=true,energie=0,lu=0;const attentes=[];
 function base(){return face?0:etat.dos?Math.PI+.34:-.36}
 function taille(){const d=Math.min(devicePixelRatio||1,2);if(!toile.clientWidth||!toile.clientHeight)return;L=toile.clientWidth;H=toile.clientHeight;rendu.setPixelRatio(d);rendu.setSize(L,H,false);cadrer(L/H)}
 function cadrer(a){cam.aspect=a;cam.position.z=Math.max(9.35/.4617,6.9/(.4617*a));cam.updateProjectionMatrix()}
 mach.position.set(0,-.74,.75);
 function peindre(){rendu.toneMappingExposure=mix(1,.17,nuit);lisere.intensity=mix(1.05,13,nuit);mEc.color.setScalar(clarte);axe.rotation.set(.15-sy*.035,ang+sx*.07,0);axe.position.y=choc;disques.forEach(placer);lampe.material.opacity=lum*.5;spot.intensity=.9+lum*3.4;for(const g of griffes)g.o.position.x=g.s*mix(1.93,1.6,serre);axeM.position.z=mix(-.3,-.17,serre);axeM.rotation.z=-(disques.find(q=>q.e===1)?.tour??0);tete.position.y=mix(-.95,-1.52,lect);neon.material.color.setScalar(.05+lum*.95);temoin.material.color.setScalar(.09+lum*.91);for(const t of touches)t.b.position.z=.5-t.h*.035;rendu.render(sc,cam)}
 function pas(ms){boucle=0;if(!montre)return;const t=ms/1000,dt=Math.min(.033,Math.max(.001,t-avantT||.016));avantT=t;const vif=!calme.matches,cible=etat.cible;let bouge=ecrire();
  disques.forEach((q,k)=>{const but=k===cible?1:0,e0=q.e;
   if(!vif){q.e=but;q.arrive=0;q.leve=etat.leve===k&&!but?1:0;q.o=but;return}
   // un disque attend au-dessus du bac tant que l'autre n'a pas quitté la vitre
   const libre=disques.every(a=>a===q||a.e<.32);if(but>q.e)q.e=Math.min(libre?1:Math.max(.3,Math.min(q.e,.3)),q.e+dt/.78);else if(but<q.e&&!(q.e===1&&serre>.35))q.e=Math.max(0,q.e-dt/.62);if(!libre&&but&&q.e>.3&&e0<=.3)q.e=.3;
   if(q.e===1&&e0<1){vChoc=-1.5;lu=t}
   if(q.tenu);else if(q.chute!=null){q.chute+=dt*24;q.arrive-=q.chute*dt;if(q.arrive<=0){q.arrive=0;q.chute=null;vChoc-=1;q.touche?.()}}
   else{q.arrive+=(0-q.arrive)*Math.min(1,dt*(7-k));if(q.arrive<.002)q.arrive=0}
   const lv=etat.leve===k&&!but?1:0;q.leve+=(lv-q.leve)*Math.min(1,dt*12);if(Math.abs(lv-q.leve)<.003)q.leve=lv;
   const o=but&&q.e===1&&t-lu>.16?1:0;q.vo+=((o-q.o)*190-q.vo*21)*dt;q.o=Math.max(-.02,Math.min(1.03,q.o+q.vo*dt));if(Math.abs(o-q.o)<.004&&Math.abs(q.vo)<.02){q.o=o;q.vo=0}
   // le CD tourne à l'arrivée du disque, puis quand on fait défiler la page
   const v=o?(t-lu<4?2.8:Math.min(3.2,energie)):0;q.elan+=(v-q.elan)*Math.min(1,dt*(v>q.elan?3:1.4));if(q.elan<.02&&!v)q.elan=0;q.tour+=q.elan*dt;
   if(q.e!==e0||q.e!==but||q.arrive||q.leve!==lv||q.o!==o||q.elan||(but&&t-lu<4.2))bouge=true});
  nuit+=(noir-nuit)*Math.min(1,dt*9);if(Math.abs(noir-nuit)>.004)bouge=true;else nuit=noir;clarte+=(ecranOn-clarte)*Math.min(1,dt*16);if(Math.abs(ecranOn-clarte)>.004)bouge=true;else clarte=ecranOn;
 energie*=Math.exp(-dt*2.2);if(energie>.05)bouge=true;else energie=0;
  const lire=disques.some(q=>q.e===1)?1:0;lum+=(lire-lum)*(vif?Math.min(1,dt*9):1);if(Math.abs(lire-lum)>.004)bouge=true;else lum=lire;
  // les griffes se ferment quand le disque touche le fond, et s'ouvrent avant qu'il reparte ; la tête suit la lecture
  const tenu=disques[cible]?.e===1?1:0,va=tenu?etat.avance??0:0;serre+=(tenu-serre)*(vif?Math.min(1,dt*(tenu?15:22)):1);if(Math.abs(tenu-serre)>.004)bouge=true;else serre=tenu;lect+=(va-lect)*(vif?Math.min(1,dt*5):1);if(Math.abs(va-lect)>.004)bouge=true;else lect=va;
  if(vif){vChoc+=(-choc*420-vChoc*17)*dt;choc+=vChoc*dt;if(Math.abs(choc)+Math.abs(vChoc)<.002)choc=vChoc=0;else bouge=true}
  if(!prise){let b=base();b+=Math.round((ang-b)/6.28319)*6.28319;if(!vif){ang=b;vAng=0}else{vAng+=((b-ang)*34-vAng*10.5)*dt;ang+=vAng*dt;if(Math.abs(b-ang)+Math.abs(vAng)<.0015){ang=b;vAng=0}else bouge=true}}
  if(!vif)cx=cy=0;sx+=(cx-sx)*.07;sy+=(cy-sy)*.07;if(Math.abs(cx-sx)+Math.abs(cy-sy)>.003)bouge=true;
  for(const c of touches){const b=c.role===survol?1:0;c.h+=(b-c.h)*Math.min(1,dt*18);if(Math.abs(b-c.h)>.01)bouge=true;else c.h=b}
  peindre();for(let i=attentes.length;i--;)if(attentes[i].k===cible&&disques[attentes[i].k].e>=.93)attentes.splice(i,1)[0].ok();
  if(bouge||prise)reveil()}
 const reveil=()=>{if(!boucle&&montre)boucle=requestAnimationFrame(pas)};

 /* ---------- souris ---------- */
 const rayon=new T.Raycaster(),pt=new T.Vector2(),mur=pose(new T.BoxGeometry(4.9,5.2,2.6),new T.MeshBasicMaterial({visible:false}),0,-.33,-.81),fenetre=pose(new T.PlaneGeometry(3.76,3.88),new T.MeshBasicMaterial({visible:false}),0,0,.52);
 let survol='';
 // Renvoie {k} pour un disque, {role} pour une touche, {corps} pour la coque, ou rien
 const viser=e=>{const r=toile.getBoundingClientRect();rayon.setFromCamera(pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);const h=rayon.intersectObjects([...touches.map(t=>t.z),fenetre,...disques.map(q=>q.zone),mur])[0]?.object;if(!h)return null;
  if(h.userData.role)return{role:h.userData.role};if(h===fenetre)return etat.cible>=0?{k:etat.cible}:{corps:true};if(h===mur)return{corps:true};return{k:h.userData.k}};
 const survoler=r=>{if(r!==survol){survol=r;reveil()}};
 const pointer=(x,y)=>{cx=x;cy=y;reveil()};
 const saisir=x=>{prise={x,a:ang};vAng=0},tirer=x=>{const a=prise.a+(x-prise.x)*.0085;vAng=mix(vAng,(a-ang)*60,.4);ang=a;reveil()},lacher=()=>{prise=null;vAng=Math.max(-8,Math.min(8,vAng));reveil()};

 ecrire();disques.forEach((q,k)=>{if(k===etat.cible){q.e=1;q.o=1;q.arrive=0;lum=serre=1;lu=performance.now()/1000}});
 new ResizeObserver(()=>{taille();peindre();reveil()}).observe(toile);taille();rendu.compile(sc,cam);peindre();
 document.addEventListener('visibilitychange',()=>{montre=!document.hidden;reveil()});
 (window.requestIdleCallback||setTimeout)(async()=>{for(const q of disques){await q.planche().catch(()=>{});reveil()}});
 reveil();
 return{reveil,viser,
 // l'entrée : l'écran, puis la lumière, puis chaque disque (promesse tenue quand il touche le bac)
 ecran(){ecranOn=1;reveil()},allumer(){ecranOn=1;noir=0;face=false;reveil()},tomber:k=>new Promise(ok=>{const q=disques[k];q.tenu=false;q.chute=0;q.touche=ok;reveil()}),
 survoler,pointer,saisir,tirer,lacher,defile:v=>{energie=Math.min(3.2,energie+v);reveil()},
  // promesse tenue quand le disque k est derrière la vitre
  insere:k=>disques[k].e>=.93?Promise.resolve():new Promise(ok=>{attentes.push({k,ok});setTimeout(ok,2200);reveil()}),
  montrer:v=>{montre=v;reveil()},
  image(k,l,h,eteint){montre=false;disques.forEach((q,i)=>{q.e=i===k?1:0;q.o=q.e;q.arrive=q.leve=0;q.tour=i*2+.6});lum=serre=k>=0?1:0;lect=etat.avance??0;ecrire();sx=sy=choc=0;if(eteint){nuit=1;clarte=0;face=true;disques.forEach(q=>q.arrive=1.55)}ang=base();rendu.setPixelRatio(1);rendu.setSize(l,h,false);cadrer(l/h);peindre();const c=toileDe(l,h);c.getContext('2d').drawImage(toile,0,0);return c.toDataURL('image/webp',.86)}};
}
