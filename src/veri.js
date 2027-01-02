// Veri katmani: Firebase ile konusan tek dosya. Uygulama sadece window.Veri'yi kullanir.
import {initializeApp} from 'firebase/app';
import {initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, deleteUser} from 'firebase/auth';
import {initializeFirestore, persistentLocalCache, persistentMultipleTabManager, collection, doc, query, where, onSnapshot, setDoc, updateDoc, deleteDoc, getDoc, getDocs, serverTimestamp, deleteField, writeBatch} from 'firebase/firestore';

// Bu degerler sifre degildir; sitenin hangi projeye baglanacagini soyler. Korumayi firestore.rules yapar.
const app = initializeApp({
  apiKey: 'AIzaSyA02E6iv8opF2JItmdQzi4Sp5f9m8zknFY',
  authDomain: 'zincir-76439.firebaseapp.com',
  projectId: 'zincir-76439',
  storageBucket: 'zincir-76439.firebasestorage.app',
  messagingSenderId: '789908277616',
  appId: '1:789908277616:web:83fc2e24ac278571c1a7b5'
});
const auth = initializeAuth(app, {persistence: [indexedDBLocalPersistence, browserLocalPersistence]});
const db = initializeFirestore(app, {localCache: persistentLocalCache({tabManager: persistentMultipleTabManager()})});

// Takma ad -> sahte e-posta. Firebase girisi e-posta ister, oyuncu sadece takma adini gorur.
const TR = {ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u'};
const kisa = ad => ad.trim().toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, h => TR[h]).replace(/[^a-z0-9]/g, '');
const posta = ad => kisa(ad) + '@zincir-76439.firebaseapp.com';
const hata = m => Object.assign(new Error(m), {tr: m});
const cevir = e => e.tr ? e : hata({
  'auth/email-already-in-use': 'Bu takma ad alınmış. Seninse Giriş yap kısmını kullan.',
  'auth/invalid-credential': 'Takma ad ya da şifre yanlış.',
  'auth/wrong-password': 'Takma ad ya da şifre yanlış.',
  'auth/user-not-found': 'Takma ad ya da şifre yanlış.',
  'auth/weak-password': 'Şifre en az 6 karakter olmalı.',
  'auth/password-does-not-meet-requirements': 'Şifre en az 6 karakter olmalı.',
  'auth/too-many-requests': 'Çok fazla deneme oldu. Birkaç dakika bekle.',
  'auth/network-request-failed': 'İnternet bağlantısı yok gibi görünüyor.',
  'permission-denied': 'Sunucu bu kaydı kabul etmedi.',
  'unavailable': 'İnternet bağlantısı yok gibi görünüyor.'
}[e.code] || 'Bir şey ters gitti (' + (e.code || e.message) + ').');
const sar = fn => async (...a) => { try { return await fn(...a); } catch (e) { throw cevir(e); } };

// '2027-01-04' -> ay belgesi '2027-1', gun alani '4', sayi 20270104
const ay = g => +g.slice(0, 4) + '-' + +g.slice(5, 7), gun = g => String(+g.slice(8)), sayi = g => +g.replaceAll('-', '');
const ben = () => auth.currentUser.uid;
let kayitta = false;

