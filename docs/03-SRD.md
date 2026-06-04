---
title: PROVAL 회사 소개 랜딩페이지 SRD (System Design & DDD)
project: proval-landing
phase: 3-DESIGN
owner: Eva
status: draft
created: 2026-06-04
updated: 2026-06-04
version: 1.0
---

# PROVAL 회사 소개 랜딩페이지 — System Requirements Document

## 1. 시스템 아키텍처 (구조도)

```mermaid
graph TD
    User([USER]) --> UI[Front-end HTML5/CSS3/JS Webpage]
    subgraph UI Components
        TUT[Tutorial Modal]
        NAV[Navigation & Theme Switcher]
        SIM[Valve Interactive Simulator]
        BENTO[Bento Product Cards]
        QUIZ[Mini Valve Quiz]
    end
    UI --> TUT
    UI --> NAV
    UI --> SIM
    UI --> BENTO
    UI --> QUIZ
    
    subgraph Core Engine
        EngineJS[app.js - State Manager]
        CanvasJS[Canvas Fluid Particle Renderer]
    end
    SIM --> EngineJS
    EngineJS --> CanvasJS
```

---

## 2. 기술 스택
| 레이어 | 기술 | 선정 이유 |
|--------|------|----------|
| **Core Structure** | HTML5 (Semantic Markup) | 검색 엔진 최적화(SEO) 및 접근성 보장. |
| **Logic & State** | Vanilla JS (ES6+) | 단일 페이지의 가벼운 인터랙션 구현에 최적. 의존성 최소화. |
| **Styling & Layout**| Vanilla CSS / TailwindCSS | 현대적인 벤토 레이아웃 및 힙한 네온 디자인 토큰 적용. |
| **Rendering** | HTML5 Canvas API | 밸브 유체의 흐름(파티클 애니메이션)을 고성능(60FPS)으로 구현. |

---

## 3. 도메인 모델 (DDD)

### Bounded Contexts
1. **Simulation Bounded Context**: 밸브의 개폐 컨트롤러 상태를 수신하고 Canvas에 유체 흐름 속도/색상을 조율하는 핵심 영역.
2. **Product Catalog Bounded Context**: 프로발의 5가지 핵심 제품군과 기술 설명 카드를 노출하고 호버 효과를 다루는 영역.
3. **Tutorial Bounded Context**: 최초 방문 이력을 쿠키/로컬스토리지에 저장하여 튜토리얼 팝업 활성화 여부를 결정하는 영역.
4. **Quiz Bounded Context**: 방문자의 성향(MBTI 스타일)에 따른 최적 밸브 추천 게임 로직을 담당하는 영역.

### Ubiquitous Language (유비쿼터스 랭귀지)
- `Valve Knob`: 사용자가 직접 조작할 수 있는 밸브 레버/노브 인터페이스.
- `Flow Rate`: 밸브의 열림 정도에 비례하여 흘러가는 유체의 유속.
- `Bento Grid`: 다채로운 정보를 세련되게 담는 직사각형 격자형 컴포넌트.
- `Technical Neon Theme`: 다크 모드 시 네온 그린과 일렉트릭 블루가 어우러진 미래지향적 UI 테마.

---

## 4. 이벤트 스토밍 (Event Storming)

### 핵심 도메인 이벤트 및 커맨드

| 이벤트 (Event) | 유발 커맨드 (Command) | 액터 (Actor) | 정책 / 시스템 반응 (Policy) |
|---|---|---|---|
| **TutorialShown** | `OpenLandingPage` | 시스템 | 로컬스토리지에 접속 기록이 없으면 튜토리얼 모달을 화면에 표출한다. |
| **TutorialSkipped** / **TutorialCompleted** | `SkipTutorial` / `CompleteTutorial` | 방문자 | 튜토리얼을 닫고 로컬스토리지에 `proval-visited=true`를 기록한다. |
| **ValveKnobRotated** | `RotateKnob` | 방문자 | 노브 각도(또는 슬라이더 값)를 분석하여 `Flow Rate` 상태값을 실시간 업데이트한다. |
| **FlowRateUpdated** | `CalculateFlowStats` | 시스템 | 변경된 `Flow Rate`에 따라 Canvas 파티클의 이동 속도를 비례 가속/감속하고 오디오/비주얼 효과를 변형한다. |
| **ThemeToggled** | `ToggleTheme` | 방문자 | CSS 변수(`--bg-color`, `--neon-color`)를 스왑하여 라이트/다크 모드 디자인 토큰을 전체 적용한다. |
| **QuizResultGenerated** | `SubmitQuizAnswers` | 방문자 | 선택 항목의 합산을 통해 "고압 가스형 밸브(전투적)", "완벽 통제형 글로브(계획적)" 등 재미있는 결과 카드를 출력한다. |

---

## 5. 핵심 컴포넌트 상태 정의

### `SimulatorState` (app.js)
```javascript
const SimulatorState = {
  isValveOpen: false,       // 밸브 완전 개방 여부
  openRatio: 0.2,           // 0.0 (완전 닫힘) ~ 1.0 (완전 열림)
  flowVelocity: 1.5,        // 파티클 기본 속도
  systemPressure: 80,       // 파티클 가속에 따른 압력 지수
  isOverloaded: false,      // 과압(Warning) 발생 여부 (openRatio > 0.95 일 때 경고 펄스 활성화)
};
```

---

## HISTORY
- 2026-06-04 v1.0 초안 작성 (Eva)
