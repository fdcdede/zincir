s=open('yap_v4.py',encoding='utf8').read()
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:90]; s=s.replace(a,b)
s=s.replace('Taş Abi, Ejder Dayı','Basık Abi, Okey Dayı')
cut("{ad:'Taş Abi'","''')\n# velet",r'''{ad:'Basık Abi',hafta:'3. hafta',tip:'Arabası yere yapışık, 1 metre 80',bg:0x54427c,yer:0x3b3c4a,ol:1,wh:1.6,bx:-1.25,don:.85,en:.33,bar:1.15,
laf:['Bizim oğlanın montunu siz mi yırttınız lan?',['Abi müziği kısar mısın?','Kısılmıyo la, düğmesi kopuk.'],'Arabaya yaslanma lan, yeni cila!','Basık olacak oğlum araba, asfaltı öpecek.',['Abi bu araba kasisten geçer mi?','Geçer. Altı geçmez.'],'Egzozu duymadıysan bi tur daha atarım amk.'],
gir:'Bizim oğlanın montunu siz mi yırttınız lan?',dir:'Konvoy! Kornalara asılın lan!',bit:'Altını sürttünüz lan, altını!',
d:[['Kim?','Hırt\'ın "abime diyecem" dediği abi. Jöleli saç, dar gömlek, sivri ayakkabı, gece bile güneş gözlüğü.'],['Savaş nasıl başlar?','Önce bas sesi gelir, sonra neonlu araba. Kasise takılır.'],['Nasıl savaşır?','Patinaj çekip ekibi dumana boğar, müziği açıp geri savurur.'],['Yara izleri','Yarıda gözlüğünün camı düşer. Sonda jölesi bozulur, gömleği yırtılır.'],['Final','Konvoyunu çağırır, sonra arabasına kaçar. Ekip arabayı içindeki adamla beraber havaya kaldırır.'],['Kişi başı can','210']]},
{ad:'Okey Dayı',hafta:'4. hafta',tip:'Kahvenin reisi, ayağa kalkınca 2 buçuk metre',bg:0x8a5a3c,yer:0x9c6b47,ol:1.2,wh:1.35,bx:-1.3,don:.8,en:.55,bar:1.15,
laf:['Taşı koy da konuş yeğenim.',['Dayı çay tazeliyim mi?','Tazele. Bunlara da ıhlamur yap, lazım olacak.'],'Ben kalkarsam bu kahve kapanır lan.','Hırt\'ı atletle yollamışsınız eve, ayıp.',['Dayı oyun kaç kaç?','Ben kazanıyom. Hep ben kazanıyom.'],'Gürültü yapmayın lan, taş sayıyom.'],
gir:'Bi el bitsin, geliyom.',dir:'Kalkıyom lan.',bit:'Elim çok güzeldi amk, bozdunuz.',
d:[['Kim?','Mahallenin reisi. Savaşa bile sandalyesinden kalkmaz.'],['Nasıl savaşır?','Dev okey taşları fırlatır, ıstakayla yeri süpürür.'],['Nerede?','Mahalle kahvesi.'],['Yara izleri','Yarıda gözü morarır, kasketi yamulur. Sonda kasketi düşer, kelini görürüz.'],['Final','İlk kez ayağa kalkar. Ekip masayı devirir. Sonra Hırt\'ın annesinin terliği iner, dört belalı kuyruk olup eve gider.'],['Kişi başı can','280']]}];
''')
cut('r("const gov=grp',"# mekan: sokak","")
cut("# ejder: semaver",'r("const YAP=[velet',r'''i=s.index("()=>{const A=M(0xc4a67c)");j=s.index("const YAP=[",i)
s=s[:i]+open('mekan.js',encoding='utf8').read()+s[j:]
cut("/* ---- 3 Normal ---- */","/* ---- mekanlar ---- */",open('yeni.js',encoding='utf8').read())
r(",normal,ejder]",",basik,okey]")
''')
open('yap.py','w',encoding='utf8').write(s)

