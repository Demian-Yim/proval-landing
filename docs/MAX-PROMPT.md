# 🚀 Max 실행 프롬프트 — PROVAL 랜딩페이지 개발

## 📋 컨텍스트
- **프로젝트:** PROVAL 회사 소개 랜딩페이지 (`proval-landing`)
- **경로:** `d:/00 Antigravity/ARCHIVE/00 Antigravity OT/proval-landing/`
- **규모:** 스몰 (≤2일)
- **현재 Phase:** 5-BUILD 진입
- **Eva 완료 기획 산출물:** `docs/02-PRD.md`, `docs/03-SRD.md`, `docs/06-CROSS-CHECK.md`

## 📖 필수 읽기 (작업 전 반드시 확인)
1. [02-PRD.md](file:///d:/00%20Antigravity/ARCHIVE/00%20Antigravity%20OT/proval-landing/docs/02-PRD.md) — 무엇을 만들 것인가 (MoSCoW 사용자 스토리, 디자인 가이드라인)
2. [03-SRD.md](file:///d:/00%20Antigravity/ARCHIVE/00%20Antigravity%20OT/proval-landing/docs/03-SRD.md) — 어떻게 설계할 것인가 (Canvas 시뮬레이션 상태, Event Storming 흐름)
3. [06-CROSS-CHECK.md](file:///d:/00%20Antigravity/ARCHIVE/00%20Antigravity%20OT/proval-landing/docs/06-CROSS-CHECK.md) — 정합성 검증 확인서

---

## 🎯 실행 지시

### Phase 5: Build
- [ ] **프로젝트 구조 생성:**
  - 루트 경로에 `index.html`, `app.js`, `style.css` 생성
  - 밸브 조작 시뮬레이터, 벤토 그리드, 튜토리얼 팝업을 하나의 유려한 싱글 페이지에 조화롭게 결합
- [ ] **디자인 시스템 적용:**
  - 4도 네온 테크니컬 컬러 팔레트 적용 (Deep Charcoal 배경, Neon Green 파티클, Vibrant Orange 대비, Electric Blue 수치)
  - 구글 폰트 `Outfit` (영문/숫자 헤더용) 및 `Pretendard`/`Noto Sans KR` (한글 본문용) 적용
  - 부드러운 Glassmorphism 및 입체적인 벤토 카드 3D 회전 마우스 호버 이펙트 구현
- [ ] **핵심 기능 구현:**
  - **밸브 인터랙티브 시뮬레이터:** HTML5 Canvas 기반으로 흐르는 파티클 렌더링. 마우스 드래그/스크롤에 따라 노브가 회전하고 파티클 속도(Flow Rate)와 압력 수치 게이지가 변하며, 과압(Warning) 시 경고 애니메이션(Orange Pulse) 표시.
  - **최초 접속 튜토리얼:** 로컬스토리지(`proval-visited`) 확인 후 최초 실행 시 팝업을 노출하고, 이후엔 숨김. 우측 상단 '사용법' 버튼을 클릭하면 다시 모달이 떠오름.
  - **다크/라이트 테마:** 부드러운 CSS transition을 이용해 테마 변환 스위치 구현.
  - **미니 밸브 성향 퀴즈:** MBTI 스타일 3문항 팝업 형태의 퀴즈 로직 및 결과 공유용 카드 컴포넌트 구현.
  - **푸터 명시 요건:**
    ```text
    Developed by
    AI 코디네이터 임정훈 소장 (Demian)

    FLOW: AX디자인연구소
    사람과 일의 흐름을 디자인합니다
    - 홈페이지: https://flowdesign.ai.kr

    COPYRIGHT © FLOW: AX디자인연구소 ALL RIGHTS RESERVED
    ```
- [ ] `docs/09-WALKTHROUGH.md` 파일에 변경 사항과 구현 기록 누적

### Phase 6: Verify
- [ ] 수락 기준 및 모바일/태블릿/데스크톱 반응형 동작 체크 → `docs/10-VERIFICATION.md` 작성
- [ ] Canvas 렌더링 프레임 드랍 현상 여부 및 터치 드래그 동작 여부 검증
- [ ] 결함 발견 시 수정 내역 기록 → `docs/11-DEFECT-LOG.md` 작성 (필요 시)

### Phase 7: Release
- [ ] 배포 및 최종 웹 프리뷰 기능 검증
- [ ] `docs/12-RELEASE-NOTES.md` 작성

---

## 🎨 시각화 산출물 (Max가 함께 생성)
- [ ] 시스템 아키텍처 HTML 카드 다이어그램 (Claude Cowork 스타일) 생성
- [ ] Mermaid 다이어그램 추가

---

## 📝 완료 후 Notion 백업 (반드시 실행)
작업이 완료되면 `AX-SHARED-WORKFLOW.md` 규칙에 따라 노션 백업 3단계를 수행하세요:
1. `Antigravity > Output > proval-landing` 폴더 페이지 확인/생성
2. 해당 페이지 하위에 `[2026-06-04] PROVAL Landing Page — [유형]` 페이지 저장
3. Output Dashboard DB(ID: `b0528b70-aeea-4e28-91a0-81310f689335`)에 작업 행 등록
