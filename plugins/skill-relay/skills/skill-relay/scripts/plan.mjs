import {searchReferences,catalogQuery} from './manual-references.mjs'
import {planGoal,context,definitions} from './packages.mjs'
import {match} from './relay.mjs'
import {catalog} from './verify.mjs'
import {pathToFileURL} from 'node:url'
export function recommendPlan(input,en=false){
 const query=catalogQuery(context(input))
 const plan=planGoal(query,catalog,match,en)
 const refs=searchReferences(context(input))
 const extra=refs.length?{manualReferences:refs}:{}
 if(plan)return {...plan,...extra}
 const candidates=match(query,{broad:true})
 return {id:'search',...extra,items:candidates.map(({name,purpose,url})=>({name,step:purpose,source:url}))}
}
// A link describes catalog steps only. It never carries task text or external URLs.
export function planLink(plan,en=false){
 if(!plan||!Array.isArray(plan.items)||!plan.items.length||plan.items.length>6)return null
 if(!definitions(catalog).some(p=>p.id===plan.id)&&plan.id!=='custom')return null
 const seen=new Set()
 const steps=[]
 for(const item of plan.items){
  const name=item?.name
  if(!catalog.some(s=>s.name===name)||seen.has(name)||!/^[a-z0-9-]+$/.test(name))return null
  seen.add(name)
  steps.push(name+(item.optional===true?'~':''))
 }
 const root='https://skill-relay-online-v03.kisikisi89.chatgpt.site/'
 return root+(en?'en':'?lang=ko')+'#plan1='+plan.id+(plan.unsupported?'!':'')+':'+steps.join(',')
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const args=process.argv.slice(2)
 let en=false,link=false
 while(args[0]==='--en'||args[0]==='--link'){
  if(args.shift()==='--en')en=true
  else link=true
 }
 if(args[0]==='--')args.shift()
 let input=args.join(' ')
 if(input==='-'){
  input=''
  process.stdin.setEncoding('utf8')
  for await(const chunk of process.stdin)input=(input+chunk).slice(-3000)
 }
 const plan=recommendPlan(input,en)
 if(link){
  plan.reviewUrl=planLink(plan,en)
  plan.linkNotice=plan.reviewUrl
   ?(en?'The link shows the goal and catalog steps. Optional reading is omitted.':'링크에는 업무와 등록 스킬 단계가 표시됩니다. 참고 자료는 제외됩니다.')
   :(en?'No workflow steps to link.':'링크로 만들 작업 단계가 없습니다.')
 }
 console.log(JSON.stringify(plan,null,2))
}
