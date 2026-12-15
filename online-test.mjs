import assert from 'node:assert/strict'
import {recommend,site} from './scripts/online.mjs'
let calls=0
const request=async(url,init)=>{
 calls++
 assert.equal(url,site+'/api/v1')
 assert.equal(init.body,undefined)
 assert.equal(init.redirect,'error')
 return Response.json({version:1,choices:[{name:'pdf',score:1},{name:'xlsx',score:0},{name:'unknown',score:1}]})
}
const a=await recommend('private_example 엑셀 pdf',{request})
assert.equal(a.mode,'online')
assert.deepEqual(a.choices.map(c=>c.name),['pdf','xlsx'])
assert.equal(a.review,site+'/#pdf,xlsx')
assert.equal((await recommend('엑셀 스캔 문서',{request,broad:true})).choices[0].name,'xlsx')
await recommend('',{request})
assert.equal(calls,2)
for (const bad of [()=>Response.json({version:0}),()=>Response.json({version:1,choices:[{name:'xlsx',score:99}]}),()=>new Response('',{status:401}),()=>{throw Error()}]){
 const result=await recommend('엑셀',{request:bad})
 assert.equal(result.mode,'offline')
 assert.equal(result.choices[0].name,'xlsx')
}
console.log('PASS online order, local boundaries, privacy, offline fallback')
