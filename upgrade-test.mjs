import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {chat} from './scripts/chat.mjs'
const root=mkdtempSync(join(tmpdir(),'relay-upgrade-'))
try{
 for(const host of ['codex','claude','copilot']){
  const sent=[]
  const run=(...args)=>chat([host,...args],{root,request:async(url,opts)=>{
   const b=JSON.parse(opts.body)
   assert.equal(b.agent,host)
   sent.push(b.action||'observe')
   return {ok:true,json:async()=>({ok:true})}
  },verify:async()=>{throw Error('unexpected lookup')}})
  const seed=mode=>writeFileSync(join(root,host+'.json'),JSON.stringify({policy:1,mode,key:'2'.repeat(64)}))
  seed('off')
  assert.equal((await run('plan','PDF')).mode,'off')
  for(const mode of ['usage','recommendations','both']){
   seed(mode)
   for(const args of [['plan','PDF'],['used','pdf'],['observe','documents','success','relay','pdf']]){
    const r=await run(...args)
    assert.equal(!!r.notice,mode==='usage'&&args[0]==='plan')
    assert.equal(r.mode,'ask')
    assert.equal(r.sharing,'skipped')
   }
   assert.ok((await run('notice')).notice)
   await assert.rejects(run('allow',mode,'--explicit-v1'))
  }
  assert.deepEqual(sent,[])
  await run('allow','both','--explicit-v2')
  await run('plan','PDF')
  await run('used','pdf')
  await run('observe','documents','success','relay','pdf')
  await run('withdraw')
  assert.equal((await run('plan','PDF')).sharing,'skipped')
  assert.deepEqual(sent,['recommended','used','observe','withdraw'])
 }
}finally{rmSync(root,{recursive:true,force:true})}
console.log('Three simulated hosts passed v1 opt-out, upgrade, scope and withdrawal checks')
