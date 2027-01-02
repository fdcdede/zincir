import re
s=open('yap_v4.py',encoding='utf8').read()
d=open('duz.py',encoding='utf8').read()
# 1) duz.py'nin urettigi dosyalari al, sonra uzerine yeni dizilis
exec(compile(d,'duz','exec'),{'__name__':'x'})
s=open('yap.py',encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
cut("{ad:'Velet'","{ad:'Hırt'",r'''{ad:'Diva',hafta:'4. hafta',tip:'Kendine göre üst segment, 4 metre',bg:0xf3c3cf,yer:0x8d6a78,ol:1.9,wh:1.15,bx:-1.3,don:.8,en:.42,bar:1.1,
laf:['Ayy siz kimsiniz ya? Benim segmentim değilsiniz.',['Abla bi fotoğraf çekilebilir miyiz?','Menajerimden randevu al tatlım.'],'Bu elbise sizin kiranızdan pahalı canım.','Dokunma! Fön yeni!',['Abla o çanta orijinal mi?','Ayy, yaklaşma bana.'],'Ben buraya düşecek kadın mıydım?','Işığım nerde? Sağ profilim güzel.'],
gir:'Ayy siz kimsiniz ya? Benim segmentim değilsiniz.',dir:'Ayy yeter! Karşınızda DİVA var!',bit:'Topuğum! O topuk orijinaldi!',
d:[['Kim?','Dördünün de en büyüğü, boyu da havası da. Dolgu dudak, dudağının yanında ben, rüzgâr çıkaran kirpikler. Elinden telefon düşmez.'],['Nasıl savaşır?','Parfüm bulutuna boğar, kirpiklerini çırpıp ekibi uçurur, dev öpücük yollar.'],['Nerede?','Düğün salonunun kırmızı halısı.'],['Yara izleri','Yarıda rimeli akar, kirpiğinin biri sarkar. Sonda kirpik düşer, fön bozulur, kürk dağılır.'],['Final','Topuğu kırılır. Sonra Hırt\'ın annesi gelir ve Diva\'nın asıl adını öğreniriz.'],['Kişi başı can','280']]},
''')
r("hafta:'2. hafta',tip:'Mahalle delikanlısı","hafta:'1. hafta',tip:'Mahalle delikanlısı")
r("ad:'Basık Abi',hafta:'3. hafta'","ad:'Tırrek',hafta:'2. hafta'")
r("ad:'Okey Dayı',hafta:'4. hafta'","ad:'Okey Dayı',hafta:'3. hafta'")
r("Velet, Hırt, Basık Abi, Okey Dayı","Hırt, Tırrek, Okey Dayı, Diva")
i=s.index("ad:'Hırt'");j=s.index("ad:'Tırrek'");s=s[:i]+s[i:j].replace("['Kişi başı can','175']","['Kişi başı can','140']")+s[j:]
i=s.index("ad:'Tırrek'");j=s.index("ad:'Okey Dayı'");s=s[:i]+s[i:j].replace("['Kişi başı can','210']","['Kişi başı can','175']")+s[j:]
i=s.index("ad:'Okey Dayı'");j=s.index("''')",i);s=s[:i]+s[i:j].replace("['Kişi başı can','280']","['Kişi başı can','210']")+s[j:]
cut("['Yara izleri','Yarıda gözü morarır, kasketi yamulur.","['Kişi başı can','210']]}];","['Yara izleri','Yarıda çayı gömleğine dökülür, taşları ıstakadan düşmeye başlar, kasketi yamulur. Sonda ıstakası kırılır, taşlar yere saçılır, kasketi düşer, bıyığı dağılır.'],['Final','İlk kez ayağa kalkar. Tam okeye dönerken ekip masayı devirir.'],")
cut("# velet: aile benzerligi",'cut("/* ---- 2 Ergen',"cut('/* ---- 1 Velet ---- */','/* ---- 2 Ergen ---- */',open('diva.js',encoding='utf8').read())\n")
r("# mekan: sokak kosesi\n","# mekan: dugun salonu, sokak kosesi\ni=s.index('()=>{',s.index('const MEK=['));j=s.index('()=>{const P=M(0x8b92a5);');s=s[:i]+open('mekan0.js',encoding='utf8').read()+s[j:]\n")
r('r(",normal,ejder]",",basik,okey]")' if 'r(",normal,ejder]"' in s else ",normal,ejder]",'r(",normal,ejder]",",basik,okey]")' if 'r(",normal,ejder]"' in s else ",basik,okey]")
s=s.replace("const YAP=[velet,benli","const YAP=[diva,benli")
open('yap.py','w',encoding='utf8').write(s)

s=open('oyun.js',encoding='utf8').read()
r("KX=[-2.7,-1.25,.45,2.35]","KX=[2.35,-2.75,-1.55,-.05],SR=[1,2,3,0]")
r("f?(sec<3?`Sıradaki: ${BOS[sec+1].ad}`:'Baştan izle')","f?(sec?`Sıradaki: ${BOS[SR[SR.indexOf(sec)+1]].ad}`:'Baştan izle')")
r("sec=(sec+1)%4;","sec=SR[(SR.indexOf(sec)+1)%4];")
r("$('#sec').innerHTML=BOS.map((x,i)=>","$('#sec').innerHTML=SR.map(i=>[BOS[i],i]).map(([x,i])=>")
r("y+(i%2?26:0)","y+(i===2?26:0)")
r("ins.position.set(-1.95,0,.3)","ins.position.set(-3.55,0,.1)")
r("pv.set(Math.sin(yaw)*8.6*k,1.9*k,Math.cos(yaw)*8.6*k);lv.set(0,1.1,0)","pv.set(-.3+Math.sin(yaw)*11*k,2.2*k,Math.cos(yaw)*11*k);lv.set(-.3,1.75,0)")
r("const r=kiy?6:","const r=kiy?7:")
r("(sec>1?6.4:5.6)*ya*o","(sec!==1?6.4:5.6)*ya*o")
r("o*[2.05,2.3,2.25,2.05][sec]","o*[2.5,2.3,2.25,2.05][sec]")
r("(sec===1||sec===0?sv.giz*2.6:0)","(sec===1?sv.giz*2.6:0)") if "(sec===1||sec===0?sv.giz*2.6:0)" in s else r("sec===1||sec===0?sv.giz*2.6:","sec===1?sv.giz*2.6:")
# diva hareketleri
i=s.index("if(sec===0){const e=ESYA[3]");j=s.index("else if(sec===1){A(1500",i);s=s[:i]+"if(sec===0)await[opucuk,kirp,parfum][s.kr=((s.kr??-1)+1)%3](sek);\n"+s[j:]
r("if(sec===2)await basikGel();","if(sec===0)await divaGel();else if(sec===2)await basikGel();")
r("else if(sec===3)await okeySon();else{","else if(sec===3)await okeySon();else if(sec===0)await divaSon();else{")
i=s.index("if(sec===0)await A(1000,p=>{s.uc=[lr(0,.75");j=s.index("else if(sec===1){await A(700",i);s=s[:i]+s[j+5:]
r("if(l!==yara){yara=l;K[sec].y(l)}","if(l!==yara){const e=yara;yara=l;K[sec].y(l);if(l>e)yaraAn(l)}")
r("el.style.transform=`translate(${Math.max(12,Math.min(w-bw-12,x))}px,${Math.max(sv?12:86,Math.min(h*.5,y-bh))}px)`;","const bx=Math.max(12,Math.min(w-bw-12,x)),sb=$('#ses'),alt=!sb.hidden&&bx+bw>sb.offsetLeft-8?sb.offsetTop+sb.offsetHeight+10:0;el.style.transform=`translate(${bx}px,${Math.max(sv?12:86,alt,Math.min(h*.5,y-bh))}px)`;")
open('oyun.js','w',encoding='utf8').write(s)
