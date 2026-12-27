/* ===== GLB / GLTF yükleme. Her model Box3 ile ölçeklenip yere oturtulur ===== */
const MODELLER={};           /* 'araclar.hatch' -> hazır grup */
const YEDEKLER={};           /* 'binalar.servis' -> [yedek grup, konum] */
function normalize(kaynak,ayar){
  const ic=new V.Group();ic.add(kaynak);kaynak.rotation.y+=(ayar.donus||0)*Math.PI/180;ic.updateMatrixWorld(true);
  let kutu3=new V.Box3().setFromObject(ic);const boyut=kutu3.getSize(new V.Vector3());
  const olcek=ayar.uzunluk/Math.max(boyut.x,boyut.z,1e-6);ic.scale.setScalar(olcek);ic.updateMatrixWorld(true);
  kutu3=new V.Box3().setFromObject(ic);const orta=kutu3.getCenter(new V.Vector3());ic.position.set(-orta.x,-kutu3.min.y,-orta.z);
  ic.traverse(n=>{if(n.isMesh){n.castShadow=n.receiveShadow=true;n.geometry.userData.ortak=1}});
  const g=new V.Group();g.add(ic);return g}
function modelleriYukle(bitince){
  if(location.protocol==='file:'){bitince(0,true);return}
  if(!V.GLTFLoader){bitince(0);return}
  const yukleyici=new V.GLTFLoader();
  if(V.DRACOLoader){const d=new V.DRACOLoader();d.setDecoderPath('./lib/draco/');yukleyici.setDRACOLoader(d)}
  const isler=[];
  for(const grup of['araclar','binalar','proplar'])for(const[ad,ayar]of Object.entries(MODEL_CONFIG[grup]||{})){
    isler.push(new Promise(tamam=>yukleyici.load(MODEL_CONFIG.klasor+ayar.dosya,
      gltf=>{try{MODELLER[grup+'.'+ad]=normalize(gltf.scene,ayar)}catch(e){console.warn(ayar.dosya,e)}tamam()},
      undefined,()=>tamam())))}
  Promise.all(isler).then(()=>bitince(Object.keys(MODELLER).length))}
/* GLB varsa onu, yoksa prosedürel aracı döndürür; ikisi de aynı arayüzü sunar */
function arac(tip,o){
  if(tip==='e30'&&OYUNCU.sablon)return e30Arac(o);
  const kaynak=MODELLER['araclar.'+tip];
  if(!kaynak)return yedekArac(tip,o);
  const kok=new V.Group(),govde=kaynak.clone(true),s=SINIF[tip];
  const renk=new V.Color(o.renk).convertSRGBToLinear();let boya=null;const kopya=new Map();
  govde.traverse(n=>{if(!n.isMesh||Array.isArray(n.material))return;const ad=(n.material.name||'').toLowerCase();
    if(MODEL_CONFIG.boya.some(k=>ad.includes(k))){if(!kopya.has(n.material)){const m=n.material.clone();m.color.copy(renk);m.metalness=o.boya==='mat'?.1:.6;m.roughness=o.boya==='mat'?.75:o.boya==='sedef'?.18:.3;kopya.set(n.material,m)}n.material=kopya.get(n.material);boya=boya||n.material}});
  kok.add(govde);
  if(o.neon){const n=new V.Mesh(new V.PlaneGeometry(s.L*1.2,s.W*1.7),new V.MeshBasicMaterial({map:ortak().hale,color:o.neon,transparent:true,depthWrite:false,blending:V.AdditiveBlending}));n.rotation.x=-Math.PI/2;n.position.y=.04;kok.add(n)}
  kok.userData={govde,boya:boya||new V.MeshBasicMaterial(),teker:[],egzoz:[new V.Vector3(-s.L/2,.4,.4)],glb:true};
  return kok}
/* prosedürel bina/prop yerine GLB varsa değiştir */
function modelDegistir(anahtar,yedek,x,z,ry=0){YEDEKLER[anahtar]=YEDEKLER[anahtar]||[];YEDEKLER[anahtar].push([yedek,x,z,ry])}
function modelleriYerlestir(){
  /* lift platformu hareketli olduğu için GLB, mevcut grubun içine konur */
  const L=MODELLER['proplar.lift'];if(L)for(const g of Object.values(KOLLAR)){g.children.forEach(c=>c.visible=false);g.add(L.clone(true))}
 for(const[anahtar,liste]of Object.entries(YEDEKLER)){const m=MODELLER[anahtar];if(!m)continue;
  for(const[yedek,x,z,ry]of liste){yedek.visible=false;const k=m.clone(true);k.position.set(x,0,z);k.rotation.y=ry;sahne.add(k)}}}
