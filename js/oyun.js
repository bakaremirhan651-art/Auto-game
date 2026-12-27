/* ===== Oyun durumu, galeri, servis, arayüz ===== */
const $=id=>document.getElementById(id);
const ANAHTAR='usta-otomotiv-v3';
const rastgele=a=>a[Math.random()*a.length|0];
const yeniArac=(no,tip,renk,ek={})=>({no,tip,o:{...VARSAYILAN(),renk,...ek},emanet:false});
/* başlangıç vitrini: emanet araçlar (satılınca komisyon) */
const E30_RENK='#b81a1a';
const yeniE30=no=>yeniArac(no,'e30',E30_RENK,{jantRenk:'',kaliper:''});
function baslangic(){const liste=[yeniE30(1)];
 [['klasik','#e0a522'],['klasik','#c8202c',{tavan:'#f2f3f5'}],['muscle','#57c423'],['muscle','#2b2f9e'],['klasik','#f2f3f5'],['sedan','#c9ced6'],['hatch','#d5202a'],['hatch','#d5202a'],['sedan','#1155d6'],['jdm','#1155d6'],['sedan','#1784e0'],['tosbaga','#ff6a13'],['tosbaga','#10131a'],['hatch','#9fd8c0',{tavan:'#f2f3f5'}],['wagon','#7a1220'],['sedan','#14171d'],['minibus','#d5303a',{tavan:'#f4f5f7'}],['muscle','#c9ced6'],['super','#8fae6a',{spoyler:2}],['suv','#10131a'],['hatch','#f2f3f5']]
 .concat([['jdm','#2a2f3a',{neon:'#00e5ff'}],['muscle','#10131a'],['wagon','#c9ced6'],['suv','#1155d6'],['super','#d5202a'],['sedan','#8a9099']]).forEach(([t,r,ek],i)=>liste.push({...yeniArac(i+2,t,r,ek),emanet:true}));return liste}
const YENI=()=>({para:1500,xp:0,sev:1,ist:['lift1'],araclar:baslangic(),secili:1,sayac:100,is:{},mevsim:'kis',ses:true,kalite:1,rekor:0});
let D=YENI();
try{const k=JSON.parse(localStorage.getItem(ANAHTAR));if(k&&Array.isArray(k.araclar)&&k.araclar.every(a=>SINIF[a.tip]))D={...D,...k}}catch(e){}
D.araclar.forEach(a=>a.o={...VARSAYILAN(),...a.o});
/* eski kayıtta BMW yoksa ekle ve oyuncu aracı yap */
if(!D.araclar.some(a=>a.tip==='e30')){D.araclar.forEach(a=>delete a.yer);const no=++D.sayac;D.araclar.unshift(yeniE30(no));D.secili=no}
let sifirlandi=false;
const kaydet=()=>{if(!sifirlandi)try{localStorage.setItem(ANAHTAR,JSON.stringify(D))}catch(e){}};
Ses.ayarla(D.ses);
const ISLER={yag:{ad:'Yağ değişimi',ikon:'🛢️',yer:'lift',sn:14,tl:180,xp:22},lastik:{ad:'Lastik yenileme',ikon:'🛞',yer:'lift',sn:22,tl:290,xp:34},motor:{ad:'Motor bakımı',ikon:'🔧',yer:'lift',sn:45,tl:640,xp:75},yikama:{ad:'Yıkama',ikon:'🫧',yer:'yikama',sn:12,tl:130,xp:16},boya:{ad:'Boyama',ikon:'🎨',yer:'boya',sn:35,tl:580,xp:65}};
const BOS_YERLER=(()=>{const y=[],ekleY=(x,z,a,bolge)=>y.push({x,z,a,bolge});
 for(const z of[-10,-7.2,-4.4,-1.6,1.2,4])ekleY(-4.6,z,0,'parke');
 for(const z of[-10,-7.2,-4.4,-1.6,1.2,4])ekleY(1.8,z,0,'parke');
 for(const z of[-10,-7.2,-4.4,-1.6,1.2,4])ekleY(8,z,0,'parke');
 for(const z of[-17.6,-14.6])for(const x of[3,7.8])ekleY(x,z,0,'parke');
 for(const z of[-17,-13.6,-10.2,-6.8,-3.4,0])ekleY(15.4,z,0,'hali');
 ekleY(15.4,3.7,-1.1,'vip');
 for(const x of[-6.4,-3.6,8,10.7,13.4,16.1,18.8])ekleY(x,10.8,-Math.PI/2,'dis');
 return y})();
