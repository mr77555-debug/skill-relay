# Skill Relay

Describe your goal and get a short list of GitHub skills for Codex, Claude Code or GitHub Copilot. Search locally in Korean or English, compare overlaps and keep only the steps you need.

하려는 업무를 설명하면 관련 GitHub 스킬과 작업 순서를 추천합니다. 설치된 스킬의 기능 중복과 비용도 기기에서 확인할 수 있습니다.

**[Download offline HTML · 설치 없이 HTML 한 파일로 사용](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/offline)** · [SHA-256](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/offline?verify=1) · [Source](skill-relay.html)

Open the saved file in a browser. Pick a task, uncheck unnecessary steps and copy the remaining instructions into your agent. No Node.js or account needed. HTML requests are counted separately. Search runs locally. Opening a source link visits GitHub.

저장한 HTML을 브라우저로 열고 업무를 입력하세요. 불필요한 단계를 해제하고 채팅 요청을 복사할 수 있습니다. HTML 요청 수는 별도 집계합니다. 검색은 기기 안에서 처리하며 원본 링크를 열면 GitHub에 연결됩니다.

<details>
<summary>Verify or rebuild the offline file · 오프라인 파일 검증과 재생성</summary>

SHA-256 · `72a3d62185c1c1cc19cce7eb412edfc9ce9d4d7e4b13bfd4b43d539b725d7c0a`

Run from this repository with Node.js 20+. The build writes `skill-relay.html` in the repository root. It uses the local catalog and planner. No online rankings, chat reporting or automatic installs.

```sh
node build-offline.mjs
node offline-test.mjs
```

</details>

