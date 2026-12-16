// Manually reviewed text references. Never infer approval from name or lockfile presence.
const repo='mattpocock/skills'
const revision='4cf254eb8ad1036500595515332f8b3030c25cce'
const base='https://github.com/'+repo+'/blob/'+revision+'/'
const license={name:'MIT',url:base+'LICENSE',sha256:'0e7ac423bf2c6e223b7c5b156f8cf72da49d748e56a1641402c31f22ad07dbb5'}
const entries=[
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
 {name:'handoff',sha256:'b6976f8159ee2d55c4810f955bbf6e16183c80ffcaff6f9627c0d7b6fa96fb05',
  ko:'현재 대화의 진행 상황과 다음 작업을 에이전트 인수인계 문서로 정리합니다.',
  en:'Summarize the current session for another agent to resume.',
  warningKo:'기기 임시 폴더에 대화 요약을 씁니다. 민감한 내용은 미리 제외하고 저장한 파일을 직접 확인하세요.',
  warningEn:'Writes a chat summary in the temporary folder. Exclude sensitive material first and inspect the saved file.',
  match:/\b(?:handoff|hand-off|session handover|agent handover|resume in a new chat)\b|(?:대화|채팅|에이전트|세션).{0,12}(?:인수인계|인계|넘기기|이어가기)|(?:인수인계|인계).{0,12}(?:채팅|세션|에이전트)/}
]
export function references(){
 return entries.map(({match,...entry})=>({...entry,id:repo+'/'+entry.name,revision,license:{...license},
  url:base+'skills/productivity/'+entry.name+'/SKILL.md',mode:'manual-reference'}))
}
export function catalogQuery(text){
 const interview=entries.find(r=>r.name==='grilling')
 return text.replace(interview.match,' ').trim()
}
export function searchReferences(text){
 const q=text.toLowerCase().split(/말고|대신|아니라|\binstead use\b/).pop().trim()
 if(!q||/제외|없이|필요\s*없|하지\s*마|빼고|\b(?:without|not|exclude|skip|no|avoid)\b/.test(q))return []
 return references().filter((_,i)=>entries[i].match.test(q))
}
export function reviewedPin(pin){
 return references().some(x=>x.id===pin?.id&&x.revision===pin.ref&&x.sha256===pin.sha256&&
  x.license.sha256===pin.license?.sha256&&pin.license.path==='LICENSE'&&pin.path==='skills/productivity/'+x.name+'/SKILL.md')
}
