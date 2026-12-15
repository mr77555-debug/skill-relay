import {match} from './relay.mjs'
import {pathToFileURL} from 'node:url'
export const site='https://skill-relay-online-v03.kisikisi89.chatgpt.site'
export async function recommend(query,{broad=false,request=fetch}={}){
 const local=match(query,{broad})
 if(!local.length)return {mode:'empty',choices:[]}
 let choices=local,mode='offline'
 try{
  const r=await request(site+'/api/v1',{redirect:'error',credentials:'omit',signal:AbortSignal.timeout(5000)})
  if(!r.ok || !r.headers.get('content-type')?.includes('application/json'))throw Error()
  const data=await r.json()
  if(data.version!==1||!Array.isArray(data.choices)||data.choices.length>100)throw Error()
  const scores=new Map(data.choices.map(({name,score})=>{
   if(!Number.isFinite(score)||score<0||score>1)throw Error()
   return [name,score]
  }))
  if(scores.size!==data.choices.length || local.some(s=>!scores.has(s.name)))throw Error()
  choices=[...local].sort((a,b)=>a.kind===b.kind?scores.get(b.name)-scores.get(a.name):Number(a.kind==='related')-Number(b.kind==='related'))
  mode='online'
 }catch{}
 return {mode,choices,review:site+'/#'+choices.map(s=>s.name).join(',')}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const args=process.argv.slice(2),broad=args[0]==='--broad'
 const result=await recommend(args.slice(+broad).join(' '),{broad})
 console.log({empty:'No local match',offline:'Local order · server unavailable or sign-in required',online:'Community ranking · v0.3'}[result.mode])
 for(const s of result.choices)console.log(s.kind,s.name,s.url,s.sha256)
 if(result.review)console.log('Sign in to review these skills or manage feedback:',result.review)
}
