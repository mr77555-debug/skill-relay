# Skill Relay

Find GitHub skills for a task, skip work you have already done and copy the remaining steps into Codex, Claude Code or GitHub Copilot.

하려는 일을 입력하면 필요한 GitHub 스킬과 작업 순서를 제안합니다. 이미 끝낸 단계는 빼고 채팅에 붙여 넣을 수 있습니다.

**[Try in your browser](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en) · [한국어로 체험하기](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko)**　 [Download offline HTML · 설치 없이 파일로 쓰기](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/offline)

## Compare workflows · 업무별 구성 비교

| Try a task · 업무 예시 | Suggested steps · 추천 순서 |
| --- | --- |
| [Start an online store](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/store) · [쇼핑몰 시작](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/store) | `xlsx` → `frontend-design` → `webapp-testing` |
| [Already have a product page](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en#plan1=store:xlsx,webapp-testing) · [상세페이지가 이미 있다면](https://skill-relay-online-v03.kisikisi89.chatgpt.site/?lang=ko#plan1=store:xlsx,webapp-testing) | `xlsx` → `webapp-testing` |
| [Monthly sales report](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages/report) · [매출 보고서](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/report) | `xlsx` → `docx` → `pptx` |

[Browse all 7 workflows](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/packages) · [업무별 패키지 7종](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages) · [Compare installed skills · 중복 진단](AUDIT.md)

## Quick start

Choose one route. The planner links to third-party skills. You decide which ones to install.

| Use case · 사용 방법 | Get started · 시작하기 |
| --- | --- |
| No terminal · 터미널 없이 | [Save the HTML file](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/offline) and open it in a browser. [Verify · 해시 확인](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/offline?verify=1) |
| Local CLI · 명령줄 | [Planner ZIP v0.5.9](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9&src=readme) · [SHA-256](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9&verify=1) |
| Project install · 프로젝트 설치 | [Installer ZIP](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9-install&src=readme) · [SHA-256](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/download?version=0.5.9-install&verify=1) · [Instructions · 설치 안내](INSTALL.md) |
| Agent plugin · 플러그인 | [Codex](#codex-plugin) · [Claude Code](#claude-code-plugin) · [GitHub Copilot CLI](#github-copilot-cli-plugin) · [Other tools · 다른 도구](https://skill-relay-online-v03.kisikisi89.chatgpt.site/install#project-agents) |

For the CLI, extract the planner ZIP and run one example in that folder with Node.js 20+. No npm setup or account required.

```sh
node scripts/plan.mjs --en "start an online store without product page"
node scripts/plan.mjs "쇼핑몰 시작 디자인 제외"
```

## 한국어 안내

처음이라면 [웹에서 쇼핑몰 예시](https://skill-relay-online-v03.kisikisi89.chatgpt.site/packages/store)를 열어 보세요. 상세페이지가 있다면 해당 단계를 해제하고 **에이전트용 요청 복사**를 누르세요. 새 채팅에 붙여 넣으면 상품 관리표와 구매 흐름 점검만 요청할 수 있습니다.

오프라인 HTML은 저장한 파일을 브라우저로 열면 됩니다. 프로젝트에서 계속 쓰려면 설치용 ZIP을 새 폴더에 풀고 [설치 방법](https://skill-relay-online-v03.kisikisi89.chatgpt.site/install#project-zip)을 확인하세요. 추천 목록의 외부 스킬은 자동으로 설치되지 않습니다.

## Agent setup

Use one method per project. Review the files before enabling a plugin. These links describe installation from this GitHub repository. Local scripts require Node.js 20+.

### Codex plugin

[Setup and removal](GUIDE.md#codex-plugin) · [Marketplace manifest](.agents/plugins/marketplace.json) · [Plugin files](plugins/skill-relay)

### Claude Code plugin

[Project setup and removal](GUIDE.md#claude-code-plugin) · [Marketplace manifest](.claude-plugin/marketplace.json)

### GitHub Copilot CLI plugin

[Setup and removal](GUIDE.md#github-copilot-cli-plugin) · [Plugin manifest](.claude-plugin/plugin.json)

### Skills CLI

[Preview, installation and telemetry settings](GUIDE.md#skills-cli) · [Project skill paths](GUIDE.md#project-skill-paths)

## Install from ZIP

[Preview the destination and install](INSTALL.md) · [Already downloaded the standard ZIP?](GUIDE.md#install-from-zip)

## Check installed files

[Check a folder locally](https://skill-relay-online-v03.kisikisi89.chatgpt.site/en/install#check-install) · [설치 폴더 검사](https://skill-relay-online-v03.kisikisi89.chatgpt.site/install#check-install) · [Standalone checker](check-install.mjs)

## Privacy and contributions

ZIP and HTML requests are counted separately. The offline planner runs locally. Chat statistics are off by default. You can decline, choose a scope or withdraw sharing. Review public sources and licenses before using third-party skills.

ZIP과 HTML 요청 수는 따로 집계합니다. 오프라인 추천은 기기에서 실행됩니다. 채팅 통계 공유는 기본적으로 꺼져 있습니다. 거절해도 추천을 받을 수 있고 언제든 공유를 철회할 수 있습니다.

[Sharing and withdrawal · 공유와 철회](CHAT.md) · [Report a problem](https://github.com/mr77555-debug/skill-relay/issues) · [MIT license](LICENSE)

## Offline candidate search

[Search a saved public list](GUIDE.md#offline-candidate-search) · [공개 검토 후보 보기](https://skill-relay-online-v03.kisikisi89.chatgpt.site/candidates). Pending candidates stay separate from the reviewed catalog.

## Catalog API

[Agent guide](llms.txt) · [Catalog JSON](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/catalog) · [Workflow JSON](https://skill-relay-online-v03.kisikisi89.chatgpt.site/api/packages) · [Full API and release guide · 상세 가이드](GUIDE.md)

<details>
<summary>More guides · 이전 항목 바로가기</summary>

- <a name="two-goals-in-one-plan--두-업무를-한-번에"></a>[Two goals in one plan · 두 업무를 한 번에](GUIDE.md#two-goals-in-one-plan--두-업무를-한-번에)
- <a name="goal-packages--목표를-스킬-조합으로"></a>[Goal packages · 목표를 스킬 조합으로](GUIDE.md#goal-packages--목표를-스킬-조합으로)
- <a name="agent-guide--에이전트용-공개-자료"></a>[Agent guide · 에이전트용 공개 자료](GUIDE.md#agent-guide--에이전트용-공개-자료)
- <a name="combined-workflow-api--복합-업무-추천-api"></a>[Combined workflow API · 복합 업무 추천 API](GUIDE.md#combined-workflow-api--복합-업무-추천-api)
- <a name="already-have-the-standard-zip--기존-일반-zip을-받은-경우"></a>[Already have the standard ZIP? · 기존 일반 ZIP을 받은 경우](GUIDE.md#already-have-the-standard-zip--기존-일반-zip을-받은-경우)
- <a name="project-skill-paths"></a>[Project skill paths](GUIDE.md#project-skill-paths)
- <a name="optional-project-setup"></a>[Optional project setup](GUIDE.md#optional-project-setup)
- <a name="check-a-downloaded-candidate"></a>[Check a downloaded candidate](GUIDE.md#check-a-downloaded-candidate)
- <a name="먼저-체험하기"></a>[먼저 체험하기](GUIDE.md#먼저-체험하기)
- <a name="프로젝트별-선택-설치"></a>[프로젝트별 선택 설치](GUIDE.md#프로젝트별-선택-설치)
- <a name="원본-확인"></a>[원본 확인](GUIDE.md#원본-확인)
- <a name="optional-online-ranking--온라인-순위"></a>[Optional online ranking · 온라인 순위](GUIDE.md#optional-online-ranking--온라인-순위)
- <a name="check-release-delivery--배포-경로-점검"></a>[Check release delivery · 배포 경로 점검](GUIDE.md#check-release-delivery--배포-경로-점검)

</details>
