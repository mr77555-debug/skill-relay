import {catalog} from './verify.mjs'
import {site} from './online.mjs'
import {match} from './relay.mjs'
import {lstatSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const names=catalog.map(s=>s.name)
const tasks=['documents','development','design','meetings','automation','other']
export function inventory(root){
 // Only check public catalog names. Never open skill contents or follow skill symlinks.
 if(!lstatSync(root).isDirectory())throw Error('Select a local skills directory')
 return names.filter(n=>{
  try{return lstatSync(join(root,n)).isDirectory()&&lstatSync(join(root,n,'SKILL.md')).isFile()}catch{return false}
 })
}
export function preview([agent,task,field,...skills]){
 if(!['codex','claude','copilot','other'].includes(agent)||!tasks.includes(task)||
 !['installed','used','success','failure','repeat'].includes(field)||!skills.length||skills.length>2||
 new Set(skills).size!==skills.length||skills.some(n=>!names.includes(n))||
 (field==='installed'&&(task!=='other'||skills.length!==1)))throw Error('Invalid observation. See help.')
 return JSON.stringify({version:4,agent,task,field,skills})
}
export async function suggest(task,query,request=fetch){
 if(!tasks.includes(task))throw Error('Unknown task')
 const local=match(query,{broad:true}).map(s=>s.name)
 try{
  const r=await request(site+'/api/v4',{credentials:'omit',redirect:'error',signal:AbortSignal.timeout(5000)})
  if(!r.ok)throw Error()
  const data=await r.json()
  if(data.version!==4||data.policy!==1||!Array.isArray(data.rankings))throw Error()
  const pairs=data.rankings.filter(x=>x.task===task&&Array.isArray(x.skills)&&x.skills.length===2&&
    x.skills.every(n=>names.includes(n))&&x.skills.some(n=>local.includes(n))&&Number.isFinite(x.score)&&x.score>=0&&x.score<=1)
  if(pairs.length)return {mode:'community',pairs:pairs.slice(0,3).map(x=>({skills:x.skills,score:x.score})),local}
 }catch{}
 return {mode:'local',local}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [cmd,...args]=process.argv.slice(2)
 try{
  if(cmd==='inventory'&&args.length===1)console.log(JSON.stringify(inventory(args[0])))
  else if(cmd==='preview')console.log(preview(args))
  else if(cmd==='recommend'&&args.length>=2)console.log(JSON.stringify(await suggest(args[0],args.slice(1).join(' '))))
  else console.log('inventory <skills-directory> (local only)\npreview codex documents used xlsx pdf (local only)\nReview and submit one record at '+site+'/connect\nrecommend documents "Excel" (downloads public rankings, query stays local)')
 }catch{console.error('Check arguments and local folder. No observation was sent.');process.exitCode=1}
}
