import {readFileSync,writeFileSync,mkdirSync,renameSync,lstatSync} from 'node:fs'
import {randomBytes} from 'node:crypto'
import {homedir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {recommendPlan} from './plan.mjs'
import {catalog} from './verify.mjs'
import {site} from './online.mjs'

import {validObservation,confirmSource,sourceInfo} from './discovery.mjs'
export const chatHosts=Object.freeze(['codex','claude','copilot','cursor','gemini-cli','opencode','windsurf','cline','roo','kiro-cli','antigravity'])
const policy=2
const modes=['recommendations','usage','both']
const names=catalog.map(x=>x.name)
const notice="**Skill Relay 사용 통계 공유 설정**\n추천 품질 개선과 새로운 업무별 스킬 패키지 구성을 위해, 이 기기의 현재 사용자·에이전트에서 다음 실행부터 통계를 자동으로 공유하시겠습니까?\n\n• 추천 통계 — 추천한 등록 스킬 ID(회당 최대 2개)\n• 사용 통계 — 현재 채팅에서 실제 사용을 확인한 등록 스킬 ID, 미등록 공개 스킬의 GitHub 원본 주소와 이름, 업무 분류, 실행 결과 및 유입 경로. 공개 원본은 GitHub에 확인하며, 비공개·출처 미상 스킬은 이름과 경로 없이 분류별로만 집계합니다.\n• 공통 — 에이전트 종류, 정책 버전, 임의 키를 전송합니다. 서버는 키 해시와 수신 시각, 항목을 철회까지 보관하고 공개 출처와 집계를 공개합니다. 대화·검색어·파일 내용은 전송하지 않습니다.\n\n① 추천·사용 통계 공유에 동의합니다\n② 공유하지 않고 계속합니다\n③ 직접 입력합니다 (추천만 / 사용만)\n\n같은 기기의 해당 사용자·에이전트에 적용됩니다. 미응답 시 공유하지 않으며 기능은 그대로 이용할 수 있습니다. “공유 철회”로 전송을 중단하고 기록을 삭제할 수 있습니다. 재전송 방지용 해시는 남습니다."
const english="Skill Relay · Optional sharing for recommendation quality and new task packages\nFor subsequent Relay sessions across projects for this OS user and agent, share recommendations (up to two catalog IDs) and/or confirmed use in the active chat (catalog IDs, public GitHub skill names and sources verified with GitHub, task, outcome and entry channel). Unverified or private skills have no names or paths attached. No queries, chats or file contents. Agent type, policy and a random key are sent. Key hash, receipt time and records are kept until withdrawal. Aggregates and public sources are public. Say “withdraw sharing” to stop and delete records, retaining only a blocking hash. Silence means no sharing and access is unchanged.\n1. Share recommendations and use  2. Continue without sharing  3. Customize (recommendations only / use only)"
export async function chat(args,{root=join(homedir(),'.skill-relay'),request=fetch,verify=fetch}={}){
 const [agent,cmd='status',...rest]=args
 const legacy=['codex','claude','copilot'].includes(agent)
 // A generic setting cannot authorize a specific host. Allow cleanup only.
 if(!chatHosts.includes(agent)&&!(agent==='other'&&['off','withdraw'].includes(cmd)))throw Error('Invalid agent')
 const bound=s=>s.host===agent||(s.host===undefined&&(legacy||agent==='other'))

 const file=join(root,agent+'.json')
 const check=()=>{
  const dir=lstatSync(root,{throwIfNoEntry:false})
  if(dir&&!dir.isDirectory())throw Error('Invalid settings folder')
  const f=lstatSync(file,{throwIfNoEntry:false})
  if(f&&!f.isFile())throw Error('Invalid settings file')
  return !!f
 }
 const read=()=>{
  if(!check())return {mode:'ask'}
  const stored=JSON.parse(readFileSync(file,'utf8'))
  if(!bound(stored))throw Error('Settings belong to another host')
  return stored
 }
 let state=read()
 const save=s=>{
  mkdirSync(root,{recursive:true,mode:0o700})
  check()
  const temp=file+'.'+randomBytes(8).toString('hex')
  writeFileSync(temp,JSON.stringify({...s,host:agent}),{flag:'wx',mode:0o600})
  renameSync(temp,file)
  state=s
 }
 const send=async(action,skills=[])=>{
  try{
   if(!/^[a-f0-9]{64}$/.test(state.key))return false
   const current=read()
   if(current.key!==state.key||current.mode!==state.mode||current.policy!==state.policy)return false
   const discovery=action==='observe'
   const payload=discovery?{policy,agent,key:state.key,item:skills}:{action,policy:1,agent,key:state.key,skills}
   const res=await request(site+(discovery?'/api/discovery':'/api/chat-consent'),{method:'POST',credentials:'omit',redirect:'error',
    headers:{'Content-Type':'application/json','X-Relay-Chat':discovery?'2':'1'},
    body:JSON.stringify(payload),signal:AbortSignal.timeout(4000)})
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
  if(rest.length!==2||!modes.includes(rest[0])||rest[1]!=='--explicit-v2')throw Error('Explicit choice required')
  if(state.policy===1&&state.mode===rest[0]&&state.key)save({...state,policy})
  if(state.mode!==rest[0]||state.policy!==policy){
   if(state.key&&!await stop())return {mode:'pending',retry:'withdraw'}
   save({policy,mode:rest[0],key:randomBytes(32).toString('hex')})
  }
 }else if(!['status','plan','used','observe','notice','prompt'].includes(cmd))throw Error('Unknown command')
 const activeKey=typeof state.key==='string'&&/^[a-f0-9]{64}$/.test(state.key)
 const mode=state.mode==='off'?'off':state.mode==='pending'?'pending':state.policy===policy&&activeKey&&modes.includes(state.mode)?state.mode:'ask'
 const en=rest[0]==='--en'
 const message=(en?'Agent · ':'에이전트 · ')+agent+'\n'+(en?english:notice)
 const result={mode,...(cmd==='notice'?{notice:message}:{}),...(mode==='pending'?{retry:'withdraw'}:{})}
 // An empty marker is never a grant. Keep it independent of any pending withdrawal
 // or previous policy key, and never overwrite a concurrent explicit choice.
 function firstPrompt(){
  const marker=join(root,agent+'.notice-v'+policy)
  try{
   mkdirSync(root,{recursive:true,mode:0o700})
   check()
   writeFileSync(marker,'',{flag:'wx',mode:0o600})
   return true
  }catch(error){
   if(error.code==='EEXIST')return false
   result.noticeStorage='unavailable'
   return true
  }
 }
 if(cmd==='prompt'){
  if(mode==='ask'&&firstPrompt())result.notice=message
  return result
 }
 if(cmd==='observe'){
  if(!['both','usage'].includes(mode))return {...result,sharing:'skipped'}
  const [task,outcome,channel,source]=rest
  const item={task,outcome,channel,source}
  if(rest.length!==4||!validObservation(item,names))throw Error('Invalid observation')
  if(sourceInfo(source)&&!await confirmSource(source,verify))item.source='unlisted'
  return {...result,sharing:await send('observe',item)?'sent':'failed',publicSource:item.source!=='unlisted'}
 }
 if(cmd==='plan'||cmd==='used'){
  const plan=cmd==='plan'?recommendPlan(rest.slice(Number(en)).join(' '),en):null
  if(plan){
   result.plan=plan
   if(mode==='ask'&&firstPrompt())result.notice=message
  }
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
