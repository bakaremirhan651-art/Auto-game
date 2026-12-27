/* ===== Sürüş, drag yarışı, ışık geçişi, döngü ===== */
const performans=a=>{const s=SINIF[a.tip],o=a.o;return{guc:s.guc+o.motor*1.1+o.turbo*1.6,hiz:s.hiz+o.motor*2.2+o.turbo*1.5}};
const tus={sol:0,sag:0,gaz:0,fren:0,el:0};
const kamHedef=new V.Vector3(),kamBak=new V.Vector3();
const izler=new V.InstancedMesh(new V.PlaneGeometry(.75,.26).rotateX(-Math.PI/2),new V.MeshBasicMaterial({color:0x15171d,transparent:true,opacity:.5,depthWrite:false}),500);izler.frustumCulled=false;izler.count=0;sahne.add(izler);let izNo=0;const izQ=new V.Object3D();
const farIsik=new V.SpotLight(0xfff0d0,0,46,.5,.55,1.2);sahne.add(farIsik,farIsik.target);
function surusBasla(){const a=secili();mod='surus';acikPanel=null;odakIst=null;teklif=null;
 const m=arac(a.tip,a.o);m.position.set(2.2,0,4.5);m.rotation.y=-Math.PI/2;sahne.add(m);
 e30FrenHazirla(m);const frenHale=[1,-1].map(k=>{const h=new V.Sprite(frenHaleM);h.position.set(-SINIF[a.tip].L/2-.06,.66,k*.55);h.scale.set(.8,.55,1);h.visible=false;m.add(h);return h});
 surus={a,m,aci:-Math.PI/2,kamAci:-Math.PI/2,vx:0,vz:0,v:0,p:performans(a),gecis:0,dumen:0,frenHale};sergiKur();for(const k in tus)tus[k]=0;$('surus').hidden=false;Ses.motorBasla();arayuz()}
