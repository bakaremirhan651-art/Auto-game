/* ===== Araç modelleme. Uzunluk +x (ön), yükseklik y, genişlik z ===== */
const V=THREE;
const SINIF={
 e30:{ad:'BMW M3 E30',tur:'Oyuncu aracı',fiyat:14000,sev:1,guc:17,hiz:66,L:4.35,W:1.75,wb:2.57,r:.31,y0:.26,oyuncu:true,
  govde:[[-2.17,.45],[-2.14,1.0],[-1.45,1.02],[.85,.93],[2.1,.74],[2.17,.42]],cam:[[-1.45,.99],[-.9,1.36],[.2,1.37],[.95,.91]]},
 hatch:{ad:'Minik GT',tur:'Hatchback',fiyat:0,sev:1,guc:11,hiz:50,L:3.9,W:1.8,wb:2.5,r:.37,y0:.3,
  govde:[[-1.95,.5],[-1.93,1.05],[-1.6,1.12],[.75,1.06],[1.75,.86],[1.95,.62]],cam:[[-1.82,1.08],[-1.5,1.68],[.2,1.7],[1.0,1.04]]},
 sedan:{ad:'Anadolu 1600',tur:'Klasik sedan',fiyat:2200,sev:2,guc:12.5,hiz:55,L:4.4,W:1.8,wb:2.7,r:.37,y0:.32,
  govde:[[-2.2,.5],[-2.18,1.02],[-1.35,1.08],[1.0,1.05],[2.15,.93],[2.2,.55]],cam:[[-1.35,1.05],[-.95,1.66],[.45,1.66],[1.05,1.02]]},
 jdm:{ad:'Raiden RS',tur:'JDM spor',fiyat:5500,sev:3,guc:15.5,hiz:64,L:4.4,W:1.9,wb:2.65,r:.39,y0:.28,
  govde:[[-2.2,.48],[-2.15,.98],[-1.5,1.04],[.7,.95],[1.8,.76],[2.2,.5]],cam:[[-1.5,1.0],[-.65,1.45],[.25,1.46],[1.05,.93]]},
 suv:{ad:'Toros X',tur:'SUV',fiyat:8000,sev:4,guc:16,hiz:62,L:4.6,W:2.05,wb:2.85,r:.47,y0:.45,
  govde:[[-2.3,.7],[-2.28,1.35],[-1.9,1.42],[1.0,1.38],[2.2,1.22],[2.3,.75]],cam:[[-2.18,1.38],[-1.95,2.12],[.45,2.14],[1.12,1.35]]},
 muscle:{ad:'Boğa 70',tur:'Klasik muscle',fiyat:13000,sev:5,guc:18,hiz:68,L:4.9,W:2.0,wb:2.95,r:.42,y0:.33,
  govde:[[-2.45,.52],[-2.42,1.06],[-1.55,1.12],[.45,1.03],[2.35,.93],[2.45,.55]],cam:[[-1.6,1.08],[-.95,1.56],[-.05,1.57],[.6,1.0]]},
 super:{ad:'Şahin V12',tur:'Süper spor',fiyat:30000,sev:7,guc:21,hiz:80,L:4.6,W:2.1,wb:2.75,r:.4,y0:.22,
  govde:[[-2.3,.45],[-2.27,.96],[-1.5,.98],[.3,.86],[1.6,.62],[2.3,.36]],cam:[[-1.15,.9],[-.45,1.27],[.25,1.26],[1.25,.72]]},
 klasik:{ad:'Yadigar 124',tur:'Klasik',fiyat:3200,sev:1,guc:11.5,hiz:52,L:4.3,W:1.75,wb:2.55,r:.36,y0:.34,
  govde:[[-2.15,.55],[-2.14,1.04],[-1.2,1.07],[.9,1.05],[2.12,.98],[2.15,.58]],cam:[[-1.25,1.05],[-.95,1.7],[.45,1.7],[.9,1.02]]},
 tosbaga:{ad:'Tosbağa',tur:'Nostaljik',fiyat:2800,sev:1,guc:10.5,hiz:48,L:4.0,W:1.75,wb:2.45,r:.37,y0:.34,
  govde:[[-2.0,.55],[-1.9,.92],[-1.35,1.08],[.85,1.05],[1.7,.88],[2.0,.55]],cam:[[-1.45,1.05],[-.75,1.68],[.15,1.7],[.85,1.02]]},
 minibus:{ad:'Karavan T1',tur:'Minibüs',fiyat:6500,sev:2,guc:11,hiz:46,L:4.5,W:1.95,wb:2.7,r:.39,y0:.38,
  govde:[[-2.25,.6],[-2.24,1.22],[-2.0,1.28],[1.9,1.28],[2.22,1.12],[2.25,.65]],cam:[[-2.18,1.25],[-2.0,2.15],[1.65,2.16],[2.1,1.24]]},
 wagon:{ad:'Yolcu Kombi',tur:'Station wagon',fiyat:4800,sev:2,guc:13,hiz:56,L:4.6,W:1.85,wb:2.8,r:.38,y0:.32,
  govde:[[-2.3,.55],[-2.28,1.02],[-1.8,1.06],[.9,1.02],[2.2,.85],[2.3,.55]],cam:[[-2.22,1.02],[-2.0,1.6],[.3,1.62],[1.1,.99]]}
};
const BOYALAR=['#d5202a','#1155d6','#0f8f55','#ffb800','#f2f3f5','#101216','#7b2fd0','#ff6a13','#12b5c9','#8a9099','#5b0f1a','#ff4f9a'];
const VARSAYILAN=()=>({renk:'#d5202a',boya:'metalik',jant:0,jantRenk:'#d9dde3',spoyler:0,yuk:0,film:.35,far:'#fff1c4',neon:'',kaliper:'',karbon:0,motor:0,turbo:0});
const ORTAK={};
function ortak(){if(ORTAK.lastik)return ORTAK;const d=disDoku();
 ORTAK.lastik=new V.MeshStandardMaterial({color:0x1a1a1d,roughness:.85,bumpMap:d,bumpScale:.03});
 ORTAK.yanak=new V.MeshStandardMaterial({color:0x101013,roughness:.7});
 ORTAK.krom=new V.MeshStandardMaterial({color:0xe8ecf2,metalness:1,roughness:.08});
 ORTAK.siyah=new V.MeshStandardMaterial({color:0x0c0d10,roughness:.55,metalness:.2});
 ORTAK.disk=new V.MeshStandardMaterial({color:0x8b9097,metalness:.9,roughness:.35});
 ORTAK.kaliper=new V.MeshStandardMaterial({color:0xe0201c,roughness:.35,metalness:.3});
 ORTAK.karbon=new V.MeshPhysicalMaterial({map:karbonDoku(),metalness:.5,roughness:.35,clearcoat:1,clearcoatRoughness:.05});
 ORTAK.stop=new V.MeshStandardMaterial({color:0x8a0005,emissive:0xff0d0d,emissiveIntensity:1.4,roughness:.2});
 ORTAK.sinyal=new V.MeshStandardMaterial({color:0xff9200,emissive:0xff7a00,emissiveIntensity:.5});
 ORTAK.hale=haleDoku();return ORTAK}
