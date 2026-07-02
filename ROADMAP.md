# 개발자 포트폴리오 이력서 앱 ROADMAP

## 프로젝트 개요
HTML, CSS, JavaScript, TailwindCSS를 활용한 개발자 포트폴리오 이력서 웹앱

---

## 기술 스택
- **HTML5** — 시맨틱 마크업 구조
- **CSS3** — 커스텀 애니메이션 및 스타일
- **JavaScript (Vanilla)** — 인터랙션 및 동적 콘텐츠
- **TailwindCSS** — 유틸리티 기반 스타일링

---

## 이력서 구성 섹션

### 1. Hero (프로필)
- 이름: 홍길동
- 직함: Frontend / Full-Stack Developer
- 한 줄 소개: "사용자 경험을 고민하는 개발자"
- CTA 버튼: 이력서 다운로드 / 연락하기

### 2. About (소개)
- 간략한 자기소개 (3~4문장)
- 개발 철학 또는 목표

### 3. Skills (기술 스택)
- Frontend: HTML, CSS, JavaScript, React, TailwindCSS
- Backend: Node.js, Express, Python
- Database: MySQL, MongoDB
- Tools: Git, GitHub, VS Code, Figma

### 4. Experience (경력)
- 회사명 / 직책 / 재직 기간
- 주요 업무 및 성과 (bullet points)

### 5. Projects (프로젝트)
- 프로젝트명, 설명, 사용 기술, GitHub/배포 링크
- 프로젝트 썸네일 이미지

### 6. Education (학력)
- 학교명 / 전공 / 졸업연도

### 7. Contact (연락처)
- 이메일, GitHub, LinkedIn
- 간단한 문의 폼 (선택)

---

## 개발 로드맵

### Phase 1 — 프로젝트 셋업 (Day 1)
- [ ] 폴더 구조 생성
  ```
  resume-app/
  ├── index.html
  ├── css/
  │   └── style.css
  ├── js/
  │   └── main.js
  ├── assets/
  │   ├── images/
  │   └── icons/
  └── ROADMAP.md
  ```
- [ ] TailwindCSS CDN 또는 CLI 설정
- [ ] 기본 HTML 뼈대 작성
- [ ] Google Fonts 연결 (Noto Sans KR, Inter 등)

### Phase 2 — 레이아웃 & 디자인 (Day 2~3)
- [ ] 반응형 네비게이션 바 (모바일 햄버거 메뉴 포함)
- [ ] Hero 섹션 — 타이핑 애니메이션 효과
- [ ] 각 섹션 레이아웃 (Grid / Flex)
- [ ] 다크모드 / 라이트모드 토글
- [ ] 컬러 팔레트 및 타이포그래피 정의

### Phase 3 — 콘텐츠 작성 (Day 4)
- [ ] 프로필 정보 입력
- [ ] 기술 스택 아이콘 및 레벨 바 구현
- [ ] 경력 타임라인 UI
- [ ] 프로젝트 카드 컴포넌트
- [ ] 학력 섹션

### Phase 4 — 인터랙션 & 애니메이션 (Day 5~6)
- [ ] 스크롤 진입 애니메이션 (Intersection Observer API)
- [ ] 스킬 프로그레스 바 애니메이션
- [ ] 스무스 스크롤 네비게이션
- [ ] 프로젝트 카드 호버 효과
- [ ] 페이지 로딩 애니메이션

### Phase 5 — 기능 구현 (Day 7)
- [ ] 이력서 PDF 다운로드 버튼 연결
- [ ] 다크/라이트 모드 로컬스토리지 저장
- [ ] 상단으로 스크롤 버튼 (Back to Top)
- [ ] 현재 섹션 하이라이트 네비게이션

### Phase 6 — 최적화 & 배포 (Day 8)
- [ ] 이미지 최적화 (WebP 변환, lazy loading)
- [ ] 접근성 개선 (aria-label, 키보드 탐색)
- [ ] SEO 메타태그 설정
- [ ] Lighthouse 성능 점수 확인 (목표: 90+)
- [ ] GitHub Pages 또는 Netlify 배포
- [ ] 커스텀 도메인 연결 (선택)

---

## 디자인 가이드

### 컬러 팔레트
| 용도 | 라이트 | 다크 |
|------|--------|------|
| Primary | `#3B82F6` (blue-500) | `#60A5FA` (blue-400) |
| Background | `#FFFFFF` | `#0F172A` (slate-900) |
| Surface | `#F8FAFC` (slate-50) | `#1E293B` (slate-800) |
| Text | `#1E293B` (slate-800) | `#F1F5F9` (slate-100) |
| Accent | `#8B5CF6` (violet-500) | `#A78BFA` (violet-400) |

### 반응형 브레이크포인트 (TailwindCSS 기본값)
- `sm`: 640px 이상
- `md`: 768px 이상
- `lg`: 1024px 이상
- `xl`: 1280px 이상

---

## 참고 라이브러리 (선택사항)
- [AOS](https://michalsnik.github.io/aos/) — 스크롤 애니메이션
- [Typed.js](https://mattboldt.com/demos/typed-js/) — 타이핑 애니메이션
- [Devicons](https://devicon.dev/) — 기술 스택 아이콘

---

## 완료 기준 (Definition of Done)
- [ ] 모바일(375px), 태블릿(768px), 데스크탑(1280px) 모두 정상 표시
- [ ] 다크/라이트 모드 전환 동작
- [ ] 스크롤 애니메이션 동작
- [ ] Lighthouse Performance 90+
- [ ] 배포 URL 동작 확인
