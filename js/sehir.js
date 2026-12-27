/* ===== Kompleks, şehir, trafik =====
   +x ekranda sağ-aşağı, +z sol-aşağı. Kavşak (30,22).                    */
const CARPISMA=[];
const engel=(x,z,w,d)=>CARPISMA.push([x-w/2,z-d/2,x+w/2,z+d/2]);
const sehir=new V.Group();sahne.add(sehir);
function duzlem(x,z,w,d,y,m,tekrar,g=sehir){const geo=new V.PlaneGeometry(w,d);if(tekrar){const u=geo.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/tekrar,u.getY(i)*d/tekrar)}const o=ekle(g,geo,m,x,y,z);o.rotation.x=-Math.PI/2;o.castShadow=false;return o}
const siyah=M_('#1d2129',{metalness:.6,roughness:.35}),beyaz=M_('#eef0f3'),duvarM=M_('#c6c9d0'),sari=M_('#f5c838',{roughness:.45}),mavi=M_('#2f86d6',{metalness:.35,roughness:.3}),gri=M_('#8a909b',{metalness:.5,roughness:.4});
const camM=new V.MeshPhysicalMaterial({color:0x8fb4c8,transparent:true,opacity:.22,roughness:.02,metalness:.55,envMapIntensity:2,depthWrite:false,side:V.DoubleSide});
const isikliCamlar=new V.MeshStandardMaterial({color:0x1b3348,metalness:.85,roughness:.06,emissive:0xffd591,emissiveIntensity:0});
const ledM=new V.MeshBasicMaterial({color:0x7af2ff,toneMapped:false});
const neonlar=[];
function yazi(g,metin,renk,zemin,x,y,z,w,ry=0){const t=doku(tuval(512,128,c=>{c.fillStyle=zemin;c.fillRect(0,0,512,128);let p=74;do{c.font=`900 ${p}px system-ui,sans-serif`;p-=4}while(c.measureText(metin).width>470);c.textAlign='center';c.textBaseline='middle';c.fillStyle=renk;c.fillText(metin,256,68)}));
 const m=ekle(g,new V.PlaneGeometry(w,w/4),new V.MeshBasicMaterial({map:t,toneMapped:false,color:0xd8d8d8}),x,y,z);m.rotation.y=ry;m.castShadow=false;return m}

/* ---------- zemin ve yollar ---------- */
duzlem(10,10,700,700,-.09,ZEMIN.cim,26);
const YOL_A=22,YOL_B=30;
function yolParcasi(x,z,boy,dik,y){const geo=new V.PlaneGeometry(boy,12),u=geo.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*boy/36);geo.rotateX(-Math.PI/2);if(dik)geo.rotateY(Math.PI/2);const o=ekle(sehir,geo,ZEMIN.yol,x,y,z);o.castShadow=false}
yolParcasi((-160+24)/2,YOL_A,184,false,-.02);yolParcasi((36+200)/2,YOL_A,164,false,-.02);
yolParcasi(YOL_B,(-120+16)/2,136,true,-.02);yolParcasi(YOL_B,(28+150)/2,122,true,-.02);
duzlem(YOL_B,YOL_A,12,12,-.02,ZEMIN.kavsak);
const cizgi=(x,z,w,d,m=beyaz)=>kutu(sehir,w,.012,d,m,x,-.008,z).castShadow=false;
for(let x=-120;x<160;x+=4){if(x>17&&x<42)continue;cizgi(x,YOL_A,2.2,.14)}
for(let z=-90;z<110;z+=4){if(z>9&&z<34)continue;cizgi(YOL_B,z,.14,2.2)}
for(const s of[-1,1]){for(let i=-4.8;i<=4.8;i+=1.2){cizgi(YOL_B+s*7.6,YOL_A+i,2.4,.55);cizgi(YOL_B+i,YOL_A+s*7.6,.55,2.4)}}
cizgi(YOL_B+9.4,19,.35,5.6);cizgi(YOL_B-9.4,25,.35,5.6);cizgi(27,YOL_A-9.4,5.6,.35);cizgi(33,YOL_A+9.4,5.6,.35);
/* kaldırımlar + bordür */
const kaldirim=(x,z,w,d)=>{duzlem(x,z,w,d,.012,ZEMIN.kaldirim,3.2)};
const bordur=(x,z,w,d)=>kutu(sehir,w,.14,d,M_('#e9e6dc'),x,.05,z);
kaldirim(-58,14.75,164,2.5);bordur(-58,16,164,.22);kaldirim(22.75,-52,2.5,136);bordur(24,-44,.22,120);
kaldirim(-58,29.25,164,2.5);bordur(-58,28,164,.22);kaldirim(22.75,89,2.5,122);bordur(24,89,.22,122);
kaldirim(37.25,-52,2.5,136);bordur(36,-52,.22,136);kaldirim(100,14.75,128,2.5);bordur(100,16,128,.22);
kaldirim(100,29.25,128,2.5);bordur(100,28,128,.22);kaldirim(37.25,89,2.5,122);bordur(36,89,.22,122);
/* köşe pahları */
for(const[x,z]of[[22.75,14.75],[37.25,14.75],[22.75,29.25],[37.25,29.25]])kaldirim(x,z,2.5,2.5);

