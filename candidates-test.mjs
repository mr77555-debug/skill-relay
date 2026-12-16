import {run,snapshot,fetchSnapshot} from './candidates.mjs'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const root=mkdtempSync(join(tmpdir(),'relay candidates '))
const file=join(root,'목록.json')
const ref='a'.repeat(40)
const pin=path=>({url:'https://github.com/demo/project/blob/'+ref+'/'+path,sha256:'0'.repeat(64)})
const item={id:'demo/project/rust-async-patterns',name:'rust-async-patterns',projects:['demo'],category:'rust',stage:'pending',
 source:pin('skills/rust-async-patterns/SKILL.md'),license:pin('LICENSE'),extra:'discard'}
const list={version:1,total:1,items:[item],checked:Date.now()}
let requests=0
const fetchList=async(url,options)=>{
 requests++
 assert.equal(url,'https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/candidates')
 assert.equal(options.credentials,'omit')
 assert.equal(options.redirect,'error')
 assert.equal(options.body,undefined)
 return Response.json(list)
}
try{
 await run(['save',file],fetchList)
 const before=readFileSync(file,'utf8')
 assert.ok(!before.includes('discard'))
 for(const query of ['러스트 비동기','rust async','RUST-ASYNC-PATTERNS']){
  const result=await run(['search',file,query],fetchList)
  assert.equal(result.matches,1)
  assert.equal(result.items[0].stage,'pending')
  assert.equal(result.items[0].source.url,item.source.url)
  assert.equal(result.items[0].review.split('#')[1],encodeURIComponent(item.id))
 }
 assert.equal((await run(['search',file,'vue testing'],fetchList)).matches,0)
 await assert.rejects(run(['save',file,'query'],fetchList))
 assert.equal(requests,1)
 await assert.rejects(run(['save',file],fetchList),{code:'EEXIST'})
 assert.equal(readFileSync(file,'utf8'),before)
 for(const patch of [{id:'other/project/rust-async-patterns'},{source:pin('../SKILL.md')},{stage:'approved'},{name:'different'},{license:{...item.license,url:item.license.url.replace(ref,'f'.repeat(40))}},{source:{...item.source,sha256:'wrong'}}])
  assert.throws(()=>snapshot({...list,items:[{...item,...patch}]}))
 assert.throws(()=>snapshot({...list,items:[item,item],total:2}))
 await assert.rejects(fetchSnapshot(async()=>Response.json({...list,total:2})))
 await assert.rejects(fetchSnapshot(async()=>Response.json({payload:'x'.repeat(2100000)})))
 console.log('Offline matching, no query transmission, no overwrite, bounded metadata and pin validation passed')
}finally{rmSync(root,{recursive:true,force:true})}
