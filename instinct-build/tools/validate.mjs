const fs=require('fs');
const code=fs.readFileSync(new URL('../assets/data.js',',import.meta.url),'utf8')+"\n"+fs.readFileSync(new URL('../assets/bank.js',',import.meta.url),'utf8')+`
;console.log('totals: pms',BANK.filter(q=>q.ex==='pms').length,'mfd',BANK.filter(q=>q.ex==='mfd').length,'all',BANK.length);
const ids=new Set(); let bad=[];
for(const q of BANK){ if(ids.has(q.id)) bad.push('dup '+q.id); ids.add(q.id);
  if(!q.q||!Array.isArray(q.o)||q.o.length!==4||typeof q.a!=='number'||q.a<0||q.a>3) bad.push('shape '+q.id);
  if(!q.e&&!q.m) bad.push('no-expl '+q.id); if(!q.c) bad.push('no-concept '+q.id); if(!(q.ch>=1&&q.ch<=12)) bad.push('ch '+q.id); }
console.log('problems:',bad.length?bad.join(';'):'none');
const nums=BANK.filter(q=>q.n); console.log('numericals: pms',nums.filter(q=>q.ex==='pms').length,'mfd',nums.filter(q=>q.ex==='mfd').length);
const missingC=[...new Set(BANK.map(q=>q.c))].filter(c=>!CONCEPTS[c]);
console.log('missing concept labels:',missingC.join(',')||'none');
const chDist={}; BANK.forEach(q=>{const k=q.ex+'-ch'+q.ch; chDist[k]=(chDist[k]||0)+1});
for(const ex of ['pms','mfd']) for(let c=1;c<=12;c++) if(!chDist[ex+'-ch'+c]) console.log('EMPTY chapter:',ex,c);
`;
eval(code);
