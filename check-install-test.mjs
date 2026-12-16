import assert from 'node:assert/strict'
import {checkFolder} from './check-install.mjs'
import {mkdtempSync,rmSync,mkdirSync,copyFileSync,writeFileSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
const root=mkdtempSync(join(tmpdir(),'relay-install-'))
try{
 const current=await checkFolder(process.argv[2]||'.')
 if(process.argv[2])assert.equal(current.version,'0.5.9')
 assert.equal(current.checked,14)
 const empty=await checkFolder(root)
 assert.equal(empty.problems.length,14)
 mkdirSync(join(root,'scripts'))
 for(const {path} of empty.problems)copyFileSync(join(process.argv[2]||'.',path),join(root,path))
 writeFileSync(join(root,'LICENSE'),readFileSync(join(process.argv[2]||'.','LICENSE'),'utf8').replace(/\r?\n/g,'\r\n'))
 const win=await checkFolder(root)
 assert.equal(win.version,current.version)
 assert.ok(win.lineEndings.includes('LICENSE'))
 writeFileSync(join(root,'scripts/chat.mjs'),'throw Error("Never execute installed code")')
 const changed=await checkFolder(root)
 assert.equal(changed.version,null)
 assert.deepEqual(changed.problems.find(x=>x.path==='scripts/chat.mjs'),{path:'scripts/chat.mjs',issue:'changed',matches:[]})
 assert.deepEqual(await checkFolder(process.argv[2]||'.'),current)
}finally{rmSync(root,{recursive:true,force:true})}
console.log('Release, missing files, changed helper and Windows line endings passed')