s=open('oyun_v4.js',encoding='utf8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]); s=s.replace(a,b)
one("function pisir(kok,renk){","function pisir(kok,renk,hdf=0x343748){")
one("m===M(0x343748)?M(renk):m","renk!==undefined&&m===M(hdf)?M(renk):m")
one("KX=[-5.6,-3.5,.9,11.5]","KX=[-2.7,-1.25,.45,2.35]")
one("/* ---- zaman: await A",open('sahne.js',encoding='utf8').read().split('//@@')[0]+"/* ---- zaman: await A")
i=s.index("else if(sec===2){await A(520");j=s.index("const KOM=M(",i)
s=s[:i]+"else if(sec===2)await(s.kr^=1)?patinaj(sek):muzik(sek);\nelse await(s.kr^=1)?taslar(sek):supur(sek)}\n"+s[j:]
i=s.index("async function giris(){");j=s.index("else{de(b.gir);s.giz=1;",i)
s=s[:i]+"async function giris(){const s=sv,b=BOS[sec];if(sec===2)await basikGel();else if(sec===3){de(b.gir);await bek(1500);s.sal=1;await bek(260);s.sal=0;de('Kalkmam ama. Siz gelin.');await bek(1100)}\n"+s[j:]
one("else{A(1200,p=>{s.bol=","else if(sec===2)await konvoy();\nelse if(sec===3){de('...');await A(1500,p=>s.uy=ea(p));toz(b.bx,.05,.5,9,1.3);de('Oturun lan yerinize!');uzak('Kahveden biri','Ayağa kalktı... Kaçın!')}\nelse{A(1200,p=>{s.bol=")
one("if(sec===1)await montYirt();else{","if(sec===1)await montYirt();else if(sec===2)await basikSon();else if(sec===3)await okeySon();else{")
i=s.index("else if(sec===2)K[2].dok()");j=s.index("if(sec===1){s.kim=1",i);s=s[:i]+s[j:]
one("s.bitti=1;s.yak=0;","s.bitti=1;s.yak=0;if(sec===2){$('#can').hidden=true;EKIP.forEach(w=>w.is=3);dugme();return}")
one("async function savas(oto)",open('sahne.js',encoding='utf8').read().split('//@@')[1]+"async function savas(oto)")
one("K[1].yirt(0);$('#ses')","K[1].yirt(0);sahneTemiz();$('#ses')")
one("$('#ad').textContent=kiy?'Dört belalı'","masaYeri();$('#ad').textContent=kiy?'Dört belalı'")
one("q.k.position.z=kiy&&i===3?-4:0;","q.k.position.z=0;")
one("ins.position.set(-4.65,0,.4)","ins.position.set(-1.95,0,.3)")
one("arena.scale.setScalar(b.ol);y4.alev.visible=!sv;","arena.scale.setScalar(b.ol);")
one("const r=kiy?16:","const r=kiy?6:")
s=s.replace("V(kiy?3:0,0,0)","V(0,0,0)").replace("gu.target.position.set(kiy?3:0,0,0)","gu.target.position.set(0,0,0)").replace(".02*(kiy?2:b.ol)",".02*(kiy?1:b.ol)")
one("sec===2?sv.giz*3.5:0","0")
one("else if(w.is===2)","else if(w.is===3)tut(w,i,s);else if(w.is===2)")
one("if(kiy){const k=Math.max(1,1.75/cam.aspect);pv.set(3.2+Math.sin(yaw)*27*k,4.5*k,Math.cos(yaw)*27*k);lv.set(3.2,3.3,0)}","sahneKare(dt,s);\nif(kiy){const k=Math.max(1,1.6/cam.aspect);pv.set(Math.sin(yaw)*8.6*k,1.9*k,Math.cos(yaw)*8.6*k);lv.set(0,1.1,0)}")
one("*o*(sec===3?1.02:1)","*o");one("(sec===3?1.3:1.12)*o","1.12*o")
one("d=(sec>1?6.6:5.6)*ya*o","d=(sec>1?6.4:5.6)*ya*o")
one("[x,y]=sv?.kim?iz(","[x,y]=sv?.agz?iz(o*sv.agz[0],o*sv.agz[1],0):sv?.kim?iz(")
one("o*(sec===3?2.95:B[1])","o*B[1]") if "o*(sec===3?2.95:B[1])" in s else None
one("o*[2.05,2.3,2.15,2.35][sec]","o*[2.05,2.3,2.25,2.05][sec]")
one("iz(KX[i],-.15,i===3?-3:1)","iz(KX[i],-.1,.5)")
s=s.replace("[.55,.5,.75,.95][sec]","[.55,.5,.5,.6][sec]")
open('oyun.js','w',encoding='utf8').write(s)
