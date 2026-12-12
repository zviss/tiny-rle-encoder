// Tiny RLE: run-length encode lines of capital letters.
// Reads the only file in /input, writes /output/<id>.out.
import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from'node:fs';
const i=R('/input')[0];
const lines=F('/input/'+i,'utf8').split('\n').slice(1).filter(x=>x);
M('/output',{recursive:true});
W('/output/'+i.slice(0,-3)+'.out',lines.map(l=>l.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'));
