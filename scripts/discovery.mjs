// Only accept an already public, immutable GitHub SKILL.md source.
// Never derive a URL from a local folder, private remote or free-form name.
export function sourceInfo(url){
 if(typeof url!=='string'||url.length>300)return null
 const match=/^https:\/\/github\.com\/([a-zA-Z0-9][a-zA-Z0-9-]{0,38})\/([a-zA-Z0-9][a-zA-Z0-9_.-]{0,99})\/blob\/([0-9a-f]{40})\/((?:[.a-zA-Z0-9_-]+\/){0,8})([a-z0-9][a-z0-9_.-]{0,63})\/SKILL\.md$/.exec(url)
 if(!match||match[0]!==url||url.split('/').some(s=>s==='.'||s==='..'))return null
 const [,owner,repo,rev,path,name]=match
 const raw='https://raw.githubusercontent.com/'+owner+'/'+repo+'/'+rev+'/'+path+name+'/SKILL.md'
 return {name,repo:owner+'/'+repo,url,raw}
}
export async function confirmSource(url,request=fetch){
 const info=sourceInfo(url)
 if(!info)return null
 try{
  const r=await request(info.raw,{method:'HEAD',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(4000)})
  return r.status===200&&r.url===info.raw?info:null
 }catch{return null}
}
export const tasks=['documents','development','design','meetings','automation','research','data','marketing','other']
export const outcomes=['success','failure','unknown']
export const channels=['relay','package','skill']
export function validObservation(x,names){
 return !!x&&Object.keys(x).sort().join() === 'channel,outcome,source,task'&&
 tasks.includes(x.task)&&outcomes.includes(x.outcome)&&channels.includes(x.channel)&&
 (x.source==='unlisted'||names.includes(x.source)||!!sourceInfo(x.source))
}