const BOYAMAT={},JANTMAT={},CAMMAT={};
function boyaMat(o){const k=o.renk+o.boya;return o.ozel?yeniBoya(o):BOYAMAT[k]||(BOYAMAT[k]=yeniBoya(o))}
function yeniBoya(o){const m=o.boya;return new V.MeshPhysicalMaterial({color:new V.Color(o.renk).convertSRGBToLinear(),
 metalness:m==='mat'?.15:m==='sedef'?.45:.65,roughness:m==='mat'?.75:m==='sedef'?.18:.3,clearcoat:m==='mat'?0:1,clearcoatRoughness:.04,
 ...(m==='sedef'?{sheen:1,sheenColor:new V.Color(0x88bbff),sheenRoughness:.3}:{}),envMapIntensity:m==='mat'?.5:1.2})}
function ekle(g,geo,mat,x=0,y=0,z=0){const m=new V.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m}
const kutu=(g,w,h,d,mat,x,y,z)=>ekle(g,new V.BoxGeometry(w,h,d),mat,x,y,z);
const silindir=(g,r1,r2,h,mat,x,y,z,n=24)=>ekle(g,new V.CylinderGeometry(r1,r2,h,n),mat,x,y,z);
function yuvarlak(g,w,h,d,mat,x,y,z,r=.05){const s=new V.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-h/2);s.lineTo(a,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-b);s.lineTo(w/2,b);s.quadraticCurveTo(w/2,h/2,a,h/2);s.lineTo(-a,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,b);s.lineTo(-w/2,-b);s.quadraticCurveTo(-w/2,-h/2,-a,-h/2);
 const geo=new V.ExtrudeGeometry(s,{depth:d-r*2,bevelEnabled:true,bevelSize:r*.6,bevelThickness:r,bevelSegments:3});geo.translate(0,0,-(d-r*2)/2);return ekle(g,geo,mat,x,y,z)}