/* ---------- ana kompleks ---------- */
const G={x1:-24,x2:20,z1:-20,z2:8};
const zeminServis=new V.MeshStandardMaterial({map:doku(tuval(256,256,g=>{g.fillStyle='#2b2f37';g.fillRect(0,0,256,256);benek(g,256,256,7000,.14);for(let i=0;i<7;i++)leke(g,R(0,256),R(0,256),R(6,24),'rgba(0,0,0,.5)')}),3,5),roughness:.72,metalness:.15});
const parke=new V.MeshStandardMaterial({map:doku(tuval(512,512,g=>{for(let y=0;y<16;y++){let x=-R(0,200);while(x<512){const u=R(110,230);g.fillStyle=`hsl(${R(33,38)},${R(48,60)}%,${R(64,73)}%)`;g.fillRect(x,y*32,u,32);g.strokeStyle='rgba(120,80,35,.22)';for(let i=0;i<5;i++){g.beginPath();g.moveTo(x+2,y*32+R(3,29));g.bezierCurveTo(x+u*.3,y*32+R(3,29),x+u*.6,y*32+R(3,29),x+u-2,y*32+R(3,29));g.stroke()}g.fillStyle='rgba(90,60,28,.55)';g.fillRect(x,y*32,2,32);x+=u}g.fillStyle='rgba(90,60,28,.5)';g.fillRect(0,y*32,512,1.5)}}),2.2,3),roughness:.34,metalness:.05,envMapIntensity:.7});
const hali=new V.MeshStandardMaterial({map:doku(tuval(256,256,g=>{g.fillStyle='#c9262b';g.fillRect(0,0,256,256);benek(g,256,256,9000,.22)}),3,7),roughness:1});
kabartmaEkle(parke,6);kabartmaEkle(hali,4);kabartmaEkle(zeminServis,4);
duzlem(-16,-6,16,28,.02,zeminServis);duzlem(1,-6,18,28,.022,parke);duzlem(15,-6,10,28,.024,hali);
duzlem(1,6.2,18,3.6,.03,zeminServis);
/* arka (tam duvar) yüzler */
function duvar(x,z,w,d,h){kutu(sehir,w,h,d,duvarM,x,h/2,z);kutu(sehir,w+.1,.14,d+.1,M_('#9ea3ad'),x,h+.07,z);karOrtusu(x,h+.2,z,w,d);engel(x,z,w,d)}
duvar((G.x1+G.x2)/2,G.z1-.2,G.x2-G.x1+.8,.4,4.4);duvar(G.x1-.2,(G.z1+G.z2)/2,.4,G.z2-G.z1,4.4);
/* cam giydirme cephe: siyah doğramalar */
function camDuvar(x1,z1,x2,z2,h=3.3,carpar=true){const boy=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(boy/1.85)),dx=(x2-x1)/boy,dz=(z2-z1)/boy,ry=-Math.atan2(dz,dx),ox=(x1+x2)/2,oz=(z1+z2)/2;
 for(let i=0;i<=n;i++){const t=i/n;kutu(sehir,.16,h,.18,siyah,x1+(x2-x1)*t,h/2,z1+(z2-z1)*t).rotation.y=ry}
 for(const y of[.1,h-.08]){kutu(sehir,boy,.18,.2,siyah,ox,y,oz).rotation.y=ry}
 const c=kutu(sehir,boy,h-.2,.04,camM,ox,h/2,oz);c.rotation.y=ry;c.castShadow=false;
 if(carpar)engel(ox,oz,Math.abs(x2-x1)+.3,Math.abs(z2-z1)+.3)}
const KAPI={x1:-1,x2:5.4},GIRIS={x1:-14.5,x2:-9};
camDuvar(G.x1,G.z2,GIRIS.x1,G.z2);camDuvar(GIRIS.x2,G.z2,KAPI.x1,G.z2);camDuvar(KAPI.x2,G.z2,G.x2,G.z2);camDuvar(G.x2,G.z1,G.x2,G.z2);
/* servis ile galeri arası */
camDuvar(-8,-13,-8,2.5);
/* servis girişi direkleri */
for(const x of[GIRIS.x1,GIRIS.x2])kutu(sehir,.3,3.5,.3,sari,x,1.75,G.z2);
kutu(sehir,GIRIS.x2-GIRIS.x1+.4,.45,.35,siyah,(GIRIS.x1+GIRIS.x2)/2,3.55,G.z2);
yazi(sehir,'SERVİS GİRİŞİ','#ffd23f','#1d2129',(GIRIS.x1+GIRIS.x2)/2,3.56,G.z2+.19,1.7);
/* ana giriş: metal kepenk */
const kepenk=new V.Group();sahne.add(kepenk);
for(let i=0;i<10;i++)kutu(kepenk,KAPI.x2-KAPI.x1-.2,.2,.08,gri,(KAPI.x1+KAPI.x2)/2,.2+i*.31,G.z2);birlestir(kepenk);
for(const x of[KAPI.x1,KAPI.x2])kutu(sehir,.26,3.7,.3,siyah,x,1.85,G.z2);kutu(sehir,KAPI.x2-KAPI.x1+.3,.5,.42,siyah,(KAPI.x1+KAPI.x2)/2,3.62,G.z2);
let kepenkAcik=0;
function kepenkGuncelle(dt,arabaPos){const yakin=arabaPos&&Math.abs(arabaPos.x-2.2)<6&&Math.abs(arabaPos.z-G.z2)<9;kepenkAcik+=((yakin?1:0)-kepenkAcik)*Math.min(1,dt*3.5);kepenk.scale.y=1-kepenkAcik*.93;kepenk.position.y=kepenkAcik*3.2}
/* müşteri ofisi / bekleme salonu */
(()=>{const x1=-13,x2=0,z1=G.z1,z2=-13;duzlem((x1+x2)/2,(z1+z2)/2,x2-x1,z2-z1,.05,M_('#23262e',{roughness:.5}));
 camDuvar(x1,z2,-6,z2,3.6);camDuvar(-4,z2,x2,z2,3.6);camDuvar(x2,z1,x2,z2,3.6);camDuvar(x1,z1,x1,z2,3.6);engel(-5,z2,2,.3);
 for(const[x,z,w,d]of[[(x1+x2)/2,z2,x2-x1+.3,.34],[x2,(z1+z2)/2,.34,z2-z1],[x1,(z1+z2)/2,.34,z2-z1]]){kutu(sehir,w,.3,d,beyaz,x,3.75,z);kutu(sehir,w+.06,.12,d+.06,ledM,x,3.55,z).castShadow=false}
 const koltuk=new V.Group(),deri=M_('#8a4f28',{roughness:.42}),kx=-7,kz=-18.4;
 yuvarlak(koltuk,3.4,.45,1.1,deri,kx,.42,kz,.12);yuvarlak(koltuk,3.4,.85,.34,deri,kx,.9,kz-.55,.1);for(const d of[-1.8,1.8])yuvarlak(koltuk,.34,.75,1.2,deri,kx+d,.55,kz,.1);
 for(const d of[-.55,.55])kutu(koltuk,.04,.47,1.1,M_('#6c3c1c'),kx+d,.43,kz);
 sahne.add(koltuk);modelDegistir('proplar.koltuk',koltuk,kx,kz);
 silindir(sehir,.75,.75,.1,M_('#caa06a',{roughness:.25}),-7,.55,-16.3);silindir(sehir,.08,.35,.55,siyah,-7,.27,-16.3);
 for(const x of[-11.6,-2]){kutu(sehir,.9,1.5,.7,M_('#2e8a62',{metalness:.3}),x,.75,-19.1);for(let i=0;i<3;i++)kutu(sehir,.6,.07,.02,beyaz,x,.5+i*.35,-18.74)}
 for(const[x,z]of[[-12.2,-14],[-1,-19],[-1,-14]])saksi(x,z,.9);
 const saat=silindir(sehir,.6,.6,.12,M_('#7b4fa8'),-6,3.4,G.z1+.1);saat.rotation.x=Math.PI/2;yazi(sehir,'MÜŞTERİ SALONU','#7af2ff','#1d2129',-6.5,3.76,z2+.19,3.4)})();