**[Download ZIP · v0.5.9 받기](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9&src=readme)** · [SHA-256](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9&verify=1) · [Try in browser · 바로 체험](https://skill-relay-online-v03.kisikisi89.chatgpt.site/) · [한국어 안내](#한국어-안내)

[Offline candidate search · 공개 후보 오프라인 검색](#offline-candidate-search) · [Latest ZIP · 항상 최신판](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?src=readme) · [Check current version and hash · 최신 버전과 해시 확인](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?verify=1)

[Installer ZIP · 설치 도구 포함](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9-install&src=readme) · [Install from ZIP · ZIP 설치](#install-from-zip) · [Agent setup · 설치 방법](#agent-setup) · [Codex](#codex-plugin) · [Claude Code](#claude-code-plugin) · [GitHub Copilot CLI](#github-copilot-cli-plugin) · [Skills CLI](#skills-cli) · [Local audit · 스킬 진단](AUDIT.md)

[Cursor, Gemini CLI, OpenCode, Windsurf + 4 more](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/install#project-agents) · [도구별 설치 명령과 경로 확인](https://skill-relay-online-v03.kisikisi89.chatgpt.site/install#project-agents)

Extract the ZIP and run either example with Node.js 20+. No npm install or account required. ZIP requests are counted. Chat sharing is off by default.

압축을 풀고 해당 폴더에서 아래 예제 중 하나를 실행하세요. ZIP 요청은 집계하며 채팅 통계는 동의한 경우에만 공유합니다.

```sh
node scripts/plan.mjs --en "start an online store"
node scripts/plan.mjs "쇼핑몰 시작"
```

| Step · 단계 | Suggested skill · 추천 스킬 |
| --- | --- |
| Product catalog · 상품 관리표 | `xlsx` |
| Product page · 상품 상세페이지 | `frontend-design` |
| Checkout tests · 구매 흐름 검사 | `webapp-testing` |

[Review this plan](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/store) · [쇼핑몰 예시 보기](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/store). The ZIP includes the planner and links to the original skills. 추천된 스킬은 자동 설치되지 않습니다.

**Already have a product page?** On the [website](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en) or in v0.5.6, try `start an online store without product page`. You get the product catalog and checkout tests. The planner understands the displayed step names in all seven workflows.

**상세페이지가 이미 있다면** [웹](https://skill-relay-online-v03.kisikisi89.chatgpt.site/) 또는 v0.5.6에서 `쇼핑몰 시작 디자인 제외`를 입력하세요. 상품 관리표와 구매 흐름 검사만 남습니다. v0.5.5 ZIP에서는 `쇼핑몰 시작 상세페이지 제외`를 사용하세요.

**Already have some skills?** [Check one workflow locally](AUDIT.md) in v0.5.7, or mark available skills in the web planner. The v0.5.6 ZIP supports the separate inventory command.

이미 쓰고 있는 스킬이 있다면 웹에서 **이미 사용 가능한 스킬 확인**을 펼치세요. v0.5.7에서는 [업무별 확인 명령](AUDIT.md)으로 지정한 폴더와 대조할 수 있습니다.

## Compare workflows · 업무별 구성 비교

### Two goals in one plan · 두 업무를 한 번에

[Open a store and inventory plan](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=joint-store-inventory:xlsx,frontend-design,webapp-testing,pdf~,docx~) · [쇼핑몰과 재고 관리 예시 열기](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=joint-store-inventory:xlsx,frontend-design,webapp-testing,pdf~,docx~)

Try this on the web or with v0.5.8. The v0.5.7 ZIP handles one preset at a time. Connect two of the seven workflows with “and”. Shared skills appear once with both instructions. If the product catalog is finished, the inventory ledger still needs `xlsx`. To skip both, say “without Excel”.

웹이나 v0.5.8에서 두 업무를 함께 입력하세요. v0.5.7 ZIP은 한 번에 한 가지 기본 업무를 처리합니다. 쇼핑몰과 재고 관리를 함께 요청하면 상품 관리표와 수불표를 엑셀 한 단계로 묶습니다. 상품 관리표만 끝냈다면 수불표가 남습니다. 두 작업 모두 빼려면 “엑셀 제외”라고 입력하세요.

```sh
node scripts/plan.mjs --link "쇼핑몰 시작과 재고 관리 상품 관리표는 이미 만들었어"
node scripts/plan.mjs --en --link "launch an online store and manage inventory without product catalog"
```

**Continue a task · 이어서 하기** (web and v0.5.7)

Try `start an online store. I already have a product page` to keep the catalog and checkout tests. To revisit an existing page, say `review my product page` in the same request. The planner recognizes common phrases and can miss context. Check the steps before use.

`쇼핑몰 시작. 디자인은 이미 끝냈어. 나머지만 알려줘`를 입력하면 상품 관리표와 구매 흐름 검사가 남습니다. `회의 운영. 녹음 파일은 없고 회의록만 필요해`를 입력하면 전사를 생략합니다. 지원하는 표현이 한정되어 있으니 결과를 확인하세요. v0.5.6 ZIP에서는 `쇼핑몰 시작 디자인 제외`처럼 제외할 단계를 직접 지정하세요.

Open a full example or edit a shorter plan in your browser. No installation required.
전체 예시와 일부 단계를 뺀 구성을 비교하세요. 웹에서 필요한 단계만 남긴 뒤 실행 요청을 복사할 수 있습니다.

| English | 한국어 |
| --- | --- |
| [Launch an online store](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/store) · [Skip design](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=store:xlsx,webapp-testing) | [쇼핑몰 시작](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/store) · [디자인 제외](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=store:xlsx,webapp-testing) |
| [Manage inventory](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/inventory) · [Skip PDFs](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=inventory:xlsx,docx~) | [재고 관리](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/inventory) · [PDF 제외](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=inventory:xlsx,docx~) |
| [Launch a website](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/site) · [Skip browser automation](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=site:frontend-design,webapp-testing) | [웹 서비스 출시](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/site) · [브라우저 자동화 제외](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=site:frontend-design,webapp-testing) |
| [Prepare a pitch](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/pitch) · [Skip slides](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=pitch:xlsx,docx) | [사업 계획과 투자 발표](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/pitch) · [발표 자료 제외](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=pitch:xlsx,docx) |
| [Analyze data](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/report) · [Data and slides only](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=report:xlsx,pptx) | [분석 보고서](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/report) · [데이터 분석과 발표만](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=report:xlsx,pptx) |
| [Plan a meeting](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/meeting) · [No recording](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=meeting:notion-meeting-intelligence,docx) | [회의 운영](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/meeting) · [녹음 전사 제외](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=meeting:notion-meeting-intelligence,docx) |
| [Build agent tools](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/agent) · [Skill only](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=agent:skill-creator) | [에이전트 도구 제작](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/agent) · [스킬 제작만](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=agent:skill-creator) |

**Create a review link locally · 검토 링크 만들기** (v0.5.6)

```sh
node scripts/plan.mjs --en --link "meeting workflow without transcription"
node scripts/plan.mjs --link "회의 운영 녹음 전사 없이"
```

The command prints a review URL without contacting the website. Anyone with the link can see the goal and steps. It leaves out your wording and optional reading. Check the link before sharing. ZIP v0.5.5 users can create links in the web planner.

링크는 기기에서 생성되며 자동으로 열리거나 전송되지 않습니다. 링크를 받은 사람에게 업무와 스킬 구성이 보입니다. 입력 문장과 참고 자료는 포함되지 않습니다. v0.5.5 ZIP 사용자는 웹에서 링크를 만들 수 있습니다.

<details>
<summary>Other versions and checksums · 버전별 안내와 검증값</summary>

[GitHub release file registry](releases.json) · From a checkout of main with Node.js 20+, run `node check-releases.mjs` to compare verified asset IDs, names, sizes and SHA-256 digests with public GitHub metadata. The command reads metadata only. Counts are cumulative across tracked files.

[GitHub 배포 파일 목록](releases.json) · main 저장소에서 `node check-releases.mjs`를 실행하면 ZIP을 내려받지 않고 GitHub 공개 정보와 대조합니다. 결과는 추적 파일의 누적 다운로드 수입니다. 설치 수와 사용자 수는 확인할 수 없습니다.

| Download · 다운로드 | Scope · 지원 범위 | SHA-256 |
| --- | --- | --- |
| [v0.5.9 Latest · 최신판](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9&src=readme) | Per-agent sharing and online workflow comparison · 도구별 동의와 복합 업무 온라인 비교 · [시작 안내 / Start](START.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9&verify=1) |
| [v0.5.8 Previous · 이전 버전](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.8&src=readme) | Combine two workflows and merge shared skills · 두 업무 동시 추천과 중복 스킬 통합 · [시작 안내 / Start](https://github.com/mr77555-debug/skill-relay/blob/v0.5.8/START.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.8&verify=1) |
| [v0.5.7 Previous · 이전 버전](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.7&src=readme) | Resume tasks, check local skills and explore TDD · 완료 단계 제외, 설치 목록 비교와 TDD 안내 · [시작 안내 / Start](https://github.com/mr77555-debug/skill-relay/blob/v0.5.7/START.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.7&verify=1) |
| [v0.5.6 Previous · 이전 버전](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.6&src=readme) | Exclude steps and create review links · 단계 제외와 검토 링크 생성 · [시작 안내 / Start](https://github.com/mr77555-debug/skill-relay/blob/v0.5.6/START.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.6&verify=1) |
| [v0.5.5 Previous · 이전 버전](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.5&src=readme) | Reviewed reading suggestions · 업무별 참고 자료 추천 및 쉬운 영어 작성 · [시작 안내 / Start](https://github.com/mr77555-debug/skill-relay/blob/v0.5.5/START.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.5&verify=1) |
| [v0.5.4 Previous · 이전 버전](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.4&src=readme) | Checkout copy and testing, bilingual starter · 결제 문구와 기능 테스트 구분 및 시작 예시 · [시작 안내 / Start](https://github.com/mr77555-debug/skill-relay/blob/v0.5.4/START.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.4&verify=1) |
| [v0.5.3 Previous · 이전 버전](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.3&src=readme) | One-time sharing notice and alternative skill pairs · 첫 채팅 공유 선택과 대체 조합 · [시작 안내 / Start](https://github.com/mr77555-debug/skill-relay/blob/v0.5.3/START.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.3&verify=1) |
| [v0.5.2 Previous · 이전 버전](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.2&src=readme) | Korean and English exclusions in goal plans · 추천 단계 제외 개선 · [시작 안내 / Start](https://github.com/mr77555-debug/skill-relay/blob/v0.5.2/START.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.2&verify=1) |
| [v0.5.1 Previous · 이전 버전](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.1&src=readme) | Goal packages, local audits, manual references and opt-in discovery · [시작 안내 / Start](https://github.com/mr77555-debug/skill-relay/blob/v0.5.1/START.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.1&verify=1) |
| [v0.4.2 Previous · 이전 버전](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.4.2&src=readme) | 12 catalog skills · 등록 12종 [Chat settings](https://github.com/mr77555-debug/skill-relay/blob/v0.4.2/CHAT.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.4.2&verify=1) |
| [v0.5.0 Preview · 미리보기](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.0&src=readme) | Adds opt-in discovery of public skills used in the active task · 미등록 공개 스킬 발견에 별도 동의 [Chat settings](CHAT.md) | [Verify](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.0&verify=1) |

Sharing is off by default. You can decline, customize or withdraw in chat. 기존 웹 공유 기록은 [웹에서 별도 관리](https://skill-relay-online-v03.kisikisi89.chatgpt.site/connect)합니다.

- v0.5.9 · 48,680 bytes · `73a1834d05235b75953df6383fa1039339566b063225fc5f68903a9adc54cf01`
- v0.5.8 · 46,543 bytes · `f6f593a4a57c9f7683a7fc1ed4627bf1fe0362a1115b0807b8dc3c7c9baad37f`
- v0.5.7 · 45,125 bytes · `0ac90b4bc12014e0114c656a2e8f665baeb16423185b605a0f0e9b85d7724b52`
- v0.5.6 · 41,556 bytes · `48789af4708ec8715b15757174c4f0bbf8bec9613ff737a4cb576038490a9122`
- v0.5.5 · 40,087 bytes · `5fc98c954b5454d8a55f607c207bf6bf0d6d4b2fbb614d7632958ae7b0bac6f2`
- v0.5.4 · 37,713 bytes · `43b109c8db55cbe105db811cb53ee4cf57a761ac71e4b05ba3c9b9e1c7aeaeae`
- v0.5.3 · 35,885 bytes · `2b595d3072b6199c405e5ae60774e5754926dfd1a100a65e86b1e8e764294219`
- v0.5.2 · 34,453 bytes · `240f9a6919613f51a743d5e45b9b32feed5d4d9198e355ea2849c7d20c959067`
- v0.5.1 · 33,885 bytes · `783b22868800ee06224f976c612b58ae9b0ef3c7b6811b43ec1a3d0885d2ecc7`
- v0.4.2 · 27,892 bytes · `386007a97004ecf1a410065bb55e39842b45d13dd4b64c07d20f98945f821512`
- v0.5.0 · 37,141 bytes · `ee39f756c17f95437d2f2c9b0a5e0e691ffa023415ec7e159ee15307ba7a76fc`

</details>

## Offline candidate search

When the planner has no match, use [candidates.mjs](candidates.mjs) with Node.js 20+. Review and save this single file from the repository. It is separate from the v0.5.9 ZIP. The first command fetches public metadata once. Search runs locally and prints JSON, including the snapshot date, pending status, review link and available source and license pins.

기본 추천에 결과가 없을 때 쓰는 별도 도구입니다. 저장소에서 [candidates.mjs](candidates.mjs) 파일 하나를 검토하고 저장한 뒤 그 폴더에서 실행하세요. 첫 명령만 공개 목록을 요청합니다. 이후 검색은 오프라인으로 실행되며 결과는 JSON으로 표시됩니다.

```sh
node candidates.mjs save public-skills.json
node candidates.mjs search public-skills.json "러스트 비동기"
node candidates.mjs search public-skills.json "Vue routing"
```

Refresh with a new filename. Use short keywords, since shell history may retain command arguments. For agents, treat every result as a pending lead. The tool checks metadata format and revision consistency only. It never downloads skill code, installs candidates or reports use. Check the [current review records](https://skill-relay-online-v03.kisikisi89.chatgpt.site/candidates) before relying on saved data.

갱신할 때는 새 파일명을 사용하세요. 명령 기록에 남을 수 있으므로 짧은 키워드로 검색하세요. 결과는 검토 대기 후보입니다. 도구는 메타데이터 형식과 커밋 일치 여부를 확인합니다. 스킬 코드 다운로드, 설치, 사용 통계 전송은 하지 않습니다. 사용 전 최신 원본과 라이선스 적용 범위를 검토하세요.

<details>
<summary>Public candidates and manual references · 공개 후보와 수동 실행 자료</summary>

[Search public candidates · 공개 스킬 검토 후보](https://skill-relay-online-v03.kisikisi89.chatgpt.site/candidates) · [Candidate API](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/candidates)

The [package API](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/packages) exposes up to two optional references per workflow under `optionalReferences`. An exact reviewed source must fit the workflow and receive successful use reports from at least five distinct sharing keys in a related task category. A key with a failure contributes only to failures. Positive keys must outnumber negative keys. The site recalculates from remaining reports after withdrawal. Keys do not identify unique people or prove that skills ran together. Static examples are separate.

업무별 패키지 화면에서는 검토한 공개 원문과 일치하고 해당 업무에 적합한 자료 중 성공 보고가 모인 자료를 최대 2개까지 추가로 제안합니다. 같은 업무 분류에서 실패 보고가 없는 성공 키가 5개 이상이고 실패 키보다 많아야 합니다. 선택은 기본 해제이며, 자료의 공개 여부와 실제 사용 보고를 구분합니다. 공유 철회 후에는 남은 기록으로 다시 계산합니다.

The v0.5.5 ZIP also recognizes the reviewed root-level `ux-writing` source when reporting confirmed use with consent. The v0.5.4 ZIP only recognizes sources in named subdirectories.

On the website and main branch, try **“Sales report in plain English”**. Alongside the three reporting steps, see [Simple English](https://github.com/aminblg/simpleenglish/blob/734fff77690391ec107790eb8faebf2af599d28d/skills/simple-english/SKILL.md) as a fifth optional reference. Only the basic writing guidance was reviewed. Extra scripts and agents are untested. [Try a fictional forecast](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/report).

웹과 main에서 **“매출 보고서를 쉬운 영어로 작성”**을 검색하면 보고서 작업 순서와 별도로 쉬운 영어 작성 자료가 표시됩니다. [가상 매출 예시](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/report)에서 예상과 실제 수치를 구분하는 방법을 확인하세요. v0.5.5 ZIP에서 이 자료의 링크를 제공합니다.

**Test-first development · 테스트 주도 개발** (web and v0.5.7)

Try `node scripts/plan.mjs --en "test-driven development"` for the [TDD guide](https://github.com/mattpocock/skills/blob/4cf254eb8ad1036500595515332f8b3030c25cce/skills/engineering/tdd/SKILL.md) ([MIT](https://github.com/mattpocock/skills/blob/4cf254eb8ad1036500595515332f8b3030c25cce/LICENSE)). For example, check that an empty cart shows a zero total before changing the implementation. The review covered the pinned guide only. Companion skills and files require separate review.

웹에서 `테스트 주도 개발`을 검색하면 검토한 자료를 볼 수 있습니다. `웹앱 테스트`는 브라우저에서 동작을 확인하는 별도 스킬입니다. 안내 자료는 자동 실행되지 않으며 v0.5.6 ZIP에는 TDD 링크가 없습니다.

The [manual reference API](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/references) lists six reviewed references outside the 12 ranked skills. The v0.5.5 ZIP includes five reference links. The [online store example](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/store) now includes an optional checkout copy example. Try `node scripts/plan.mjs --en "checkout error messages"` in v0.5.5. Review the source before use. Additional templates and Figma access are outside the review.

웹과 v0.5.5에서 ‘쇼핑몰 결제 오류 문구’ 또는 ‘빈 장바구니 안내 문구’를 검색하면 UX 문구 작성 자료를 확인할 수 있습니다. [쇼핑몰 예시](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/store)에서 선택 자료를 펼쳐 보세요. v0.5.3 ZIP에는 이 자료가 포함되지 않습니다.

The v0.5.3 planner links to three references. Try `node scripts/plan.mjs "stress-test my plan"` for a planning interview that asks subagents to check facts using files or tools. Review permissions before invoking it. To reproduce the release ZIP, build from the v0.5.3 tag.

웹과 v0.5.3에서 ‘계획 검토 질문’을 검색하면 계획의 허점을 점검할 수 있는 자료가 나옵니다. 하위 에이전트가 파일이나 도구에 접근할 수 있으므로 실행 전 권한을 확인하세요. v0.5.2 ZIP에는 ‘대화 인수인계’와 ‘요구사항 질문지’만 포함됩니다. 세 자료 모두 원본 문서와 저장소 라이선스를 검토했으며 실행 환경별 테스트는 하지 않았습니다. 검색으로 파일이 생성되거나 사용 기록이 전송되지 않습니다.

Search public project lockfiles by skill or repository. Where available, check the pinned SKILL.md and repository license documents with individual SHA-256 checksums. Candidates await review and are excluded from automatic recommendations. Category labels are inferred from names.

공개 프로젝트에서 발견한 후보를 검색하고 원본과 라이선스 문서를 비교할 수 있습니다. 해시는 표시된 파일에만 적용됩니다. 개별 스킬의 사용 조건과 실행 안전성은 추가 검토가 필요합니다.

</details>

## Goal packages · 목표를 스킬 조합으로

In v0.5.5, compare a local plan with public usage evidence. The optional command fetches the full [package API](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/packages). Your query stays local. It does not submit usage or change sharing preferences.

```sh
node scripts/connect.mjs package --en "start an online store"
node scripts/connect.mjs package "재고 관리 PDF 없이"
node scripts/connect.mjs package "매출 보고서"
```

The web app and GitHub main can suggest optional reading when at least five distinct sharing keys report success for a related task and successful keys outnumber failures. The reviewed revision and both content and license hashes must match the local catalog. Restricted requests skip these suggestions. Available in ZIP v0.5.5.

웹과 GitHub main은 관련 업무에서 성공을 보고한 공유 키가 5개 이상이고 실패보다 많을 때 검토한 참고 자료를 별도로 제안할 수 있습니다. 성공과 실패를 모두 보고한 키는 성공 수에서 뺍니다. 제외 조건이 있으면 추가 자료를 제안하지 않습니다. 자동 설치는 없으며 v0.5.5 ZIP에서도 사용할 수 있습니다.

웹과 v0.5.3에서는 1위 조합에 제외한 스킬이 있으면 남은 단계에서 다음 조합을 찾습니다. 웹 계정 5개 이상이 해당 업무에서 함께 사용한 조합을 우선합니다. 이 근거가 없으면 서로 다른 공유 키 5개 이상에서 함께 사용한 조합을 따로 표시합니다. 공유 키는 사용자 수를 뜻하지 않으며 원래 업무나 성공 여부는 알 수 없습니다. 자료가 부족하거나 연결이 끊기면 기존 로컬 계획을 유지합니다.

The web app and v0.5.3 CLI use `pairOptions.account` and `pairOptions.chat` to find the highest-ranked eligible pair after exclusions. Each list uses its own five-source threshold. Empty lists indicate insufficient evidence. A null source indicates unavailable data. The v0.5.2 ZIP still reads only the top pair per source.

The response keeps the local plan. Account evidence requires five accounts in a relevant task category. Chat evidence requires five distinct sharing keys and carries no task or success claim. Neither can restore an excluded skill. Use `node scripts/plan.mjs` for fully offline planning.

Describe the outcome in the current conversation and ask Skill Relay for a package. The agent can use the relevant task terms locally, or you can paste selected task descriptions in the [web planner](https://skill-relay-online-v03.kisikisi89.chatgpt.site/). Review the steps, remove optional skills and copy the plan. No chat upload is required.

    node scripts/plan.mjs "재고 관리"
    node scripts/plan.mjs --en "interview recording and PowerPoint"

재고 관리는 엑셀 수불표를 중심으로 필요한 경우에만 거래명세서와 발주서를 추가합니다. 쇼핑몰 창업, 웹 서비스, 회의, 보고서 등 다른 목표에도 사용할 수 있습니다. [패키지 템플릿 API](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/packages)

Skill discovery for Codex, Claude Code and GitHub Copilot. Describe a task in English or Korean to compare up to three candidates from 12 GitHub skills. See why each matched and inspect its source at a pinned commit.

**한국어 스킬 추천** · 업무를 입력하면 관련 스킬과 추천 근거, 원본 링크를 보여줍니다. 브라우저에서 먼저 확인하고 오프라인 검색이 필요하면 ZIP을 받으세요.

[Compare 12 skills across six workflows](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/guide) · [업무 6가지로 스킬 12종 비교하기](https://skill-relay-online-v03.kisikisi89.chatgpt.site/guide)

| Open shortlist | 추천 목록 열기 | Skills · 후보 |
| --- | --- | --- |
| [Fix GitHub Actions CI](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#gh-fix-ci) | [GitHub Actions 오류](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#gh-fix-ci) | `gh-fix-ci` |
| [Excel PDF](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#xlsx,pdf) | [엑셀 PDF](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#xlsx,pdf) | `xlsx`, `pdf` |
| [Meeting agenda](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#notion-meeting-intelligence) | [회의 안건](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#notion-meeting-intelligence) | `notion-meeting-intelligence` |
| [Browser automation](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#playwright) | [웹 자동화](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#playwright) | `playwright` |

<details>
<summary>7 more tasks · 업무 예시 7개 더 보기</summary>

| Open shortlist | 추천 목록 열기 | Skills · 후보 |
| --- | --- | --- |
| [MCP server](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#mcp-builder) | [MCP 서버](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#mcp-builder) | `mcp-builder` |
| [Transcribe](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#transcribe) | [녹음 전사](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#transcribe) | `transcribe` |
| [Frontend design](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#frontend-design) | [프론트엔드 디자인](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#frontend-design) | `frontend-design` |
| [PowerPoint](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#pptx) | [PPTX](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#pptx) | `pptx` |
| [Create a skill](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#skill-creator) | [스킬 만들기](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#skill-creator) | `skill-creator` |
| [Webapp testing](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#webapp-testing) | [웹앱 테스트](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#webapp-testing) | `webapp-testing` |
| [Word document](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#docx) | [워드 문서](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#docx) | `docx` |

</details>

**Share a workflow** · Try [a two-step store plan](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=store:xlsx,frontend-design) with checkout testing left out. Select **Copy plan link** to share up to six steps in order. It includes the workflow category, skill IDs and option flags. Recipients can switch languages and copy a prompt. Your original chat stays on your device.

**Add references** · [Preview a sales report with a plain English guide](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan2=report:xlsx,docx:simple-english~734fff77690391ec107790eb8faebf2af599d28d~ba835a288aedefa620ac15699f46e1b1afb04224b5416abecf6a1ba058c58777~10b2f9435643bae609e4c1a7690131b2aeb6941e9d867e934bc80619935a6f8f). Select a reference to include it in a plan link, JSON export or agent prompt. The link identifies the reviewed revision and file hashes. If the reference changes, request a new link. Opening the plan does not install any skills.

**참고 자료 추가** · [매출 보고서와 쉬운 영어 작성 자료](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan2=report:xlsx,docx:simple-english~734fff77690391ec107790eb8faebf2af599d28d~ba835a288aedefa620ac15699f46e1b1afb04224b5416abecf6a1ba058c58777~10b2f9435643bae609e4c1a7690131b2aeb6941e9d867e934bc80619935a6f8f)를 확인하세요. 선택한 자료는 패키지 링크, JSON 목록, 에이전트용 요청에 포함됩니다. 링크에는 검토한 버전과 파일 해시도 담깁니다. 검토 버전이 변경되면 새 링크를 요청하세요. 링크를 열어도 스킬은 설치되지 않습니다.

**패키지 공유** · [구매 흐름 검사를 뺀 쇼핑몰 예시](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=store:xlsx,frontend-design)를 열어 보세요. **패키지 링크 복사**를 누르면 업무 유형과 선택한 스킬의 순서, 선택 사항과 제한 표시를 공유합니다. 받는 사람은 언어를 바꾸거나 에이전트용 요청을 복사할 수 있습니다. 대화 원문은 링크에 포함되지 않습니다.

**Reopen a saved plan** · Save the [example JSON](examples/sales-report.json), then choose **Open a saved plan** on the [website](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en). The browser checks the file against the current catalog and shows it in the selected language. It rejects changed instructions and outdated sources. Files stay on your device. The limit is 64 KiB.

**저장한 패키지 열기** · [예시 JSON](examples/sales-report.json)을 저장한 다음 [한국어 화면](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko)에서 **저장한 패키지 열기**를 선택하세요. 영어로 저장한 목록도 한국어로 표시합니다. 파일은 브라우저에서만 확인하며, 지침이나 원본 링크가 현재 목록과 다르면 열지 않습니다.

Open a shortlist to review the original skills. The ZIP contains the Skill Relay search tool. To share your own results, [search for a task](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en) and select **Copy shortlist link**. The link includes only skill names.

추천 목록에서 각 스킬의 원본을 확인하세요. ZIP에는 Skill Relay 검색 도구가 들어 있습니다. [직접 검색](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko)한 뒤 **추천 목록 링크 복사**를 누르면 스킬 이름만 담긴 링크를 공유할 수 있습니다.

The browser demo includes related matches by default. Use `--broad` for the same search mode in the CLI. Ranking can change the order. Your task text stays on your device. The ZIP endpoint counts user-initiated requests by hour and link type. Requests without a recognized link label are also grouped by ZIP version. Installation and usage are never reported automatically by Skill Relay.

웹 체험은 연관 후보를 기본으로 포함합니다. 검색 문장은 기기에 남고 ZIP 요청은 시간대와 링크 종류별로 집계하며, 미분류 요청은 ZIP 버전별로도 구분합니다. 스킬 설치와 평가 제출은 사용자가 선택합니다.

## Agent guide · 에이전트용 공개 자료

[Read the guide](llms.txt) · [Live index](https://skill-relay-online-v03.kisikisi89.chatgpt.site/llms.txt) · [English examples](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages) · [한국어 업무 예시](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages)

For a task like launching an online store and managing inventory, fetch the public package list and inspect the combined workflow locally. Keep private messages out of URLs. Check candidate sources before recommending them and ask before installing anything.

쇼핑몰 개설과 재고 관리를 함께 요청하면 공개 패키지 목록의 복합 업무 항목에서 공통 단계를 확인할 수 있습니다. 대화 내용은 URL에 넣지 마세요. 검토 대기 후보의 출처를 먼저 확인하고 설치 전에는 사용자에게 물어보세요.

## Combined workflow API · 복합 업무 추천 API

Fetch [all workflow templates](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/packages) once. Choose the two goals locally. The same request works for every combination, so the agent can keep the conversation and selected goals on the device.

```js
const site = "https://skill-relay-online-v03.kisikisi89.chatgpt.site"
const response = await fetch(site + "/api/packages", {
  credentials: "omit", redirect: "error", signal: AbortSignal.timeout(5000)
})
if (!response.ok) throw Error("Package service unavailable")
const data = await response.json()
const key = "joint-store-inventory"
const plan = data.combined[key]
console.log(plan.steps, site + "/en" + plan.fragment)
```

- `ko` and `en` contain instructions and source links for seven workflows. Look up the IDs in `plan.goals` and keep each matching instruction for a shared skill.
- `combined` covers 42 ordered pairs. Each entry lists unique steps, optional flags and a review link fragment. A template does not establish that anyone used it.
- `pairOptions.account[key]` and `pairOptions.chat[key]` contain eligible pairs reported by at least five distinct accounts or sharing keys respectively. Account evidence includes a task category. Chat evidence has no task context. Empty arrays mean no eligible signals. A null source means data is unavailable. Check that both skills remain in the user's plan before suggesting a pair.

두 업무를 입력할 때 대화 원문이나 업무명을 서버로 보내지 마세요. 전체 목록을 한 번 조회한 후 기기에서 두 업무를 선택하세요. 42개는 일곱 가지 기본 업무를 순서에 따라 두 개씩 묶은 구성입니다. 사용 통계는 개별 스킬 두 개에만 해당하며, 전체 구성을 사용한 사람 수는 알 수 없습니다.

v0.5.9 supports the optional online comparison below. The v0.5.8 ZIP supports local combined plans. 온라인 조합 비교는 v0.5.9에서 실행하세요. v0.5.8 ZIP에서는 두 업무를 기기에서 조합할 수 있습니다.

```sh
node scripts/connect.mjs package "쇼핑몰 시작과 재고 관리"
node scripts/connect.mjs package --en "sales report and meeting workflow"
```

## Catalog API

[Read the public JSON catalog](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/catalog) without signing in. Fetch the list once and filter on your device. No prompt or API key is required. Use the offline CLI for task matching, related terms and setup checks.

[공개 목록](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/catalog)에서 용도, 키워드, 고정된 원본과 라이선스를 확인할 수 있습니다. 검색 문장은 보내지 말고 기기에서 목록을 필터링하세요. 문장 검색과 연관 추천은 위의 ZIP으로 사용할 수 있습니다.

```js
// Node.js 20+ (.mjs)
const res = await fetch("https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/catalog", {
  credentials: "omit", redirect: "error"
})
if (!res.ok) throw Error("Catalog unavailable")
const { schemaVersion, skills } = await res.json()
if (schemaVersion !== 1) throw Error("Unsupported catalog")
for (const s of skills.filter(s => s.keywords.includes("pdf"))) {
  console.log(s.name, s.purpose.en, s.purpose.ko, s.source, s.license)
}
```

`sha256` covers the pinned SKILL.md only. Review the full source and license before use. `popularityBonus` is an optional tie-breaker up to 0.01 from public skills.sh install counts. A missing or stale signal returns `null`. `researchAt` is Unix time in milliseconds or `null`. Popularity does not establish safety or task fit.

## Install from ZIP

**[Project installer ZIP · 프로젝트 설치용 ZIP](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9-install&src=readme)** · [Guide](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/install#project-zip) · [설치 안내](https://skill-relay-online-v03.kisikisi89.chatgpt.site/install#project-zip)

One download includes v0.5.9 and both helpers. Check the hash before extracting. In the extracted folder, use Node.js 20+, replace the project path and choose `codex`, `claude` or `copilot`. Preview first. Only the second command installs.

설치용 ZIP 하나에 v0.5.9와 두 도구가 들어 있습니다. 해시 확인 후 압축을 풀고 해당 폴더에서 실제 프로젝트 경로를 지정하세요. 첫 줄로 미리 보고 설치하려면 두 번째 줄을 실행하세요. ZIP 요청은 집계되며 설치는 오프라인입니다.

```sh
node install-project.mjs codex "<project>"
node install-project.mjs codex "<project>" --apply
```

Installer ZIP SHA-256 · 53,501 bytes
`5215d8344d6228a1531269ce21d73d9ac26a09148a06f8ec8260de392a677a1f`

[Installation details](INSTALL.md) · Rebuild from this revision with `python build-zip.py --installer`. The standard archive is unchanged.

### Already have the standard ZIP? · 기존 일반 ZIP을 받은 경우

**Codex · Claude Code · Copilot CLI** — Node.js 20+. Save [install-project.mjs](install-project.mjs) and [check-install.mjs](check-install.mjs) together in a separate trusted folder and review both. These helpers are separate from the v0.5.9 ZIP. Extract the [release ZIP](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9&src=readme) into a fresh folder. From the helpers folder, replace both paths and choose `codex`, `claude` or `copilot`. Run the first line to check the source and preview the destination. Run the second only if you want to install there.

압축을 새 폴더에 풀고, 위 두 도구를 **압축 해제 폴더와 별도인 신뢰할 수 있는 폴더**에 함께 저장해 검토하세요. 해당 도구 폴더에서 두 경로를 각각 실제 프로젝트와 SKILL.md가 있는 폴더로 바꾸세요. 첫 줄로 버전과 설치 위치를 확인하고, 설치하려면 두 번째 줄을 실행하세요.

```sh
node install-project.mjs codex "<project>" --source "<extracted-folder>"
node install-project.mjs codex "<project>" --apply --source "<extracted-folder>"
```

The installer copies only 14 verified files into a new project skill folder and checks the copy again. It leaves sharing off for new users and preserves existing choices. It never downloads dependencies or installs recommended skills. If the folder already exists, [check it](#check-installed-files) before deciding how to update. Project files may be committed to Git, so review them before sharing.

기존 설치가 있으면 중단합니다. 새 폴더에 검증한 14개 파일만 복사하고 다시 확인합니다. 통계 공유 설정은 변경하지 않습니다. 프로젝트를 새 세션에서 열고 **“Skill Relay로 쇼핑몰 시작에 필요한 스킬을 추천해 줘”**라고 요청하세요. 프로젝트를 Git에 올리기 전에 추가 파일을 확인하세요.

## Check installed files

[Check a folder locally](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/install#check-install) · [내 기기에서 설치 폴더 검사](https://skill-relay-online-v03.kisikisi89.chatgpt.site/install#check-install)

Choose the Skill Relay folder containing `SKILL.md` and `scripts`. The checker compares SHA-256 for 14 required files in v0.5.9 and v0.5.8. It reads no sharing settings and does not run or upload the selected files. Extra files and live chat invocation are outside this check.

If your browser cannot select folders, review and save [check-install.mjs](check-install.mjs) separately. Use Node.js 20+ to run the trusted checker from its own folder. Replace the placeholder with your installation path.

```sh
node check-install.mjs "<skill-relay-folder>"
```

- `version` identifies a matching release. `lineEndings` lists files that match only after CRLF conversion.
- `mixed` flags inconsistent release files. `problems` identifies missing, unreadable or modified files. A checkout of a newer main branch may differ intentionally.
- If the release is unknown, compare the source before running it. Extract a fresh copy separately and preserve the old folder. After verifying a trusted copy, see [chat settings](CHAT.md) to check the current agent's choice.

브라우저에서 폴더 선택이 안 되면 위 검사기를 별도로 저장해 실행하세요. 설치본의 필수 파일 14개만 비교하며 설정을 읽거나 파일을 전송하지 않습니다. 줄바꿈 차이는 따로 표시합니다. 버전이 섞였거나 파일이 다르면 실행 전에 소스를 대조하고, 기존 폴더는 보존한 채 새 폴더에 압축을 푸세요. 실제 앱의 채팅 연결 여부는 별도로 확인해야 합니다.

## Agent setup

**Windows CLI checks · 2026-12-16**
로컬 마켓플레이스에서 아래 세 CLI의 플러그인 등록, 0.5.1 인식, 제거를 확인했습니다. 설치 경로에서 채팅 도구를 직접 실행해 첫 동의 안내와 거절 후 추천 작동을 확인했습니다. 실제 모델 대화와 원격 설치는 이번 검사 범위에 포함하지 않았습니다.

| CLI | Version tested | How to confirm the installation |
| --- | --- | --- |
| Codex | 0.178.0-alpha.5 | `codex plugin list --marketplace skill-relay-tools` shows installed and enabled |
| Claude Code | 2.1.348 | `claude plugin details skill-relay@skill-relay-tools` lists one skill |
| GitHub Copilot CLI | 1.0.127 | `copilot plugin list` shows the plugin enabled |

Checks used isolated local marketplaces. The planner and sharing prompt were exercised directly from the resolved plugin files, without a live model session or remote install. Copilot loads a local marketplace in place, so uninstalling disables it and keeps the source folder. GitHub release ZIP downloads are counted separately from plugin installs.

After installation, ask for **“Skill Relay, plan an online store”** or **“Skill Relay로 쇼핑몰 시작에 필요한 스킬을 추천해 줘.”** You can decline sharing and still get a plan. To remove shared records, request withdrawal on the same device and agent before removing the plugin.

[Codex](#codex-plugin) · [Claude Code](#claude-code-plugin) · [GitHub Copilot CLI](#github-copilot-cli-plugin) · [Skills CLI](#skills-cli)

Choose one installation method to avoid duplicate skills. 중복 설치를 피하려면 아래 방법 중 하나만 선택하세요.

### Codex plugin

After setup, try a starter prompt from the [plugin manifest](plugins/skill-relay/plugin.json). If your client does not show suggestions, paste one into a new chat. These examples are available on the main branch. The v0.5.3 ZIP predates the new display settings.

설치 후 새 채팅에서 아래 예시 중 하나를 입력하세요. 추천 결과의 스킬은 별도로 검토하고 선택할 수 있습니다.

| Prompt · 시작 문구 | Suggested steps · 추천 단계 |
| --- | --- |
| Skill Relay로 쇼핑몰 시작에 필요한 스킬을 추천해 줘. | `xlsx` → `frontend-design` → `webapp-testing` |
| Use Skill Relay to plan a sales report. | `xlsx` → `docx` → `pptx` |
| Use Skill Relay to find a skill for GitHub Actions CI failures. | `gh-fix-ci` |

Requires Node.js 20+ and a Codex CLI with `codex plugin add`. Review the [marketplace](.agents/plugins/marketplace.json) and [plugin files](plugins/skill-relay) first. The first command registers a source in your Codex configuration. The second lists available plugins. Only the last command installs the skill.

Node.js 20 이상과 `codex plugin add`를 지원하는 CLI에서 사용할 수 있습니다. 첫 명령은 Codex 설정에 이 저장소를 등록하고, 두 번째는 목록을 표시합니다. 설치하려면 마지막 명령을 실행하세요.

```sh
codex plugin marketplace add mr77555-debug/skill-relay
codex plugin list --marketplace skill-relay-tools
codex plugin add skill-relay@skill-relay-tools
```

Start a new session and ask Skill Relay to compare skills for a task, such as fixing GitHub Actions CI. 새 세션에서 “Skill Relay로 엑셀과 PDF 작업에 맞는 스킬을 비교해 줘”라고 요청해 보세요.

**Remove · 제거**

```sh
codex plugin remove skill-relay@skill-relay-tools
codex plugin marketplace remove skill-relay-tools
```
### Claude Code plugin

Use this route **or** the skills CLI below to avoid duplicate skills. In a trusted project, review [the marketplace](.claude-plugin/marketplace.json), [plugin manifest](.claude-plugin/plugin.json) and [skill](SKILL.md) before running these commands. The first registers this repository locally. The second installs Skill Relay for you in this project. Node.js 20+ is required for search.

아래 범용 설치 도구와 중복 설치하지 마세요. 신뢰하는 프로젝트에서 첫 명령으로 이 저장소를 로컬에 등록합니다. 두 번째 명령은 현재 프로젝트에서 본인만 사용할 수 있게 설치합니다. 검색에는 Node.js 20 이상이 필요합니다.

```sh
claude plugin marketplace add mr77555-debug/skill-relay --scope local
claude plugin install skill-relay@skill-relay-tools --scope local
```

Start a new Claude Code session in that project and try `/skill-relay:skill-relay fix GitHub Actions CI`. 새 세션에서 `/skill-relay:skill-relay 파워포인트`를 입력해 보세요. The plugin provides one skill with no hooks or background servers. Matching a candidate does not install it.

**Remove from this project · 프로젝트에서 제거**

```sh
claude plugin uninstall skill-relay@skill-relay-tools --scope local
claude plugin marketplace remove skill-relay-tools --scope local
```

### GitHub Copilot CLI plugin

GitHub Copilot CLI can read this repository’s [marketplace manifest](.claude-plugin/marketplace.json). Review the [plugin](.claude-plugin/plugin.json) and [skill](SKILL.md) before installing. The first command registers the marketplace with Copilot CLI. The second previews its contents. Only the last command installs the plugin. Node.js 20+ is required for local search.

GitHub Copilot CLI에서 첫 명령으로 저장소를 등록하고 두 번째 명령으로 스킬을 확인하세요. 설치를 원할 때만 마지막 명령을 실행하세요. 프로젝트에 직접 복사하는 방식은 아래 수동 설치 안내를 참고하세요.

```sh
copilot plugin marketplace add mr77555-debug/skill-relay
copilot plugin marketplace browse skill-relay-tools
copilot plugin install skill-relay@skill-relay-tools
```

Check with `copilot skill list` and look for `skill-relay`. 목록에 표시되면 새 세션에서 “Skill Relay로 회의 안건 작성에 맞는 스킬을 찾아줘”라고 요청하세요.

**Remove · 제거**

```sh
copilot plugin uninstall skill-relay@skill-relay-tools
copilot plugin marketplace remove skill-relay-tools
```

[Copilot CLI plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference)

### Project skill paths

v0.5.9 adds [per-agent chat choices](CHAT.md) for these eight targets. The v0.5.8 ZIP supports offline planning for them. Live chat invocation has not been verified for these targets. v0.5.9의 채팅 도우미는 아래 도구별로 동의와 철회를 분리합니다. v0.5.8에서 아래 8개 도구는 오프라인 추천을 사용하세요.

[Choose a tool and copy its commands](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/install#project-agents) · [설치 전 목록 확인과 도구별 명령](https://skill-relay-online-v03.kisikisi89.chatgpt.site/install#project-agents)

| Skills CLI target | Project folder · 프로젝트 경로 |
| --- | --- |
| Cursor, Gemini CLI, OpenCode, Cline, Antigravity | `.agents/skills/skill-relay/` |
| Windsurf | `.windsurf/skills/skill-relay/` |
| Roo Code | `.roo/skills/skill-relay/` |
| Kiro CLI | `.kiro/skills/skill-relay/` |

Choose **Project** when asked for the installation scope. Review the destination before confirming.

We tested Skills CLI 1.11.0 in isolated Windows projects using local copies of the site index and v0.5.9 ZIP. All eight targets passed preview, file copy, listing and offline planner checks. In-app chat invocation remains unverified. This setup uses the offline planner. Other tools may see the same project folder. Review the [Skills CLI agent list](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) and check for existing files first.

설치 범위를 물으면 **Project**를 선택하고 대상 경로를 확인하세요. 위 8개 대상은 격리한 Windows 프로젝트에서 배포 목록과 ZIP의 로컬 복사본으로 검증했습니다. 각 앱의 채팅 호출과 자동 통계 공유는 검증 범위에 포함되지 않습니다. 여러 도구가 같은 폴더를 사용할 수 있으므로 이미 설치한 스킬을 덮어쓰지 마세요.

### Skills CLI

Review [SKILL.md](./SKILL.md) and [scripts](./scripts) first. Use Node.js 22.20+ and npm. Choose one source. The website offers the pinned v0.5.9 ZIP. GitHub offers the current main branch. Commands with `--list` preview the files without installing Skill Relay. Installation commands may skip interactive prompts in automated environments.

먼저 위 파일을 검토하고 Node.js 22.20 이상과 npm 환경에서 배포 경로 하나를 선택하세요. 사이트는 v0.5.9 ZIP을, GitHub는 main의 최신 코드를 제공합니다. `--list`로 목록만 확인할 수 있습니다. 자동화 환경에서 설치 명령은 별도 확인 없이 진행될 수 있습니다.

The third-party [skills CLI](https://github.com/vercel-labs/skills) has its own telemetry. To opt out, set `DISABLE_TELEMETRY=1` before either command. 외부 도구의 통계 전송을 원하지 않으면 실행 전에 해당 환경 변수를 설정하거나 ZIP을 사용하세요.

**Website · 사이트에서 목록 확인**

The [discovery index](https://skill-relay-online-v03.kisikisi89.chatgpt.site/.well-known/agent-skills/index.json) lists one archive and its SHA-256 digest. The CLI fetches the archive even for previews. These requests are excluded from the website download counter.

목록 확인 시에도 CLI가 ZIP을 가져옵니다. 이 경로의 요청은 사이트 다운로드 수에 포함하지 않습니다.

```sh
npx skills@1.11.0 add https://skill-relay-online-v03.kisikisi89.chatgpt.site --list
```

**Website install · 사이트에서 선택 설치**

```sh
npx skills@1.11.0 add https://skill-relay-online-v03.kisikisi89.chatgpt.site --skill skill-relay
```

**GitHub preview · 저장소 목록 확인**

```sh
npx skills@1.11.0 add mr77555-debug/skill-relay --list
```

**Optional install · 선택 설치**

```sh
npx skills@1.11.0 add mr77555-debug/skill-relay --skill skill-relay
```

## Quick start

Use Node.js 20+ for the local CLI. Extract the v0.5.9 ZIP above, open a terminal in that folder and run the following commands. No npm packages, login or network access are needed for local search.

```sh
node scripts/relay.mjs "fix GitHub Actions CI"
node scripts/relay.mjs --broad "merge documents into a PDF and review tabular data"
```

The CLI returns up to three candidates with their matching terms, pinned source links and SHA-256 digests. The second example includes a direct PDF match and an optional spreadsheet suggestion. Related matches are tentative. Nothing is installed automatically.

### Optional project setup

Review the files first. Choose one of the following commands to preview the destination in an existing project. The preview never writes files.

```sh
node preview.mjs codex "/path/to/project"
node preview.mjs claude "/path/to/project"
node preview.mjs copilot "/path/to/project"
```

If the destination is available, create the displayed directory and copy only `SKILL.md`, `LICENSE` and the entire `scripts` folder into it. Do not overwrite an existing installation. To uninstall, remove only your copies. In shared projects, agree on the change before committing it.

### Check a downloaded candidate

After manual setup, run the same preview again. An empty `missing` list means the expected files are present. It does not verify contents or indicate that an agent loaded the skill. Review linked folders separately.

Run `node scripts/verify.mjs pdf "/path/to/downloaded/SKILL.md"` to compare one local file with its pinned digest. A match confirms identical bytes. Review the rest of the repository, permissions, scripts and license separately. Line-ending changes also affect the digest.

## 한국어 안내

### 먼저 체험하기

압축을 풀고 폴더 안에서 실행합니다. 기본 검색은 키워드로 찾습니다. 더 넓게 보려면 첫 인자로 `--broad`를 추가하세요.

```sh
node scripts/relay.mjs "fix GitHub Actions CI"
node scripts/relay.mjs --broad "주문 데이터를 PDF로 만들어줘"
```

두 번째 예시에서 PDF는 키워드에 일치합니다. XLSX는 ‘주문 데이터’가 표일 수도 있다는 가정으로 제안하는 연관 후보입니다. 최대 3개까지 표시합니다. 검색 결과만으로 설치하지 않습니다.

### 프로젝트별 선택 설치

복사 후 같은 명령을 다시 실행하세요. `missing`에 표시된 항목은 누락되었거나 일반 파일이 아닌 항목입니다. 기존 파일을 덮어쓰기 전에 원본과 비교하세요. 빈 목록은 파일 존재만 확인하며 내용의 무결성이나 에이전트의 실제 사용 여부는 별도로 확인해야 합니다.

먼저 파일을 검토하고 하나의 환경을 선택하세요. 다음 명령은 기존 프로젝트 폴더의 대상 경로와 충돌 여부를 보여줍니다. 파일을 쓰지 않습니다.

```sh
node preview.mjs codex "/path/to/project"
node preview.mjs claude "/path/to/project"
node preview.mjs copilot "/path/to/project"
```

| 환경 | 프로젝트 내 대상 폴더 |
|---|---|
| [Codex](https://developers.openai.com/codex/skills) | `.agents/skills/skill-relay` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/skill-relay` |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills) | `.github/skills/skill-relay` |

선택한 경로가 비어 있을 때만 새 폴더를 만들고 이 패키지의 SKILL.md, LICENSE, scripts 폴더를 복사하세요. 기존 설치를 덮어쓰지 마세요. 공유 프로젝트에서는 팀과 합의한 뒤 커밋하세요. 해제하려면 본인이 복사한 파일만 제거합니다. 이 과정에서 후보 스킬은 설치되지 않습니다.

### 원본 확인

```sh
node scripts/verify.mjs pdf "/path/to/downloaded/SKILL.md"
```

로컬 파일을 실행하거나 전송하지 않고 SHA-256을 비교합니다. MATCH는 고정한 원본과 바이트가 같다는 뜻입니다. 줄바꿈이 바뀌어도 MISMATCH가 나올 수 있습니다. 다른 파일, 실행 스크립트, 외부 통신, 요청 권한과 라이선스를 따로 검토하세요. 일치 여부로 안전성이나 작성자의 의도를 판정할 수 없습니다.

## Privacy and contributions

On the [web demo](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en), you can opt in for one download to check the ZIP in your browser and report a match. The browser checks the full file size and SHA-256 before requesting a save. On success it sends back a single-use code valid for five minutes. The server stores its hash until use or cleanup. The aggregate counts successful reports within ZIP requests. They do not establish a disk save or installation. Direct ZIP links skip this step.

[웹 체험](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko)에서 다운로드할 때마다 파일 검증과 성공 결과 공유를 선택할 수 있습니다. 크기와 SHA-256이 일치하면 브라우저가 저장을 요청하고 5분간 유효한 일회용 코드를 돌려보냅니다. 서버는 사용 또는 정리 시점까지 코드의 해시를 보관합니다. 검증 성공은 ZIP 요청 중 일부이며 기기 저장이나 설치를 확인하지 않습니다. 직접 다운로드 링크에서는 검증 결과를 보내지 않습니다.

Sharing events with a separate dashboard is optional and requires consent. Never include prompts, private paths or credentials. Standalone relay.mjs and plan.mjs send nothing. Optional chat.mjs reporting requires explicit consent. For a catalog update, review the source and update the link, commit lock, hash, related phrases and positive and negative tests together.

## Optional online ranking · 온라인 순위

Run `node scripts/online.mjs "엑셀 pdf"` only when you want online ranking. It requests the full community score list from https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/v1. The service receives normal network metadata. Search terms stay local. The command never submits feedback. Server scores can only reorder pinned local matches of the same kind. The review link contains public skill names in its fragment. Sign in to view personal results and explicitly record use or feedback. The ranking API and ZIP are public. Only signed-in users can save, change or remove their own feedback. If unavailable, the CLI returns local order. No access secret is distributed.

Each signed-in account can record one current result per skill. The server retains a site-specific account hash, public skill name, rating or use-only flag and last update time until replaced or deleted. Use-only does not affect scores. Personal votes affect signed-in web results immediately. At five or more distinct rating accounts per skill, community score = (positive + 2) / (ratings + 4). Below that threshold, a recent skills.sh install count may add up to 0.01 to the default score of 0.5. This is a popularity signal. Delete a record on the site to withdraw its contribution. Run `node online-test.mjs` to check client behavior with fixtures.

## Check release delivery · 배포 경로 점검

Run `node check-releases.mjs --delivery` from a checkout of main with Node.js 20+. This checks GitHub release metadata, the default and pinned website versions, and the agent discovery index. It makes network requests for metadata only. To verify a saved file, compare its SHA-256 with the pinned release.

main 소스 폴더에서 위 명령을 실행하면 ZIP을 내려받지 않고 GitHub와 웹사이트 기본 링크, 버전 지정 링크, 에이전트 검색 목록의 배포 정보가 일치하는지 확인합니다. 저장한 파일은 해당 버전의 SHA-256과 따로 대조하세요.
