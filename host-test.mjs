import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,copyFileSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {chat,chatHosts} from './scripts/chat.mjs'
const root=mkdtempSync(join(tmpdir(),'relay-hosts-'))
const calls=[]
let unavailable=false
const run=(host,...args)=>chat([host,...args],{root,verify:async()=>{throw Error('unexpected lookup')},request:async(url,opts)=>{
 if(unavailable)throw Error('offline')
 const body=JSON.parse(opts.body)
 assert.equal(body.agent,host)
 assert.ok(!opts.body.includes('private-input'))
 assert.equal(opts.credentials,'omit')
 assert.equal(opts.redirect,'error')
 calls.push({host,key:body.key,action:body.action??'observe'})
 return Response.json({ok:true})
}})
try{
 assert.equal(new Set(chatHosts).size,11)
 for(const id of ['other','unknown','../cursor','Cursor','__proto__'])await assert.rejects(run(id,'allow','both','--explicit-v2'))
 writeFileSync(join(root,'other.json'),JSON.stringify({key:'1'.repeat(64),mode:'both',policy:2}))
 for(const [i,host] of chatHosts.entries()){
  const before=calls.length
  const first=i%2?'plan':'prompt'
  const notice=await run(host,first,'--en','private-input')
  assert.ok(notice.notice.includes('Agent · '+host+'\n'))
  assert.equal(notice.mode,'ask')
  assert.equal((await run(host,'prompt')).notice,undefined)
  assert.equal((await run(host,'plan','재고 관리')).notice,undefined)
  assert.ok((await run(host,'notice')).notice.includes('에이전트 · '+host+'\n'))
  assert.equal((await run(host,'used','pdf')).sharing,'skipped')
  await run(host,'off')
  assert.equal((await run(host,'plan','재고 관리')).sharing,'skipped')
  await assert.rejects(run(host,'allow','usage'))
  assert.equal(calls.length,before)
  await run(host,'allow','usage','--explicit-v2')
  assert.equal((await run(host,'plan','private-input 재고 관리')).sharing,'skipped')
  assert.equal((await run(host,'used','pdf')).sharing,'sent')
  assert.equal((await run(host,'observe','documents','success','package','pdf')).sharing,'sent')
  assert.deepEqual(calls.slice(before).map(x=>x.action),['used','observe'])
 }
 assert.equal(new Set(calls.map(c=>c.key)).size,11)
 unavailable=true
 assert.equal((await run('cursor','withdraw')).mode,'pending')
 assert.equal((await run('cursor','used','pdf')).sharing,'skipped')
 unavailable=false
 assert.equal((await run('cursor','withdraw')).mode,'off')
 assert.equal((await run('gemini-cli','used','pdf')).sharing,'sent')
 copyFileSync(join(root,'gemini-cli.json'),join(root,'cursor.json'))
 await assert.rejects(run('cursor','used','pdf'))
 await assert.rejects(run('cursor','withdraw'))
 assert.equal((await run('other','withdraw')).mode,'off')
 assert.equal((await run('gemini-cli','status')).mode,'usage')
}finally{rmSync(root,{recursive:true,force:true})}
console.log('Eleven isolated hosts, prompt once, scope, explicit choices, copied preferences and withdrawal passed')