function saksi(x,z,o=1,renk='#22252c'){const y=M_('#4f9a3c',{roughness:.8,flatShading:true});kutu(sehir,.55*o,.6*o,.55*o,M_(renk),x,.3*o,z);kutu(sehir,.58*o,.1,.58*o,sari,x,.55*o,z);for(let i=0;i<5;i++)ekle(sehir,new V.IcosahedronGeometry(.26*o,0),y,x+R(-.18,.18)*o,.8*o+R(0,.3),z+R(-.18,.18)*o)}
function bambu(x,z){kutu(sehir,1.7,.5,.7,M_('#9a6b3c'),x,.25,z);const s=M_('#c9b24a'),y=M_('#5ea83c',{flatShading:true});for(let i=-2;i<=2;i++){const h=R(1.5,2.6);silindir(sehir,.045,.055,h,s,x+i*.3,.5+h/2,z+R(-.12,.12),6);for(let k=0;k<3;k++){const l=ekle(sehir,new V.IcosahedronGeometry(.16,0),y,x+i*.3+R(-.14,.14),.9+R(0,h-.4),z+R(-.14,.14));l.scale.set(1.5,.35,.7);l.rotation.y=R(0,6)}}}
/* galeri tabelası (arka sağ duvar) */
kutu(sehir,9.4,1.5,.16,siyah,13,3.4,G.z1+.1);yazi(sehir,'USTA OTOMOTİV','#ffffff','#1d2129',13,3.4,G.z1+.2,5.6);
/* dış sergi: çim şeridi, saksılar, sarı babalar */
const cimSerit=(x1,x2)=>{duzlem((x1+x2)/2,10.85,x2-x1,5.2,.035,M_('#63a84a',{roughness:1}));for(let x=x1+.5;x<x2;x+=1.7){silindir(sehir,.07,.09,.7,sari,x,.35,13.2,8);engel(x,13.2,.18,.18)}};
cimSerit(-8,-2);cimSerit(6.4,20.6);
duzlem(2.2,10.85,8,5.2,.038,zeminServis);bambu(-1.6,12.6);bambu(6,12.6);bambu(-1.6,9);
for(const x of[-23,-21,-19,-17,8.5,11.5,14.5,17.5])saksi(x,x<0?9.2:8.55,.7,x%2?'#f5c838':'#22252c');
/* sağ cephede çim ve bitkiler */
duzlem(20.9,-6,1.1,28,.035,M_('#63a84a',{roughness:1}));for(let z=-18;z<8;z+=3.2)saksi(20.9,z,.6);

/* ---------- liftler ---------- */
const ISTASYON=[
 {id:'lift1',ad:'Lift 1',tur:'lift',x:-18,z:2.5,fiyat:0,sev:1},
 {id:'lift2',ad:'Lift 2',tur:'lift',x:-18,z:-6,fiyat:1500,sev:2},
 {id:'lift3',ad:'Lift 3',tur:'lift',x:-18,z:-14.5,fiyat:4500,sev:3},
 {id:'yikama',ad:'Oto Yıkama',tur:'yikama',x:-1,z:39,fiyat:900,sev:1},
 {id:'boya',ad:'Boya Atölyesi',tur:'boya',x:-17,z:38,fiyat:2600,sev:2}];
const KOLLAR={};
ISTASYON.filter(s=>s.tur==='lift').forEach((s,i)=>{
 duzlem(s.x,s.z,6.6,4.6,.045,M_('#6f757f',{metalness:.6,roughness:.4}));
 /* sarı kontrol ünitesi */
 kutu(sehir,1.1,1.7,1.5,sari,s.x-4.5,.85,s.z);kutu(sehir,1.25,.28,1.65,siyah,s.x-4.5,1.84,s.z);for(let k=0;k<3;k++)kutu(sehir,.04,.1,1.2,siyah,s.x-3.94,.5+k*.4,s.z);engel(s.x-4.5,s.z,1.1,1.5);
 const g=new V.Group(),renk=i===1?mavi:M_('#c9ced8',{metalness:.7,roughness:.3});
 for(const d of[-.85,.85]){yuvarlak(g,5.6,.16,.75,renk,0,.1,d,.04);for(const e of[-.42,.42])kutu(g,5.6,.1,.09,sari,0,.19,d+e)}
 kutu(g,.6,.1,1.2,gri,0,.06,0);birlestir(g);g.position.set(s.x,0,s.z);sahne.add(g);KOLLAR[s.id]=g;
 for(const d of[-1.9,1.9]){kutu(sehir,.28,.5,.28,sari,s.x-2.4,.25,s.z+d);kutu(sehir,.28,.5,.28,sari,s.x+2.4,.25,s.z+d)}});

