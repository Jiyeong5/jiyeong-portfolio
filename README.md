# JIYEONG. — A Living Archive

OH JIYEONG 개인 브랜딩 및 학생성장스토리 e-포트폴리오 웹사이트 (V1.0)  
React + TypeScript + Vite 기반의 정적 프런트엔드 웹사이트이며, 한국어(기본)·영어·간체 중국어 3개 국어 전환과 GitHub + Vercel 정적 배포를 지원합니다.

---

## 1. 로컬 실행 방법 (Local Development)

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행 (http://localhost:3000)
npm run dev

# 3. 프로덕션 빌드 검증
npm run build

# 4. 빌드 결과 로컬 미리보기
npm run preview
```

---

## 2. 콘텐츠 데이터 파일 경로 (Data & Localization)

서버나 데이터베이스 없이 `src/data/`와 `src/locales/` 파일만 수정하면 웹사이트의 모든 텍스트, 프로젝트, 학업, 연구, 경험, 아카이브 항목이 자동 반영됩니다.

| 파일 경로 | 설명 |
|---|---|
| `src/locales/ko.ts`, `en.ts`, `zh.ts` | 한국어·영어·간체 중국어 UI 문구, 헤더, 푸터, 섹션 제목 및 안내 문구 |
| `src/data/profile.ts` | 프로필 기본 정보, 3개 전공, About Me 3개 국어 전문, 성장 지표, 연도별 타임라인, 핵심 가치관(求是创新), 목표(단기/장기), 공학 너머의 나 |
| `src/data/academics.ts` | 학기별 성적, 누적 학점 시계열, 13개 학점 취득 현황 행, AI에이전트개발전공 비합산 안내, 전공별 선택 수강 과목 |
| `src/data/projects.ts` | 8개 프로젝트 데이터 (대표 3개: `hunmin`, `wheelchair`, `songul` + 5개 프로젝트), 이미지 및 링크 슬롯 |
| `src/data/research.ts` | 논문 스터디 및 MuJoCo 실습 기록 5건 (진행 상태 및 상세 학습 메모) |
| `src/data/experiences.ts` | 주요 활동, 장학 이력, 수상 및 본선 선정, 어학·자격, 국제교류 경험 |
| `src/data/contact.ts` | 공개 이메일, 외부 링크(GitHub/LinkedIn/Naver), 공개용 PDF 문서 경로 |
| `src/data/archive.ts` | 프로젝트·학업·경험·수상·연구 데이터를 단일 소스로 통합하여 아카이브 목록 생성 |

---

## 3. 이미지 및 PDF 문서 교체 방법 (Assets & Documents)

미제공 파일은 현재 `null`로 처리되어 있으며, 이미지가 없는 경우 CSS/SVG 기술 그래픽 카드로 렌더링되고 링크가 없는 버튼은 자동으로 숨겨집니다.

### 프로젝트 이미지 추가
1. 이미지 파일을 `public/images/` 폴더에 넣습니다 (예: `public/images/hunmin-ui.png`).
2. `src/data/projects.ts`에서 해당 프로젝트의 `media` 배열에 경로를 추가합니다:
   ```ts
   media: [
     {
       src: '/images/hunmin-ui.png',
       caption: { ko: '훈민청음 UI 화면', en: 'Hunmincheongeum UI', zh: 'Hunmincheongeum 界面' }
     }
   ]
   ```

### 프로젝트 GitHub / PPT / Live Demo 링크 추가
`src/data/projects.ts`의 해당 프로젝트 `links` 객체에서 `null`을 실제 URL로 교체하면 상세 페이지 버튼이 자동으로 표시됩니다:
```ts
links: {
  github: 'https://github.com/your-id/repo',
  demo: 'https://your-demo-url.com',
  slides: '/documents/hunmin-slides.pdf',
}
```

### 공개용 CV PDF 및 외부 프로필 추가
1. 전화번호·학번·생년월일·원본대조번호·성적증명서 원본 등 민감정보를 제거한 공개용 PDF를 `public/documents/` 폴더에 저장합니다.
2. `src/data/contact.ts`에서 `cvPdfUrl`, `githubUrl`, `linkedinUrl`, `naverEmail`의 `null` 값을 실제 경로나 URL로 변경하면 연락처 페이지 및 푸터에 즉시 활성화됩니다.

---

## 4. Vercel 배포 방법 (GitHub & Vercel)

1. 이 저장소를 GitHub Repository에 push 합니다.
2. [Vercel](https://vercel.com)에 로그인 후 **Add New → Project**에서 해당 GitHub 저장소를 선택합니다.
3. 기본 Vite 프리셋을 확인합니다:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. `vercel.json`에 SPA rewrite 규칙이 이미 포함되어 있어 `/projects/hunmin`, `/academics` 등의 직접 URL 접속 및 새로고침이 정상 동작합니다.
5. **Deploy**를 클릭하여 배포를 완료합니다.

---

## 개인정보 및 공개 원칙
- 원본 성적증명서, 학생증, 학번, 생년월일, 원본대조번호, 개인 전화번호, 팀원 개인정보는 저장소 및 공개 웹사이트에 포함하지 않습니다.