/* dış sergi önce klasiklerle dolsun */
const SIRA=[...BOS_YERLER.keys()].sort((a,b)=>(BOS_YERLER[b].bolge==='dis')-(BOS_YERLER[a].bolge==='dis')||(BOS_YERLER[a].bolge==='hali')-(BOS_YERLER[b].bolge==='hali'));
const VIP=BOS_YERLER.findIndex(y=>y.bolge==='vip');
function yerAta(){for(const a of D.araclar){if(a.tip==='e30')a.yer=VIP;else if(a.yer===VIP)delete a.yer}
 const dolu=new Set(D.araclar.map(a=>a.yer).filter(v=>v!=null));dolu.add(VIP);for(const a of D.araclar){if(a.yer!=null&&BOS_YERLER[a.yer])continue;
 let aday=(a.tip==='super'||a.tip==='suv'||a.o.spoyler||a.o.neon)?BOS_YERLER.findIndex((y,i)=>y.bolge==='hali'&&!dolu.has(i)):-1;if(aday<0)aday=SIRA.find(i=>!dolu.has(i));a.yer=aday;dolu.add(aday)}}
const KAPASITE=BOS_YERLER.length;
const gerek=()=>D.sev*100;
const tl=n=>Math.round(n).toLocaleString('tr-TR')+' ₺';
const deger=a=>{const o=a.o;return Math.max(1500,SINIF[a.tip].fiyat||2000)*.8+o.motor*350+o.turbo*600+(o.spoyler?200:0)+(o.neon?250:0)+(o.karbon?400:0)+(o.boya!=='metalik'?100:0)};
const secili=()=>D.araclar.find(a=>a.no===D.secili&&!a.emanet)||D.araclar.find(a=>!a.emanet);
let bildirimZ;function bildir(t){const b=$('bildirim');b.textContent=t;b.hidden=false;clearTimeout(bildirimZ);bildirimZ=setTimeout(()=>b.hidden=true,2800)}
function kazan(p,x){D.para+=p;D.xp+=x;while(D.xp>=gerek()){D.xp-=gerek();D.sev++;bildir('⭐ Seviye '+D.sev+'!')}}

/* ---- sergi: tüm araçlar tek grupta birleştirilir ---- */
let sergi=null;const halka=new V.Mesh(new V.RingGeometry(2.6,2.95,48),new V.MeshBasicMaterial({color:0x35d0ff,transparent:true,opacity:.85,depthWrite:false}));halka.rotation.x=-Math.PI/2;sahne.add(halka);
function sergiKur(){sergi&&birak(sergi);sergi=new V.Group();const glb=new V.Group(),birlesik=new V.Group();sergi.add(birlesik,glb);yerAta();
 const v=BOS_YERLER[VIP];silindir(birlesik,2.45,2.55,.12,M_('#1d2129',{metalness:.8,roughness:.25}),v.x,.08,v.z,48);ekle(birlesik,new V.TorusGeometry(2.47,.045,8,64),ledM,v.x,.15,v.z).rotation.x=Math.PI/2;
 const sec_=secili();halka.visible=false;
 for(const a of D.araclar){if(surus&&sec_&&a.no===sec_.no)continue;const y=BOS_YERLER[a.yer];if(!y)continue;const m=arac(a.tip,a.o);m.position.set(y.x,y.bolge==='vip'?.14:.06,y.z);m.rotation.y=y.a;
  m.children.filter(n=>n.geometry===HUZME.geo).forEach(n=>m.remove(n));m.userData.govde.children&&m.userData.govde.children.filter(n=>n.isSprite).forEach(n=>n.parent.remove(n));
  (m.userData.glb?glb:birlesik).add(m);if(sec_&&a.no===sec_.no){halka.position.set(y.x,y.bolge==='vip'?.17:.09,y.z);halka.visible=true}}
 birlestir(birlesik);sahne.add(sergi)}