function cubuk(g,a,b,k,mat){const A=new V.Vector3(...a),B=new V.Vector3(...b),m=kutu(g,k,A.distanceTo(B),k,mat,0,0,0);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new V.Vector3(0,1,0),B.sub(A).normalize());return m}

function tekerlek(s,o){const g=new V.Group(),M=ortak(),r=s.r,w=.32,ri=r*.68;
 const prof=[[ri,-w/2],[r*.9,-w/2],[r*.98,-w*.4],[r,-w*.28],[r,w*.28],[r*.98,w*.4],[r*.9,w/2],[ri,w/2]].map(p=>new V.Vector2(...p));
 ekle(g,new V.LatheGeometry(prof,40),M.lastik).rotation.x=Math.PI/2;
 for(const z of[-w/2,w/2])ekle(g,new V.TorusGeometry(r*.8,.012,6,40),M.yanak,0,0,z);
 const jm=JANTMAT[o.jantRenk]||(JANTMAT[o.jantRenk]=new V.MeshStandardMaterial({color:new V.Color(o.jantRenk).convertSRGBToLinear(),metalness:1,roughness:.16,envMapIntensity:1.4}));
 silindir(g,ri,ri,w*.8,M.siyah,0,0,-.03,32).rotation.x=Math.PI/2;
 silindir(g,ri*.8,ri*.8,.03,M.disk,0,0,w*.38).rotation.x=Math.PI/2;
 kutu(g,ri*.35,ri*.7,.06,M.kaliper,ri*.58,0,w*.41);
 ekle(g,new V.TorusGeometry(ri*.97,.028,10,40),jm,0,0,w/2);
 const kol=(a,kal,ofs=0)=>{const p=new V.Group();p.rotation.z=a;kutu(p,kal,ri*.92,.04,jm,ofs,ri*.48,w/2+.012);g.add(p)};
 if(o.jant===0)for(let i=0;i<5;i++)kol(i*1.2566,.085);
 else if(o.jant===1)for(let i=0;i<7;i++){kol(i*.8976,.035,-.035);kol(i*.8976,.035,.035)}
 else if(o.jant===2)for(let i=0;i<20;i++)kol(i*.31416,.022);
 else{silindir(g,ri*.92,ri*.92,.03,jm,0,0,w/2-.005,32).rotation.x=Math.PI/2;for(let i=0;i<6;i++)silindir(g,ri*.16,ri*.16,.02,M.siyah,Math.cos(i*1.047)*ri*.58,Math.sin(i*1.047)*ri*.58,w/2+.015).rotation.x=Math.PI/2}
 silindir(g,ri*.22,ri*.26,.09,M.krom,0,0,w/2+.02).rotation.x=Math.PI/2;
 return g}

function extrudeProfil(s,W,bev,L,daralt){const geo=new V.ExtrudeGeometry(s,{depth:W-bev*2,bevelEnabled:true,bevelThickness:bev,bevelSize:bev*.6,bevelOffset:-bev*.6,bevelSegments:5,curveSegments:18});
 geo.translate(0,0,-(W-bev*2)/2);const p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)*daralt(p.getX(i),p.getY(i)));return geo}

