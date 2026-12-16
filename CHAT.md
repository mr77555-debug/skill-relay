# 채팅에서 선택하는 통계 공유 · Optional chat sharing

GitHub main 설치본에서 “Skill Relay로 쇼핑몰 개설에 맞는 스킬을 추천해 줘”라고 요청하세요. Codex, Claude, Copilot에서 이 스킬의 지시와 Node.js 명령 실행을 지원해야 합니다. 기존 v0.4.1 ZIP은 채팅 선택을 지원하지 않습니다. 에이전트의 파일·인터넷 권한과 별도입니다.

> Skill Relay 추천 품질 개선을 위해 이 기기의 현재 에이전트에서 통계를 자동으로 공유하시겠습니까?
>
> ① 동의하고 시작 (추천 및 사용)
>
> ② 공유 없이 시작
>
> ③ 직접 입력 (추천만 / 사용만)

첫 추천은 전송하지 않습니다. 선택 후 같은 OS 사용자와 에이전트의 모든 프로젝트에 적용됩니다. 다른 사람과 계정을 공유하면 오프라인 명령만 사용하세요. 설정 확인은 “Skill Relay 공유 상태”, 중단은 “Skill Relay 공유 철회”라고 요청하세요. 웹에서 따로 입력한 기록은 [웹에서 철회](https://skill-relay-online-v03.kisikisi89.chatgpt.site/connect)합니다.

동의 범위 안에서 다음 실행부터 공개 스킬 ID 1~2개, 추천 또는 확인된 사용 구분, 에이전트 종류, 정책 버전, 무작위 키를 Skill Relay 서버에 전송합니다. 대화·검색어·파일·개인 계정 정보는 전송 항목에서 제외합니다. 서버는 키 해시, 항목, 최초 수신 시각을 철회까지 저장합니다. 같은 조합은 중복 집계하지 않습니다. 사용은 에이전트가 확인할 수 있는 경우에만 기록합니다. 집계 수치와 키 5개 이상이 사용한 조합의 점수가 공개됩니다. 키 수는 사용자 수가 아닙니다. 웹 계정 순위와 분리합니다.

## Agent and CLI guide

On main, the agent presents the full notice in chat. Choose both, off, or customize with recommendations only or usage only. No login required. Preferences apply across projects for this OS user and agent. The CLI trusts the local caller to relay your explicit choice. It cannot verify who typed an answer. Use only trusted agents. The planner works offline without a response. No daemon or monitoring of other agents.

```sh
node scripts/chat.mjs codex status --en
node scripts/chat.mjs codex plan --en "PDF Excel"
node scripts/chat.mjs codex off
node scripts/chat.mjs codex withdraw
```

After reading the notice, only if you opt in, use `node scripts/chat.mjs codex allow recommendations --explicit-v1`. Replace recommendations with usage or both for those choices. Use `node scripts/chat.mjs codex used pdf` only for confirmed use. Supported agents are codex, claude and copilot. Bare plan.mjs remains offline.

Each scoped report sends up to two catalog IDs, agent, policy version, recommendation or observed use, and a random key to Skill Relay. No query, transcript or file content. The server deduplicates by key hash, signal and combination, retains first receipt time until withdrawal and publishes aggregate totals. Rankings require five distinct keys and remain separate from verified account reports. A key does not identify a unique person.

**철회 전 설정 파일을 지우지 마세요.** 오프라인 철회 시 로컬 전송이 중단됩니다. pending이면 인터넷 연결 후 같은 기기에서 철회를 재시도하세요. 삭제가 완료되면 재전송을 막는 해시만 남습니다.

Keep the private settings in ~/.skill-relay until withdrawal succeeds. Losing the key prevents deletion through this CLI. Withdrawal stops local reporting first. On pending, retry online on the same device. A blocking hash remains after deletion to reject delayed reports. Scope changes clear previous reports and rotate the key. No offline backfill.