/* ---- müşteri akışı ---- */
const musteri={},cikanlar=[],bekleyen={};
function yeniIs(st){return{j:rastgele(Object.keys(ISLER).filter(k=>ISLER[k].yer===st.tur)),tip:rastgele(Object.keys(SINIF).filter(k=>!SINIF[k].oyuncu)),renk:rastgele(BOYALAR),yeni:rastgele(BOYALAR),jant:rastgele([0,1,2,3]),bas:0,bit:0}}
const YOLLAR={
 lift:s=>({yuva:[s.x,s.z],aci:Math.PI,gel:[[60,19],[-11.5,19],[-11.5,s.z],[s.x,s.z]],geri:[[s.x,s.z],[-11.5,s.z],[-11.5,s.z-3]],cik:[[-11.5,s.z-3],[-11.5,19],[-100,19]]}),
 yikama:s=>({yuva:[s.x,s.z],aci:-Math.PI/2,gel:[[-80,25],[s.x,25],[s.x,s.z]],geri:[[s.x,s.z],[s.x,25],[s.x-6,25]],cik:[[s.x-6,25],[130,25]]}),
 boya:s=>({yuva:[s.x,s.z],aci:Math.PI,gel:[[-80,25],[-11,25],[-11,s.z],[s.x,s.z]],geri:[[s.x,s.z],[-11,s.z],[-11,s.z+4]],cik:[[-11,s.z+4],[-11,25],[130,25]]})};
const sinyalM=new V.SpriteMaterial({map:haleDoku(),color:0xffa200,transparent:true,depthWrite:false,blending:V.AdditiveBlending});
function musteriKur(id,girisli){const s=D.is[id],st=ISTASYON.find(x=>x.id===id);if(musteri[id])birak(musteri[id].m);
 const m=arac(s.tip,{...VARSAYILAN(),renk:s.renk,jant:s.jant,ozel:true});sahne.add(m);const y=YOLLAR[st.tur](st);
 const sinyal=[1,-1].map(k=>{const n=new V.Sprite(sinyalM);n.position.set(k*SINIF[s.tip].L*.47,.75,SINIF[s.tip].W/2);n.scale.set(1,1,1);n.visible=false;m.add(n);return n});
 const c=musteri[id]={m,st,y,sinyal,asama:girisli?'gel':'bekle',s:0,v:0,bek:0};
 m.position.set(y.yuva[0],0,y.yuva[1]);m.rotation.y=y.aci;
 if(girisli){c.yol=yolYap(y.gel);const a=y.gel[0],b=y.gel[1];m.position.set(a[0],0,a[1]);m.rotation.y=Math.atan2(-(b[1]-a[1]),b[0]-a[0])}}
function musteriGerek(){for(const id of D.ist)if(!D.is[id]&&!bekleyen[id])bekleyen[id]=setTimeout(()=>{delete bekleyen[id];D.is[id]=yeniIs(ISTASYON.find(x=>x.id===id));musteriKur(id,true);kaydet();arayuz()},4000)}
function surMusteri(c,dt){const geri=c.asama==='geri',kalan=c.yol.top-c.s;let h=geri?3:Math.abs(c.m.position.z-22)<6?9:5;h=Math.min(h,.8+kalan*1.4);
 if(!geri&&Math.abs(c.m.position.z-22)<6&&onuDolu(c.m,6)){c.bek+=dt;if(c.bek<5)h=0}else c.bek=0;
 ilerlet(c,dt,h,geri);const sinyal=!geri&&c.asama!=='bekle'&&c.m.position.x<8&&c.m.position.x>-18&&c.m.position.z>8&&performance.now()%700<350;c.sinyal.forEach(n=>n.visible=sinyal);
 return c.s>=c.yol.top-.02}
function musteriGuncelle(dt,zaman){
 for(const id in musteri){const c=musteri[id],s=D.is[id],st=c.st,m=c.m;
  if(c.asama==='gel'&&surMusteri(c,dt)){c.asama='bekle';c.sinyal.forEach(n=>n.visible=false)}
  const calisiyor=c.asama==='bekle'&&s&&s.bit>Date.now();
  if(st.tur==='lift'&&c.asama==='bekle'){m.position.y+=((calisiyor?1.5:.2)-m.position.y)*Math.min(1,dt*2.5);KOLLAR[id].position.y=Math.max(0,m.position.y-.2)}
  m.userData.teker.forEach((k,i)=>k.visible=!(calisiyor&&s.j==='lastik')||i!==Math.floor(zaman*1.5)%4);
  if(st.tur==='yikama'&&calisiyor)YIKAMA_FIRCA.forEach((b,i)=>{b.rotation.y+=dt*9*(i?1:-1);b.position.z=st.z+Math.sin(zaman*1.5)*3});
  if(s&&s.j==='boya'&&s.bit){const o=Math.max(0,Math.min(1,(Date.now()-s.bas)/(s.bit-s.bas)));m.userData.boya.color&&m.userData.boya.color.set(s.renk).convertSRGBToLinear().lerp(new V.Color(s.yeni).convertSRGBToLinear(),o)}
  if(calisiyor&&Math.random()<dt*9)parcacik(id,2)}
 for(let i=cikanlar.length-1;i>=0;i--){const c=cikanlar[i];c.m.userData.teker.forEach(k=>k.visible=true);
  if(c.m.position.y>.04){c.m.position.y*=Math.pow(.02,dt);if(KOLLAR[c.st.id]&&!musteri[c.st.id])KOLLAR[c.st.id].position.y=Math.max(0,c.m.position.y-.2);continue}c.m.position.y=0;
  if(surMusteri(c,dt)){if(c.asama==='geri'){c.asama='cik';c.s=0;c.v=0;c.yol=yolYap(c.y.cik)}else{birak(c.m);cikanlar.splice(i,1)}}}}
