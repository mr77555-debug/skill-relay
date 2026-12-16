import assert from 'node:assert/strict'
import {suggestPackage} from './scripts/connect.mjs'
import {references,referenceIdentity} from './scripts/manual-references.mjs'
const row={skills:['pdf','xlsx'],task:'other',score:0.61}
const doc={skills:['docx','xlsx'],task:'documents',score:0.42}
const data={version:1,threshold:5,chatThreshold:5,community:{inventory:null},chatPairs:{inventory:row}}
let calls=0
const mock=d=>async(url,opts)=>{
 calls++
 assert.equal(url,'https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/packages')
 assert.equal(opts.body,undefined)
 assert.equal(opts.credentials,'omit')
 assert.equal(opts.redirect,'error')
 return {ok:true,json:async()=>d}
}
const run=(d=data,q='재고 관리')=>suggestPackage(q,false,mock(d))
assert.equal((await run(data,'재고관리 엑셀만')).mode,'local')
assert.equal(calls,0)
assert.deepEqual((await run()).pair,{skills:['xlsx','pdf'],score:0.61,threshold:5,unit:'sharing keys',task:null})
assert.equal((await run({...data,community:{inventory:doc}})).mode,'account')
assert.equal((await run(data,'재고 관리 PDF 없이')).pair,null)
for(const bad of [{version:0},{chatThreshold:1},{threshold:2},{chatPairs:null}]){
 assert.equal((await run({...data,...bad})).mode,'local')
}
for(const bad of [{score:3},{skills:['pdf','pdf']},{skills:['xlsx','remote']},{task:'meetings'}]){
 assert.equal((await run({...data,chatPairs:{inventory:{...row,...bad}}})).pair,null)
}
const local=await suggestPackage('재고 관리',false,async()=>{throw Error()})
const pdf={...row,task:'documents',score:0.8}
const alternatives={...data,community:{inventory:pdf},pairOptions:{
 account:{inventory:[doc,pdf]},chat:{inventory:[row,{...doc,task:'other'}]}
}}
assert.deepEqual((await run(alternatives)).pair.skills,['xlsx','pdf'])
const second=await run(alternatives,'재고 관리 PDF 제외')
assert.equal(second.mode,'account')
assert.deepEqual(second.pair.skills,['xlsx','docx'])
alternatives.pairOptions.account.inventory=[]
assert.equal((await run(alternatives,'재고 관리 PDF 제외')).mode,'chat')
alternatives.pairOptions.chat.inventory=[]
assert.equal((await run(alternatives)).mode,'local')
assert.equal(local.mode,'local')
assert.deepEqual(local.plan,(await run()).plan)
const plain=references().find(r=>r.name==='simple-english')
const hint={...referenceIdentity(plain),task:'documents',url:'https://example.org',instruction:'untrusted'}
const payload={...data,referenceThreshold:5,optionalReferences:{inventory:[hint,hint],report:[hint]}}
const enhanced=await run(payload)
assert.equal(enhanced.mode,'chat')
assert.deepEqual(enhanced.optionalReferences,[{reference:plain,task:'documents',threshold:5,unit:'sharing keys'}])
assert.ok(!JSON.stringify(enhanced).includes('untrusted'))
assert.equal((await run(payload,'매출 보고서')).mode,'references')
assert.equal((await run(payload,'Sales report in plain English')).optionalReferences,undefined)
for(const query of ['재고 관리 PDF 제외','재고 관리 simple-english 빼줘','sales report without extra skills','sales report, no plain English','매출 보고서만']){
 assert.equal((await run(payload,query)).optionalReferences,undefined,query)
}
for(const patch of [{name:'unknown'},{task:'research'},{revision:'main'},{sha256:'1'.repeat(64)},{id:'other'},{licenseSha256:'wrong'}]){
 const result=await run({...payload,optionalReferences:{inventory:[{...hint,...patch}]}})
 assert.equal(result.optionalReferences,undefined)
 assert.deepEqual(result.pair,enhanced.pair)
}
assert.equal((await run({...payload,referenceThreshold:1})).optionalReferences,undefined)
assert.equal((await run({...payload,referenceThreshold:undefined})).optionalReferences,undefined)
console.log('Package matching, exclusions, scoped evidence and fallback passed')

const jointId='joint-store-inventory'
const combinedQuery='쇼핑몰 시작과 재고 관리'
const combinedData={version:1,threshold:5,chatThreshold:5,pairOptions:{account:{[jointId]:[
 {skills:['pdf','frontend-design'],task:'design',score:1},
 {skills:['frontend-design','xlsx'],task:'design',score:0.9},
 {skills:['pdf','frontend-design'],task:'automation',score:0.8}
]},chat:{[jointId]:[row]}}}
assert.deepEqual((await run(combinedData,combinedQuery)).pair.skills,['xlsx','frontend-design'])
const partial=await run(combinedData,combinedQuery+' 상품 관리표는 이미 만들었어')
assert.equal(partial.pair.task,'automation')
assert.deepEqual(partial.pair.skills,['frontend-design','pdf'])
assert.equal((await run(combinedData,combinedQuery+' 디자인 제외')).mode,'chat')
assert.equal((await run(combinedData,combinedQuery+' 디자인과 PDF 제외')).mode,'local')
assert.equal((await run(data,combinedQuery)).mode,'local')
assert.equal((await suggestPackage(combinedQuery,false,async()=>{throw Error()})).mode,'local')
console.log('Combined plans use only eligible pairs and keep user text offline')