/* ---- yumuşak gövde: enine kesitlerden örülen yüzey ---- */
function egri(noktalar,yaricap){ /* köşeleri yuvarlatılmış çizginin y(x) fonksiyonu */
 const n=[noktalar[0]];
 for(let i=1;i<noktalar.length-1;i++){const[a,b,c]=[noktalar[i-1],noktalar[i],noktalar[i+1]],
  u=Math.hypot(a[0]-b[0],a[1]-b[1]),v=Math.hypot(c[0]-b[0],c[1]-b[1]),d=Math.min(yaricap,u*.48,v*.48),
  p=[b[0]+(a[0]-b[0])*d/u,b[1]+(a[1]-b[1])*d/u],q=[b[0]+(c[0]-b[0])*d/v,b[1]+(c[1]-b[1])*d/v];
  for(let k=0;k<=8;k++){const t=k/8,s=1-t;n.push([s*s*p[0]+2*s*t*b[0]+t*t*q[0],s*s*p[1]+2*s*t*b[1]+t*t*q[1]])}}
 n.push(noktalar[noktalar.length-1]);
 return x=>{if(x<=n[0][0])return n[0][1];for(let i=1;i<n.length;i++)if(x<=n[i][0]){const a=n[i-1],b=n[i];return a[1]+(b[1]-a[1])*(x-a[0])/Math.max(1e-6,b[0]-a[0])}return n[n.length-1][1]}}
/* kesitler: her x için sağdan tepeye [y,z] noktaları; sol yarı aynalanır. secim(i,j,x) -> malzeme */
function orgu(g,xs,yarim,secim,kapak){
 const halka=xs.map(x=>{const y=yarim(x);return[...y.map(p=>[x,p[0],p[1]]),...y.slice(0,-1).reverse().map(p=>[x,p[0],-p[1]])]}),
  m=halka[0].length,poz=halka.flat(2),ind=[];
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;ind.push(a,b,a+1,b,b+1,a+1)}
 const tam=new V.BufferGeometry();tam.setAttribute('position',new V.Float32BufferAttribute(poz,3));tam.setIndex(ind);tam.computeVertexNormals();
 const nor=tam.attributes.normal.array,kova=new Map();
 const koy=(mat,p,n)=>{let k=kova.get(mat);if(!k)kova.set(mat,k={p:[],n:[],u:[]});k.p.push(...p);k.n.push(...n);k.u.push(p[0],p[1]+p[2])};
 let t=0;for(let i=0;i<xs.length-1;i++)for(let j=0;j<m-1;j++){const mat=secim(Math.min(j,m-2-j),(xs[i]+xs[i+1])/2);
  for(let k=0;k<6;k++){const v=ind[t++]*3;koy(mat,poz.slice(v,v+3),nor.slice(v,v+3))}}
 if(kapak)for(const[i,yon]of[[0,-1],[xs.length-1,1]]){const h=halka[i],o=h.reduce((s,p)=>[s[0]+p[0]/m,s[1]+p[1]/m,0],[0,0,0]);
  for(let j=0;j<m;j++){const a=h[j],b=h[(j+1)%m];for(const p of yon>0?[o,b,a]:[o,a,b])koy(kapak,p,[yon,0,0])}}
 for(const[mat,k]of kova){const geo=new V.BufferGeometry();geo.setAttribute('position',new V.Float32BufferAttribute(k.p,3));geo.setAttribute('normal',new V.Float32BufferAttribute(k.n,3));geo.setAttribute('uv',new V.Float32BufferAttribute(k.u,2));ekle(g,geo,mat)}}
const ornekle=(a,b,n,ek=[])=>[...new Set([...Array(n+1)].map((_,i)=>a+(b-a)*i/n).concat(ek.filter(x=>x>a&&x<b)).map(x=>+x.toFixed(3)))].sort((p,q)=>p-q);
const YARICAP={tosbaga:.9,super:.55,jdm:.4,hatch:.38,minibus:.3,suv:.3,wagon:.36,sedan:.3,klasik:.24,muscle:.3,e30:.22};

