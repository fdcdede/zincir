const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0].split('#')[0];if(f=='/')f='/index.html';const p=f=='/veri.js'?'sahte-veri.js':'docs'+f;if(!fs.existsSync(p)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png'}[path.extname(f)]});r.end(fs.readFileSync(p))}).listen(8123);
const ok=(a,b)=>console.log(a?'  tamam':'  HATA ',b);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:800},timezoneId:'Europe/Istanbul',reducedMotion:'reduce'});await ctx.route(/googleapis|gstatic|languagetool/,r=>r.abort());
const ac=async t=>{const p=await ctx.newPage();p.on('pageerror',e=>console.log('  SAYFA HATASI',e.message));await p.clock.install({time:new Date(t)});await p.goto('http://localhost:8123/');return p};
const gec=p=>p.evaluate(()=>{const s=document.querySelector('#skip');s&&!s.hidden&&s.click()});
const A=await ac('2027-01-02T20:00:00+03:00');await A.waitForSelector('#k-form:not([hidden])');await A.screenshot({path:'s1.png'});
await A.click('[data-kip=kayit]');await A.fill('#k-ad','Furkan');await A.fill('#k-sifre','gizli123');await A.fill('#k-kod','yanlis');await A.click('#k-git');await A.waitForSelector('#k-err:not([hidden])');ok((await A.textContent('#k-err')).includes('Davet'),'yanlis kod reddedildi');await A.screenshot({path:'s2.png'});
await A.fill('#k-kod','abc');await A.click('#k-git');await A.waitForSelector('#uygulama:not([hidden])');await A.waitForTimeout(1500);await A.screenshot({path:'s3.png'});
ok(!await A.$('form.f'),'form kendiliginden acilmiyor');await A.click('[data-open=satranc]');
const Bp=await ac('2027-01-02T20:00:00+03:00');await Bp.click('[data-kip=kayit]');await Bp.fill('#k-ad','Kaan');await Bp.fill('#k-sifre','gizli456');await Bp.fill('#k-kod','abc');await Bp.click('#renkler label:nth-child(3)');await Bp.click('#k-git');await Bp.waitForSelector('#uygulama:not([hidden])');
await A.bringToFront();await A.click('[data-open=ingilizce]');await A.click('[data-sev=B1]');await A.waitForSelector('.kart');await A.fill('#f-cum','yarim kalan');
await Bp.bringToFront();for(const t of['satranc','spor']){if(await Bp.$('[data-open='+t+']'))await Bp.click('[data-open='+t+']');await Bp.click('form.f .go');await Bp.waitForTimeout(400);ok(await Bp.$('.cine'),t+' sahnesi kendiliginden oynadi');await gec(Bp);await Bp.waitForTimeout(200)}
await A.bringToFront();await A.waitForTimeout(500);ok(await A.inputValue('#f-cum')==='yarim kalan','baskasi kayit girince yarim form silinmedi');
await A.click('#t-pist');await A.waitForTimeout(2500);const pi=await A.textContent('#view');ok(pi.includes('Kaan')&&pi.includes('20 m'),'Kaan\'in 20 metresi Furkan\'da goruldu');ok(pi.includes('Deneme turu'),'deneme turu yazisi');await A.screenshot({path:'s4.png'});
await A.click('#t-akis');await A.click('[data-r]');await Bp.bringToFront();await Bp.click('#t-akis');await Bp.waitForTimeout(200);ok((await Bp.textContent('#view')).includes('Helal 1'),'tepki karsi tarafta gorundu');
// 21.30: durtme
await A.bringToFront();await A.clock.setFixedTime(new Date('2027-01-02T21:30:00+03:00'));await A.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await A.click('#t-pist');await A.waitForTimeout(300);
ok(await A.isVisible('[data-nudge=ukaan]'),'21.30\'da durt dugmesi cikti');await A.waitForTimeout(1500);await A.screenshot({path:'s5.png'});await A.click('[data-nudge=ukaan]');const link=await A.getAttribute('#toast a','href');ok(decodeURIComponent(link).includes('Kaan, zinciri bozuyorsun! Kalk, 1 görevin kaldı'),'WhatsApp mesaji');
await Bp.bringToFront();await Bp.click('#t-gorev');if(await Bp.$('[data-open=kitap]'))await Bp.click('[data-open=kitap]');await Bp.fill('#f-kad','Nutuk');await Bp.fill('#f-top','600');await Bp.fill('#f-sf','30');await Bp.click('form.f .go');await Bp.waitForTimeout(300);await gec(Bp);
await A.bringToFront();await A.waitForTimeout(400);ok((await A.textContent('#view')).match(/Kaan.*?35 m/s)&&(await A.textContent('#view')).match(/Furkan.*?5 m/s),'durtme bonusu ikisine de yazildi');
// red
await A.click('#t-gorev');await A.evaluate(()=>window.RED=1);if(await A.$('[data-open=satranc]'))await A.click('[data-open=satranc]');await A.click('form.f .go');await A.waitForTimeout(600);await gec(A);await A.waitForTimeout(400);ok((await A.textContent('#view')).includes('0/5'),'sunucu reddedince kayit geri alindi');await A.evaluate(()=>window.RED=0);
// ayar + yedek + geri al
await A.click('#t-ayar');await A.screenshot({path:'s6.png',fullPage:true});const dl=A.waitForEvent('download');await A.click('[data-yedek]');ok((await dl).suggestedFilename()==='zincir-yedek-2027-01-02.json','yedek indi');await A.click('[data-sus]');await A.click('[data-sahneler]');ok((await A.textContent('[data-sahneler]'))==='Kapalı','sahne ayari kapandi');await A.click('[data-sahneler]');await Bp.bringToFront();
// gun degisimi: 03.59 hala 2 Ocak, 04.01 3 Ocak; 4 Ocak'ta sifir
const git=async(p,t)=>{await p.clock.setFixedTime(new Date(t));await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await p.waitForTimeout(400);return p.textContent('#date')};
ok((await git(Bp,'2027-01-03T03:59:00+03:00')).includes('2 Ocak'),'03.59 hala onceki gun');ok((await git(Bp,'2027-01-03T04:01:00+03:00')).includes('3 Ocak'),'04.01 yeni gun');
await Bp.click('#t-gorev');ok((await Bp.textContent('.stats')).startsWith('1gün'),'zincir 1 gun');
ok((await git(Bp,'2027-01-04T09:00:00+03:00')).includes('4 Ocak'),'4 Ocak');ok((await Bp.textContent('.stats')).startsWith('0gün'),'resmi baslangicta zincir sifirdan');await Bp.click('#t-pist');ok((await Bp.textContent('#view')).includes('bitiş 210 metre'),'ilk resmi yaris 210 m');
await A.bringToFront();await A.click('[data-cikis]');await A.waitForSelector('#k-form:not([hidden])');await A.fill('#k-ad','Furkan');await A.fill('#k-sifre','yanlis1');await A.click('[data-kip=giris]');await A.click('#k-git');await A.waitForTimeout(300);ok((await A.textContent('#k-err')).includes('yanlış'),'yanlis sifre');await A.fill('#k-sifre','gizli123');await A.click('#k-git');await A.waitForSelector('#uygulama:not([hidden])');ok(true,'yeniden giris');
ok(await A.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'yana tasma yok');await b.close();srv.close()})().catch(e=>{console.log('DURDU',e.message);process.exit(1)})
