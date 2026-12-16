// Pure local audit. Inputs are user-confirmed, never inferred from telemetry.
const roles={
 xlsx:['spreadsheet','tables'],docx:['word','documents'],pdf:['pdf','documents'],pptx:['slides'],
 'webapp-testing':['browser','testing'],playwright:['browser','automation'],
 'gh-fix-ci':['ci','testing'],'frontend-design':['interface'],transcribe:['audio'],
 'notion-meeting-intelligence':['agenda'],'mcp-builder':['integration'],'skill-creator':['authoring']
}
const identifier=/^[a-z0-9][a-z0-9._-]{0,79}$/i
function ids(v){
 if(!Array.isArray(v)||v.length>100||v.some(x=>typeof x!=='string'||!identifier.test(x)))throw Error('Invalid list')
 return [...new Set(v)]
}
const count=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e9
const amount=n=>Number.isFinite(n)&&n>=0&&n<=1e12
export function audit(input){
 if(!input||!Array.isArray(input.skills)||input.skills.length>100)throw Error('Select up to 100 skills')
 const {days=30,budget=null}=input
 if(!count(days)||days<1||days>3650||(budget!=null&&!amount(budget)))throw Error('Invalid period or budget')
 const names=ids(input.skills.map(x=>x.name))
 if(names.length!==input.skills.length)throw Error('Duplicate skill ID')
 const rows=input.skills.map(x=>{
  const {name,uses=null,success=null,cost=null,required=false}=x
  if(typeof required!=='boolean'||(uses!=null&&!count(uses))||(success!=null&&(!count(success)||uses==null||success>uses))||(cost!=null&&!amount(cost)))throw Error('Invalid totals')
  const tags=ids(x.tags??(Object.hasOwn(roles,name)?roles[name]:[]))
  const needs=ids(x.needs??[]),conflicts=ids(x.conflicts??[])
  if(needs.includes(name)||conflicts.includes(name))throw Error('Self reference')
  return {name,uses,success,cost,required,tags,needs,conflicts,
   missing:needs.filter(n=>!names.includes(n)),perUse:uses&&cost!=null?cost/uses:null,
   perSuccess:success&&cost!=null?cost/success:null,rate:uses&&success!=null?success/uses:null,
   usesPer30Days:uses==null?null:uses*30/days}
 })
 const pairs=[]
 for(const [i,a] of rows.entries())for(const b of rows.slice(i+1)){
  const common=a.tags.filter(t=>b.tags.includes(t))
  const conflict=a.conflicts.includes(b.name)||b.conflicts.includes(a.name)
  if(common.length||conflict)pairs.push({skills:[a.name,b.name],common,conflict,
    sameScope:!!common.length&&common.length===a.tags.length&&common.length===b.tags.length})
 }
 const results=rows.map(x=>{
  const reliedOn=rows.filter(y=>y.needs.includes(x.name)).map(y=>y.name)
  const protectedSkill=x.required||reliedOn.length>0
  const flags=[]
  if(x.uses===null)flags.push('unknown')
  if(x.uses===0&&days>=30)flags.push('unused')
  if(x.uses>0&&x.success===0)flags.push('noSuccess')
  if(budget!=null&&x.perSuccess!=null&&x.perSuccess>budget)flags.push('overBudget')
  if(x.cost>0&&x.uses===0)flags.push('idleCost')
  if(x.missing.length)flags.push('missing')
  if(pairs.some(p=>p.conflict&&p.skills.includes(x.name)))flags.push('conflict')
  const action=protectedSkill?'keep':flags.includes('unused')?'considerDisabling':
   flags.some(f=>f!=='unknown')?'review':x.uses==null?'unmeasured':'keep'
  return {...x,reliedOn,flags,action}
 })
 return {days,budget,results,pairs}
}
import {pathToFileURL} from 'node:url'
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 if(process.stdin.isTTY||process.argv.includes('--help')){console.log('Pipe a JSON array of IDs or measured inventory into node scripts/audit.mjs. See AUDIT.md.');process.exit(0)}
 try{
  let raw=''
  process.stdin.setEncoding('utf8')
  for await(const chunk of process.stdin){
   raw+=chunk
   if(raw.length>200000)throw Error()
  }
  const input=JSON.parse(raw)
  console.log(JSON.stringify(audit(Array.isArray(input)?{skills:input.map(name=>({name}))}:input),null,2))
 }catch{console.error('Invalid local inventory or measurements. See AUDIT.md.');process.exitCode=1}
}
