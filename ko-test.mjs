import assert from 'node:assert/strict'
import {match} from './scripts/relay.mjs'
const related = [
 '깃허브 액션 오류','깃허브액션 실패','깃허브 액션이 실패했어','깃허브 액션 빌드 오류','깃허브 액션 테스트 실패',
 '깃허브 액션에서 에러가 나','깃허브 액션 빌드가 깨졌어','깃허브 액션 워크플로 실패','깃허브 액션 실행 오류','깃허브 액션 배포 실패',
 '깃허브 액션 오류 로그를 분석해줘','깃허브 액션에서 배포가 실패한 원인 찾아줘','깃허브 액션의 테스트가 깨졌는데 고쳐줘','깃허브 액션 빌드 에러를 해결하고 요약해줘','깃허브 액션이 자꾸 실패해',
 '깃허브 액션 워크플로우가 실패해서 멈췄어','깃허브 액션에서 테스트 오류가 나요','깃허브 액션 빌드가 실패한 이유를 알려줘','깃허브액션 배포 에러를 고쳐줘','깃허브 액션 실행이 실패했는데 확인해줘'
]
const unrelated = [
 '액션 영화 추천','깃허브 프로필 수정','깃허브 액션 게임','깃허브 액션 소개','깃허브 액션 비용','깃허브 액션 예제','액션 실패','깃허브 로그인 오류','깃허브 액션과 젠킨스 비교','깃허브 액션 문서 번역',
 '깃허브 액션 오류 안내문을 번역해줘','깃허브 액션 오류 사례를 PDF로 변환','깃허브 액션 실패 문구를 영어로 번역','깃허브 액션 게임 오류 해결','깃허브 액션 사용법과 로그인 오류 정리',
 '깃허브 액션 실패 사례를 표로 만들어줘','깃허브 액션 에러 메시지를 한글로 번역','깃허브 액션 오류 문서의 맞춤법 검사','깃허브 액션 설정 예제와 엑셀 오류','깃허브 액션 실패 이력을 엑셀로 변환'
]
for (const broad of [false,true]) {
 const results=q=>match(q,{broad}).map(c=>c.name)
 const hits=related.filter(q=>results(q)[0]==='gh-fix-ci').length
 const errors=unrelated.filter(q=>results(q).includes('gh-fix-ci')).length
 console.log({broad,hits,total:related.length,errors,negatives:unrelated.length})
 if(!process.argv.includes('--baseline')) assert.deepEqual([hits,errors],[20,0])
}
const followup=['깃허브 액션 빌드실패 문서 번역','GitHub 액션 배포 실패','깃허브 Actions 테스트 에러','깃허브 액션의 빌드가 실패했어. 고쳐줘','깃허브 액션 오류 매뉴얼 번역','깃허브액션 배포실패 로그 분석']
assert.deepEqual(followup.map(q=>match(q)[0]?.name==='gh-fix-ci'),[false,true,true,true,false,true])
console.log('6 mixed-language and spacing checks passed')
