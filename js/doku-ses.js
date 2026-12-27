'use strict';
/* ===== Prosedürel dokular ===== */
const R=(a,b)=>a+Math.random()*(b-a);
function tuval(w,h,ciz){const c=document.createElement('canvas');c.width=w;c.height=h;ciz(c.getContext('2d'),w,h);return c}
function doku(c,rx=1,ry=1,renk=true){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(renk)t.encoding=THREE.sRGBEncoding;return t}
function benek(g,w,h,n,a){for(let i=0;i<n;i++){const v=Math.random()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${R(0,a)})`;g.fillRect(R(0,w),R(0,h),R(1,3),R(1,3))}}
function leke(g,x,y,r,renk){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,renk);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
/* renk tuvalinin parlaklığını yükseklik sayıp kabartma (normal) dokusu üretir */
function kabartma(c,guc,rx=1,ry=1){const w=Math.min(512,c.width),h=Math.min(512,c.height);
 const kaynak=tuval(w,h,g=>g.drawImage(c,0,0,w,h)),d=kaynak.getContext('2d').getImageData(0,0,w,h).data,y=new Float32Array(w*h);
 for(let i=0;i<w*h;i++)y[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;
 const yum=new Float32Array(w*h),al=(a,x,z)=>a[((z+h)%h)*w+(x+w)%w];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){let t=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)t+=al(y,i+a,j+b);yum[j*w+i]=t/9}
 return doku(tuval(w,h,g=>{const s=g.createImageData(w,h),o=s.data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const nx=(al(yum,i-1,j)-al(yum,i+1,j))*guc,ny=(al(yum,i,j+1)-al(yum,i,j-1))*guc,l=Math.hypot(nx,ny,1),k=(j*w+i)*4;
   o[k]=(nx/l*.5+.5)*255;o[k+1]=(ny/l*.5+.5)*255;o[k+2]=(1/l*.5+.5)*255;o[k+3]=255}
  g.putImageData(s,0,0)}),rx,ry,false)}
/* düz malzemeye renk dokusundan kabartma ekler */
function kabartmaEkle(m,guc){const t=m.map;m.normalMap=kabartma(t.image,guc,t.repeat.x,t.repeat.y);m.needsUpdate=true}
function zeminDokulari(){
 const S=1024,derz=(g,renk,k)=>{g.strokeStyle=renk;g.lineWidth=k;for(let i=0;i<=S;i+=S/4){g.beginPath();g.moveTo(i,0);g.lineTo(i,S);g.moveTo(0,i);g.lineTo(S,i);g.stroke()}};
 const lekeler=[...Array(16)].map(()=>[R(0,S),R(0,S),R(8,55)]);
 const renk=tuval(S,S,g=>{g.fillStyle='#777c84';g.fillRect(0,0,S,S);
  for(let i=0;i<260;i++)leke(g,R(0,S),R(0,S),R(20,110),Math.random()<.5?'rgba(40,44,52,.16)':'rgba(190,195,205,.13)');
  benek(g,S,S,26000,.22);
  lekeler.forEach(([x,y,r])=>{leke(g,x,y,r,'rgba(20,14,6,.55)');for(let i=0;i<9;i++)leke(g,x+R(-r,r)*1.6,y+R(-r,r)*1.6,R(2,7),'rgba(20,14,6,.6)')});
  g.lineCap='round';for(let k=0;k<3;k++){const x=R(100,900),y=R(100,900),r=R(150,380),a=R(0,6);for(const d of[0,46]){g.strokeStyle='rgba(15,15,18,.2)';g.lineWidth=20;g.setLineDash([7,3]);g.beginPath();g.arc(x,y,r+d,a,a+R(.7,1.6));g.stroke()}}
  g.setLineDash([]);derz(g,'rgba(35,38,44,.8)',4)});
 const puruz=tuval(S,S,g=>{g.fillStyle='#4a4a4a';g.fillRect(0,0,S,S);benek(g,S,S,30000,.25);lekeler.forEach(([x,y,r])=>leke(g,x,y,r,'rgba(0,0,0,.8)'));derz(g,'#eee',5)});
 const kabart=tuval(S,S,g=>{g.fillStyle='#999';g.fillRect(0,0,S,S);benek(g,S,S,30000,.35);derz(g,'#222',5)});
 return{map:doku(renk,2,1.5),roughnessMap:doku(puruz,2,1.5,false),bumpMap:doku(kabart,2,1.5,false)}}
function tuglaDokulari(rx,ry){
 const ciz=(g,w,h,kab)=>{g.fillStyle=kab?'#333':'#8d8780';g.fillRect(0,0,w,h);
  for(let r=0;r<16;r++)for(let k=-1;k<8;k++){const x=k*64+(r%2)*32,y=r*32;g.fillStyle=kab?'#bbb':`hsl(${R(8,18)},${R(35,52)}%,${R(27,39)}%)`;g.fillRect(x+2,y+2,60,28)}
  benek(g,w,h,9000,.3)};
 return{map:doku(tuval(512,512,(g,w,h)=>ciz(g,w,h,false)),rx,ry),bumpMap:doku(tuval(512,512,(g,w,h)=>ciz(g,w,h,true)),rx,ry,false)}}
function panelDoku(rx,ry){return doku(tuval(256,256,(g,w,h)=>{for(let x=0;x<w;x+=64){const gr=g.createLinearGradient(x,0,x+64,0);gr.addColorStop(0,'#2d3542');gr.addColorStop(.5,'#465061');gr.addColorStop(1,'#2a313d');g.fillStyle=gr;g.fillRect(x,0,64,h);g.fillStyle='#161b23';g.fillRect(x,0,3,h);for(const y of[10,128,244]){g.fillStyle='#8d97a8';g.beginPath();g.arc(x+11,y,3,0,7);g.fill()}}benek(g,w,h,3000,.12)}),rx,ry)}
const karbonDoku=()=>doku(tuval(128,128,g=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const yatay=((x+y)>>1)%2;const gr=g.createLinearGradient(x*8,y*8,x*8+(yatay?0:8),y*8+(yatay?8:0));gr.addColorStop(0,'#08090b');gr.addColorStop(.5,yatay?'#565b63':'#33373e');gr.addColorStop(1,'#08090b');g.fillStyle=gr;g.fillRect(x*8,y*8,8,8)}}),4,4);
const disDoku=()=>doku(tuval(256,64,g=>{g.fillStyle='#999';g.fillRect(0,0,256,64);g.strokeStyle='#111';g.lineWidth=5;for(let x=0;x<256;x+=16){g.beginPath();g.moveTo(x,10);g.lineTo(x+9,30);g.moveTo(x+9,34);g.lineTo(x,54);g.stroke()}g.fillStyle='#222';g.fillRect(0,31,256,3);g.fillRect(0,19,256,2);g.fillRect(0,44,256,2)}),3,1,false);
function aletPanoDoku(){return doku(tuval(512,256,(g,w,h)=>{g.fillStyle='#b58a58';g.fillRect(0,0,w,h);benek(g,w,h,5000,.15);g.fillStyle='#5a4028';for(let y=16;y<h;y+=24)for(let x=16;x<w;x+=24){g.beginPath();g.arc(x,y,2.5,0,7);g.fill()}
 g.lineCap='round';for(let i=0;i<9;i++){const x=40+i*52,u=R(80,150);g.strokeStyle='#d3d8df';g.lineWidth=11;g.beginPath();g.moveTo(x,45);g.lineTo(x,45+u);g.stroke();g.lineWidth=8;g.beginPath();g.arc(x,36,13,-.9,4);g.stroke();g.strokeStyle=i%2?'#c22f28':'#1d5fb5';g.lineWidth=15;g.beginPath();g.moveTo(x,45+u*.6);g.lineTo(x,45+u);g.stroke()}}))}
function yaziDoku(yazi,renk,zemin){return doku(tuval(512,128,(g,w,h)=>{if(zemin){g.fillStyle=zemin;g.fillRect(0,0,w,h)}let p=76;do{g.font=`900 ${p}px system-ui,sans-serif`;p-=4}while(g.measureText(yazi).width>w-44);g.textAlign='center';g.textBaseline='middle';g.shadowColor=renk;g.shadowBlur=24;g.fillStyle=renk;for(let i=0;i<3;i++)g.fillText(yazi,w/2,h/2);g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.75)';g.fillText(yazi,w/2,h/2)}))}
const haleDoku=()=>doku(tuval(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}));

/* ===== Web Audio ===== */
const Ses={ac:null,acik:true,motor:null,
 hazirla(){if(!this.ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ac=new A();this.ana=this.ac.createGain();this.ana.gain.value=this.acik?1:0;this.ana.connect(this.ac.destination)}if(this.ac.state==='suspended')this.ac.resume()},
 ayarla(a){this.acik=a;if(this.ana)this.ana.gain.value=a?1:0},
 ton(f,sure,tip='square',v=.08,gec=0,son){if(!this.ac)return;const t=this.ac.currentTime+gec,o=this.ac.createOscillator(),g=this.ac.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(son)o.frequency.exponentialRampToValueAtTime(son,t+sure);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+sure);o.connect(g);g.connect(this.ana);o.start(t);o.stop(t+sure)},
 gurultu(sure,v,f){if(!this.ac)return;const n=this.ac.sampleRate*sure|0,b=this.ac.createBuffer(1,n,this.ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=this.ac.createBufferSource(),fl=this.ac.createBiquadFilter(),g=this.ac.createGain();s.buffer=b;fl.type='bandpass';fl.frequency.value=f;g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(this.ana);s.start()},
 tik(){this.ton(680,.06,'triangle',.12)},
 para(){[988,1319,1760].forEach((f,i)=>this.ton(f,.18,'square',.05,i*.08))},
 circir(){for(let i=0;i<6;i++)setTimeout(()=>{this.gurultu(.035,.35,3200);this.ton(240,.03,'square',.05)},i*55)},
 su(){this.gurultu(.7,.22,1800)},
 boya(){this.gurultu(.6,.18,6000)},
 motorBasla(){if(!this.ac||this.motor)return;const c=this.ac,g=c.createGain(),f=c.createBiquadFilter();f.type='lowpass';g.gain.value=0;f.connect(g);g.connect(this.ana);
  const os=[['sawtooth',1],['square',.5],['sawtooth',2.01]].map(([tip,k])=>{const o=c.createOscillator();o.type=tip;o.connect(f);o.start();return[o,k]});
  const t=c.createOscillator(),tg=c.createGain();t.type='sine';tg.gain.value=0;t.connect(tg);tg.connect(this.ana);t.start();
  this.motor={os,g,f,t,tg}},
 motorAyar(devir,turbo){const m=this.motor;if(!m)return;const d=devir/100,f=38+d*150,z=this.ac.currentTime;m.os.forEach(([o,k])=>o.frequency.setTargetAtTime(f*k,z,.03));m.f.frequency.setTargetAtTime(300+d*1900,z,.03);m.g.gain.setTargetAtTime(.05+d*.06,z,.05);m.t.frequency.setTargetAtTime(1400+d*3600,z,.1);m.tg.gain.setTargetAtTime(turbo*d*d*.012,z,.1)},
 ambiyans(){if(!this.ac||this.amb)return;const c=this.ac,b=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=b.getChannelData(0);let s=0;for(let i=0;i<d.length;i++){s=s*.97+(Math.random()*2-1)*.03;d[i]=s*3}
  const k=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();k.buffer=b;k.loop=true;f.type='lowpass';f.frequency.value=600;g.gain.value=.09;k.connect(f);f.connect(g);g.connect(this.ana);k.start();this.amb={f,g}},
 ambAyar(t,gece){if(!this.amb)return;this.amb.f.frequency.value=450+Math.sin(t*.23)*200+Math.sin(t*.71)*90;if(Math.random()<.004){if(gece>.5){for(let i=0;i<4;i++)this.ton(4200,.04,'sine',.012,i*.07)}else if(Math.random()<.7){for(let i=0;i<3;i++)this.ton(2400+Math.random()*900,.07,'sine',.018,i*.1,3400)}else{this.ton(392,.25,'square',.012);this.ton(494,.25,'square',.012)}}},
 motorDur(){const m=this.motor;if(!m)return;this.motor=null;m.g.gain.setTargetAtTime(0,this.ac.currentTime,.08);m.tg.gain.setTargetAtTime(0,this.ac.currentTime,.05);setTimeout(()=>{m.os.forEach(([o])=>o.stop());m.t.stop()},500)}
};
