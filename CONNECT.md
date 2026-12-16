# Skill Relay 0.4.0 · Optional sharing

Node.js 20+. Extract the ZIP and run commands in that directory. No packages or login needed for local search. Earlier ZIPs remain offline. Install this release separately to try combinations.

    node scripts/relay.mjs "Excel PDF"
    node scripts/connect.mjs inventory "/your/skills/directory"
    node scripts/connect.mjs preview codex documents used xlsx pdf
    node scripts/connect.mjs recommend documents "Excel"

Inventory checks only 12 public directory names for SKILL.md presence. It cannot confirm origin, activation or use. Preview prints a record locally. Copy it to https://skill-relay-online-v03.kisikisi89.chatgpt.site/connect after signing in. Select Apply, check the record, opt in and share. Never paste prompts or files. You can also enter observations manually. There is no background sync. The recommend command fetches public rankings without your query and falls back to local matches.

- Agents: codex, claude, copilot, other. These labels are user-reported, not hooks.
- Tasks: documents, development, design, meetings, automation, other.
- Fields: installed (one skill, task other), used, repeat, success, failure. One or two catalog names for each use record. Share use separately for outcomes or repeat to influence ranking.
- One state per account, agent, task, skill set and field. Outcomes replace each other. The server keeps selection, site-specific hashed account ID and time until withdrawn. Withdraw under My records. Withdrawing use removes matching outcome and repeat. Withdraw all clears v0.4 observations only.
- GET /api/v4 returns aggregate field totals, pending public candidates and recommendations for groups with at least five independent accounts reporting use. Scores combine smoothed outcomes (60%), repeat reports (20%) and distinct account support (20%). No guarantee of task success. Candidate code is never run.

## 한국어

설치 목록 확인과 미리보기는 로컬에서만 실행합니다. 사용한 스킬과 결과는 직접 확인해 로그인한 연결 화면에서 한 항목씩 동의하고 전송하세요. 사용 기록은 자동으로 읽지 않습니다. 설치 확인은 폴더 이름 기준이며 출처를 보증하지 않습니다. 저장 목록에서 철회할 수 있습니다. 조합 추천 명령은 공개 순위를 내려받고 검색어는 기기에 남깁니다. 표본이 부족하면 로컬 검색으로 돌아갑니다.
