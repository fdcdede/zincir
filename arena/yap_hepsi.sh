# demo + site arenasi: bash yap_hepsi.sh
set -e; cd /home/claude/boss; python3 duz2.py; python3 yap.py
python3 - <<'P'
p='boss.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r('/* ---- cizim ---- */',open('replik.js',encoding='utf8').read()+'/* ---- cizim ---- */')
r("b.laf[lafi%b.laf.length]","b.rac[lafi%b.rac.length]")
r("const L=BOS[sec].laf,i=sv.sir++%5;if(sv.sir%2)de(L[sv.la++%L.length]);","const i=sv.sir++%5;if(sv.sir%2)de(sozu(sv.can,sv.la++));")
open(p,'w',encoding='utf8').write(s)
P
python3 site.py