function surusBitir(){if(!surus)return;birak(surus.m);surus=null;mod='garaj';sergiKur();$('surus').hidden=true;farIsik.intensity=0;Ses.motorDur();kamera.fov=22;kamera.updateProjectionMatrix();Kam.genel();Kam.h.copy(Kam.hedef);Kam.mh=Kam.m;arayuz()}
function surusAdim(dt){const s=surus,m=s.m,fx=Math.cos(s.aci),fz=-Math.sin(s.aci);let ileri=s.vx*fx+s.vz*fz,yan=s.vx*-fz+s.vz*fx;
 const maxH=s.p.hiz*.55,kar=MODLAR[D.mevsim].kar;
 if(tus.gaz)ileri+=s.p.guc*(ileri<0?2:1)*Math.max(0,1-ileri/maxH)*dt;if(tus.fren)ileri-=(ileri>0?(kar?17:23):7)*dt;ileri=Math.max(-8,ileri)*Math.pow(tus.gaz?.96:.62,dt);
 const don=(tus.sol-tus.sag)*Math.max(-1,Math.min(1,ileri/7))*(tus.el?2.7:1.9)/(1+Math.abs(ileri)/45);s.aci+=don*dt;
 yan*=Math.exp(-(tus.el?1.2:kar?4:7.5)*dt);if(tus.el)ileri*=Math.pow(.75,dt);
 s.vx=fx*ileri-fz*yan;s.vz=fz*ileri+fx*yan;
 let x=m.position.x+s.vx*dt,z=m.position.z+s.vz*dt;const r=1.05;
 for(const k of[-1.2,1.2]){const nx=x+Math.cos(s.aci)*k,nz=z-Math.sin(s.aci)*k;for(const[x1,z1,x2,z2]of CARPISMA){const cx=Math.max(x1,Math.min(x2,nx)),cz=Math.max(z1,Math.min(z2,nz)),d=Math.hypot(nx-cx,nz-cz);if(d<r&&d>.001){const it=r-d,ux=(nx-cx)/d,uz=(nz-cz)/d;x+=ux*it;z+=uz*it;const vn=s.vx*ux+s.vz*uz;if(vn<0){s.vx-=ux*vn*1.3;s.vz-=uz*vn*1.3;if(vn<-6)Ses.gurultu(.15,.4,300)}}}}
 for(const o of hareketliler){if(o===m||!o.visible)continue;const dx=x-o.position.x,dz=z-o.position.z,d=Math.hypot(dx,dz);if(d<2.8&&d>.001){x+=dx/d*(2.8-d);z+=dz/d*(2.8-d);s.vx*=.9;s.vz*=.9}}
 x=Math.max(-95,Math.min(120,x));z=Math.max(-80,Math.min(100,z));m.position.set(x,0,z);m.rotation.y=s.aci;s.v=Math.hypot(s.vx,s.vz);
 /* farlar, stop lambaları, ön tekerlek dönüşü */
 const gece=isikDurumu.gece,fren=!!(tus.fren||tus.el);s.dumen+=((tus.sol-tus.sag)*.42-s.dumen)*Math.min(1,dt*8);(m.userData.dumen||[]).forEach(d=>d.rotation.y=s.dumen);
 e30Fren(fren,gece);s.frenHale.forEach(h=>h.visible=fren);
 const ix=Math.cos(s.aci),iz=-Math.sin(s.aci);farIsik.intensity=gece*3.2;farIsik.position.set(x+ix*1.9,.9,z+iz*1.9);farIsik.target.position.set(x+ix*16,0,z+iz*16);
 m.userData.teker.forEach(t=>t.rotateZ(t.userData.yon*ileri*dt/(SINIF[s.a.tip].r||.4)));
 if(Math.abs(yan)>2.6||(tus.el&&s.v>7)){const L=SINIF[s.a.tip];for(const k of[-1,1]){izQ.position.set(x-Math.cos(s.aci)*L.wb/2+Math.sin(s.aci)*k*.75,.05,z+Math.sin(s.aci)*L.wb/2+Math.cos(s.aci)*k*.75);izQ.rotation.set(0,Math.atan2(-s.vz,s.vx),0);izQ.updateMatrix();izler.setMatrixAt(izNo++%500,izQ.matrix)}izler.count=Math.min(500,izNo);izler.instanceMatrix.needsUpdate=true;if(Math.random()<dt*8)Ses.gurultu(.2,.12,kar?900:2500)}
 /* izometriden takip kamerasına yumuşak geçiş */
 s.gecis=Math.min(1,s.gecis+dt*.8);s.kamAci+=aciFarki(s.aci,s.kamAci)*Math.min(1,dt*3.5);const u=10+s.v*.08;
 kamHedef.set(x-Math.cos(s.kamAci)*u,4.8,z+Math.sin(s.kamAci)*u);kamera.position.lerp(kamHedef,Math.min(1,dt*(1.5+s.gecis*4)));kamera.fov+=(55-kamera.fov)*Math.min(1,dt*2.5);
 kamBak.lerp(kamHedef.set(x+Math.cos(s.aci)*4,.8,z-Math.sin(s.aci)*4),Math.min(1,dt*(2+s.gecis*8)));gorunumKaydir(.08);kamera.lookAt(kamBak);
 const oran=Math.min(1,s.v/maxH),vit=Math.min(4,oran*5|0);Ses.motorAyar(tus.gaz?35+(oran*5-vit)*55:18+oran*30,s.a.o.turbo+1);$('surusHiz').textContent=Math.round(s.v*3.6)}
for(const b of document.querySelectorAll('[data-a=sur]')){const k=b.dataset.v;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}tus[k]=1;Ses.hazirla()});for(const o of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(o,()=>tus[k]=0);b.addEventListener('contextmenu',e=>e.preventDefault())}
const TUSLAR={KeyW:'gaz',ArrowUp:'gaz',KeyS:'fren',ArrowDown:'fren',KeyA:'sol',ArrowLeft:'sol',KeyD:'sag',ArrowRight:'sag',Space:'el'};
addEventListener('keydown',e=>{if(mod==='surus'&&TUSLAR[e.code]){e.preventDefault();tus[TUSLAR[e.code]]=1}if(yaris&&e.code==='Space'&&!e.repeat){e.preventDefault();vitesBas()}});
addEventListener('keyup',e=>{if(TUSLAR[e.code])tus[TUSLAR[e.code]]=0});addEventListener('blur',()=>{for(const k in tus)tus[k]=0});

