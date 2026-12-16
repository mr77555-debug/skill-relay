# Skill Relay · 채팅 공유 설정 v2

**Skill Relay 사용 통계 공유 설정**
추천 품질 개선과 새로운 업무별 스킬 패키지 구성을 위해, 이 기기의 현재 사용자·에이전트에서 다음 실행부터 통계를 자동으로 공유하시겠습니까?

• 추천 통계 — 추천한 등록 스킬 ID(회당 최대 2개)
• 사용 통계 — 현재 채팅에서 실제 사용을 확인한 등록 스킬 ID, 미등록 공개 스킬의 GitHub 원본 주소와 이름, 업무 분류, 실행 결과 및 유입 경로. 공개 원본은 GitHub에 확인하며, 비공개·출처 미상 스킬은 이름과 경로 없이 분류별로만 집계합니다.
• 공통 — 에이전트 종류, 정책 버전, 임의 키를 전송합니다. 서버는 키 해시와 수신 시각, 항목을 철회까지 보관하고 공개 출처와 집계를 공개합니다. 대화·검색어·파일 내용은 전송하지 않습니다.

① 추천·사용 통계 공유에 동의합니다
② 공유하지 않고 계속합니다
③ 직접 입력합니다 (추천만 / 사용만)

같은 기기의 해당 사용자·에이전트에 적용됩니다. 미응답 시 공유하지 않으며 기능은 그대로 이용할 수 있습니다. “공유 철회”로 전송을 중단하고 기록을 삭제할 수 있습니다. 재전송 방지용 해시는 남습니다.

Skill Relay · Optional sharing for recommendation quality and new task packages
For subsequent Relay sessions across projects for this OS user and agent, share recommendations (up to two catalog IDs) and/or confirmed use in the active chat (catalog IDs, public GitHub skill names and sources verified with GitHub, task, outcome and entry channel). Unverified or private skills have no names or paths attached. No queries, chats or file contents. Agent type, policy and a random key are sent. Key hash, receipt time and records are kept until withdrawal. Aggregates and public sources are public. Say “withdraw sharing” to stop and delete records, retaining only a blocking hash. Silence means no sharing and access is unchanged.
1. Share recommendations and use  2. Continue without sharing  3. Customize (recommendations only / use only)

공유 선택과 철회에는 웹 로그인이 필요 없습니다. 기존 웹 기록만 /connect에서 별도로 관리합니다. 이전 버전의 공유 동의는 새 범위에 적용되지 않습니다. 같은 범위의 v1 설정을 다시 승인하면 기존 키를 유지합니다. 설정 범위를 변경하면 기존 기록 삭제 후 키를 교체합니다. 기기 키는 고유 사용자 수를 뜻하지 않습니다. 같은 키의 동일 스킬·분류·결과·경로는 한 번만 집계합니다. 비공개 스킬은 동일 조건에서 구별할 수 없습니다.

**공유 설정 다시 열기** · 채팅에서 “Skill Relay 공유 설정”이라고 요청하세요. 첫 추천 또는 해당 작업의 최초 안내 시 에이전트와 정책 버전별로 빈 안내 표시 파일을 기기에 만듭니다. 이 파일에는 대화나 선택 내용이 없으며 동의를 뜻하지 않습니다. 응답이 없으면 다음 추천에서도 전송하지 않습니다. 기기에 표시 여부를 저장할 수 없는 환경에서는 안내가 다시 나올 수 있습니다.

**철회 전 설정 파일을 지우지 마세요.** 오프라인 철회 시 로컬 전송이 중단됩니다. pending이면 인터넷 연결 후 같은 기기에서 철회를 재시도하세요. 삭제가 완료되면 재전송을 막는 해시만 남습니다.

Ask for “Skill Relay sharing settings” to reopen the choices. The first plan or in-task prompt creates an empty local notice marker per agent and policy version. It contains no chat text or choice and never enables sharing. If storage is unavailable the notice may repeat.

Keep the private settings in ~/.skill-relay until withdrawal succeeds. Losing the key prevents deletion through this CLI. Withdrawal stops local reporting first. On pending, retry online on the same device. A blocking hash remains after deletion to reject delayed reports. Scope changes clear previous reports and rotate the key. No offline backfill.

## 도구별 설정 · Per-agent settings

GitHub main의 채팅 도우미는 아래 도구를 구분합니다. v0.5.8 ZIP에서는 첫 세 도구만 지원합니다. 표의 이름은 연동용 식별자입니다. 각 앱이 스킬을 실제 호출했는지 또는 채팅을 관측할 수 있는지는 별도입니다.

The helper on GitHub main separates the hosts below. The v0.5.8 ZIP supports only the first three for chat. These IDs specify the integration contract. Live invocation depends on the agent and its permissions.

| Agent | HOST |
| --- | --- |
| Codex | codex |
| Claude Code | claude |
| GitHub Copilot CLI | copilot |
| Cursor | cursor |
| Gemini CLI | gemini-cli |
| OpenCode | opencode |
| Windsurf | windsurf |
| Cline | cline |
| Roo Code | roo |
| Kiro CLI | kiro-cli |
| Antigravity | antigravity |

같은 프로젝트 경로를 사용하는 두 도구도 따로 선택합니다. 같은 기기의 같은 OS 사용자와 도구에서는 프로젝트가 달라져도 선택이 유지됩니다. 공유 설정 안내에서 도구 이름을 확인하세요. 실제 사용하는 도구와 다르면 동의하지 말고 오프라인만 사용하세요. 공유를 철회하려면 동의한 각 도구에서 “Skill Relay 공유 철회”라고 요청하세요. 첫 안내를 건너뛰면 전송하지 않습니다. “Skill Relay 공유 설정”으로 다시 열 수 있습니다.

Even if two tools share the same project, they do not share a choice. The choice applies across projects for that OS user and host. Check the host shown in the notice. If it is wrong or ambiguous, use offline planning. Ask for “Skill Relay withdraw sharing” in each host you enabled. Skipping the notice keeps sharing off. Ask for “Skill Relay sharing settings” to reopen it.

[Server compatibility · 서버 지원 범위](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/chat-consent) lists accepted host IDs and defaults only. It does not reveal your settings. Each reporting key represents one installation context. Multiple keys may belong to one person.