/* ---------- sol alt parsel: servis/modifiye dükkanı, yıkama, gişe ---------- */
duzlem(-12,42,50,24,.014,ZEMIN.beton,9);
(()=>{const g=new V.Group();sahne.add(g);const x=-27,z=40,w=10,d=16,h=5;
 kutu(g,w,h,d,beyaz,x,h/2,z);kutu(g,w+.3,.3,d+.3,M_('#c3c8d2'),x,h+.15,z);karOrtusu(x,h+.4,z,w-.4,d-.4,g);if(true){const k=g.children.pop();karGrubu.add(k)}
 kutu(g,.1,.9,d+.05,sari,x+w/2+.02,h-.9,z);kutu(g,w+.05,.9,.1,sari,x,h-.9,z+d/2+.02);
 for(const k of[-4,.8]){kutu(g,.1,3.2,3.8,M_('#3a3f4a'),x+w/2+.03,1.6,z+k);for(let i=0;i<7;i++)kutu(g,.08,.08,3.6,gri,x+w/2+.1,1.9+i*.2,z+k);for(const e of[-2,2])kutu(g,.16,3.4,.18,sari,x+w/2+.08,1.7,z+k+e)}
 yazi(g,'ATÖLYE · LASTİK & YAĞ','#1d2129','#f5c838',x+w/2+.12,4.25,z-1.6,6.4,Math.PI/2);
 /* neon poster */
 const p=doku(tuval(384,384,c=>{c.fillStyle='#0d1020';c.fillRect(0,0,384,384);for(let i=0;i<60;i++){c.strokeStyle=`hsla(${R(100,320)},100%,60%,.5)`;c.lineWidth=R(1,4);c.beginPath();const y=R(230,380);c.moveTo(R(0,200),y);c.lineTo(R(200,384),y-R(0,40));c.stroke()}c.textAlign='center';c.font='900 italic 76px system-ui';c.shadowBlur=22;c.fillStyle='#7dff6a';c.shadowColor='#7dff6a';c.fillText('USTA',192,130);c.fillStyle='#ff4fd8';c.shadowColor='#ff4fd8';c.fillText('MODİFİYE',192,215,350)}));
 const pm=ekle(g,new V.PlaneGeometry(3.8,3.8),new V.MeshBasicMaterial({map:p,toneMapped:false}),x+w/2+.13,2.1,z+5.6);pm.rotation.y=Math.PI/2;
 for(const e of[[3.55,5.6,.14,4.1],[.15,5.6,.14,4.1]])kutu(g,.08,e[2],e[3],new V.MeshBasicMaterial({color:0x8dffb0,toneMapped:false}),x+w/2+.15,e[0]+.45,z+e[1]);
 modelDegistir('binalar.servis',g,x,z,0);engel(x,z,w,d)})();
(()=>{for(const[x,z,c]of[[-31,50,'#d5303a'],[-29.8,50.4,'#2f6fd0'],[-28.6,50,'#d5303a'],[-20.8,30.8,'#2f6fd0']]){const g=new V.Group();const m=M_(c,{metalness:.5,roughness:.35});silindir(g,.45,.45,1.2,m,0,.6,0);for(const y of[.25,.6,.95])ekle(g,new V.TorusGeometry(.455,.025,6,28),gri,0,y,0).rotation.x=Math.PI/2;g.position.set(x,0,z);sahne.add(g);modelDegistir('proplar.varil',g,x,z);engel(x,z,.9,.9)}
 for(let x=-26;x<12;x+=2.6){saksi(x,53.2,.6,'#e8e4da')}})();
/* oto yıkama: mavi direkler, yarı saydam çatı */
let YIKAMA_FIRCA=[];
(()=>{const x=-1,z=39,w=9,d=10;const cati=new V.MeshPhysicalMaterial({color:0x58b8f0,transparent:true,opacity:.34,roughness:.05,metalness:.4,depthWrite:false});
 duzlem(x,z,w,d,.03,new V.MeshStandardMaterial({map:doku(tuval(128,128,g=>{g.fillStyle='#dfe9f2';g.fillRect(0,0,128,128);g.fillStyle='#8ccdf0';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);benek(g,128,128,900,.14)}),4,5),roughness:.08,metalness:.35}));
 for(const a of[-w/2,w/2])for(const b of[-d/2,d/2]){kutu(sehir,.36,4.4,.36,mavi,x+a,2.2,z+b);engel(x+a,z+b,.4,.4)}
 for(const a of[-w/2,w/2])kutu(sehir,.3,.35,d+.3,mavi,x+a,4.5,z);for(const b of[-d/2,-d/6,d/6,d/2])kutu(sehir,w,.22,.22,mavi,x,4.5,z+b);
 const c=kutu(sehir,w,.08,d,cati,x,4.7,z);c.castShadow=false;
 kutu(sehir,3.6,.9,.14,mavi,x+w/2,3.7,z+2);yazi(sehir,'YIKAMA','#ffffff','#2f86d6',x+w/2+.1,3.7,z+2,3.4,Math.PI/2);
 for(const a of[-3.4,3.4]){const b=new V.Group();for(let i=0;i<14;i++)kutu(b,1.1,2.4,.05,M_(i%2?'#3fb4ee':'#eef8ff'),0,0,0).rotation.y=i*Math.PI/14;birlestir(b);b.position.set(x+a,1.35,z);sahne.add(b);YIKAMA_FIRCA.push(b)}
 /* su giderleri ve köpük */
 for(let i=-4;i<=4;i++)kutu(sehir,2.2,.02,.12,siyah,x,.045,z+i*.5);
 for(let i=0;i<34;i++){const k=ekle(sehir,new V.IcosahedronGeometry(R(.08,.24),1),M_('#ffffff',{roughness:.3}),x+R(-4,4),.06,z+R(-4.5,4.5));k.scale.y=.4}})();
(()=>{const g=new V.Group();sahne.add(g);const x=-1,z=50;kutu(g,6.4,2.9,3.4,camM,x,1.5,z).castShadow=false;for(const a of[-3.2,-1.07,1.07,3.2])for(const b of[-1.7,1.7])kutu(g,.14,2.9,.14,siyah,x+a,1.45,z+b);
 kutu(g,6.6,.2,3.6,siyah,x,.1,z);kutu(g,7,.4,4,beyaz,x,3.1,z);kutu(g,7.05,.14,4.05,siyah,x,2.88,z);kutu(g,1.6,1,.7,sari,x-1,.6,z);karOrtusu(x,3.38,z,6.6,3.6);
 yazi(g,'ÖDEME GİŞESİ','#2fb4d8','#eef0f3',x,3.1,z-2.02,3.2,Math.PI);yazi(g,'ÖDEME GİŞESİ','#2fb4d8','#eef0f3',x+3.52,3.1,z,2.2,Math.PI/2);modelDegistir('binalar.kulube',g,x,z);engel(x,z,6.6,3.6)})();
