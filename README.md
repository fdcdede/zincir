# Zincir
Arkadaş grubu için günlük görev zinciri ve 3D yarış.

- `docs/` sitenin kendisi (GitHub Pages bunu yayınlar)
- `src/veri.js` Firebase bağlantısı; değişince: `npx esbuild src/veri.js --bundle --minify --format=iife --target=es2021 --outfile=docs/veri.js`
- `firestore.rules` veritabanı güvenlik kuralları
- `deneme.js` iki oyunculu otomatik deneme (`node deneme.js`)