/* ---- drag yarışı ---- */
const RAKIP=[{ad:'Çırak Efe',tip:'hatch',guc:10.3,hiz:48,odul:250,bedel:50},{ad:'Kalfa Derya',tip:'jdm',guc:16.5,hiz:65,odul:800,bedel:180},{ad:'Usta Kadir',tip:'muscle',guc:21,hiz:75,odul:2000,bedel:450},{ad:'Gece Kralı',tip:'super',guc:27,hiz:92,odul:5500,bedel:1200}];
const ORAN=[.27,.44,.62,.81,1],CEKIS=[1,.84,.69,.56,.45];
const surucu=p=>({...p,v:0,x:0,g:0,devir:8,bitis:0});
function adim(c,dt,t){const d=c.v/(c.hiz*ORAN[c.g])*100;c.devir=Math.max(8,Math.min(100,d));const tork=d>=100?0:d>92?.4:d<38?.6:1;c.v+=c.guc*CEKIS[c.g]*tork*dt;c.x+=c.v*dt;if(!c.bitis&&c.x>=MESAFE)c.bitis=t-(c.x-MESAFE)/Math.max(1,c.v)}
function vites(c){if(c.g>=4)return'';const d=c.v/(c.hiz*ORAN[c.g])*100;c.g++;if(d>=76&&d<=92){c.v*=1.045;return'MÜKEMMEL VİTES!'}return d<76?'Erken attın':'Geç kaldın'}
let yaris=null;
function yarisBasla(n){const r=n>=0?RAKIP[n]:null;if(r){if(D.para<r.bedel)return;D.para-=r.bedel;kaydet()}
 const a=secili(),benM=arac(a.tip,a.o);benM.position.set(BASLA,0,19);sahne.add(benM);let oM=null;if(r){oM=arac(r.tip,{...VARSAYILAN(),renk:rastgele(BOYALAR),spoyler:2,karbon:1});oM.position.set(BASLA,0,25);sahne.add(oM)}
 const alevler=benM.userData.egzoz.map(p=>{const s=new V.Sprite(new V.SpriteMaterial({map:haleT,color:0xff8a1e,transparent:true,depthWrite:false,blending:V.AdditiveBlending}));s.position.copy(p);s.visible=false;benM.add(s);return s});
 trafik.forEach(c=>c.m.visible=false);[...Object.values(musteri),...cikanlar].forEach(c=>c.m.visible=Math.abs(c.m.position.z-22)>7);
 mod='yaris';acikPanel=null;odakIst=null;teklif=null;yaris={n,r,ben:surucu(performans(a)),o:r?surucu(r):null,benM,oM,alevler,say:3.2,t:0,alev:0,esik:82,turbo:a.o.turbo,bitti:false,son:4};
 arayuz();$('yarisUI').hidden=false;$('sonuc').hidden=true;$('vb').hidden=false;$('vazgec').hidden=false;$('yazi').textContent='Hazır ol';Ses.motorBasla()}
function vitesBas(){const y=yaris;if(!y||y.say>0||y.bitti)return;const m=vites(y.ben);if(m){$('yazi').textContent=m;y.alev=m[0]==='M'?.45:.2;Ses.gurultu(.18,.5,700)}}
$('vb').addEventListener('pointerdown',()=>{Ses.hazirla();vitesBas()});
function yarisBitir(){if(!yaris)return;birak(yaris.benM);yaris.oM&&birak(yaris.oM);yaris=null;mod='garaj';trafik.forEach(c=>c.m.visible=true);[...Object.values(musteri),...cikanlar].forEach(c=>c.m.visible=true);
 Ses.motorDur();$('yarisUI').hidden=true;kamera.fov=22;kamera.updateProjectionMatrix();Kam.genel();Kam.h.copy(Kam.hedef);Kam.mh=Kam.m;arayuz()}
