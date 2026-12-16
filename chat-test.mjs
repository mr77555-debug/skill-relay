import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {chat} from './scripts/chat.mjs'
const root=mkdtempSync(join(tmpdir(),'relay-chat-'))
const calls=[]
let fail=false
const run=(...args)=>chat(['codex',...args],{root,request:async(url,options)=>{
 assert.ok(url.endsWith('/api/chat-consent'))
 const data=JSON.parse(options.body)
 assert.deepEqual(Object.keys(data).sort(),['action','agent','key','policy','skills'])
 assert.ok(!options.body.includes('privateword'))
 calls.push(data)
 if(fail)throw Error()
 return {ok:true,json:async()=>({ok:true})}
}})
const plan=()=>run('plan','PDF privateword')
const grant=m=>run('allow',m,'--explicit-v2')
try{
 assert.equal((await run('status')).mode,'ask')
 assert.deepEqual(readdirSync(root),[])
 const attempts=await Promise.all([plan(),plan(),plan()])
 assert.equal(attempts.filter(r=>r.notice).length,1)
 assert.ok(attempts.every(r=>r.sharing==='skipped'&&r.mode==='ask'&&r.plan.items.length))
 assert.deepEqual(readdirSync(root),['codex.notice-v2'])
 assert.equal(readFileSync(join(root,'codex.notice-v2')).length,0)
 assert.match((await run('notice','--en')).notice,/Continue without sharing/)
 assert.equal((await plan()).notice,undefined)
 assert.equal((await run('used','pdf')).sharing,'skipped')
 assert.equal(calls.length,0)
 await run('off')
 assert.equal((await run('notice')).mode,'off')
 assert.ok((await run('notice')).notice)
 assert.equal((await plan()).notice,undefined)
 await assert.rejects(run('allow','both'))
 assert.equal(calls.length,0)
 await grant('recommendations')
 assert.equal((await plan()).sharing,'sent')
 assert.equal(calls[0].action,'recommended')
 assert.equal((await run('used','pdf')).sharing,'skipped')
 await grant('usage')
 assert.equal(calls.at(-1).action,'withdraw')
 assert.equal((await plan()).sharing,'skipped')
 await assert.rejects(run('used','privateword'))
 assert.equal((await run('used','pdf')).sharing,'sent')
 assert.notEqual(calls.at(-1).key,calls[0].key)
 fail=true
 assert.equal((await run('withdraw')).mode,'pending')
 assert.equal((await run('notice')).mode,'pending')
 assert.equal((await plan()).notice,undefined)
 assert.equal((await run('used','pdf')).sharing,'skipped')
 fail=false
 assert.equal((await run('withdraw')).mode,'off')
 assert.equal((await plan()).sharing,'skipped')
 await grant('both')
 const before=calls.length
 for(const query of ['README를 쉬운 영어로 다듬어줘','rewrite instructions in plain English']){
  const result=await run('plan',query)
  assert.deepEqual(result.plan.manualReferences.map(x=>x.name),['simple-english'])
  assert.deepEqual(result.plan.items,[])
  assert.equal(result.sharing,'skipped')
  assert.equal(calls.length,before)
 }
 for(const query of ['PDF 제외하고 쇼핑몰 결제 실패 안내 문구','카드 결제 실패 안내 문구','checkout failure message without PDF']){
  const result=await run('plan',query)
  assert.deepEqual(result.plan.manualReferences.map(r=>r.name),['ux-writing'])
  assert.deepEqual(result.plan.items,[])
  assert.equal(result.sharing,'skipped')
  assert.equal(calls.length,before)
 }
 for(const [query,name] of [['테스트 주도 개발','tdd'],['test-driven development','tdd'],['대화 인수인계','handoff'],['stakeholder questionnaire','to-questionnaire'],['계획 검토 질문','grilling'],['stress-test my plan','grilling'],['쇼핑몰 결제 오류 문구','ux-writing'],['빈 장바구니 안내 문구','ux-writing'],['checkout error messages','ux-writing']]){
  const result=await run('plan',query)
  assert.equal(result.plan.manualReferences[0].name,name)
  assert.equal(result.sharing,'skipped')
  assert.equal(calls.length,before)
  await assert.rejects(run('used',name))
 }
 const file=join(root,'codex.json')
 writeFileSync(file,JSON.stringify({...JSON.parse(readFileSync(file)),policy:0}))
 assert.equal((await plan()).mode,'ask')
 assert.equal((await plan()).sharing,'skipped')
}finally{rmSync(root,{recursive:true,force:true})}