for(const x of[-7,-4,4,7])cizgi(x,31.5,.14,3.4);for(const x of[5.5,8.5,11.5])cizgi(x,46,.14,6);
yazi(sehir,'GİRİŞ','#ffffff','#5b606a',-11,.06,32,3).rotation.set(-Math.PI/2,0,0);

/* ---------- sağ parsel: showroom / car parts, totem, bayraklar, pano ---------- */
duzlem(56,0,32,30,.014,ZEMIN.beton,9);duzlem(56,10,22,8,.02,ZEMIN.otopark,8);
for(let x=46;x<=67;x+=3)cizgi(x,10,.14,6.4);cizgi(56.5,6.8,21,.14);
(()=>{const g=new V.Group();sahne.add(g);const h=6;
 const blok=(x,z,w,d,yy)=>{kutu(g,w,yy,d,beyaz,x,yy/2,z);kutu(g,w+.3,.3,d+.3,M_('#c9ced8'),x,yy+.15,z);kutu(g,w+.36,.8,d+.36,sari,x,yy-.9,z);karOrtusu(x,yy+.42,z,w-.5,d-.5);for(const e of[-.25,.2])kutu(g,1.4,.7,1.4,gri,x+w*e,yy+.65,z-d*.2);engel(x,z,w,d)};
 blok(49,-7,11,15,h);blok(63,-7,17,15,h-.8);
 for(const x of[46.3,51]){kutu(g,3.6,3.4,.1,M_('#3a3f4a'),x,1.7,.55);for(let i=0;i<13;i++)kutu(g,3.4,.1,.1,gri,x,.35+i*.24,.62)}
 yazi(g,'CAR PARTS','#1d2129','#f5c838',48.7,4.4,.65,6.4);
 kutu(g,15,3.2,.1,isikliCamlar,63,1.9,.55);for(let x=55.6;x<=70.5;x+=2.45)kutu(g,.14,3.3,.16,siyah,x,1.9,.6);kutu(g,15,.14,.16,siyah,63,2.3,.6);
 yazi(g,'SHOWROOM','#f5c838','#1d2129',63,4.3,.75,8);
 modelDegistir('binalar.showroom',g,59,-7)})();
for(let x=45;x<70;x+=2.4){kutu(sehir,1.6,.45,.8,M_('#3a3f4a'),x,.22,2.2);for(const e of[-.4,.4])ekle(sehir,new V.IcosahedronGeometry(.38,0),M_('#57a243',{flatShading:true}),x+e,.6,2.2);karOrtusu(x,.92,2.2,1,.5)}
(()=>{const g=new V.Group(),x=40,z=11;sahne.add(g);kutu(g,2.8,.5,2.2,siyah,0,.25,0);kutu(g,2,7.6,1.3,siyah,0,4.2,0);kutu(g,1.7,7.2,1.36,sari,0,4.2,0);kutu(g,2.2,.35,1.5,siyah,0,8.15,0);
 const dik=(metin,px,pz,ry)=>{const t=doku(tuval(96,640,c=>{c.fillStyle='#f5c838';c.fillRect(0,0,96,640);c.fillStyle='#1d2129';c.textAlign='center';c.textBaseline='middle';const a=620/metin.length;c.font=`900 ${Math.min(a*.95,64)}px system-ui`;[...metin].forEach((h,i)=>c.fillText(h,48,12+a*(i+.5)))}));const m=ekle(g,new V.PlaneGeometry(1,6.8),new V.MeshBasicMaterial({map:t,toneMapped:false,color:0xd8d8d8}),px,4.2,pz);m.rotation.y=ry;m.castShadow=false};
 dik('SHOWROOM',-.36,.7,0);dik('CARPARTS',.5,.7,0);dik('SHOWROOM',.87,0,Math.PI/2);
 g.position.set(x,0,z);modelDegistir('proplar.totem',g,x,z);engel(x,z,2.8,2.2)})();
const bayraklar=[];
for(const[x,z,c]of[[43,7,'#f5c838'],[45,5,'#22252c']]){silindir(sehir,.08,.1,9,gri,x,4.5,z,10);engel(x,z,.3,.3);const geo=new V.PlaneGeometry(2.4,1.5,12,1);geo.translate(1.2,0,0);const b=ekle(sahne,geo,M_(c,{side:V.DoubleSide}),x,8.2,z);bayraklar.push(b)}
/* dijital reklam panosu: kendi araç modelimizden kare alınır */
function panoOlustur(){const hedef=new V.WebGLRenderTarget(1024,512,{samples:4});hedef.texture.encoding=V.sRGBEncoding;
 const s=new V.Scene();s.environment=ORTAM_GUN;const zemin=tuval(1024,512,c=>{const gr=c.createLinearGradient(0,0,1024,512);gr.addColorStop(0,'#04141a');gr.addColorStop(1,'#0e5a55');c.fillStyle=gr;c.fillRect(0,0,1024,512);c.strokeStyle='rgba(90,255,220,.25)';for(let i=0;i<14;i++){c.lineWidth=R(1,5);c.beginPath();c.moveTo(0,R(260,500));c.lineTo(1024,R(200,460));c.stroke()}c.fillStyle='#7dffe0';c.font='700 44px system-ui';c.fillText('USTA OTOMOTİV',48,84);c.fillStyle='#fff';c.font='900 120px system-ui';c.fillText('TOROS X',44,210);c.font='600 36px system-ui';c.fillText('Galeride seni bekliyor',50,268)});
 s.background=doku(zemin);s.add(new V.HemisphereLight(0xffffff,0x113333,1.2));const l=new V.DirectionalLight(0xffffff,1.6);l.position.set(3,6,5);s.add(l);
 const a=yedekArac('suv',{...VARSAYILAN(),renk:'#12b5c9',boya:'metalik'});a.rotation.y=-.55;a.position.set(1.9,-1.15,0);s.add(a);
 const k=new V.PerspectiveCamera(30,2,.1,50);k.position.set(0,1.1,11);k.lookAt(0,.3,0);ren.setRenderTarget(hedef);ren.render(s,k);ren.setRenderTarget(null);birak(a);
 const g=new V.Group();g.position.set(48,0,15);for(const e of[-3,3]){kutu(g,.45,3.4,.45,gri,e,1.7,0);kutu(g,.9,.3,.9,M_('#b9bfc9'),e,.15,0)}
 kutu(g,10.6,5.5,.5,siyah,0,6.1,0);ekle(g,new V.PlaneGeometry(10,5),new V.MeshBasicMaterial({map:hedef.texture}),0,6.1,.27);for(const e of[-3,0,3])kutu(g,.8,.14,.5,siyah,e,9,.5);karOrtusu(0,8.95,0,10.4,.4,g);
 sahne.add(g);engel(45,15,.5,.5);engel(51,15,.5,.5)}

