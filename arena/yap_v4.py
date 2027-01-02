s=open('boss_v1.html',encoding='utf8').read()
def r(a,b):
    global s
    assert a in s,a[:100]; s=s.replace(a,b,1)
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
cut('<meta name="claude:search"','<link rel','<meta name="claude:search" content="Zincir oyununun dört bossu ve savaş demosu: Velet, Hırt, Taş Abi, Ejder Dayı. Karakterler 3D incelenir, savaş baştan sona izlenir. Boss karakter tasarımı, savaş animasyonu.">\n')
r('</style>','''#can{position:absolute;left:max(5vw,16px);right:max(5vw,16px);bottom:16px;max-width:620px;margin-inline:auto;background:#191a1c;color:#fff;border-radius:10px;padding:8px 12px 11px;font-weight:600;font-size:15px}#can div{height:16px;border-radius:5px;background:#43464c;overflow:hidden;margin-top:5px}#can i{display:block;height:100%;width:100%;background:#e2402e;transition:width .35s}#can.guc i{background:#a45be0;transition-duration:.9s}#can p{margin:0;display:flex;justify-content:space-between;gap:12px}
#ses{position:absolute;right:12px;top:16px;max-width:44vw;background:#26221f;color:#fff;border-radius:12px;padding:8px 12px;font-weight:600;font-size:15px;line-height:1.3}#ses small{display:block;font-weight:400;opacity:.8}
.hs{position:absolute;left:0;top:0;font:700 34px "Saira Condensed","Arial Narrow",sans-serif;color:#fff;-webkit-text-stroke:6px #26221f;paint-order:stroke fill;pointer-events:none}
button:disabled{opacity:.45;cursor:default}button.ana{background:#d8301f;color:#fff}[hidden]{display:none!important}</style>''')
r('<div id="boylar"></div></div>','<div id="boylar"></div><div id="ses" hidden></div><div id="can" hidden><p><span id="cad"></span><span id="cyz"></span></p><div><i id="cb"></i></div></div></div>')
cut('<div class="row"><button data-y="0">','<div class="info"','''<div class="row" id="sav"><button id="izle" class="ana">Savaşı izle</button><button id="vur">Vur</button><button id="yan">Yan görevle vur</button><button id="son">Son canına indir</button><button id="yetmez">Gücümüz yetmezse?</button></div><div class="row"><button data-y="0">Sapasağlam</button><button data-y="1">Canı yarı</button><button data-y="2">Son canı</button><button id="laf">Konuştur</button><button id="boy">Boylarını kıyasla</button></div></div>''')
cut("const BOS=[","/* ---- cizim ---- */",r'''const BOS=[
{ad:'Velet',hafta:'1. hafta',tip:'Goblin, 90 santim',bg:0xa9cfe0,yer:0x8fbf62,ol:.45,wh:1.65,bx:-1.2,don:.75,en:.34,bar:1.0,
laf:['Iıspı çıcıkları, bekleyin lan, Hırt abimi çağırıcam!','Topumu keseni ben de keserim!','Benim abim Hırt, tanıyo musunuz lan siz onu?','Acımadı ki, acımadı ki!','Sapanım var oğlum, kafanızı yararım!','Anneme demem, direkt Hırt abime derim!'],
gir:'Kim lan o? Burası benim arsam!',dir:'Topu bana atın! Kalede ben varım lan!',bit:'Hırt abiiii! Bunlar beni gol yaptı laaan!',
d:[['Kim?','Mahallenin en küçüğü, en gürültülüsü. Hırt\'ın kardeşi: kıvırcık saç ve yanaktaki ben aileden.'],['Nasıl savaşır?','Sapanla taş atar.'],['Nerede?','Boş arsa, tahta kale direği.'],['Yara izleri','Yarıda gözü morarır, alnına yara bandı yapışır. Sonda sapanı kırılır.'],['Final','Ekip onu kaleye şutlar. Gol.'],['Kişi başı can','140']]},
{ad:'Hırt',hafta:'2. hafta',tip:'Mahalle delikanlısı, 1 metre 85',bg:0xe8a86a,yer:0x74707a,ol:.9,wh:1.6,bx:-1.25,don:.95,en:.33,bar:1.15,
laf:['La gardaş hayırdır amınıyüm??','Siktir git laaağğnn','Ne baküyün laaağnn?','Uğlum vurmasana laaağn!!','Abime diyecem amınıza goyacak la, bekleyin laaa'],
gir:'La gardaş hayırdır amınıyüm??',dir:'Olum yetişin la, beni dövüyolar laaa!',bit:'Abime diyecem amınıza goyacak la...',
d:[['Kim?','Kıvırcık saç, koca burun, yanakta ben, şişme mont. Elinden tesbih düşmez.'],['Nasıl savaşır?','Tesbihi pervane gibi çevirir.'],['Nerede?','Akşamüstü sokak köşesi, kapalı kepenk, plastik tabure.'],['Yara izleri','Yarıda gözü morarır, burnuna bant yapışır. Sonda montu patlar, elyafı çıkar.'],['Final','Arkadaşlarını çağırır, can barı yeniden dolar. Ekibin gücü yetiyorsa hepsi tek dalışta uçar. Son gelen montunu çekip yırtar, Hırt atletle kalır.'],['Kişi başı can','175']]},
{ad:'Taş Abi',hafta:'3. hafta',tip:'Taş golem, 3 buçuk metre',bg:0xe9c98a,yer:0xb99a72,ol:1.75,wh:1.15,bx:-1.15,don:.55,en:.95,bar:1.1,
laf:['Bizim oğlanı siz mi ağlattınız lan?',['Abi çay var mı?','Var. Ama boğazında bırakırım, sen bilirsin.'],'Hadi vurun da eve gidelim lan.',['Abi kart geçiyo mu?','Kart geçmiyo. Kafa geçiyo, atayım mı?'],'Çayım soğudu amk, hesabı size yazdım.',['Abi kaçta kapatıyosun?','Sizi gömünce kapatıyom lan.']],
gir:'Bizim oğlanı siz mi ağlattınız lan?',dir:'Çayımı döktünüz. Şimdi sıçtınız.',bit:'İyi lan, kapattım dükkânı.',
d:[['Kim?','Hırt\'ın "abime diyecem" dediği abi. Taş bıyıklı, bezgin bir çaycı.'],['Nasıl savaşır?','Yere bir basar, dalga bütün ekibi zıplatır.'],['Nerede?','Taş ocağı.'],['Yara izleri','Yarıda gövdesi çatlar. Sonda bir omzu kopar, çayı dökülür.'],['Kendi şakası','Uzaktan biri sürekli müşteri gibi soru sorar, o da her seferinde tersler.'],['Kişi başı can','210']]},
{ad:'Ejder Dayı',hafta:'4. hafta',tip:'Ejderha, 9 metre',bg:0x5c1f2b,yer:0x3a2a30,ol:4.1,wh:.85,bx:-1.0,don:.5,en:.95,bar:1.2,
laf:['Üç yeğenimi dövdünüz. Şimdi sıçtınız.','Acele etmeyin lan, sırayla yakıyom.','Ben bağırmam. Mahalle susar.','Geğirsem eviniz yanar oğlum.','Çay demlenene kadar ömrünüz var.'],
gir:'Uyuyoduk lan şurda... Çay da sönmüş.',dir:'Çayı bırakın. Ayağa kalkıyom lan.',bit:'Helal lan. Çay benden.',
d:[['Kim?','Ailenin en büyüğü. Yanardağda uyuklar, herkes ondan korkar.'],['Savaş nasıl başlar?','Horlarken yakalarız. Uyanır, geğirir, alevi semaverin altını yakar.'],['Nasıl savaşır?','Üfler, bütün ekip kömür gibi kararır.'],['Yara izleri','Yarıda bir boynuzu kırılır. Sonda kanadı yırtılır.'],['Final','Başını yere koyar, çay ısmarlar. Ayın ekibi siz olursunuz.'],['Kişi başı can','280']]}];
''')
# velet: aile benzerligi
r("for(const[x,z,a]of[[0,.02,0],[-.12,-.02,.5],[.12,-.02,-.5]])kon(.07,.3,M(0x3c2a1c),x,1.0,z,{r:[-.2,0,a]});",
"for(const[x,q,z,R]of[[0,.97,.1,.14],[-.16,.94,.06,.12],[.16,.94,.06,.12],[-.08,1.03,-.04,.13],[.1,1.03,-.04,.13],[0,.93,.24,.1]])top(R,M(0x24232a),x,q,z);top(.032,F(0x191a1c),-.33,.36,.385);")
cut("/* ---- 2 Ergen ---- */","/* ---- 3 Normal ---- */",r'''/* ---- 2 Benli ---- */
function benli(){const T=M(0xe0b173),T2=M(0xc08f55),S=M(0x1f1f25),S2=M(0x4b4c58),J=M(0x343748),JP=M(0x9aa1bd),P=M(0x53617c),y={};
for(const s of[-1,1]){kol([V(s*.13,.92,0),V(s*.19,.5,.06),V(s*.2,.13,0)],.1,P);kem(V(s*.235,.88,.0),V(s*.29,.5,.06),.014,.014,M(0xf3f3ee),{cz:1});top(.14,M(0xf6f4ee),s*.21,.09,.1,[.78,.6,1.65]);kut(.2,.045,.44,M(0xd8402c),s*.21,.03,.1)}
/* sisme mont: ust uste bogumlar, her bogumda parlak serit */
y.mont=grp();ic(y.mont,()=>{const bog=[[.8,.3],[.92,.345],[1.05,.365],[1.18,.375],[1.31,.365],[1.43,.31]];for(const[h,R]of bog){top(R,J,0,h,0,[1.05,.3,.82]);const p=[];for(let i=0;i<7;i++){const a=-2.35+i*.17;p.push(V(Math.cos(a)*R*1.03,h+.035,-Math.sin(a)*R*.81))}kuy(p,.011,.011,JP,12,{cz:1})}
kem(V(0,.76,.27),V(0,1.44,.27),.016,.016,M(0xc9ccd6),{cz:1});kut(.035,.07,.02,M(0xc9ccd6),0,1.36,.3);
ek(new t.TorusGeometry(.19,.085,12,26),J,0,1.5,-.015,{r:[1.45,0,0]});top(.2,J,0,1.42,-.24,[1.1,.75,.7])});
y.atlet=grp();ic(y.atlet,()=>{const lt=(l,m,sc)=>ek(new t.LatheGeometry(l.map(([a,b])=>new t.Vector2(a,b)),26).scale(...sc),m);lt([[.001,.78],[.24,.79],[.265,.95],[.255,1.12],[.29,1.3],[.25,1.42],[.1,1.5],[.001,1.51]],T,[1.05,1,.72]);lt([[.001,.765],[.252,.775],[.28,.95],[.27,1.12],[.3,1.27],[.28,1.275],[.001,1.2]],M(0xfbfaf4),[1.06,1,.75]);for(const q of[-1,1])for(const z of[1,-1])kem(V(q*.15,1.25,z*.19),V(q*.14,1.45,z*.07),.03,.03,M(0xfbfaf4),{cz:1});
kol([V(.3,1.36,0),V(.45,1.1,-.02),V(.27,.93,.14)],.068,T);top(.1,T,.3,1.36,0)});
const kolu=(p,o)=>{const c=new t.CatmullRomCurve3(p);for(let i=0;i<7;i++){const q=c.getPointAt(i/6);top(.13-.004*i,J,q.x,q.y,q.z,[1,.92,1])}};
/* sol el cepte */
y.k2=grp();ic(y.k2,()=>kolu([V(.34,1.37,0),V(.54,1.12,-.02),V(.36,.92,.16)]));
/* sag kol: tesbih */
const sag=grp(-.34,1.37,0);ic(sag,()=>{y.k1=grp(0,0,0);ic(y.k1,()=>kolu([V(0,0,0),V(-.2,-.24,.04),V(-.14,-.3,.36)]));y.c1=grp(0,0,0);ic(y.c1,()=>{kol([V(.04,-.01,0),V(-.15,-.25,.03),V(-.13,-.27,.42)],.066,T);top(.1,T,.04,-.01,0)});top(.085,T,-.13,-.27,.47,[1,.9,1.1]);for(const k of[0,1,2])top(.034,T,-.17+k*.035,-.3,.545-.006*k,[1,1.1,1]);
y.tes=grp(-.13,-.3,.52);ic(y.tes,()=>{const B=M(0xe08a1e);for(let i=0;i<17;i++){const a=i/17*6.2832;top(.034,B,Math.sin(a)*.1,-.25+Math.cos(a)*.24,0)}sil(.022,.022,.09,M(0xf1d8a0),0,-.54,0);kon(.045,.15,M(0xd8402c),0,-.65,0)})});
const bas=grp(0,1.5,.01);ic(bas,()=>{kem(V(0,-.06,-.03),V(0,.24,.02),.125,.115,T);
/* kafa: uzun ve duz, enseden yukari daralmaz */
ek(new t.LatheGeometry([[.001,.08],[.12,.1],[.19,.2],[.215,.34],[.222,.5],[.22,.66],[.2,.74],[.001,.78]].map(([a,b])=>new t.Vector2(a,b)),30).scale(.92,1,1.08),T,0,0,0);
top(.12,T,0,.17,.14,[1,.72,.95]);
/* kazinmis yanlar */
ek(new t.CylinderGeometry(.226,.226,.2,30,1,true,.62,5.05).scale(.93,1,1.08),M(0x7b5f45),0,.63,0,{cz:1});ek(new t.CylinderGeometry(.2265,.225,.1,30,1,true,.75,4.8).scale(.93,1,1.08),M(0xa47e57),0,.49,0,{cz:1});
/* kivircik, one dusen tepe */
let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647;top(.235,S,0,.82,0,[.98,.62,1.12]);
for(let i=0;i<30;i++){const a=i*2.4,q=Math.sqrt(i/30),x=Math.cos(a)*q*.2,z=Math.sin(a)*q*.24+.02;top(.066+rn()*.02,S,x,.93-q*q*.09+rn()*.02,z)}
for(const[x,h,z]of[[-.13,.8,.25],[-.05,.83,.31],[.06,.82,.31],[.14,.8,.25],[0,.77,.35],[-.1,.74,.31],[-.08,.77,.28],[.02,.765,.3],[.1,.76,.27]])top(.07,S,x,h,z);
for(const[x,h,z,a]of[[-.13,.99,.12,.3],[.06,1.0,.16,-.2],[-.02,.9,.34,0],[.14,.88,.26,.4],[-.19,.87,.1,1],[-.2,.85,-.08,1.3],[.2,.87,.02,-1]])ek(new t.TorusGeometry(.036,.007,6,14,3.6),S2,x,h,z,{r:[-.7+(z>.3?.6:0),Math.abs(x)>.18?Math.sign(x)*1.3:0,a],cz:1});
/* kulak */
for(const s of[-1,1]){top(.075,T,s*.215,.4,-.03,[.45,1.25,.8]);top(.045,T2,s*.238,.4,-.015,[.3,1.2,.75],{cz:1})}
/* burun: kemerli ve sarkik */
kuy([V(0,.5,.2),V(0,.44,.31),V(0,.35,.4),V(0,.25,.445)],.04,.068,T,18);for(const s of[-1,1]){top(.05,T,s*.058,.265,.335,[.85,.8,1.05]);top(.016,F(0x3c2614),s*.045,.228,.355,[1,.5,1.3])}
/* gozler: yari kapali, alti morumsu */
for(const s of[-1,1]){top(.07,T2,s*.105,.39,.172,[1.1,.9,.6],{cz:1})}
const gz=(s,g)=>ic(g,()=>{goz(s*.1,.425,.175,.062,0xffffff,-.25,-.05,.5);ek(new t.SphereGeometry(.068,20,12,0,6.3,0,1.4),T,s*.1,.428,.175,{r:[.38,0,0]})});y.g1=grp();gz(-1,y.g1);y.g2=grp();gz(1,y.g2);
y.mor=grp();ic(y.mor,()=>{top(.085,M(0x7a4f86),-.1,.415,.17,[1,.9,.75]);kut(.11,.016,.03,F(0x26221f),-.1,.405,.236)});
for(const s of[-1,1])kut(.155,.05,.07,S,s*.095,.52,.205,{r:[0,s*.35,s*.2]});
/* ben */
top(.024,F(0x17130f),-.165,.325,.15);
/* dudak ve sakal noktalari */
kuy([V(-.085,.2,.19),V(-.035,.195,.245),V(.03,.19,.25),V(.085,.175,.2)],.02,.016,M(0xb3674c),14);
for(let i=0;i<58;i++){const a=-1.5+3*rn(),h=.1+rn()*.17;if(Math.abs(a)<.32&&h>.165&&h<.25)continue;const R=h<.2?.125+(h-.1)*.68:.197+(h-.2)*.13;let x=Math.sin(a)*R*.93,z=Math.cos(a)*R*1.085;if(h<.24&&Math.abs(x)<.12)z=Math.max(z,.14+.114*Math.sqrt(Math.max(0,1-(x/.12)**2-((h-.17)/.0864)**2)));top(.0075,F(0x3a2a1c),x,h,z+.002)}
y.bant=grp();ic(y.bant,()=>{kut(.15,.05,.03,M(0xf7efe0),0,.4,.392,{r:[-.85,0,0]})})});
/* patlayan mont */
y.elyaf=grp();ic(y.elyaf,()=>{for(const[x,h,z,R]of[[-.2,1.2,.28,.075],[-.13,1.16,.31,.065],[-.21,1.1,.28,.06],[.22,1.34,.22,.06],[.28,1.3,.19,.05]])top(R,M(0xfbfaf4),x,h,z)});
return{y:l=>{y.g1.visible=l<1;y.mor.visible=l>0;y.bant.visible=l>0;y.elyaf.visible=l>1&&!y.yr},yirt:v=>{y.yr=v;y.mont.visible=y.k1.visible=y.k2.visible=!v;y.atlet.visible=y.c1.visible=!!v;if(v)y.elyaf.visible=false},can:(n,a=0)=>{bas.rotation.z=Math.sin(n*1.3)*.035;bas.rotation.x=.02+Math.sin(n*1.3+1)*.03;bas.rotation.y=Math.sin(n*.6)*.1;sag.rotation.x=-.05+Math.sin(n*2.6)*.07-a*.9;sag.rotation.z=-a*.35;y.tes.rotation.x=a?n*19:Math.sin(n*2.6)*.5;y.tes.scale.setScalar(1+a*.75)},bal:[.1,2.5]}}
''')
r("const gov=grp(0,1.2,0);ic(gov","const gov=y.gov=grp(0,1.2,0);ic(gov"); 
r("can:n=>{const b=Math.sin(n*.8);bas.rotation.x=.12+b*.03;bas.rotation.y","can:(n,a=0,e=0)=>{const b=Math.sin(n*.8);boyun.rotation.x=e*.95;boyun.position.y=-e*.3;boyun.position.z=e*.55;bas.rotation.x=.12+b*.03-e*.75-a*.12;bas.rotation.y")
r("y.ce.rotation.x=.06+Math.max(0,Math.sin(n*.8+1))*.08","y.ce.rotation.x=.06+Math.max(0,Math.sin(n*.8+1))*.08+a*.4")
r("const boy=grp();ic(boy,()=>{kuy(","const boyun=grp();const boy=grp(0,0,0,boyun);ic(boy,()=>{kuy(")
r("const bas=grp(0,1.85,.15);ic(bas,()=>{top(.27,D,0,0,0,[1.02","const bas=grp(0,1.85,.15,boyun);ic(bas,()=>{top(.27,D,0,0,0,[1.02")
r("return{y:l=>{y.b1.visible=l<1","return{bas,y:l=>{y.b1.visible=l<1")
r("return{y:l=>{y.c1.visible=l===1","return{dok:()=>y.cayd.visible=false,y:l=>{y.c1.visible=l===1")
# mekan: sokak kosesi
i=s.index("()=>{const P=M(0x8b92a5);");j=s.index("()=>{const A=M(0xc4a67c)",i)
s=s[:i]+r'''()=>{const D=M(0xb9614a),K2=M(0x9aa1ab),P=M(0x4a4f5c);kut(7.6,3.3,.3,D,0,1.65,-2.3);kut(2.3,2.0,.1,K2,.75,1.0,-2.12);for(let i=0;i<9;i++)kut(2.24,.025,.03,M(0x6d747f),.75,.2+i*.21,-2.06,{cz:1});kut(2.7,.4,.5,M(0x2d8a6e),.75,2.25,-2.0);kut(1.0,1.0,.1,M(0xf3ead6),-1.9,1.75,-2.13);kut(.84,.84,.04,M(0xffd98a),-1.9,1.75,-2.07,{cz:1});kut(.05,.84,.05,M(0xf3ead6),-1.9,1.75,-2.05,{cz:1});
kem(V(2.75,0,-1.5),V(2.75,3.0,-1.5),.05,.05,P);kem(V(2.75,3.0,-1.5),V(2.3,3.1,-1.3),.05,.04,P);top(.15,F(0xfff0b8),2.25,3.03,-1.28,[1.3,.6,1]);
sil(.17,.2,.04,M(0xe2402e),-2.5,.42,-1.0);for(const[a,b]of[[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]])kem(V(-2.5+a,.41,-1.0+b),V(-2.5+a*1.4,0,-1.0+b*1.4),.025,.025,M(0xe2402e));kut(9,.1,.5,M(0x9a95a0),0,.03,-1.75)},
'''+s[j:]
# ejder: semaver
r("()=>{const A=M(0x4a343c);","()=>{const S=M(0xd9a13a);sil(.11,.14,.06,M(0x26282d),.35,.05,.95);y4.alev=ek(new t.ConeGeometry(.07,.16,10),F(0xffb02e),.35,.13,.95);y4.alev.visible=false;ek(new t.LatheGeometry([[.001,.16],[.07,.16],[.12,.24],[.13,.34],[.1,.43],[.05,.45],[.001,.45]].map(([a,b])=>new t.Vector2(a,b)),20),S,.35,0,.95);top(.06,M(0xe2402e),.35,.5,.95,[1.1,.85,1]);sil(.03,.03,.02,S,.35,.56,.95);const A=M(0x4a343c);")
r("const MEK=[","const y4={};const MEK=[")
r("const YAP=[velet,ergen","const YAP=[velet,benli")
i=s.index("let sec=0,yara=0");s=s[:i]+"@@OYUN@@\n}</script>\n"
oyun=open('oyun.js',encoding='utf8').read()
open('boss.html','w',encoding='utf8').write(s.replace('@@OYUN@@',oyun))
