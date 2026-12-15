# Skill Relay

Find agent skills in Korean or English. Search 12 GitHub skill references locally with Node.js 20+. No install, network, telemetry or third-party dependencies are required for the CLI.

[Download v0.3.0-beta.1](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download) · [Online ranking](https://skill-relay-online-v03.kisikisi89.chatgpt.site/)

## Quick start

Download and extract the [source ZIP](https://github.com/mr77555-debug/skill-relay/archive/refs/heads/main.zip). Open a terminal in the extracted folder and run the following commands.

```sh
node scripts/relay.mjs "fix GitHub Actions CI"
node scripts/relay.mjs --broad "merge documents into a PDF and review tabular data"
node test.mjs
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

Run `node scripts/verify.mjs pdf "/path/to/downloaded/SKILL.md"` to compare one local file with its pinned digest. A match confirms identical bytes. Review the rest of the repository, permissions, scripts and license separately. Line-ending changes also affect the digest.

## 한국어 안내

### 먼저 체험하기

압축을 풀고 폴더 안에서 실행합니다. 기본 검색은 키워드로 찾습니다. 더 넓게 보려면 첫 인자로 `--broad`를 추가하세요.

```sh
node scripts/relay.mjs "fix GitHub Actions CI"
node scripts/relay.mjs --broad "주문 데이터를 PDF로 만들어줘"
node test.mjs
```

두 번째 예시에서 PDF는 키워드에 일치합니다. XLSX는 ‘주문 데이터’가 표일 수도 있다는 가정으로 제안하는 연관 후보입니다. 최대 3개까지 표시합니다. 검색 결과만으로 설치하지 않습니다.

### 프로젝트별 선택 설치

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

Sharing events with a separate dashboard is optional and requires consent. Never include prompts, private paths or credentials. The local CLI sends nothing. For a catalog update, review the source and update the link, commit lock, hash, related phrases and positive and negative tests together.

## v0.3 beta · optional online ranking

Run `node scripts/online.mjs "엑셀 pdf"` only when you want online ranking. It requests the full community score list from https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/v1. The service receives normal network metadata. Search terms stay local. The command never submits feedback. Server scores can only reorder pinned local matches of the same kind. The review link contains public skill names in its fragment. Sign in to view personal results and explicitly record use or feedback. The ranking API and ZIP are public. Only signed-in users can save, change or remove their own feedback. If unavailable, the CLI returns local order. No access secret is distributed.

Each signed-in account can record one current result per skill. The server retains a site-specific account hash, public skill name, rating or use-only flag and last update time until replaced or deleted. Use-only does not affect scores. Personal votes affect signed-in web results immediately. At five or more distinct rating accounts per skill, community score = (positive + 2) / (ratings + 4). Delete a record on the site to withdraw its contribution. Run `node online-test.mjs` to check client behavior with fixtures.