function yedekArac(tip,o){
 const s=SINIF[tip],M=ortak(),kok=new V.Group(),govde=new V.Group(),L=s.L,W=s.W,boya=boyaMat(o),hx=L/2,wx=s.wb/2,r=s.r;
 kok.add(govde);
 /* alt gövde: yuvarlak burun, omuz hattı, kavisli çamurluklar */
 const g=s.govde,a=r+.07,rad=YARICAP[tip]||.3,n=g.length;
 const ust=egri([[-hx,g[1][1]-.09],...g.slice(1,-1).map((p,i)=>i===0?[Math.max(p[0],-hx+.08),p[1]]:p),[hx,g[n-1][1]+.07]].sort((p,q)=>p[0]-q[0]),rad);
 const ucu=x=>{const t=Math.min(1,(hx-Math.abs(x))/.3);return Math.sqrt(Math.max(0,1-(1-t)*(1-t)))};
 const kemer=x=>{for(const c of[-wx,wx]){const d=Math.abs(x-c);if(d<a)return Math.max(s.y0,r+Math.sqrt(a*a-d*d))}return s.y0};
 const yanW=x=>(W/2*(1-.09*Math.pow(Math.abs(x)/hx,4))+[-wx,wx].reduce((t,c)=>t+.035*Math.exp(-Math.pow((x-c)/(a*.9),2)),0))*(.84+.16*ucu(x));
 const kesit=x=>{const e=ucu(x),w=yanW(x),alt=s.y0+(1-e)*.09,u=ust(x),orta=(u+alt)/2,tp=orta+(u-orta)*(.8+.2*e),
   ya=Math.max(alt+.03,kemer(x)),ic=Math.min(W/2-.34,w-.05),omuz=Math.max(tp-.17,ya+.04),kose=Math.max(tp-.05,ya+.07),kenar=Math.max(tp-.005,ya+.095);
  return{alt:[[alt,0],[alt,ic],[ya,ic],[ya,w*.955]],
   dis:[[ya,w*.955],[ya+.035,w*.99],[Math.max(ya+.07,(alt+omuz)*.5),w],[omuz,w*.99],[kose,w*.945],[kenar,w*.82],[Math.max(tp+.012,kenar-.03),w*.5],[tp+.028,0]]}};
 const kemerX=[-wx,wx].flatMap(c=>[...Array(15)].map((_,i)=>c-a*Math.cos(i*Math.PI/14)).concat(c-a-.004,c+a+.004));
 const xs=ornekle(-hx,hx,46,kemerX.concat([-hx+.03,-hx+.09,-hx+.18,hx-.18,hx-.09,hx-.03]));
 orgu(govde,xs,x=>kesit(x).dis,()=>boya,boya);
 orgu(govde,xs,x=>kesit(x).alt,()=>M.siyah,M.siyah);
 /* kabin: tek parça cam kubbe; tavan ve direkler yüzeyin üstüne boyanır */
 const [c0,c1,c2,c3]=s.cam,kw=W*.84,h=c1[1]-c0[1];
 const cati=egri([[c0[0],ust(c0[0])-.03],c1,[(c1[0]+c2[0])/2,Math.max(c1[1],c2[1])+.075],c2,[c3[0],ust(c3[0])-.02]],Math.max(.16,rad*.8));
 const kubbe=x=>{const b=ust(x)-.035,t=Math.max(b+.012,cati(x)),H=t-b,bw=Math.min(W*.445,yanW(x)*.93),tw=bw-Math.min(1,H/h)*W*.1;
  return[[b,bw],[b+.035,bw-.008],[b+H*.55,(bw+tw)/2+.012],[b+H*.88,tw],[b+H*.965,tw*.9],[b+H,tw*.62],[b+H+.025,0]]};
 const cam=CAMMAT[o.film]||(CAMMAT[o.film]=new V.MeshPhysicalMaterial({color:0x05090f,metalness:.35,roughness:.04,transparent:true,opacity:.62+o.film*.38,envMapIntensity:.9,depthWrite:false}));
 const tavanM=o.karbon?M.karbon:o.tavan?boyaMat({renk:o.tavan,boya:'metalik'}):boya,bx=(c1[0]+c2[0])/2-.1;
 const uzun=['suv','wagon','minibus'].includes(tip),cEk=tip==='minibus'?[(c1[0]+bx)/2,(bx+c2[0])/2]:uzun?[(c1[0]+bx)/2-.05]:[];
 const cD=c1[0]+(['hatch','tosbaga'].includes(tip)?.2:uzun?.04:.12);
 orgu(govde,ornekle(c0[0],c3[0],44,[c1[0],c2[0],cD,bx-.04,bx+.04,...cEk.flatMap(x=>[x-.035,x+.035])]),kubbe,(j,x)=>{
   if(j>=4)return x>c1[0]-.02&&x<c2[0]+.02?tavanM:cam;
   if(j===3)return boya;
   if(j===0)return M.siyah;
   if(x<cD&&x>c0[0]+.04)return boya;
   if(Math.abs(x-bx)<.04||cEk.some(e=>Math.abs(x-e)<.035))return M.siyah;
   return cam});
 /* iç mekan */
 for(const z of[-.36,.36]){yuvarlak(govde,.16,h*.55,.42,M.siyah,(c1[0]+c2[0])/2-.15,c0[1]+h*.2,z)}
 kutu(govde,.3,.12,kw*.8,M.siyah,c3[0]-.35,c0[1]-.01,0);
 for(const k of[1,-1]){const alt=k*(kw/2+.02);
  cubuk(govde,[c0[0]+.08,ust(c0[0]+.08)-.015,alt],[c3[0]-.08,ust(c3[0]-.08)-.015,alt],.022,M.krom);
  /* ayna */
  kutu(govde,.07,.05,.2,M.siyah,c3[0]-.12,c3[1]+.05,k*(W/2));
  yuvarlak(govde,.16,.14,.24,boya,c3[0]-.13,c3[1]+.11,k*(W/2+.13));
  kutu(govde,.01,.1,.19,M.krom,c3[0]-.22,c3[1]+.11,k*(W/2+.13));
  /* kapı çizgisi, kol, marşpiyel */
  for(const x of[c3[0]-.15,bx-.02])kutu(govde,.014,c0[1]-s.y0-.16,.01,M.siyah,x,(c0[1]+s.y0)/2,k*(W/2+.002));
  kutu(govde,.17,.04,.035,M.krom,bx+.17,c0[1]-.16,k*(W/2+.008));
  yuvarlak(govde,s.wb-r*2-.2,.12,.1,M.siyah,0,s.y0+.05,k*(W/2-.04),.03);
  /* çamurluk dudağı */
  for(const x of[-wx,wx])ekle(govde,new V.TorusGeometry(a+.015,tip==='suv'?.06:.028,8,28,Math.PI),tip==='suv'?M.siyah:boya,x,r,k*(W/2-.02))}
 /* kaput */
 const e=g[g.length-2],f=g[g.length-3],kp=[(e[0]+f[0])/2,ust((e[0]+f[0])/2)],aci=Math.atan2(e[1]-f[1],e[0]-f[0]),ku=Math.hypot(e[0]-f[0],e[1]-f[1]);
 if(o.karbon){yuvarlak(govde,ku*.86,.05,W*.62,M.karbon,kp[0],kp[1]+.035,0,.015).rotation.z=aci}
 if(tip==='muscle'){yuvarlak(govde,.8,.14,.55,o.karbon?M.karbon:boya,kp[0],kp[1]+.09,0,.04).rotation.z=aci;kutu(govde,.03,.07,.42,M.siyah,kp[0]+.42,kp[1]+.09,0);
  for(const z of[-.4,.4])for(let i=0;i<8;i++){const x0=c3[0]+.04+(hx-.2-c3[0])*i/8,x1=c3[0]+.04+(hx-.2-c3[0])*(i+1)/8;cubuk(govde,[x0,ust(x0)+.014,z],[x1,ust(x1)+.014,z],.07,M.siyah)}}
 /* farlar, stoplar, tamponlar */
 const on=g[g.length-1],arka=g[0],fy=(on[1]+e[1])/2-.02,far=farMat(o.far);
 const fx=tip==='super'?hx-.22:hx-.035,fyy=tip==='super'?ust(fx)-.045:Math.min(fy,ust(fx)-.09);
 for(const k of[1,-1]){const z=k*W*.31;
  if(['muscle','sedan','klasik','tosbaga','minibus'].includes(tip)){const c=silindir(govde,.11,.11,.08,far,fx+.03,fyy,z);c.rotation.z=Math.PI/2;ekle(govde,new V.TorusGeometry(.12,.022,8,24),M.krom,fx+.07,fyy,z).rotation.y=Math.PI/2}
  else yuvarlak(govde,.12,tip==='super'?.06:.12,.4,far,fx,fyy,z,.025).rotation.y=k*.14;
  if(!['muscle','sedan','klasik','tosbaga','minibus'].includes(tip))yuvarlak(govde,.09,tip==='super'?.11:.17,.46,M.siyah,fx-.012,fyy,z,.035).rotation.y=k*.14;
  kutu(govde,.06,.04,.09,M.sinyal,fx,fyy-.115,k*W*.33);
  yuvarlak(govde,.08,.18,.47,M.siyah,-hx+.055,arka[1]+(g[1][1]-arka[1])*.68,k*W*.29,.025);
  yuvarlak(govde,.09,.14,.42,M.stop,-hx+.045,arka[1]+(g[1][1]-arka[1])*.68,k*W*.3,.02);
  for(const [x,renk,boy] of[[hx+.08,o.far,.75],[-hx-.08,'#ff1010',.6]]){const sp=new V.Sprite(haleMat(renk));sp.position.set(x,x>0?fyy:arka[1]+(g[1][1]-arka[1])*.68,z);sp.scale.set(boy,boy,1);govde.add(sp)}}
 const tampon=['muscle','sedan','klasik','tosbaga','minibus'].includes(tip)?M.krom:M.siyah;
 if(tip!=='super')yuvarlak(govde,.22,.15,yanW(hx-.1)*2+.03,tampon,hx-.07,s.y0+.11,0,.07);yuvarlak(govde,.22,.17,yanW(-hx+.1)*2+.03,tampon,-hx+.07,s.y0+.13,0,.07);
 /* ızgara ve hava girişi */
 const iy=Math.min(fyy,ust(hx)-.11);
 if(tip!=='tosbaga'){if(tip!=='super'){yuvarlak(govde,.05,.15,W*.36,M.siyah,hx-.008,iy,0,.02);for(const d of[-.035,.035])kutu(govde,.02,.014,W*.33,M.krom,hx+.02,iy+d,0)}
  yuvarlak(govde,.05,.075,W*.46,M.siyah,hx+.035,s.y0+.1,0,.02)}
 kutu(govde,.02,.11,.5,ORTAK.plaka||(ORTAK.plaka=new V.MeshStandardMaterial({color:0xf5f5f5})),-hx-.045,s.y0+.34,0);
 if(tip==='jdm'||tip==='super')yuvarlak(govde,.3,.05,W*.96,M.karbon,hx-.1,s.y0-.01,0,.015);
 /* egzoz */
 kok.userData.egzoz=[];const cift=['jdm','suv','muscle','super'].includes(tip);
 for(const k of cift?[1,-1]:[1]){const z=k*W*.27,b=silindir(govde,.085,.085,.3,M.krom,-hx+.03,s.y0,z);b.rotation.z=Math.PI/2;silindir(govde,.062,.062,.02,M.siyah,-hx-.125,s.y0,z).rotation.z=Math.PI/2;kok.userData.egzoz.push(new V.Vector3(-hx-.2,s.y0,z))}
 /* spoyler */
 if(o.spoyler){const x=-hx+.32,y=g[1][1]+(o.spoyler===2?.42:.07);
  if(o.spoyler===1)yuvarlak(govde,.3,.07,W*.8,boya,-hx+.18,y,0,.02).rotation.z=-.18;
  else{yuvarlak(govde,.42,.055,W*1.02,M.karbon,x-.1,y,0,.015).rotation.z=.08;for(const k of[1,-1]){cubuk(govde,[x,g[1][1]-.03,k*W*.27],[x-.1,y,k*W*.27],.07,M.siyah);yuvarlak(govde,.46,.22,.03,M.karbon,x-.1,y,k*W*.51,.01)}}}
 if(tip==='suv')for(const k of[1,-1]){cubuk(govde,[c1[0]+.1,c1[1]+.17,k*.6],[c2[0]-.1,c2[1]+.17,k*.6],.06,M.krom)}
 if(o.turbo>0)silindir(govde,.09,.11,.1,M.krom,kp[0]-.1,kp[1]+.1,-.32).rotation.z=-1.3;
 /* tekerlekler */
 kok.userData.teker=[];
 for(const x of[-wx,wx])for(const k of[1,-1]){const t=tekerlek(s,o);t.position.set(x,r,k*(W/2-.15));if(k<0)t.rotation.y=Math.PI;t.userData.yon=k<0?1:-1;kok.add(t);kok.userData.teker.push(t)}
 govde.position.y=o.yuk*.065;
 if(o.neon){const n=ekle(kok,new V.PlaneGeometry(L*1.2,W*1.7),new V.MeshBasicMaterial({map:M.hale,color:o.neon,transparent:true,depthWrite:false,blending:V.AdditiveBlending}),0,.03,0);n.rotation.x=-Math.PI/2;n.castShadow=false;
  for(const k of[1,-1])kutu(govde,s.wb-r*2,.03,.04,new V.MeshBasicMaterial({color:o.neon}),0,s.y0-.02,k*(W/2-.1))}
 birlestir(govde);kok.userData.teker.forEach(birlestir);
 const hz=new V.Mesh(HUZME.geo,HUZME.mat);hz.position.set(hx,.62,0);hz.visible=HUZME.mat.visible;kok.add(hz);
 kok.userData.govde=govde;kok.userData.boya=boya;return kok}
