/* ===== Sahne, ışık, mevsim, kamera ===== */
const tuvalEl=document.getElementById('c');
const ren=new V.WebGLRenderer({canvas:tuvalEl,antialias:true,powerPreference:'high-performance'});
ren.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
ren.shadowMap.enabled=true;ren.shadowMap.type=V.PCFSoftShadowMap;
ren.outputEncoding=V.sRGBEncoding;ren.toneMapping=V.ACESFilmicToneMapping;
function ortamHaritasi(gok,isik,parlak){const s=new V.Scene();s.add(new V.Mesh(new V.BoxGeometry(30,14,30),new V.MeshBasicMaterial({color:gok,side:V.BackSide})));
 const p=(w,h,d,renk,k,x,y,z)=>{const m=new V.Mesh(new V.BoxGeometry(w,h,d),new V.MeshBasicMaterial({color:new V.Color(renk).multiplyScalar(k)}));m.position.set(x,y,z);s.add(m)};
 for(const x of[-8,0,8])p(2,.2,18,isik,parlak,x,6.8,0);p(.2,5,9,0xffe0c0,parlak*.5,-14.8,1,2);p(.2,5,9,0xb8d8ff,parlak*.5,14.8,1,-2);p(30,.1,30,0x9aa0aa,parlak*.2,0,-6.9,0);
 const g=new V.PMREMGenerator(ren),t=g.fromScene(s,.03).texture;g.dispose();return t}
const ORTAM_GUN=ortamHaritasi(0xa8c4e4,0xffffff,3),ORTAM_GECE=ortamHaritasi(0x141a2c,0x9fb6ff,1.1);
const sahne=new V.Scene();sahne.environment=ORTAM_GUN;sahne.background=new V.Color();sahne.fog=new V.Fog(0xffffff,250,520);
const kamera=new V.PerspectiveCamera(22,1,1,900);
const yariKure=new V.HemisphereLight(0xffffff,0x8a8f9c,.6);sahne.add(yariKure);
const gunes=new V.DirectionalLight(0xffffff,1);gunes.castShadow=true;gunes.shadow.mapSize.set(3072,3072);
Object.assign(gunes.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:1,far:220});gunes.shadow.bias=-.0004;gunes.shadow.normalBias=.05;sahne.add(gunes,gunes.target);

const MODLAR={
 kis :{gok:0xdfe8f4,gunes:0xfff4e6,g:.8,h:.48,exp:.88,gece:0,kar:1},
 yaz :{gok:0xbcdcf8,gunes:0xffedc8,g:1.12,h:.46,exp:.96,gece:0,kar:0},
 gece:{gok:0x0b1128,gunes:0x8fa8ff,g:.2,h:.15,exp:.98,gece:1,kar:1}};
const isikDurumu={gok:new V.Color(0xdfe8f4),gunes:new V.Color(0xfff4e6),g:.82,h:.52,exp:.92,gece:0};

const std=(renk,p={})=>new V.MeshStandardMaterial({color:new V.Color(renk).convertSRGBToLinear(),roughness:.65,...p});
const MALZEME={};const M_=(renk,p)=>{const k=renk+JSON.stringify(p||{});return MALZEME[k]||(MALZEME[k]=std(renk,p))};

