# Demo sayfasindan sitenin arenasini uretir: docs/savas.html
s=open('/home/claude/boss/boss.html',encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
r('https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js','three.min.js')
r('</style>','html,body{height:100%;overflow:hidden}#st{height:100%}.pad{display:none}</style>')
r("const de=(x,ms=0)=>{","""let CAN=null;const tmz=x=>!window.AILE?x:Array.isArray(x)?x.map(tmz):x.replace(/amınıyüm/g,'ya').replace(/amınıza goyacak/g,'sizi bi güzel dövecek').replace(/Siktir git/g,'Yürü git').replace(/Ananı\\.\\.\\./g,'Eyvah...').replace(/,? amk/g,'');
const de=(x,ms=0)=>{x=tmz(x);""")
r("e.append(x);e.hidden=false}","e.append(tmz(x));e.hidden=false}")
r("const l=b.rac[lafi%b.rac.length];","const l=tmz(b.rac[lafi%b.rac.length]);")
r("textContent=`%${c}`","textContent=sv.top?`${Math.round(Math.max(0,sv.can)/100*sv.top)} / ${sv.top}`:`%${c}`")
r("function yaraAn(l){if(!sv)return;","function yaraAn(l){if(!sv||sv.ilk)return;")
r("sayi('-'+hasar,","sayi(sv.yaz||'-'+hasar,")
r("sv.can-=5;canYaz();sayi('-5',","sv.can-=sv.hs||5;canYaz();sayi(sv.yaz||'-5',")
r("const g=new t.Group(),R=M(renk),q={g};","const g=new t.Group(),R=M(renk),q={g,R};")
i=s.index("async function savas(oto)");j=s.index("await giris();if(!oto)",i)
k=s.rindex("canYaz();K[sec].y(0);dugme();",i,j+1)
s=s[:k]+"K[sec].y(0);if(CAN)Object.assign(sv,CAN,{ilk:1});canYaz();sv.ilk=0;dugme();if(CAN&&!CAN.giris)EKIP.forEach(w=>w.g.visible=true);else "+s[j:]
r("window.__z=()=>({sv,isler});","window.__z=()=>({sv,isler,sec,yara});",s.count("window.__z=()=>({sv,isler});"))
r("yaz();requestAnimationFrame(frame);","""/* ---- siteden gelen emirler ---- */
const boya=l=>EKIP.forEach((w,i)=>{const m=M(parseInt(l[i%l.length].slice(1),16));w.g.traverse(o=>{if(o.isMesh&&o.material===w.R)o.material=m});w.R=m});
async function kaybet(){const s=sv;s.mesgul=1;await diren();de({2:'Basın gidin lan, egzozumu yersiniz!',3:'Çay paralarını bırakın, dağılın.',0:'Ayy, benim seviyeme çıkamadınız tatlım.'}[sec]);await karsi();await bek(300);EKIP.forEach((w,i)=>{w.is=1;bek(i*90).then(()=>kos(w,w.ev,[w.ev[0]+6.5,w.ev[1]],1500))});await bek(2200);de('Haftaya yine gelin, bekliyom!');if(sec===0)de('Haftaya yine gelin, selfi çekeriz.');s.bitti=1}
window.Savas={
tanit(k,aile){window.AILE=aile;dur();CAN=null;sec=k;kiy=false;yara=0;lafi=Math.floor(Math.random()*10);yaw=YW();yaz()},
konus(){if(sv)de(sv.can>55?BOS[sec].rac[lafi++%BOS[sec].rac.length]:sozu(sv.can,sv.la++));else{lafi++;yaz()}},
async kur(o){window.AILE=o.aile;dur();sec=o.sec;boya(o.ekip);CAN={can:o.can,top:o.top,giris:o.giris};await savas(0)},
can(c){if(sv){sv.can=c;canYaz()}},
async vur(o){const s=sv;if(!s)return;s.mesgul=1;const i=s.sir++%5;if(s.sir%2)de(sozu(s.can,s.la++));s.yaz=o.yazi;s.hs=o.yuzde;if(o.tur==='y')await at(i);else await vurus(i,o.yuzde);if(s.sir%3===0)await karsi();s.mesgul=0},
async final(o){window.AILE=o.aile;dur();sec=o.sec;boya(o.ekip);CAN={can:14,top:0,giris:false};if(!o.win&&sec===1)return yetmez();await savas(0);sv.mesgul=1;if(o.win){await diren();await dalis()}else await kaybet()}};
yaz();requestAnimationFrame(frame);parent!==window&&parent.postMessage('arena-hazir',location.origin);""")
r('translate(${a-q.e.offsetWidth/2}px','translate(${Math.max(10,Math.min(w-q.e.offsetWidth-10,a-q.e.offsetWidth/2))}px')
open('/home/claude/site/docs/savas.html','w',encoding='utf8').write('<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"></head><body>'+s+'</body></html>')
