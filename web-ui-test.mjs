import assert from 'node:assert/strict'
import {match} from './scripts/relay.mjs'
const groups=[
 ['design',['웹 UI 디자인','웹UI디자인해줘','web UI design','웹 UI를 디자인해 주세요']],
 ['holdout',['웹 유아이 디자인','Web interface design','design a web UI','Design the web interface']],
 ['other',['웹 UI 테스트','web UI debugging','웹 UI 디자인 문서 번역','web UI designer salary','웹 UI 디자이너 채용','웹 UI 디자인 가이드 맞춤법 검사','translate web UI design guidelines','web interface designer','웹 UI 디자인이 아닌 로그 분석','web UI design interview questions']]
]
let failed=0
for(const broad of [false,true]){
 for(const [group,queries] of groups){
  const errors=queries.filter(q=>{
   const hits=match(q,{broad}).map(r=>r.name)
   return group==='other'?hits.includes('frontend-design'):hits[0]!=='frontend-design'
  })
  console.log({broad,group,correct:queries.length-errors.length,total:queries.length,errors})
  failed+=errors.length
 }
}
assert.equal(failed,0)
