const fs=require('fs'),f=fs.readdirSync('/input')[0]
fs.mkdirSync('/output',{recursive:true})
fs.writeFileSync('/output/'+f.slice(0,-3)+'.out',fs.readFileSync('/input/'+f,'utf8').trim().split('\n').slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n')
