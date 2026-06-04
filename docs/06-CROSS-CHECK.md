---
title: PROVAL 회사 소개 랜딩페이지 Cross Check
phase: 3-DESIGN (Gate G3)
owner: Eva
status: draft
created: 2026-06-04
updated: 2026-06-04
version: 1.0
---

# Cross Check — 정합성 검증 (G3 Gate)

본 문서는 기획 요구사항(PRD)과 시스템 설계(SRD) 간의 완전한 추적성(Traceability)과 정합성을 검증하기 위해 작성되었습니다.

---

## 1. 정합성 검증 체크리스트

| # | 검증 항목 | SRD 반영 위치 | 결과 | 비고 |
|---|---|---|---|---|
| 1 | **밸브 시뮬레이션 요구사항 (US-002)**<br>스크롤/드래그를 통해 파티클 변화 구현 여부 | §4. Event Storming (`ValveKnobRotated` → `FlowRateUpdated` 이벤트 정의)<br>§5. `SimulatorState` (openRatio 및 flowVelocity 상태 정의) | ✅ | Canvas API를 통한 실시간 파티클 제어로 구현 예정. |
| 2 | **최초 접속 튜토리얼 (US-003, FR-001)**<br>슬라이드 팝업 가이드 및 사용법 상시 버튼 | §3. DDD `Tutorial Bounded Context` 정의<br>§4. Event Storming (`TutorialShown`, `TutorialSkipped` 등 쿠키/로컬스토리지 기록 설계) | ✅ | 로컬스토리지 key `proval-visited` 검증. |
| 3 | **반응형 벤토 제품 카드 (US-006, FR-003)**<br>5대 제품 회전 카드 구성 | §3. DDD `Product Catalog Bounded Context` 정의<br>§2. 기술 스택 (Tailwind Grid 기반 레이아웃 명세) | ✅ | CSS 3D Transform을 이용해 힙한 인터랙션 구현. |
| 4 | **테마 전환 요구사항 (US-005, FR-004)**<br>라이트/다크 모드 실시간 토글 | §4. Event Storming (`ThemeToggled` 이벤트 및 CSS 변수 활용 정책 정의) | ✅ | 시스템 다크/라이트 테마 자동 인지 및 수동 토글 지원. |
| 5 | **비기능 요구사항: 로드 타임 및 최적화 (NFR-001)**<br>로드 타임 1.5초 이하 | §2. 기술 스택 (무거운 라이브러리를 지양하고 Vanilla HTML/CSS/JS + Canvas 활용) | ✅ | JS 프레임워크 없는 정적 서빙 및 CSS 가속 적용. |
| 6 | **푸터 및 저작권 명시 (필수 요건)**<br>임정훈 소장 & FLOW 로고 및 저작권 노출 | §2. 기술 스택 (HTML5 시맨틱 <footer> 요소에 기재 계획 정의) | ✅ | PRD §6의 푸터 가이드라인에 맞춘 HTML 마크업 반영 예정. |

---

## 2. 검증 결과
- [x] **PASS** — 모든 필수/선택 요구사항이 시스템 사양 및 상태 정의에 1:1로 매핑되었으며, G3 게이트를 통과하여 **Phase 4 (Decompose / Max 프롬프트 래핑)** 및 **Phase 5 (Build)**로의 진입을 승인합니다.

---

## HISTORY
- 2026-06-04 v1.0 초안 작성 (Eva)
