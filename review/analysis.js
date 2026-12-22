function check(ok,message='Check the field names, types and values against the example.'){
 if(!ok)throw new Error(message)
}
const valid=(...values)=>values.every(v=>typeof v==='string'&&v.trim())
const num=Number.isFinite
const key=s=>s.trim().toLowerCase()
const pct=(a,b)=>b?(100*a/b).toFixed(1)+'%':'—'

function analyze(rows){
 check(Array.isArray(rows)&&rows.length>0&&rows.length<=500&&rows.every(r=>r&&typeof r==='object'&&!Array.isArray(r)),'Supply 1–500 JSON records.')
 const time=s=>{check(/^([01]\d|2[0-3]):[0-5]\d$/.test(s));return +s.replace(':','')}
for(const r of rows)check(valid(r.club,r.room)&&time(r.start)<time(r.end))
return rows.map(r=>{
 const conflicts=rows.filter(x=>x!==r&&key(x.room)===key(r.room)&&x.start<r.end&&r.start<x.end)
 return [r.club,r.room,r.start+' – '+r.end,conflicts.map(x=>x.club).join(', ')||'Clear']
})
}
if(typeof module!=='undefined')module.exports=analyze
