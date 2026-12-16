import {chat} from './scripts/chat.mjs'
import {sourceInfo,confirmSource} from './scripts/discovery.mjs'
import {references} from './scripts/manual-references.mjs'
const ux=references().find(x=>x.name==='ux-writing')
assert.equal(sourceInfo(ux.url)?.name,ux.name)
assert.equal(sourceInfo(ux.url.replace(ux.revision,'a'.repeat(40))),null)
assert.equal(sourceInfo(ux.url+'?private'),null)
assert.equal(await confirmSource(ux.url,async url=>({url,redirected:true,status:200})),null)
assert.equal(await confirmSource(ux.url,async url=>({url,status:302})),null)
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const root=mkdtempSync(join(tmpdir(),'relay-discovery-'))
const source='https://github.com/sample/repo/blob/'+'a'.repeat(40)+'/skills/new-skill/SKILL.md'
const events=[]
let heads=0,valid=true
const run=(...args)=>chat(['codex',...args],{root,verify:async(url,options)=>{
 heads++
 assert.equal(url,sourceInfo(source).raw)
 assert.equal(options.credentials,'omit')
 return {url,status:valid?200:404}
},request:async(url,o)=>{
 const data=JSON.parse(o.body)
 if(data.item)events.push(data.item)
 return {ok:true,json:async()=>({ok:true})}
}})
const observe=(src=source)=>run('observe','research','success','package',src)
try{
 assert.equal((await observe()).sharing,'skipped')
 writeFileSync(join(root,'codex.json'),JSON.stringify({mode:'both',policy:2,key:'invalid'}))
 assert.equal((await observe()).sharing,'skipped')
 assert.equal(heads,0)
 assert.equal(events.length,0)
 writeFileSync(join(root,'codex.json'),JSON.stringify({mode:'ask'}))
 await run('off')
 assert.equal((await observe()).sharing,'skipped')
 writeFileSync(join(root,'codex.json'),JSON.stringify({mode:'both',policy:1,key:'1'.repeat(64)}))
 assert.equal((await observe()).mode,'ask')
 await assert.rejects(run('allow','both','--explicit-v1'))
 await run('allow','recommendations','--explicit-v2')
 assert.equal((await observe()).sharing,'skipped')
 assert.equal(heads,0)
 await run('allow','usage','--explicit-v2')
 await assert.rejects(observe('personal-name'))
 await assert.rejects(observe(source+'?secret'))
 assert.equal((await observe()).sharing,'sent')
 assert.deepEqual(events[0],{task:'research',channel:'package',outcome:'success',source})
 valid=false
 await observe()
 assert.equal(events.at(-1).source,'unlisted')
 await observe('pdf')
 assert.equal(events.at(-1).source,'pdf')
 await run('withdraw')
 assert.equal((await observe()).sharing,'skipped')
 assert.equal(events.length,3)
 console.log('Consent and discovery tests passed')
}finally{rmSync(root,{recursive:true,force:true})}