function isBasla(id){const s=D.is[id],c=musteri[id];if(!s||s.bit||!c||c.asama!=='bekle')return;s.bas=Date.now();s.bit=s.bas+ISLER[s.j].sn*1000;Ses.circir();kaydet();arayuz()}
function hizlandir(id){const s=D.is[id];if(!s||!s.bit||s.bit<=Date.now())return;s.bit-=900;const y=ISLER[s.j].yer;y==='yikama'?Ses.su():y==='boya'?Ses.boya():Ses.circir();parcacik(id,24)}
function teslim(id){const s=D.is[id],c=musteri[id];if(!s||!s.bit||s.bit>Date.now())return;const i=ISLER[s.j];delete D.is[id];kazan(i.tl,i.xp);Ses.para();bildir(`+${tl(i.tl)}  ·  +${i.xp} TP`);
 if(c){c.asama='geri';c.s=0;c.v=0;c.yol=yolYap(c.y.geri,3);cikanlar.push(c);delete musteri[id]}musteriGerek();kaydet();arayuz()}
const tanecik=[],haleT=haleDoku();
function parcacik(id,n){const s=D.is[id],st=ISTASYON.find(x=>x.id===id),tur=ISLER[s.j].yer;
 for(let i=0;i<n&&tanecik.length<200;i++){const p=new V.Sprite(new V.SpriteMaterial({map:haleT,color:tur==='yikama'?'#ffffff':tur==='boya'?s.yeni:'#ffb02e',transparent:true,depthWrite:false,blending:tur==='lift'?V.AdditiveBlending:V.NormalBlending}));
  p.position.set(st.x+R(-2,2),tur==='lift'?R(1.6,2.4):R(.5,2),st.z+R(-1.4,1.4));p.userData={v:new V.Vector3(R(-1,1),tur==='lift'?R(1,3):R(-.2,.9),R(-1,1)),o:1,g:tur==='lift'?9:1};const b=tur==='lift'?.3:.8;p.scale.set(b,b,1);sahne.add(p);tanecik.push(p)}}

/* ---- alıcı teklifleri ---- */
let teklif=null;
function teklifUret(){if(teklif||mod!=='garaj'||acikPanel||D.araclar.length<2)return;const a=rastgele(D.araclar.filter(a=>a.no!==D.secili&&!SINIF[a.tip].oyuncu));if(!a)return;teklif={no:a.no,fiyat:Math.round(deger(a)*R(.95,1.3)/50)*50,son:Date.now()+30000};Ses.tik();arayuz()}
function sat(no,fiyat){const i=D.araclar.findIndex(a=>a.no===no);if(i<0)return;const a=D.araclar[i];if(!a.emanet&&D.araclar.filter(x=>!x.emanet).length<2){bildir('Son aracını satamazsın');return}
 const gelir=a.emanet?Math.round(fiyat*.12):fiyat;D.araclar.splice(i,1);kazan(gelir,a.emanet?20:30);if(D.secili===no)D.secili=secili().no;sergiKur();Ses.para();bildir(a.emanet?`Satıldı! Komisyon +${tl(gelir)}`:`Satıldı! +${tl(gelir)}`)}

