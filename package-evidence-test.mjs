import assert from 'node:assert/strict'
import {suggestPackage} from './scripts/connect.mjs'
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
console.log('Package matching, exclusions, scoped evidence and fallback passed')
