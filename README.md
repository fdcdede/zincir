# Zincir
Arkadaş grubu için günlük görev zinciri ve 3D yarış.

- `web/` sitenin kendisi (GitHub Pages bunu yayınlar)
- `src/veri.js` Firebase bağlantısı; değişince: `npx esbuild src/veri.js --bundle --minify --format=iife --target=es2021 --outfile=web/veri.js`
- `firestore.rules` veritabanı güvenlik kuralları
- `deneme.js` iki oyunculu otomatik deneme (`node deneme.js`)
