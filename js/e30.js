/* ===== Oyuncu aracı: BMW M3 E30 =====
   Sıra: GLB -> USDZ -> yerleşik yedek. Modelin burnu +Z'ye hizalanır,
   oyuna yerleştirirken oyunun ileri ekseni olan +X'e döndürülür.            */
const E30_ATIF='Model: “[FREE] BMW M3 E30” — Martin Trafas (Bexxie), CC BY 4.0';
const OYUNCU={sablon:null,hata:false,kaynak:null};
const E30M={ /* kaynak malzemeler */ };
const E30C={boya:{},jant:{},kaliper:{},far:{},doku:{}};
let E30_STOP=null,E30_STOP_SURUS=null,e30Gece=0;
const frenHaleM=new V.SpriteMaterial({map:haleDoku(),color:0xff1a10,transparent:true,depthWrite:false,blending:V.AdditiveBlending});

function e30Hazirla(kok){
  kok.updateMatrixWorld(true);
  const meshler=[];kok.traverse(n=>{if(n.isMesh)meshler.push(n)});
  if(!meshler.length)throw new Error('Dosyada hiç mesh yok');
  const malz=n=>(n.material&&n.material.name)||'';
  const kalan=meshler.filter(n=>!malz(n).startsWith('Logo_Plane')); /* görünmez düzlemler ölçümü bozuyor */
  for(const n of kalan){n.castShadow=n.receiveShadow=true;n.geometry.userData.ortak=1;const m=n.material;if(m&&m.name)E30M[m.name]=E30M[m.name]||m}
  const merkez=n=>new V.Box3().setFromObject(n).getCenter(new V.Vector3());
  const lastikler=kalan.filter(n=>/TIRE/i.test(malz(n)));
  const yuvalar=lastikler.length===4?lastikler.map(merkez):[];
  const model=new V.Group(),govde=new V.Group();govde.name='e30govde';model.add(govde);
  const ortaZ=yuvalar.reduce((t,c)=>t+c.z,0)/4;
  const tekerler=yuvalar.map(c=>{const d=new V.Group(),s=new V.Group(),t=new V.Group();d.position.copy(c);d.name=c.z>ortaZ?'e30on':'e30arka';s.name='e30spin';s.rotation.y=Math.PI/2;s.userData.yon=1;t.rotation.y=-Math.PI/2;s.add(t);d.add(s);model.add(d);return{c,d,t}});
  const M=new V.Matrix4();
  for(const n of kalan){
    const parca=/TIRE|_RIM|Brake_Disc|Caliper/i.test(malz(n));
    if(parca&&tekerler.length){
      const c0=merkez(n),w=tekerler.reduce((a,b)=>b.c.distanceTo(c0)<a.c.distanceTo(c0)?b:a);
      /* ön tekerlekler dosyada kırık duruyor: düşey eksendeki dönüşü sıfırla */
      const e=n.matrixWorld.elements;let yaw=Math.atan2(-e[2],e[0]);if(yaw>Math.PI/2)yaw-=Math.PI;if(yaw<-Math.PI/2)yaw+=Math.PI;
      M.makeRotationY(-yaw).multiply(new V.Matrix4().makeTranslation(-w.c.x,-w.c.y,-w.c.z)).multiply(n.matrixWorld);
      (/Caliper/i.test(malz(n))?w.d:w.t).add(n);
    }else{M.copy(n.matrixWorld);govde.add(n)}
    M.decompose(n.position,n.quaternion,n.scale);
  }
  /* yön: uzun eksen Z, farlar +Z tarafında */
  const yonlu=new V.Group();yonlu.add(model);yonlu.updateMatrixWorld(true);
  let b=new V.Box3().setFromObject(yonlu),boyut=b.getSize(new V.Vector3());
  if(boyut.x>boyut.z)model.rotation.y=Math.PI/2;
  yonlu.updateMatrixWorld(true);
  const far=kalan.find(n=>/HEADLIGHT/i.test(malz(n)));
  if(far&&merkez(far).z<new V.Box3().setFromObject(yonlu).getCenter(new V.Vector3()).z)model.rotation.y+=Math.PI;
  yonlu.updateMatrixWorld(true);b=new V.Box3().setFromObject(yonlu);boyut=b.getSize(new V.Vector3());
  const olcek=MODEL_CONFIG.oyuncu.uzunluk/boyut.z;yonlu.scale.setScalar(olcek);yonlu.updateMatrixWorld(true);
  b=new V.Box3().setFromObject(yonlu);const o=b.getCenter(new V.Vector3());yonlu.position.set(-o.x,-b.min.y,-o.z);
  const sablon=new V.Group();sablon.add(yonlu);
  /* lens: ağır "transmission" geçişi yerine saydamlık; dokusu aynen kalır */
  const lens=E30M.BMW_E30_M3_LENS;if(lens){lens.transmission=0;lens.transparent=true;lens.opacity=.6;lens.depthWrite=false}
  const stop=E30M.BMW_E30_M3_TAILLIGHT_REFLECTOR;
  if(stop){stop.emissive.set(0xff2a1a);E30_STOP=stop;E30_STOP_SURUS=stop.clone()}
  sablon.userData={olcek,tekerSayisi:tekerler.length};
  return sablon}