/* ---------- çevre binalar (ufuk) ---------- */
function cepheMat(taban){const hucre=[[30,28],[158,28],[30,156],[158,156]];
 const renk=tuval(256,256,g=>{g.fillStyle=taban;g.fillRect(0,0,256,256);benek(g,256,256,3000,.08);hucre.forEach(([x,y])=>{g.fillStyle='#f4f2ec';g.fillRect(x-5,y-5,78,86);const gr=g.createLinearGradient(x,y,x+68,y+76);gr.addColorStop(0,'#a8cde6');gr.addColorStop(1,'#2c4560');g.fillStyle=gr;g.fillRect(x,y,68,76);g.fillStyle='#f4f2ec';g.fillRect(x+32,y,4,76)})});
 const isik=tuval(256,256,g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);hucre.forEach(([x,y])=>{if(Math.random()<.7){g.fillStyle='#ffd68a';g.fillRect(x,y,68,76)}})});
 return new V.MeshStandardMaterial({map:doku(renk),emissiveMap:doku(isik),emissive:0xffffff,emissiveIntensity:0,roughness:.85})}
const CEPHE=['#d9dce2','#e6d3b0','#c4d2da','#dcb9a6'].map(cepheMat);
function apartman(x,z,w,h,d,s){const geo=new V.BoxGeometry(w,h,d),u=geo.attributes.uv,boy=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let i=0;i<u.count;i++){const[a,b]=boy[i>>2];u.setXY(i,u.getX(i)*Math.max(1,Math.round(a/6)),u.getY(i)*Math.max(1,Math.round(b/6)))}
 ekle(sehir,geo,CEPHE[s%4],x,h/2,z);kutu(sehir,w+.5,.4,d+.5,M_('#aab0bb'),x,h+.2,z);karOrtusu(x,h+.48,z,w,d);engel(x,z,w,d)}
[[-52,-6,14,9,12],[-54,14-22,14,8,14],[-58,42,12,8,18],[-44,48,10,11,10],[52,-34,16,9,12],[74,-32,12,13,12],[78,-6,10,8,14],[-30,-44,16,8,12],[-6,-48,14,10,12],[18,-46,10,12,10],[54,44,14,10,12],[76,42,12,8,12],[20,68,10,9,12],[-20,68,18,8,10],[46,68,12,11,12],[-52,-34,12,10,12]].forEach((a,i)=>apartman(...a,i));
for(let x=92;x<420;x+=16){apartman(x,4,R(9,13),R(6,14),10,x|0);apartman(x+6,42,R(9,13),R(6,14),10,(x|0)+1)}
/* yarış bitişi */
const BASLA=-52,MESAFE=400;
for(let i=0;i<20;i++)for(let j=0;j<2;j++)cizgi(BASLA+MESAFE+j*.6,16.3+i*.6,.6,.6,(i+j)%2?siyah:beyaz);

/* ---------- ağaçlar ---------- */
const agacYer=[];
for(const[x,z]of[[-33,-28],[-26,-30],[-14,-31],[2,-30],[13,-33],[-36,-18],[-34,2],[-36,10],[-42,36],[-38,52],[-24,58],[-6,59],[10,58],[14,48],[17,34],[15,40],[42,34],[48,38],[40,46],[56,30.8],[68,31],[44,-20],[40,-32],[40,56],[-44,-22],[42,-4]])agacYer.push([x,z]);
for(let i=0;i<46;i++){const x=R(-90,90),z=i%2?R(-90,-55):R(78,110);if(Math.abs(x-30)>10)agacYer.push([x,z])}
(()=>{const n=agacYer.length,q=new V.Object3D(),govde=new V.InstancedMesh(new V.CylinderGeometry(.2,.3,2,7),M_('#7a5232'),n),
 yap=new V.InstancedMesh(new V.IcosahedronGeometry(1.5,0),M_('#6cae4c',{flatShading:true}),n*3),kar=new V.InstancedMesh(new V.IcosahedronGeometry(1.5,0),M_('#f6f9ff',{flatShading:true}),n*3),
 cam=new V.InstancedMesh(new V.ConeGeometry(1.5,2,8),M_('#3f7f4a',{flatShading:true}),n*3),camKar=new V.InstancedMesh(new V.ConeGeometry(.95,.95,8),M_('#f6f9ff',{flatShading:true}),n*3);
 const sifir=new V.Matrix4().makeScale(0,0,0);
 agacYer.forEach(([x,z],i)=>{const o=R(.85,1.25),camMi=i%3===0;const koy=(m,k,px,py,pz,sx,sy=sx)=>{q.position.set(px,py,pz);q.scale.set(sx,sy,sx);q.rotation.set(0,i+k,0);q.updateMatrix();m.setMatrixAt(k,q.matrix)};
  koy(govde,i,x,1,z,o);engel(x,z,.6,.6);
  [[0,3.1,0,1],[1,2.5,.3,.72],[-.8,2.7,-.5,.66]].forEach(([a,b,c,s],j)=>{const k=i*3+j;if(camMi){yap.setMatrixAt(k,sifir);kar.setMatrixAt(k,sifir);const y=2.2+j*1.05,r=1.25-j*.3;koy(cam,k,x,y*o,z,r*o,o);koy(camKar,k,x,(y+.62)*o,z,r*o*.82,o*.8)}
   else{cam.setMatrixAt(k,sifir);camKar.setMatrixAt(k,sifir);koy(yap,k,x+a*o,b*o,z+c*o,s*o);koy(kar,k,x+a*o,(b+s*.62)*o,z+c*o,s*o*.83,s*o*.6)}})});
 govde.castShadow=yap.castShadow=cam.castShadow=true;sahne.add(govde);const gercek=new V.Group();gercek.add(yap,cam);sahne.add(gercek);karGrubu.add(kar,camKar);
 agacYer.forEach(([x,z])=>modelDegistir('proplar.agac',gercek,x,z))})();
