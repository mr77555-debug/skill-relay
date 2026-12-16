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
const trackedTotal=counts.reduce((n,a)=>n+a.downloads,0)
assert.ok(Number.isSafeInteger(trackedTotal))
console.log(JSON.stringify({checked:new Date().toISOString(),counts,trackedTotal}))
