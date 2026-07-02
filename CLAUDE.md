# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 언어 및 작성 규칙

- **응답 언어**: 한국어
- **코드 주석**: 한국어
- **커밋 메시지**: 한국어 (예: `feat: 네비게이션 바 반응형 추가`)
- **문서**: 한국어
- **변수명 / 함수명**: 영어 (코드 표준 준수)

---

## 프로젝트 개요

HTML, CSS, JavaScript(Vanilla), TailwindCSS로 구성된 **개발자 포트폴리오 이력서 싱글 페이지 앱(SPA)**.  
빌드 도구 없이 CDN 기반으로 동작하며, 브라우저에서 `index.html`을 직접 열거나 로컬 서버로 실행한다.

---

## 로컬 실행

빌드 과정 없음. 아래 중 하나로 실행:

```bash
# VS Code Live Server 확장 사용 (권장)
# index.html 우클릭 → "Open with Live Server"

# Python 내장 서버
python -m http.server 8080

# Node.js가 설치된 경우
npx serve .
```

---

## 폴더 구조

```
claude-code-mastery/
├── index.html          # 진입점 — 모든 섹션 포함
├── css/
│   └── style.css       # 커스텀 CSS (TailwindCSS로 커버되지 않는 애니메이션 등)
├── js/
│   └── main.js         # 인터랙션 전체 (다크모드, 스크롤, 애니메이션)
├── assets/
│   ├── images/         # 프로필 사진, 프로젝트 썸네일
│   └── icons/          # SVG 아이콘
├── ROADMAP.md          # 개발 단계별 계획
└── CLAUDE.md           # 이 파일
```

---

## 아키텍처

### HTML (`index.html`)
- 섹션 순서: `#hero` → `#about` → `#skills` → `#experience` → `#projects` → `#education` → `#contact`
- TailwindCSS는 CDN(`<script src="https://cdn.tailwindcss.com">`)으로 로드
- 외부 폰트: Google Fonts (Noto Sans KR, Inter)
- 다크모드: `<html class="dark">` 토글 방식 (`darkMode: 'class'`)

### JavaScript (`js/main.js`)
단일 파일에 모든 기능을 모듈 패턴 없이 구성:
- **다크모드**: `localStorage`로 상태 유지, `html` 태그에 `dark` 클래스 토글
- **스크롤 애니메이션**: `IntersectionObserver`로 섹션 진입 시 클래스 추가
- **타이핑 효과**: Hero 섹션 직함 텍스트 순환
- **네비게이션 하이라이트**: 현재 뷰포트 섹션에 해당하는 nav 링크 활성화
- **Back to Top**: 스크롤 위치 기준으로 버튼 표시/숨김

### CSS (`css/style.css`)
TailwindCSS로 처리할 수 없는 항목만 작성:
- 타이핑 커서 애니메이션 (`@keyframes blink`)
- 스크롤 애니메이션 초기 상태 및 진입 상태 클래스 (`.fade-in`, `.slide-up`)
- 스킬 프로그레스 바 트랜지션

---

## 디자인 시스템

TailwindCSS `tailwind.config` 인라인 설정으로 커스텀 색상 정의:

```js
// index.html 내 <script> 블록
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',   // blue-500
        accent:  '#8B5CF6',   // violet-500
      }
    }
  }
}
```

| 토큰 | 라이트 | 다크 |
|------|--------|------|
| Background | `white` | `slate-900` |
| Surface | `slate-50` | `slate-800` |
| Text | `slate-800` | `slate-100` |
| Primary | `blue-500` | `blue-400` |
| Accent | `violet-500` | `violet-400` |

---

## 커밋 컨벤션

```
feat: 새로운 기능
fix: 버그 수정
style: 레이아웃/디자인 변경 (로직 무관)
refactor: 코드 구조 개선
docs: 문서 수정
chore: 설정, 빌드 관련
```

---

## 주요 외부 리소스 (CDN)

- TailwindCSS: `https://cdn.tailwindcss.com`
- Devicons (기술 스택 아이콘): `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css`
- Google Fonts: `https://fonts.googleapis.com`
