// Web dosyalarını www/ klasörüne kopyalar (Capacitor bu klasörü uygulamaya gömer).
const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'..','www');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','icon-maskable-512.png'].forEach(f=>fs.copyFileSync(path.join(__dirname,'..',f),path.join(out,f)));
console.log('www hazır');
