/* ---- 1 Diva ---- */
const dudak=(o,c=0xd81f5a)=>ic(o,()=>{const D=M(c);for(const s of[-1,1]){top(.062,D,s*.04,.022,0,[1.15,.72,.8]);top(.03,D,s*.088,.004,-.012,[1.3,.7,.8])}top(.085,D,0,-.032,.004,[1.05,.62,.8]);top(.02,M(0xffc4d6),-.03,-.03,.066,[1.6,.6,.5],{cz:1});kut(.13,.008,.02,F(0x7a0f30),0,.0,.052,{cz:1})});
const kirpik=g=>ic(g,()=>{for(let i=0;i<6;i++){const a=-.75+i*.3;kuy([V(Math.sin(a)*.052,.015,.0),V(Math.sin(a)*.085,.065,.05),V(Math.sin(a)*.125,.125,.055)],.011,.004,F(0x17161c),7,{cz:1})}kuy([V(-.062,-.005,-.01),V(0,.025,.012),V(.062,-.005,-.01)],.011,.011,F(0x17161c),8,{cz:1})});
function diva(){const T=M(0xf0bd95),T2=M(0xdd9f78),E=M(0x12948c),E2=M(0x0d706b),K=M(0xfbf1dd),A=M(0xffcf4a),H=M(0x7a2b33),H2=M(0xb5525a),N=M(0xd81f5a),y={};
/* stilettolar */
for(const s of[-1,1]){kem(V(s*.17,.17,.02),V(s*.17,.07,.3),.06,.05,T);top(.075,N,s*.17,.055,.33,[.85,.6,1.3]);top(.07,N,s*.17,.15,.03,[.85,.8,1.1]);kem(V(s*.17,.14,-.03),V(s*.17,0,-.05),.02,.012,N)}
const lt=(l,m,sc,o)=>ek(new t.LatheGeometry(l.map(([a,b])=>new t.Vector2(a,b)),36).scale(...sc),m,0,0,0,o);
/* balik elbise */
lt([[.001,.16],[.43,.1],[.45,.13],[.33,.34],[.285,.5],[.35,.72],[.455,.95],[.43,1.08],[.335,1.22],[.35,1.34],[.4,1.46],[.34,1.57],[.001,1.58]],E,[1,1,.88]);sil(.338,.34,.06,A,0,1.215,0);top(.05,A,0,1.215,.3,[1.3,1,.5]);
for(const s of[-1,1])top(.19,E,s*.155,1.47,.17,[1,.9,.9]);lt([[.33,1.5],[.3,1.6],[.2,1.69],[.1,1.74],[.001,1.75]],T,[1.05,1,.82]);
/* pullar */let sd=11;const rn=()=>(sd=sd*16807%2147483647)/2147483647;const RR=h=>h<.5?.285+(.5-h)*.3:h<.95?.285+(h-.5)*.38:.455-(h-.95)*.42;for(let i=0;i<70;i++){const a=rn()*6.28,h=.25+rn()*.9,q=RR(h)+.008;top(.011,F(i%3?0x8ff0df:0xfff2b8),Math.sin(a)*q,h,Math.cos(a)*q*.88)}
/* inci */for(let i=0;i<17;i++){const a=-1.9+i*.2375;top(.027,M(0xfffaf0),Math.sin(a)*.185,1.655-Math.cos(a)*.055,Math.cos(a)*.16+.02)}
/* kurk */
y.kurk=grp();ic(y.kurk,()=>{const c=new t.CatmullRomCurve3([V(-.5,1.12,.26),V(-.5,1.42,.14),V(-.32,1.56,-.16),V(0,1.6,-.27),V(.32,1.56,-.16),V(.5,1.42,.14),V(.5,1.12,.26)]);for(let i=0;i<23;i++){const q=c.getPointAt(i/22);top(.1+rn()*.035,K,q.x,q.y,q.z,[1,.95,1])}});
y.kurk2=grp();ic(y.kurk2,()=>{for(const[x,h,z]of[[.5,1.42,.14],[.44,1.5,-.02],[.3,1.56,-.17],[.52,1.28,.2],[.5,1.14,.26],[.53,1.0,.27]])top(.1+rn()*.035,K,x,h,z);for(const[x,h]of[[-.4,.06],[-.58,.07],[-.5,.05]])top(.09,K,x,h,.45)});
/* sol el: telefon, hep selfi */
kol([V(.37,1.5,0),V(.62,1.24,.08),V(.56,1.55,.38)],.082,T);top(.082,T,.555,1.57,.41);const tl=grp(.53,1.7,.47);tl.rotation.set(-.15,-.5,.1);ic(tl,()=>{kut(.13,.25,.025,M(0xf7a8c4),0,0,0);kut(.11,.22,.01,F(0x22232a),0,0,-.016);sil(.018,.018,.012,F(0x22232a),.035,.08,.016,{r:[1.57,0,0]})});for(let i=0;i<4;i++)kon(.014,.07,N,.5+i*.03,1.62+i*.015,.45,{r:[.2,0,.2]});
/* sag kol: canta */
const sag=grp(-.37,1.5,0);ic(sag,()=>{kol([V(0,0,0),V(-.2,-.28,.06),V(-.03,-.26,.38)],.082,T);top(.08,T,-.02,-.255,.42);for(let i=0;i<4;i++)kon(.014,.075,N,-.05+i*.028,-.25+i*.01,.5,{r:[1.45,0,0]});y.cnt=grp(-.13,-.3,.22);ic(y.cnt,()=>{ek(new t.TorusGeometry(.11,.016,8,22),A,0,-.06,0,{r:[0,1.57,0]});kut(.17,.25,.36,N,0,-.29,0);kut(.18,.1,.37,M(0xa8154a),0,-.2,0);top(.035,A,-.095,-.25,0,[.5,1,1])})});
const bas=y.bas=grp(0,1.72,.01);ic(bas,()=>{kem(V(0,-.06,-.01),V(0,.14,0),.105,.1,T);top(.235,T,0,.29,0,[.95,1.05,.95]);top(.18,T,0,.18,.05,[1.08,.75,.95]);for(const s of[-1,1])top(.05,M(0xf0907f),s*.14,.2,.17,[1,.7,.5],{cz:1});kuy([V(0,.33,.215),V(0,.275,.243),V(0,.25,.247)],.016,.022,T,8);
const d=grp(0,.135,.215);dudak(d);y.dd=d;top(.021,F(0x1d0f0b),-.125,.185,.19);
for(const s of[-1,1]){kuy([V(s*.045,.395,.215),V(s*.1,.44,.2),V(s*.165,.405,.15)],.012,.007,M(0x3a2418),10,{cz:1});
/* far */top(.068,M(0x8f5fd0),s*.095,.335,.175,[1.1,.85,.62],{cz:1});goz(s*.095,.318,.185,.055,0xffffff,0,0,.55);ek(new t.SphereGeometry(.06,18,10,0,6.3,0,1.25),M(0x8f5fd0),s*.095,.322,.185,{r:[.42,0,0]});ek(new t.TorusGeometry(.075,.012,8,24),A,s*.25,.1,.02,{r:[0,.5*s,0]})}
y.kl=grp(.095,.352,.222);y.kl.rotation.y=.28;kirpik(y.kl);y.kr=grp(-.095,.352,.222);y.kr.rotation.y=-.28;kirpik(y.kr);
/* akan rimel */y.rim=grp();ic(y.rim,()=>{for(const s of[-1,1])for(const q of[0,1])kuy([V(s*(.08+q*.035),.27,.222-q*.012),V(s*(.085+q*.04),.22,.222-q*.012),V(s*(.08+q*.045),.165-q*.02,.205)],.009,.004,F(0x2c2a33),8,{cz:1})});
/* fonlu sac */
const buk=(s,p,r)=>kuy(p.map(([a,b,c])=>V(s*a,b,c)),r,r*.55,H,14);top(.27,H,0,.44,-.07,[1.08,.82,1]);top(.16,H,-.1,.6,.02,[1.1,.85,1]);top(.17,H,.08,.62,-.03,[1.1,.9,1]);top(.1,H,-.15,.47,.14,[1,.8,.9]);top(.11,H,.11,.5,.14,[1.25,.7,.8]);top(.27,H,0,.2,-.16,[1.05,1.1,.7]);
y.fon=grp();ic(y.fon,()=>{for(const s of[-1,1]){buk(s,[[.2,.48,.05],[.3,.28,.03],[.27,.06,.06],[.36,-.14,.1]],.1);buk(s,[[.16,.4,-.14],[.31,.15,-.14],[.27,-.1,-.13],[.34,-.28,-.1]],.11)}for(const[a,b,c,d]of[[-.16,.66,.12,.5],[.04,.71,.1,0],[.2,.62,.09,-.6]])ek(new t.TorusGeometry(.09,.012,6,16,2.2),H2,a,b-.05,c,{r:[-.5,0,d],cz:1})});
y.dag=grp();ic(y.dag,()=>{for(let i=0;i<15;i++){const a=i*.42;kon(.045,.34+i%3*.08,H,Math.cos(a)*.25,.42+Math.sin(a)*.2+.05,-.08+(i%2)*.08,{r:[.1,0,a-1.57]})}});
/* tac */ek(new t.TorusGeometry(.15,.016,8,26,3.1),A,0,.655,.05,{r:[-.95,0,0]});for(let i=-1;i<2;i++)kon(.03,.12-Math.abs(i)*.03,A,i*.08,.75-Math.abs(i)*.02,.115)});
return{y:l=>{y.rim.visible=l>0;y.kr.rotation.z=l===1?-.7:0;y.kr.position.y=l===1?.325:.352;y.kr.visible=l<2;y.fon.visible=l<2;y.dag.visible=l>1;y.kurk.visible=l<2;y.kurk2.visible=l>1},kl:y.kl,bas,can:(n,a=0,e=0)=>{bas.rotation.z=.05+Math.sin(n*.9)*.05;bas.rotation.y=Math.sin(n*.6)*.14;bas.rotation.x=-.07+Math.sin(n*.9+1)*.02;const k=Math.max(0,Math.sin(n*1.7)-.93)*9+e*Math.max(0,Math.sin(n*26));y.kl.rotation.x=y.kr.rotation.x=k*.9;y.dd.scale.setScalar(1+a*.35);sag.rotation.x=-.03+Math.sin(n*1.2)*.04-a*.9;y.cnt.rotation.z=Math.sin(n*1.9)*.14},bal:[.15,2.55]}}
