{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* ---------- KURALLAR: sayilar tek yerde ---------- */
const SURUM=12,R={zincir:3,metre:10,tam:10,durt:5,don:2,ust:.7,alt:.5,haftalik:210,ikiHafta:420,hafif:140,max:20,basla:'2027-01-04'};
const T=[
{id:'satranc',ad:'Satranç',kural:'1 maç ya da 5 bulmaca'},
{id:'spor',ad:'Spor',kural:'En az 15 dakika, türü serbest'},
{id:'kitap',ad:'Kitap',kural:'En az 10 sayfa, kaldığın sayfayı yaz'},
{id:'ingilizce',ad:'İngilizce',kural:'Günün kelimesi ve onunla 1 cümle'},
{id:'kultur',ad:'Kültür',kural:'3 konudan birini seç ya da kendi konunu yaz'}];
/* yan gorevler: her gun 3'u sirayla gelir, ust uste iki gun ayni gorev cikmaz. aksam: bir gun onceden soylenir */
const YAN=[
{id:'telefon',ad:'Telefonsuz uyku',kural:'Dün gece yatmadan 30 dakika önce telefonu bıraktın',aksam:'Bu gece yatmadan 30 dakika önce telefonu bırak.'},
{id:'oda',ad:'Odayı topla',kural:'10 dakika yeter'},
{id:'beceri',ad:'Yeni beceri',kural:'10 dakika çizim, enstrüman, kodlama, ne istersen'},
{id:'erken',ad:'Erken kalk',kural:'Bu sabah 08.00\'den önce kalktın',aksam:'Yarın 08.00\'den önce kalk.'},
{id:'beslen',ad:'Kaliteli beslen',kural:'Düzgün iki öğün ye, birinde sebze olsun'},
{id:'ara',ad:'Birini ara',kural:'Ailenden biri ya da eski bir arkadaşın'},
{id:'is',ad:'Ertelediğin işi bitir',kural:'Fatura, mail, randevu, hangisi bekliyorsa'},
{id:'gunluk',ad:'Günlük yaz',kural:'3 cümle yeter'}];
const CEP={yan:5,film:15,kisi:28,boss:'2027-01-11'};
/* tepkiler: [sunucudaki numara, yazi]; numara degisirse eski tepkiler karisir */
const LAF=[[0,'Helal'],[1,'Yalan söyleme lan'],[3,'Vay amk']],FLAF=[[0,'İzledim'],[1,'Harika film'],[2,'İzleyeceğim']];
const ALAN={az:3,cok:6};
const KRC=['#c92a1c','#f6d04d','#2f66b8','#f3efe4','#d9682b'];
const SEV={A1:'Başlangıç',A2:'Temel',B1:'Orta',B2:'Orta üstü',C1:'İleri'};
const COL=['#e2331f','#ffc928','#2f7de0','#f3f3ef','#23a094','#f27fb2','#7a4fd0','#ff8a1f','#3b3e45','#8ccf3f'];
const UCI='e2e4 e7e5 f2f4 e5f4 f1c4 d8h4 e1f1 b7b5 c4b5 g8f6 g1f3 h4h6 d2d3 f6h5 f3h4 h6g5 h4f5 c7c6 g2g4 h5f6 h1g1 c6b5 h2h4 g5g6 h4h5 g6g5 d1f3 f6g8 c1f4 g5f6 b1c3 f8c5 c3d5 f6b2 f4d6 c5g1 e4e5 b2a1 f1e2 b8a6 f5g7 e8d8 f3f6 g8f6 d6e7'.split(' ');
/* ---------- GUN HESABI (UTC tabanli, saat dilimi kaymaz) ---------- */
const D=86400000,ms=k=>Date.parse(k+'T00:00:00Z'),key=t=>new Date(t).toISOString().slice(0,10),add=(k,n)=>key(ms(k)+n*D),diff=(a,b)=>Math.round((ms(b)-ms(a))/D);
const fmt=(k,o)=>new Intl.DateTimeFormat('tr-TR',{timeZone:'UTC',...o}).format(ms(k));
/* ---------- VERI ---------- */
let S={day:'',late:false,players:[],logs:{},react:{},kitap:[],film:[],yan:[],boss:[]},ME=null;
const rnd=(...a)=>{let h=2166136261;for(const c of a.join('|')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15;return(h>>>0)/4294967296};
const log=(p,d)=>S.logs[p+'_'+d]||{t:{},n:[]};
const wlog=(p,d)=>S.logs[p+'_'+d]??={t:{},n:[]};
const cnt=(p,d)=>Object.keys(log(p,d).t).length;
/* Turkiye saati UTC+3, gun 04.00'te biter: UTC - 1 saat = oyun gunu */
const oyunAni=()=>new Date(Date.now()-36e5),saat=()=>{const x=oyunAni();return{day:x.toISOString().slice(0,10),late:x.getUTCHours()>=17,dk:x.getUTCHours()*60+x.getUTCMinutes()}};
/* 4 Ocak'tan once deneme turu; resmi baslangicta her sey sifirdan sayilir */
const DENEME='2027-01-01',B=()=>S.day<R.basla?DENEME:R.basla,js=p=>p.j>B()?p.j:B();
function kur(v){S.players=v.oyuncu.map(o=>({id:o.id,ad:o.ad,c:o.c,j:o.j,sus:o.sus,sev:o.sev,alan:o.alan||[],bil:o.bil||[],bild:o.bild||'',atl:o.atl||[],atld:o.atld||''})).sort((a,b)=>a.j<b.j?-1:a.j>b.j?1:a.id<b.id?-1:1);
S.logs={};for(const a of v.ay){const[y,m]=a.m.split('-');for(const[g,x]of Object.entries(a.g||{}))wlog(a.u,`${y}-${m.padStart(2,0)}-${g.padStart(2,0)}`).t=x}
for(const d of v.durt){const k=String(d.d);wlog(d.to,`${k.slice(0,4)}-${k.slice(4,6)}-${k.slice(6)}`).n.push(d.f)}
S.kitap=v.kitap.map(k=>({...k})).sort((a,b)=>a.id<b.id?-1:1);S.film=v.film.map(f=>{const k=String(f.d);return{...f,g:`${k.slice(0,4)}-${k.slice(4,6)}-${k.slice(6)}`}});
S.yan=v.yan.map(y=>({...y}));S.boss=v.boss.map(b=>({...b}));
S.react={};for(const t of v.tepki)(S.react[t.e]??={})[t.f]=t.n}
const me=()=>S.players.find(p=>p.id===ME);
/* ---------- YARIS TAKVIMI: katilima gore 1 ya da 2 hafta ---------- */
function katilim(a,len){let y=0,m=0;for(let i=0;i<len;i++){const d=add(a,i);for(const p of S.players)if(js(p)<=d){m+=5;y+=cnt(p.id,d)}}return m?y/m:0}
function yarislar(){if(S.day<R.basla)return[{s:DENEME,e:add(R.basla,-1),len:3,fin:90,deneme:1}];const out=[];let s=R.basla,len=7,fin=R.haftalik,hi=0,lo=0;
for(;;){const r={s,len,fin,e:add(s,len-1)};out.push(r);if(r.e>=S.day)return out;
r.k=katilim(s,len);s=add(s,len);
if(len===14){if(r.k<R.alt){len=7;fin=R.haftalik;hi=lo=0}}
else{hi=r.k>R.ust?hi+1:0;lo=r.k<R.alt?lo+1:0;if(hi>1){len=14;fin=R.ikiHafta;hi=lo=0}else fin=lo>1?R.hafif:R.haftalik}}}
function metre(p,r){let m=0;for(let d=r.s;d<=r.e&&d<=S.day;d=add(d,1)){const n=cnt(p.id,d);m+=n*R.metre+(n===5?R.tam:0);const l=log(p.id,d);if(l.n.length&&n>=R.zincir)m+=R.durt;
for(const q of S.players)if(q.id!==p.id&&log(q.id,d).n.includes(p.id)&&cnt(q.id,d)>=R.zincir)m+=R.durt}return m}
const sira=r=>S.players.map(p=>({p,m:metre(p,r)})).sort((a,b)=>b.m-a.m);
function zincir(p){let n=0,ice={},days=[];for(let d=js(p);d<=S.day;d=add(d,1)){const ok=cnt(p.id,d)>=R.zincir,mo=d.slice(0,7);let st='';if(ok){n++;st='ok'}else if(d<S.day){if(n&&(ice[mo]||0)<R.don){ice[mo]=(ice[mo]||0)+1;st='ice'}else n=0}else st='now';days.push([d,st])}return{n,days,left:R.don-(ice[S.day.slice(0,7)]||0)}}
const HEDEF={satranc:23,spor:30,kitap:14,ingilizce:30,kultur:30};
const notlar=(p,t)=>{const o=[];for(let d=js(p);d<=S.day;d=add(d,1)){const x=log(p.id,d).t[t];if(x)o.push(x.v)}return o};
const total=(p,t)=>{let n=0;for(let d=js(p);d<=S.day;d=add(d,1))if(log(p.id,d).t[t])n++;return n};
/* ---------- KITAP ---------- */
const gunSayi=g=>+g.replaceAll('-',''),aktif=()=>S.kitap.find(k=>!k.bit&&!k.bir),bitenler=()=>S.kitap.filter(k=>k.bit).sort((a,b)=>a.bit-b.bit||(a.id<b.id?-1:1));
const gunlerim=()=>Object.keys(S.logs).filter(k=>k.startsWith(ME+'_')).sort().map(k=>S.logs[k].t);
const sonOkuma=()=>gunlerim().map(t=>t.kitap).filter(x=>x?.b&&S.kitap.some(k=>k.id===x.b)).at(-1);
/* ---------- YAN GOREV ---------- */
const yanGun=g=>{const i=diff(DENEME,g)*3;return[0,1,2].map(k=>YAN[(i+k)%YAN.length])};
const yanim=()=>S.yan.find(y=>y.u===ME&&y.d===gunSayi(S.day))||{y:[],e:'',n:''};
const yanBugun=()=>{const k=yanim();return yanGun(S.day).map(x=>x.id===k.e?YAN.find(y=>y.id===k.n)||x:x)};
function yanYaz(o){const gun=S.day,d=gunSayi(gun);S.yan=S.yan.filter(y=>!(y.u===ME&&y.d===d));S.yan.push({...o,u:ME,d});draw();Veri.yan(gun,o).catch(ters);bossEsle()}
/* ilk savastan onceki hafta biriken vurus; kisi basina siniri var ki Hirt savas baslamadan olmesin */
function cephane(){const a=gunSayi(R.basla),b=gunSayi(CEP.boss),ic=d=>d>=a&&d<b;let n=0;for(const y of S.yan)if(ic(y.d))n+=y.y.length*CEP.yan;n+=new Set(S.film.filter(f=>ic(f.d)).map(f=>f.u)).size*CEP.film;const ust=S.players.length*CEP.kisi;return{n:Math.min(n,ust),ust}}
/* ---------- BOSS: hafta pazartesi baslar; herkesin hasari kendi kaydinda ---------- */
const ILK=CEP.boss,BL=[{ad:'Hırt',sec:1,g:10,can:140},{ad:'Tırrek',sec:2,g:15,can:175},{ad:'Okey Dayı',sec:3,g:20,can:210},{ad:'Diva',sec:0,g:30,can:280}];
const hGun=d=>(new Date(ms(d)).getUTCDay()+6)%7+1,pzt=d=>add(d,1-hGun(d));
const bDoc=h=>S.boss.filter(b=>b.h===gunSayi(h)&&S.players.some(p=>p.id===b.u)),benimB=h=>S.boss.find(b=>b.h===gunSayi(h)&&b.u===ME)||{};
const varlar=h=>bDoc(h).filter(b=>b.v===true),grupSay=h=>S.players.filter(p=>p.j<h).length;
/* savas olmasi icin en az 3 kisi ve grubun yarisi; haftanin icinde katilan (vg) bu sayiya girmez */
const oldu=h=>{const n=varlar(h).filter(b=>!b.vg).length;return h>=ILK&&n>=3&&n*2>=grupSay(h)};
const ayni=(a,b)=>a.trim().toLocaleLowerCase('tr')===b.trim().toLocaleLowerCase('tr');
/* haftanin vurus gorevi: ilk hafta sabit, sonra oylama. Ayni gorev ust uste gelemez */
function oneriler(h){const o=add(h,-7),y=oldu(o)?gorevi(o).ad:'';return bDoc(h).filter(b=>b.o&&!ayni(b.o.ad,y)).map(b=>({...b.o,u:b.u,oy:bDoc(h).filter(x=>x.oy?.includes(b.u)).length})).sort((a,b)=>b.oy-a.oy||rnd(h,a.u)-rnd(h,b.u))}
function gorevi(h){return(h>ILK&&oneriler(h)[0])||{ad:'Aktif dakika',n:20,br:'dakika'}}
/* kademe: yenince bir ust boss, yenemezsek ayni boss */
function kad(h){const k=bDoc(h).find(b=>Number.isInteger(b.k))?.k;if(k!==undefined)return k;if(h<=ILK)return 0;const o=add(h,-7);return oldu(o)&&savasi(o).win?(kad(o)+1)%4:kad(o)}
function savasi(h){const k=kad(h),l=BL[k],q=gorevi(h),can=Math.round(varlar(h).reduce((s,b)=>s+l.can*(b.vg?(8-b.vg)/7:1),0));
const kat=varlar(h).map(b=>{const a=Object.entries(b.a||{}).map(([g,x])=>[g,Math.round(l.g*Math.min(x.n/q.n,1.5))]),y=Object.values(b.y||{}).reduce((s,x)=>s+x,0);return{p:S.players.find(p=>p.id===b.u),b,ana:a.reduce((s,x)=>s+x[1],0),yan:y+(b.f||0),gun:new Set([...a.filter(x=>x[1]).map(x=>x[0]),...Object.entries(b.y||{}).filter(x=>x[1]).map(x=>x[0])]).size}}).sort((a,b)=>b.gun-a.gun||rnd(h,a.b.u)-rnd(h,b.b.u));
const cep=h===ILK?Math.min(Math.round(can*.2),varlar(h).reduce((s,b)=>s+(b.c||0),0)):0,has=cep+kat.reduce((s,x)=>s+x.ana+x.yan,0);return{h,k,l,q,can,kat,cep,has,win:can>0&&has>=can}}
/* birlestirerek yazar: once ekrana, sonra sunucuya */
function bossYaz(h,o){const d=gunSayi(h);let b=S.boss.find(b=>b.u===ME&&b.h===d);if(!b)S.boss.push(b={u:ME,h:d});for(const[k,v]of Object.entries(o))b[k]=k==='a'||k==='y'?{...b[k],...v}:v;draw();Veri.boss(h,o).catch(ters)}
const haftaFilm=h=>S.film.some(f=>f.u===ME&&f.g>=h&&f.g<=add(h,6));
const cephanem=()=>{const a=gunSayi(R.basla),b=gunSayi(ILK);return Math.min(120,S.yan.filter(y=>y.u===ME&&y.d>=a&&y.d<b).reduce((s,y)=>s+y.y.length*CEP.yan,0)+(S.film.some(f=>f.u===ME&&f.d>=a&&f.d<b)?CEP.film:0))};
/* yan gorev ya da film degisince boss kaydini da gunceller */
function bossEsle(){const h=pzt(S.day),g=hGun(S.day),b=benimB(h),n=add(h,7);
if(h>=ILK&&oldu(h)&&b.v){const y=yanim().y.length*CEP.yan,f=haftaFilm(h)?CEP.film:0;if((b.y?.[g]||0)!==y||(b.f||0)!==f)bossYaz(h,{y:{[g]:y},f,k:kad(h)})}
if(n===ILK&&g===7&&benimB(n).v){const c=cephanem();if((benimB(n).c||0)!==c)bossYaz(n,{c})}}
function varim(v){const h=pzt(S.day),g=hGun(S.day),n=add(h,7);
if(oldu(h)&&!benimB(h).v&&g<=3&&v==='gec'){bossYaz(h,{v:true,vg:g,k:kad(h),...(h===ILK?{c:cephanem()}:{})});bossEsle();return toast('Savaştasın. Hadi vur!')}
if(g===7&&n>=ILK){bossYaz(n,{v:v==='1',vg:0,...(n===ILK&&v==='1'?{c:cephanem()}:{})});toast(v==='1'?'Söz verdin. Adın arenanın duvarında.':'Tamam, bu hafta dinlen.')}}
const WA=x=>`https://wa.me/?text=${encodeURIComponent(x+' '+location.href.split('#')[0]+'#boss')}`;
const adlar=l=>l.map(b=>`<span class="duvar" style="--c:${S.players.find(p=>p.id===b.u).c}">${esc(S.players.find(p=>p.id===b.u).ad)}</span>`).join('');
let AILE=false;try{AILE=localStorage.getItem('zincir-aile')==='1'}catch{}
const depo=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
function vBoss(){const h=pzt(S.day),g=hGun(S.day),n=add(h,7),var_=oldu(h),d=var_&&savasi(h),b=benimB(h),son=var_&&g===7&&S.late,eski=add(h,-7),e=oldu(eski)&&savasi(eski);let x='';
if(var_){const bg=b.a?.[g],q=d.q,kal=Math.max(0,d.can-d.has);
x+=`<section><h2 class="ara">${son?(d.win?`${d.l.ad} yenildi!`:`${d.l.ad} bu sefer kazandı`):`${d.l.ad} savaşı`}</h2><p class="key">${son?(d.win?`Ekip ${d.has} hasar verdi, canı ${d.can}'ti.${d.kat[0]?` Son darbe: <b>${esc(d.kat[0].p.ad)}</b>, en çok gün vuran o.`:''} Sıradaki boss: ${BL[(d.k+1)%4].ad}.`:`${kal} can kaldı. Haftaya aynı boss geri gelir.`):d.win?`Canı bitti! Final pazar 21.00'de, hep birlikte.`:`Kalan can <b>${kal} / ${d.can}</b>. Final pazar 21.00'de.`}</p>${son?'<button data-final="bu">Finali tekrar izle</button>':''}
${b.v?`<form class="f" data-task="vurus" novalidate><h3>${esc(q.ad)}</h3><p class="oz">Günlük hedef ${q.n} ${esc(q.br)} = ${d.l.g} hasar. Çok yaparsan en fazla ${Math.round(d.l.g*1.5)}.</p><label for="f-vur">Bugün toplam kaç ${esc(q.br)}?<input id="f-vur" name="vur" type="number" inputmode="numeric" min="1" max="100000" value="${bg?bg.n:''}"></label>${hataHtml()}<button class="go">${bg?'Güncelle':'Vur!'}</button></form><p class="key">Yan görevler 5'er, haftanın ilk filmi 15 hasar verir. Yan görevler Görevler'de, film Akış'ta. İşaretleyince kendiliğinden vurur.</p>`:g<=3?`<div class="warn"><span>Bu savaşta değilsin. Çarşambaya kadar katılabilirsin, bossun canı kalan güne göre artar.</span><button data-varim="gec">Varım</button></div>`:'<p class="key">Bu savaşta değilsin. Pazar günü sonraki savaş için söz verebilirsin.</p>'}</section>
<section><h2 class="ara">Ekip</h2>${d.cep?`<div class="ev"><p><b>Cephane</b>: ilk toplu vuruş ${d.cep} hasar</p></div>`:''}${d.kat.map(k=>`<div class="ev"><p><span class="sw2" style="background:${k.p.c}"></span><b>${esc(k.p.ad)}</b> ${k.ana+k.yan} hasar, ${k.gun} gün ${!k.gun&&g>3?'<small class="tavuk">tavuk</small>':''}</p></div>`).join('')}</section>`}
else if(h>=ILK)x+=`<section><h2 class="ara">Bu hafta savaş yok</h2><p class="key">Yeterince kişi "Varım" demedi. ${BL[kad(h)].ad} bütün hafta burada kasılacak: "Korktunuz di mi lan?"</p></section>`;
else x+=`<section><h2 class="ara">İlk savaş 11 Ocak Pazartesi</h2><p class="key">Rakip <b>Hırt</b>. ${n===ILK&&g===7?'Söz verme günü bugün!':`10 Ocak Pazar günü herkes "Varım" ya da "Bu hafta yokum" der. 4-10 Ocak arasında yaptığın yan görevler ona ilk vuruş olur.`}</p></section>`;
if(!son&&e)x+=`<section><p class="key"><b>Geçen hafta:</b> ${e.l.ad} ${e.win?'yenildi':'kazandı'}. ${e.has} / ${e.can} hasar.</p><button data-final="eski">Geçen haftanın finalini izle</button></section>`;
if(n>=ILK&&g>=5){const k=kad(n),bn=benimB(n),v=varlar(n),ger=Math.max(3,Math.ceil(grupSay(n)/2)),on=oneriler(n),o=bn.oy||[];
x+=`<section><h2 class="ara">Gelecek hafta${var_&&!son&&!d.win?'':`: ${BL[k].ad}`}</h2>`;
if(n>ILK&&g<7)x+=`<p class="key">Bossa neyle vuralım? Bugün öner, pazar günü oylanır. Sayılabilir bir şey olsun.</p><form class="f" data-task="oneri" novalidate><label for="f-oad">Görev<input id="f-oad" name="oad" maxlength="40" placeholder="Kitap okumak" value="${bn.o?esc(bn.o.ad):''}"></label><div class="two2"><label for="f-on">Günlük hedef<input id="f-on" name="on" type="number" inputmode="numeric" min="1" max="100000" placeholder="20" value="${bn.o?bn.o.n:''}"></label><label for="f-obr">Birim<input id="f-obr" name="obr" maxlength="12" placeholder="sayfa" value="${bn.o?esc(bn.o.br):''}"></label></div>${hataHtml()}<button class="go">${bn.o?'Önerimi değiştir':'Öner'}</button></form>${on.map(q=>`<div class="ev"><p><b>${esc(S.players.find(p=>p.id===q.u).ad)}</b>: ${esc(q.ad)}, günde ${q.n} ${esc(q.br)}</p></div>`).join('')}`;
if(g===7){if(n>ILK)x+=on.length?`<p class="key">2 oyun var, biri kendi önerine gidebilir. Gece 04.00'te biter.</p>${on.map(q=>`<div class="ev"><p><b>${esc(q.ad)}</b>, günde ${q.n} ${esc(q.br)} <small style="color:var(--dim)">${esc(S.players.find(p=>p.id===q.u).ad)}</small></p><button data-oy="${q.u}" aria-pressed="${o.includes(q.u)}">${o.includes(q.u)?'Oyladın':'Oy ver'} ${q.oy||''}</button></div>`).join('')}`:'<p class="key">Öneri gelmedi, vuruş görevi "Aktif dakika" olacak.</p>';
else x+=`<p class="key">Vuruş görevi: <b>Aktif dakika</b>, günde 20. Yürüyüş, fitness, evde spor, halı saha, hepsi sayılır.</p>`;
x+=`<div class="sozver"><h3>"Var mı lan karşıma çıkacak?"</h3><div class="iki"><button data-varim="1" aria-pressed="${bn.v===true}">Varım</button><button data-varim="0" aria-pressed="${bn.v===false}">Bu hafta yokum</button></div><p>${v.length} kişi söz verdi, ${v.length>=ger?'savaş başlıyor!':`${ger-v.length} kişi daha lazım.`} Cevap vermeyen "yokum" sayılır.</p>${v.length?`<p>${adlar(v)}</p>`:''}<a target="_blank" rel="noopener" href="${WA(`${BL[k].ad} meydan okudu! Gece 04.00'e kadar Varım de.`)}">WhatsApp'ta gruba haber ver</a></div>`}
x+='</section>'}
return`<div class="boss">${x}</div>`}
/* ---------- ARENA: ayri pencerede calisir, sadece Boss sekmesinde yuklenir ---------- */
let arKey='',arTok=0,arMes=false,arFin='';
const ekipRenk=d=>{const l=d.kat.map(k=>k.p.c);return[0,1,2,3,4].map(i=>l[i%l.length]||COL[i])};
function arena(){const q=$('#arena');q.hidden=tab!=='boss';if(tab!=='boss')return;const f=$('#af');if(!f.src){f.src='savas.html?v='+SURUM;return}const A=f.contentWindow?.Savas;if(!A)return;
const h=pzt(S.day),var_=oldu(h),d=var_&&savasi(h),son=var_&&hGun(S.day)===7&&S.late;
if(son&&depo('zincir-final')!==h&&!arFin){depo('zincir-final',h);return finalOyna(h)}
if(arFin)return;
if(!var_||son){const k=kad(h>=ILK?h:ILK),y='t'+k+AILE;if(arKey!==y){arKey=y;arTok++;arMes=false;A.tanit(BL[k].sec,AILE)}return}
const y='s'+h+d.k+ekipRenk(d)+d.can+AILE;if(arKey!==y){arKey=y;const tok=++arTok;arMes=true;const go=gorulen(h),fark=farklar(d,go);
/* uzun sure girmeyen hepsini tek tek izlemesin: en buyuk 4 vurus oynar */
const oyn=new Set([...fark].sort((a,b)=>b.n-a.n).slice(0,4).map(x=>x.i));for(const x of fark)if(!oyn.has(x.i))go.d[x.i]=x.t;goruldu(go);
const top=Object.values(go.d).reduce((s,x)=>s+x,0),ilk=depo('zincir-giris')!==h;depo('zincir-giris',h);
A.kur({sec:d.l.sec,ekip:ekipRenk(d),can:Math.max(0,100-top/d.can*100),top:d.can,giris:ilk,aile:AILE}).then(()=>{if(tok===arTok){arMes=false;arena()}});return}
if(!arMes)vurusOyna(d)}
const gorulen=h=>{let g;try{g=JSON.parse(depo('zincir-vurus'))}catch{}return g?.h===h?g:{h,d:{}}},goruldu=g=>depo('zincir-vurus',JSON.stringify(g));
const farklar=(d,g)=>[...(d.cep?[{i:'cep',ad:'Cephane',t:d.cep,tur:'v'}]:[]),...d.kat.flatMap(k=>[{i:k.b.u,ad:k.p.ad,t:k.ana,tur:'v'},{i:k.b.u+'+',ad:k.p.ad,t:k.yan,tur:'y'}])].map(x=>({...x,n:x.t-(g.d[x.i]||0)})).filter(x=>x.n);
async function vurusOyna(d){const A=$('#af').contentWindow.Savas,g=gorulen(d.h),f=farklar(d,g);if(!f.length)return;const x=f.find(x=>x.n>0);
if(!x){for(const q of f)g.d[q.i]=q.t;goruldu(g);return A.can(Math.max(0,100-Object.values(g.d).reduce((s,x)=>s+x,0)/d.can*100))}
g.d[x.i]=x.t;goruldu(g);arMes=true;const tok=arTok;await A.vur({tur:x.tur,yuzde:x.n/d.can*100,yazi:`${x.ad} -${x.n}`});if(tok===arTok){arMes=false;arena()}}
async function finalOyna(h){const A=$('#af').contentWindow?.Savas;if(!A)return;const d=savasi(h);arFin=h;arTok++;arMes=false;arKey='f'+h;$('#arena').scrollIntoView({block:'nearest',behavior:'smooth'});await A.final({sec:d.l.sec,win:d.win,ekip:ekipRenk(d),aile:AILE})}
function bossGonder(id,f){const h=pzt(S.day),g=hGun(S.day),d=new FormData(f),s=k=>(d.get(k)||'').trim(),hat=m=>{err=m;draw()};
if(id==='vurus'){const n=Math.round(+s('vur'));if(!(n>=1&&n<=100000))return hat('Kaç yaptığını sayıyla yaz.');if(!oldu(h)||!benimB(h).v)return;err='';document.activeElement?.blur();bossYaz(h,{a:{[g]:{n,s:saat().dk}},k:kad(h)});$('#arena').scrollIntoView({block:'nearest',behavior:'smooth'});return}
const ad=s('oad'),n=Math.round(+s('on')),br=s('obr').toLocaleLowerCase('tr');if(ad.length<3)return hat('Görevin adını yaz.');if(!(n>=1&&n<=100000))return hat('Günlük hedefi sayıyla yaz.');if(!br)return hat('Birimi yaz: sayfa, dakika, adet gibi.');
const e=add(h,0);if(oldu(e)&&ayni(gorevi(e).ad,ad))return hat('Bu görev bu haftanın görevi, üst üste gelemez.');err='';bossYaz(add(h,7),{o:{ad,n,br}});toast('Önerin gruba düştü.')}
function oyVer(u){const n=add(pzt(S.day),7),o=benimB(n).oy||[];if(hGun(S.day)!==7)return;if(!o.includes(u)&&o.length>=2)return toast('2 oyun var. Önce birini geri al.');bossYaz(n,{oy:o.includes(u)?o.filter(x=>x!==u):[...o,u]})}
addEventListener('message',e=>{if(e.origin===location.origin&&e.data==='arena-hazir'){arKey='';arFin='';if(sonVeri)arena()}});
/* ---------- KELIME VE KONU: sira kisiye ozel, ama her acilista ayni ---------- */
const SZ={};for(const k in ICERIK.kelime)for(const x of ICERIK.kelime[k])SZ[x.w]=x;
const sirala=(a,f)=>[...a].sort((x,y)=>rnd(ME,f(x))-rnd(ME,f(y)));
function gunKelime(){const p=me();if(!p.sev)return null;const kul=new Set([...p.bil,...gunlerim().map(t=>t.ingilizce?.v.split(':')[0].toLowerCase())]),L=Object.keys(SEV);
for(const s of L.slice(L.indexOf(p.sev))){const x=sirala(ICERIK.kelime[s],x=>x.w).find(x=>!kul.has(x.w));if(x)return x}return null}
/* her gun 3 ayri alandan 3 konu. Konular ikiye bolunur, gunler sirayla bir yariyi kullanir: ust uste iki gun ayni konu cikmaz */
function gunKonular(){const p=me(),g=S.day,kul=new Set([...p.atl,...gunlerim().map(t=>t.kultur?.v.split(':')[0])]),tekGun=diff(DENEME,g)&1;
return[...p.alan].filter(a=>ICERIK.kultur[a]).sort((a,b)=>rnd(ME,g,a)-rnd(ME,g,b)).map(a=>{const l=sirala(ICERIK.kultur[a].konu,x=>x.ko).map((x,i)=>[x,i&1]).filter(([x])=>!kul.has(x.ko)).sort((x,y)=>rnd(ME,g,x[0].ko)-rnd(ME,g,y[0].ko));const x=(l.find(y=>y[1]===tekGun)||l[0])?.[0];return x&&{...x,alan:a}}).filter(Boolean).slice(0,3)}
const secili=()=>gunKonular().find(x=>x.ko===konuSec),kendi=()=>konuSec==='*';
/* aralikli tekrar: 1, 3 ve 7 gun once ogrenilenler sorulur */
const tekrarlar=()=>[1,3,7].map(n=>({n,x:SZ[log(ME,add(S.day,-n)).t.ingilizce?.v.split(':')[0].toLowerCase()]})).filter(o=>o.x);
const siklar=x=>{const d=ICERIK.kelime[x.sev].filter(y=>y.w!==x.w&&y.tr!==x.tr).sort((a,b)=>rnd(S.day,x.w,a.w)-rnd(S.day,x.w,b.w)).slice(0,3);return[x,...d].sort((a,b)=>rnd(a.w,S.day)-rnd(b.w,S.day))};
/* gramer: sadece uyarir; sunucuya ulasilamazsa sessizce gecer */
async function gramer(c){const o=[];if(!/^["'(]?[A-Z]/.test(c))o.push('Cümle büyük harfle başlamalı.');if(!/[.!?]["')]?$/.test(c))o.push('Cümlenin sonuna nokta koy.');
try{const r=await fetch('https://api.languagetool.org/v2/check',{method:'POST',body:new URLSearchParams({text:c,language:'en-GB'}),signal:AbortSignal.timeout(4500)});
for(const m of(await r.json()).matches||[]){if(m.rule?.id==='UPPERCASE_SENTENCE_START')continue;const e=c.substr(m.offset,m.length),y=m.replacements.slice(0,2).map(x=>`"${x.value}"`).join(' ya da ');o.push(y?`"${e}" yerine ${y} olabilir.`:`"${e}" kısmını bir daha kontrol et.`)}}catch{}return o.slice(0,4)}
/* yazdigin spora gore sahne; taninmayan spor halter olur */
const sporTur=v=>{const x=(v||'').toLocaleLowerCase('tr');return/şınav|sinav|plank|burpee/.test(x)?'sinav':/mekik|karın|crunch/.test(x)?'mekik':/\bip\b|ip atla/.test(x)?'ip':/koş|kos|yürü|yuru|tempo|adım|halı saha|futbol|basket|voleybol|tenis/.test(x)?'bant':'halter'};
const mod=(c,m)=>c?(c-1)%m+1:0;
/* ---------- EKRAN ---------- */
let tab='gorev',sahne='satranc',open=null,err='',vit=false,akSek='akis',cam='grup',tek={},uyari=null,alanSec=false,konuSec=null,birak=false,tt;
const hash=()=>{const h=location.hash.slice(1);if(['gorev','pist','boss','akis','ayar'].includes(h))tab=h;if(h==='film'){tab='akis';akSek='film'}};hash();
function toast(h,t=4200){const e=$('#toast');e.innerHTML=h;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,t)}
const FORM={
satranc:()=>`<div class="seg"><label><input type="radio" name="v" value="1 maç" checked>1 maç</label><label><input type="radio" name="v" value="5 bulmaca">5 bulmaca</label></div>`,
spor:()=>`<label for="f-dk">Kaç dakika?<input id="f-dk" name="dk" type="number" inputmode="numeric" min="1" max="600" value="15"></label><label for="f-tur">Ne yaptın?<input id="f-tur" name="tur" maxlength="40" placeholder="şınav, yürüyüş, ağırlık"></label>`,
kitap:()=>{const k=aktif();return k?`<p class="oz"><b>${esc(k.ad)}</b><br>${k.sf} / ${k.top} sayfa okudun</p><label for="f-sf">Şimdi kaçıncı sayfadasın?<input id="f-sf" name="sf" type="number" inputmode="numeric" min="1" max="${k.top}" placeholder="${Math.min(k.top,k.sf+10)}"></label><button type="button" data-birak>${birak?'Emin misin? Bırakmak için tekrar bas':'Bu kitabı bıraktım'}</button>`
:`<label for="f-kad">Kitabın adı<input id="f-kad" name="kad" maxlength="80" placeholder="Suç ve Ceza"></label><label for="f-top">Toplam kaç sayfa?<input id="f-top" name="top" type="number" inputmode="numeric" min="1" max="5000"></label><label for="f-bas">Bugün kaçıncı sayfadan başladın?<input id="f-bas" name="bas" type="number" inputmode="numeric" min="0" max="5000" value="0"></label><label for="f-sf">Şimdi kaçıncı sayfadasın?<input id="f-sf" name="sf" type="number" inputmode="numeric" min="1" max="5000"></label>`},
ingilizce:()=>{const p=me();if(!p.sev)return`<p class="oz">İngilizce seviyeni seç, kelimeler ona göre gelsin. Sonra Ayarlar'dan değiştirebilirsin.</p>${sevSec()}`;
const x=gunKelime(),tk=tekrarlar();return tk.map(({n,x:y})=>`<div class="tekrar"><p>${n===1?'Dün':n+' gün önce'} öğrendin: <b>${y.w}</b> ne demek?</p><div class="row">${siklar(y).map(z=>{const c=tek[y.w];return`<button type="button" data-tek="${y.w}|${z.w}" ${c?'disabled':''} class="${c&&z===y?'dogru':c===z.w?'yanlis':''}">${esc(z.tr)}</button>`}).join('')}</div></div>`).join('')+(x?`<div class="kart"><b>${x.w}</b><span>${esc(x.tr)}</span><i>${esc(x.or)}</i></div><label for="f-cum">Bu kelimeyle kendi cümleni yaz<input id="f-cum" name="cum" maxlength="160" autocapitalize="sentences" autocomplete="off"></label>${p.bild===S.day?'':'<button type="button" data-gec="kelime">Bunu biliyorum, değiştir (günde 1)</button>'}<p class="key" style="margin:0">Cümlen gramer kontrolü için LanguageTool'a gönderilir.</p>`:'<p class="oz">Bütün kelimeleri bitirdin! Kendi bulduğun bir kelimeyle cümle yaz.</p><label for="f-kel">Kelime<input id="f-kel" name="kel" maxlength="40"></label><label for="f-cum">Cümle<input id="f-cum" name="cum" maxlength="160"></label>')},
kultur:()=>{const p=me();if(p.alan.length<ALAN.az||alanSec)return`<p class="oz">En az ${ALAN.az}, en fazla ${ALAN.cok} alan seç. Her gün bunlardan 3 konu çıkar. Şu an ${p.alan.length} seçili.</p>${alanSecim()}${p.alan.length>=ALAN.az?'<button type="button" class="go" data-alantamam>Tamam</button>':''}`;
const l=gunKonular(),x=secili();
return l.length?`<p class="oz">Bugünün 3 konusu. Birini seç ya da kendi konunu yaz.</p><div class="konular">${l.map(y=>`<button type="button" class="kart" data-konu="${esc(y.ko)}" aria-pressed="${y===x||y.ko===x?.ko}"><i>${ICERIK.kultur[y.alan].ad}</i><b>${esc(y.ko)}</b><span>${esc(y.so)}</span></button>`).join('')}<button type="button" class="kart" data-konu="*" aria-pressed="${kendi()}"><b>Kendi konum</b><span>Belgesel, müze, makale, ne öğrendiysen</span></button></div>${kendi()?'<label for="f-kon">Konun ne?<input id="f-kon" name="kon" maxlength="60" placeholder="Karadelikler"></label><label for="f-not">Ne öğrendin?<input id="f-not" name="not" maxlength="160" placeholder="Tek cümle yeter"></label>':''}${x?`<p style="margin:0"><a target="_blank" rel="noopener" href="https://tr.wikipedia.org/w/index.php?search=${encodeURIComponent(x.ko)}">${esc(x.ko)}, Vikipedi'de oku</a></p><label for="f-not">Cevabın<input id="f-not" name="not" maxlength="160" placeholder="Tek cümle yeter"></label>`:''}`:'<p class="oz">Alanlarındaki konular bitti. Kendi konunu yaz ya da Ayarlar\'dan yeni alan seç.</p><label for="f-not">Ne öğrendin?<input id="f-not" name="not" maxlength="160"></label>'},
film:()=>`<label for="f-film">Hangi filmi izledin?<input id="f-film" name="film" maxlength="80"></label><fieldset class="puan"><legend>Puanın</legend>${[1,2,3,4,5].map(i=>`<label><input type="radio" name="puan" value="${i}" ${i===4?'checked':''}><span>${i}</span></label>`).join('')}</fieldset><label for="f-yor">Yorumun (istersen)<input id="f-yor" name="yor" maxlength="160"></label>`};
const sevSec=()=>`<div class="row">${Object.entries(SEV).map(([k,v])=>`<button type="button" data-sev="${k}" aria-pressed="${me().sev===k}">${k} ${v}</button>`).join('')}</div>`;
const alanSecim=()=>`<div class="row">${Object.entries(ICERIK.kultur).map(([k,v])=>`<button type="button" data-alan="${k}" aria-pressed="${me().alan.includes(k)}">${v.ad}</button>`).join('')}</div>`;
const yildiz=p=>'★'.repeat(p)+'☆'.repeat(5-p);
/* donus: [kayit yazisi, hata, ek bilgi] */
function deger(id,f){const g=n=>(f.get(n)||'').trim();
if(id==='satranc')return[g('v')];
if(id==='spor')return+g('dk')>=15?[`${+g('dk')} dk ${g('tur')||'spor'}`]:[,'En az 15 dakika gerekiyor.'];
if(id==='kitap'){const k=aktif(),sf=+g('sf'),ad=k?k.ad:g('kad'),top=k?k.top:+g('top'),bas=k?k.sf:+g('bas'),tam=Number.isInteger;
if(!ad)return[,'Kitabın adını yaz.'];if(!tam(top)||top<1||top>5000)return[,'Toplam sayfa sayısını yaz.'];if(!tam(bas)||bas<0||bas>=top)return[,'Başladığın sayfa, toplam sayfadan küçük olmalı.'];if(!tam(sf)||sf<1)return[,'Kaldığın sayfayı yaz.'];if(sf>top)return[,`Bu kitap ${top} sayfa.`];
if(sf<=bas)return[,`${bas}. sayfadan ileride olmalısın.`];if(sf-bas<10&&sf<top)return[,`En az 10 sayfa gerekiyor, yani ${Math.min(top,bas+10)}. sayfaya kadar.`];
const bit=sf===top;return[`${ad}, ${sf-bas} sayfa${bit?' ve kitap bitti':''}`,,{n:sf-bas,id:k?k.id:ME+'_'+Date.now(),k:{ad,top,sf,bas:k?k.bas:gunSayi(S.day),bit:bit?gunSayi(S.day):0,bir:false}}]}
if(id==='ingilizce'){const x=gunKelime(),w=(x?x.w:g('kel')).toLowerCase(),c=g('cum'),kok=w.length>4?w.replace(/(e|y)$/,''):w;if(!w)return[,'Önce kelimeyi yaz.'];if(!c.toLowerCase().includes(kok))return[,`Cümlenin içinde "${w}" geçmeli.`];if(c.split(/\s+/).length<4)return[,'Cümle en az 4 kelime olsun.'];if(x&&c.toLowerCase().replace(/\W/g,'')===x.or.toLowerCase().replace(/\W/g,''))return[,'Örneği kopyalama, kendi cümleni kur.'];return[`${w}: ${c}`]}
if(id==='film')return g('film')?[g('film'),,{p:+g('puan')||3,y:g('yor')}]:[,'Filmin adını yaz.'];
const x=secili(),kn=g('kon').replace(/\s*:\s*/g,' ');if(!x&&kendi()&&gunKonular().length){if(kn.length<2)return[,'Konunun adını yaz.'];return g('not').length>=8?[kn+': '+g('not')]:[,'Ne öğrendiğini tek cümleyle yaz.']}return g('not').length>=8?[(x?x.ko+': ':'')+g('not')]:[,'Tek cümlelik bir cevap yaz.']}
function vGorev(){const p=me(),l=log(ME,S.day),n=cnt(ME,S.day),z=zincir(p),r=yarislar().at(-1);
return `<div class="stats"><div><b>${z.n}</b><span>gün zincir</span></div><div><b>${n}/5</b><span>bugün</span></div><div><b>${metre(p,r)} m</b><span>bu yarış</span></div><div><b>${z.left}</b><span>dondurma hakkı</span></div></div>
<div class="links" aria-hidden="true">${z.days.slice(-12).map(([,s])=>`<i class="${s}"></i>`).join('')}</div>
<p class="key"><b>${n>=R.zincir?'Zincir bugün güvende.':`Zincir: ${n}/${R.zincir}, ${R.zincir-n} görev kaldı.`}</b> ${n===5?'Beşte beş, +10 metre aldın.':n>=R.zincir?'İstersen beşi tamamla, +10 metre.':!n?`İstediğin görevden başla, sıra yok. Zincir için herhangi ${R.zincir} görev yeter.`:`Zincir için 5 değil, herhangi ${R.zincir} görev yeter.`} Mavi halka dondurma hakkıdır.</p>
${T.map(t=>{const x=l.t[t.id];return `<div class="task"><div class="r"><span class="dot ${x?'on':''}"></span><div><h3>${t.ad}</h3><p>${x?esc(x.v):t.kural}</p></div>${x?`<button data-undo="${t.id}">Geri al</button>`:open===t.id?'<button data-kapat>Kapat</button>':`<button data-open="${t.id}">Yaptım</button>`}</div>${!x&&open===t.id?`<form class="f" data-task="${t.id}" novalidate>${FORM[t.id]()}${hataHtml()}${(t.id==='ingilizce'&&!p.sev)||(t.id==='kultur'&&(p.alan.length<ALAN.az||alanSec||gunKonular().length&&!secili()&&!kendi()))?'':`<button class="go">${uyari?'Böyle kaydet':'Tamamla'}</button>`}</form>`:''}</div>`}).join('')}
${(()=>{const k=yanim(),yr=yanGun(add(S.day,1)).filter(x=>x.aksam),c=cephane();return`<h2 class="ara">Günün yan görevleri</h2><p class="key">Zinciri etkilemez, istersen yaparsın. ${S.day<R.basla?`4 Ocak'tan sonra her biri ${CEP.yan} cephane olur, 11 Ocak'ta Hırt'a ilk vuruş olarak gider.`:S.day<CEP.boss?`Her biri ${CEP.yan} cephane. Grubun cephanesi <b>${c.n} / ${c.ust}</b>, 11 Ocak'ta Hırt'a ilk vuruş olarak gider. "Varım" diyenlerinki sayılır.`:oldu(pzt(S.day))&&benimB(pzt(S.day)).v?`Her biri bossa ${CEP.yan} hasar verir.`:''}</p>${yanBugun().map(x=>{const ok=k.y.includes(x.id);return`<div class="task"><div class="r"><span class="dot ${ok?'on':''}"></span><div><h3>${x.ad}</h3><p>${x.kural}</p>${ok||k.e?'':`<button class="ince" data-yandeg="${x.id}">Değiştir (günde 1)</button>`}</div><button data-yan="${x.id}">${ok?'Geri al':'Yaptım'}</button></div></div>`}).join('')}${yr.length?`<p class="yarin"><b>Yarın için:</b> ${yr.map(x=>x.aksam).join(' ')}</p>`:''}`})()}
${bitenler().length?`<h2 class="ara">Kitap vitrinim</h2><ul class="vitrin">${bitenler().reverse().map(k=>{const i=Math.floor(rnd(k.id,'renk')*5);return`<li style="--k:${KRC[i]};--y:${[1,3].includes(i)?'#26221f':'#fff'}"><b>${esc(k.ad)}</b><span>${k.top} sayfa</span></li>`}).join('')}</ul>`:''}`}
const hataHtml=()=>(err?`<p class="err" role="alert">${esc(err)}</p>`:'')+(uyari?`<div class="uyar" role="alert"><b>Şunlara bir bak:</b>${uyari.l.map(x=>`<p>${esc(x)}</p>`).join('')}<p>Düzeltip tekrar gönderebilir ya da böyle kaydedebilirsin.</p></div>`:'')
function vPist(){const rs=yarislar(),r=rs.at(-1),s=sira(r),mx=Math.max(r.fin,s[0].m),g=rs.at(-2),kal=diff(S.day,r.e);
const risk=S.late?S.players.filter(p=>cnt(p.id,S.day)<R.zincir):[];
return `<div class="two"><section><h2>Sıralama</h2>${s.map(({p,m},i)=>`<div class="p"><span class="n">${i+1}</span><div><b><span class="sw2" style="background:${p.c}"></span>${esc(p.ad)}</b><small>${zincir(p).n} gün zincir, bugün ${cnt(p.id,S.day)}/5</small></div><b>${m} m</b><div class="bar"><i style="width:${m/mx*100}%;background:${p.c==='#f3f3ef'?'#9da1a5':p.c}"></i></div></div>`).join('')}</section>
<section><h2>Dürtme</h2>${!S.late?'<p>Saat 21.00\'den sonra 3 görevin altında kalan herkes burada görünür.</p>':risk.length?risk.map(p=>p.sus===S.day&&p.id!==ME?`<div class="ev"><p>${esc(p.ad)} bugün dürtülmek istemiyor.</p></div>`:p.id===ME?`<div class="warn"><span>Zinciri bozacaksın! ${R.zincir-cnt(ME,S.day)} görev kaldı.</span><button data-tab="gorev">Göreve git</button></div>`:`<div class="warn"><span>${esc(p.ad)} zinciri bozacak! Onu dürt!</span><button data-nudge="${p.id}" ${log(p.id,S.day).n.includes(ME)?'disabled':''}>${log(p.id,S.day).n.includes(ME)?'Dürttün':'Dürt'}</button></div>`).join(''):'<p>Herkesin zinciri güvende. Dürtecek kimse yok.</p>'}
<h2 style="margin-top:22px">Bu yarış</h2><dl><dt>${fmt(r.s,{day:'numeric',month:'long'})} - ${fmt(r.e,{day:'numeric',month:'long'})}</dt><dd>${r.deneme?'Deneme turu, bitiş 90 metre. Resmi yarış 4 Ocak Pazartesi sıfırdan başlar.':r.len===14?'2 haftalık yarış, bitiş 420 metre.':r.fin===R.hafif?'Hafif hafta, bitiş 140 metre.':'Haftalık yarış, bitiş 210 metre.'} ${kal?kal+' gün kaldı.':'Son gün.'}</dd>
${g?`<dt>Geçen yarış</dt><dd>${sira(g).slice(0,3).map((x,i)=>`${i+1}. ${esc(x.p.ad)} (${x.m} m)`).join(', ')}. Katılım %${Math.round(g.k*100)}.</dd>`:''}<dt>Süre nasıl değişir?</dt><dd>Katılım 2 hafta üst üste %70'i geçerse yarış 2 haftalık olur. 2 hafta üst üste %50'nin altında kalırsa hafif hafta gelir.</dd></dl></section></div>`}
const EY={satranc:'satranç görevini bitirdi',spor:'spor yaptı',kitap:'kitap okudu',ingilizce:'yeni kelime öğrendi',kultur:'yeni bir şey öğrendi',film:'film izledi',boss:'bossa vurdu'};
const akSekme=()=>`<div class="iki">${[['akis','Akış'],['film','Filmler']].map(([a,n])=>`<button data-ak="${a}" aria-pressed="${akSek===a}">${n}</button>`).join('')}</div>`;
/* film tepkileri eskimesin diye ileri tarihle yazilir; veri katmani son gunleri okur */
const FTAR='9999-12-31';
function tepkiler(id,sahibi,liste,tar){return liste.map(([i,f])=>{const k=S.react[id]||{},n=Object.values(k).filter(x=>x===i).length,y=AILE&&f==='Vay amk'?'Vay be':f;return sahibi===ME?(n?`<span class="laf">${y} ${n}</span>`:''):`<button data-r="${id}|${i}|${tar}" aria-pressed="${k[ME]===i}">${y}${n?' '+n:''}</button>`}).join('')}
function vFilm(){const f=S.film.find(f=>f.u===ME&&f.g===S.day),by=new Map();for(const x of[...S.film].sort((a,b)=>b.d-a.d||b.s-a.s)){if(!S.players.some(p=>p.id===x.u))continue;const k=x.ad.trim().toLocaleLowerCase('tr').replace(/\s+/g,' ');(by.get(k)??by.set(k,[]).get(k)).push(x)}
return`<div style="padding-block:18px">${akSekme()}<h2 style="font-size:26px;margin:18px 0 8px">Kim ne izledi?</h2><div class="filmk">${f?`<div class="r"><div><b>Bugünkü filmin</b><p>${esc(f.ad)} ${yildiz(f.p)}</p></div><button data-filmsil>Geri al</button></div>`:open==='film'?`<div class="r"><div><h3>Film ekle</h3></div><button data-kapat>Kapat</button></div><form class="f" data-task="film" novalidate>${FORM.film()}${hataHtml()}<button class="go">Paylaş</button></form>`:'<button class="go" data-open="film">+ Film ekle</button>'}</div>
${by.size?'':'<p>Henüz film yok. İlk filmi sen ekle.</p>'}${[...by.values()].map(l=>{const o=l.reduce((s,x)=>s+x.p,0)/l.length;return`<article class="film"><div class="fb"><h3>${esc(l.at(-1).ad)}</h3><b>${o.toLocaleString('tr',{maximumFractionDigits:1})}<small> / 5</small></b></div>${l.map(x=>{const p=S.players.find(p=>p.id===x.u);return`<div class="fi"><p><span class="sw2" style="background:${p.c}"></span><b>${esc(p.ad)}</b> ${yildiz(x.p)} <small>${fmt(x.g,{day:'numeric',month:'long'})}</small></p>${x.y?`<p class="yorum">${esc(x.y)}</p>`:''}<div class="row">${tepkiler(p.id+'.'+x.g+'.film',p.id,FLAF,FTAR)}</div></div>`}).join('')}</article>`}).join('')}</div>`}
const vitAcik=()=>bitenler().length>0&&(vit||!aktif());
function vAkis(){if(akSek==='film')return vFilm();const ev=[];for(let i=0;i<2;i++){const d=add(S.day,-i);for(const p of S.players)for(const[t,x]of Object.entries(log(p.id,d).t))ev.push({id:p.id+'.'+d+'.'+t,p,t,x,d,o:-i*1e6+x.s});for(const f of S.film)if(f.g===d){const p=S.players.find(p=>p.id===f.u);if(p)ev.push({id:p.id+'.'+d+'.film',p,t:'film',x:{v:`${f.ad} ${yildiz(f.p)}${f.y?' '+f.y:''}`},d,o:-i*1e6+f.s})}}
for(const b of S.boss){const p=S.players.find(p=>p.id===b.u),k=String(b.h),h=`${k.slice(0,4)}-${k.slice(4,6)}-${k.slice(6)}`;if(p)for(const[g,x]of Object.entries(b.a||{})){const d=add(h,g-1),i=diff(d,S.day);if(i===0||i===1)ev.push({id:p.id+'.'+d+'.boss',p,t:'boss',x:{v:`${x.n} ${gorevi(h).br}`},d,o:-i*1e6+x.s})}}
ev.sort((a,b)=>b.o-a.o);
return `<div style="padding-block:18px">${akSekme()}<h2 style="font-size:26px;margin:18px 0 8px">Kim ne yaptı?</h2>${ev.length?'':'<p>Henüz kayıt yok. İlk görevi yapan buraya düşer.</p>'}${ev.slice(0,30).map(e=>`<div class="ev"><p><b>${esc(e.p.ad)}</b> ${EY[e.t]}: ${esc(e.x.v)} <small style="color:var(--dim)">${e.d===S.day?'bugün':'dün'}</small></p>${tepkiler(e.id,e.p.id,e.t==='film'?FLAF:LAF,e.t==='film'?FTAR:e.d)}</div>`).join('')}</div>`}
function vAyar(){const sus=me().sus===S.day;return `<div class="ayar"><h2>Ayarlar</h2>
<div class="task"><div class="r"><div><h3>Bugün beni dürtmeyin</h3><p>Yarın kendiliğinden kapanır.</p></div><button data-sus aria-pressed="${sus}">${sus?'Açık':'Kapalı'}</button></div></div>
<div class="task"><h3>İngilizce seviyem</h3><p>Günün kelimesi bu seviyeden gelir.</p>${sevSec()}</div>
<div class="task"><h3>Kültür alanlarım</h3><p>En az ${ALAN.az}, en fazla ${ALAN.cok} alan. Her gün bunlardan 3 konu çıkar, birini seçersin.</p>${alanSecim()}</div>
<div class="task"><div class="r"><div><h3>Görev sahneleri</h3><p>Görevi bitirince kendiliğinden oynar. Sadece bu cihaz için geçerli.</p></div><button data-sahneler aria-pressed="${!RM}">${RM?'Kapalı':'Açık'}</button></div></div>
<div class="task"><div class="r"><div><h3>Aile yanında modu</h3><p>Bosslar küfürsüz konuşur. Sadece bu cihaz için geçerli.</p></div><button data-aile aria-pressed="${AILE}">${AILE?'Açık':'Kapalı'}</button></div></div>
<div class="task"><div class="r"><div><h3>Yedek al</h3><p>Bütün grubun kayıtlarını tek dosya olarak indirir.</p></div><button data-yedek>İndir</button></div></div>
<div class="task"><div class="r"><div><h3>Çıkış yap</h3><p>${esc(me().ad)} olarak giriş yaptın.</p></div><button data-cikis>Çıkış</button></div></div>
<h2 style="margin-top:28px">Ana ekrana ekle</h2><dl><dt>iPhone</dt><dd>Siteyi Safari'de aç, paylaş düğmesine bas, "Ana Ekrana Ekle"yi seç.</dd><dt>Android</dt><dd>Chrome'da sağ üstteki üç noktaya bas, "Ana ekrana ekle"yi seç.</dd></dl>
<h2 style="margin-top:28px">Kurallar</h2><dl><dt>Zincir</dt><dd>Günde en az 3 görev zinciri korur. Ayda 2 dondurma hakkın var, kaçırdığın günde kendiliğinden harcanır. Gün gece 04.00'te biter.</dd><dt>Yarış</dt><dd>Her görev 10 metre. Beşini de yaparsan +10 metre. Haftalık bitiş 210 metre, en uzağa giden kazanır.</dd><dt>Kitap</dt><dd>Kaldığın sayfayı yazarsın, en az 10 sayfa sayılır. Çok okumak fazla metre vermez ama kitabını bitirir, biten kitap vitrine girer.</dd><dt>İngilizce</dt><dd>Öğrendiğin kelime 1, 3 ve 7 gün sonra sana tekrar sorulur.</dd><dt>Yan görevler</dt><dd>Her gün herkese aynı 3 görev gelir, birini değiştirebilirsin. Zinciri ve metreyi etkilemez, bossa 5'er hasar verir. Haftanın ilk filmi 15 hasar verir, filmleri Akış içindeki Filmler sekmesinden eklersin.</dd><dt>Boss</dt><dd>Cuma-cumartesi görev önerilir, pazar oylanır ve "Varım" denir. En az 3 kişi ve grubun yarısı varsa savaş pazartesi başlar. Bossun canı sadece "Varım" diyenlere göre hesaplanır. Final pazar 21.00'de. Yenerseniz bir üst boss, yenemezseniz aynı boss gelir.</dd><dt>Dürtme</dt><dd>21.00'den sonra 3 görevin altında kalan dürtülebilir. Uyanıp 3'e tamamlarsa ikiniz de 5 metre alırsınız.</dd><dt>Yarış süresi</dt><dd>Katılım 2 hafta üst üste %70'i geçerse yarış 2 haftalık olur, %50'nin altına düşerse haftalığa döner. Haftalıkta 2 hafta üst üste %50'nin altında kalırsa bitiş 140 metreye iner.</dd></dl></div>`}
function chrome(){document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===tab));
$('#date').textContent=fmt(S.day,{weekday:'long',day:'numeric',month:'long'});
$('#stage').hidden=['boss','akis','ayar'].includes(tab);arena();if($('#stage').hidden)return;$('#stage').classList.toggle('tall',tab==='pist');$('#stage').classList.toggle('night',tab==='pist'?S.late:['spor','kultur'].includes(sahne));
if(tab==='pist'){$('#stage').classList.remove('levha');const r=yarislar().at(-1),o=sira(r);$('#ch').textContent=o[0].m>=r.fin?`${o[0].p.ad} bitişi geçti`:o[0].m?`${o[0].p.ad} önde`:'Herkes başlangıçta';$('#cp').textContent=`${r.deneme?'Deneme turu, ':''}bitiş ${r.fin} metre`;
$('#sw').innerHTML=[['grup','Tüm pist'],['araba','Arabam']].map(([a,n])=>`<button data-cam="${a}" aria-pressed="${cam===a}">${n}</button>`).join('')}
else{const kt=aktif(),vt=bitenler(),c=sahne==='kitap'?S.kitap.length:total(me(),sahne),h=HEDEF[sahne],n=mod(c,h),son=notlar(me(),sahne).at(-1)||'';
const[a,b]={satranc:[n===23?'Mat!':`${n}. hamle / 23`,'Ölümsüz Oyun, Londra 1851'],spor:sporTur(son)==='halter'?[`${20+5*n} kilo`,`${n}. antrenman / 30, her gün 5 kilo artar`]:[son,`${n}. antrenman / 30`],kitap:[kt?kt.ad:vt.length?'Sıradaki kitabını seç':'Kitabını ekle',(kt?`${kt.sf} / ${kt.top} sayfa`:'Biten kitap rafa girer')+(vt.length?`, raftaki kitap: ${vt.length}`:'')],ingilizce:[n===30?'Kule bitti!':`${n}. tuğla / 30`,son?`Son kelime: ${son.split(':')[0]}`:'Her kelime kuleye bir tuğla'],kultur:[n===30?'Harita açıldı!':`${n}. yer / 30`,'Her gün haritada yeni bir yer açılır']}[sahne];
$('#ch').textContent=n||sahne==='kitap'?a:'Henüz başlamadı';$('#cp').textContent=b;
$('#sw').innerHTML=((sahne==='kitap'?sonOkuma():c)?'<button data-replay>Tekrar izle</button>':'')+T.map(t=>`<button data-sahne="${t.id}" aria-pressed="${sahne===t.id}">${t.ad}</button>`).join('');if(sahne==='kitap'&&vt.length&&aktif())$('#sw').insertAdjacentHTML('afterbegin',`<button data-vit aria-pressed="${vit}">${vit?'Masaya dön':'Vitrin'}</button>`);$('#stage').classList.toggle('levha',sahne==='kitap'&&vt.length>0);if(sahne==='kitap'&&vit&&aktif()){$('#ch').textContent='Kitap vitrinin';$('#cp').textContent=`${vt.length} kitap bitti${vt.length>8?', son 8 tanesi burada':''}`}}}
/* yeniden cizerken yarim kalan form silinmesin */
function draw(){if(!me())return;const eski={};for(const f of document.querySelectorAll('form.f'))eski[f.dataset.task]=Object.fromEntries([...f.elements].filter(x=>x.tagName==='INPUT').map(x=>[x.type==='radio'?x.name+x.value:x.id,[x.value,x.checked]]));const odak=document.activeElement?.id,sec=odak&&document.activeElement.selectionStart;
if(open&&log(ME,S.day).t[open])open=null;
$('#view').innerHTML={gorev:vGorev,pist:vPist,boss:vBoss,akis:vAkis,ayar:vAyar}[tab]();for(const y of document.querySelectorAll('form.f')){const q=eski[y.dataset.task];if(q)[...y.elements].forEach(x=>{if(x.tagName!=='INPUT')return;const e=q[x.type==='radio'?x.name+x.value:x.id];if(e){if(x.type!=='radio')x.value=e[0];x.checked=e[1]}})}
if(odak){const o=document.getElementById(odak);if(o&&o!==document.activeElement&&o.closest('form.f')){o.focus({preventScroll:true});try{o.setSelectionRange(sec,sec)}catch{}}}
chrome();G?.sync()}
function go(t){if(tab==='boss'&&arFin){arFin='';arKey=''}tab=t;err='';history.replaceState(null,'','#'+t);draw()}
/* ---------- OLAYLAR ---------- */
document.addEventListener('click',e=>{/* satirin tamami basilabilir */
const b=e.target.closest('button')||(e.target.closest('a,form')?null:e.target.closest('.task .r')?.querySelector('[data-open]'));if(!b)return;const d=b.dataset;
if(d.tab)go(d.tab);
else if(d.varim)varim(d.varim);
else if(d.oy)oyVer(d.oy);
else if(d.final){const h=pzt(S.day);finalOyna(d.final==='bu'?h:add(h,-7))}
else if('konustur' in d)$('#af').contentWindow?.Savas?.konus();
else if('aile' in d){AILE=!AILE;depo('zincir-aile',AILE?'1':'0');draw()}
else if(d.open){open=d.open;err='';uyari=null;birak=false;if(open!=='film')sahne=open;draw();$('form.f input')?.focus({preventScroll:true})}
else if('kapat' in d){open=null;err='';uyari=null;draw()}
else if(d.yan){const k=yanim(),v=k.y.includes(d.yan);yanYaz({y:v?k.y.filter(x=>x!==d.yan):[...k.y,d.yan],e:k.e,n:k.n});if(!v)toast(S.day>=R.basla&&S.day<CEP.boss?`Eline sağlık. +${CEP.yan} cephane.`:oldu(pzt(S.day))&&benimB(pzt(S.day)).v?`Eline sağlık. Bossa -${CEP.yan}.`:'Eline sağlık.')}
else if(d.yandeg){const k=yanim(),var_=[...yanGun(S.day),...yanGun(add(S.day,-1))].map(x=>x.id);if(k.e||k.y.includes(d.yandeg))return;const y=sirala(YAN.filter(x=>!var_.includes(x.id)),x=>S.day+x.id)[0];yanYaz({y:k.y,e:d.yandeg,n:y.id})}
else if(d.undo==='kitap'&&log(ME,S.day).t.kitap?.b){const gun=S.day,x=log(ME,gun).t.kitap,k=S.kitap.find(k=>k.id===x.b);delete wlog(ME,gun).t.kitap;if(k){k.sf=Math.max(0,k.sf-x.n);k.bit=0;k.bir=false}open='kitap';draw();const{id,u,...kk}=k||{};(k?Veri.kitapGeri(gun,id,kk):Veri.geri(gun,'kitap')).catch(ters)}
else if('birak' in d){if(!birak){birak=true;return draw()}birak=false;const k=aktif();if(k){k.bir=true;draw();Veri.kitapBirak(k.id).catch(ters)}}
else if('filmsil' in d){const gun=S.day;S.film=S.film.filter(f=>!(f.u===ME&&f.g===gun));draw();Veri.filmSil(gun).catch(ters);bossEsle()}
else if(d.sev){me().sev=d.sev;draw();Veri.ayar({sev:d.sev}).catch(ters)}
else if(d.alan){const p=me(),v=p.alan.includes(d.alan);if(v&&tab==='ayar'&&p.alan.length<=ALAN.az)return toast(`En az ${ALAN.az} alan kalmalı. Önce yenisini ekle.`);if(!v&&p.alan.length>=ALAN.cok)return toast(`En fazla ${ALAN.cok} alan seçebilirsin. Önce birini kaldır.`);p.alan=v?p.alan.filter(a=>a!==d.alan):[...p.alan,d.alan];if(tab==='gorev')alanSec=true;draw();Veri.ayar({alan:p.alan}).catch(ters)}
else if(d.konu){konuSec=d.konu;err='';draw();$(kendi()?'#f-kon':'#f-not')?.focus({preventScroll:true})}
else if('alantamam' in d){alanSec=false;draw()}
else if(d.tek){const[w,c]=d.tek.split('|');tek[w]=c;draw();toast(w===c?'Doğru, hatırladın.':`Olmadı. ${w}: ${esc(SZ[w].tr)}`)}
else if(d.gec){const p=me(),x=gunKelime();if(!x)return;uyari=null;err='';const y={bil:[...p.bil,x.w].slice(-600),bild:S.day};Object.assign(p,y);draw();Veri.ayar(y).catch(ters)}
else if(d.undo){const gun=S.day;delete wlog(ME,gun).t[d.undo];open=d.undo;draw();Veri.geri(gun,d.undo).catch(ters)}
else if('vit' in d){vit=!vit;G?.resetCam();chrome();G?.wake()}
else if(d.ak){akSek=d.ak;open=null;err='';draw()}
else if(d.sahne){sahne=d.sahne;vit=false;/* gorev de acilir; yarim yazilmis form varsa ona dokunma */const f=$('form.f'),dolu=f&&[...f.elements].some(x=>x.tagName==='INPUT'&&(x.type==='radio'?x.checked!==x.defaultChecked:x.value!==x.defaultValue));if(tab==='gorev'&&!dolu&&!log(ME,S.day).t[sahne]){open=sahne;err='';uyari=null;birak=false}draw()}
else if(d.cam){cam=d.cam;G?.resetCam();chrome();G?.wake()}
else if(b.id==='skip')G?.skip();
else if('replay' in d)G?.play(sahne,null,true);
else if(d.r){const[i,n,g]=d.r.split('|'),k=S.react[i]??={},y=k[ME]===+n?null:+n;if(y===null)delete k[ME];else k[ME]=y;draw();Veri.tepki(i,g,y).catch(ters)}
else if(d.nudge){const p=S.players.find(x=>x.id===d.nudge),gun=S.day;wlog(p.id,gun).n.push(ME);draw();Veri.durt(p.id,gun).catch(ters);
toast(`${esc(p.ad)} dürtüldü. <a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(p.ad+', zinciri bozuyorsun! Kalk, '+(R.zincir-cnt(p.id,gun))+' görevin kaldı. '+location.href.split('#')[0])}">WhatsApp'ta da yaz</a>`,8000)}
else if('sus' in d){const v=me().sus===S.day?'':S.day;me().sus=v;draw();Veri.ayar({sus:v}).catch(ters)}
else if('sahneler' in d){RM=!RM;try{localStorage.setItem('zincir-sahne',RM?'kapali':'acik')}catch{}draw()}
else if('yedek' in d)Veri.yedek().then(o=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));a.download=`zincir-yedek-${S.day}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);toast('Yedek indirildi.')}).catch(ters);
else if('cikis' in d)Veri.cikis()});
/* sunucu kabul etmezse haber ver; canli kayit ekrani kendisi duzeltir */
const ters=e=>{toast(esc(e.tr||'Kaydedilemedi, tekrar dene.'),6000);if(sonVeri)tazele()};
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
const id=f.dataset.task;if(!id)return;gonder(id,f)});
async function gonder(id,f){if(id==='vurus'||id==='oneri')return bossGonder(id,f);
const[v,er,ek]=deger(id,new FormData(f));if(er){err=er;uyari=null;draw();return}
const gun=S.day,dk=saat().dk;
if(id==='ingilizce'&&uyari?.c!==v){const b=f.querySelector('.go');b.disabled=true;b.textContent='Kontrol ediliyor...';const l=await gramer(v.slice(v.indexOf(':')+2));if(S.day!==gun||log(ME,gun).t.ingilizce)return;if(l.length){uyari={c:v,l};err='';draw();return}}
err='';uyari=null;
if(id==='film'){const o={ad:v,p:ek.p,y:ek.y,s:dk};S.film.push({...o,u:ME,g:gun});open=null;draw();Veri.film(gun,o).catch(ters);bossEsle();return toast('Filmin listeye düştü.')}
if(id==='kitap'){wlog(ME,gun).t.kitap={v,s:dk,n:ek.n,b:ek.id};const i=S.kitap.findIndex(k=>k.id===ek.id),y={id:ek.id,...ek.k};if(i<0)S.kitap.push(y);else S.kitap[i]=y;Veri.kitapOku(gun,v,dk,ek.id,ek.k,ek.n).catch(ters)}
else{wlog(ME,gun).t[id]={v,s:dk};Veri.gorev(gun,id,v,dk).catch(ters)}
const n=cnt(ME,gun);open=null;sahne=id;draw();const son=()=>toast(n===5?'Beşte beş! Bugün 60 metre.':n===3?'Zincir kurtuldu. +10 metre.':'+10 metre.');G?G.play(id,son):son()}
addEventListener('keydown',e=>e.key==='Escape'&&G?.skip());
addEventListener('hashchange',()=>{hash();draw()});
/* sahneler varsayilan olarak oynar; cihaz basina Ayarlar'dan kapatilir */
let RM=false;try{RM=localStorage.getItem('zincir-sahne')==='kapali'}catch{}
/* ---------- 3D ---------- */
let G=null;
function gl(){const t=THREE;t.ColorManagement.legacyMode=false;t.ColorManagement.enabled=true;const cv=$('#cv'),rr=new t.WebGLRenderer({canvas:cv,antialias:true});rr.setPixelRatio(Math.min(devicePixelRatio,1.75));rr.shadowMap.enabled=true;rr.outputEncoding=t.sRGBEncoding;
/* cizgi film cizimi: isik 3 basamak, her modelin cevresinde murekkep konturu */
const grad=new t.DataTexture(new Uint8Array([120,120,185,255,255]),5,1,t.RedFormat);grad.minFilter=grad.magFilter=t.NearestFilter;grad.needsUpdate=true;
const toon=({roughness,metalness,flatShading,...o})=>new t.MeshToonMaterial({gradientMap:grad,...o}),M=(c,o={})=>toon({color:c,...o});
const inkC={},ink=w=>inkC[w]??=(()=>{const m=new t.MeshBasicMaterial({color:0x26221f,side:t.BackSide});m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\ntransformed+=normalize(normal)*${w.toFixed(4)};`)};m.customProgramCacheKey=()=>'ink'+w;return m})();
const KW={satranc:.02,spor:.02,kitap:.024,ingilizce:.045,kultur:.018,pist:.05};let kw=.02;
function soft(g){const o=g.clone(),p=o.attributes.position,n=o.attributes.normal,h={};for(let i=0;i<p.count;i++){const k=p.getX(i).toFixed(3)+','+p.getY(i).toFixed(3)+','+p.getZ(i).toFixed(3);(h[k]??=[new t.Vector3(),[]])[1].push(i);h[k][0].add(new t.Vector3().fromBufferAttribute(n,i))}for(const[v,ix]of Object.values(h)){v.normalize();ix.forEach(i=>n.setXYZ(i,v.x,v.y,v.z))}return o}
const SFT={};function kontur(g){const q=g.parameters,ty=g.type;if(/Plane|Circle|Ring/.test(ty))return null;if(ty==='BoxGeometry'&&Math.min(q.width,q.height,q.depth)<.09)return null;if(ty==='BoxGeometry'&&!g.ozel){const k=[q.width,q.height,q.depth].join();return SFT[k]??=soft(g)}return g.soft??=soft(g)}
const mesh=(g,m,x=0,y=0,z=0)=>{const q=g.parameters;if(/Cylinder|Cone/.test(g.type)&&q.radialSegments<9&&!g.duz){const f=g.toNonIndexed();f.computeVertexNormals();f.type=g.type;f.parameters=q;f.duz=1;g=f}const a=new t.Mesh(g,m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;const k=kontur(g);if(k){const c=new t.Mesh(k,ink(kw));c.ink=1;a.add(c)}return a};
const box=(w,h,d,m,x,y,z)=>mesh(new t.BoxGeometry(w,h,d),m,x,y,z);
function world(bg,sz){const s=new t.Scene();s.background=new t.Color(bg);const h=new t.HemisphereLight(0xffffff,0xd8cfc6,.34),l=new t.DirectionalLight(0xfff8ec,.72);l.position.set(-sz*.7,sz*1.3,sz*.6);l.castShadow=true;l.shadow.mapSize.set(1024,1024);const c=l.shadow.camera;c.left=c.bottom=-sz;c.right=c.top=sz;c.far=sz*5;l.shadow.bias=-.002;l.shadow.normalBias=.04;s.add(h,l,l.target);return{s,h,l}}
const ease=x=>x<.5?2*x*x:1-(2-2*x)**2/2,cl=x=>Math.max(0,Math.min(1,x));
const camr=new t.PerspectiveCamera(38,1,.1,600);let yaw=0,until=0,anims=[],busy=false,shot=null,onEnd=null,ps=[];const wake=(d=300)=>until=Math.max(until,performance.now()+d);
const run=(dur,fn,done)=>{if(RM&&!busy){fn(1);done?.();wake();return}const a={t0:performance.now(),dur,fn,done};anims.push(a);wake(dur+300)};
const seq=(st,done)=>{const a=st.shift();a?run(a[0],a[1]||(()=>{}),()=>{a[2]?.();seq(st,done)}):done?.()};
const say=(h,p='')=>{$('#ch').textContent=h;$('#cp').textContent=p};
/* parcaciklar: toz, kiymik, konfeti */
const pg=new t.IcosahedronGeometry(1,1),pm=M(0xf2ebdd);
function burst(sc,x,y,z,cols,n,sp,o={}){const k=(o.size||.12)*1.1;for(let i=0;i<9;i++){const m=mesh(pg,pm),a=i/9*6.283+Math.random()*.5,w=(o.w||.6)*.55;m.castShadow=false;m.position.set(x+Math.cos(a)*w,y,z+Math.sin(a)*w);m.v=new t.Vector3(Math.cos(a)*sp*.3,sp*.07,Math.sin(a)*sp*.3);m.l=m.L=.75+Math.random()*.35;m.z=k*(.7+Math.random()*.6);m.scale.setScalar(.001);sc.s.add(m);m.sc=sc.s;ps.push(m)}}
const konfeti=()=>{};
function parts(dt){for(const m of ps){m.l-=dt;m.v.multiplyScalar(Math.exp(-2.4*dt));m.position.addScaledVector(m.v,dt);const q=m.l/m.L;m.scale.setScalar(Math.max(.001,m.z*Math.min(1,(1-q)*6)*Math.min(1,q*1.6)));if(m.l<=0)m.sc.remove(m)}ps=ps.filter(m=>m.l>0)}
/* satranc */
kw=KW.satranc;const C=world(0xcfdcd9,9);{const w=M(0xf1e3c6),b=M(0xb08a62),g=new t.PlaneGeometry(1,1);for(let i=0;i<64;i++){const x=i%8,z=i>>3,m=mesh(g,(x+z)%2?b:w,x-3.5,0,z-3.5);m.rotation.x=-Math.PI/2;m.castShadow=false;C.s.add(m)}C.s.add(box(9,.6,9,M(0x6d4a33),0,-.31,0));const f=mesh(new t.CircleGeometry(70,40),M(0xcfdcd9),0,-.64,0);f.rotation.x=-Math.PI/2;C.s.add(f)}
const yum=p=>{const o=[p[0]];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]];if(i)o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25]);else o.push(a);if(i<p.length-2)o.push([a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(p.at(-1));return o},lathe=(...p)=>new t.LatheGeometry(yum(yum(p)).map(([x,y])=>new t.Vector2(x,y)),30),base=[[.001,0],[.36,0],[.37,.09],[.29,.17],[.21,.26]];
const sekil=(p,d)=>{const h=new t.Shape();p.forEach((q,i)=>i?q.length>2?h.quadraticCurveTo(...q):h.lineTo(...q):h.moveTo(...q));return new t.ExtrudeGeometry(h,{depth:d,bevelEnabled:true,bevelSize:.03,bevelThickness:.035,bevelSegments:2,curveSegments:8}).translate(0,.22,-d/2)};
const AT=sekil([[-.24,0],[.25,0],[.24,.2,.12,.34],[.06,.44,.17,.46],[.3,.4,.37,.36],[.46,.36,.46,.47],[.44,.58,.3,.7],[.2,.8,.17,.9],[.1,1.06],[.03,.92],[-.3,.86,-.33,.5],[-.34,.2,-.24,0]],.2),YELE=sekil([[.0,.97],[-.16,.97],[-.17,.88],[-.3,.85],[-.28,.75],[-.4,.68],[-.36,.58],[-.45,.48],[-.38,.38],[-.43,.25],[-.3,.16],[-.26,.5],[-.24,.8,.0,.9]],.1);
/* halka: taslarin hatlarini cizen ince cizgi */
const hal=(y,r,k=.016)=>new t.TorusGeometry(r,k,6,32).rotateX(Math.PI/2).translate(0,y,0),top_=(y,r)=>new t.SphereGeometry(r,20,14).translate(0,y,0);
const tac=(n,R,y,r)=>Array.from({length:n},(_,i)=>new t.SphereGeometry(r,10,8).translate(Math.cos(i/n*6.283)*R,y,Math.sin(i/n*6.283)*R)),burc=Array.from({length:6},(_,i)=>new t.BoxGeometry(.15,.17,.13).translate(0,.99,.235).rotateY(i/6*6.283));
const ayak=[hal(.1,.375),hal(.27,.215)];
const PG={p:{g:[lathe(...base,[.12,.42],[.12,.5],[.001,.5]),top_(.68,.2)],l:[...ayak,hal(.5,.17,.03)]},
r:{g:[lathe(...base,[.21,.62],[.3,.74],[.3,.91],[.001,.91]),...burc],l:[...ayak,hal(.74,.3)]},
n:{g:[lathe(...base,[.24,.3],[.001,.3]),AT],l:[ayak[0],YELE]},
b:{g:[lathe(...base,[.13,.6],[.12,.72],[.21,.86],[.2,1.02],[.07,1.2],[.001,1.22]),top_(1.27,.07)],l:[...ayak,hal(.72,.17,.03),new t.CylinderGeometry(.19,.19,.035,26).rotateZ(.75).translate(.035,1.03,0)]},
q:{g:[lathe(...base,[.14,.75],[.14,.95],[.2,1.15],[.31,1.36],[.2,1.34],[.001,1.36]),top_(1.47,.1),...tac(8,.28,1.4,.055)],l:[...ayak,hal(.92,.19,.032),hal(1.02,.17)]},
k:{g:[lathe(...base,[.16,.8],[.16,1],[.21,1.18],[.28,1.38],[.2,1.45],[.001,1.5]),new t.BoxGeometry(.11,.42,.11).translate(0,1.68,0),new t.BoxGeometry(.34,.11,.11).translate(0,1.71,0)],l:[...ayak,hal(.97,.21,.032),hal(1.07,.19),hal(1.38,.285)]}};
const MAT=[M(0x4b4a52),M(0xfdf6e6)],LN=[new t.MeshBasicMaterial({color:0xb9b4ad}),new t.MeshBasicMaterial({color:0x7a5f45})];
let brd={},hep=[];const sq=s=>[s.charCodeAt(0)-100.5,4.5-+s[1]];
const pc=(k,w,s)=>{const g=new t.Group(),b=new t.Group();PG[k].g.forEach(q=>{const m=mesh(q,MAT[w]);m.receiveShadow=false;b.add(m)});PG[k].l.forEach(q=>b.add(new t.Mesh(q,LN[w])));if(k==='n')b.rotation.y=w?.3:Math.PI-.3;g.add(b);const[x,z]=sq(s);g.position.set(x,0,z);g.k=k;g.w=w;C.s.add(g);hep.push(g);brd[s]=g};
function setBoard(n){hep.forEach(g=>C.s.remove(g));hep=[];brd={};[...'rnbqkbnr'].forEach((k,i)=>{const f='abcdefgh'[i];pc(k,1,f+1);pc('p',1,f+2);pc(k,0,f+8);pc('p',0,f+7)});
UCI.slice(0,Math.min(n*2,45)).forEach(m=>{const a=m.slice(0,2),b=m.slice(2);if(brd[b])C.s.remove(brd[b]);brd[b]=brd[a];delete brd[a];const[x,z]=sq(b);brd[b].position.set(x,0,z)});if(n===23)fall(1)}
const bk=()=>Object.values(brd).find(g=>g.k==='k'&&!g.w),fall=p=>{const g=bk(),[x]=sq('d8');g.rotation.z=-1.5*p*p*p;g.position.y=.26*p*p*p;g.position.x=x+.1*p};
const kare=[0xe7c65a,0xd9875f].map((c,i)=>{const m=new t.Mesh(new t.PlaneGeometry(1,1),new t.MeshBasicMaterial({color:c,transparent:true,opacity:0}));m.rotation.x=-Math.PI/2;m.position.y=.008+i*.002;C.s.add(m);return m});
const AD={p:'piyon',n:'at',b:'fil',r:'kale',q:'vezir',k:'şah'},IT={p:'piyonu',n:'atı',b:'fili',r:'kaleyi',q:'veziri'},out=x=>1-(1-x)**3;
const kadraj=(x0,z0,x1,z1,L)=>{const mx=(x0+x1)/2,mz=(z0+z1)/2,d=(6.6+L*.55)*(camr.aspect<1?1.1:1),yon=mx>0?.5:-.5;return[mx+Math.sin(yon)*d,d*.72,mz+Math.cos(yon)*d,mx,.45,mz]};
function hop(i,done){const m=UCI[i];if(!m)return done?.();const a=m.slice(0,2),b=m.slice(2),g=brd[a],v=brd[b],[x0,z0]=sq(a),[x1,z1]=sq(b),dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,c=kadraj(x0,z0,x1,z1,L),hi=g.k==='n'?1.9:v?.25:.55,dur=cl(1-1.05/L);delete brd[a];brd[b]=g;
say(`${g.w?'Beyaz':'Siyah'} ${AD[g.k]} ${v?IT[v.k]+' alıyor':b+' karesine gidiyor'}`,`${Math.floor(i/2)+1}. hamle`);shot=()=>c;kare[0].position.x=x0;kare[0].position.z=z0;kare[1].position.x=x1;kare[1].position.z=z1;
const yol=q=>g.position.set(x0+dx*q,hi,z0+dz*q),st=[[950,p=>kare[0].material.opacity=.85*cl(p*2-1)],[380,p=>{g.position.y=hi*ease(p);kare[1].material.opacity=.85*p}]];
if(!v)st.push([500+L*70,p=>yol(ease(p))],[190,p=>{g.position.y=hi*(1-p*p)}]);
else st.push([dur>.05?380+L*60:10,p=>yol(ease(p)*dur)],[260,p=>{yol(dur-.05*Math.sin(p*Math.PI/2));g.rotation.set(-uz*.1*p,0,ux*.1*p)}],
[620,p=>{const f=p*p,k=ease(cl(p*1.5));v.position.set(x1+ux*.45*out(p),.16*f,z1+uz*.45*out(p));v.rotation.set(uz*1.45*f,0,-ux*1.45*f);yol(dur-.05+(1.05-dur)*k);g.rotation.set(-uz*.1*(1-k),0,ux*.1*(1-k));if(p>.6)v.scale.setScalar(Math.max(.001,1-ease((p-.6)/.4)))},()=>{C.s.remove(v);yol(1);g.rotation.set(0,0,0)}],[200,p=>{g.position.y=hi*(1-p*p)}]);
st.push([500,()=>{g.position.set(x1,0,z1)}],[250,p=>kare.forEach(q=>q.material.opacity=.85*(1-p))]);seq(st,done)}
function playChess(n){setBoard(n-1);hop(n*2-2,()=>{if(n<23)return hop(n*2-1,()=>{shot=null;say(`${n}. hamle tamam`,`Mata ${23-n} hamle kaldı`);seq([[1500]],finish)});
const{x,z}=bk().position;say('Siyah şahın kaçacak yeri yok','23. hamle');shot=()=>[x+1.5,5.4,z+4.4,x+.5,.5,z];seq([[1500],[1700,fall],[420,p=>{bk().rotation.z=-1.5+.07*Math.sin(p*Math.PI)},()=>say('Mat! Beyaz kazandı','23 günde Ölümsüz Oyun')],[1900],[10,()=>{},()=>shot=null],[1500]],finish)})}
/* kitap */
kw=KW.kitap;
const B=world(0x3f8f8a,9);const shelfG=new t.Group(),openG=new t.Group();{const f=mesh(new t.PlaneGeometry(80,40),M(0x9c5a35),0,-.3,0);f.rotation.x=-Math.PI/2;B.s.add(f,box(80,30,.4,M(0x4a9d97),0,14,-6.6),shelfG,openG);
/* isikli vitrin: iki raf, kitaplarin onu doner */
const W=M(0x6f3a20),W2=M(0x8a4c2a);B.s.add(box(8.3,5.9,.15,M(0xf3d9a4),0,3.75,-6.3),box(8.7,.3,1.6,W,0,.82,-5.6),box(8.3,.2,1.5,W,0,3.68,-5.6),box(8.7,.34,1.7,W,0,6.68,-5.6),box(.3,5.9,1.6,W2,-4.2,3.75,-5.6),box(.3,5.9,1.6,W2,4.2,3.75,-5.6));for(const y of[3.55,6.47]){const q=new t.Mesh(new t.BoxGeometry(8.0,.07,.1),new t.MeshBasicMaterial({color:0xfff3c4}));q.position.set(0,y,-4.95);B.s.add(q)}
const cup=mesh(new t.CylinderGeometry(.55,.45,1,18),M(0xf6d04d,{flatShading:false}),4.6,.2,-1.6),cof=mesh(new t.CircleGeometry(.48,18),M(0x3a1d10),4.6,.71,-1.6);cof.rotation.x=-Math.PI/2;const hd=mesh(new t.TorusGeometry(.28,.08,8,18),M(0xf6d04d),5.2,.2,-1.6);B.s.add(cup,cof,hd)}
const PW=2.5,PH=3.5,ptx=(()=>{const c=document.createElement('canvas');c.width=256;c.height=360;const x=c.getContext('2d');x.fillStyle='#fdf6e4';x.fillRect(0,0,256,360);x.fillStyle='#857862';for(let i=0;i<19;i++)x.fillRect(28,34+i*15.5,i%6===5?110:200,4);const q=new t.CanvasTexture(c);q.encoding=t.sRGBEncoding;return q})();
const KR=[0xc92a1c,0xf6d04d,0x2f66b8,0xf3efe4,0xd9682b],kRenk=k=>Math.floor(rnd(k.id,'renk')*5);
const mPage=toon({map:ptx,color:0xfffaf0,side:t.DoubleSide,roughness:.9}),mEdge=M(0xeadfc6),cover=M(0xc92a1c);
const SG=16,ZG=5,yaprak=Array.from({length:6},()=>{const m=new t.Mesh(new t.PlaneGeometry(PW,PH,SG,ZG),mPage);m.castShadow=true;m.visible=false;return m});
let lb,rb;{openG.add(box(PW*2+.3,.1,PH+.25,cover,0,-.22,0));lb=box(PW,1,PH,mEdge);rb=box(PW,1,PH,mEdge);openG.add(lb,rb,...yaprak);for(const s of[-1,1]){const p=new t.Mesh(new t.PlaneGeometry(PW,PH),mPage);p.rotation.x=-Math.PI/2;p.receiveShadow=true;openG.add(p);(s<0?lb:rb).top=p}}
/* sayfa numaralari ve kitap ayraci */
const nos=[-1,1].map(x=>{const c=document.createElement('canvas');c.width=128;c.height=56;const q=new t.CanvasTexture(c);q.encoding=t.sRGBEncoding;const m=new t.Mesh(new t.PlaneGeometry(.62,.27),new t.MeshBasicMaterial({map:q,transparent:true}));m.rotation.x=-Math.PI/2;m.c=c;m.q=q;m.x=x;openG.add(m);return m});
function numara(sf){nos.forEach((m,i)=>{const x=m.c.getContext('2d');x.clearRect(0,0,128,56);x.fillStyle='#4b4235';x.font='700 44px "Saira Condensed","Arial Narrow",sans-serif';x.textAlign='center';x.fillText(sf+i,64,44);m.q.needsUpdate=true})}
const ayrac=new t.Group();openG.add(ayrac);ayrac.add(box(.16,.02,PH+.5,M(0xd8402c),.18,0,.12));
/* kapak: renkli zemin, krem levhada buyuk ve koyu baslik, altta muhur */
const KP={};function kapak(k){return KP[k.id+k.ad]??=(()=>{const c=document.createElement('canvas');c.width=520;c.height=750;const x=c.getContext('2d'),r=KR[kRenk(k)],hx='#'+r.toString(16).padStart(6,'0'),koyu=[1,3].includes(kRenk(k)),ink_=koyu?'#26221f':'#fff6e0',mo=Math.floor(rnd(k.id,'motif')*4);x.fillStyle=hx;x.fillRect(0,0,520,750);x.globalAlpha=koyu?.22:.28;x.strokeStyle=x.fillStyle=ink_;x.lineWidth=12;
if(mo===0)for(let i=-8;i<16;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64+380,750);x.stroke()}else if(mo===1)for(let i=0;i<9;i++)for(let j=0;j<13;j++){x.beginPath();x.arc(30+i*58,28+j*58,11,0,7);x.fill()}else if(mo===2)for(let i=1;i<9;i++){x.beginPath();x.arc(260,750,i*92,0,7);x.stroke()}else for(let j=0;j<14;j++){x.beginPath();for(let i=0;i<=8;i++)x.lineTo(i*65,j*58+(i%2?24:-4));x.stroke()}
x.globalAlpha=1;x.lineWidth=7;x.strokeRect(20,20,480,710);x.fillStyle='#fdf6e4';x.fillRect(46,110,428,330);x.strokeStyle='#26221f';x.lineWidth=6;x.strokeRect(46,110,428,330);x.fillStyle='#26221f';x.textAlign='center';let b=112,L;do{b-=4;x.font=`700 ${b}px "Saira Condensed","Arial Narrow",sans-serif`;L=[];let y='';for(const w of k.ad.split(/\s+/)){if(y&&x.measureText(y+' '+w).width>392){L.push(y);y=w}else y=y?y+' '+w:w}L.push(y)}while(b>34&&(L.length*b*1.04>300||L.some(q=>x.measureText(q).width>392)));L.forEach((q,i)=>x.fillText(q,260,275+b*.35+(i-(L.length-1)/2)*b*1.04,400));
const q=new t.CanvasTexture(c);q.encoding=t.sRGBEncoding;q.anisotropy=4;return q})()}
const muhurT=n=>{const c=document.createElement('canvas');c.width=c.height=200;const x=c.getContext('2d');x.fillStyle='#ffcf4a';x.beginPath();x.arc(100,100,98,0,7);x.fill();x.strokeStyle=x.fillStyle='#6b3d10';x.lineWidth=6;x.beginPath();x.arc(100,100,82,0,7);x.stroke();x.textAlign='center';x.font='700 54px "Saira Condensed","Arial Narrow",sans-serif';x.fillText('BİTTİ',100,100);x.font='700 34px "Saira Condensed","Arial Narrow",sans-serif';x.fillText(n+' sayfa',100,140,140);const q=new t.CanvasTexture(c);q.encoding=t.sRGBEncoding;return new t.MeshBasicMaterial({map:q})};
function muhur(k){const g=new t.Group(),a=mesh(new t.CylinderGeometry(.46,.46,.06,36),M(0xffcf4a)),p=new t.Mesh(new t.CircleGeometry(.45,36),muhurT(k.top));a.rotation.x=Math.PI/2;p.position.z=.035;g.add(a,p);return g}
/* kapali kitap: kapak +z'ye, sirt -x'e bakar */
const KW_=2.6,KH=3.75,KT=.72;function kitapModel(k){const g=new t.Group(),m=M(KR[kRenk(k)]),p=new t.Mesh(new t.PlaneGeometry(KW_,KH),new t.MeshBasicMaterial({map:kapak(k)}));p.position.z=KT/2+.004;g.add(box(KW_-.16,KH-.24,KT-.16,mEdge,-.02,0,0),box(KW_,KH,.09,m,0,0,KT/2-.045),box(KW_,KH,.09,m,0,0,-KT/2+.045),box(.1,KH,KT,m,-KW_/2+.05,0,0),p);g.m=muhur(k);g.m.position.set(.72,-1.2,KT/2+.03);g.m.rotation.z=-.16;g.add(g.m);return g}
const YUVA=i=>[-2.95+(i%4)*1.97,i<4?2.02:4.83,-5.5];
function rafa(g,i){const[x,y,z]=YUVA(i);g.position.set(x,y,z);g.scale.setScalar(.56);g.rotation.set(-.06,0,0)}
function thick(n){const L=.08+.5*n/14,Rr=.08+.5*(1-n/14);for(const[b,h,s]of[[lb,L,-1],[rb,Rr,1]]){b.scale.y=h;b.position.set(s*(PW/2+.02),-.17+h/2,0);b.top.position.set(s*(PW/2+.02),-.165+h,0)}nos[0].position.set(-PW+.42,-.158+L,PH/2-.24);nos[1].position.set(PW-.42,-.158+Rr,PH/2-.24);ayrac.position.y=-.15+Math.max(L,Rr);return[L,Rr]}
/* sayfa: on kose once kalkar, kagit kivrilarak donup oturur */
function bend(m,p,L,Rr,ek=0){const a=m.geometry.attributes.position,st=PW/SG;for(let r=0;r<=ZG;r++){const z=(r/ZG-.5)*PH,on=r/ZG,pr=cl(p+Math.sin(p*Math.PI)*.16*(on-.5)),th=Math.PI*pr,cu=(1.25+.25*on)*Math.sin(th);let x=0,y=-.15+Rr+(L-Rr)*pr+ek;for(let i=0;i<=SG;i++){a.setXYZ(r*(SG+1)+i,x,y,z);const u=i/SG,q=th-cu*(u*u*1.25-.3);x+=Math.cos(q)*st;y+=Math.max(0,Math.sin(q))*st*.98}}a.needsUpdate=true;m.geometry.computeVertexNormals()}
let flyB=null,fold=null;function setBook(){for(const g of[flyB,fold])if(g)B.s.remove(g);flyB=fold=null;const k=aktif();shelfG.clear();bitenler().slice(-8).reverse().forEach((b,i)=>{const g=kitapModel(b);g.kid=b.id;rafa(g,i);shelfG.add(g)});openG.visible=!!k;yaprak.forEach(m=>m.visible=false);thick(k?14*k.sf/k.top:0);if(k){cover.color.set(KR[kRenk(k)]);numara(k.sf)}ayrac.visible=!!k;openG.scale.setScalar(1)}
function playBook(){setBook();const x=sonOkuma();if(!x)return finish();const k=S.kitap.find(k=>k.id===x.b),f1=14*Math.min(1,k.sf/k.top),f0=14*Math.max(0,k.sf-x.n)/k.top;openG.visible=true;cover.color.set(KR[kRenk(k)]);numara(k.sf-x.n);const[L,Rr]=thick(f0),last=k.bit&&shelfG.children.find(g=>g.kid===k.id);ayrac.visible=false;if(last)last.visible=false;
/* her 10 sayfa bir yaprak, en fazla 6 */
const Y=Math.max(1,Math.min(6,Math.round(x.n/10))),sure=2300+(Y-1)*480,pay=2000/sure,ara=Y>1?(1-pay)/(Y-1):0;
say(k.ad,`${x.n} sayfa okudun`);let w=0;shot=()=>[3.4-w*5,2.9+Math.sin(w*Math.PI)*.9,4.7,.35-w*.7,.35,.1];
for(let i=0;i<Y;i++){yaprak[i].visible=true;bend(yaprak[i],0,L,Rr,.006*(Y-i))}let son=-1;
seq([[1000],[sure,p=>{w=ease(p);const f=f0+(f1-f0)*w;thick(f);const[a,b]=[lb.scale.y,rb.scale.y];for(let i=0;i<Y;i++){const q=ease(cl((p-i*ara)/pay));bend(yaprak[i],q,a,b,.006*(q<.5?Y-i:i+1))}const nn=Math.round(k.sf-x.n*(1-w));if(nn!==son)numara(son=nn)},()=>{yaprak.forEach(m=>m.visible=false);thick(f1);numara(k.sf);ayrac.visible=!last}],[1200]],()=>{
if(!last){shot=null;say(`${k.sf} / ${k.top} sayfa`,`Bitmesine ${k.top-k.sf} sayfa kaldı`);return seq([[1500]],finish)}
say('Kitap bitti!',k.ad);
/* 1) sol yari sagin ustune kapanir */
const h1=lb.scale.y,h2=rb.scale.y,m=M(KR[kRenk(k)]),sol=new t.Group(),yp=-.17+(h1+h2)/2;fold=new t.Group();fold.add(box(PW+.1,.1,PH+.25,m,PW/2+.05,-.22,0),box(PW-.05,h2,PH,mEdge,PW/2,-.17+h2/2,0),sol);sol.position.y=yp;sol.add(box(PW+.1,.1,PH+.25,m,-PW/2-.05,-.22-yp,0),box(PW-.05,h1,PH,mEdge,-PW/2,-.17+h1/2-yp,0));const kp=new t.Mesh(new t.PlaneGeometry(KW_,KH),new t.MeshBasicMaterial({map:kapak(k)}));kp.rotation.set(Math.PI/2,0,Math.PI,'XYZ');kp.position.set(-PW/2-.05,-.276-yp,0);sol.add(kp);B.s.add(fold);openG.visible=false;
let c=0,d=0,e=0;shot=()=>[lr3(-.6,1.3,c),lr3(4.4,6.0,c),lr3(5.4,3.4,c),lr3(0,1.3,c),0,0];
flyB=kitapModel(k);flyB.visible=false;flyB.rotation.x=-Math.PI/2;flyB.position.set(PW/2+.05,-.27+KT/2,0);B.s.add(flyB);const mz=flyB.m.position.z,[sx,sy,sz]=YUVA(0),n=bitenler().length;
seq([[500],[1100,p=>{const q=ease(p);sol.rotation.z=-Math.PI*q;c=q},()=>{fold.visible=false;flyB.visible=true;flyB.m.visible=false;burst(B,PW/2,.5,1.9,[],6,2,{size:.12})}],[350],
/* 2) muhur basilir */
[420,p=>{flyB.m.visible=true;flyB.m.position.z=mz+2.6*(1-p*p);flyB.m.scale.setScalar(1+.7*(1-p))},()=>{flyB.m.position.z=mz;flyB.m.scale.setScalar(1)}],[180,p=>flyB.scale.setScalar(1-.04*Math.sin(p*Math.PI))],[450],
/* 3) kalkar, kapagini gosterir */
[10,()=>{},()=>{say(k.ad,`${k.top} sayfa, baştan sona`);const a=[1.3,6.0,3.4,1.3,0,0];shot=()=>[lr3(a[0],0,d),lr3(a[1],2.9,d),lr3(a[2],9.4,d),lr3(a[3],0,d),lr3(a[4],2.6,d),lr3(a[5],1.2,d)]}],
[1300,p=>{d=ease(p);flyB.rotation.x=-Math.PI/2*(1-d);flyB.rotation.y=Math.sin(d*Math.PI)*.5;flyB.position.set(lr3(PW/2+.05,0,d),lr3(.09,2.6,d)+Math.sin(d*Math.PI)*.4,lr3(0,1.2,d))}],[1500,p=>flyB.rotation.y=Math.sin(p*Math.PI*2)*.42],
/* 4) vitrindeki bos yerine ucar */
[10,()=>{},()=>{say('Vitrine giriyor',k.ad);shot=()=>[lr3(0,sx*.55,e),lr3(2.9,2.9,e),lr3(9.4,1.6,e),lr3(0,sx,e),lr3(2.6,sy,e),lr3(1.2,sz,e)]}],
[1600,p=>{e=ease(p);const u=ease(cl((p-.1)/.75)),o=cl((p-.85)/.15);flyB.position.set(lr3(0,sx,u),lr3(2.6,sy+.28,u)+Math.sin(u*Math.PI)*.7-.28*o*o,lr3(1.2,sz+.25*(1-o),u));flyB.scale.setScalar(lr3(1,.56,u));flyB.rotation.set(-.06*u,Math.sin(u*Math.PI)*-.5,0)},()=>rafa(flyB,0)],
/* yanindakiler hafifce kipirdar, sonra butun vitrin gorunur */
[520,p=>shelfG.children.forEach((g,i)=>{if(i)g.rotation.z=Math.sin(p*Math.PI*2)*.035*(1-p)/i})],[700],
[10,()=>{},()=>{say(`Vitrinde ${n} kitap`,n===1?'İlki en zoruydu':'Bir tane daha');e=0;const s0=[sx*.55,2.9,1.6,sx,sy,sz];shot=()=>{const v=vitCam();return s0.map((a,i)=>lr3(a,v[i],e))}}],[1500,p=>e=ease(p)],[2000]],finish)})}
const lr3=(a,b,p)=>a+(b-a)*p;
/* dolabin tamami ekrana sigsin */
const vitCam=()=>{const d=Math.max(9.2/camr.aspect,busy?9.4:7.2)/2/Math.tan(camr.fov*Math.PI/360);return[Math.sin(yaw)*3,3.9,-5+d,0,busy?3.1:3.75,-5.6]};
/* spor: halterci */
kw=KW.spor;
const Y=world(0x3f63c8,7);const P3=(x,y,z)=>new t.Vector3(x,y,z),barG=new t.Group(),plG=new t.Group(),body={};{const f=mesh(new t.PlaneGeometry(80,40),M(0x26282d),0,-.12,0);f.rotation.x=-Math.PI/2;Y.s.add(f,box(8,.12,4.4,M(0xd79a55),0,-.06,.2),box(1.9,.14,4.4,M(0x1b1c20),-3.1,-.05,.2),box(1.9,.14,4.4,M(0x1b1c20),3.1,-.05,.2),box(80,.3,.2,M(0xffffff),0,1.5,-5.9),box(80,24,.4,M(0x3a5cc0),0,12,-6.2));
for(const x of[-5.4,5.4]){Y.s.add(box(.2,3.4,.2,M(0x1b1c20),x,1.6,-3.6),box(2.4,.15,.3,M(0x1b1c20),x,.9,-3.5),box(2.4,.15,.3,M(0x1b1c20),x,2.1,-3.5));for(let i=0;i<4;i++)for(const y of[1.25,2.45]){const d=mesh(new t.CylinderGeometry(.27,.27,.3,10),M(COL[(i*3+(y>2))%8]),x-.9+i*.6,y,-3.5);d.rotation.x=Math.PI/2;Y.s.add(d)}}
Y.s.add(barG);barG.add(plG)}
/* bar agirlikla esner: uclar asagi iner */
const bar=mesh(new t.CylinderGeometry(.045,.045,5,10,20).rotateZ(Math.PI/2),M(0xe6e8ea));barG.add(bar);const bBaz=[bar,bar.children[0]].map(m=>m.geometry.attributes.position.array.slice());
function esne(b){[bar,bar.children[0]].forEach((m,k)=>{const a=m.geometry.attributes.position,z=bBaz[k];for(let i=0;i<a.count;i++)a.setY(i,z[i*3+1]-b*(z[i*3]/2.5)**2);a.needsUpdate=true});plG.children.forEach(d=>{d.position.y=-b*(d.position.x/2.5)**2;d.rotation.z=Math.PI/2-2*b*d.position.x/6.25})}
/* ---- sporcu: butun hareketler ayni iskeleti kullanir, yuzu +z'ye bakar ---- */
const adam=new t.Group();Y.s.add(adam);const sk=M(0xd99a6c),forma=M(0xe2331f),srt=M(0x26282d),sac=M(0x2a211c),bey=M(0xf6f4ee),kk=(g,m,b=adam)=>{const a=mesh(g,m);b.add(a);return a},uz=(a,b)=>new t.CylinderGeometry(b,a,1,16);
const gv=new t.Group();adam.add(gv);{kk(new t.LatheGeometry([[.001,-.04],[.25,-.02],[.27,.12],[.25,.3],[.31,.52],[.36,.7],[.33,.83],[.2,.93],[.1,.97],[.001,.98]].map(([a,b])=>new t.Vector2(a,b)),24).scale(1.18,1,.74),forma,gv);kk(new t.SphereGeometry(.28,20,14).scale(1.14,.72,.84),srt,gv);kk(uz(.1,.095).scale(1,.24,1).translate(0,1.02,.01),sk,gv)}
const bs=new t.Group();adam.add(bs);{kk(new t.SphereGeometry(.22,22,16).scale(.92,1.08,1),sk,bs);const h=kk(new t.SphereGeometry(.236,22,12,0,6.2832,0,1.45).scale(.95,1.06,1.02),sac,bs);h.rotation.x=-.42;for(const x of[-1,1])kk(new t.SphereGeometry(.05,10,8).scale(.5,1,.8),sk,bs).position.set(x*.205,-.01,0);kk(new t.SphereGeometry(.045,10,8).scale(.8,.8,1),sk,bs).position.set(0,-.02,.22)}
const uzuv=(x,a)=>({x,a:kk(a?uz(.125,.1):uz(.17,.135),a?sk:srt),b:kk(a?uz(.1,.072):uz(.13,.085),sk),k:kk(new t.SphereGeometry(a?.1:.135,14,10),sk),s:kk(new t.SphereGeometry(a?.145:.17,16,12),a?forma:srt),u:a?kk(new t.SphereGeometry(.095,14,10).scale(.9,1.1,1),sk):kk(new t.SphereGeometry(.15,16,10).scale(.82,.6,1.65).translate(0,-.02,.1),bey)}),kolL=[-1,1].map(x=>uzuv(x,1)),bacL=[-1,1].map(x=>uzuv(x,0));
const up=P3(0,1,0);function bone(m,a,b){m.position.copy(a).add(b).multiplyScalar(.5);const d=b.clone().sub(a);m.scale.y=Math.max(.001,d.length());m.quaternion.setFromUnitVectors(up,d.normalize())}
function two(l,a,b,len,dir){const d=a.distanceTo(b),n=b.clone().sub(a).normalize(),y=dir.clone().addScaledVector(n,-dir.dot(n)).normalize(),k=a.clone().add(b).multiplyScalar(.5).addScaledVector(y,Math.sqrt(Math.max(0,len*len-d*d/4)));bone(l.a,a,k);bone(l.b,k,b);l.k.position.copy(k);l.s.position.copy(a);l.u.position.copy(b)}
const mX=P3(1,0,0),mB=new t.Matrix4();
/* hp kalca, sh omuz, el ve ay iki yanin el/ayak noktasi, ed/dd dirsek ve diz yonu */
function durus({hp,sh,el,ay,ed,dd,egim=0,ak=0}){const y=sh.clone().sub(hp).normalize(),z=mX.clone().cross(y);gv.position.copy(hp);gv.quaternion.setFromRotationMatrix(mB.makeBasis(mX,y,z));const om=hp.clone().addScaledVector(y,.82);bs.position.copy(hp).addScaledVector(y,1.27).addScaledVector(z,.03);bs.quaternion.copy(gv.quaternion);bs.rotateX(egim);
kolL.forEach((l,i)=>two(l,om.clone().addScaledVector(mX,l.x*.4),el[i],.56,ed(l.x)));bacL.forEach((l,i)=>{two(l,hp.clone().addScaledVector(mX,l.x*.17),ay[i],.6,dd(l.x));l.u.rotation.set(Array.isArray(ak)?ak[i]:ak,l.x*.12,0)})}
const cift=f=>[f(-1),f(1)],duz=()=>adam.rotation.set(0,0,0);
function poz(hip,lean,by,bz=.5,brk=0){duz();const hp=P3(0,hip,-.15*lean),sh=hp.clone().add(P3(0,Math.cos(lean),Math.sin(lean)));barG.position.set(0,by,bz);durus({hp,sh,el:cift(x=>P3(x*(.66+brk*.06),brk?3.08-brk*1.75:by,brk?.3:bz)),ay:cift(x=>P3(x*.3,.13,0)),ed:x=>P3(x*.55,-.75,.12),dd:x=>P3(x*.5,0,.9),egim:-lean*.55})}
const KEY=[[0,.66,.95,.5,.55],[.14,.58,1.02,.5,.55],[.28,1.2,.3,1.32,.44],[.37,.68,.14,1.62,.36],[.5,1.26,.02,2.12,.32],[.6,1.27,.0,2.15,.32],[.66,1.06,0,1.94,.32],[.73,1.24,0,3.08,.08],[1,1.28,0,3.15,.04]];
let agr=.02;function kaldir(p){let i=0;while(i<KEY.length-2&&p>KEY[i+1][0])i++;const a=KEY[i],b=KEY[i+1],q=ease(cl((p-a[0])/(b[0]-a[0]))),f=k=>a[k]+(b[k]-a[k])*q,zor=.006+agr*.09,tr=p>.06&&p<.14||p>.74?Math.sin(p*230)*zor:0;poz(f(1),f(2),f(3)+tr,f(4));const hv=cl((f(3)-.55)*3);esne(agr*hv*(1+.35*Math.sin(p*38)*(p>.28&&p<.8?1:.25)))}
function plakalar(n){plG.clear();agr=.015+.15*n/30;const c=Math.max(1,Math.ceil(n/3));for(let i=0;i<c;i++)for(const s of[-1,1]){const r=i<2?.5:.5-(i-1)*.022,d=mesh(new t.CylinderGeometry(r,r,.13,26),M([0xe2331f,0x2f7de0,0xffc928,0x3ea35a,0xffffff][i%5]),s*(1.35+i*.145));d.rotation.z=Math.PI/2;plG.add(d)}}
/* kosu bandi */
const bant=new t.Group(),seritB=[];Y.s.add(bant);{const k=M(0x33363d),m=M(0xe2331f);bant.add(box(3.3,.16,1.3,k,0,.08,0),box(3.1,.05,1.0,M(0x17181b),0,.18,0),box(3.3,.07,.12,m,0,.2,.6),box(3.3,.07,.12,m,0,.2,-.6));for(const z of[-.6,.6]){const d=box(.1,1.75,.1,k,1.5,1.05,z);d.rotation.z=-.12;bant.add(d,box(.9,.08,.08,k,1.2,1.5,z))}bant.add(box(.12,.5,1.2,k,1.66,1.95,0),box(.04,.34,.9,M(0x8fd8ef),1.59,1.96,0));for(let i=0;i<7;i++){const q=new t.Mesh(new t.PlaneGeometry(.07,.96),new t.MeshBasicMaterial({color:0x4a4d55}));q.rotation.x=-Math.PI/2;q.position.y=.207;bant.add(q);seritB.push(q)}}
function kos(f,h){adam.rotation.y=Math.PI/2;const A=.34+.2*h,K=.16+.24*h,tb=.33,zip=Math.abs(Math.sin(f))*(.03+.07*h),hp=P3(0,tb+1.1+zip,0),sh=hp.clone().add(P3(0,1,.06+.13*h)),ph=x=>f+(x>0?Math.PI:0);
durus({hp,sh,el:cift(x=>{const c=Math.cos(ph(x));return P3(x*.4,hp.y+.32+h*.1-c*(.05+.16*h),.1+.16*h-c*(.26+.14*h))}),ay:cift(x=>P3(x*.13,tb+Math.max(0,-Math.sin(ph(x)))*K,Math.cos(ph(x))*A)),ed:x=>P3(x*.25,-.5,-1),dd:()=>P3(0,0,1),egim:0,ak:[-1,1].map(x=>{const q=ph(x);return Math.sin(q)<0?.55*Math.max(0,-Math.cos(q)+.2)*(.6+h):-.15*Math.cos(q)})});
seritB.forEach((q,i)=>{const u=((i/7-f*.14*(.7+h*.5))%1+1)%1;q.position.x=-1.5+u*3})}
/* minder: sinav ve mekik */
const minder=new t.Group();Y.s.add(minder);minder.add(box(4.3,.08,1.5,M(0x2f9a8f),.1,.04,0));
function sinav(u){adam.rotation.y=Math.PI/2;const an=P3(0,.24,-1.3),h=1.14-.66*u,R=2.02,zz=Math.sqrt(R*R-(h-an.y)**2),y=P3(0,(h-an.y)/R,zz/R),hp=an.clone().addScaledVector(y,1.18),sh=an.clone().addScaledVector(y,R+.1);durus({hp,sh,el:cift(x=>P3(x*.52,.17,.62)),ay:cift(x=>P3(x*.13,an.y,an.z)),ed:x=>P3(x*.75,.25,-.75),dd:()=>P3(0,-1,0),egim:-.35,ak:1.25})}
function mekik(u){adam.rotation.y=Math.PI/2;const a=.12+1.0*u,hp=P3(0,.3,-.25),y=P3(0,Math.sin(a),-Math.cos(a)),sh=hp.clone().add(y),z=mX.clone().cross(y),b=hp.clone().addScaledVector(y,1.24);durus({hp,sh,el:cift(x=>b.clone().addScaledVector(mX,x*.24).addScaledVector(z,-.06)),ay:cift(x=>P3(x*.17,.18,.6)),ed:x=>P3(x,0,0).addScaledVector(z,.35).addScaledVector(y,.2),dd:()=>P3(0,1,0),egim:.18*u})}
/* ip */
const ipG=new t.Group(),ipS=Array.from({length:22},()=>{const m=new t.Mesh(new t.CylinderGeometry(.022,.022,1,8),M(0xffc928));m.castShadow=true;ipG.add(m);return m});Y.s.add(ipG);
function ipAtla(f){duz();const alt=(1-Math.cos(f))/2,zip=Math.max(0,-Math.cos(f)-.35)*.4,hp=P3(0,1.26+zip-.05*(1-Math.min(1,zip*9)),0),E=1.34+zip*.7,el=cift(x=>P3(x*.74,E,.16));durus({hp,sh:hp.clone().add(P3(0,1,.04)),el,ay:cift(x=>P3(x*.14,.14+zip,0)),ed:x=>P3(x*.1,-.4,-1),dd:()=>P3(0,0,1),ak:zip>.02?.45:0});
const Rr=1.9+(E-.07-1.9)*alt,pt=u=>{const k=Math.sin(u*Math.PI)**.6*Rr;return P3(-.74*Math.cos(u*Math.PI)*(1+.25*Math.sin(u*Math.PI)),E+Math.cos(f)*k,.16+Math.sin(f)*k)};ipS.forEach((m,i)=>bone(m,pt(i/22),pt((i+1)/22)))}
const sporNot=()=>notlar(me(),'spor').at(-1)||'';
function sahneKur(tr){barG.visible=tr==='halter';bant.visible=tr==='bant';minder.visible=tr==='sinav'||tr==='mekik';ipG.visible=tr==='ip';forma.color.set(me().c==='#f3f3ef'?'#e2331f':me().c)}
function setGym(){const n=mod(total(me(),'spor'),30),tr=sporTur(sporNot());sahneKur(tr);plakalar(n);({halter:()=>kaldir(1),bant:()=>kos(.5,/koş|kos/i.test(sporNot())?1:.25),sinav:()=>sinav(0),mekik:()=>mekik(.75),ip:()=>ipAtla(.35)})[tr]();return n}
function playGym(n){const v=sporNot(),tr=sporTur(v),son=[[10,()=>{},()=>{shot=null;say(`${n}. antrenman tamam`,n===30?'30 antrenmanlık tur bitti':`Turun bitmesine ${30-n} antrenman`)}],[1700]];sahneKur(tr);let w=0;
if(tr==='halter'){const kg=20+5*n;plakalar(n);kaldir(0);say(`${kg} kilo`,v);shot=()=>[2.9-w*2.7,.9+w*.7,5.4+w*2.9,0,1.0+w*.55,0];
return seq([[1000],[800,p=>kaldir(p*.15),()=>say('Kaldırıyor',`${kg} kilo`)],[3300,p=>{w=ease(p);kaldir(.15+p*.58)},()=>say('Kaldırdı',`${kg} kilo havada`)],[1400,p=>kaldir(.73+p*.27)],
[360,p=>{poz(1.28,.03,3.15-2.65*p*p,.5,.02+.98*p);esne(agr*(1-p)*.6)},()=>{for(const x of[-1.9,1.9])burst(Y,x,.1,.6,[],9,3,{size:.11})}],
[620,p=>{barG.position.y=.5+(p<.62?Math.sin(p/.62*Math.PI)*.26:Math.sin((p-.62)/.38*Math.PI)*.05);esne(agr*.9*Math.sin(p*22)*(1-p))}],[500],...son],finish)}
const K={bant:()=>{const h=/koş|kos|saha|futbol|basket/i.test(v)?1:.25;say(h===1?'Koşuyor':'Yürüyor',v);let f=0,o=0;shot=()=>[1.2-w*2.6,1.9,6.6-w*.5,.1,1.2,0];return[[900,()=>kos(0,.1)],[5600,p=>{w=ease(p);const dt=(p-o)*5.6;o=p;const g=ease(cl(p*4))*(p>.88?cl((1-p)/.12)*.8+.2:1);f+=dt*(3.4+3.6*h)*(.35+.65*g);kos(f,h*g)}]]},
sinav:()=>{say('Şınav çekiyor',v);shot=()=>[2.9-w*1.6,1.5,4.6,.1,.6,0];return[[900,()=>sinav(0)],[6000,p=>{w=ease(p);const q=p*4,k=q%1;sinav(Math.sin(k*Math.PI)**(1.4)+(q>3?.012*Math.sin(p*300):0))}]]},
mekik:()=>{say('Mekik çekiyor',v);shot=()=>[2.7-w*1.4,1.7,4.4,-.1,.75,0];return[[900,()=>mekik(0)],[6000,p=>{w=ease(p);mekik(Math.sin((p*4%1)*Math.PI)**1.3)}]]},
ip:()=>{say('İp atlıyor',v);shot=()=>[2.6-w*3.4,1.7,7.2,0,1.3,0];return[[900,()=>ipAtla(.35)],[5600,p=>{w=ease(p);ipAtla(.35+p*Math.PI*2*9)}]]}}[tr]();
seq([...K,[500],...son],finish)}
/* ingilizce: saat kulesi */
kw=KW.ingilizce;
const U=world(0x9fd0e6,24),kule=new t.Group();U.l.shadow.mapSize.set(2048,2048);const tugla=(w,h)=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#c9a064';x.fillRect(0,0,256,64);for(let r=0;r<2;r++)for(let i=-1;i<5;i++){x.fillStyle=['#e8c68a','#dfb877','#efd29d'][(i+r*2+3)%3];x.fillRect(i*56+r*28+3,r*32+3,50,26)}const q=new t.CanvasTexture(c);q.encoding=t.sRGBEncoding;return q},mBr=toon({map:tugla(),roughness:.9}),mSt=M(0xf0ddb2),mRf=M(0x3e5d63),mGo=M(0xf5b921,{metalness:.3,roughness:.35});
{const f=mesh(new t.PlaneGeometry(300,120),M(0xb9b4a5),0,-.02,-20);f.rotation.x=-Math.PI/2;const gr=mesh(new t.CircleGeometry(5.4,32),M(0x79b356),0,0,0);gr.rotation.x=-Math.PI/2;const rd=mesh(new t.PlaneGeometry(300,4.4),M(0x50545b),0,.01,9);rd.rotation.x=-Math.PI/2;U.s.add(f,gr,rd,kule,box(4,.5,4,mSt,0,.1,0));for(let i=-14;i<15;i++)U.s.add(box(1.6,.02,.16,beyaz(),i*3.4,.03,9));
for(let i=0;i<13;i++){const x=(i-6)*5.1,h=4.4+(i*7%5)*.6,c=[0xa94431,0xd9cdb6,0x8c3a2c,0xc46a48][i%4];if(Math.abs(x)<1)continue;const g=new t.Group();g.add(box(4.9,h,4,M(c),0,h/2,0));const rf=mesh(new t.CylinderGeometry(.01,3.55,1.9,4),M(0x4b5057),0,h+.95,0);rf.rotation.y=Math.PI/4;g.add(rf,box(.7,1.5,.7,M(c),1.4,h+1.3,0),box(.9,1.6,.1,M([0x1f5fae,0x1d1f23,0x2f7d43][i%3]),-1.4,.8,2.02));for(let a=0;a<3;a++)for(let b=0;b<2;b++)g.add(box(.8,1.05,.08,beyaz(),-1.5+a*1.5,2.5+b*1.6,2.02),box(.6,.85,.1,M(0x6fa7c4),-1.5+a*1.5,2.5+b*1.6,2.03));g.position.set(x,0,-11);U.s.add(g)}
const bus=new t.Group(),br=M(0xe2231a),gw=M(0xbfe3ee);bus.add(box(5.4,2.9,1.8,br,0,1.95,0),box(5,.7,1.84,gw,.1,2.75,0),box(4.4,.7,1.84,gw,-.3,1.5,0),box(5.42,.14,1.84,beyaz(),0,2.1,0));for(const x of[-1.7,1.7])for(const z of[-.75,.75]){const w=mesh(new t.CylinderGeometry(.45,.45,.3,14),M(0x1d1f23),x,.45,z);w.rotation.x=Math.PI/2;bus.add(w)}bus.position.set(-8.2,0,8.2);U.s.add(bus);
const tel=new t.Group();tel.add(box(1.1,2.5,1.1,br,0,1.25,0),box(.75,1.7,1.14,gw,0,1.35,0),box(1.14,1.7,.75,gw,0,1.35,0),box(1.2,.25,1.2,br,0,2.6,0));tel.position.set(5.4,0,4.4);U.s.add(tel);
for(let i=0;i<7;i++){const g=new t.Group(),m=new t.MeshBasicMaterial({color:0xf4fbff});for(let j=0;j<4;j++){const b=new t.Mesh(new t.SphereGeometry(1.5+(j%2)*.9,12,9),m);b.position.set(j*1.9,(j%2)*.5,0);b.scale.y=.6;g.add(b)}g.position.set(-36+i*11.5,16+(i*5%4)*2.4,-26);U.s.add(g)}}
function beyaz(){return beyaz.m??=M(0xffffff)}
const sY=[];{let y=.35;for(let i=0;i<30;i++){const h=i<20?.5:[.35,2.5,.35,1.3,.3,.85,.85,.85,.55,1.7][i-20];sY.push([y,h]);y+=h}}
function yazi(w){const c=document.createElement('canvas');c.width=320;c.height=56;const x=c.getContext('2d');x.fillStyle='#fff6df';x.fillRect(0,0,320,56);x.fillStyle='#7d1a10';x.textAlign='center';x.font='700 40px "Saira Condensed","Arial Narrow",sans-serif';x.fillText(w.slice(0,16),160,42,300);const q=new t.CanvasTexture(c);q.encoding=t.sRGBEncoding;return q}
function saat(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#f5b921';x.fillRect(0,0,256,256);x.fillStyle='#fffdf4';x.beginPath();x.arc(128,128,112,0,7);x.fill();x.strokeStyle='#22313a';x.lineWidth=8;x.stroke();for(let i=0;i<12;i++){x.save();x.translate(128,128);x.rotate(i*Math.PI/6);x.fillStyle='#22313a';x.fillRect(-4,-100,8,20);x.restore()}x.lineCap='round';x.lineWidth=11;x.beginPath();x.moveTo(128,128);x.lineTo(128,48);x.moveTo(128,128);x.lineTo(172,154);x.stroke();const q=new t.CanvasTexture(c);q.encoding=t.sRGBEncoding;return toon({map:q,roughness:.6})}let mSaat;
function parca(i,w){const g=new t.Group(),h=sY[i][1];if(i<20){g.add(mesh(new t.BoxGeometry(2.6,h,2.6),mBr,0,h/2,0));for(const x of[-1.25,1.25])for(const z of[-1.25,1.25])g.add(box(.34,h,.34,mSt,x,h/2,z));if(w){const q=new t.Mesh(new t.PlaneGeometry(1.95,.38),toon({map:yazi(w),roughness:.8}));q.position.set(0,h/2,1.315);g.add(q)}}
else if([20,22,24].includes(i))g.add(box(3.3,h*.5,3.3,mSt,0,h*.75,0),box(3,h*.5,3,mSt,0,h*.25,0));
else if(i===21){g.add(mesh(new t.BoxGeometry(2.9,h,2.9),mBr,0,h/2,0));mSaat??=saat();for(let k=0;k<4;k++){const f=new t.Mesh(new t.PlaneGeometry(2.2,2.2),mSaat);f.position.set(Math.sin(k*Math.PI/2)*1.47,h/2,Math.cos(k*Math.PI/2)*1.47);f.rotation.y=k*Math.PI/2;g.add(f)}}
else if(i===23){g.add(box(1.6,h,1.6,M(0x4a3a2a),0,h/2,0));for(let k=-1;k<2;k++)for(let m=-1;m<2;m++)if(k||m)g.add(box(.32,h,.32,mSt,k*1.2,h/2,m*1.2))}
else if(i<28){const a=i-25,r=[2.25,1.7,1.15],f=mesh(new t.CylinderGeometry(r[a+1]??.6,r[a],h,4),mRf,0,h/2,0);f.rotation.y=Math.PI/4;g.add(f)}
else if(i===28)g.add(box(.85,h,.85,mGo,0,h/2,0));else{const f=mesh(new t.ConeGeometry(.55,h,4),mRf,0,h/2,0);f.rotation.y=Math.PI/4;g.add(f,mesh(new t.SphereGeometry(.14,10,8),mGo,0,h+.05,0))}
g.position.y=sY[i][0];return g}
function setTower(n){const k=notlar(me(),'ingilizce'),from=k.length-n;kule.children.forEach(g=>g.children.forEach(m=>m.material.map&&m.material!==mBr&&m.material!==mSaat&&m.material.map.dispose()));kule.clear();for(let i=0;i<n;i++)kule.add(parca(i,(k[from+i]||'').split(':')[0]))}
function playTower(n){setTower(n);const g=kule.children[n-1],[y,h]=sY[n-1],w=(notlar(me(),'ingilizce').at(-1)||'').split(':'),H=24;g.position.y=y+H;g.rotation.set(.5,.9,.3);say('Yeni tuğla geliyor',`${n}. parça`);let u=0;
shot=()=>[3.2-u*1.4,Math.max(1.3,y+(1-u)*6-.6+u*1.4),10-u*2.6,0,y+h/2+(g.position.y-y)*.8,0];
seq([[1100,p=>{g.position.y=y+H-p*1.2;g.rotation.y=.9+p*1.2}],[1150,p=>{const q=p*p;g.position.y=y+(H-1.2)*(1-q);const r=1-ease(cl(p*1.15));g.rotation.set(.5*r,2.1*r,.3*r);u=q*.6;},()=>{g.position.y=y;g.rotation.set(0,0,0);say(w[0],(w[1]||'').trim());burst(U,0,y+.1,0,[0xefd29d,0xc9a064,0xffffff],60,5,{up:3.4,size:.2,life:1.7,w:2.6})}],
[420,p=>{const q=1-.38*Math.sin(p*Math.PI)*(1-p);g.scale.set(1+(1-q)*.5,q,1+(1-q)*.5);u=.6+.4*p},()=>{g.scale.setScalar(1);0}],[1700],[10,()=>{},()=>{shot=null;if(n===30){say('Kule bitti!','30 kelime, 30 parça');konfeti(U,15,16)}else say(`${n}. tuğla yerinde`,`Kulenin bitmesine ${30-n} kelime`)}],[n===30?3200:1900]],finish)}
/* kultur: sisli harita */
kw=KW.kultur;
const E=world(0x2b94c9,12),hexs=[];{const sea=mesh(new t.PlaneGeometry(120,120),M(0x2b94c9),0,-.5,0);sea.rotation.x=-Math.PI/2;E.s.add(sea);for(let q=-3;q<4;q++)for(let r=-3;r<4;r++)if(Math.abs(q+r)<4)hexs.push([1.76*(q+r/2),1.53*r]);hexs.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b)||Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]));hexs.length=30}
const hg=new t.CylinderGeometry(.98,.9,.5,6),mFog=M(0xe9f4f8),mLand=[M(0x86bf52),M(0xedd08a),M(0xa3cc62),M(0xd9b06a)],mapG=new t.Group();E.s.add(mapG);
function eser(k){const g=new t.Group(),a=(...m)=>g.add(...m),cy=(r1,r2,h,n,m,x,y,z)=>mesh(new t.CylinderGeometry(r1,r2,h,n),m,x||0,y,z||0),w=beyaz(),red=M(0xd9412b),sand=M(0xe2b45c),gr=M(0x9aa0a6),dk=M(0x5b4636);
[()=>{const p=cy(.01,.72,.85,4,sand,0,.42);p.rotation.y=.78;const q=cy(.01,.32,.38,4,sand,.5,.19,.42);a(p,q)},
()=>{a(box(1.2,.1,.8,w,0,.05,0),box(1.2,.1,.8,w,0,.72,0));for(let i=0;i<4;i++)for(const z of[-.28,.28])a(cy(.06,.07,.6,8,w,-.48+i*.32,.4,z));const r=cy(.01,.72,.3,4,red,0,.92);r.rotation.y=.78;r.scale.z=.62;a(r)},
()=>a(cy(.2,.3,.5,12,w,0,.25),cy(.17,.2,.35,12,red,0,.67),cy(.14,.17,.3,12,w,0,1),cy(.1,.1,.18,8,mGo,0,1.24),cy(.01,.17,.2,8,red,0,1.42)),
()=>{for(let i=0;i<3;i++){a(box(.66-i*.16,.28,.66-i*.16,w,0,.18+i*.42,0));const r=cy(.2,.68-i*.14,.16,4,red,0,.4+i*.42);r.rotation.y=.78;a(r)}},
()=>a(cy(.16,.8,.95,7,dk,0,.47),cy(.15,.16,.06,7,M(0xff6a1f),0,.95)),
()=>{a(box(.9,.5,.7,gr,0,.25,0));for(const x of[-.48,.48])for(const z of[-.34,.34])a(cy(.15,.16,.85,8,gr,x,.42,z),cy(.01,.2,.32,8,red,x,1,z))},
()=>{a(box(.8,.4,.8,w,0,.2,0),mesh(new t.SphereGeometry(.36,16,9,0,6.3,0,1.6),M(0x3b9aa6),0,.4,0));for(const x of[-.52,.52])a(cy(.05,.06,1.15,8,w,x,.57,.4),cy(.01,.09,.25,8,M(0x3b9aa6),x,1.26,.4))},
()=>{for(const[x,z,s]of[[0,0,1.2],[.42,.25,.8],[-.4,.28,.9],[.1,-.45,.85]])a(cy(.05,.06,.2,6,dk,x,.1,z),cy(.01,.27*s,.85*s,6,mT1,x,.15+.42*s,z))},
()=>{a(cy(.2,.32,.8,8,w,0,.4),cy(.01,.26,.28,8,red,0,.94));for(let i=0;i<4;i++){const b=box(.1,.62,.03,dk,0,0,0);b.geometry.translate(0,.34,0);b.position.set(0,.75,.32);b.rotation.z=i*Math.PI/2+.4;a(b)}},
()=>{for(const[x,h]of[[-.35,.75],[0,.95],[.38,.65]]){const s=box(.2,h,.24,gr,x,h/2,0);s.rotation.y=x;a(s)}a(box(.66,.14,.28,gr,-.17,.98,0))}][k%10]();return g}
function karo(i,acik){const g=new t.Group(),[x,z]=hexs[i],h=mesh(hg,acik?mLand[i%4]:mFog);h.position.y=-.25;g.add(h);if(acik){g.e=eser(i);g.add(g.e)}else{for(let j=0;j<3;j++){const b=mesh(new t.SphereGeometry(.34,9,7),mFog,Math.cos(j*2.1+i)*.42,.06,Math.sin(j*2.1+i)*.42);b.scale.y=.55;g.add(b)}}g.position.set(x,acik?0:-.12,z);mapG.add(g);return g}
function setMap(n){mapG.clear();for(let i=0;i<30;i++)karo(i,i<n)}
function playMap(n){setMap(n-1);const i=n-1,[x,z]=hexs[i],old=mapG.children.find(g=>g.position.x===x&&g.position.z===z);say('Sis aralanıyor',`${n}. yer`);let w=0;shot=()=>[x+Math.sin(.5+w)*4.4,3.1-w*.5,z+Math.cos(.5+w)*4.4,x,.35,z];
seq([[1100],[700,p=>{old.position.y=-.12+.18*p;old.rotation.z=Math.sin(p*40)*.05},()=>{mapG.remove(old);burst(E,x,.2,z,[0xffffff,0xe9f4f8],40,2.6,{up:2.4,g:1.5,size:.26,life:1.3,floor:-.4,w:1})}]],()=>{const g=karo(i,true);g.e.scale.setScalar(.01);g.rotation.x=Math.PI;
seq([[750,p=>{const q=ease(p);g.rotation.x=Math.PI*(1-q);g.position.y=Math.sin(p*Math.PI)*1.3},()=>{}],[650,p=>{w=p*.3;const q=p<1?1+2.2*(p-1)**3+1.2*(p-1)**2:1;g.e.scale.setScalar(Math.max(.01,q))},()=>{g.e.scale.setScalar(1);say('Yeni yer açıldı',notlar(me(),'kultur').at(-1)||'')}],[2000,p=>w=.3+p*.7],[10,()=>{},()=>{shot=null;if(n===30){say('Harita açıldı!','30 günde 30 yeni şey');konfeti(E,1,10)}else say(`${n}. yer açıldı`,`Haritada ${30-n} yer kaldı`)}],[1700]],finish)})}
/* pist *//* pist */
kw=KW.pist;const K=world(0x8fd0ea,34);K.s.fog=new t.Fog(0x8fd0ea,70,190);const TR=new t.Group();K.s.add(TR);let cars={},sig='',fin=210,span=0,LW=2.5,wid=0,len=0;
const mid=u=>[Math.sin(u*Math.PI*2.1)*len*.13,-u*len],at=(u,o)=>{const e=.002,[x,z]=mid(u),[x2,z2]=mid(u+e),dx=x2-x,dz=z2-z,L=Math.hypot(dx,dz);return{x:x-dz/L*o,z:z+dx/L*o,r:Math.atan2(-dx,-dz)}};
function strip(o1,o2,y,mat,col){const N=140,p=[],c=[],ix=[];for(let i=0;i<N;i++){const a=(i/N)*1.12-.05,b=((i+1)/N)*1.12-.05,k=p.length/3;for(const[u,o]of[[a,o1],[a,o2],[b,o1],[b,o2]]){const q=at(u,o);p.push(q.x,y,q.z);if(col){const h=new t.Color(i%2?0xffffff:0xe2331f);c.push(h.r,h.g,h.b)}}ix.push(k,k+1,k+2,k+1,k+3,k+2)}const g=new t.BufferGeometry();g.setAttribute('position',new t.Float32BufferAttribute(p,3));if(col)g.setAttribute('color',new t.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();const m=new t.Mesh(g,mat);m.receiveShadow=true;return m}
const chk=(()=>{const c=document.createElement('canvas');c.width=256;c.height=32;const x=c.getContext('2d');for(let i=0;i<32;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#fff':'#16171a';x.fillRect(i*8,j*8,8,8)}const q=new t.CanvasTexture(c);q.magFilter=t.NearestFilter;q.encoding=t.sRGBEncoding;return q})();
function car(p){const g=new t.Group(),m=M(p.c,{roughness:.35}),dk=M(0x1d1f23),gls=M(0x9bd3ea,{roughness:.15});g.add(box(1.5,.34,3.1,m,0,.42,0),box(1.3,.2,1,m,0,.66,1),box(1.1,.42,1.2,gls,0,.8,.15),box(1,.08,1,m,0,1.04,.2),box(.4,.02,3.12,M(0xffffff),0,.6,0),box(1.7,.08,.45,dk,0,1.02,1.45),box(.1,.36,.1,dk,-.6,.82,1.45),box(.1,.36,.1,dk,.6,.82,1.45),box(1.6,.1,.4,dk,0,.28,-1.55));
g.wh=[];for(const x of[-.8,.8])for(const z of[-.98,1]){const w=mesh(new t.CylinderGeometry(.37,.37,.34,14),dk,x,.37,z);w.rotation.z=Math.PI/2;g.add(w);g.wh.push(w)}
g.fl=[-.35,.35].map(x=>{const f=new t.Mesh(new t.ConeGeometry(.17,1.1,8),new t.MeshBasicMaterial({color:0xff9a1f}));f.rotation.x=Math.PI/2;f.position.set(x,.45,2.1);g.add(f);return f});
g.sm=Array.from({length:7},(_,i)=>{const s=new t.Mesh(new t.IcosahedronGeometry(.34,0),new t.MeshBasicMaterial({color:0x55585d,transparent:true,opacity:.7}));s.i=i/7;g.add(s);return s});
g.lt=[-.5,.5].map(x=>{const s=new t.Mesh(new t.SphereGeometry(.13,8,6),new t.MeshBasicMaterial({color:0xfff3b0}));s.position.set(x,.5,-1.58);g.add(s);return s});
g.tag=document.createElement('span');g.tag.className='tag'+(p.id===ME?' me':'');g.tag.textContent=p.ad;const nk=document.createElement('i');nk.style.background=p.c;g.tag.prepend(nk);return g}
const mPale={d:0x8fd0ea,n:0x2b3a63},tree=[new t.ConeGeometry(1.5,3.6,6).translate(0,3,0),new t.CylinderGeometry(.25,.3,1.3,6).translate(0,.6,0)],mGr=M(0x6fb04a),mT1=M(0x2f7d43),mT2=M(0x7a4a2b),mAs=M(0x45484f,{flatShading:false,roughness:.95}),mW=M(0xffffff),mK=toon({vertexColors:true}),mR=M(0xe2331f),mMt=M(0x7fa3a8),mSn=M(0xffffff);
function build(r,s){TR.clear();$('#tags').replaceChildren();const old=cars;cars={};fin=r.fin;span=Math.max(fin*1.12,s[0].m+20);len=Math.max(70,span*.36);const n=S.players.length;wid=n*LW;const h=wid/2;
const gr=mesh(new t.PlaneGeometry(900,900),mGr,0,-.08,-len/2);gr.rotation.x=-Math.PI/2;gr.castShadow=false;TR.add(gr,strip(-h-.2,h+.2,0,mAs),strip(-h-1,-h-.2,.03,mK,1),strip(h+.2,h+1,.03,mK,1));
const da=new t.InstancedMesh(new t.BoxGeometry(.1,.02,1.5),mW,(n-1)*34),o=new t.Object3D();let i=0;for(let l=1;l<n;l++)for(let k=0;k<34;k++){const q=at(k/33*1.04-.02,-h+l*LW);o.position.set(q.x,.02,q.z);o.rotation.y=q.r;o.updateMatrix();da.setMatrixAt(i++,o.matrix)}TR.add(da);
for(const[u,arch]of[[0,0],[fin/span,1]]){const q=at(u,0),g=new t.Group(),l=new t.Mesh(new t.PlaneGeometry(wid,1.6),toon({map:chk}));l.rotation.x=-Math.PI/2;l.position.y=.035;g.add(l);if(arch){const b=new t.Mesh(new t.BoxGeometry(wid+2.6,1.5,.3),toon({map:chk}));b.position.y=6;b.castShadow=true;g.add(b,box(.6,6.7,.6,mR,-h-1.3,3.3,0),box(.6,6.7,.6,mR,h+1.3,3.3,0))}g.position.set(q.x,0,q.z);g.rotation.y=q.r;TR.add(g)}
const N=90,a=new t.InstancedMesh(tree[0],mT1,N),b=new t.InstancedMesh(tree[1],mT2,N);a.castShadow=true;for(let k=0;k<N;k++){const sd=k%2?1:-1,q=at(rnd(k,'u')*1.35-.12,sd*(h+(sd>0?13:5)+rnd(k,'d')**2*46));o.position.set(q.x,0,q.z);o.rotation.y=k;o.scale.setScalar(.7+rnd(k,'s')*.9);o.updateMatrix();a.setMatrixAt(k,o.matrix);b.setMatrixAt(k,o.matrix)}o.scale.setScalar(1);const ai=new t.InstancedMesh(kontur(tree[0]),ink(.07),N);ai.instanceMatrix=a.instanceMatrix;TR.add(a,b,ai);
for(let k=0;k<13;k++){const H=26+rnd(k,'h')*28,x=(k-6)*24,z=-len-68-rnd(k,'z')*24,m=mesh(new t.ConeGeometry(H*.75,H,5),mMt,x,H/2-2,z),c=mesh(new t.ConeGeometry(H*.75*.3,H*.3,5),mSn,x,H*.85-1.9,z);m.rotation.y=c.rotation.y=k;m.castShadow=c.castShadow=false;TR.add(m,c)}

S.players.forEach((p,k)=>{const c=car(p);c.lane=-h+LW*(k+.5);c.m=old[p.id]?.m??0;c.to=c.m;cars[p.id]=c;TR.add(c);$('#tags').append(c.tag)})}
function setTrack(){kw=KW.pist;const r=yarislar().at(-1),s=sira(r),k=[S.players.map(p=>p.id+p.ad).join(),r.s,r.fin,s[0].m>r.fin*1.05?Math.ceil(s[0].m/60):0].join();if(k!==sig){const nr=!sig.includes(r.s);sig=k;build(r,s);if(nr)Object.values(cars).forEach(c=>c.m=0)}
for(const{p,m}of s){const c=cars[p.id],n=cnt(p.id,S.day);c.to=m;c.fl.forEach(f=>f.visible=n===5);c.sm.forEach(f=>f.visible=S.late&&n<R.zincir);c.lt.forEach(f=>f.visible=S.late)}
const col=S.late?mPale.n:mPale.d;K.s.background.set(col);K.s.fog.color.set(col);K.h.intensity=S.late?.3:.34;K.l.intensity=S.late?.36:.74;K.l.color.set(S.late?0xa9bcff:0xfff8ec)}
const v3=new t.Vector3(),look=new t.Vector3(),pos=new t.Vector3();let fresh=true;
function track(now,dt){let lo=1e9,hi=0;for(const c of Object.values(cars)){const d=c.to-c.m;c.m+=RM?d:d*Math.min(1,dt*1.8);const q=at(c.m/span,c.lane);c.position.set(q.x,0,q.z);c.rotation.y=q.r;c.wh.forEach(w=>w.rotation.x-=d*dt*3);lo=Math.min(lo,c.m);hi=Math.max(hi,c.m);
const f=RM?1:.8+.3*Math.sin(now*.03+c.lane);c.fl.forEach(x=>x.scale.set(1,f,1));c.sm.forEach(x=>{const u=RM?x.i:(now*.0005+x.i)%1;x.position.set(Math.sin(x.i*20)*.3*u,1+u*2.6,1+u*1.6);x.scale.setScalar(.4+u*1.3);x.material.opacity=.75*(1-u)})}
const asp=camr.aspect;let a,b;if(cam==='araba'){const c=cars[ME];a=at(c.m/span-15/len,c.lane+3);b=at(c.m/span+13/len,c.lane*.6);pos.set(a.x,6.4,a.z);look.set(b.x,.8,b.z)}else{const u=(lo+hi)/2/span,g=(hi-lo)/span*len,ds=Math.max(20,(wid*.95+g*1.2+7)/Math.min(1.25,asp));const e1=at(lo/span,0),e2=at(hi/span,0);a={x:(e1.x+e2.x)/2,z:(e1.z+e2.z)/2};pos.set(a.x+ds*.38,ds*.62,a.z+ds*.95);look.set(a.x,0,a.z-ds*.2)}
pos.sub(look).applyAxisAngle(v3.set(0,1,0),yaw).add(look);const kf=fresh||RM?1:Math.min(1,dt*4);camr.position.lerp(pos,kf);lk.lerp(look,kf);fresh=false;camr.lookAt(lk);K.l.target.position.copy(lk);K.l.position.set(lk.x-24,44,lk.z+20);
const w=cv.clientWidth,h=cv.clientHeight;camr.updateMatrixWorld();
/* isimler: araclar yan yanayken ust uste binmesin diye cakisan etiket yukari kayar */
const et=[];for(const c of Object.values(cars)){v3.copy(c.position).setY(2.2).project(camr);const gor=v3.z<=1&&Math.abs(v3.x)<=1&&v3.y<=1&&v3.y>=-1;c.tag.hidden=!gor;if(!gor)continue;c.tw||=c.tag.offsetWidth;c.th||=c.tag.offsetHeight;const yr=c.tw/2+4;et.push({c,x:Math.max(yr,Math.min(w-yr,(v3.x+1)/2*w)),y:(1-v3.y)/2*h})}
et.sort((a,b)=>b.y-a.y||a.x-b.x);const kon=[];for(const e of et){for(let t=0;t<kon.length;t++){const o=kon[t];if(Math.abs(o.x-e.x)<(o.c.tw+e.c.tw)/2+3&&Math.abs(o.y-e.y)<e.c.th+2){e.y=o.y-e.c.th-2;t=-1}}kon.push(e);e.c.tag.style.transform=`translate(${e.x}px,${e.y}px) translate(-50%,-100%)`}}
const lk=new t.Vector3();
const SC={satranc:C,spor:Y,kitap:B,ingilizce:U,kultur:E},BASE={satranc:[9.6,10,-.4],spor:[2.3,8.6,1.75],kitap:[6.4,11.4,.75],ingilizce:[7,33,8.9],kultur:[9.6,10.4,-.3]},cp=new t.Vector3(),cq=new t.Vector3();
function desk(dt){const[y0,d,ly]=BASE[sahne],k=Math.max(1,(busy?1.02:1.35)*Math.tan(.3316)/(camr.aspect*Math.tan(camr.fov*Math.PI/360))),s=busy?shot?.():sahne==='kitap'&&vitAcik()&&vitCam();if(s){pos.set(s[0],s[1],s[2]);look.set(s[3],s[4],s[5])}else{pos.set(Math.sin(yaw)*d*k,y0*k,Math.cos(yaw)*d*k);look.set(0,ly,0)}
const f=busy?1-Math.exp(-dt*(s?4.2:2.4)):1;cp.lerp(pos,f);cq.lerp(look,f);camr.position.copy(cp);camr.lookAt(cq)}
let last=performance.now(),W=0,H=0,tek=false;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(['boss','akis','ayar'].includes(tab)||document.hidden)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(w!==W||h!==H){W=w;H=h;rr.setSize(w,h,false);camr.aspect=w/h;camr.fov=busy&&w<h?Math.min(62,38/Math.sqrt(w/h)):38;camr.updateProjectionMatrix();wake()}
for(const a of[...anims]){if(!anims.includes(a))continue;const p=cl((now-a.t0)/a.dur);a.fn(p);if(p>=1){anims=anims.filter(x=>x!==a);a.done?.();wake()}}
if(tab==='pist'){if(S.players.length>8&&(tek=!tek))return;track(now,S.players.length>8?Math.min(.05,dt*2):dt);rr.render(K.s,camr);return}
if(now>until&&!busy)return;parts(dt);desk(dt);rr.render(SC[sahne].s,camr)}
function finish(){if(!busy)return;anims=[];busy=false;shot=null;ps.forEach(m=>m.sc.remove(m));ps=[];kare.forEach(m=>m.material.opacity=0);$('#stage').classList.remove('cine');document.body.classList.remove('lock');$('#skip').hidden=true;hepsi();chrome();wake(600);const f=onEnd;onEnd=null;f?.()}
const sayi=x=>x==='kitap'?(sonOkuma()?1:0):mod(total(me(),x),HEDEF[x]);
function hepsi(x=sahne){kw=KW[x];({satranc:()=>setBoard(sayi('satranc')),spor:setGym,kitap:setBook,ingilizce:()=>setTower(sayi('ingilizce')),kultur:()=>setMap(sayi('kultur'))})[x]()}
function oyna(x,son,zorla){if(busy)finish();const n=sayi(x);if(!n||RM&&!zorla){hepsi();wake();return son?.()}busy=true;onEnd=son;kw=KW[x];yaw=0;$('#stage').classList.add('cine');document.body.classList.add('lock');$('#skip').hidden=false;$('#skip').focus({preventScroll:true});({satranc:playChess,spor:playGym,kitap:playBook,ingilizce:playTower,kultur:playMap})[x](n)}
let px=null;cv.addEventListener('pointerdown',e=>{px=e.clientX;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(px===null)return;yaw-=(e.clientX-px)*.008;if(busy)return;const lim=tab==='pist'||!['satranc','kultur'].includes(sahne)?.7:9;yaw=Math.max(-lim,Math.min(lim,yaw));px=e.clientX;wake()});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>px=null);
let prev='';const api={wake,skip:finish,resetCam(){yaw=0},sync(){if(busy)return;const v=tab+sahne;if(v!==prev){prev=v;yaw=0;fresh=true;camr.fov=38;camr.updateProjectionMatrix()}$('#tags').hidden=tab!=='pist';if(tab==='gorev')hepsi();setTrack();wake(400)},play:oyna};
requestAnimationFrame(frame);return api}
/* ---------- GIRIS VE CANLI KAYIT ---------- */
let sonVeri=null,dur=null,kip='giris',renk=COL[0];
function tazele(){if(!sonVeri)return;kur(sonVeri);draw()}
function kapi(mesaj=''){dur?.();dur=null;sonVeri=null;ME=null;G?.skip();$('#uygulama').hidden=true;$('#kapi').hidden=false;$('#bekle').hidden=true;$('#k-form').hidden=false;kipYaz(mesaj)}
function kipYaz(mesaj=''){const k=kip==='kayit';document.querySelectorAll('[data-kip]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kip===kip));$('#k-ek').hidden=!k;$('#k-sifre').autocomplete=k?'new-password':'current-password';$('#k-git').textContent=k?'Katıl':'Giriş yap';$('#k-err').textContent=mesaj;$('#k-err').hidden=!mesaj}
$('#renkler').innerHTML=COL.map((c,i)=>`<label><input type="radio" name="renk" value="${c}" ${i?'':'checked'} aria-label="Araç rengi ${i+1}"><span style="background:${c}"></span></label>`).join('');
document.querySelectorAll('[data-kip]').forEach(b=>b.onclick=()=>{kip=b.dataset.kip;kipYaz()});
$('#k-form').onsubmit=async e=>{e.preventDefault();e.stopPropagation();const ad=$('#k-ad').value.trim(),sf=$('#k-sifre').value,git=$('#k-git');
if(ad.length<2||ad.length>14)return kipYaz('Takma ad 2-14 karakter olmalı.');if(sf.length<6)return kipYaz('Şifre en az 6 karakter olmalı.');if(kip==='kayit'&&!$('#k-kod').value.trim())return kipYaz('Davet kodunu gruptan al.');
git.disabled=true;git.textContent='Bekle...';try{if(kip==='kayit'){const id=await Veri.kayit(ad,sf,new FormData(e.target).get('renk'),$('#k-kod').value);basla(id)}else await Veri.giris(ad,sf)}catch(x){kipYaz(x.tr||'Bir şey ters gitti, tekrar dene.')}finally{git.disabled=false;if(git.textContent==='Bekle...')git.textContent=kip==='kayit'?'Katıl':'Giriş yap'}};
async function basla(id){if(ME===id)return;ME=id;$('#k-form').hidden=true;$('#bekle').hidden=false;
try{if(!await Veri.uyeMi()){await Veri.yarimSil();kip='kayit';return kapi('Kaydın yarım kalmış. Davet koduyla yeniden katıl.')}}catch{}
dinle()}
function dinle(){dur?.();Object.assign(S,saat());dur=Veri.izle(S.day,add(S.day,-30),add(S.day,-1),v=>{sonVeri=v;kur(v);if(!me())return;if(!$('#uygulama').hidden)return draw();
$('#kapi').hidden=true;$('#uygulama').hidden=false;draw();if(!G)try{G=gl();G.sync()}catch(e){console.error(e);$('#cp').textContent='Bu cihaz 3D sahneyi açamadı. Görevler yine çalışır.'}},e=>toast(esc(e.tr),8000))}
/* gun 04.00'te, durtme saati 21.00'de kendiliginden degisir */
const tik=()=>{if(!sonVeri)return;const x=saat();if(x.day!==S.day){open=null;err='';uyari=null;tek={};dinle()}else if(x.late!==S.late){S.late=x.late;draw()}};
setInterval(tik,2e4);document.addEventListener('visibilitychange',()=>document.hidden||tik());
Veri.oturum(id=>id?basla(id):kapi());
}