function birak(obj){obj.traverse(n=>{if(n.geometry&&!n.isSprite&&!n.geometry.userData.ortak)n.geometry.dispose()});obj.parent&&obj.parent.remove(obj)}

const FARLAR={},HALELER={};
function farMat(c){return FARLAR[c]||(FARLAR[c]=new V.MeshStandardMaterial({color:c,emissive:new V.Color(c),emissiveIntensity:.5,roughness:.1}))}
function haleMat(c){return HALELER[c]||(HALELER[c]=new V.SpriteMaterial({map:ortak().hale,color:c,transparent:true,opacity:.1,depthWrite:false,blending:V.AdditiveBlending}))}
/* far hüzmesi: uzunluk boyunca sönen koni */
const HUZME=(()=>{const geo=new V.CylinderGeometry(.18,1.5,9,18,1,true);geo.rotateZ(Math.PI/2);geo.translate(4.5,0,0);geo.rotateZ(-.07);geo.userData.ortak=1;
 const t=new V.CanvasTexture(tuval(8,128,g=>{const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,8,128)}));
 return{geo,mat:new V.MeshBasicMaterial({color:0xffe9b0,alphaMap:t,transparent:true,opacity:0,depthWrite:false,side:V.DoubleSide,blending:V.AdditiveBlending,visible:false,fog:false})}})();
