import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const skills=JSON.parse(readFileSync(new URL('./catalog.json',import.meta.url),'utf8'))
export function match(query){
 const q=query.toLowerCase().normalize('NFKC')
 const words=new Set(q.split(/[^a-z0-9]+/))
 return skills.map(s=>({...s,hits:s.tags.filter(t=>/^[a-z0-9]+$/.test(t)?words.has(t):q.replace(/\s+/g,'').includes(t))}))
 .filter(s=>s.hits.length).sort((a,b)=>b.hits.length-a.hits.length).slice(0,3)
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const found=match(process.argv.slice(2).join(' '))
 if(!found.length)console.log('No local match · 일치하는 후보가 없습니다.')
 for(const s of found)console.log(s.name+' · '+s.purpose+' ['+s.hits.join(', ')+']\n'+s.url)
}