/* ---- arayüz ---- */
let acikPanel=null,sekme='renk',odakIst=null,sonPanel='',sonKart='',sifirOnay=false,surus=null;
const btn=(a,v,yazi_,p={})=>`<button data-a="${a}" data-v="${v}" class="${p.sinif||''}" ${p.kapali?'disabled':''} ${p.stil?`style="${p.stil}"`:''} ${p.etiket?`aria-label="${p.etiket}"`:''}>${yazi_}</button>`;
const satir=(ikon,ad,alt,dugme)=>`<div class="satir"><span class="ikon">${ikon}</span><div><b>${ad}</b><small>${alt}</small></div>${dugme}</div>`;
const nokta_=c=>`<i class="nokta" style="background:${c}"></i>`;
function isDurumu(id){const s=D.is[id],c=musteri[id];if(!s||!c)return{metin:'Müşteri bekleniyor'};const i=ISLER[s.j];if(c.asama!=='bekle')return{metin:'Müşteri yolda',i,s};const k=(s.bit-Date.now())/1000;return{i,s,metin:!s.bit?i.ad:k>0?Math.ceil(k)+' sn':'Hazır',dugme:!s.bit?btn('basla',id,'Başla'):k>0?btn('hizlan',id,'🔧 Hızlandır',{sinif:'ikincil'}):btn('teslim',id,'✅ Teslim',{sinif:'yesil'})}}
function panelIcerik(){
 if(acikPanel==='servis')return['Servis',ISTASYON.map(st=>{if(!D.ist.includes(st.id))return satir('🔒',st.ad,`Seviye ${st.sev} · ${tl(st.fiyat)}`,btn('ist',st.id,'Satın al',{kapali:D.sev<st.sev||D.para<st.fiyat}));const d=isDurumu(st.id);return satir(d.i?d.i.ikon:'⏳',st.ad,d.i?`${d.i.ad} · ${tl(d.i.tl)} · ${d.metin}`:d.metin,d.dugme||'')}).join('')];
 if(acikPanel==='magaza'){const dolu=D.araclar.length>=KAPASITE;return['Mağaza · Galeri',`<p>Vitrin: ${D.araclar.length}/${KAPASITE}</p><h3>Araç satın al</h3>`+Object.entries(SINIF).filter(([,s])=>!s.oyuncu).map(([k,s])=>{const f=Math.max(1500,s.fiyat||2000);return satir('🚗',s.ad,`${s.tur} · güç ${s.guc}`,D.sev<s.sev?'<em class="kilit">🔒 Sv.'+s.sev+'</em>':btn('aracal',k,tl(f),{kapali:dolu||D.para<f}))}).join('')
  +'<h3>Vitrindekiler</h3>'+[...D.araclar].sort((a,b)=>a.emanet-b.emanet).map(a=>satir(nokta_(a.o.renk),SINIF[a.tip].ad,a.emanet?`Emanet · komisyon ${tl(deger(a)*.12)}`:`Senin · değeri ${tl(deger(a))}`,SINIF[a.tip].oyuncu?'<em>Senin</em>':btn('sat',a.no,'Sat',{sinif:'gri'}))).join('')]}
 if(acikPanel==='modifiye'){const a=secili(),o=a.o;
  const secim=(baslik,alan,liste,f)=>`<h3>${baslik} <small>${tl(f)}</small></h3><div class="sira">`+liste.map(([v,y])=>btn('mod',`${alan}|${v}|${f}`,y,{sinif:String(o[alan])===String(v)?'etkin':''})).join('')+'</div>';
  const renkler=(baslik,alan,liste,f)=>`<h3>${baslik} <small>${tl(f)}</small></h3><div class="sira">`+liste.map(c=>btn('mod',`${alan}|${c}|${f}`,c?'':'✕',{sinif:'renk'+(o[alan]===c?' etkin':''),stil:c?'background:'+c:'',etiket:c||'kapalı'})).join('')+'</div>';
  let h=`<div class="sira">${D.araclar.filter(x=>!x.emanet).map(x=>btn('arac',x.no,nokta_(x.o.renk)+SINIF[x.tip].ad,{sinif:x.no===a.no?'etkin':''})).join('')}</div><div class="sira sekmeler">${[['renk','Boya'],['jant','Jant'],['govde','Gövde'],['isik','Neon/Cam'],['perf','Performans']].map(([k,y])=>btn('sekme',k,y,{sinif:sekme===k?'etkin':''})).join('')}</div>`;
  if(a.tip!=='e30'&&MODELLER['araclar.'+a.tip]&&sekme!=='perf')h+='<p>Bu araç GLB modeli kullanıyor: boya ve neon uygulanır, jant ve gövde parçaları modelin kendisinden gelir.</p>';
  if(sekme==='renk')h+=renkler('Gövde rengi','renk',BOYALAR,120)+secim('Boya tipi','boya',[['metalik','Metalik'],['sedef','Sedefli'],['mat','Mat']],150);
  if(sekme==='jant')h+=secim('Jant modeli','jant',[[0,'5 kollu'],[1,'Çift kollu'],[2,'Telli'],[3,'Disk']],250)+renkler('Jant rengi','jantRenk',['#d9dde3','#2a2c31','#d8a520','#b87333','#d5202a','#1155d6'],100);
  if(sekme==='govde')h+=secim('Spoyler','spoyler',[[0,'Yok'],[1,'Ördek'],[2,'GT kanat']],300)+secim('Süspansiyon','yuk',[[-1,'Basık'],[0,'Standart'],[1,'Yüksek']],180)+secim('Karbon kaput/tavan','karbon',[[0,'Yok'],[1,'Var']],600);
  if(sekme==='isik')h+=renkler('Neon alt aydınlatma','neon',['','#00e5ff','#ff2bd6','#39ff6a','#ff7a00','#8a5bff'],350)+secim('Cam filmi','film',[[0,'Açık'],[.35,'Hafif'],[.7,'Koyu'],[1,'Siyah']],90)+renkler('Far rengi','far',['#fff1c4','#e8f3ff','#6fb7ff','#ffd12e','#c79bff'],110);
  if(sekme==='perf'){for(const[k,ad,f,max]of[['motor','Motor',500,5],['turbo','Turbo',900,3]]){const n=o[k],fy=f*(n+1);h+=satir(k==='motor'?'⚙️':'🌀',`${ad} ${'▮'.repeat(n)}${'▯'.repeat(max-n)}`,k==='motor'?'Güç ve son hız':'Hızlanma',n>=max?'<em>Tamam</em>':btn('perf',`${k}|${fy}`,tl(fy),{kapali:D.para<fy}))}const p=performans(a);h+=`<p>Güç ${p.guc.toFixed(1)} · Son hız ${Math.round(p.hiz*3.6)} km/s</p>`}
  if(a.tip==='e30'){
   const boyali=(baslik,alan,liste,f)=>`<h3>${baslik} <small>${tl(f)}</small></h3><div class="sira">${btn('mod',`${alan}||0`,'Orijinal',{sinif:o[alan]?'':'etkin'})}`+liste.map(c=>btn('mod',`${alan}|${c}|${f}`,'',{sinif:'renk'+(o[alan]===c?' etkin':''),stil:'background:'+c,etiket:c})).join('')+'</div>';
   const bas=h.slice(0,h.indexOf('</div>',h.indexOf('sekmeler'))+6);
   if(sekme==='renk')h=bas+renkler('Gövde rengi','renk',[E30_RENK,...BOYALAR],120)+secim('Boya tipi','boya',[['metalik','Metalik'],['sedef','Sedefli'],['mat','Mat']],150);
   if(sekme==='jant')h=bas+boyali('Jant rengi','jantRenk',['#e9edf2','#2a2c31','#d8a520','#b87333','#d5202a','#1155d6'],100)+boyali('Fren kaliperi','kaliper',['#d5101a','#ffc800','#1459e0','#18a84a','#ff6a13','#f2f3f5'],150);
   if(sekme==='govde')h=bas+secim('Süspansiyon','yuk',[[-1,'Basık'],[0,'Standart'],[1,'Yüksek']],180);
   h+=`<p><small>${E30_ATIF}</small></p>`}
  return['Modifiye · '+SINIF[a.tip].ad,h]}
 if(acikPanel==='surus'){const a=secili();return['Sürüş / Şehir',satir(nokta_(a.o.renk),SINIF[a.tip].ad,'Modifiye menüsünden aracını değiştirebilirsin',btn('gez',0,'Şehre çık',{sinif:'yesil'}))+'<h3>Ana caddede drag (400 m)</h3>'
  +satir('⏱️','Zamana karşı',D.rekor?'Rekorun '+D.rekor.toFixed(2)+' sn':'Ücretsiz',btn('yaris',-1,'Başla'))+RAKIP.map((r,i)=>satir('🏁',r.ad,'Ödül '+tl(r.odul),btn('yaris',i,'Giriş '+tl(r.bedel),{kapali:D.para<r.bedel}))).join('')]}
 if(acikPanel==='ayar')return['Ayarlar',satir('🔊','Ses','Motor ve efektler',btn('ses',0,D.ses?'Açık':'Kapalı'))+satir('✨','Grafik kalitesi','Takılırsa Düşük seç',btn('kalite',0,D.kalite?'Yüksek':'Düşük'))+satir('🗑️','Kaydı sıfırla','Tüm ilerleme silinir',btn('sifirla',0,sifirOnay?'Emin misin?':'Sıfırla',{sinif:sifirOnay?'tehlike':''}))
  +'<p><small>'+E30_ATIF+'</small></p><p>Sürükle: döndür · Sağ tık / Shift: kaydır · Tekerlek: yakınlaştır · Dokunmatikte iki parmak: kaydır ve yakınlaştır</p><p>'+($('model').textContent)+'</p>']}