/* aynı malzemeli parçaları tek çizim çağrısında birleştirir */
function birlestir(grup){grup.updateMatrixWorld(true);const ters=grup.matrixWorld.clone().invert(),kova=new Map(),sil=[];
 grup.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||Array.isArray(n.material))return;const a=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();a.applyMatrix4(ters.clone().multiply(n.matrixWorld));
  const k=n.material.uuid+(n.castShadow?1:0);if(!kova.has(k))kova.set(k,{m:n.material,g:n.castShadow,al:n.receiveShadow,l:[]});kova.get(k).l.push(a);sil.push(n)});
 sil.forEach(n=>{n.parent.remove(n);if(!n.geometry.userData.ortak)n.geometry.dispose()});
 for(const{m,g,al,l}of kova.values()){const top=l.reduce((t,a)=>t+a.attributes.position.count,0),geo=new V.BufferGeometry();
  for(const[ad,b]of[['position',3],['normal',3],['uv',2]]){const d=new Float32Array(top*b);let o=0;for(const a of l){if(a.attributes[ad])d.set(a.attributes[ad].array,o);o+=a.attributes.position.count*b}geo.setAttribute(ad,new V.BufferAttribute(d,b))}
  l.forEach(a=>a.dispose());const mesh=new V.Mesh(geo,m);mesh.castShadow=g;mesh.receiveShadow=al;grup.add(mesh)}
 return grup}
