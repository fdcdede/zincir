/* ---- ekip: bes savasci ---- */
const TA=M(0xe0a878),EL=M(0xfaf8f0);
function savasci(renk,sac){const g=new t.Group(),R=M(renk),q={g};ic(g,()=>{q.gv=grp(0,.42,0);ic(q.gv,()=>{ek(new t.LatheGeometry([[.001,-.04],[.11,-.03],[.12,.1],[.15,.26],[.1,.33],[.001,.34]].map(([a,b])=>new t.Vector2(a,b)),18).scale(1.1,1,.8),R);kut(.27,.05,.2,M(0x26282d),0,0,0);
q.bs=grp(0,.34,0);ic(q.bs,()=>{top(.15,TA,0,.13,0);ek(new t.SphereGeometry(.16,18,10,0,6.3,0,1.35),M(sac),0,.14,-.01,{r:[-.35,0,0]});ek(new t.TorusGeometry(.148,.02,8,24),R,0,.17,0,{r:[1.57,0,0]});for(const s of[-1,1]){top(.019,F(0x191a1c),s*.055,.13,.14);kut(.06,.016,.02,M(sac),s*.055,.168,.143,{r:[0,0,s*.3],cz:1})}for(const s of[-1,1])kem(V(0,.17,-.15),V(s*.06,.09,-.27),.018,.012,R)});
const kl=s=>{const k=grp(s*.16,.27,0);ic(k,()=>{kem(V(0,0,0),V(s*.03,-.2,.03),.045,.04,TA);top(.068,EL,s*.03,-.25,.04)});return k};q.a1=kl(-1);q.a2=kl(1);ic(q.a2,()=>{q.tok=grp(.03,-.25,.04);ic(q.tok,()=>{kem(V(0,0,-.08),V(0,0,.5),.022,.022,M(0x8a5a30));const h=sil(.11,.11,.3,M(0xc98a4a),0,0,.5);})});q.tok.visible=false});
const bl=s=>{const k=grp(s*.075,.42,0);ic(k,()=>{kem(V(0,0,0),V(0,-.33,0),.06,.05,M(0x3a4154));top(.07,M(0xf4f2ea),0,-.375,.035,[.85,.6,1.45])});return k};q.b1=bl(-1);q.b2=bl(1)});return q}
const EKIP=[[0xff8a1f,0x2a211c],[0x2f7de0,0x6b3f22],[0x3ea35a,0x2a211c],[0xf6c928,0x8a5a2a],[0xa45be0,0x1f1f25]].map(a=>savasci(...a)),arena=new t.Group();sc.add(arena);EKIP.forEach(w=>arena.add(w.g));
/* arkadaslar: Benli tek parcaya pisirilir, montlari farkli renk olur; telefon yorulmaz */
function pisir(kok,renk){kok.updateMatrixWorld(true);const ters=kok.matrixWorld.clone().invert(),by=new Map();kok.traverse(o=>{if(!o.isMesh)return;for(let p=o;p&&p!==kok;p=p.parent)if(!p.visible)return;(by.get(o.material)??by.set(o.material,[]).get(o.material)).push(o)});const g=new t.Group();for(const[m,l]of by){const P=[],N=[],v=V(0,0,0),nm=new t.Matrix3(),mx=new t.Matrix4();for(const o of l){const e=o.geometry,p=e.attributes.position,n=e.attributes.normal,ix=e.index;mx.multiplyMatrices(ters,o.matrixWorld);nm.getNormalMatrix(mx);const c=ix?ix.count:p.count;for(let i=0;i<c;i++){const j=ix?ix.getX(i):i;v.fromBufferAttribute(p,j).applyMatrix4(mx);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,j).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z)}}const e=new t.BufferGeometry();e.setAttribute('position',new t.Float32BufferAttribute(P,3));e.setAttribute('normal',new t.Float32BufferAttribute(N,3));const a=new t.Mesh(e,m===M(0x343748)?M(renk):m);a.castShadow=a.receiveShadow=m.isMeshToonMaterial;g.add(a)}return g}
let CETE=null;const cete=()=>{if(CETE)return CETE;K[1].y(0);K[1].can(0);const ks=[0x7a2f2a,0x2f5a4a,0x3a4a8a,0x6a5a2a,0x5a3a6a,0x3f4550].map(c=>pisir(K[1].g,c));CETE=ks.map((g,i)=>{const o=new t.Group();o.add(g);g.scale.setScalar([.92,1.06,.85,.98,1.1,.9][i]);arena.add(o);o.visible=false;return o});K[1].y(yara);return CETE};
/* efektler: toz, halka, firlatilan esyalar, alev */
const TOZ=Array.from({length:18},()=>{const m=new t.Mesh(new t.SphereGeometry(.09,10,8),M(0xf1e6d2));m.visible=false;arena.add(m);return m});
const hal=new t.Mesh(new t.RingGeometry(.86,1,48),new t.MeshBasicMaterial({color:0xfff3d8,transparent:true,side:t.DoubleSide}));hal.rotation.x=-Math.PI/2;hal.visible=false;arena.add(hal);
const ESYA=[()=>{kut(.3,.07,.22,M(0xc92a1c),0,0,0);kut(.27,.05,.225,M(0xf6efdc),.02,0,.01,{cz:1})},()=>{kem(V(-.16,0,0),V(.16,0,0),.03,.03,M(0x9aa1ab));for(const s of[-1,1])sil(.1,.1,.09,M(0x26282d),s*.17,0,0,{r:[0,0,1.57]})},()=>{top(.1,M(0x4a90d9),0,0,0,[.9,.3,2]);kuy([V(-.09,.02,.05),V(0,.1,.08),V(.09,.02,.05)],.025,.025,M(0xf6f4ee),10)},()=>top(.09,M(0x8a8a8a),0,0,0)].map(f=>{const g=new t.Group();arena.add(g);ic(g,f);g.visible=false;return g});
const ALEV=Array.from({length:16},(_,i)=>{const m=new t.Mesh(new t.SphereGeometry(.13,12,9),F([0xff7a1f,0xffc22e,0xff4a1f][i%3]));m.visible=false;arena.add(m);return m});
/* yirtilan montun iki yarisi ve elyaf */
const YARIM=[-1,1].map(q=>{const g=new t.Group();arena.add(g);ic(g,()=>{const J=M(0x343748);for(const[h,R]of[[.8,.3],[.92,.345],[1.05,.365],[1.18,.375],[1.31,.365],[1.43,.31]])ek(new t.SphereGeometry(R,18,12,q<0?-Math.PI/2:Math.PI/2,Math.PI).scale(1.05,.3,.82),J,0,h-1.1,0);for(let i=0;i<5;i++)top(.13-.008*i,J,q*(.36+i*.07),.25-i*.11,.02+i*.03,[1,.92,1]);for(const[x,h]of[[.04,.2],[.02,.02],[.05,-.18]])top(.06,M(0xfbfaf4),q*x,h,.1)});g.visible=false;return g});
const ELY=Array.from({length:22},(_,i)=>{const m=new t.Mesh(new t.SphereGeometry(.045+i%4*.012,9,7),M(0xfbfaf4));m.visible=false;arena.add(m);return m});K[1].yirt(0);
/* ---- zaman: await A(sure, p=>...) ---- */
let isler=[],hiz=1,nesil=0;const A=(ms,f=()=>{})=>new Promise(ok=>{f(0);isler.push({n:nesil,t:0,ms,f,ok})}),bek=ms=>A(ms),cl=x=>Math.max(0,Math.min(1,x)),ea=p=>p*p*(3-2*p),lr=(a,b,p)=>a+(b-a)*p;
function isle(dt){for(const j of isler.slice()){j.t+=dt*hiz;const p=cl(j.t/j.ms);j.f(p);if(p>=1){isler.splice(isler.indexOf(j),1);j.ok()}}}
const YW=()=>sec===1?-.95:0;let sec=1,yara=0,kiy=false,yaw=-.95,lafi=0,sv=null;
const cam=new t.PerspectiveCamera(32,1,.1,900),pv=V(0,0,0),lv=V(0,0,0),KX=[-5.6,-3.5,.9,11.5];
/* ---- savas ---- */
const EV=i=>[1.2+[0,.35,.75,1.05,1.5][i],[.75,-.75,1.45,-.15,.85][i]];
function poz(w,{x,z,y=0,don=-Math.PI/2,eg=0,a1=.2,a2=-.2,b1=0,b2=0,tak=0}){const S=BOS[sec].wh;w.g.scale.setScalar(S);w.g.position.set(x,y,z);w.g.rotation.set(0,don,0);w.gv.rotation.x=eg;w.a1.rotation.x=a1;w.a2.rotation.x=a2;w.b1.rotation.x=b1;w.b2.rotation.x=b2;w.g.rotation.z=0;if(tak){w.g.rotation.order='YXZ';w.g.rotation.x=tak}}
const BEKLE=(w,i,n)=>{const[x,z]=w.ev;poz(w,{x,z,y:Math.abs(Math.sin(n*3.2+i*1.3))*.03,eg:.12,a1:-1.25+Math.sin(n*3.2+i)*.08,a2:-1.0-Math.sin(n*3.2+i)*.08,b1:-.3,b2:.3})};
const boss=()=>K[sec],hedef=()=>{const b=BOS[sec];return[b.bx+b.en,.15,b.bar]};
function sayi(txt,x,y,z){const e=document.createElement('div');e.className='hs';e.textContent=txt;e.style.opacity=0;$('#st').append(e);sv.say.push({e,x,y,z,t:0})}
function toz(x,y,z,n=6,g=1){let k=0;for(const m of TOZ){if(m.visible||k>=n)continue;const a=k++/n*6.28;m.visible=true;A(650,p=>{m.position.set(x+Math.cos(a)*p*.5*g,y+.06+p*.25*g,z+Math.sin(a)*p*.5*g);m.scale.setScalar(Math.max(.01,(1-p)*g*1.1))}).then(()=>m.visible=false)}}
const de=(x,ms=0)=>{$('#bal').hidden=false;$('#ses').hidden=true;if(Array.isArray(x)){$('#ses').innerHTML='<small>Uzaktan biri</small>';$('#ses').append(x[0]);$('#ses').hidden=false;$('#bal').hidden=true;const s=sv,k=++s.soz;A(1300).then(()=>{if(sv===s&&s.soz===k){$('#bal').textContent=x[1];$('#bal').hidden=false}})}else{if(sv)sv.soz++;$('#bal').textContent=x}};
function canYaz(){const c=Math.max(0,Math.round(sv.can));$('#cb').style.width=c+'%';$('#cyz').textContent=`%${c}`;$('#cad').textContent=BOS[sec].ad+(sv.guc?sec===1?' ve arkadaşları':', son gücü':'');$('#can').classList.toggle('guc',!!sv.guc);const l=sv.guc?2:c>55?0:c>18?1:2;if(l!==yara){yara=l;K[sec].y(l)}}
function dugme(){const m=sv?.mesgul,f=sv?.bitti;$('#vur').disabled=$('#yan').disabled=$('#son').disabled=!!m||!!f;$('#izle').textContent=f?(sec<3?`Sıradaki: ${BOS[sec+1].ad}`:'Baştan izle'):'Savaşı izle';$('#izle').disabled=!!sv?.oto&&!f;$('#vur').textContent=sv?.guc&&!f?'Hepsini dağıt':'Vur';$('#yetmez').hidden=sec!==1;$('#yetmez').disabled=!!m}
/* vurus yiyen boss geri yatar, toparlanir */
function sars(g=1){const s=sv;A(420,p=>{s.yat=Math.sin(p*Math.PI)*(1-p*.4)*.2*g;s.it=Math.sin(p*Math.PI)*.12*g})}
const kos=(w,a,b,ms,ek={})=>{let f=0;return A(ms,p=>{const q=p*p*(1.6-.6*p)/1;f=p*ms/62;poz(w,{x:lr(a[0],b[0],q),z:lr(a[1],b[1],q),y:Math.abs(Math.sin(f/2))*.05,don:-Math.PI/2+(b[0]>a[0]?Math.PI:0),eg:.28,a1:Math.sin(f/2)*1.1-.3,a2:-Math.sin(f/2)*1.1-.3,b1:-Math.sin(f/2)*.95,b2:Math.sin(f/2)*.95,...ek})})};
async function vurus(i,hasar,oynat=1){const w=EKIP[i],[hx,hz,hy]=hedef(),[ex,ez]=w.ev,S=BOS[sec].wh,on=[hx+.95,lr(ez,hz,.7)],tur=i%3,tepe=Math.max(.25,hy-.42*S);w.is=1;await kos(w,w.ev,on,430);w.tok.visible=tur===2;
/* yay cizerek atlar; darbe p=.62 aninda */
let vurdu=0;await A(620,p=>{const q=cl(p/.62),g=cl((p-.62)/.38),x=p<.62?lr(on[0],hx+.18*S,ea(q)):lr(hx+.18*S,hx+1.15,g),y=p<.62?tepe*Math.sin(q*1.5708)*1.0+Math.sin(q*3.14)*.25:tepe*(1-g*g)+Math.sin(g*3.14)*.12,z=lr(on[1],hz,q);
if(tur===0)poz(w,{x,y,z,eg:.1+q*.35-g*.4,a1:-1.2,a2:q<.75?1.1*q:lr(1.1,-1.75,(q-.75)*4)+g*1.2,b1:-.9+g*.9,b2:.7*q-g*.7});
else if(tur===1)poz(w,{x,y,z,don:-Math.PI/2+(1-q)*-6.28,eg:-.35*q+g*.35,a1:-.9,a2:.9,b1:-1.6*q*(1-g),b2:.35});
else poz(w,{x,y,z,eg:-.35+(q>.7?(q-.7)*3.2:0)-g*.5,a1:-2.7*Math.min(1,q*2)+(q>.7?(q-.7)*5:0),a2:-2.7*Math.min(1,q*2)+(q>.7?(q-.7)*5:0)+g*.6,b1:-.8+g*.8,b2:.5-g*.5});
if(p>=.62&&!vurdu){vurdu=1;if(oynat){sars(tur===2?1.35:1);sv.can-=hasar;canYaz();sayi('-'+hasar,BOS[sec].bx-.55,hy+.55,.3);toz(hx,hy,hz+.2,5,.8)}}});
w.tok.visible=false;await kos(w,[hx+1.15,hz],w.ev,420);w.is=0}
async function at(i){const w=EKIP[i],e=ESYA[sv.yn++%3],[hx,hz,hy]=hedef(),[x,z]=w.ev,S=BOS[sec].wh;w.is=1;await A(330,p=>poz(w,{x,z,eg:-.2*p,a1:-.8,a2:-2.6*p,b1:-.4,b2:.4}));e.visible=true;A(200,p=>poz(w,{x,z,eg:-.2+.55*p,a1:-.4,a2:-2.6+2.4*p,b1:-.4,b2:.4})).then(()=>w.is=0);
await A(520,p=>{e.position.set(lr(x-.1,hx,p),lr(.75*S,hy+.25,p)+Math.sin(p*3.14)*.7,lr(z,hz,p));e.rotation.set(p*9,p*4,p*7);e.scale.setScalar(Math.max(.55,S*.7))});sars(.55);sv.can-=5;canYaz();sayi('-5',BOS[sec].bx-.55,hy+.55,.3);A(380,p=>{e.position.set(hx+p*.6,Math.max(.08,(hy+.25)*(1-p*p)),hz+p*.3);e.rotation.x+=.1}).then(()=>e.visible=false);await bek(260)}
/* boss karsilik verir */
async function karsi(){const s=sv,b=BOS[sec],g=()=>EKIP.map(w=>w.ev);
const sek=(ms,f)=>Promise.all(EKIP.map((w,i)=>{w.is=1;return A(ms,p=>f(w,i,p)).then(()=>w.is=0)}));
if(sec===0){const e=ESYA[3],w=EKIP[0],[x,z]=w.ev;s.soz;await A(500,p=>s.yat=p*.12);s.yat=0;e.visible=true;await A(430,p=>{e.scale.setScalar(1.2);e.position.set(lr(b.bx+.5,x,p),lr(1.3,.8*b.wh,p)+Math.sin(p*3.14)*.25,lr(.4,z,p))});w.is=1;A(450,p=>{e.position.set(x-p*.7,Math.max(.08,.8*b.wh+Math.sin(p*3.14)*.3-p*1.5),z+p*.4)}).then(()=>e.visible=false);await A(700,p=>{const k=Math.sin(p*3.14);poz(w,{x:x+k*.25,z,eg:-.5*k,a1:-2.3*k,a2:-2.3*k,b1:-.3*k,b2:.3*k})});w.is=0}
else if(sec===1){A(1500,p=>s.sal=Math.sin(Math.min(1,p*1.25)*3.14));await bek(350);await sek(1000,(w,i,p)=>{const k=Math.sin(p*3.14);poz(w,{x:w.ev[0]+k*.45,z:w.ev[1],eg:-.55*k,a1:-1.2-k*.7,a2:-1-k*.7,b1:-.5*k,b2:.3*k,y:Math.abs(Math.sin(p*6.28))*.12})})}
else if(sec===2){await A(520,p=>s.zip=Math.sin(p*3.14)*.35);hal.visible=true;toz(b.bx+.5,0,.8,10,1.6);A(900,p=>{hal.position.set(b.bx,.03,0);hal.scale.setScalar(.8+p*4.6);hal.material.opacity=1-p}).then(()=>hal.visible=false);await sek(900,(w,i,p)=>{const g=cl((p-.15-i*.04)*1.35),k=Math.sin(g*3.14);poz(w,{x:w.ev[0]+k*.2,z:w.ev[1],y:k*.85,a1:-2.6*k-.3,a2:-2.6*k-.3,b1:-.6*k,b2:.6*k,eg:-.15*k})})}
else{const agz=()=>{const v=V(0,-.1,.75);K[3].bas.localToWorld(v);return arena.worldToLocal(v)};A(1500,p=>s.sal=Math.sin(Math.min(1,p*1.2)*3.14));await bek(350);const a=agz();ALEV.forEach((m,i)=>A(900,p=>{const q=(p*1.6+i/16)%1,ac=p<.8;m.visible=ac;m.position.set(lr(a.x,1.9,q),lr(a.y,.25,q),lr(a.z,.3,q)+Math.sin(i*2.3)*q*.9);m.scale.setScalar(.5+q*2)}).then(()=>m.visible=false));await bek(350);EKIP.forEach(w=>yak(w,1));await sek(800,(w,i,p)=>{const k=Math.sin(p*3.14);poz(w,{x:w.ev[0]+k*.2,z:w.ev[1],eg:-.3*k,a1:-2.5*k,a2:-2.5*k})});await bek(900);EKIP.forEach(w=>yak(w,0))}}
const KOM=M(0x35302e);function yak(w,a){w.g.traverse(o=>{if(!o.isMesh||o.material===ink||o.material.isMeshBasicMaterial&&!o.yd)return;if(a){o.yd??=o.material;o.material=KOM}else if(o.yd){o.material=o.yd;o.yd=null}})}
/* acilis */
async function giris(){const s=sv,b=BOS[sec];if(sec===3){y4.alev.visible=false;s.uy=1;de('Hhhrrrr... fıısss...');await bek(1900);await A(900,p=>s.uy=1-ea(p));de(b.gir);await bek(1500);const v=V(0,-.1,.6);K[3].bas.localToWorld(v);arena.worldToLocal(v);s.sal=1;de('GEEEĞRK!');ALEV.slice(0,9).forEach((m,i)=>A(750,p=>{const q=(p*1.5+i/9)%1;m.visible=p<.95;m.position.set(lr(v.x,.35,q),lr(v.y,.1,q),lr(v.z,.95,q));m.scale.setScalar(.45+q*.7)}).then(()=>m.visible=false));await bek(700);y4.alev.visible=true;s.sal=0;de('Oh. Çay da demlenir şimdi.');await bek(1300)}
else{de(b.gir);s.giz=1;await A(1000,p=>{s.giz=1-ea(p);s.zip=Math.abs(Math.sin(p*12.6))*.12*(1-p)});await bek(900)}
EKIP.forEach((w,i)=>{w.g.visible=true;w.is=1;kos(w,[w.ev[0]+4,w.ev[1]],w.ev,700).then(()=>w.is=0)});await bek(900)}
/* son direnis: can bari yeniden dolar */
async function diren(){const s=sv,b=BOS[sec];s.can=14;canYaz();de(b.dir);await bek(1200);s.guc=1;if(sec===1){const c=cete();c.forEach((o,i)=>{const[x,z]=s.yer[i];o.visible=true;o.rotation.set(0,b.don,0);A(1100+i*130,p=>{const q=ea(p);o.position.set(lr(x-4.5,x,q),Math.abs(Math.sin(p*16))*.1*(1-p),z)}).then(()=>o.hz=1)});s.uzak=1}
else{A(1200,p=>{s.bol=Math.sin(Math.min(1,p*2)*1.57)*.14;s.zip=Math.abs(Math.sin(p*9.4))*.1*(1-p)})}
s.can=100;canYaz();await bek(2100);if(sec===1)de('Siktir git laaağğnn');await bek(900)}
/* toplu dalis */
async function dalis(){const s=sv,b=BOS[sec],[hx,hz,hy]=hedef();s.yak=1;
EKIP.forEach((w,i)=>{w.is=1;poz(w,{x:w.ev[0],z:w.ev[1],eg:.35,a1:.9,a2:.9,b1:-.6,b2:.5})});await bek(450);
const ucs=(o,g,i)=>{const x=o.position.x,z=o.position.z;o.hz=0;toz(x,.9,z,3,.7);A(1250,p=>{o.position.set(x-p*(4.2+i*.35),Math.max(0,p*(1-p)*(7+i%3)),z-p*(.6+i%3*.5));o.rotation.z=p*(6+i);o.rotation.x=p*3}).then(()=>o.visible=false)};
if(sec===1){/* dalga sagdan sola gecer, her arkadas dalga gelince ucar */
const c=cete(),sira=c.map((o,i)=>[o,i]).sort((a,b)=>b[0].position.x-a[0].position.x);const kosu=EKIP.slice(1).map((w,i)=>{const z=[-.9,1.15,.55,-.5][i];return kos(w,w.ev,[b.bx-2.2,z],1150,{}).then(()=>A(300,()=>{}))});let v=new Set;const it=A(1150,p=>{const x=lr(2.2,b.bx-2.4,p*p*(1.6-.6*p));for(const[o,i]of sira)if(!v.has(o)&&x<o.position.x+.35){v.add(o);ucs(o,1,i);s.can=Math.max(22,s.can-13);canYaz()}});await it;for(const[o,i]of sira)if(!v.has(o))ucs(o,1,i);await bek(250);de('Uğlum vurmasana laaağn!!')}
else{const q=[1,2,3,4].map((i,k)=>bek(k*230).then(()=>vurus(i,19)));await Promise.all(q)}
if(sec===1)await montYirt();else{/* son darbe: agir cekim */
const w=EKIP[0],S=b.wh,on=[hx+1.1,.2];await kos(w,w.ev,on,480);w.tok.visible=true;s.yavas=1;
await A(620,p=>{hiz=p>.35&&p<.98?.42:1;const a=p<.6?-2.9:lr(-2.9,-.9,(p-.6)*2.5);poz(w,{x:lr(on[0],hx+.3*S,ea(p)),z:.2,y:Math.sin(p*2.3)*(hy*.75),eg:p<.6?-.4:lr(-.4,.5,(p-.6)*2.5),a1:a,a2:a,b1:-.9,b2:.6})});hiz=1;
sayi('Son darbe',b.bx+1.2,hy-.1,.5);toz(hx,hy,.3,9,1.3);s.can=0;canYaz();const y0=w.g.position.y,x0=w.g.position.x;A(380,p=>poz(w,{x:x0+p*.5,y:y0*(1-p*p),z:.2,a1:-.9,a2:-.9,b1:-.3,b2:.3})).then(()=>w.tok.visible=false);de(b.bit)}
/* her boss baska turlu gider */
if(sec===0)await A(1000,p=>{s.uc=[lr(0,.75,p),p*(1-p)*5.2+p*.32,lr(0,-2.0,p),p*4.78]}).then(()=>toz(0,.1,-2.1,8,1));
else if(sec===1){await A(700,p=>{const q=p*p;s.dus=q*1.5;s.uc=[-q*.35,Math.sin(p*3.14)*.12,0,0]});toz(b.bx-1.2,.05,.2,9,1.2)}
else if(sec===2)K[2].dok(),await A(1500,p=>{const q=p*p*p;s.dus=q*1.45;s.uc=[-q*.3,q*.35,0,0]}).then(()=>{toz(b.bx-1.2,.1,.4,12,2)});
else await A(1700,p=>{s.uy=ea(p)});
if(sec===3){for(let i=0;i<1;i++)await bek(300)}
if(sec===1){s.kim=1;de('Fakiri dövme, montunu yırt!')}
s.bitti=1;s.yak=0;$('#can').hidden=true;EKIP.forEach((w,i)=>{const x=w.g.position.x,z=w.g.position.z,kaz=[[.75,1.3,1.75,2.25,2.7][i],[.9,-.3,1.1,-.3,.7][i]];w.ev=kaz;kos(w,[x,z],kaz,600).then(()=>{w.is=2})});dugme();await bek(900)}
/* Hirt'in sonu: montu tutar, uc kere ceker, mont ortadan yirtilir */
async function montYirt(){const s=sv,b=BOS[1],w=EKIP[0],gx=b.bx+.8,gz=.3,P=(x,eg,a,y=0,e={})=>poz(w,{x,z:gz,y,eg,a1:a,a2:a,b1:-.35,b2:.4,...e});
de('Uğlum vurmasana laaağn!!');await kos(w,w.ev,[gx+.12,gz],620);await A(380,p=>P(gx+.12*(1-p),.12*p,-1.55*ea(p)));de('La montu bırak laaağn, yeni aldım!');await bek(350);
for(let i=0;i<3;i++){const g=.5+i*.28;await A(430,p=>{const k=Math.sin(p*3.14)*g;P(gx+k*.1,.1-k*.42,-1.55+k*.1);s.yat=-k*.13;s.it=-k*.1})}
await A(300,p=>{P(gx+.1*p,.1-.5*p,-1.55);s.yat=-.14*p;s.it=-.13*p});
/* yirtilma ani */
K[1].yirt(1);s.can=0;canYaz();sayi('CAAART!',b.bx+1.75,1.25,.6);YARIM.forEach((g,i)=>{const q=i?1:-1;g.visible=true;g.rotation.order='YXZ';A(1500,p=>{const h=1.1+Math.sin(Math.min(1,p*1.1)*3.14)*(i?1.0:.75);g.position.set(b.bx+.25+(i?-1.1:2.6)*p,Math.max(.16,lr(h,.16,p*p*p)),.25+(i?-.9:.95)*p);g.rotation.set(-1.45*p*p,b.don+q*p*2.4,q*p*1.1)})});
ELY.forEach((m,i)=>{const a=i*2.4,r=.25+(i%5)*.22;A(1700+i%6*190,p=>{m.visible=true;const u=Math.min(1,p*3);m.position.set(b.bx+.25+Math.cos(a)*r*ea(u)+Math.sin(p*7+i)*.06,Math.max(.04,1.15+Math.sin(u*1.57)*(.35+i%4*.16)-p*p*(1.9+i%3*.25)),.3+Math.sin(a)*r*ea(u));m.rotation.z=p*3})});
hiz=.4;await A(330,p=>{P(gx+.1+p*.3,-.4-.2*p,-1.55-p*.9,Math.sin(p*3.14)*.08);s.yat=-.14*(1-p);s.it=-.13*(1-p)});hiz=1;A(420,p=>P(gx+.4,-.6+.6*p,-2.45+2.1*p));
await bek(500);de(b.bit);await A(1700,p=>{s.yat=Math.sin(p*95)*.018;s.it=Math.sin(p*80)*.012});s.yat=s.it=0}
async function savas(oto){dur();nesil++;isler=[];hiz=1;kiy=false;yara=0;
sv={can:100,guc:0,sal:0,yat:0,it:0,zip:0,uy:0,giz:0,bol:0,dus:0,uc:[0,0,0,0],say:[],soz:0,yn:0,sir:0,la:0,oto,mesgul:1,yer:[[-2.2,.7],[-.45,-1.0],[-2.1,-.8],[-.55,1.15],[-1.5,1.35],[-1.35,-1.45]]};yaw=0;yaz();EKIP.forEach((w,i)=>{w.ev=EV(i);w.is=0;w.g.visible=false;w.tok.visible=false;yak(w,0);w.g.rotation.order='XYZ'});canYaz();K[sec].y(0);dugme();await giris();if(!oto){sv.mesgul=0;dugme();return}
for(const a of['v','v','k','y','v','v','k','y','v']){await(a==='k'?karsi():hamle(a));await bek(260)}await diren();await dalis();sv.oto=0;sv.mesgul=0;dugme()}
async function hamle(a){const L=BOS[sec].laf,i=sv.sir++%5;if(sv.sir%2)de(L[sv.la++%L.length]);if(a==='y')await at(i);else await vurus(i,15)}
function dur(){nesil++;isler=[];hiz=1;if(!sv)return;sv.say.forEach(q=>q.e.remove());sv=null;EKIP.forEach(w=>yak(w,0));[...TOZ,...ALEV,...ESYA,hal].forEach(m=>m.visible=false);CETE?.forEach(o=>{o.visible=false;o.hz=0});[...YARIM,...ELY].forEach(m=>m.visible=false);K[1].yirt(0);$('#ses').hidden=true;const g=K[sec].g;K.forEach(q=>{q.g.position.set(0,0,0);q.g.rotation.set(0,0,0);q.g.scale.setScalar(1)})}
async function elle(a){if(!sv)await savas(0);if(sv.mesgul||sv.bitti)return;const s=sv;s.mesgul=1;dugme();if(s.guc)await dalis();else if(a==='son'){await diren()}else{await hamle(a);if(s.can<=14)await diren();else if(s.sir%3===0)await karsi()}s.mesgul=0;dugme()}
/* guc yetmezse: cete ekibi kovalar */
async function yetmez(){sec=1;await savas(0);const s=sv;s.mesgul=1;dugme();await diren();const c=cete();de('Ne baküyün laaağnn?');await bek(900);EKIP.forEach((w,i)=>{w.is=1;bek(i*90).then(()=>kos(w,w.ev,[w.ev[0]+6.5,w.ev[1]],1500))});await bek(350);c.forEach((o,i)=>{const x=o.position.x;o.hz=0;A(1900,p=>{o.position.x=lr(x,x+6.8,p*p*(1.6-.6*p));o.position.y=Math.abs(Math.sin(p*22+i))*.12;o.rotation.y=1.5}).then(()=>o.visible=false)});await bek(1500);de('Haftaya gelin laaağn, dayağınız hazır!');s.mesgul=0;s.kayip=1;s.bitti=1;dugme();$('#izle').textContent='Savaşı izle'}
/* ---- ekran ---- */
function yaz(){const b=BOS[sec];$('#sec').innerHTML=BOS.map((x,i)=>`<button data-s="${i}" aria-pressed="${!kiy&&i===sec}">${x.ad}<small>${x.hafta}</small></button>`).join('');document.querySelectorAll('[data-y]').forEach(q=>q.setAttribute('aria-pressed',!sv&&+q.dataset.y===yara));$('#boy').setAttribute('aria-pressed',kiy);
$('#ad').textContent=kiy?'Dört belalı':b.ad;$('#alt').textContent=kiy?'Beyaz figür 1 metre 75 bir insan':b.tip;$('#bal').hidden=kiy;if(!sv){const l=b.laf[lafi%b.laf.length];$('#ses').hidden=kiy||!Array.isArray(l);$('#bal').textContent=Array.isArray(l)?l[1]:l;if(Array.isArray(l)){$('#ses').innerHTML='<small>Uzaktan biri</small>';$('#ses').append(l[0])}}$('#can').hidden=!sv;$('.cap').hidden=!!sv;
$('#info').innerHTML=`<h2>${b.ad}</h2>`+[0,3].map(k=>`<dl>${b.d.slice(k,k+3).map(([x,y])=>`<dt>${x}</dt><dd>${y}</dd>`).join('')}</dl>`).join('');
const bg=kiy?0xa9cfe0:b.bg;sc.background.set(bg);yer.material.color.set(kiy?0x8fbf62:b.yer);gu.color.set(!kiy&&sec===1?0xffe2c0:0xfff8ec);
K.forEach((q,i)=>{q.k.visible=kiy||i===sec;q.m.visible=!kiy;q.k.position.x=kiy?KX[i]:0;q.k.position.z=kiy&&i===3?-4:0;q.y(yara)});ins.visible=kiy;ins.position.set(-4.65,0,.4);arena.visible=!!sv;arena.scale.setScalar(b.ol);y4.alev.visible=!sv;
const r=kiy?16:b.ol*(sv?4.2:3.2);gu.position.set(-r*1.1,r*2,r*1.3).add(V(kiy?3:0,0,0));gu.target.position.set(kiy?3:0,0,0);Object.assign(gu.shadow.camera,{left:-r,right:r,top:r,bottom:-r,far:r*6});gu.shadow.camera.updateProjectionMatrix();gu.shadow.normalBias=.02*(kiy?2:b.ol);
$('#boylar').innerHTML=kiy?BOS.map(x=>`<span class="boy">${x.ad}</span>`).join(''):'';dugme()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const i=b.id;
if(i==='izle'){if(sv?.bitti&&!sv.kayip)sec=(sec+1)%4;const k=sec;dur();sec=k;savas(1);if(innerWidth<700)$('#st').scrollIntoView({block:'start'});return}
if(i==='vur')return void elle('v');if(i==='yan')return void elle('y');if(i==='son')return void elle('son');if(i==='yetmez')return void yetmez();
dur();if(b.dataset.s){sec=+b.dataset.s;kiy=false;lafi=0;yaw=YW();yara=0}else if(b.dataset.y)yara=+b.dataset.y;else if(i==='laf'){kiy=false;lafi++}else if(i==='boy'){kiy=!kiy;yaw=kiy?0:YW()}yaz()});
let px=null;cv.onpointerdown=e=>{px=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(px===null)return;yaw-=(e.clientX-px)*.01;if(sv)yaw=Math.max(-.6,Math.min(.6,yaw));px=e.clientX};cv.onpointerup=cv.onpointercancel=()=>px=null;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;let W=0,H=0,son=0,yk=0,uz=0;
function frame(n){requestAnimationFrame(frame);const dt=Math.min(120,n-son);son=n;const w=cv.clientWidth,h=cv.clientHeight;if(!w||document.hidden)return;if(w!==W||h!==H){W=w;H=h;rr.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
isle(dt);const b=BOS[sec],s=RM&&!sv?0:n/1000;K.forEach((q,i)=>q.k.visible&&q.can(s,sv&&i===sec?sv.sal:0,sv&&i===sec?sv.uy:0));const ya=Math.max(1,1.05/cam.aspect);
if(sv){const g=K[sec].g,[ux,uy,uzz,ur]=sv.uc;g.rotation.order='YXZ';g.position.set(b.bx-sv.it+ux-(sec===1||sec===0?sv.giz*2.6:sec===2?sv.giz*3.5:0),sv.zip+uy,uzz);g.rotation.set(-sv.yat-sv.dus+ur,b.don,0);g.scale.setScalar(1+sv.bol);
EKIP.forEach((w,i)=>{if(!w.is)BEKLE(w,i,s);else if(w.is===2){const[x,z]=w.ev,k=Math.abs(Math.sin(s*4+i));poz(w,{x,z,y:k*.22,don:.25-i*.1,a1:-2.9,a2:-2.9+Math.sin(s*9+i)*.25,b1:-.15*k,b2:.15*k})}});
CETE?.forEach((o,i)=>{if(o.hz){o.position.y=Math.abs(Math.sin(s*3.4+i*1.1))*.05;o.rotation.z=Math.sin(s*2.2+i)*.04}})}
if(kiy){const k=Math.max(1,1.75/cam.aspect);pv.set(3.2+Math.sin(yaw)*27*k,4.5*k,Math.cos(yaw)*27*k);lv.set(3.2,3.3,0)}
else if(sv){const o=b.ol,k=Math.min(1,dt/420);yk+=((sv.yak&&sec!==1?1:0)-yk)*k;uz+=((sv.uzak?1:0)-uz)*k;const d=(8.3-yk*.7+uz*.9)*Math.max(1,1.33/cam.aspect)*o*(sec===3?1.02:1);pv.set((.25+Math.sin(yaw+.06)*d/o)*o,(1.75+(d/o-7)*.16)*o,Math.cos(yaw+.06)*d);lv.set((.45-uz*.45)*o,(sec===3?1.3:1.12)*o,0)}
else{const o=b.ol,d=(sec>1?6.6:5.6)*ya*o;pv.set(Math.sin(yaw+.28)*d,1.55*o*(1+(ya-1)*.4),Math.cos(yaw+.28)*d);lv.set(0,(ya>1?1.5:1.3)*o,0)}
if(!sv&&!kiy)K[sec].m.visible=Math.cos(yaw+.28)>.35;cam.position.copy(pv);cam.lookAt(lv);rr.render(sc,cam);
const iz=(x,y,z)=>{const v=V(x,y,z).project(cam);return[(v.x+1)/2*w,(1-v.y)/2*h]};
if(!kiy){const el=$('#bal'),B=K[sec].bal,o=b.ol,[x,y]=sv?.kim?iz(o*(EKIP[0].g.position.x+.05),o*(b.wh*1.03+.12),o*EKIP[0].g.position.z):sv?iz(o*(b.bx+[.55,.5,.75,.95][sec]),o*[2.05,2.3,2.15,2.35][sec],0):iz(o*(.25+B[0]),o*B[1],0),bw=el.offsetWidth,bh=el.offsetHeight;el.style.transform=`translate(${Math.max(12,Math.min(w-bw-12,x))}px,${Math.max(sv?12:86,Math.min(h*.5,y-bh))}px)`;
if(sv)sv.say=sv.say.filter(q=>{q.t+=dt/900;if(q.t>=1){q.e.remove();return false}const[a,c]=iz(q.x*o,(q.y+q.t*.45)*o,q.z*o);q.e.style.transform=`translate(${a-q.e.offsetWidth/2}px,${c-20}px)`;q.e.style.opacity=Math.min(1,(1-q.t)*3);return true})}
else document.querySelectorAll('.boy').forEach((el,i)=>{const[x,y]=iz(KX[i],-.15,i===3?-3:1);el.style.transform=`translate(${Math.max(4,Math.min(w-el.offsetWidth-4,x-el.offsetWidth/2))}px,${y+(i%2?26:0)}px)`})}
if(window.__git)window.__z=()=>({sv,isler});
yaz();requestAnimationFrame(frame);