window.Veri = {
  kisa,
  // Oturum degisince haber verir: oyuncu kimligi ya da null
  oturum(cb) { onAuthStateChanged(auth, async u => { if (!kayitta) cb(u ? u.uid : null); }); },

  kayit: sar(async (ad, sifre, c, kod) => {
    if (kisa(ad).length < 2) throw hata('Takma adda en az 2 harf ya da rakam olmalı.');
    kayitta = true;
    try {
      const {user} = await createUserWithEmailAndPassword(auth, posta(ad), sifre);
      try {
        await setDoc(doc(db, 'oyuncu', user.uid), {ad: ad.trim(), c, kod: kod.trim(), j: serverTimestamp(), sus: ''});
      } catch (e) {
        await deleteUser(user).catch(() => {});
        throw e.code === 'permission-denied' ? hata('Davet kodu yanlış.') : e;
      }
      return user.uid;
    } finally { kayitta = false; }
  }),

  giris: sar(async (ad, sifre) => {
    const {user} = await signInWithEmailAndPassword(auth, posta(ad), sifre);
    return user.uid;
  }),
  uyeMi: sar(async () => (await getDoc(doc(db, 'oyuncu', ben()))).exists()),
  yarimSil: async () => { await deleteUser(auth.currentUser).catch(() => signOut(auth)); },
  cikis: () => signOut(auth),

  // Ortak kayitlari canli izler; biri bir sey yapinca cb yeniden cagrilir
  izle(bugun, otuzGunOnce, dun, cb, hataCb) {
    const s = {}, dur = [], ekle = (ad, q) => dur.push(onSnapshot(q, r => {
      s[ad] = r.docs.map(d => ({id: d.id, ...d.data({serverTimestamps: 'estimate'})}));
      if (s.oyuncu && s.ay && s.durt && s.tepki && s.kitap && s.film && s.yan && s.boss) cb({...s, oyuncu: s.oyuncu.map(o => ({...o, j: new Date(o.j.toMillis() - 36e5).toISOString().slice(0, 10)}))});
    }, e => hataCb(cevir(e))));
    ekle('oyuncu', collection(db, 'oyuncu'));
    ekle('ay', collection(db, 'ay'));
    ekle('durt', query(collection(db, 'durt'), where('d', '>=', sayi(otuzGunOnce))));
    ekle('tepki', query(collection(db, 'tepki'), where('d', '>=', sayi(dun))));
    ekle('kitap', query(collection(db, 'kitap'), where('u', '==', ben())));
    // cephane hesabi icin son 14 gunun filmleri ve yan gorevleri
    const once = sayi(new Date(Date.parse(bugun + 'T00:00:00Z') - 13 * 864e5).toISOString().slice(0, 10));
    ekle('film', query(collection(db, 'film'), where('d', '>=', once)));
    ekle('yan', query(collection(db, 'yan'), where('d', '>=', once)));
    // boss: son 10 haftanin kayitlari
    ekle('boss', query(collection(db, 'boss'), where('h', '>=', Math.max(20270111, sayi(new Date(Date.parse(bugun + 'T00:00:00Z') - 70 * 864e5).toISOString().slice(0, 10))))));
    return () => dur.forEach(f => f());
  },

  // ek: kitap gorevinde okunan sayfa (n) ve kitap kimligi (b)
  gorev: sar((g, t, v, sn, ek = {}) => setDoc(doc(db, 'ay', ben() + '_' + ay(g)), {u: ben(), m: ay(g), g: {[gun(g)]: {[t]: {v, s: sn, ...ek}}}}, {merge: true})),
  // Kitap ve gorev birlikte yazilir: ya ikisi de olur ya hicbiri (batch)
  kitapOku: sar((g, v, sn, id, k, n) => { const b = writeBatch(db); b.set(doc(db, 'kitap', id), {...k, u: ben()}); b.set(doc(db, 'ay', ben() + '_' + ay(g)), {u: ben(), m: ay(g), g: {[gun(g)]: {kitap: {v, s: sn, n, b: id}}}}, {merge: true}); return b.commit(); }),
  kitapGeri: sar((g, id, k) => { const b = writeBatch(db); b.set(doc(db, 'kitap', id), {...k, u: ben()}); b.update(doc(db, 'ay', ben() + '_' + ay(g)), {[`g.${gun(g)}.kitap`]: deleteField()}); return b.commit(); }),
  kitapBirak: sar(id => updateDoc(doc(db, 'kitap', id), {bir: true})),
  film: sar((g, o) => setDoc(doc(db, 'film', ben() + '_' + sayi(g)), {...o, u: ben(), d: sayi(g)})),
  filmSil: sar(g => deleteDoc(doc(db, 'film', ben() + '_' + sayi(g)))),
  // y: yapilanlar, e: degistirilen gorev, n: yerine gelen
  yan: sar((g, o) => setDoc(doc(db, 'yan', ben() + '_' + sayi(g)), {...o, u: ben(), d: sayi(g)})),
  // h: savasin pazartesisi; alanlar birlestirilir, listeler degistirilir
  boss: sar((h, o) => setDoc(doc(db, 'boss', ben() + '_' + sayi(h)), {...o, u: ben(), h: sayi(h)}, {merge: true})),
  // sadece 11 Ocak 2027'den onceki deneme kaydi silinebilir, kurallar boyle
  bossSil: sar(h => deleteDoc(doc(db, 'boss', ben() + '_' + sayi(h)))),
  geri: sar((g, t) => updateDoc(doc(db, 'ay', ben() + '_' + ay(g)), {[`g.${gun(g)}.${t}`]: deleteField()})),
  durt: sar((to, g) => setDoc(doc(db, 'durt', `${to}_${sayi(g)}_${ben()}`), {to, f: ben(), d: sayi(g)})),
  tepki: sar((e, g, n) => { const r = doc(db, 'tepki', e + '_' + ben()); return n === null ? deleteDoc(r) : setDoc(r, {e, f: ben(), d: sayi(g), n}); }),
  ayar: sar(o => updateDoc(doc(db, 'oyuncu', ben()), o)),
  yedek: sar(async () => {
    const o = {alindi: new Date().toISOString()};
    for (const k of ['oyuncu', 'ay', 'durt', 'tepki', 'kitap', 'film', 'yan', 'boss']) o[k] = (await getDocs(collection(db, k))).docs.map(d => { const x = d.data(); delete x.kod; if (x.j) x.j = x.j.toDate().toISOString(); return {id: d.id, ...x}; });
    return o;
  })
};