function arayuz(){
 $('para').textContent=tl(D.para);$('sev').textContent='Sv. '+D.sev;$('tp').textContent=`${D.xp}/${gerek()} TP`;$('xp').style.width=100*D.xp/gerek()+'%';
 for(const b of document.querySelectorAll('[data-a=mevsim]'))b.classList.toggle('etkin',b.dataset.v===D.mevsim);
 window.acikPanelVar=!!acikPanel;
 const p=acikPanel&&panelIcerik(),html=p?`<header><h2>${p[0]}</h2>${btn('kapat',0,'✕',{etiket:'Kapat'})}</header><div class="kaydir">${p[1]}</div>`:'';
 if(html!==sonPanel){const k=document.querySelector('#panel .kaydir'),y=k?k.scrollTop:0;$('panel').innerHTML=html;sonPanel=html;const n=document.querySelector('#panel .kaydir');if(n)n.scrollTop=y}
 $('panel').hidden=!p;$('menu').hidden=mod!=='garaj';$('logo').hidden=mod!=='garaj'||!!p;
 let kart='';
 if(mod==='garaj'&&!p){if(teklif){const a=D.araclar.find(a=>a.no===teklif.no);if(!a||Date.now()>teklif.son)teklif=null;else kart=`<b>🤝 Alıcı teklifi</b><small>${nokta_(a.o.renk)}${SINIF[a.tip].ad} için ${tl(teklif.fiyat)}${a.emanet?' · komisyonun '+tl(teklif.fiyat*.12):''}</small><div class="ikili">${btn('kabul',0,'Sat',{sinif:'yesil'})}${btn('red',0,'Reddet',{sinif:'gri'})}</div>`}
  if(!kart&&odakIst&&D.ist.includes(odakIst)){const d=isDurumu(odakIst),st=ISTASYON.find(s=>s.id===odakIst);kart=`<b>${d.i?d.i.ikon+' ':''}${st.ad}</b><small>${d.i?d.i.ad+' · '+tl(d.i.tl)+' · '+d.i.xp+' TP':d.metin}</small>${d.dugme||''}`}}
 if(kart!==sonKart){$('kart').innerHTML=kart;sonKart=kart}$('kart').hidden=!kart}
