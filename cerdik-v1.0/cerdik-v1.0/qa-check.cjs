const fs=require('node:fs');
const vm=require('node:vm');
const ctx={};
for(const f of ['math-year1.js','extra.js','bm.js','legacy-bm.js','content.js'])vm.runInNewContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx,{filename:f});
const {mathTopics,extraBanks,bmBanks,yearOneBMBase,cerdikQuestions}=vm.runInNewContext('({mathTopics,extraBanks,bmBanks,yearOneBMBase,cerdikQuestions})',ctx);
const banks=[];
for(let y=1;y<=6;y++){
  const math=y===1?mathTopics.flatMap(t=>t.items.map(q=>({...q,topic:q.topic||t.topic}))):extraBanks[y];
  banks.push(...math.map(q=>({subject:'Matematik',year:y,...q})));
  banks.push(...(bmBanks[String(y)]||[]).map(q=>({subject:'Bahasa Melayu',year:y,...q})));
  if(y===1)banks.push(...yearOneBMBase.map((q,i)=>({subject:'Bahasa Melayu',year:y,topic:'Asas bahasa',prompt:q[0],options:q[1],answerIndex:q[2],explanation:q[3],legacyIndex:i})));
  for(const [subject,key] of Object.entries({'Bahasa Inggeris':'English','Sains':'Science','Pendidikan Islam':'Pendidikan Islam','Bahasa Arab':'Bahasa Arab'}))banks.push(...cerdikQuestions(key,y).map(q=>({subject,year:y,...q})));
  if(y>=4)for(const [subject,key] of Object.entries({'Sejarah':'History','RBT':'RBT'}))banks.push(...cerdikQuestions(key,y).map(q=>({subject,year:y,...q})));
}
const errors=[], duplicates=new Map(), counts={};
for(const q of banks){
  const key=`${q.subject}|${q.year}`;counts[key]=(counts[key]||0)+1;
  const options=q.options||[q.answer,...(q.distractors||[])];
  const ai=Number.isInteger(q.answerIndex)?q.answerIndex:options.indexOf(q.answer);
  if(typeof q.prompt!=='string'||!q.prompt.trim())errors.push(`${key}: missing prompt`);
  if(options.length!==4)errors.push(`${key}: expected four options; got ${options.length}`);
  if(ai<0||ai>=options.length||options[ai]!==q.answer&&q.answer!==undefined)errors.push(`${key}: answer index does not match answer`);
  if(new Set(options.map(String)).size!==options.length)errors.push(`${key}: duplicate options`);
  if(typeof q.explanation!=='string'||!q.explanation.trim())errors.push(`${key}: missing explanation`);
  const normalized=String(q.prompt||'').trim().toLocaleLowerCase('ms');
  const dupeKey=`${key}|${normalized}`;duplicates.set(dupeKey,(duplicates.get(dupeKey)||0)+1);
  for(const text of [q.prompt,q.answer,q.explanation,...options].filter(x=>typeof x==='string'))if(text.includes('\uFFFD'))errors.push(`${key}: replacement character in text`);
}
for(const [k,n] of duplicates)if(n>1)errors.push(`${k}: repeated prompt x${n}`);
const total=Object.values(counts).reduce((a,b)=>a+b,0);
console.log(JSON.stringify({total,counts,errors},null,2));
if(errors.length)process.exitCode=1;
