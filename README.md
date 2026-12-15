# Skill Relay

Find a GitHub agent skill for a task in Korean or English. No account, dependencies, network requests or telemetry in the CLI.

한국어와 영어로 업무를 입력하면 공개 스킬 후보와 일치한 키워드, 원본 링크를 보여줍니다. Node.js 20 이상에서 압축을 풀고 실행하세요.

```sh
node scripts/relay.mjs "엑셀 주문서를 PDF로 정리"
node scripts/relay.mjs "fix GitHub Actions CI"
node test.mjs
```

## Agent setup

Copy this folder into your agent's skill directory as `skill-relay` or use the CLI alone. Remove that folder to uninstall. The CLI searches a bundled catalog of 12 links by keyword. It does not install candidates or crawl GitHub. The agent may search online when requested. Check the linked project's terms and permissions before use.

## 제작자 참여

`scripts/catalog.json`에 공개 SKILL.md 링크, 용도, 한국어·영어 검색어를 추가하고 `test.mjs`에 매칭 사례를 작성해 주세요. 스킬 원문이나 사용자의 대화는 포함하지 마세요. 사용자에게 구성과 해제 방법을 알리고 선택형으로 배포하세요.

## Privacy

No central service is required. If an agent is separately connected to a compatible private dashboard, sharing events requires opt-in. No credentials, background installer, startup hooks or tracking scripts are included.