const panelAc=ad=>{acikPanel=acikPanel===ad?null:ad;odakIst=null;if(acikPanel==='servis')Kam.odak(-16,-6,95);if(acikPanel==='modifiye'){const y=BOS_YERLER[secili().yer];Kam.odak(y.x,y.z,48)}if(acikPanel==='magaza')Kam.odak(3,-3,105);arayuz()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.dataset.a)return;Ses.hazirla();const{a,v}=b.dataset;
 if(a==='sur')return;if(a==='vites'){if(e.detail===0)vitesBas();return}Ses.tik();if(a!=='sifirla')sifirOnay=false;
 if(a==='menu'){if(v==='garaj'){acikPanel=null;odakIst=null;Kam.genel()}else return panelAc(v)}
 if(a==='kapat')acikPanel=null;
 if(a==='mevsim')D.mevsim=v;
 if(a==='basla')isBasla(v);if(a==='hizlan')hizlandir(v);if(a==='teslim')teslim(v);
 if(a==='ist'){const s=ISTASYON.find(x=>x.id===v);if(!D.ist.includes(v)&&D.para>=s.fiyat&&D.sev>=s.sev){D.para-=s.fiyat;D.ist.push(v);musteriGerek();Ses.para();bildir(s.ad+' açıldı!');acikPanel=null;Kam.odak(s.x,s.z,70)}}
 if(a==='aracal'){const s=SINIF[v],f=Math.max(1500,s.fiyat||2000);if(D.para>=f&&D.araclar.length<KAPASITE){D.para-=f;const no=++D.sayac;D.araclar.push(yeniArac(no,v,rastgele(BOYALAR)));D.secili=no;sergiKur();Ses.para();bildir(s.ad+' vitrinde!')}}
 if(a==='sat'){const x=D.araclar.find(x=>x.no===+v);if(x)sat(x.no,Math.round(deger(x)))}
 if(a==='kabul'&&teklif){sat(teklif.no,teklif.fiyat);teklif=null}if(a==='red')teklif=null;
 if(a==='sekme')sekme=v;
 if(a==='arac'){D.secili=+v;sergiKur();const y=BOS_YERLER[secili().yer];Kam.odak(y.x,y.z,48)}
 if(a==='mod'){const[alan,dg,f]=v.split('|'),o=secili().o,yeni=typeof VARSAYILAN()[alan]==='number'?+dg:dg;if(o[alan]!==yeni){if(D.para<+f)bildir('Yeterli paran yok: '+tl(+f));else{D.para-=+f;o[alan]=yeni;sergiKur();alan==='renk'||alan==='boya'?Ses.boya():Ses.circir()}}}
 if(a==='perf'){const[k,f]=v.split('|');if(D.para>=+f){D.para-=+f;secili().o[k]++;sergiKur();Ses.circir()}}
 if(a==='gez'){surusBasla();return}if(a==='garajaDon'){surusBitir();return}
 if(a==='yaris'){yarisBasla(+v);return}if(a==='vazgec'){yarisBitir();return}
 if(a==='ses'){D.ses=!D.ses;Ses.ayarla(D.ses)}
 if(a==='kalite'){D.kalite=D.kalite?0:1;kaliteAyarla()}
 if(a==='sifirla'){if(sifirOnay){sifirlandi=true;try{localStorage.removeItem(ANAHTAR)}catch(e){}location.reload();return}sifirOnay=true}
 kaydet();arayuz()});
