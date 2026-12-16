import assert from 'node:assert/strict'
import {match} from './scripts/relay.mjs'
for(const [input,want] of [['엑셀 주문서 정리','xlsx'],['analyze PDF','pdf'],['CI failure','gh-fix-ci'],['스킬 만들기','skill-creator'],['social',undefined],['',undefined]])assert.equal(match(input)[0]?.name,want)
assert.equal(match('엑셀 pdf').length,2)
console.log('7 checks passed')
import {preview} from './preview.mjs'
import {catalog,validate,verify} from './scripts/verify.mjs'
import {readFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
const cases=[
 ['전사 공지 작성',null],['전사 직원에게 메일 보내기',null],['녹음 전사','transcribe'],
 ['review the actions from yesterday',null],['create a skill for my team','skill-creator'],
 ['word count',null],['browser history',null],['plane landing',null],['cancel the meeting',null],
 ['음성 전사','transcribe'],['GitHub Actions','gh-fix-ci'],['ＭＣＰ 서버','mcp-builder'],
 ['주문 데이터','xlsx'],['스캔 문서','pdf'],['보고서 작성','docx'],['pitch deck','pptx'],
 ['스킬 작성','skill-creator'],['화면 설계','frontend-design'],['도구 서버','mcp-builder'],
 ['화면 테스트','webapp-testing'],['pipeline failed','gh-fix-ci'],['받아쓰기','transcribe'],
 ['회의 안건','notion-meeting-intelligence'],['웹 자동화','playwright'],['get the weather',null]
]
for(const [q,want] of cases)assert.equal(match(q,{broad:true})[0]?.name??null,want,q)
assert.equal(match('주문 데이터').length,0)
assert.deepEqual(match('주문 데이터를 PDF로',{broad:true}).map(s=>s.kind),['keyword','related'])
const base=JSON.parse(readFileSync('scripts/catalog.json'))
const pins=JSON.parse(readFileSync('scripts/sources.lock.json'))
assert.equal(catalog.length,12)
assert.throws(()=>validate(base,pins.slice(1)))
assert.throws(()=>validate(base,pins.map(p=>({...p,url:p.url.replace('github.com','example.org')}))))
assert.equal(verify('pdf',Buffer.from('changed')),false)
const before=readdirSync('.')
for (const [agent,folder] of [['codex','.agents'],['claude','.claude'],['copilot','.github']])
 assert.ok(preview('.',agent).target.endsWith(join(folder,'skills','skill-relay')))
assert.throws(()=>preview('.','other'))
assert.deepEqual(readdirSync('.'),before)
console.log(cases.length+' extra query cases passed, including weak matches and negatives. Source and preview checks passed.')
import './installation-test.mjs'
