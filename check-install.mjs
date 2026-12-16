// Standalone read-only check. No imports from the installation being checked.
import {lstatSync, readFileSync} from 'node:fs'
import {join, resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'

// SHA-256 of the required files in the published release archives.
const files = {
  "LICENSE": {
    "0.5.9": "53d2ea656f0c12d3ff8d66d1b51d96c4aeae033677434a98ab7496c03043ef9a",
    "0.5.8": "53d2ea656f0c12d3ff8d66d1b51d96c4aeae033677434a98ab7496c03043ef9a"
  },
  "SKILL.md": {
    "0.5.9": "379565938836733b7ff6e4599f2ea21d101e5a7417be1671c13260cf63cfb25f",
    "0.5.8": "b8834eafd228a057d1fe085314e8b0ea9ae1188783087d8b36fe3de3287400d2"
  },
  "scripts/audit.mjs": {
    "0.5.9": "15a8b077cdbf9c9cd02f29fe33e25cd93c3de517c89e843e80eba7127ca123fb",
    "0.5.8": "15a8b077cdbf9c9cd02f29fe33e25cd93c3de517c89e843e80eba7127ca123fb"
  },
  "scripts/catalog.json": {
    "0.5.9": "9d24ccf1237cfb424583614d9eb3d852885668534b8a8345a06dd2fc569fa75c",
    "0.5.8": "9d24ccf1237cfb424583614d9eb3d852885668534b8a8345a06dd2fc569fa75c"
  },
  "scripts/chat.mjs": {
    "0.5.9": "4a971d7bf353cbf1deb955f0176a6d510a628c5fe26e44ef41cad89cfaef86bf",
    "0.5.8": "ea8148615e790ee9b66296907b34705d200ba60a521953b9b027ae1640ec578a"
  },
  "scripts/connect.mjs": {
    "0.5.9": "d6531e41c7a9f14d5a6f80741d6ed27c4fa137d5b5c71742323854ea64ca4869",
    "0.5.8": "9fc3eb72fac80a28d9b42f38c7a47adeee6399a026f025957c8f22d9062bd26b"
  },
  "scripts/discovery.mjs": {
    "0.5.9": "3c4858e9b06760d79560c9a636cece4a908a54ee6df20f9f5a9d22915dd54c5c",
    "0.5.8": "3c4858e9b06760d79560c9a636cece4a908a54ee6df20f9f5a9d22915dd54c5c"
  },
  "scripts/manual-references.mjs": {
    "0.5.9": "a3864348be4dafeacf1d27133d8b0e937e8d89f5ddd62585d07c3fea9c84fb53",
    "0.5.8": "a3864348be4dafeacf1d27133d8b0e937e8d89f5ddd62585d07c3fea9c84fb53"
  },
  "scripts/online.mjs": {
    "0.5.9": "b4e956cb844bd0fd866aecb64a3f60659652ad132cbfcb3992dc5dcae5a80cb3",
    "0.5.8": "b4e956cb844bd0fd866aecb64a3f60659652ad132cbfcb3992dc5dcae5a80cb3"
  },
  "scripts/packages.mjs": {
    "0.5.9": "135c07340f7af59c646ca234d4943bff4716f273dfcff901793bb4fb7970e030",
    "0.5.8": "1ae667546d41c7f982d944325b23e4aaf1e7ad8d576bc1df90d78f1bd1b5eadd"
  },
  "scripts/plan.mjs": {
    "0.5.9": "c478f955ed086bdaf32945465ba8412505eeec69438bbad4659f29bb2eee4a81",
    "0.5.8": "c478f955ed086bdaf32945465ba8412505eeec69438bbad4659f29bb2eee4a81"
  },
  "scripts/relay.mjs": {
    "0.5.9": "24392506444fe8ae28b19aa0689d1c4d5be8acfe6ceda4959bffae9f189797be",
    "0.5.8": "24392506444fe8ae28b19aa0689d1c4d5be8acfe6ceda4959bffae9f189797be"
  },
  "scripts/sources.lock.json": {
    "0.5.9": "66d30472e0d31a8b89a167585320590ca3093b7e234f7d74b4ab48751952552f",
    "0.5.8": "66d30472e0d31a8b89a167585320590ca3093b7e234f7d74b4ab48751952552f"
  },
  "scripts/verify.mjs": {
    "0.5.9": "8856f8d0f74ceaef9291e8f3a6fe99d0a4a978ba5da0326b3cdcbc47ef42f168",
    "0.5.8": "8856f8d0f74ceaef9291e8f3a6fe99d0a4a978ba5da0326b3cdcbc47ef42f168"
  }
}

// Only known release files are read. Never enumerate the selected directory.
export async function inspectInstallation(read){
 const versions=Object.keys(files['SKILL.md'])
 const results=[]
 const lineEndings=[]
 for(const path of Object.keys(files)){
  try{
   const bytes=await read(path)
   if(!bytes||bytes.byteLength>1024*1024)throw Error()
   const digest=async input=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',input)),n=>n.toString(16).padStart(2,'0')).join('')
   const hash=await digest(bytes)
   let matches=versions.filter(v=>files[path][v]===hash)
   if(!matches.length){
    const raw=new Uint8Array(bytes)
    const lf=raw.filter((value,i)=>value!==13||raw[i+1]!==10)
    if(lf.length!==raw.length){
     const normalized=await digest(lf)
     matches=versions.filter(v=>files[path][v]===normalized)
     if(matches.length)lineEndings.push(path)
    }
   }
   results.push({path,matches,issue:matches.length?'':'changed'})
  }catch(e){
   results.push({path,matches:[],issue:e?.name==='NotFoundError'||e?.code==='ENOENT'?'missing':'unreadable'})
  }
 }
 const version=versions.find(v=>results.every(r=>r.matches.includes(v)))??null
 const known=results.filter(r=>r.matches.length)
 const mixed=known.length>0&&!versions.some(v=>known.every(r=>r.matches.includes(v)))
 const problems=results.filter(r=>r.issue||(mixed&&r.matches.length<versions.length))
 return {version,mixed,checked:results.length,lineEndings,problems}
}

export async function checkFolder(root){
 const dir=resolve(root)
 if(!lstatSync(dir).isDirectory())throw Error('Choose a regular installation folder.')
 return inspectInstallation(path=>{
  if(path.startsWith('scripts/')&&!lstatSync(join(dir,'scripts')).isDirectory())throw Error()
  const target=join(dir,path)
  const stat=lstatSync(target)
  if(!stat.isFile()||stat.size>1024*1024)throw Error()
  return readFileSync(target)
 })
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  if(process.argv.length!==3)throw Error()
  const result=await checkFolder(process.argv[2])
  console.log(JSON.stringify(result,null,2))
  if(!result.version)process.exitCode=1
 }catch{
  console.error('Usage: node check-install.mjs "<extracted Skill Relay folder>"')
  process.exitCode=2
 }
}
