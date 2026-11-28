// Jalankan: node buat-index.js   (setiap menambah/menghapus file di folder soal/)
const fs=require('fs');
const f=fs.readdirSync('soal').filter(x=>x.endsWith('.json')&&x!=='index.json'&&!x.startsWith('_')).sort();
fs.writeFileSync('soal/index.json',JSON.stringify(f,null,1));
console.log('index.json berisi',f.length,'file:\n'+f.join('\n'));
