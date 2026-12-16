// No network or storage. Only catalog IDs and predefined instructions leave this function.
const roles={
 stock:['xlsx','상품 관리표','Product catalog','SKU별 옵션, 원가, 판매가와 재고를 한 표로 정리하세요.','Build a SKU table with variants, costs, prices and stock.'],
 inventory:['xlsx','재고 수불표','Inventory ledger','품번별 기초재고, 입고, 출고, 반품과 발주점을 정리하고 부족한 품목을 표시하세요.','Track opening stock, receipts, dispatches and returns. Flag SKUs below their reorder points.'],
 invoice:['pdf','거래명세서 대조','Delivery notes','PDF 명세서에서 품번과 수량을 추출해 입고표와 대조하세요.','Extract line items from PDF delivery notes and compare them with receipts.'],
 order:['docx','발주서 초안','Purchase orders','부족한 품목을 공급사별로 묶어 발주서 초안을 만드세요.','Group low-stock SKUs by supplier and draft purchase orders.'],
 product:['frontend-design','상품 상세페이지','Product page','모바일에서 옵션, 가격, 배송·반품 안내가 보이도록 설계하세요.','Design mobile product pages with variants, pricing, shipping and return details.'],
 checkout:['webapp-testing','구매 흐름 검사','Checkout tests','테스트 환경에서 장바구니와 결제 직전까지 점검하세요. 실제 주문은 만들지 마세요.','Test the cart and checkout in a sandbox. Stop before placing an order.'],
 build:['frontend-design','화면 설계','Interface design','주요 화면과 모바일 사용자 동선을 설계하세요.','Design key screens and mobile user journeys.'],
 test:['webapp-testing','기능 검증','Application testing','테스트 환경에서 정상 동작과 오류 상황을 확인하세요.','Check expected behavior and failure cases in a test environment.'],
 browser:['playwright','반복 동작 자동화','Browser automation','허용한 사이트의 반복 조회와 화면 확인을 자동화하세요.','Automate repeat checks on authorized sites.'],
 report:['xlsx','데이터 분석','Data analysis','중복과 누락을 확인한 뒤 핵심 수치를 표로 정리하세요.','Check duplicates and missing values, then summarize key metrics.'],
 brief:['docx','문서 작성','Write a brief','근거와 결정 사항을 편집 가능한 문서로 작성하세요.','Draft an editable brief with evidence and decisions.'],
 slides:['pptx','발표 자료','Slides','핵심 수치와 다음 행동을 슬라이드로 구성하세요.','Turn key figures and next steps into slides.'],
 speech:['transcribe','녹음 전사','Transcription','허가된 녹음만 전사하고 고유명사를 확인하세요.','Transcribe authorized audio and check names.'],
 agenda:['notion-meeting-intelligence','회의 준비','Meeting prep','결정이 필요한 질문과 안건을 Notion에 정리하세요.','Organize open questions and decisions in a Notion agenda.'],
 skill:['skill-creator','스킬 제작','Build a skill','반복 절차와 검증 기준을 SKILL.md에 작성하세요.','Define repeatable steps and checks in SKILL.md.'],
 mcp:['mcp-builder','도구 연동','MCP integration','필요한 API만 골라 읽기 전용 도구부터 설계하세요.','Select necessary APIs and design read-only tools first.']
}
/** @type {Array<[string,string,string,RegExp,string[],string,string]>} */
const goals=[
 ['inventory','재고 관리','Inventory management',/재\s*고|수불|입출고|발주서|거래명세서|창고\s*관리|\binventory\b|stock (?:management|control|levels?)|purchase orders?/,['inventory','invoice','order'],'실제 발주와 ERP 동기화는 별도로 진행하세요.','ERP synchronization and order submission require separate steps.'],
 ['store','쇼핑몰 시작','Online store',/쇼핑\s*몰|쇼핑몰|스마트\s*스토어|온라인\s*(?:판매|스토어|상점)|자사몰|이커머스|전자상거래|카페24|쇼피파이|shopify|\b(?:online (?:store|shop)|e-?commerce|webshop)\b/,['stock','product','checkout'],'결제 연동, 입점 심사, 세무와 광고 집행은 별도입니다.','Payments, store approval, taxes and ad campaigns need separate tools.'],
 ['site','웹 서비스 출시','Website launch',/웹\s*(?:사이트|서비스|앱)|홈페이지|랜딩\s*페이지|웹페이지|\b(?:website|web app|landing page)\b/,['build','test','browser'],'호스팅과 실제 배포는 포함되지 않습니다.','Hosting and deployment are separate.'],
 ['pitch','사업 계획과 투자 발표','Business planning',/사업\s*계획|투자\s*유치|피치\s*덱|\b(?:pitch deck|business plan(?:ning)?|fundraising)\b/,['report','brief','slides'],'재무 가정과 출처를 확인하세요.','Verify financial assumptions and sources.'],
 ['report','분석 보고서','Analysis report',/분석\s*보고서|(?:매출|실적|데이터|분기|시장|월간).{0,12}(?:보고|분석|발표)|\b(?:analysis report|sales report|quarterly report|data analysis)\b/,['report','brief','slides'],'원본 데이터의 품질과 이용 권한을 확인하세요.','Check source quality and permissions.'],
 ['meeting','회의 운영','Meeting workflow',/회의\s*(?:운영|진행|관리|록|정리|녹음|준비)|미팅\s*(?:운영|정리)|meeting (?:workflow|minutes|recording)/,['agenda','speech','brief'],'녹음이 없다면 전사를 제외하세요.','Skip transcription if there is no recording.'],
 ['agent','에이전트 도구 제작','Agent tooling',/에이전트.{0,12}(?:도구|자동화|연동)|agent (?:tooling|integration)/,['skill','mcp'],'외부 도구에 필요한 권한을 확인하세요.','Review permissions for external services.']
]
const cues={
 xlsx:/주문\s*(?:관리|정리|내역|데이터|목록)|상품\s*(?:등록|목록|관리)|가격표|엑셀|스프레드\s*시트|수불표|입출고|\b(?:orders? spreadsheet|excel|sku|spreadsheet|csv)\b/,
 pdf:/pdf|피디에프|거래\s*명세|납품서|delivery note/,
 docx:/발주서|purchase orders?|워드|회의록|docx|word document/,
 'frontend-design':/상품\s*페이지|상세\s*페이지|웹\s*디자인|product page|storefront|web design/,
 'webapp-testing':/구매\s*(?:경로|흐름)|장바구니|테스트|결제.{0,6}(?:검증|점검)|\b(?:checkout tests?|cart|testing|test)\b/,
 transcribe:/녹음|전사|음성|\b(?:audio|recording|transcribe)\b/,
 'notion-meeting-intelligence':/안건|회의\s*준비|agenda/,
 pptx:/슬라이드|파워포인트|pptx?|slides|powerpoint/,
 playwright:/브라우저\s*자동화|playwright|browser automation/
}
export function definitions(list,en=false){
 return goals.map(([id,a,b,,keys,c,d])=>({id,title:en?b:a,limit:en?d:c,items:keys.map(k=>{
  const [name,u,v,w,x]=roles[k]
  return {name,step:en?v:u,instruction:en?x:w,source:list.find(s=>s.name===name).url}
 })}))
}
export function context(input){
 const lines=input.normalize('NFKC').toLowerCase().slice(-3000).split(/\n/).map(x=>x.trim()).filter(x=>x&&!/^(?:assistant|system|tool|도우미|시스템|ai|챗봇)\s*:/.test(x))
 const text=lines.join(' ').split(/주제\s*변경|다른\s*얘기|새\s*주제|new topic|switch to/).pop().replace(/\s+/g,' ').trim()
 return text
}
// Parse explicit lists locally before ranking, including bilingual skill IDs.
const aliases={
 xlsx:'xlsx|excel|spreadsheets?|엑셀|스프레드 ?시트|주문 관리',
 pdf:'pdfs?|피디에프|거래 ?명세서|납품서|delivery notes?',
 docx:'docx|word documents?|워드|발주서|purchase orders?',
 pptx:'pptx?|powerpoint|slides?|슬라이드|파워포인트',
 transcribe:'transcribe|transcription|recordings?|녹음|음성 전사|전사',
 'frontend-design':'frontend-design|product pages?|상세 ?페이지',
 'webapp-testing':'webapp-testing|checkout tests?|testing|tests?|테스트|구매 흐름 검사',
 playwright:'playwright|browser automation|브라우저 자동화',
 'notion-meeting-intelligence':'notion-meeting-intelligence|agenda|안건',
 'gh-fix-ci':'gh-fix-ci|github actions',
 'mcp-builder':'mcp-builder|mcp 서버',
 'skill-creator':'skill-creator|스킬 제작'
}
// Include the exact step names shown in both languages and prefer whole labels.
const terms=new Map(Object.entries(aliases).map(([id,pattern])=>[id,new Set(pattern.split('|'))]))
for(const [id,ko,en] of Object.values(roles)){
 for(const label of [ko,en]){
  const literal=label.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
  terms.get(id).add(literal.replaceAll(' ',' ?'))
 }
}
terms.get('frontend-design').add('(?:웹 ?|화면 ?|ui ?)?디자인').add('(?:web |ui |frontend )?design(?! (?:experience|skills|background|knowledge|expertise)\\b)')
const labels=[...terms].map(([id,patterns])=>({id,rx:new RegExp('^(?:'+[...patterns].join('|')+')$')}))
const tokens=[...new Set([...terms.values()].flatMap(patterns=>[...patterns]))].sort((a,b)=>b.length-a.length)
const token='(?<![a-z0-9])(?:'+tokens.join('|')+')(?![a-z0-9])'
const group=token+'(?: *(?:, *(?:and |or )?|/|와|과|및|하고|and |or |&) *'+token+'){0,11}'
const negative=new RegExp('\\b(?:without|excluding|exclude|skip|omit|no) +'+group+'|'+group+'(?:은|는|을|를|도)? *(?:빼고|빼 *줘|빼 *주(?:세요|면|실)|제외(?! *(?:하지|안|없이))|없이|필요 *없(?:어|습니다|음|다|고|는|$)|필요하지 *않(?:아|습니다|음|다|고|는|$))','g')
// Only infer completed deliverables within a recognized workflow. Owning
// an input (e.g. a recording or a PDF) does not mean its processing is done.
const finished=[
 ['frontend-design','(?:상품 ?)?상세 ?페이지|(?:웹 ?|화면 ?|ui ?)?디자인|화면 ?설계','product pages?|interface design|design'],
 ['xlsx','상품 ?관리표|재고 ?수불표|데이터 ?분석','product catalog|inventory ledger|data analysis'],
 ['docx','발주서(?: ?초안)?|문서 ?작성','purchase orders?|the brief|a brief'],
 ['pptx','발표 ?자료|슬라이드','slides|slide deck'],
 ['webapp-testing','구매 ?흐름 ?검사|기능 ?검증|결제 ?테스트','checkout tests?|application testing'],
 ['transcribe','녹음 ?전사|전사 ?작업','transcription|transcript'],
 ['notion-meeting-intelligence','회의 ?준비|회의 ?안건','meeting prep|agenda']
].map(([id,ko,en])=>({
 id,
 ko:new RegExp('(?:'+ko+')(?: ?제작)?(?:은|는|을|를|도)? *(?:이미 *|벌써 *)?(?:(?:완료했|완료됐|완성했|끝냈|끝났|만들었|해 ?놨|해 ?뒀|했)(?:어요?|고|는데|습니다|다|음|죠)|완료됨|완료되었습니다|완료(?! *(?:예정|목표|요청|전|후|못|안|필요|해야|부탁|가능|여부)))(?=$|[ .,!?])(?! *[?？])','g'),
 en:new RegExp("\\b(?:already (?:have|made|created|finished|completed|built) (?:an? |the |my |our )?(?:"+en+")|(?:"+en+") (?:is|are) (?:already )?(?:done|finished|complete|ready))\\b(?![ ?]*\\?| (?:template|example|draft|idea|for review)\\b)",'g')
}))
function workflowStatus(scope,excluded,record){
 let q=scope.replace(/(?:회의 ?)?녹음(?: ?파일| ?자료| ?본)?(?:은|는|이|가|도)? *없(?:습니다|어요|어|고|음|는데|다|는|$)|\b(?:(?:don['’]t|do not) have |there (?:isn['’]t|is not) |no )(?:a |any |the )?(?:meeting )?(?:audio|recordings?)\b(?! (?:device|equipment|software|issues?)\b)/g,()=>{
  excluded.add('transcribe')
  return ' '
 })
 if(!goals.some(r=>r[3].test(q))){
  if(excluded.has('transcribe')&&/회의 ?녹음|meeting recording/.test(scope))return 'meeting workflow '+q
  return q
 }
 if(/다시|수정|고쳐|검토|보완|개선|끝낸 게 아니|(?:아직|완료) ?안|완료하지|\b(?:not|never|don['’]t|haven['’]t|hasn['’]t|redo|revisit|update|review|improve|revise|edit|fix|redesign|rework|check|audit|unfinished|incomplete)\b/.test(q))return q
 for(const {id,ko,en} of finished){
  const omit=phrase=>{record(id,phrase);excluded.add(id);return ' '}
  q=q.replace(ko,omit).replace(en,omit)
 }
 return q
}
export function constraints(scope,record=(_id,_phrase)=>{}){
 const excluded=new Set()
 let ambiguousList=false
 const query=workflowStatus(scope,excluded,record).replace(negative,(phrase,offset)=>{
  const prefix=/^(?:without|excluding|exclude|skip|omit|no) /.test(phrase)
  if(prefix ? /^\s*(?:,|\/|&|\band\b|\bor\b)/.test(scope.slice(offset+phrase.length))
            : /(?:,|\/|&|와|과|하고|및|또는)\s*$/.test(scope.slice(0,offset)))ambiguousList=true
  for(const term of phrase.match(new RegExp(token,'g'))??[]){
   const label=labels.find(x=>x.rx.test(term))
   if(label){record(label.id,term);excluded.add(label.id)}
  }
  return ' '
 })
 return {excluded,q:query.trim(),ambiguousList}
}

const groups={
 inventory:['documents','automation'],
 store:['design','development','automation','documents'],
 site:['design','development','automation'],
 pitch:['documents'],
 report:['documents'],
 meeting:['meetings'],
 agent:['development','automation']
}

// A combined plan is a template, not an observed user goal. An account
// category must cover both skills in their remaining workflow roles.
export function evidenceScope(id){
 if(typeof id!=='string')return null
 if(Object.hasOwn(groups,id))return {key:id,tasks:groups[id],accepts:(task,_names)=>groups[id].includes(task)}
 const match=/^(joint-([a-z]+)-([a-z]+))(?:-([a-f]{1,3}))?$/.exec(id)
 if(!match||match[2]===match[3])return null
 const parts=match.slice(2,4).map(k=>goals.find(g=>g[0]===k))
 if(!parts[0]||!parts[1])return null
 const tasks=[...new Set(parts.flatMap(p=>groups[p[0]]))]
 const skip=match[4]||''
 const accepts=(task,names)=>Array.isArray(names)&&names.every(name=>parts.some((p,n)=>
  groups[p[0]].includes(task)&&p[4].some((key,i)=>roles[key][0]===name&&!skip.includes('abcdef'[3*n+i]))))
 return {key:match[1],tasks,accepts}
}

// Compose exactly two named workflows. The link carries only known workflow IDs.
export function resolveWorkflow(id,list,en=false){
 if(typeof id!=="string")return null
 const presets=definitions(list,en)
 const single=presets.find(x=>x.id===id)
 if(single)return single
 const pair=/^joint-([a-z]+)-([a-z]+)(?:-([a-f]{1,3}))?$/.exec(id)
 if(!pair||pair[1]===pair[2])return null
 const parts=pair.slice(1,3).map(k=>presets.find(x=>x.id===k))
 if(!parts[0]||!parts[1])return null
 const items=[]
 const skip=pair[3]||''
 if(skip!==[...new Set(skip)].sort().join(''))return null
 const omitted=new Set()
 for(const [n,part] of parts.entries())for(const [i,item] of part.items.entries()){
  if(skip.includes('abcdef'[n*3+i])){
   if(omitted.has(item.name))return null
   omitted.add(item.name)
   if(!parts[1-n].items.some(other=>other.name===item.name&&other.step!==item.step))return null
   continue
  }
  const optional=part.id==='inventory'&&i>0
  const same=items.find(x=>x.name===item.name)
  if(!same)items.push({...item,optional})
  else{
   same.optional=same.optional&&optional
   if(same.step!==item.step){
    same.step+=' + '+item.step
    same.instruction+=' '+item.instruction
   }
  }
 }
 items.sort((a,b)=>Number(a.optional)-Number(b.optional))
 return {id,title:parts.map(x=>x.title).join(' + '),limit:parts.map(x=>x.limit).join(' '),items}
}
// An omitted deliverable can share a skill with work that is still needed.
// Encode only its fixed position in the pair, never the original wording.
function remainingRoles(joint,omissions,excluded){
 const ids=joint.split('-').slice(1)
 const steps=ids.flatMap(id=>goals.find(g=>g[0]===id)[4].map(k=>roles[k]))
 const skip=[]
 for(const [name,phrases] of omissions){
  const same=steps.filter(r=>r[0]===name)
  if(same.length!==2||same[0]===same[1])continue
  const matches=phrases.map(phrase=>{
   const text=phrase.replaceAll(' ','')
   return same.find(r=>[r[1],r[2].toLowerCase()].some(label=>text.includes(label.replaceAll(' ',''))))
  })
  if(!matches[0]||!matches.every(r=>r===matches[0]))continue
  excluded.delete(name)
  skip.push('abcdef'[steps.indexOf(matches[0])])
 }
 return skip.length?joint+'-'+skip.sort().join(''):joint
}
function joinedGoal(q){
 if(/또는|아니면|말고|빼고|하지 ?마|필요 ?없|대신|제외|없이|\b(?:or|instead|not|without|skip|exclude|except|no)\b/.test(q))return null
 const matches=goals.filter(r=>r[3].test(q))
 if(matches.length!==2)return null
 const clauses=q.split(/그리고|이어서|그다음|다음으로|하고|만들고|열고|및|[+&]|[와과](?=\s)|\b(?:and|then|also|plus)\b/)
 const order=[]
 for(const clause of clauses){
  const hits=matches.filter(r=>r[3].test(clause))
  if(hits.length>1)return null
  if(hits.length&&!order.includes(hits[0][0]))order.push(hits[0][0])
 }
 return order.length===2?'joint-'+order.join('-'):null
}
export function planGoal(input,list,match,en=false,broad=true){
 const text=context(input)
 const scope=text.split(/말고|대신|아니라/).pop().trim()
 const omissions=new Map()
 const {q,excluded}=constraints(scope,(id,phrase)=>{
  if(!omissions.has(id))omissions.set(id,[])
  omissions.get(id).push(phrase)
 })
 if((!q&&!excluded.size)||/번역|맞춤법|단어 뜻|쇼핑몰에서.{0,10}(?:구매|환불|사고|사려)|\b(?:translate|spelling|definition|buy from)\b/.test(q))return null
 const rule=goals.find(r=>r[3].test(q))||goals.find(r=>scope!==text&&r[3].test(constraints(text).q)&&!new RegExp('(?:재고|쇼핑몰|회의|홈페이지)\\s*(?:말고|대신)').test(text))
 const primary=rule?.[0]||'custom'
 const seen=new Set(Object.entries(cues).filter(([,rx])=>rx.test(q)).map(([n])=>n))
 const hits=match(q,{broad})
 for(const h of hits)if(h.kind==='keyword'||!rule)seen.add(h.name)
 for(const part of q.split(/[,;。]|그리고|다음으로|이어서|그다음|\b(?:then|and)\b/).slice(0,10)){
  if(part!==q&&part.trim())for(const h of match(part,{broad}))if(h.kind==='keyword')seen.add(h.name)
 }
 const narrow=/(?:(?<![했됐냈났있없하]지)만(?:\s|$|해|하|정리|필요|원해)|만으로|only\b)/.test(q.replace(/나머지만|\bonly (?:(?:need|want|show me) )?(?:the )?remaining (?:steps|tasks)\b/g,' '))
 const launch=/시작|창업|오픈|런칭|출시|구축|전반|패키지|launch|start|set up/.test(q)
 const blocked=/세금|세무|사업자\s*등록|광고\s*집행|결제\s*연동|상표권|payment integration|run ads|tax filing/.test(q)
 const joint=rule&&!blocked&&!narrow&&joinedGoal(q)
 const id=joint?remainingRoles(joint,omissions,excluded):primary
 const preset=resolveWorkflow(id,list,en)
 const items=[]
 const add=(x,optional=false)=>{if(!excluded.has(x.name)&&!items.some(y=>y.name===x.name))items.push({...x,optional})}
 if(preset){
  for(const [i,x] of preset.items.entries()){
   if(joint)add(x,x.optional&&!seen.has(x.name))
   else if(seen.has(x.name)||(id==='inventory'&&i===0&&narrow&&!seen.size&&!blocked&&/재\s*고|수불|입출고|inventory/.test(q)))add(x)
   else if(!blocked&&!narrow&&(!seen.size||launch||(id==='inventory'&&i===0)))add(x,id==='inventory'&&i>0)
  }
 }
 for(const name of seen){
  const entry=list.find(x=>x.name===name)
  if(!entry)continue
  const purpose=entry.purpose.split(' · ')[en?1:0]
  const generic=Object.entries(roles).find(([key,r])=>!['stock','product','checkout','invoice','inventory','order'].includes(key)&&r[0]===name)?.[1]
  const instruction=generic?generic[en?4:3]:name==='pdf'?(en?'Extract the relevant PDF sections and verify against the original.':'PDF에서 필요한 내용을 추출해 원본과 대조하세요.'):(en?'Review the first failing GitHub Actions step.':'GitHub Actions에서 첫 실패 단계의 로그를 확인하세요.')
  add({name,source:entry.url,step:purpose,instruction})
 }
 if(!excluded.size&&!rule&&items.length<2&&(!items.length||hits.some(h=>h.name===items[0].name)))return null
 return {id,title:preset?.title||(en?'Your workflow':'요청한 업무 조합'),items:items.slice(0,6),limit:preset?.limit||'',unsupported:blocked}
}
