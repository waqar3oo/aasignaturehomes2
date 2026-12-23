const fs=require('fs'),path=require('path');
for(const f of fs.readdirSync('assets')){if(f.endsWith('.b64')){fs.writeFileSync(path.join('assets',f.slice(0,-4)),Buffer.from(fs.readFileSync(path.join('assets',f),'utf8'),'base64'));}}
console.log('assets decoded');
