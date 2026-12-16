import assert from 'node:assert/strict'
import {match} from './scripts/relay.mjs'
const direct={
 pptx:['파워포인트','파워 포인트를 만들어줘','발표 자료','내일 발표할 슬라이드','PPTX','발표 준비'],
 docx:['워드 문서','MS워드 파일','마이크로소프트 워드','키워드 목록을 워드로 저장','Word processing'],
 transcribe:['오디오를 텍스트로','녹음을 글자로 변환','음성을 텍스트로 변환','영상 자막 추출을 위한 음성 전사'],
 'gh-fix-ci':['깃허브 액션 오류 해결','GitHub 액션 배포 실패','깃허브 Actions 테스트 에러']
}
const related={xlsx:['구글 시트','Google Sheets'],pptx:['presentation slides','make slides','슬라이드 덱'],transcribe:['자동 자막 생성','audio transcription']}
const irrelevant={docx:['키워드 추천','패스워드 재설정','어워드 수상','리워드 포인트','검색 키워드를 찾아줘'],pptx:['합격자 발표','결과 발표일','당첨자 발표','발표된 뉴스','연구 결과를 발표했다','water slides','the door slides open'],'gh-fix-ci':['깃허브 액션 오류 매뉴얼 번역','깃허브 액션 게임 오류','액션 영화 추천','깃허브 액션 소개']}
const failures=[]
let checks=0
function check(query,name,broad,want){
 const found=match(query,{broad}).map(x=>x.name)
 checks++
 if(want?found[0]!==name:found.includes(name))failures.push({query,name,broad,want,found})
}
for(const broad of [false,true]){
 for(const [n,qs] of Object.entries(direct))for(const q of qs)check(q,n,broad,true)
 for(const [n,qs] of Object.entries(irrelevant))for(const q of qs)check(q,n,broad,false)
}
for(const [n,qs] of Object.entries(related))for(const q of qs)check(q,n,true,true)
console.log({checks,failures:failures.length})
if(!process.argv.includes('--baseline'))assert.deepEqual(failures,[])