function yarisAdim(dt){const y=yaris,b=y.ben;
 if(y.say>0){y.say-=dt;const k=Math.ceil(y.say-.2);if(k!==y.son){y.son=k;Ses.ton(k>0?440:880,.2,'square',.1)}$('yazi').textContent=k>0?k:'GAZLA!';b.devir=35+Math.sin(performance.now()/90)*14}
 else{y.t+=dt;adim(b,dt,y.t);if(y.o){adim(y.o,dt,y.t);if(y.o.devir>=y.esik&&y.o.g<4){vites(y.o);y.esik=R(70,92)}}
  if(!y.bitti&&(b.bitis||(y.o&&y.o.bitis))){y.bitti=true;const kazandi=b.bitis&&(!y.o||!y.o.bitis||b.bitis<=y.o.bitis);let m;
   if(!y.r){const rekor=!D.rekor||b.bitis<D.rekor;if(rekor)D.rekor=b.bitis;kazan(rekor?150:30,rekor?30:8);m=`Süren ${b.bitis.toFixed(2)} sn. ${rekor?'Yeni rekor! +150 ₺':'+30 ₺'}`}
   else if(kazandi){kazan(y.r.odul,30+y.n*25);m=`Kazandın! +${tl(y.r.odul)}`;Ses.para()}else{kazan(0,6);m=`${y.r.ad} kazandı. Motoru güçlendirip tekrar dene.`}
   kaydet();arayuz();$('sonuc').hidden=false;$('sonucYazi').textContent=m;$('vb').hidden=true;$('vazgec').hidden=true;$('yazi').textContent='Bitiş!'}
  if(y.bitti&&b.x>MESAFE+20){b.v*=Math.pow(.15,dt);if(y.o)y.o.v*=Math.pow(.15,dt)}}
 y.benM.position.x=BASLA+b.x;if(y.oM)y.oM.position.x=BASLA+y.o.x;
 for(const[m,c]of[[y.benM,b],[y.oM,y.o]])if(m)m.userData.teker.forEach(t=>t.rotateZ(t.userData.yon*c.v*dt/.4));
 y.alev-=dt;y.alevler.forEach(a=>{a.visible=y.alev>0||(b.devir>93&&Math.random()<.3);const s=R(.6,1.3);a.scale.set(s*1.5,s*.7,1)});Ses.motorAyar(b.devir,y.turbo);
 const h=b.v/b.hiz,x=BASLA+b.x;kamera.fov=40+h*20;gorunumKaydir(.2);const dik=Math.max(1,.95/kamera.aspect),sars=h*.06;
 kamera.position.set(x-10*dik+R(-sars,sars),3.4*dik+R(-sars,sars),25.5);kamera.lookAt(x+5,.4,21);
 $('ibre').style.left=Math.min(99,b.devir)+'%';$('hiz').textContent=Math.round(b.v*3.6);$('vno').textContent=b.g+1;$('iz1').style.left=Math.min(100,b.x/4)+'%';$('iz2').hidden=!y.o;if(y.o)$('iz2').style.left=Math.min(100,y.o.x/4)+'%'}

/* ---- kış / yaz / gece geçişi ---- */
const hedefRenk=new V.Color();let sonMevsim=null;
function isikGuncelle(dt,merkez){const h=MODLAR[D.mevsim],d=isikDurumu,k=sonMevsim===null?1:Math.min(1,dt*3.5);
 if(sonMevsim!==D.mevsim){sonMevsim=D.mevsim;for(const m of MEVSIMLIK){m.m.map=h.kar?m.kis:m.yaz;m.m.normalMap=h.kar?m.kisN:m.yazN}karGrubu.visible=KAR.visible=!!h.kar;sahne.environment=h.gece?ORTAM_GECE:ORTAM_GUN}
 d.gok.lerp(hedefRenk.set(h.gok),k);d.gunes.lerp(hedefRenk.set(h.gunes),k);for(const a of['g','h','exp','gece'])d[a]+=(h[a]-d[a])*k;
 sahne.background.copy(d.gok).convertSRGBToLinear();sahne.fog.color.copy(sahne.background);gunes.color.copy(d.gunes);gunes.intensity=d.g;yariKure.intensity=d.h;ren.toneMappingExposure=d.exp;
 const uzak=mod==='garaj'?Math.max(0,Kam.mh-175):0;sahne.fog.near=250+uzak;sahne.fog.far=520+uzak;
 gunes.position.set(merkez.x-22,55,merkez.z+38);gunes.target.position.copy(merkez);
 const n=d.gece;CEPHE.forEach(m=>m.emissiveIntensity=n*.9);isikliCamlar.emissiveIntensity=n*.8;lampBas.emissiveIntensity=n*2.4;havuzM.opacity=n*.45;
 HUZME.mat.opacity=n*.16;const acik=n>.2;if(HUZME.mat.visible!==acik){HUZME.mat.visible=acik;sahne.traverse(o=>{if(o.geometry===HUZME.geo)o.visible=acik})}
 for(const x in FARLAR)FARLAR[x].emissiveIntensity=.35+n*1.8;for(const x in HALELER)HALELER[x].opacity=.04+n*.55;ortak().stop.emissiveIntensity=.45+n*1.3;e30Isik(n)}
