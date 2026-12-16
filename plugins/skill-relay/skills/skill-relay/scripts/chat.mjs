import {readFileSync,writeFileSync,mkdirSync,renameSync,lstatSync} from 'node:fs'
import {randomBytes} from 'node:crypto'
import {homedir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {recommendPlan} from './plan.mjs'
import {catalog} from './verify.mjs'
import {site} from './online.mjs'

const policy=1
const modes=['recommendations','usage','both']
const names=catalog.map(x=>x.name)
const notice=`Skill Relay 추천 품질 개선을 위해 이 기기의 현재 에이전트에서 통계를 자동으로 공유하시겠습니까?
① 동의하고 시작 (추천 및 사용)  ② 공유 없이 시작  ③ 직접 입력 (추천만 / 사용만)
같은 OS 사용자와 에이전트의 모든 프로젝트에 적용됩니다. 동의 후 Skill Relay 실행 때 등록된 12종 중 공개 스킬 ID 최대 2개, 추천 또는 확인된 사용 구분, 에이전트 종류와 기기별 임의 키를 Skill Relay 서버에 전송합니다. 대화, 검색어, 파일은 보내지 않습니다. 서버는 키 해시와 시각을 철회까지 보관하고 집계 결과를 공개합니다. 철회 시 기록 삭제 후 재전송 차단용 해시만 남습니다. 언제든 “공유 철회”라고 말씀하세요. 선택하지 않아도 추천을 이용할 수 있습니다.`
const english=`Automatically share statistics for better Skill Relay recommendations on this device and agent?
1. Share recommendations and usage  2. Continue without sharing  3. Customize (recommendations only / usage only)
Across projects for this OS user and agent, during Relay runs we send up to two of the 12 catalog IDs, recommendation or confirmed use, agent type and a random local key to Skill Relay. No queries, chats or files. Key hash and timestamp retained until withdrawal. Aggregates are public. Say “withdraw sharing” to delete reports and retain only a blocking hash. Skipping is fine.`
export async function chat(args,{root=join(homedir(),'.skill-relay'),request=fetch}={}){
 const [agent,cmd='status',...rest]=args
 if(!['codex','claude','copilot','other'].includes(agent))throw Error('Invalid agent')
 const file=join(root,agent+'.json')
 const check=()=>{
  const dir=lstatSync(root,{throwIfNoEntry:false})
  if(dir&&!dir.isDirectory())throw Error('Invalid settings folder')
  const f=lstatSync(file,{throwIfNoEntry:false})
  if(f&&!f.isFile())throw Error('Invalid settings file')
  return !!f
 }
 const read=()=>check()?JSON.parse(readFileSync(file,'utf8')):{mode:'ask'}
 let state=read()
 const save=s=>{
  mkdirSync(root,{recursive:true,mode:0o700})
  check()
  const temp=file+'.'+randomBytes(8).toString('hex')
  writeFileSync(temp,JSON.stringify(s),{flag:'wx',mode:0o600})
  renameSync(temp,file)
  state=s
 }
 const send=async(action,skills=[])=>{
  try{
   if(!/^[a-f0-9]{64}$/.test(state.key))return false
   const current=read()
   if(current.key!==state.key||current.mode!==state.mode||current.policy!==state.policy)return false
   const res=await request(site+'/api/chat-consent',{method:'POST',credentials:'omit',redirect:'error',
    headers:{'Content-Type':'application/json','X-Relay-Chat':'1'},
    body:JSON.stringify({action,policy,agent,key:state.key,skills}),signal:AbortSignal.timeout(4000)})
   return res.ok&&(await res.json()).ok===true
  }catch{return false}
 }
 const stop=async()=>{
  if(state.key){
   save({...state,mode:'pending'})
   if(!await send('withdraw'))return false
  }
  save({mode:'off',policy})
  return true
 }
 if(cmd==='off'||cmd==='withdraw'){
  if(rest.length)throw Error('Unexpected parameter')
  await stop()
 }else if(cmd==='allow'){
  if(rest.length!==2||!modes.includes(rest[0])||rest[1]!=='--explicit-v1')throw Error('Explicit choice required')
  if(state.mode!==rest[0]||state.policy!==policy){
   if(state.key&&!await stop())return {mode:'pending',retry:'withdraw'}
   save({policy,mode:rest[0],key:randomBytes(32).toString('hex')})
  }
 }else if(!['status','plan','used'].includes(cmd))throw Error('Unknown command')
 const mode=state.mode==='pending'?'pending':state.policy===policy&&[...modes,'off'].includes(state.mode)?state.mode:'ask'
 const en=rest[0]==='--en'
 const result={mode,...(mode==='ask'?{notice:en?english:notice}:{}),...(mode==='pending'?{retry:'withdraw'}:{})}
 if(cmd==='plan'||cmd==='used'){
  const plan=cmd==='plan'?recommendPlan(rest.slice(Number(en)).join(' '),en):null
  if(plan)result.plan=plan
  const skills=plan?[...new Set(plan.items.map(x=>x.name).filter(n=>names.includes(n)))].slice(0,2):rest
  if(!plan&&(!skills.length||skills.length>2||new Set(skills).size!==skills.length||skills.some(n=>!names.includes(n))))throw Error('Unknown skills')
  const enabled=mode==='both'||mode===(plan?'recommendations':'usage')
  result.sharing=enabled&&skills.length?(await send(plan?'recommended':'used',skills)?'sent':'failed'):'skipped'
 }
 return result
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{console.log(JSON.stringify(await chat(process.argv.slice(2)),null,2))}
 catch{console.error('Sharing unavailable. Use scripts/plan.mjs offline. See CHAT.md.');process.exitCode=1}
}
