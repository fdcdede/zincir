let ARB=null,MASA=null,YERD=null;
/* ---- 3 Basik Abi ---- */
/* kafa ayri: hem kendisinde hem direksiyonda kullanilir */
function basikKafa(y){const T=M(0xd9a273),T2=M(0xb98254),S=M(0x17161c),S2=M(0x4a4a5c),C=M(0x15161b);
kem(V(0,-.1,-.02),V(0,.14,.01),.088,.084,T);ek(new t.LatheGeometry([[.001,0],[.085,.02],[.14,.11],[.172,.24],[.178,.36],[.15,.46],[.001,.5]].map(([a,b])=>new t.Vector2(a,b)),28).scale(.95,1,1.08),T,0,0,0);
for(const s of[-1,1]){top(.045,T,s*.172,.25,-.01,[.45,1.2,.8]);top(.014,M(0xffd24a),s*.19,.19,.005)}
/* ince cene sakali */
kuy([V(-.168,.2,.03),V(-.12,.075,.1),V(0,.03,.155),V(.12,.075,.1),V(.168,.2,.03)],.017,.017,S,24,{cz:1});
kon(.045,.17,T,0,.23,.2,{r:[-.25,0,0]});top(.035,T,0,.185,.215,[1.2,.8,.9]);
kuy([V(-.065,.125,.168),V(-.01,.105,.178),V(.075,.14,.155)],.013,.011,M(0x8a3f35),14,{cz:1});
for(const s of[-1,1])kut(.1,.024,.04,S,s*.075,.34,.175,{r:[0,s*.3,s*.22]});kut(.014,.03,.045,T,.1,.345,.18,{cz:1});
/* jole: yapisik, arkaya taranmis */
y.jol=grp();ic(y.jol,()=>{top(.19,S,0,.41,-.035,[1,.66,1.15]);for(let i=-3;i<4;i++)kuy([V(i*.045,.455,.13),V(i*.048,.545-Math.abs(i)*.014,.02),V(i*.044,.5-Math.abs(i)*.012,-.15)],.022,.014,i%2?S2:S,12,{cz:1});top(.07,S,0,.31,-.19,[1.5,1,.7])});
y.dag=grp();ic(y.dag,()=>{top(.185,S,0,.4,-.035,[1,.6,1.1]);for(let i=0;i<9;i++){const a=i*.7;kon(.035,.2+i%3*.05,S,Math.cos(a)*.1,.53,Math.sin(a)*.1-.03,{r:[Math.sin(a)*.6,0,-Math.cos(a)*.6]})}});
y.goz=grp();ic(y.goz,()=>{for(const s of[-1,1])goz(s*.075,.275,.135,.042,0xffffff,0,0,.5)});
y.gm=grp();ic(y.gm,()=>{goz(-.075,.275,.135,.042,0xffffff,0,0,.5);top(.062,M(0x7a4f86),.075,.27,.13,[1,.9,.7]);kut(.08,.013,.02,F(0x26221f),.075,.265,.178)});
y.glk=grp();ic(y.glk,()=>{for(const s of[-1,1]){kut(.13,.085,.03,C,s*.075,.28,.172,{r:[0,s*.25,0]});kem(V(s*.14,.3,.15),V(s*.18,.28,-.01),.01,.01,C,{cz:1});kut(.04,.02,.032,M(0x8f6fe0),s*.06,.3,.175,{r:[0,s*.25,0],cz:1})}kut(.05,.016,.02,C,0,.305,.19,{cz:1})});
y.glk2=grp();ic(y.glk2,()=>{kut(.13,.085,.03,C,-.075,.28,.172,{r:[0,-.25,0]});ek(new t.TorusGeometry(.05,.01,6,18),C,.08,.27,.18,{r:[0,.25,0],cz:1});kut(.05,.016,.02,C,0,.305,.19,{cz:1})});y.glk2.rotation.z=.14;
const d=l=>{y.jol.visible=l<2;y.dag.visible=l>1;y.goz.visible=l<1;y.gm.visible=l>0;y.glk.visible=l<1;y.glk2.visible=l===1};d(0);return d}
function basik(){const T=M(0xd9a273),G=M(0xd84a86),G2=M(0xa9326a),P=M(0x23242c),y={};
for(const s of[-1,1]){kol([V(s*.1,.92,0),V(s*.15,.5,.05),V(s*.16,.12,0)],.072,P);kon(.075,.42,M(0xc07a34),s*.17,.06,.2,{r:[1.57,0,0],sc:[1,1,.75]});top(.075,M(0xc07a34),s*.165,.065,0,[1,.75,1]);kut(.07,.05,.08,M(0x3a2413),s*.165,.025,-.05,{cz:1})}
sil(.165,.15,.1,P,0,.93,0);kut(.07,.05,.03,M(0xffd24a),0,.95,.15);
/* dar gomlek, acik yaka */
ek(new t.LatheGeometry([[.001,.93],[.165,.94],[.175,1.08],[.225,1.3],[.235,1.42],[.16,1.52],[.001,1.54]].map(([a,b])=>new t.Vector2(a,b)),28).scale(1.1,1,.78),G,0,0,0);
{const sh=new t.Shape();sh.moveTo(-.085,0);sh.lineTo(.085,0);sh.lineTo(0,-.3);ek(new t.ExtrudeGeometry(sh,{depth:.02,bevelEnabled:false}),T,0,1.515,.132,{r:[-.17,0,0],cz:1})}
for(const s of[-1,1])kut(.13,.075,.03,G2,s*.095,1.515,.13,{r:[-.3,0,s*-.75]});kuy([V(-.1,1.5,.13),V(-.05,1.38,.185),V(0,1.35,.195),V(.05,1.38,.185),V(.1,1.5,.13)],.014,.014,M(0xffd24a),20);top(.03,M(0xffd24a),0,1.325,.2,[1,1.2,.5]);
for(const h of[1.12,1.03])top(.013,M(0xffffff),0,h,.145,[1,1,.6],{cz:1});
/* sol el belde */
kol([V(.22,1.42,0),V(.47,1.2,-.05),V(.2,1.0,.05)],.07,G);top(.065,T,.2,.99,.07);
const sag=grp(-.22,1.42,0);ic(sag,()=>{kol([V(0,0,0),V(-.13,-.26,.04),V(-.1,-.24,.33)],.07,G);top(.065,T,-.1,-.235,.38);y.an=grp(-.1,-.24,.41);ic(y.an,()=>{ek(new t.TorusGeometry(.05,.01,8,20),M(0xc9ccd6),0,-.05,0);kut(.05,.09,.025,M(0x26282d),.01,-.15,0);kut(.022,.11,.012,M(0xc9ccd6),-.035,-.15,.01,{r:[0,0,-.3]})})});
y.yrt=grp();ic(y.yrt,()=>{kut(.1,.16,.02,T,.1,1.2,.155,{r:[0,.3,.4],cz:1});kut(.07,.1,.02,T,-.13,1.08,.125,{r:[0,-.3,-.3],cz:1})});
const bas=grp(0,1.55,.01);let dk;ic(bas,()=>{dk=basikKafa({})});
return{y:l=>{dk(l);y.yrt.visible=l>1},can:(n,a=0)=>{bas.rotation.y=Math.sin(n*.7)*.12;bas.rotation.x=Math.sin(n*5)*.03*(1+a*3);bas.position.y=1.55+Math.abs(Math.sin(n*5))*.012*(1+a*3);sag.rotation.x=-.1-a*1.3+Math.sin(n*2)*.05;y.an.rotation.x=n*7},bal:[.1,2.35]}}
/* ---- basik araba: uzun burun, yere yapisik, burnu +x ---- */
const ARC=0x7a3fd0;function araba(){const g=new t.Group(),B=M(ARC),C=M(0x1a1b21),K=M(0xd6d9e0),tek=[];let sr;ic(g,()=>{
const pr=(p,w,m,z=0,o)=>{const sh=new t.Shape();p.forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));return ek(new t.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false}),m,0,0,z-w/2,o)};
pr([[-1.28,.1],[1.3,.1],[1.34,.26],[1.28,.4],[.52,.5],[-.95,.52],[-1.3,.5],[-1.34,.3]],1.02,B);
pr([[.3,.84],[-.55,.86],[-.5,.91],[.24,.89]],.9,B);for(const z of[-.43,.43]){kem(V(.58,.48,z),V(.28,.86,z),.028,.028,B);kem(V(-.9,.5,z),V(-.53,.87,z),.032,.032,B);kem(V(-.14,.5,z),V(-.14,.87,z),.026,.026,B)}
kut(1.35,.04,.86,C,-.16,.5,0,{cz:1});for(const[x,z]of[[.02,.2],[.02,-.2],[-.55,0]])kut(.1,.3,x<-.1?.75:.3,M(0xc9304a),x-.08,.64,z,{r:[0,0,.15]});ek(new t.TorusGeometry(.085,.016,8,20),C,.3,.62,.2,{r:[0,1.3,0]});
/* spoyler */kut(.26,.035,1.06,C,-1.24,.74,0,{r:[0,0,.1]});for(const z of[-.38,.38])kem(V(-1.2,.5,z),V(-1.24,.73,z),.02,.02,C);
for(const z of[-.36,.36]){top(.07,F(0xfff3c4),1.29,.34,z,[.5,.7,1.5]);kut(.03,.06,.2,F(0xff3b3b),-1.335,.4,z)}kut(.03,.07,.34,C,1.33,.2,0,{cz:1});kut(1.9,.05,.03,M(0xffffff),-.05,.36,.515,{cz:1});
for(const z of[-.2,.2])sil(.05,.05,.16,K,-1.38,.15,z,{r:[0,0,1.57]});
for(const[x,z]of[[.85,.47],[.85,-.47],[-.85,.47],[-.85,-.47]]){const w=grp(x,.19,z);ic(w,()=>{sil(.19,.19,.15,C,0,0,0,{r:[1.57,0,0],n:26});sil(.12,.12,.16,K,0,0,0,{r:[1.57,0,0],n:20});for(let i=0;i<5;i++)kut(.03,.1,.165,M(0x6f43c0),Math.cos(i*1.257)*.06,Math.sin(i*1.257)*.06,0,{r:[0,0,i*1.257+1.57],cz:1})});tek.push(w)}
const n=new t.Mesh(new t.PlaneGeometry(2.9,1.5),new t.MeshBasicMaterial({color:0x38e0ff,transparent:true,opacity:.42,depthWrite:false}));n.rotation.x=-1.5708;n.position.y=.014;g.add(n);g.neon=n;
sr=grp(.0,.44,.2);ic(sr,()=>{top(.17,M(0xd84a86),0,-.02,0,[.8,.9,1.05]);const k=grp(0,.1,0);k.rotation.y=1.25;k.scale.setScalar(.86);ic(k,()=>basikKafa({}));g.kafa=k;kol([V(.05,.05,.08),V(.2,.02,.1),V(.3,.14,.06)],.04,M(0xd84a86))});sr.visible=false});g.tek=tek;g.sr=sr;return g}
/* ---- 4 Okey Dayi ---- */
const TR=['#d8301f','#26282d','#2460c0','#d79a12'],TST={};function tasYuz(n,c){return TST[n+'|'+c]??=(()=>{const k=document.createElement('canvas');k.width=96;k.height=136;const x=k.getContext('2d');x.fillStyle='#fbf3dc';x.fillRect(0,0,96,136);x.fillStyle=x.strokeStyle=TR[c];x.font='700 84px "Saira Condensed","Arial Narrow",sans-serif';x.textAlign='center';x.fillText(n,48,82);x.lineWidth=7;x.beginPath();x.arc(48,110,11,0,7);x.stroke();const q=new t.CanvasTexture(k);q.encoding=t.sRGBEncoding;return new t.MeshBasicMaterial({map:q})})()}
const tas=(w,n,c,x=0,y=0,z=0,o={})=>{const g=grp(x,y,z,o.g||G);ic(g,()=>{kut(w,w*1.42,w*.28,M(0xf3e6c4),0,0,0,{cz:w<.14});for(const s of[1,-1]){const p=new t.Mesh(new t.PlaneGeometry(w*.9,w*1.3),tasYuz(n,c));p.position.z=s*w*.147;if(s<0)p.rotation.y=Math.PI;g.add(p)}});if(o.r)g.rotation.set(...o.r);return g};
function sandalye(x=0,z=0,d=0){const A=M(0x8a5430),g=grp(x,0,z);g.rotation.y=d;ic(g,()=>{kut(.66,.07,.6,A,0,.5,0);for(const[a,b]of[[-.27,-.24],[.27,-.24],[-.27,.24],[.27,.24]])kem(V(a,.48,b),V(a*1.1,0,b*1.1),.035,.03,A);for(const a of[-.27,.27])kem(V(a,.5,-.26),V(a*1.02,1.15,-.36),.035,.03,A);for(const h of[.78,1.02])kut(.56,.1,.04,A,0,h,-.33,{r:[-.13,0,0]})});return g}
function okey(){const T=M(0xe3ab80),T2=M(0xc98a62),B=M(0xa8a39c),S=M(0xf1ead9),V1=M(0x5a4632),V2=M(0x3f3022),P=M(0x474b57),y={};
y.snd=sandalye();y.otur=grp();y.ayak=grp();const ayk=(a,x,z)=>{top(.12,M(0x2a2320),x,.08,z+.09,[.85,.65,1.55])};
ic(y.otur,()=>{for(const s of[-1,1]){kol([V(s*.17,.64,.02),V(s*.27,.62,.42),V(s*.25,.13,.46)],.125,P);ayk(0,s*.25,.46)}});
ic(y.ayak,()=>{for(const s of[-1,1]){kol([V(s*.17,1.0,.02),V(s*.24,.55,.1),V(s*.25,.13,.06)],.125,P);ayk(0,s*.25,.06)}});
const ust=grp();ic(ust,()=>{const lt=(l,m,sc,o)=>ek(new t.LatheGeometry(l.map(([a,b])=>new t.Vector2(a,b)),30).scale(...sc),m,0,0,0,o);
top(.33,P,0,.64,0,[1.1,.55,.95]);lt([[.001,.55],[.3,.58],[.42,.74],[.43,.9],[.36,1.1],[.31,1.26],[.18,1.36],[.001,1.38]],S,[1.02,1,.95]);
/* yelek: onu acik */ek(new t.LatheGeometry([[.33,.6],[.437,.74],[.447,.9],[.378,1.1],[.325,1.25],[.2,1.35]].map(([a,b])=>new t.Vector2(a,b)),30,.42,5.44).scale(1.02,1,.95),V1,0,0,0);for(const s of[-1,1]){kut(.13,.09,.02,V2,s*.28,.78,.325,{r:[0,s*.75,0],cz:1})}
for(const h of[.78,.92,1.06])top(.016,M(0xb9ae98),0,h,h<1?.408:.35,[1,1,.6],{cz:1});kuy([V(.14,.9,.4),V(.06,.83,.43),V(-.1,.88,.415)],.01,.01,M(0xffd24a),12,{cz:1});
/* sol kol istakayi tutar */
kol([V(.3,1.2,0),V(.53,.95,.1),V(.36,.86,.45)],.095,S);top(.095,T,.35,.86,.5);
const ista=(w,n,x=0)=>{kut(w,.07,.17,M(0x9a5a2c),x,0,0);kut(w,.14,.03,M(0x7a431e),x,.05,.075);n.forEach(i=>tas(.09,[7,8,9,3,3,12][i],[0,0,0,1,2,3][i],-.28+i*.11,.1,-.01,{r:[-.2,Math.PI,0]}))};
y.i0=grp(.12,.9,.58);y.i0.rotation.y=.15;ic(y.i0,()=>ista(.72,[0,1,2,3,4,5]));y.i1=grp(.12,.89,.58);y.i1.rotation.set(0,.15,.24);ic(y.i1,()=>{ista(.72,[3,5]);tas(.09,9,0,-.24,.05,.02,{r:[-1.2,Math.PI,.5]})});
/* kirik istaka: yarisi elinde, yarisi sarkik */y.i2=grp(.12,.89,.58);y.i2.rotation.set(0,.15,.1);ic(y.i2,()=>{ista(.34,[],.19);const g=grp(0,-.02,0);g.rotation.z=.95;ic(g,()=>ista(.32,[],-.17));for(const q of[-.03,.03])kon(.02,.09,M(0xd9a05a),.01,q,.02,{r:[0,0,1.57],cz:1})});
y.leke=grp();ic(y.leke,()=>{const c=M(0xa8541f);for(const[x,h,z,q]of[[-.1,1.0,.375,.085],[-.17,.9,.385,.07],[-.04,.9,.418,.055],[-.12,.78,.405,.05]])top(q,c,x,h,z,[1,1.1,.22],{cz:1})});y.dugme=grp();ic(y.dugme,()=>{top(.07,T,.02,.8,.405,[1.3,.9,.35],{cz:1})});
y.sag=grp(-.3,1.2,0);ic(y.sag,()=>{kol([V(0,0,0),V(-.2,-.26,.06),V(-.06,-.3,.4)],.095,S);top(.095,T,-.05,-.3,.45);tas(.1,1,0,-.03,-.22,.5,{r:[.2,.3,0]})});
y.bas=grp(0,1.36,.03);ic(y.bas,()=>{kem(V(0,-.06,-.02),V(0,.1,0),.14,.14,T);top(.24,T,0,.22,0,[1,1.02,1]);top(.2,T,0,.1,.05,[1.18,.75,1]);top(.13,T2,0,.03,.1,[1.1,.55,.9],{cz:1});top(.085,T2,0,.2,.245,[1.1,.95,1]);
for(const s of[-1,1]){top(.06,T,s*.24,.2,-.01,[.5,1.25,.9]);kut(.14,.05,.06,B,s*.1,.335,.205,{r:[0,s*.35,s*.12]});top(.1,B,s*.2,.24,-.07,[.45,1.1,.9]);
}/* koca biyik */y.b1=grp();ic(y.b1,()=>{for(const s of[-1,1])kuy([V(s*.01,.135,.27),V(s*.09,.115,.265),V(s*.17,.085,.21)],.052,.018,B,12)});y.b2=grp();ic(y.b2,()=>{kuy([V(-.01,.135,.27),V(-.09,.16,.265),V(-.2,.23,.2)],.052,.014,B,12);kuy([V(.01,.135,.27),V(.08,.09,.265),V(.13,.01,.22)],.052,.014,B,12);for(const[a,b]of[[-.1,.2],[-.05,.07],[.06,.17]])kuy([V(a,.13,.28),V(a*1.2,b,.33)],.014,.004,B,5,{cz:1})});
y.g1=grp();ic(y.g1,()=>{for(const s of[-1,1]){goz(s*.095,.265,.185,.05,0xffffff,0,-.1,.5);ek(new t.SphereGeometry(.055,18,10,0,6.3,0,1.35),T,s*.095,.268,.185,{r:[.4,0,0]})}});
y.g2=grp();ic(y.g2,()=>{goz(-.095,.265,.185,.05,0xffffff,0,0,.5);top(.075,M(0x7a4f86),.095,.262,.18,[1,.9,.7]);kut(.1,.015,.02,F(0x26221f),.095,.255,.235)});
const kas=()=>{const c=M(0x6d6f78);top(.27,c,0,.39,-.02,[1.06,.42,1.12]);top(.17,M(0x55575f),0,.335,.2,[1.15,.16,.95]);top(.03,c,0,.505,-.02,[1,.6,1])};y.k1=grp();ic(y.k1,kas);y.k2=grp(.06,.03,-.02);y.k2.rotation.z=-.28;ic(y.k2,kas);y.kel=grp();ic(y.kel,()=>{for(let i=-1;i<2;i++)kuy([V(i*.03-.1,.43,.05),V(i*.03,.475,.03),V(i*.03+.1,.43,.02)],.006,.006,B,8,{cz:1});top(.04,M(0xfff1dc),.07,.42,.11,[1.3,.5,1],{cz:1})})})});
return{snd:y.snd,y:l=>{y.g1.visible=l<1;y.g2.visible=l>0;y.k1.visible=l<1;y.k2.visible=l===1;y.kel.visible=l>1;y.i0.visible=l<1;y.i1.visible=l===1;y.i2.visible=l>1;y.leke.visible=l>0;y.dugme.visible=l>1;y.b1.visible=l<2;y.b2.visible=l>1;if(YERD){YERD.a.visible=l>0;YERD.b.visible=l>1;MASA.cay.visible=l<1;MASA.dok.visible=l>0}},can:(n,a=0,e=0)=>{ust.position.set(0,e*.38,0);ust.scale.setScalar(1+e*.06);y.otur.visible=e<.45;y.ayak.visible=e>=.45;if(e>=.45&&e<1)y.ayak.scale.y=.7+e*.3;else y.ayak.scale.y=1;y.snd.position.z=-e*.28;y.bas.rotation.y=Math.sin(n*.6)*.12;y.bas.rotation.x=.05+Math.sin(n*1.1)*.03;y.sag.rotation.x=-.05+Math.sin(n*1.6)*.05-a*1.9;ust.rotation.x=Math.sin(n*1.1)*.012},bal:[.1,1.95]}}