function oyuncuModeliYukle(ilerleme){
  const a=MODEL_CONFIG.oyuncu,glbYol=MODEL_CONFIG.klasor+a.glb,usdzYol=MODEL_CONFIG.klasor+a.usdz;
  const indir=yol=>fetch(yol).then(async r=>{if(!r.ok)throw new Error('HTTP '+r.status);
    const top=+r.headers.get('content-length')||0;if(!r.body||!r.body.getReader)return r.arrayBuffer();
    const okur=r.body.getReader(),par=[];let n=0;for(;;){const{done,value}=await okur.read();if(done)break;par.push(value);n+=value.length;ilerleme(top?Math.min(99,n*100/top|0):(n/1048576).toFixed(1)+' MB')}
    return new Blob(par).arrayBuffer()});
  const glb=()=>indir(glbYol).then(veri=>new Promise((tamam,hata)=>{
    /* dokular <img> ile yüklensin: her tarayıcıda ve kum havuzunda çalışır */
    const cib=window.createImageBitmap;try{window.createImageBitmap=undefined;new V.GLTFLoader().parse(veri,'',g=>tamam(g.scene),hata)}finally{window.createImageBitmap=cib}}));
  const usdz=()=>indir(usdzYol).then(veri=>{const g=new V.USDZLoader().parse(veri);let n=0;g.traverse(o=>{if(o.isMesh)n++});
    if(!n)throw new Error('USDZ içinde okunabilir (metin tabanlı .usda) geometri yok; ikili .usdc desteklenmiyor. GLB sürümünü kullan.');return g});
  return glb().then(k=>{OYUNCU.sablon=e30Hazirla(k);OYUNCU.kaynak='glb'})
    .catch(h1=>{console.warn('[BMW E30] GLB yüklenemedi ('+glbYol+'):',h1.message||h1,'— USDZ deneniyor.');
      return usdz().then(k=>{OYUNCU.sablon=e30Hazirla(k);OYUNCU.kaynak='usdz'})
        .catch(h2=>{OYUNCU.hata=true;console.warn('[BMW E30] USDZ de yüklenemedi ('+usdzYol+'):',h2.message||h2,'— YEDEK MODEL kullanılıyor.')})})}

/* ---- malzemeler ---- */
/* dokunun rengini değiştirir; gölge ve ayrıntı korunur */
function e30DokuBoya(kaynak,renk,secici,anahtar){
  if(E30C.doku[anahtar])return E30C.doku[anahtar];
  const im=kaynak.image,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);
  const d=g.getImageData(0,0,c.width,c.height),p=d.data,h=new V.Color(renk),hr=h.r*255,hg=h.g*255,hb=h.b*255;
  for(let i=0,y=0;y<c.height;y++)for(let x=0;x<c.width;x++,i+=4){const k=secici(p[i],p[i+1],p[i+2],x/c.width,y/c.height);if(!k)continue;p[i]=Math.min(255,hr*k);p[i+1]=Math.min(255,hg*k);p[i+2]=Math.min(255,hb*k)}
  g.putImageData(d,0,0);const t=kaynak.clone();t.source=new V.Source(c);t.needsUpdate=true;return E30C.doku[anahtar]=t}
function e30Boya(o){const k=o.renk+o.boya,s=E30M.BMW_E30_M3_PAINT;if(E30C.boya[k])return E30C.boya[k];
  const m=new V.MeshPhysicalMaterial({name:'BMW_E30_M3_PAINT',color:new V.Color(o.renk).convertSRGBToLinear(),side:V.DoubleSide,
    aoMap:s.aoMap||null,normalMap:s.normalMap||null,
    metalness:o.boya==='mat'?.15:o.boya==='sedef'?.45:.6,roughness:o.boya==='mat'?.75:o.boya==='sedef'?.2:.32,
    clearcoat:o.boya==='mat'?0:1,clearcoatRoughness:.03,envMapIntensity:o.boya==='mat'?.5:1.15});
  if(o.boya==='sedef'){m.sheen=1;m.sheenColor=new V.Color(0x88bbff);m.sheenRoughness=.3}
  return E30C.boya[k]=m}
