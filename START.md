# Skill Relay 0.5.9

## 빠른 시작

Node.js 20 이상에서 새 폴더에 압축을 풀고 그 폴더에서 실행하세요. 기존 설치를 덮어쓰기 전에 변경 내용을 확인하세요. 별도 패키지를 설치하지 않아도 됩니다.

```sh
node scripts/plan.mjs "쇼핑몰 시작"
node scripts/plan.mjs "결제 버튼 문구와 기능 테스트"
node scripts/plan.mjs "재고 관리 PDF와 발주서 제외"
node scripts/plan.mjs "대화 인수인계"
```

위 명령은 오프라인으로 실행됩니다. 결제 문구 작성 자료는 직접 검토할 수 있는 링크로 표시하고, 기능 테스트에는 webapp-testing을 추천합니다. 공개 스킬 12종을 조합하며 별도 검토한 직접 호출 자료도 검색할 수 있습니다. ‘계획 검토 질문’을 검색하면 하위 에이전트를 사용하는 자료를 안내합니다. 링크된 외부 스킬은 ZIP에 포함되지 않습니다. 추천 목록에서 목적과 원본을 확인한 후 필요한 스킬을 직접 선택하세요.

## 에이전트 연결

프로젝트 루트가 아닌 압축 해제 폴더에서 아래 명령으로 복사할 위치만 확인합니다. codex 대신 claude 또는 copilot도 지원합니다.

```sh
node preview.mjs codex "<project-directory>"
```

대상이 비어 있으면 그 위치에 SKILL.md, LICENSE와 scripts 폴더 전체를 복사하세요. 설정이 가능한 에이전트에서 “Skill Relay로 쇼핑몰 시작에 필요한 스킬을 골라줘”라고 요청하세요. 첫 추천에서 공유 설정을 선택할 수 있습니다. 다시 보려면 “Skill Relay 공유 설정”을 요청하세요. 기본값은 꺼짐이며 답변하지 않아도 추천을 받을 수 있습니다. [공유와 철회](CHAT.md) · [로컬 진단](AUDIT.md)

0.4.2에서 공유에 동의한 사용자는 새 범위를 직접 승인하기 전까지 이 버전에서 통계를 보내지 않습니다. 같은 기기의 같은 OS 사용자와 에이전트에서는 설정을 공유합니다. 공용 계정은 오프라인 명령을 사용하세요. 철회하려면 설정 파일을 지우기 전에 같은 기기와 에이전트에서 “Skill Relay 공유 철회”를 요청하세요.

## Quick start

Extract to a fresh folder. Use Node.js 20 or later. Run the offline planner there.

```sh
node scripts/plan.mjs --en "start an online store"
node scripts/plan.mjs --en "inventory without PDFs and purchase orders"
node scripts/plan.mjs --en "agent handoff"
```

For agent integration, preview the destination with the command above. Choose codex, claude or copilot. If the destination is available, copy SKILL.md, LICENSE and the complete scripts folder into it. Ask a compatible agent to use Skill Relay to plan an online store. The archive links to third-party skills. It never installs them.

Sharing is optional. Ask for “Skill Relay sharing settings” to reopen the first-run choices. Prior 0.4.2 consent does not enable expanded reports. See [chat preferences and withdrawal](CHAT.md) before opting in. Only supported agent workflows can report observed use. The standalone planner never sends your queries. For aggregate pair suggestions, explicitly request public data with `node scripts/connect.mjs package --en "start an online store"`. See [local audit](AUDIT.md) to compare costs and overlaps.

## 선택 사항 · Optional online suggestions

오프라인에서 `node scripts/plan.mjs "매출 보고서를 쉬운 영어로 작성"`을 실행하면 쉬운 영어 작성 자료를 확인할 수 있습니다. 온라인 추천을 원하면 `node scripts/connect.mjs package "매출 보고서"`를 사용하세요. 공개 집계만 가져오며 검색어와 사용 기록을 보내지 않습니다. 근거가 부족하면 로컬 계획을 유지합니다.

