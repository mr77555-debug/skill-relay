// Manually reviewed text references. Never infer approval from name or lockfile presence.
import {constraints,context} from './packages.mjs'
const repo='mattpocock/skills'
const revision='4cf254eb8ad1036500595515332f8b3030c25cce'
const base='https://github.com/'+repo+'/blob/'+revision+'/'
const license={name:'MIT',url:base+'LICENSE',sha256:'0e7ac423bf2c6e223b7c5b156f8cf72da49d748e56a1641402c31f22ad07dbb5'}
const uxRepo='content-designer/ux-writing-skill'
const uxRevision='98cacde4ba2dd10ed28df43a8d53eef1e321c539'
const uxBase='https://github.com/'+uxRepo+'/blob/'+uxRevision+'/'
const plainRepo='aminblg/simpleenglish'
const plainRev='734fff77690391ec107790eb8faebf2af599d28d'
const plainBase='https://github.com/'+plainRepo+'/blob/'+plainRev+'/'
function wantsPlain(q){
 if(/광고|마케팅|브랜드|홍보|회화|단어장|영어\s*(?:공부|학습)|\b(?:marketing|advertising|ad copy|branding|slogan|vocabulary|lessons?|wikipedia)\b/.test(q))return false
 return /\bsimple-english\b/.test(q)||(
  /(?:쉬운|간단한|평이한|알기\s*쉬운)\s*영어|영(?:어|문).{0,16}(?:쉽게|쉬운|간결하게)|\b(?:plain|simplified technical|simple|easy[ -]to[ -]read) english\b/.test(q)&&
  /(?:문서|보고서|안내|가이드|매뉴얼|설명|문구|다듬|고쳐|재작성|풀어|바꿔|작성|번역|릴리스\s*노트)|\b(?:readme|docs?|documentation|reports?|guides?|instructions?|explain|rewrite|write|simplify|summarize|messages?|release notes|translate)\b/.test(q))
}
const copyIntent=/\b(?:ux[- ]writing|microcopy|(?:checkout|payment|cart|onboarding|empty state|sign[- ]?up|button|interface|ui) (?:(?:button|failure|failed|error|confirmation|success) ){0,2}(?:messages?|labels?|text|copy|wording))\b|(?:ux\s*라이팅|마이크로카피|(?:결제|구매|주문|가입|로그인|버튼|장바구니|빈\s*화면|온보딩|화면|ui)(?:\s*(?:오류|실패|완료|성공|버튼|안내|에러|확인|대기|취소)){0,3}\s*(?:문구|메시지|레이블|라벨|카피))/
function wantsCopy(q){
 return copyIntent.test(q)&&!/(?:원인\s*(?:분석|확인|파악)|디버깅|버그\s*수정|\b(?:debug|troubleshoot|root cause)\b)/.test(q)
}
// Keep test-first development separate from the browser testing catalog skill.
const testFirst=/\b(?:tdd|test[- ]driven development|red[- ]green[- ]refactor|test[- ]first development|write (?:a |the )?tests? first)\b|테스트\s*주도\s*개발|테스트(?:를)?\s*먼저\s*(?:작성|쓰|짜)/i
function wantsTdd(q){
 return testFirst.test(q)&&!/(?:통신|주파수|무선|전화기|번역|무슨 뜻|하지 않|안 쓰|\b(?:lte|5g|radio|duplex|telephony|translate|meaning|instead of|don't|don’t)\b)/.test(q)
}
const entries=[
 {name:'tdd',sha256:'b180fc844c93498d5b159496f6b6a8c70c91fcf758119b3a1d3137d67c3c55de',
  ko:'테스트 주도 개발로 기능을 구현할 때, 사용자가 확인할 수 있는 동작 하나를 골라 실패하는 테스트부터 만듭니다.',
  en:'Build a feature one observable behavior at a time, starting with a failing test.',
  warningKo:'고정된 지침만 검토했습니다. 추가 문서와 codebase-design, code-review는 별도 검토가 필요합니다. 코드 변경이나 테스트 실행 전에 대상과 범위를 확인하세요.',
  warningEn:'Only the pinned guide was reviewed. Review companion documents, codebase-design and code-review separately. Confirm scope before editing code or running tests.',
  match:{test:wantsTdd}},
 {name:'ux-writing',sha256:'67dda2a5ba7e26f69860e1018a37068ca201735ff8ae98199c143138d91b4550',
  ko:'결제 오류 문구, 빈 장바구니 안내와 버튼 이름을 사용자가 다음 행동을 알 수 있게 다듬습니다.',
  en:'Write checkout error messages, empty cart guidance and button labels that explain the next step.',
  warningKo:'영문 지침입니다. 예시에는 가상 데이터를 쓰고 실제 주문·결제 상태를 확인하세요. Figma 연결과 외부 자료는 검증하지 않았습니다.',
  warningEn:'Use sample data and verify the actual order or payment state. Extra resources and the Figma integration are untested.',
  match:copyIntent},
 {name:'grilling',sha256:'f0596f6b01bf15857a2f237f1243cb70e38663d6bf44f13955c83fb0263ca5bb',
  ko:'계획 검토를 위한 질문을 여러 차례 주고받으며 사업 아이디어나 설계의 가정과 미결정을 점검합니다.',
  en:'Stress-test a plan or design in rounds of questions about assumptions and unresolved decisions.',
  warningKo:'사실 확인에 하위 에이전트와 파일·도구 조회를 요청합니다. 실행 전 지원 여부와 접근 범위를 확인하고 민감한 자료는 제외하세요.',
  warningEn:'Requests subagents to inspect files or tools. Check host support and access limits before use. Exclude sensitive material.',
  match:/^(?:\/?grilling|grill me)$|\b(?:stress[- ]test|challenge|grill me (?:on|about)) (?:my |our |the |a |this )?(?:business |project |product )?(?:plan|idea|design|proposal)\b|(?:계획|기획안|사업\s*아이디어|설계)(?:서|안)?(?:의|을|를|에\s*대해)?\s*(?:허점|맹점|가정|약점|반론|검토\s*질문|검증\s*질문)|(?:계획|기획안|설계)(?:을|를)?\s*질문으로\s*(?:검토|검증|점검)/},
 {name:'to-questionnaire',sha256:'b5eb929842ee0e93d867c5e906d183d350f2f2d149eaeaa86967d94d8eda1d3b',
  ko:'담당자에게 확인할 결정 사항을 질문지로 정리합니다.',
  en:'Draft a questionnaire for a stakeholder who has the missing information.',
  warningKo:'현재 폴더에 Markdown 파일을 씁니다. 저장 위치와 기존 파일을 확인하고 외부 전달 전 내용을 검토하세요.',
  warningEn:'Writes Markdown in the working folder. Check for existing files and review the draft before sharing.',
  match:/\b(?:to-questionnaire|questionnaires?|stakeholder questions|interview questions)\b|질문지|설문지|인터뷰\s*질문|요구사항\s*질문/},
 {name:'simple-english',sha256:'ba835a288aedefa620ac15699f46e1b1afb04224b5416abecf6a1ba058c58777',
  ko:'영문 보고서와 사용 안내를 비전문가도 읽기 쉽게 다듬습니다. 숫자와 조건, 불확실한 표현은 원문과 대조하세요.',
  en:'Rewrite English reports and instructions for non-specialists. Check numbers, conditions and uncertainty against the original.',
  warningKo:'3.0.1의 기본 작성 지침만 검토했습니다. 추가 스크립트와 에이전트는 검증하지 않았습니다. 광고 문구나 표준 준수 판정에는 사용하지 마세요.',
  warningEn:'Only the basic writing guidance in 3.0.1 was reviewed. Scripts and extra agents are untested. Avoid marketing copy and compliance decisions.',
  match:{test:wantsPlain}},
 {name:'handoff',sha256:'b6976f8159ee2d55c4810f955bbf6e16183c80ffcaff6f9627c0d7b6fa96fb05',
  ko:'현재 대화의 진행 상황과 다음 작업을 에이전트 인수인계 문서로 정리합니다.',
  en:'Summarize the current session for another agent to resume.',
  warningKo:'기기 임시 폴더에 대화 요약을 씁니다. 민감한 내용은 미리 제외하고 저장한 파일을 직접 확인하세요.',
  warningEn:'Writes a chat summary in the temporary folder. Exclude sensitive material first and inspect the saved file.',
  match:/\b(?:handoff|hand-off|session handover|agent handover|resume in a new chat)\b|(?:대화|채팅|에이전트|세션).{0,12}(?:인수인계|인계|넘기기|이어가기)|(?:인수인계|인계).{0,12}(?:채팅|세션|에이전트)/}
]
export function references(){
 return entries.map(({match,...entry})=>entry.name==='simple-english'?{
  ...entry,id:plainRepo+'/simple-english',revision:plainRev,url:plainBase+'skills/simple-english/SKILL.md',mode:'manual-reference',
  license:{name:'MIT',url:plainBase+'LICENSE',sha256:'10b2f9435643bae609e4c1a7690131b2aeb6941e9d867e934bc80619935a6f8f'}
 }:entry.name==='ux-writing'?{
  ...entry,id:uxRepo+'/ux-writing',revision:uxRevision,url:uxBase+'SKILL.md',mode:'manual-reference',
  license:{name:'MIT',url:uxBase+'LICENSE',sha256:'6f3b004f129a7de55824bef23ca8fdde66adda81c5055bb6f357a4b769186a3b'}
 }:{...entry,id:repo+'/'+entry.name,revision,license:{...license},
  url:base+'skills/'+(entry.name==='tdd'?'engineering':'productivity')+'/'+entry.name+'/SKILL.md',mode:'manual-reference'})
}
export function catalogQuery(text){
 text=text.replace(new RegExp(testFirst.source,'gi'),' ').trim()
 const interview=entries.find(r=>r.name==='grilling')
 // A copy-only request does not require a store launch or a checkout test.
 if(wantsCopy(text)){
  const rest=text.replace(new RegExp(copyIntent.source,'g'),' ').replace(/빈\s*장바구니|\bempty cart\b/g,' ')
  if(!/(?:시작|오픈|구축|제작|디자인|설계|개발|테스트|재고|엑셀|상품\s*관리|보고서|연동|자동화|그리고|함께|\b(?:start|launch|build|design|implement|test(?:s|ing)?|inventory|and|plus|webapp)\b)/.test(rest))
   return rest.replace(/쇼핑몰|스마트스토어|장바구니|\b(?:online store|shopify|checkout|cart)\b/g,' ').trim()
 }
 return text.replace(interview.match,' ').trim()
}
export function searchReferences(text){
 const scope=text.toLowerCase().split(/말고|대신|아니라|\binstead use\b/).pop().trim()
 // Keep ambiguous negative lists conservative, especially "no PDF or handoff".
 const {q,ambiguousList}=constraints(scope)
 if(ambiguousList)return []
 if(!q||/제외|없이|필요\s*없|하지\s*마|빼고|\b(?:without|not|exclude|skip|no|avoid)\b/.test(q))return []
 return references().filter((r,i)=>r.name==='ux-writing'?wantsCopy(q):entries[i].match.test(q))
}
export function reviewedPin(pin){
 return references().some(x=>x.id===pin?.id&&x.revision===pin.ref&&x.sha256===pin.sha256&&
  x.license.sha256===pin.license?.sha256&&pin.license.path==='LICENSE'&&
  x.url==='https://github.com/'+pin.id.split('/').slice(0,2).join('/')+'/blob/'+pin.ref+'/'+pin.path)
}

// Client-side policy. Remote data cannot supply links, prompts or new permissions.
export const referenceTasks={
 inventory:{'simple-english':['documents'],'to-questionnaire':['research']},
 store:{'ux-writing':['design'],'to-questionnaire':['research'],grilling:['research']},
 site:{tdd:['development'],'ux-writing':['design'],'simple-english':['documents'],handoff:['development']},
 pitch:{grilling:['research'],'to-questionnaire':['research']},
 report:{'simple-english':['documents'],'to-questionnaire':['research']},
 meeting:{'to-questionnaire':['meetings'],handoff:['meetings'],grilling:['meetings']},
 agent:{tdd:['development'],handoff:['development','automation'],grilling:['development'],'simple-english':['documents']}
}
export function referenceIdentity(r){
 return {name:r.name,id:r.id,revision:r.revision,sha256:r.sha256,licenseSha256:r.license.sha256}
}
export function eligibleReferences(goal,items){
 if(!Object.hasOwn(referenceTasks,goal)||!Array.isArray(items))return []
 const accepted=[]
 for(const item of items.slice(0,2)){
  const name=item?.name,task=item?.task
  if(typeof name!=='string'||!Object.hasOwn(referenceTasks[goal],name)||
    !referenceTasks[goal][name].includes(task)||accepted.some(v=>v.name===name))continue
  const ref=references().find(r=>r.name===name)
  if(ref&&Object.entries(referenceIdentity(ref)).every(([k,v])=>item[k]===v))accepted.push({name,task})
 }
 return accepted
}
export function allowExtras(plan,query){
 if(!plan||plan.unsupported||plan.items.length<2||!Object.hasOwn(referenceTasks,plan.id))return false
 const q=context(query)
 if(constraints(q).excluded.size)return false
 // When the user restricts scope, retain only their own explicit reference matches.
 return !/제외|없이|말고|대신|아니라|빼|제거|생략|금지|필요\s*없|하지\s*마|원하지\s*않|만(?:\s|$|해|하|으로|[,.!?])|\b(?:only|without|not|exclude|excluding|skip|omit|no|avoid|except|instead|just|never|remove|don['’]t)\b/.test(q)
}
