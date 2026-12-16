import {searchReferences,catalogQuery} from './manual-references.mjs'
import {planGoal,context} from './packages.mjs'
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
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const args=process.argv.slice(2)
 const en=args[0]==='--en'
 let input=args.slice(Number(en)).join(' ')
 if(input==='-'){
  input=''
  process.stdin.setEncoding('utf8')
  for await(const chunk of process.stdin)input=(input+chunk).slice(-3000)
 }
 console.log(JSON.stringify(recommendPlan(input,en),null,2))
}