function e30Jant(o){const s=E30M.BMW_E30_M3_RIM;if(!o.jantRenk||!s.map)return s;
  return E30C.jant[o.jantRenk]||(E30C.jant[o.jantRenk]=(()=>{const m=s.clone();
    /* ortadaki BMW göbeği olduğu gibi kalsın */
    m.map=e30DokuBoya(s.map,o.jantRenk,(r,g,b,u,v)=>Math.hypot(u-.41,v-.56)<.145?0:(r+g+b)/3/125,'jant'+o.jantRenk);return m})())}
function e30Kaliper(o){const s=E30M.Brembo_Calipers;if(!o.kaliper||!s.map)return s;
  return E30C.kaliper[o.kaliper]||(E30C.kaliper[o.kaliper]=(()=>{const m=s.clone();
    /* yalnızca kırmızı boyalı yüzey değişir; yazı ve metal kalır */
    m.map=e30DokuBoya(s.map,o.kaliper,(r,g,b)=>r>55&&r>g*1.7&&r>b*1.7?r/158:0,'kal'+o.kaliper);return m})())}
function e30FarMat(renk){const s=E30M.BMW_E30_M3_HEADLIGHT_REFLECTOR;return E30C.far[renk]||(E30C.far[renk]=(()=>{const m=s.clone();m.emissive=new V.Color(renk).convertSRGBToLinear();m.emissiveIntensity=.12+e30Gece*1.8;return m})())}

function e30Isik(n){e30Gece=n;for(const k in E30C.far)E30C.far[k].emissiveIntensity=.12+n*1.8;if(E30_STOP)E30_STOP.emissiveIntensity=.25+n*1.6}
function e30FrenHazirla(arac_){if(!E30_STOP)return;arac_.traverse(n=>{if(n.isMesh&&n.material===E30_STOP)n.material=E30_STOP_SURUS})}
function e30Fren(basili,gece){if(E30_STOP_SURUS)E30_STOP_SURUS.emissiveIntensity=.25+gece*1.6+(basili?4.5:0)}

/* sahneye bir kopya; diğer araçlarla aynı arayüz (teker, govde, boya, egzoz) */
function e30Arac(o){
  const s=SINIF.e30,kok=new V.Group(),don=new V.Group(),model=OYUNCU.sablon.clone(true),ek=new V.Group();
  don.rotation.y=Math.PI/2;don.add(model);kok.add(don,ek);
  const teker=[],dumen=[];let boya=null;
  model.traverse(n=>{
    if(n.name==='e30spin')teker.push(n);
    if(n.name==='e30on')dumen.push(n);
    if(n.name==='e30govde')n.position.y=o.yuk*.035/OYUNCU.sablon.userData.olcek;
    if(!n.isMesh)return;const ad=n.material.name;
    if(ad==='BMW_E30_M3_PAINT')n.material=boya=e30Boya(o);
    else if(ad==='BMW_E30_M3_RIM')n.material=e30Jant(o);
    else if(ad==='Brembo_Calipers')n.material=e30Kaliper(o);
    else if(ad==='BMW_E30_M3_HEADLIGHT_REFLECTOR')n.material=e30FarMat(o.far)});
  for(const k of[1,-1]){
    for(const[x,y,renk,b]of[[2.22,.6,o.far,.65],[-2.22,.66,'#ff1010',.5]]){const h=new V.Sprite(haleMat(renk));h.position.set(x,y,k*.55);h.scale.set(b,b,1);ek.add(h)}}
  const huzme=new V.Mesh(HUZME.geo,HUZME.mat);huzme.position.set(2.15,.62,0);huzme.visible=HUZME.mat.visible;kok.add(huzme);
  if(o.neon){const n=new V.Mesh(new V.PlaneGeometry(s.L*1.2,s.W*1.7),new V.MeshBasicMaterial({map:ortak().hale,color:o.neon,transparent:true,depthWrite:false,blending:V.AdditiveBlending}));n.rotation.x=-Math.PI/2;n.position.y=.04;kok.add(n)}
  kok.userData={govde:ek,boya:boya||new V.MeshBasicMaterial(),teker,dumen,egzoz:[new V.Vector3(-2.2,.3,.45),new V.Vector3(-2.2,.3,.56)],glb:true};
  return kok}
