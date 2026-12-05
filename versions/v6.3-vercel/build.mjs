import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
let html=read('index.html').replace(/<link rel="manifest"[^>]*>/,'').replace('<link rel="stylesheet" href="style.css">','<style>'+read('style.css')+'</style>');
html=html.replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+read(f).replace(/<\/script/gi,'<\\/script')+'</script>');
fs.writeFileSync(new URL('../JEE-Focus-v6.3.html',import.meta.url),html);
console.log('Standalone built');
