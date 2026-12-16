# Skill Relay 0.5.9 · Project install / 프로젝트 설치

Use Node.js 20+. Verify the ZIP hash against the published SHA-256 before running anything. Extract into a fresh directory outside the project. Run the commands there, replacing the path with the existing project root. Use codex, claude or copilot. Preview first. Only the second command writes files.

Node.js 20 이상이 필요합니다. 실행 전에 ZIP의 SHA-256을 공개된 값과 비교하세요. 프로젝트 외부의 새 폴더에 압축을 풀고 그 폴더에서 명령을 실행하세요. 실제 프로젝트 경로를 지정하고 codex 대신 claude 또는 copilot을 선택할 수도 있습니다. 첫 줄에서 경로와 버전을 확인한 뒤 설치를 원하면 두 번째 줄을 실행하세요.

    node install-project.mjs codex "<project>"
    node install-project.mjs codex "<project>" --apply

The installer copies 14 checked files into a new project skill folder and verifies the copy. Existing folders are never replaced. Review changes before committing. Restart the agent in the project and ask "Skill Relay, plan my online store". Sharing remains optional. Read CHAT.md for choices and withdrawal. See START.md for offline planning without installing.

검증한 파일 14개만 새 프로젝트 스킬 폴더에 복사하고 다시 검사합니다. 기존 설치는 덮어쓰지 않습니다. 커밋 전 변경 파일을 확인하세요. 프로젝트에서 새 세션을 열고 “Skill Relay로 쇼핑몰 시작에 필요한 스킬을 추천해 줘”라고 요청하세요. 통계 공유는 선택 사항입니다. 동의와 철회는 CHAT.md, 설치 없이 사용하는 방법은 START.md에 있습니다.