/* ---- sahnede seçim: zemin düzlemiyle kesişim ---- */
const isin=new V.Raycaster(),kesisim=new V.Vector3();
function sec(x,y){if(mod!=='garaj')return;isin.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},kamera);
 if(!isin.ray.intersectPlane(new V.Plane(new V.Vector3(0,1,0),-.7),kesisim))return;const{x:px,z:pz}=kesisim;
 const st=ISTASYON.find(s=>Math.abs(px-s.x)<3.6&&Math.abs(pz-s.z)<(s.tur==='yikama'?5:2.6));
 if(st){Ses.tik();if(!D.ist.includes(st.id)){acikPanel='servis'}else{acikPanel=null;odakIst=st.id;Kam.odak(st.x,st.z,70)}return arayuz()}
 const a=D.araclar.find(a=>{const p=BOS_YERLER[a.yer];if(!p)return false;const dikey=Math.abs(p.a)>1;return Math.abs(px-p.x)<(dikey?1.3:2.5)&&Math.abs(pz-p.z)<(dikey?2.5:1.35)});
 if(a){Ses.tik();if(a.emanet){teklif={no:a.no,fiyat:Math.round(deger(a)),son:Date.now()+30000};acikPanel=null;odakIst=null}else{D.secili=a.no;sergiKur();acikPanel=null;panelAc('modifiye')}return arayuz()}
 if(px>44&&px<72&&pz>-15&&pz<2)return panelAc('magaza');
 if(px>-33&&px<-21&&pz>32&&pz<48)return panelAc('modifiye');
 acikPanel=null;odakIst=null;arayuz()}
/* ---- yüzen etiketler ---- */
const etiketler={};
for(const st of ISTASYON){const b=document.createElement('button');b.className='etiket';b.onclick=()=>{Ses.hazirla();const s=D.is[st.id];if(s&&s.bit&&s.bit<=Date.now())return teslim(st.id);if(!D.ist.includes(st.id))return panelAc('servis');odakIst=st.id;acikPanel=null;Kam.odak(st.x,st.z,70);arayuz()};$('etiketler').appendChild(b);etiketler[st.id]=b}
const ekranN=new V.Vector3();
function etiketGuncelle(){for(const st of ISTASYON){const b=etiketler[st.id],s=D.is[st.id];let y='';
 if(!D.ist.includes(st.id))y='🔒 '+st.ad;else if(s&&musteri[st.id]&&musteri[st.id].asama==='bekle'){const i=ISLER[s.j],k=(s.bit-Date.now())/1000;y=!s.bit?i.ikon+' '+i.ad:k>0?i.ikon+' '+Math.ceil(k)+' sn':'✅ Hazır'}
 ekranN.set(st.x,st.tur==='lift'?3:5.5,st.z).project(kamera);const gizli=!y||mod!=='garaj'||(acikPanel&&innerWidth<700)||ekranN.z>1||Math.abs(ekranN.x)>1.05||Math.abs(ekranN.y)>1.05;b.hidden=!!gizli;
 if(!gizli){if(b.textContent!==y)b.textContent=y;b.style.left=(ekranN.x+1)/2*innerWidth+'px';b.style.top=(1-ekranN.y)/2*innerHeight+'px'}}}