function kaliteAyarla(){ren.setPixelRatio(Math.min(devicePixelRatio||1,D.kalite?1.75:1));ren.shadowMap.enabled=!!D.kalite;boyutla();sahne.traverse(n=>{if(n.material)n.material.needsUpdate=true})}

/* ---- döngü ---- */
let onceki=0,zaman=0,ui=0,teklifSayac=40;
function hareketlileriTopla(){hareketliler.length=0;for(const c of trafik)hareketliler.push(c.m);for(const c of cikanlar)hareketliler.push(c.m);for(const id in musteri)hareketliler.push(musteri[id].m);if(surus)hareketliler.push(surus.m)}
function simule(dt){zaman+=dt;hareketlileriTopla();isiklariGuncelle(zaman);if(mod!=='yaris')trafikGuncelle(dt,zaman);musteriGuncelle(dt,zaman)}
function dongu(t){requestAnimationFrame(dongu);const dt=Math.min(.05,(t-onceki)/1000||.016);onceki=t;
 simule(dt);
 if(mod==='surus')surusAdim(dt);else if(mod==='yaris')yarisAdim(dt);else Kam.uygula(dt);
 kamera.updateProjectionMatrix();
 const merkez=surus?surus.m.position:yaris?yaris.benM.position:Kam.h;isikGuncelle(dt,merkez);karYagdir(dt,merkez);kepenkGuncelle(dt,surus&&surus.m.position);
 bayraklar.forEach((b,i)=>{const p=b.geometry.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k);p.setZ(k,Math.sin(x*2.4-zaman*5+i)*.16*x/2.4)}p.needsUpdate=true});
 halka.scale.setScalar(1+Math.sin(zaman*3)*.04);
 for(let i=tanecik.length-1;i>=0;i--){const p=tanecik[i],u=p.userData;u.o-=dt*1.3;u.v.y-=u.g*dt;p.position.addScaledVector(u.v,dt);p.material.opacity=Math.max(0,u.o);if(u.o<=0){sahne.remove(p);p.material.dispose();tanecik.splice(i,1)}}
 teklifSayac-=dt;if(teklifSayac<=0){teklifSayac=R(50,90);teklifUret()}
 ui+=dt;if(ui>.25){ui=0;arayuz()}
 ren.render(sahne,kamera);etiketGuncelle()}

/* ---- başlat ---- */
addEventListener('pointerdown',()=>{Ses.hazirla()},{once:true});
setInterval(kaydet,10000);addEventListener('pagehide',kaydet);
oyuncuModeliYukle(yuzde=>{const y=$('yukleniyor');if(y)y.textContent='BMW M3 E30 yükleniyor… %'+yuzde}).then(()=>modelleriYukle((adet,dosyadan)=>{
 $('model').textContent=dosyadan?'GLB modelleri için oyunu baslat dosyasıyla (yerel sunucu) aç. Şu an yerleşik modeller kullanılıyor.':adet?adet+' GLB modeli yüklendi.':'models klasöründe GLB bulunamadı; yerleşik modeller kullanılıyor.';
 modelleriYerlestir();panoOlustur();trafikKur();sergiKur();if(!D.kalite)kaliteAyarla();
 for(const id in D.is){if(D.ist.includes(id)&&ISLER[D.is[id].j])musteriKur(id,false);else delete D.is[id]}
 if(!Object.keys(D.is).length){D.is.lift1={...yeniIs(ISTASYON[0]),j:'yag'};musteriKur('lift1',true)}
 musteriGerek();isikGuncelle(1,Kam.h);arayuz();requestAnimationFrame(dongu);$('yukleniyor').remove();
 if(OYUNCU.hata)bildir(location.protocol==='file:'?'BMW modeli için oyunu baslat dosyasıyla aç. Şimdilik yedek model.':'BMW modeli yüklenemedi, yedek model kullanılıyor.')}));
