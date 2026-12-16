import {catalog} from './verify.mjs'
import {site} from './online.mjs'
import {match} from './relay.mjs'
import {recommendPlan} from './plan.mjs'
import {allowExtras,eligibleReferences,references} from './manual-references.mjs'
import {lstatSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const names=catalog.map(s=>s.name)
const tasks=['documents','development','design','meetings','automation','other']
function checkRoot(root){
 if(!root||!lstatSync(root).isDirectory())throw Error('Select a local skills directory')
}
function presence(root,name){
 // Only inspect metadata for literal catalog IDs. Never open the skill.
 if(!names.includes(name))return 'unknown'
 try{
  if(!lstatSync(join(root,name)).isDirectory())return 'unknown'
  return lstatSync(join(root,name,'SKILL.md')).isFile()?'found':'unknown'
 }catch(e){return e.code==='ENOENT'?'notFound':'unknown'}
}
export function inventory(root){
 checkRoot(root)
 return names.filter(n=>presence(root,n)==='found')
}
export function checkPlan(root,query,en=false){
 if(typeof query!=='string'||!query.trim())throw Error('Enter a task')
 checkRoot(root)
 const plan=recommendPlan(query,en)
 const steps=plan.items.map(x=>({name:x.name,step:x.step,optional:x.optional===true,status:presence(root,x.name)}))
 return {goal:plan.id,unsupported:!!plan.unsupported,steps,
  found:steps.filter(x=>x.status==='found').map(x=>x.name),
  checkCore:steps.filter(x=>!x.optional&&x.status!=='found').map(x=>x.name),
  checkOptional:steps.filter(x=>x.optional&&x.status!=='found').map(x=>x.name),
  note:!steps.length?(en?'No catalog steps to check.':'확인할 등록 스킬 단계가 없습니다.'):
   (en?'Only matching folder and SKILL.md names were checked. Confirm the source, version and agent availability before installing.':'폴더명과 SKILL.md 파일 존재 여부만 확인했습니다. 설치 전 출처와 버전, 에이전트에서의 사용 가능 여부를 확인하세요.')}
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
const categories={
 inventory:['documents','automation'],store:['design','development','automation','documents'],
 site:['design','development','automation'],pitch:['documents'],report:['documents'],
 meeting:['meetings'],agent:['development','automation']
}
export async function suggestPackage(query,en=false,request=fetch){
 const plan=recommendPlan(query,en)
 const fallback={plan,mode:'local',pair:null}
 if(plan.unsupported||plan.items.length<2||!Object.hasOwn(categories,plan.id))return fallback
 const allowed=plan.items.map(x=>x.name)
 try{
  const r=await request(site+'/api/packages',{credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(5000)})
  if(!r.ok)return fallback
  const d=await r.json()
  if(d.version!==1||d.threshold!==5)return fallback
  const suggestions=d.referenceThreshold===5&&allowExtras(plan,query)?
   eligibleReferences(plan.id,d.optionalReferences?.[plan.id]):[]
  const optionalReferences=suggestions.filter(s=>!plan.manualReferences?.some(r=>r.name===s.name))
   .map(s=>({reference:references().find(r=>r.name===s.name),task:s.task,threshold:5,unit:'sharing keys'}))
  const extra=optionalReferences.length?{optionalReferences}:{}
  for(const mode of ['account','chat']){
   const chat=mode==='chat'
   const options=d.pairOptions?.[mode]?.[plan.id]
   const rows=Array.isArray(options)?options:[(chat?d.chatPairs:d.community)?.[plan.id]]
   let best=null
   for(const row of rows){
    if(!row||(chat?d.chatThreshold!==5||row.task!=='other':!categories[plan.id].includes(row.task)))continue
    const {skills,score}=row
    if(!Array.isArray(skills)||skills.length!==2||new Set(skills).size!==2||
     !skills.every(n=>allowed.includes(n))||!Number.isFinite(score)||score<0||score>1)continue
    if(!best||score>best.score)best={skills:allowed.filter(n=>skills.includes(n)),score,threshold:5,
     unit:chat?'sharing keys':'accounts',task:chat?null:row.task}
   }
   if(best)return {plan,mode,pair:best,...extra}
  }
  if(optionalReferences.length)return {plan,mode:'references',pair:null,...extra}
 }catch{}
 return fallback
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [cmd,...args]=process.argv.slice(2)
 try{
  if(cmd==='package'&&args.length){
   const en=args[0]==='--en'
   console.log(JSON.stringify(await suggestPackage(args.slice(Number(en)).join(' '),en),null,2))
  }
  else if(cmd==='check-plan'){
   const en=args[1]==='--en'
   console.log(JSON.stringify(checkPlan(args[0],args.slice(1+Number(en)).join(' '),en),null,2))
  }
  else if(cmd==='inventory'&&args.length===1)console.log(JSON.stringify(inventory(args[0])))
  else if(cmd==='preview')console.log(preview(args))
  else if(cmd==='recommend'&&args.length>=2)console.log(JSON.stringify(await suggest(args[0],args.slice(1).join(' '))))
  else console.log('package --en "start an online store" (public package rankings only)\ninventory <skills-directory> (local only)\ncheck-plan <skills-directory> [--en] "task" (local only)\npreview codex documents used xlsx pdf (local only)\nReview and submit one record at '+site+'/connect\nrecommend documents "Excel" (downloads public rankings, query stays local)')
 }catch{console.error('Check arguments and local folder. No observation was sent.');process.exitCode=1}
}
