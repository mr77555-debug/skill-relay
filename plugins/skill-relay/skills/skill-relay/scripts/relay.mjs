import { catalog } from './verify.mjs'
import { pathToFileURL } from 'node:url'

function matchesActions(tag, q) {
  const failure = /(?:깃허브|\bgithub)\s*(?:액션|actions)(?:에서|이|의)?\s*(?:자꾸\s*)?(?:(?:워크플로우?|빌드|테스트|배포|실행)(?:가|이)?\s*)?(?:실패|오류|에러|깨졌)/u
  const documentTask = /번역|맞춤법|(?:pdf|엑셀|표)로\s*(?:변환|만들)/u
  if (documentTask.test(q) && !/고쳐|해결해|분석해|디버깅해/u.test(q)) return false
  if (tag === '빌드실패') return /빌드\s*실패/u.test(q)
  return failure.test(q) || /\bgithub[ -]+actions\b/.test(q)
}

function matches(tag, q, compact, words) {
  if (tag === '워드') return /(?:^|[^가-힣]|마이크로소프트)워드/u.test(q)
  if (tag === '발표') return /발표(?:준비|용|자료|화면|슬라이드|문서|덱|대본|연습)/u.test(compact)
  if (tag === '전사') return /(?:오디오|음성|녹음|영상|동영상|통화|인터뷰|소리).{0,12}전사|전사(?:해|하|작업|요청|해주세요)/.test(compact)
  if (tag === 'actions' || tag === '빌드실패') return matchesActions(tag, q)
  if (tag === 'meeting') return /\bmeeting (prep|brief|agenda)\b|\bprepare (?:for )?(?:a |the )?meeting\b/.test(q)
  if (tag === 'landing') return /\blanding[ -]pages?\b/.test(q)
  if (tag === 'browser') return /\bbrowser automation\b|\bautomate (?:the )?browser\b/.test(q)
  if (tag === 'word') return /\b(?:microsoft|ms) word\b|\bword (?:document|file)s?\b/.test(q)
  if (tag === 'create-skill') return /\b(?:create|build|write|make)[ -]+(?:(?:an?|new|agent)[ -]+)*skills?\b/.test(q)
  if (tag === 'skill-creator') return /\bskill[ -]creator\b/.test(q)
  return /^[a-z0-9]+$/.test(tag) ? words.has(tag) : compact.includes(tag)
}
const related = {
  "xlsx": [
    "구글 시트",
    "google sheets",
    "표 정리",
    "주문 데이터",
    "tabular data",
    "workbook",
    "엑샐",
    "excel sheet"
  ],
  "pdf": [
    "스캔 문서",
    "문서 병합",
    "scanned document",
    "merge documents"
  ],
  "docx": [
    "보고서 작성",
    "문서 초안",
    "write a report"
  ],
  "pptx": [
    "presentation slides",
    "make slides",
    "create slides",
    "피치덱",
    "강의 자료",
    "slide deck",
    "pitch deck"
  ],
  "skill-creator": [
    "스킬 설계",
    "스킬 작성",
    "스킬 개발",
    "author a skill"
  ],
  "frontend-design": [
    "화면 설계",
    "홈페이지 디자인",
    "web design",
    "design a website"
  ],
  "mcp-builder": [
    "도구 서버",
    "model context protocol"
  ],
  "webapp-testing": [
    "웹앱 검증",
    "화면 테스트",
    "test a website",
    "test a web app"
  ],
  "gh-fix-ci": [
    "파이프라인 실패",
    "pipeline failed",
    "failing checks"
  ],
  "transcribe": [
    "자동 자막 생성",
    "녹음 파일",
    "받아쓰기",
    "audio to text",
    "speech to text"
  ],
  "notion-meeting-intelligence": [
    "회의 안건",
    "회의 자료",
    "meeting notes"
  ],
  "playwright": [
    "웹 자동화",
    "버튼 클릭 자동화",
    "automate a website"
  ]
}
function webDesignPhrase(q) {
  if (/번역|맞춤법|채용|연봉|면접|디자인\s*(?:이\s*아닌|말고)|\b(?:translat\w*|salary|hiring|interview|instead of)\b/u.test(q)) return
  const phrase = /웹\s*(?:ui|유아이|인터페이스)(?:를|을)?\s*디자인(?![어너])|\b(?:web[ -]+(?:ui|interface)[ -]+design|design (?:a |the )?web[ -]+(?:ui|interface))\b/u
  return q.match(phrase)?.[0]
}
export function match(query, {broad=false}={}) {
  const q = query.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim()
  const words = new Set(q.split(/[^a-z0-9]+/))
  const compact = q.replaceAll(' ', '')
  return catalog.map(s => {
    const hits=s.tags.filter(t=>matches(t,q,compact,words))
    if (s.name==='frontend-design') {
      const phrase=webDesignPhrase(q)
      if (phrase) hits.push(phrase)
    }
    if (s.name==='pptx' && compact.includes('파워포인트')) hits.push('파워포인트')
    if (s.name==='docx' && /\bword processing\b/.test(q)) hits.push('word processing')
    if (s.name==='transcribe') {
      const phrase=compact.match(/(?:오디오|녹음|음성)(?:파일)?(?:을|를)?(?:텍스트|글자|문자)로/u)
      if (phrase) hits.push(phrase[0])
    }
    if (hits.length) return {...s,hits,kind:'keyword'}
    const phrases=broad ? related[s.name].filter(t=>/[a-z]/.test(t)
      ? (' '+q.replace(/[^a-z0-9]+/g,' ')+' ').includes(' '+t+' ')
      : compact.includes(t.replaceAll(' ',''))) : []
    return {...s,hits:phrases,kind:'related'}
  })
    .filter(s=>s.hits.length).sort((a,b)=>Number(a.kind==='related')-Number(b.kind==='related')||b.hits.length-a.hits.length).slice(0,3)
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const args=process.argv.slice(2)
  const broad=args[0]==='--broad'
  const found = match(args.slice(broad?1:0).join(' '),{broad})
  if (!found.length) console.log('No local match · 일치하는 후보가 없습니다.')
  for (const s of found) console.log((s.kind==='related'?'[Related · 연관 후보 · 확인 필요] ':'[Keyword · 키워드 일치] ')+s.name+' · '+s.purpose+' ['+s.hits.join(', ')+']\n'+s.url+'\nSHA-256 '+s.sha256)
}