/* çit çalıları */
for(const[x1,x2,z]of[[6,19,31.6],[-18,-8,54.6],[40,54,31.6]]){kutu(sehir,x2-x1,.9,1,M_('#5a9c44',{roughness:1}),(x1+x2)/2,.45,z);karOrtusu((x1+x2)/2,.95,z,x2-x1,.8);engel((x1+x2)/2,z,x2-x1,1)}
birlestir(sehir);

/* ---------- sokak lambaları ---------- */
const lambaYer=[[-44,14.6,0,1],[-22,14.6,0,1],[10,14.6,0,1],[64,14.6,0,1],[92,14.6,0,1],[-34,29.6,0,-1],[-10,29.6,0,-1],[16,29.6,0,-1],[58,29.6,0,-1],[84,29.6,0,-1],[22.6,-28,1,0],[22.6,-6,1,0],[37.4,-18,-1,0],[37.4,44,-1,0],[22.6,52,1,0],[62,13.6,0,-1],[-18,44,1,0]];
for(let x=115;x<420;x+=24)lambaYer.push([x,14.6,0,1],[x+12,29.6,0,-1]);
const lampBas=new V.MeshStandardMaterial({color:0xfff4d0,emissive:0xffd890,emissiveIntensity:0});
const havuzM=new V.MeshBasicMaterial({map:haleDoku(),color:0xffc060,transparent:true,opacity:0,depthWrite:false,blending:V.AdditiveBlending});
{const n=lambaYer.length,q=new V.Object3D(),direk=new V.InstancedMesh(new V.CylinderGeometry(.09,.13,5.4,8),siyah,n),kol=new V.InstancedMesh(new V.BoxGeometry(.12,.12,1.5),siyah,n),bas=new V.InstancedMesh(new V.BoxGeometry(.7,.16,.5),lampBas,n),hg=new V.PlaneGeometry(10,10);hg.rotateX(-Math.PI/2);const havuz=new V.InstancedMesh(hg,havuzM,n);
 lambaYer.forEach(([x,z,sx,sz],i)=>{const koy=(m,px,py,pz,ry=0)=>{q.position.set(px,py,pz);q.rotation.set(0,ry,0);q.updateMatrix();m.setMatrixAt(i,q.matrix)};const ry=sx?Math.PI/2:0;koy(direk,x,2.7,z);koy(kol,x+sx*.7,5.4,z+sz*.7,ry);koy(bas,x+sx*1.4,5.36,z+sz*1.4,ry);koy(havuz,x+sx*1.6,.06,z+sz*1.6);engel(x,z,.3,.3)});
 direk.castShadow=true;sahne.add(direk,kol,bas,havuz)}

/* ---------- trafik ışıkları ---------- */
const LAMBA=[0x35ff7a,0xffc22e,0xff3b30].map(c=>({ac:new V.MeshBasicMaterial({color:c,toneMapped:false}),kap:new V.MeshBasicMaterial({color:new V.Color(c).multiplyScalar(.12)})}));
const isiklar={x:[],z:[]};let isikKodu='';
for(const[eks,x,z,ry]of[['x',37,28.8,Math.PI/2],['x',23,15.2,-Math.PI/2],['z',23,28.8,0],['z',37,15.2,Math.PI]]){const g=new V.Group();g.position.set(x,0,z);g.rotation.y=ry;kutu(g,.2,4,.2,siyah,0,2,0);kutu(g,.62,1.6,.45,siyah,0,4.6,0);kutu(g,.7,1.7,.1,sari,0,4.6,-.2);
 [2,1,0].forEach((n,s)=>{const m=ekle(g,new V.SphereGeometry(.19,12,10),LAMBA[n].kap,0,5.1-s*.5,.22);m.castShadow=false;isiklar[eks].push([n,m])});sahne.add(g);engel(x,z,.3,.3)}
function isikDurum(t){const f=t%20;return f<8?{x:0,z:2}:f<10?{x:1,z:2}:f<18?{x:2,z:0}:{x:2,z:1}}
function isiklariGuncelle(t){const d=isikDurum(t),k=''+d.x+d.z;if(k===isikKodu)return;isikKodu=k;for(const e of['x','z'])for(const[n,m]of isiklar[e])m.material=d[e]===n?LAMBA[n].ac:LAMBA[n].kap}

/* ---------- yol izleme ---------- */
function yolYap(noktalar,r0=4.5){const p=noktalar.map(a=>new V.Vector2(...a)),c=[p[0]];
 for(let i=1;i<p.length-1;i++){const a=p[i-1],b=p[i],d=p[i+1],r=Math.min(r0,a.distanceTo(b)/2,b.distanceTo(d)/2),g=b.clone().add(a.clone().sub(b).setLength(r||.001)),h=b.clone().add(d.clone().sub(b).setLength(r||.001));
  for(let k=0;k<=8;k++){const u=k/8,v=1-u;c.push(new V.Vector2(v*v*g.x+2*v*u*b.x+u*u*h.x,v*v*g.y+2*v*u*b.y+u*u*h.y))}}
 c.push(p[p.length-1]);let top=0;const boy=c.map((q,i)=>i?top+=q.distanceTo(c[i-1]):0);return{p:c,boy,top}}
