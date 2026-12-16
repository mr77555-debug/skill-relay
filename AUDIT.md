# 스킬 진단 · Local skill audit

[웹에서 진단하기 · Try in your browser](https://skill-relay-online-v03.kisikisi89.chatgpt.site/audit)

웹은 현재 탭에서만 계산합니다. CLI는 main 브랜치에서 실행할 수 있습니다. v0.4.1 ZIP에는 진단 명령이 없습니다. 선택한 폴더의 카탈로그 항목만 확인하며 실제 사용량은 직접 입력합니다. 직접 만든 스킬도 아래 입력 형식으로 추가할 수 있습니다.

The web tool calculates in the current tab. On main, pipe known catalog IDs from a directory you select. The audit command reads standard input and writes JSON locally. It never sends data, reads chat logs, edits skills or disables them.

```sh
node scripts/connect.mjs inventory "<skills-directory>" | node scripts/audit.mjs
```

## Check one workflow · 이번 업무에 필요한 스킬만 확인

GitHub main · Node.js 20+

```sh
node scripts/connect.mjs check-plan "<skills-directory>" "재고 관리"
node scripts/connect.mjs check-plan "<skills-directory>" --en "start an online store without design"
```

Replace the placeholder with one local skills folder you choose. The offline command checks only catalog steps in the resulting plan. It looks for a matching directory containing a regular SKILL.md file and skips symbolic links at the skill and file levels. It does not read skill contents, verify their identity, or install anything. Check the original source and agent settings before acting.

확인할 스킬 폴더 하나를 직접 지정하세요. 입력한 업무의 추천 단계만 기기에서 대조합니다. 파일을 열거나 설치하지 않습니다. 사용 가능 여부는 에이전트에서 확인하세요.

| Result · 결과 | Meaning · 의미 |
| --- | --- |
| `found` | Matching names only · 폴더명과 파일명 일치 |
| `notFound` | Entry absent in this folder · 지정 폴더에서 찾지 못함 |
| `unknown` | Cannot verify, including links · 링크 또는 확인 불가 |
| `checkCore` / `checkOptional` | Core and optional steps to check · 추가 확인이 필요한 기본 단계와 선택 단계 |

The web planner also lets you mark available skills manually. Marks stay out of prompts, files and shared links. 웹에서 사용 가능 표시를 바꿔도 작업 순서와 공유 내용은 그대로 유지됩니다.

Example measurements · 가상 입력 예시 (`measurements.json`)

```json
{
  "days": 30, "budget": 2,
  "skills": [
    {"name": "pdf", "uses": 0},
    {"name": "docx", "uses": 8, "success": 6, "cost": 18, "needs": ["pdf"]},
    {"name": "custom", "tags": ["documents"], "required": true, "conflicts": ["docx"]}
  ]
}
```

```powershell
Get-Content -Raw measurements.json | node scripts/audit.mjs
```

```sh
node scripts/audit.mjs < measurements.json
```

같은 기간과 화폐 단위로 입력합니다. 위 예시에서 docx는 성공당 비용 3으로 예산 2를 초과합니다. pdf는 사용이 0회지만 docx에 필요하므로 유지합니다. 태그 일치는 검토 단서이며 충돌은 직접 입력한 관계만 표시합니다.

Use one currency and observation period. Budget is per success. Leave unknown totals out. The tool suggests reviewing deactivation only after at least 30 observed days with explicitly zero uses, unless required or listed as a dependency. Confirm dependencies outside your list before acting. Tags indicate possible overlap. Declared conflicts are not runtime tests. Results reflect only your inputs.

Use up to 100 unique case-sensitive IDs starting with a letter or digit and containing up to 80 ASCII letters, digits, dots, underscores or hyphens. The same format applies to tags. Counts are whole numbers, successes cannot exceed uses and costs are nonnegative.

Run `node audit-test.mjs` to check the rules without any live data.
