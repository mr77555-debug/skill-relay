import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const registry=JSON.parse(readFileSync(new URL('./releases.json',import.meta.url),'utf8'))
assert.equal(registry.repository,'mr77555-debug/skill-relay')
assert.equal(registry.version,1)
assert.ok(registry.files.length>0)
for(const key of ['id','name','tag'])assert.equal(new Set(registry.files.map(f=>f[key])).size,registry.files.length)
const endpoint='https://api.github.com/repos/mr77555-debug/skill-relay/releases?per_page=100'
const res=await fetch(endpoint,{redirect:'error',signal:AbortSignal.timeout(15000)})
if(!res.ok||res.headers.get('link')?.includes('rel="next"'))throw Error('Incomplete GitHub response '+res.status)
const data=await res.json()
assert.ok(Array.isArray(data))
const counts=registry.files.map(f=>{
 const matching=data.filter(r=>r.draft===false&&r.tag_name===f.tag&&r.prerelease===f.prerelease)
 assert.equal(matching.length,1,f.tag)
 const files=matching[0].assets.filter(a=>a.id===f.id)
 assert.equal(files.length,1,f.tag)
 const [asset]=files
 for(const key of ['name','size','digest'])assert.equal(asset[key],f[key],f.tag+' '+key)
 assert.match(f.digest,/^sha256:[0-9a-f]{64}$/)
 assert.ok(Number.isSafeInteger(asset.download_count)&&asset.download_count>=0)
 return {tag:f.tag,id:f.id,downloads:asset.download_count}
})
// Optional public metadata audit. Never follow a redirect or fetch a ZIP.
let delivery
if(process.argv.includes('--delivery')){
 const origin='https://skill-relay-online-v03.kisikisi89.chatgpt.site'
 const read=async path=>{
  const response=await fetch(origin+path,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000)})
  assert.equal(response.status,200,path)
  assert.match(response.headers.get('content-type')??'',/^application\/json/i)
  return response.json()
 }
 const latest=await fetch('https://api.github.com/repos/mr77555-debug/skill-relay/releases/latest',{redirect:'error',signal:AbortSignal.timeout(15000)})
 assert.ok(latest.ok,'GitHub latest release unavailable')
 const tag=(await latest.json()).tag_name
 const file=registry.files.find(f=>f.tag===tag&&!f.prerelease)
 assert.ok(file,'Latest stable release missing from releases.json')
 const version=tag.slice(1)
 assert.match(version,/^\d+\.\d+\.\d+$/)
 const [bare,pinned,index]=await Promise.all([
  read('/api/download?verify=1'),read('/api/download?version='+version+'&verify=1'),
  read('/.well-known/agent-skills/index.json')
 ])
 assert.deepEqual(bare,pinned,'Default download and versioned metadata differ')
 assert.equal(bare.counted,false)
 assert.equal(bare.version,version)
 assert.equal(bare.bytes,file.size)
 assert.equal('sha256:'+bare.sha256,file.digest)
 const entries=index.skills.filter(skill=>skill.name==='skill-relay')
 assert.equal(entries.length,1)
 assert.equal(entries[0].digest,file.digest)
 assert.equal(entries[0].url,origin+'/api/download?version='+version+'&preview=1')
 delivery={tag,digest:file.digest,metadataMatched:true}
}
const trackedTotal=counts.reduce((n,a)=>n+a.downloads,0)
assert.ok(Number.isSafeInteger(trackedTotal))
console.log(JSON.stringify({checked:new Date().toISOString(),counts,trackedTotal,delivery}))