function yolda(yol,s){let i=1;while(i<yol.p.length-1&&yol.boy[i]<s)i++;const a=yol.p[i-1],b=yol.p[i],f=Math.max(0,Math.min(1,(s-yol.boy[i-1])/((yol.boy[i]-yol.boy[i-1])||1)));return{x:a.x+(b.x-a.x)*f,z:a.y+(b.y-a.y)*f}}
const aciFarki=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
/* aracı yol boyunca ilerletir; geri=true ise geri vitesle */
function ilerlet(c,dt,hedefHiz,geri){const m=c.m;c.v+=(hedefHiz-c.v)*Math.min(1,dt*(hedefHiz<c.v?5:2.2));c.s=Math.min(c.yol.top,c.s+c.v*dt);
 const p=yolda(c.yol,c.s);m.position.x=p.x;m.position.z=p.z;const q=yolda(c.yol,c.s+.6),o=yolda(c.yol,c.s-.2),dx=q.x-o.x,dz=q.z-o.z;
 if(Math.hypot(dx,dz)>.05){const a=Math.atan2(-dz,dx)+(geri?Math.PI:0);m.rotation.y+=aciFarki(a,m.rotation.y)*Math.min(1,dt*9)}
 m.userData.teker.forEach(t=>t.rotateZ(t.userData.yon*(geri?-1:1)*c.v*dt/.4))}

/* ---------- NPC trafiği ---------- */
const trafik=[],hareketliler=[];
/* sağ şerit: +x z=25, -x z=19, +z x=27, -z x=33 */
const GIRISLER={
 dogu:{bas:[-100,25],eks:'x',dur:-100+100+20.2,yollar:[[[-100,25],[130,25]],[[-100,25],[27,25],[27,110]],[[-100,25],[33,25],[33,-90]]]},
 bati:{bas:[130,19],eks:'x',dur:130-39.8,yollar:[[[130,19],[-100,19]],[[130,19],[33,19],[33,-90]],[[130,19],[27,19],[27,110]]]},
 guney:{bas:[27,-90],eks:'z',dur:90+12.2,yollar:[[[27,-90],[27,110]],[[27,-90],[27,19],[-100,19]],[[27,-90],[27,25],[130,25]]]},
 kuzey:{bas:[33,110],eks:'z',dur:110-31.8,yollar:[[[33,110],[33,-90]],[[33,110],[33,25],[130,25]],[[33,110],[33,19],[-100,19]]]}};
function rotaVer(c,ad){const g=GIRISLER[ad||Object.keys(GIRISLER)[Math.random()*4|0]];c.g=g;c.yol=yolYap(g.yollar[Math.random()<.6?0:1+(Math.random()*2|0)],5);c.s=0;const p=g.yollar[0];c.m.position.set(g.bas[0],0,g.bas[1]);c.m.rotation.y=Math.atan2(-(p[1][1]-p[0][1]),p[1][0]-p[0][0])}
function onuDolu(m,mesafe){const fx=Math.cos(m.rotation.y),fz=-Math.sin(m.rotation.y);for(const o of hareketliler){if(o===m||!o.visible)continue;const dx=o.position.x-m.position.x,dz=o.position.z-m.position.z,i=dx*fx+dz*fz,y=Math.abs(dx*fz-dz*fx);if(i>0&&i<mesafe&&y<1.9)return true}return false}
function trafikKur(){const renkler=[['sedan','#8ecbe8'],['klasik','#f2f3f5'],['muscle','#c8202c','#39f0ff'],['hatch','#1c55c4'],['suv','#1b1e24'],['jdm','#7b2fd0','#ff2bd6'],['wagon','#9aa2ad'],['sedan','#f4f5f7'],['super','#ff8a1e','#39ff6a'],['minibus','#d5303a'],['hatch','#ffc412'],['sedan','#1d5fc8']];
 const adlar=Object.keys(GIRISLER);
 renkler.forEach(([t,r,n],i)=>{const m=arac(t,{...VARSAYILAN(),renk:r,neon:n||'',...(t==='minibus'?{tavan:'#f2f3f5'}:{})});sahne.add(m);const c={m,v:6,hizMax:R(8,11),bek:0,s:0};rotaVer(c,adlar[i%4]);trafik.push(c);
  c.s=(Math.floor(i/4)*26+R(0,10))%c.yol.top;const p=yolda(c.yol,c.s);m.position.set(p.x,0,p.z)})}
function trafikGuncelle(dt,t){const d=isikDurum(t);for(const c of trafik){const kalan=c.g.dur-c.s;let dur=d[c.g.eks]!==0&&kalan>-.5&&kalan<.6+c.v*c.v/12;
 if(onuDolu(c.m,4.2+c.v*.55)){c.bek+=dt;if(c.bek<7)dur=true}else c.bek=0;
 ilerlet(c,dt,dur?0:c.hizMax);if(c.s>=c.yol.top-.05){rotaVer(c);c.v=c.hizMax;if(onuDolu(c.m,7))c.v=0}}}

/* ---------- yükselti haritalı kar yığınları (yalnız kış ve gece) ---------- */
{const W=6,D=1.3,H=.75,
 harita=tuval(256,64,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let i=0;i<70;i++)leke(g,R(16,w-16),h/2+R(-9,9),R(8,24),'rgba(255,255,255,.5)')}),
 px=harita.getContext('2d').getImageData(0,0,256,64).data,geo=new V.PlaneGeometry(W,D,48,10);geo.rotateX(-Math.PI/2);
 const p=geo.attributes.position;
 for(let i=0;i<p.count;i++){const u=p.getX(i)/W+.5,v=p.getZ(i)/D+.5,k=(Math.min(63,v*63|0)*256+Math.min(255,u*255|0))*4,kenar=Math.min(1,Math.min(u,1-u)*8)*Math.min(1,Math.min(v,1-v)*4);
  p.setY(i,px[k]/255*H*kenar)}
 geo.computeVertexNormals();
 const yer=[];
 for(const z of[15.45,28.55])for(let x=-116;x<150;x+=8.5)if(x<14||x>46)yer.push([x,z,0]);
 for(const x of[23.45,36.55])for(let z=-86;z<106;z+=8.5)if(z<6||z>38)yer.push([x,z,Math.PI/2]);
 const yigin=new V.InstancedMesh(geo,std('#dce6f6',{roughness:.95}),yer.length),q=new V.Object3D();
 yer.forEach(([x,z,a],i)=>{q.position.set(x,.02,z);q.rotation.y=a+(i%2)*Math.PI;q.scale.set(R(.75,1.05),R(.65,1.15),R(.8,1.1));q.updateMatrix();yigin.setMatrixAt(i,q.matrix)});
 yigin.receiveShadow=true;karGrubu.add(yigin)}