/* ---- mevsime göre değişen dokular ---- */
const MEVSIMLIK=[];
function mevsimMat(cizici,rx,ry,p={}){const{guc=[6,3],...q}=p,a=cizici(true),b=cizici(false),kis=doku(a,rx,ry),yaz=doku(b,rx,ry),kisN=kabartma(a,guc[0],rx,ry),yazN=kabartma(b,guc[1],rx,ry);const m=new V.MeshStandardMaterial({map:kis,normalMap:kisN,roughness:.88,...q});MEVSIMLIK.push({m,kis,yaz,kisN,yazN});return m}
const karLeke=(g,w,h,n,r1,r2,a)=>{for(let i=0;i<n;i++){const x=R(0,w),y=R(0,h),r=R(r1,r2),c=`rgba(${R(232,248)|0},${R(238,250)|0},255,${a})`;for(const dx of[-w,0,w])for(const dy of[-h,0,h])leke(g,x+dx,y+dy,r,c)}};
function yolCiz(kis){return tuval(1024,256,(g,w,h)=>{g.fillStyle='#5b606a';g.fillRect(0,0,w,h);benek(g,w,h,14000,.2);
 const iz=(v,kal,renk,faz,gen)=>{g.strokeStyle=renk;g.lineWidth=kal;g.beginPath();for(let x=0;x<=w;x+=16){const y=v+Math.sin(x/w*6.283*2+faz)*gen+Math.sin(x/w*6.283*5+faz*2)*gen*.5;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()};
 const serit=[-3.9,-2.1,2.1,3.9].map(z=>(z+6)/12*h);
 if(kis){g.fillStyle='rgba(226,234,246,.72)';g.fillRect(0,0,w,h);karLeke(g,w,h,150,14,46,.8);
  serit.forEach((v,i)=>{iz(v,26,'rgba(58,63,74,.78)',i,3);iz(v,14,'rgba(34,37,45,.75)',i,3);iz(v+R(-9,9),7,'rgba(50,55,66,.6)',i*2.3,9)});
  g.fillStyle='rgba(244,248,255,.95)';g.fillRect(0,0,w,9);g.fillRect(0,h-9,w,9);karLeke(g,w,h,60,4,12,.9)}
 else serit.forEach((v,i)=>iz(v,18,'rgba(20,22,28,.22)',i,3))})}
function kavsakCiz(kis){return tuval(512,512,(g,w,h)=>{g.fillStyle='#5b606a';g.fillRect(0,0,w,h);benek(g,w,h,9000,.2);
 if(kis){g.fillStyle='rgba(226,234,246,.7)';g.fillRect(0,0,w,h);karLeke(g,w,h,70,16,48,.8)}
 g.lineCap='round';const p=z=>(z+6)/12*512;
 for(const z of[-3.9,-2.1,2.1,3.9])for(const d of[0,1]){g.strokeStyle=kis?'rgba(38,42,52,.7)':'rgba(18,20,26,.2)';g.lineWidth=18;g.beginPath();if(d){g.moveTo(p(z),0);g.lineTo(p(z),h)}else{g.moveTo(0,p(z));g.lineTo(w,p(z))}g.stroke()}
 for(let i=0;i<9;i++){g.strokeStyle=kis?'rgba(38,42,52,.55)':'rgba(18,20,26,.16)';g.lineWidth=12;g.beginPath();const k=[[0,0],[w,0],[w,h],[0,h]][i%4],r=R(180,400);g.arc(k[0],k[1],r,(i%4)*1.5708,(i%4)*1.5708+1.5708);g.stroke()}})}
function cimCiz(kis){return tuval(512,512,(g,w,h)=>{if(kis){g.fillStyle='#edf1f9';g.fillRect(0,0,w,h);for(let i=0;i<9;i++){const x=R(80,430),y=R(80,430);for(let k=0;k<14;k++)leke(g,x+R(-55,55),y+R(-35,35),R(14,42),`rgba(${R(105,135)|0},${R(170,190)|0},100,.55)`)}karLeke(g,w,h,40,14,40,.6);benek(g,w,h,2500,.05);return}g.fillStyle='#77b255';g.fillRect(0,0,w,h);
 for(let i=0;i<7000;i++){g.fillStyle=`hsl(${R(85,110)},${R(35,55)}%,${R(36,56)}%)`;g.fillRect(R(0,w),R(0,h),2,R(3,7))}})}
function kaldirimCiz(kis){return tuval(256,256,(g,w,h)=>{g.fillStyle='#b9bcc0';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=`hsl(40,10%,${R(76,84)}%)`;g.fillRect(x*64+2,y*64+2,60,60)}benek(g,w,h,2500,.14);if(kis){g.fillStyle='rgba(240,245,255,.45)';g.fillRect(0,0,w,h);karLeke(g,w,h,40,10,34,.85)}})}
function betonCiz(kis,renk){return tuval(256,256,(g,w,h)=>{g.fillStyle=renk;g.fillRect(0,0,w,h);benek(g,w,h,6000,.16);if(kis){g.fillStyle='rgba(235,241,252,.3)';g.fillRect(0,0,w,h);karLeke(g,w,h,26,12,40,.75)}})}
const ZEMIN={yol:mevsimMat(yolCiz,1,1),kavsak:mevsimMat(kavsakCiz,1,1),cim:mevsimMat(cimCiz,1,1),kaldirim:mevsimMat(kaldirimCiz,1,1),beton:mevsimMat(k=>betonCiz(k,'#c9ccd0'),1,1),otopark:mevsimMat(k=>betonCiz(k,'#6d727c'),1,1)};
/* karlı temada görünen parçalar (çatı karı, ağaç tepeleri) */
const karGrubu=new V.Group();sahne.add(karGrubu);
const karM=std('#f4f7fd',{roughness:.95});
const karOrtusu=(x,y,z,w,d,g=karGrubu)=>yuvarlak(g,w,.16,d,karM,x,y,z,.07);
/* yağan kar */
const KAR=(()=>{const n=1600,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=R(-70,70);p[i*3+1]=R(0,40);p[i*3+2]=R(-70,70)}const geo=new V.BufferGeometry();geo.setAttribute('position',new V.BufferAttribute(p,3));
 const o=new V.Points(geo,new V.PointsMaterial({map:haleDoku(),color:0xffffff,size:.45,transparent:true,depthWrite:false}));o.frustumCulled=false;sahne.add(o);return o})();
