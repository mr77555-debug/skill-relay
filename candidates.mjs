const topics=[
 ['rust',/\brust\b|러스트/,/^rust-/],
 ['vue',/\bvue(?:js)?\b|뷰(?:제이에스|js)/,/^vue-|^create-adaptable-composable$/],
 ['react',/\breact(?:js)?\b|리액트/,/react-/],
 ['nuxt',/\bnuxt\b|넉스트/,/^nuxt-/],
 ['async',/\basync(?:hronous)?\b|비동기/,/async/],
 ['graph',/\bcall graph\b|호출\s*(?:관계|그래프)/,/call-graph/],
 ['debug',/\bdebug(?:ging)?\b|디버깅/,/debug/],
 ['routing',/\b(?:router|routing)\b|라우터|라우팅/,/router/],
 ['state',/\b(?:pinia|state management)\b|피니아|상태\s*관리/,/pinia/],
 ['testing',/\btest(?:s|ing)?\b|테스트/,/testing|^tdd$/],
 ['review',/\bcode review\b|코드\s*(?:리뷰|검토)/,/review/],
 ['refactor',/\brefactor(?:ing)?\b|리팩터링|리팩토링/,/refactor|simplify/],
 ['terminal',/\b(?:tui|terminal)\b|터미널/,/^(?:ink|opentui)$/],
 ['architecture',/\barchitecture\b|아키텍처/,/architecture/],
 ['design',/\bweb design\b|웹\s*디자인/,/web-design/],
 ['browser',/\bbrowser\b|브라우저/,/browser/],
 ['actions',/\bgithub actions\b|깃허브\s*액션/,/github-actions/]
]
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim()
export function filterCandidates(items,query,labels={}){
 const q=normalize(query)
 if(!q)return items
 const facets=topics.filter(([,pattern])=>pattern.test(q))
 const literal=query.trim().toLowerCase()
 const direct=items.filter(x=>x.id.toLowerCase()===literal||x.name.toLowerCase()===literal)
 if(direct.length)return direct
 const words=q.split(' ')
 const literalHits=items.filter(x=>{
  const text=normalize([x.id,labels[x.category],x.details?.ko,x.details?.en,...x.projects].join(' '))
  return words.every(w=>text.includes(w))
 })
 if(literalHits.length||!facets.length||/제외|빼고|말고|필요 없|\b(?:without|except|exclude|not)\b/.test(q))return literalHits
 return items.filter(x=>facets.every(([, ,pattern])=>pattern.test(x.name.toLowerCase())))
}

import {lstatSync,readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const site='https://skill-relay-online-v03.kisikisi89.chatgpt.site'
const maxBytes=2*1024*1024
function check(ok){
 if(!ok)throw Error('Invalid public candidate snapshot')
}
function pin(value,root,isSource){
 if(value===null)return null
 const base=root+'/blob/'
 check(typeof value?.url==='string'&&value.url.startsWith(base))
 const tail=value.url.slice(base.length)
 check(isSource?/^[a-f0-9]{40}\/(?:[a-z0-9_-]+\/){0,8}SKILL\.md$/i.test(tail):/^[a-f0-9]{40}\/LICENSE(?:\.md|\.txt)?$/.test(tail))
 check(typeof value.sha256==='string'&&/^[a-f0-9]{64}$/.test(value.sha256))
 return {url:value.url,sha256:value.sha256}
}
export function snapshot(data){
 check(data?.version===1&&Array.isArray(data.items)&&data.total===data.items.length&&data.total<=1000)
 check(Number.isSafeInteger(data.checked)&&data.checked>0&&data.checked<=Date.now()+60000)
 const seen=new Set()
 const items=data.items.map(({id,name,projects,stage,category,source,license})=>{
  check(stage==='pending'&&typeof id==='string'&&/^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9][a-z0-9._-]{0,99}\/[a-z0-9][a-z0-9._-]{0,79}$/i.test(id))
  const [owner,repo,slug]=id.split('/')
  check(name===slug&&!seen.has(id.toLowerCase()))
  seen.add(id.toLowerCase())
  check(typeof category==='string'&&/^[a-z-]{1,40}$/.test(category))
  check(Array.isArray(projects)&&projects.length<=100&&projects.every(p=>typeof p==='string'&&/^[a-z0-9_-]{1,80}$/i.test(p)))
  const root='https://github.com/'+owner+'/'+repo
  const src=pin(source,root,true),lic=pin(license,root,false)
  if(src&&lic)check(src.url.split('/blob/')[1].slice(0,40)===lic.url.split('/blob/')[1].slice(0,40))
  return {id,name,category,stage,projects,source:src,license:lic}
 })
 return {version:1,checked:data.checked,total:items.length,items}
}

export async function fetchSnapshot(request=fetch){
 const r=await request(site+'/api/candidates',{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(10000)})
 check(r.ok&&r.body&&r.headers.get('content-type')?.split(';')[0]==='application/json')
 const chunks=[]
 let size=0
 for await(const chunk of r.body){
  size+=chunk.byteLength
  check(size<=maxBytes)
  chunks.push(chunk)
 }
 return snapshot(JSON.parse(Buffer.concat(chunks).toString('utf8')))
}
export function searchFile(path,query){
 const info=lstatSync(path)
 check(info.isFile()&&info.size<=maxBytes)
 const data=snapshot(JSON.parse(readFileSync(path,'utf8')))
 const items=filterCandidates(data.items,query)
 return {checked:new Date(data.checked).toISOString(),total:data.total,matches:items.length,
  notice:'Pending review. Verify source, license and compatibility before use. 검토 대기 중입니다. 원본과 라이선스, 호환성을 확인하세요.',
  items:items.map(x=>({...x,review:site+'/candidates#'+encodeURIComponent(x.id)}))}
}
export async function run(args,request=fetch){
 const [action,path,...words]=args
 if(action==='save'&&path?.endsWith('.json')&&!words.length){
  const data=await fetchSnapshot(request)
  const bytes=JSON.stringify(data,null,2)+'\n'
  check(Buffer.byteLength(bytes)<=maxBytes)
  writeFileSync(path,bytes,{flag:'wx'})
  return {checked:new Date(data.checked).toISOString(),total:data.total}
 }
 if(action==='search'&&path&&words.join(' ').trim())return searchFile(path,words.join(' '))
 throw Error('Usage: node candidates.mjs save <new.json> | search <file.json> <query>')
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{console.log(JSON.stringify(await run(process.argv.slice(2)),null,2))}
 catch(e){
  console.error(e.code==='EEXIST'?'Choose a new filename. 기존 파일은 덮어쓰지 않습니다.':
   e.message.startsWith('Usage:')?e.message:'Could not load or save the public list. Check file, network or format. 후보 목록을 확인하세요.')
  process.exitCode=1
 }
}
