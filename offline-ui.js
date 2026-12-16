const el=id=>document.getElementById(id)
const goal=el('goal'),out=el('out')
let en=false
const t=(ko,english)=>en?english:ko
function add(parent,tag,text){
 const node=document.createElement(tag)
 if(text)node.textContent=text
 parent.append(node)
 return node
}
function run(){
 out.replaceChildren()
 el('prompt').hidden=true
 el('prompt').value=''
 el('status').textContent=''
 el('copy').hidden=true
 if(!goal.value.trim())return
 const plan=recommendPlan(goal.value,en)
 const rows=[...plan.items,...(plan.manualReferences||[]).map(r=>({name:r.name,source:r.url,step:t(r.ko,r.en),instruction:t(r.warningKo,r.warningEn),reference:true}))]
 if(!rows.length){add(out,'p',t('일치하는 스킬이 없습니다. 업무 예시를 선택해 보세요.','No match. Try an example.'));return}
 add(out,'h2',plan.title||t('검토할 후보','For review'))
 const selected=[]
 function update(){
  el('status').textContent=''
  el('prompt').hidden=true
  const active=selected.filter(x=>x.box.checked)
  el('copy').hidden=!active.length
  el('copy').textContent=t('채팅 요청 복사','Copy chat prompt')+' ('+active.length+')'
  el('prompt').value=active.length?[plan.title,...active.map(x=>x.line),plan.limit,t('먼저 사용 가능한 도구를 확인하고 추가 설치나 외부 링크 열기 전 승인을 받으세요. 참고 자료는 실행하지 마세요.','Check available tools first. Ask before installing anything or opening links. Do not run references.')].filter(Boolean).join('\n'):''
 }
 for(const x of rows){
  const card=add(out,'article'),top=add(card,'div')
  top.className='row'
  const label=add(top,'label'),box=add(label,'input')
  box.type='checkbox'
  box.checked=!x.reference&&!x.optional
  box.onchange=update
  const suffix=x.reference?t(' · 참고용',' · Reference'):x.optional?t(' · 선택',' · Optional'):''
  add(label,'strong',' '+(x.step||x.name)+suffix)
  const link=add(top,'a',x.name+' ↗')
  link.href=x.source
  link.rel='noreferrer noopener'
  link.target='_blank'
  if(x.instruction)add(card,'p',x.instruction)
  selected.push({box,line:[x.name+suffix,x.step,x.instruction,x.source].filter(Boolean).join(' — ')})
 }
 if(plan.limit)add(out,'small',plan.limit)
 update()
}
function render(){
 document.documentElement.lang=en?'en':'ko'
 el('lang').textContent=t('English','한국어')
 el('heading').textContent=t('어떤 일을 하시나요?','What are you working on?')
 goal.placeholder=t('예시  쇼핑몰 시작과 재고 관리','Try starting an online store and managing inventory')
 el('notice').textContent=t('이 기기에서만 검색합니다. 선택한 단계만 복사됩니다. 원본 링크를 열면 인터넷에 연결됩니다.','Search runs on this device. Only checked steps are copied. Opening source links requires internet access.')
 const examples=el('examples')
 examples.replaceChildren()
 for(const q of (en?['Start an online store','Manage inventory','Sales report','Meeting agenda']:['쇼핑몰 시작','재고 관리','매출 보고서','회의 안건'])){
  add(examples,'button',q).onclick=()=>{goal.value=q;run()}
 }
 add(examples,'button',t('지우기','Clear')).onclick=()=>{goal.value='';run();goal.focus()}
 run()
}
goal.oninput=run
el('lang').onclick=()=>{en=!en;render()}
el('copy').onclick=async()=>{
 const prompt=el('prompt')
 try{await navigator.clipboard.writeText(prompt.value);el('status').textContent=t('복사했습니다.','Copied.')}
 catch{prompt.hidden=false;prompt.focus();prompt.select();el('status').textContent=t('선택한 내용을 직접 복사하세요.','Copy the selected text manually.')}
}
render()