function karYagdir(dt,merkez){if(!KAR.visible)return;const p=KAR.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)-dt*(2.2+(i%5)*.3);if(y<0)y+=40;p.setY(i,y)}p.needsUpdate=true;KAR.position.set(merkez.x,0,merkez.z)}

/* ---- kamera: döndür, kaydır, yakınlaştır ---- */
const EV={x:5,z:10};
const Kam={th:Math.PI/4,fi:.92,m:175,mh:175,kay:0,hedef:new V.Vector3(EV.x,0,EV.z),h:new V.Vector3(EV.x,0,EV.z),
 genelM(){return kamera.aspect<1?Math.min(330,118/Math.max(.45,kamera.aspect*1.05)):kamera.aspect<1.5?160:126},
 uygula(dt){const k=Math.min(1,dt*6);this.kay+=((window.acikPanelVar&&kamera.aspect<1?.22:0)-this.kay)*k;gorunumKaydir(this.kay);this.h.lerp(this.hedef,k);this.mh+=(this.m-this.mh)*k;
  kamera.position.set(this.h.x+this.mh*Math.sin(this.fi)*Math.sin(this.th),this.h.y+this.mh*Math.cos(this.fi),this.h.z+this.mh*Math.sin(this.fi)*Math.cos(this.th));kamera.lookAt(this.h)},
 kaydir(dx,dy){const k=this.m*.39/innerHeight,c=Math.cos(this.th),s=Math.sin(this.th);this.hedef.x=Math.max(-50,Math.min(70,this.hedef.x-(dx*c+dy*s*1.25)*k));this.hedef.z=Math.max(-40,Math.min(60,this.hedef.z-(dy*c*1.25-dx*s)*k))},
 odak(x,z,m=75){this.hedef.set(x,0,z);this.m=kamera.aspect<1?m*1.35:m},genel(){this.hedef.set(EV.x,0,EV.z);this.th=Math.PI/4;this.fi=.92;this.m=this.genelM()}};
const parmak=new Map();let surukle=0,kisma=0,orta=null,mod='garaj';
tuvalEl.addEventListener('contextmenu',e=>e.preventDefault());
tuvalEl.addEventListener('pointerdown',e=>{tuvalEl.setPointerCapture(e.pointerId);parmak.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button===2||e.button===1||e.shiftKey});if(parmak.size===1)surukle=0;kisma=0;orta=null});
tuvalEl.addEventListener('pointermove',e=>{const p=parmak.get(e.pointerId);if(!p||mod!=='garaj')return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;surukle+=Math.abs(dx)+Math.abs(dy);
 if(parmak.size===1){if(p.pan)Kam.kaydir(dx,dy);else{Kam.th-=dx*.005;Kam.fi=Math.max(.25,Math.min(1.3,Kam.fi-dy*.004))}}
 else{const[a,b]=[...parmak.values()],d=Math.hypot(a.x-b.x,a.y-b.y),o={x:(a.x+b.x)/2,y:(a.y+b.y)/2};if(kisma){Kam.m=Math.max(40,Math.min(340,Kam.m*kisma/d));Kam.kaydir(o.x-orta.x,o.y-orta.y)}kisma=d;orta=o;surukle=99}});
const birakP=e=>{const vardi=parmak.delete(e.pointerId);kisma=0;if(vardi&&e.type==='pointerup'&&surukle<9&&!parmak.size)window.sec&&sec(e.clientX,e.clientY)};
tuvalEl.addEventListener('pointerup',birakP);tuvalEl.addEventListener('pointercancel',birakP);
tuvalEl.addEventListener('wheel',e=>{e.preventDefault();if(mod==='garaj')Kam.m=Math.max(40,Math.min(340,Kam.m*(1+e.deltaY*.001)))},{passive:false});
function gorunumKaydir(o){kamera.setViewOffset(innerWidth,innerHeight,0,innerHeight*o,innerWidth,innerHeight)}
function boyutla(){ren.setSize(innerWidth,innerHeight,false);kamera.aspect=innerWidth/innerHeight;kamera.updateProjectionMatrix()}
addEventListener('resize',boyutla);boyutla();Kam.genel();Kam.mh=Kam.m;
