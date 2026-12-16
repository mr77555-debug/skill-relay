import assert from 'node:assert/strict'
import {checkPlan,inventory,preview,suggest} from './scripts/connect.mjs'
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const root=mkdtempSync(join(tmpdir(),'relay-fixture-'))
try{
 for(const name of ['pdf','private','xlsx']){
  mkdirSync(join(root,name))
  if(name!=='xlsx')writeFileSync(join(root,name,'SKILL.md'),'private content')
 }
 assert.deepEqual(inventory(root),['pdf'])
 const check=checkPlan(root,'재고 관리 private example')
 assert.deepEqual(check.found,['pdf'])
 assert.deepEqual(check.checkCore,['xlsx'])
 assert.deepEqual(check.checkOptional,['docx'])
 assert.equal(check.steps.find(s=>s.name==='xlsx').status,'notFound')
 for(const value of [root,'private','private content'])assert.ok(!JSON.stringify(check).includes(value))
 assert.deepEqual(checkPlan(root,'inventory without PDF',true).found,[])
 assert.deepEqual(checkPlan(root,'start an online store without design',true).checkCore,['xlsx','webapp-testing'])
 assert.deepEqual(checkPlan(root,'회사 로고 만들기').steps,[])
 assert.throws(()=>checkPlan(root,''))
 assert.throws(()=>checkPlan(join(root,'absent'),'재고 관리'))
 mkdirSync(join(root,'xlsx','SKILL.md'))
 assert.equal(checkPlan(root,'재고 관리').steps[0].status,'unknown')
 assert.deepEqual(inventory(root),['pdf'])
}finally{rmSync(root,{recursive:true})}
assert.throws(()=>preview(['other','other','used','private']))
assert.throws(()=>preview(['other','other','used','pdf','pdf']))
assert.equal(JSON.parse(preview(['codex','documents','used','pdf','xlsx'])).version,4)
const query='Excel private phrase'
let calls=0
const result=await suggest('documents',query,async(url,init)=>{
 calls++
 assert.equal(url,'https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/v4')
 assert.equal(init.body,undefined)
 return Response.json({version:4,policy:1,rankings:[{task:'documents',skills:['xlsx','pdf'],score:.7},{task:'documents',skills:['xlsx','private'],score:1}]})
})
assert.equal(calls,1)
assert.deepEqual(result.pairs,[{skills:['xlsx','pdf'],score:.7}])
assert.equal((await suggest('documents',query,async()=>{throw Error()})).mode,'local')
console.log('Inventory, preview validation, ranking and offline fallback passed')
