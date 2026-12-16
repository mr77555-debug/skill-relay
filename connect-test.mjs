import assert from 'node:assert/strict'
import {inventory,preview,suggest} from './scripts/connect.mjs'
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