Try `node scripts/plan.mjs --en "sales report in plain English"` offline. To check public evidence, run `node scripts/connect.mjs package --en "sales report"`. Queries stay local. Optional references are links for review. Nothing is installed automatically.

## 검토 링크 · Review links

```sh
node scripts/plan.mjs --link "쇼핑몰 시작 디자인 제외"
node scripts/plan.mjs --en --link "start an online store without design"
```

상품 관리표와 구매 흐름 검사만 남습니다. reviewUrl은 기기에서 생성됩니다. 링크를 받은 사람은 업무 종류와 선택한 스킬을 볼 수 있습니다. 입력 문장과 참고 자료는 포함되지 않습니다. 링크를 열면 웹사이트에 접속합니다.

Keep the product catalog and checkout tests. The command generates reviewUrl offline. Anyone with the link can see the task category and catalog steps. Your wording and optional reading are omitted. Opening the link visits the website.

## 이어서 하기 · Resume a workflow

```sh
node scripts/plan.mjs "쇼핑몰 시작 디자인은 이미 끝냈어"
node scripts/connect.mjs check-plan "<skills-directory>" --en "start an online store without design"
node scripts/plan.mjs --en "test-driven development"
```

완료한 단계를 알려주세요. <skills-directory>를 비교할 스킬 폴더 경로로 바꾸세요. 로컬 목록 일치는 실행 가능 여부를 보장하지 않습니다. 위 명령은 목록을 전송하거나 참고 자료를 설치하지 않습니다.

Describe the steps you finished. Replace <skills-directory> with the skills folder you choose. A local match does not verify that a skill works. These commands keep the list local and leave the suggested reading uninstalled.

## 두 업무를 함께 계획하기 · Combine two workflows

```sh
node scripts/plan.mjs --link "쇼핑몰 시작과 재고 관리"
node scripts/plan.mjs --en --link "launch an online store and manage inventory without product catalog"
```

일곱 가지 기본 업무 중 두 가지를 연결하세요. 쇼핑몰과 재고 관리는 엑셀 한 단계에 상품 관리표와 재고 수불표를 함께 표시합니다. 상품 관리표를 이미 만들었다면 수불표만 남길 수 있습니다. 엑셀 작업을 모두 빼려면 “엑셀 제외”라고 입력하세요.

Join two of the seven workflows with “and”. Shared skills appear once with both instructions. The English example keeps the inventory ledger. Say “without Excel” to omit both spreadsheet tasks. A review link reveals the selected goals and steps to anyone you share it with.

## 도구별 공유 설정 · Per-agent choices

채팅 도우미가 지원하는 11개 도구와 철회 절차는 [CHAT.md](CHAT.md)에 있습니다. 공유는 기본적으로 꺼져 있습니다. 같은 폴더를 읽는 에이전트도 각자 설정합니다. 실제 앱에서 채팅 연결이 확인되지 않으면 오프라인 추천을 사용하세요. ZIP 압축을 푸는 것만으로 채팅이 연결되지는 않습니다.

See [CHAT.md](CHAT.md) for the eleven host IDs and how to withdraw. Each host has a separate choice. Sharing starts off. Extracting the archive does not connect an agent. Use offline planning if your host cannot be identified.

## 선택형 온라인 비교 · Optional online comparison

```sh
node scripts/connect.mjs package "쇼핑몰 시작과 재고 관리"
node scripts/connect.mjs package --en "sales report and meeting workflow"
```

공개 패키지 전체를 한 번 조회하고 기기에서 비교합니다. 검색 문장을 전송하거나 공유 설정을 변경하지 않습니다. 두 스킬에 관한 근거가 부족하면 기본 추천을 유지합니다.

These commands fetch public package data and compare it locally. They keep the query on your device and do not change your sharing choices. A pair of skills used together does not imply use of the entire workflow.
