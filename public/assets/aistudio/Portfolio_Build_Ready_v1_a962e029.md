# Google AI Studio — 제출용 V1.0 구현 프롬프트

첨부한 Gertin Webflow 전체 페이지 캡처 이미지는 디자인 레퍼런스이며, 함께 제공한 Master_Portfolio_v1.md는 공개 웹사이트에 사용할 콘텐츠의 기준이다. 이 두 자료를 사용해 OH JIYEONG의 개인 브랜딩 및 학생성장스토리 e-포트폴리오 웹사이트를 실제 실행 가능한 코드로 생성해줘. GitHub에 저장하고 Vercel에 배포할 예정이다. 지금은 공모전 제출용 V1.0이므로 디자인과 핵심 기능을 우선 완성하고 추후 자료를 교체하기 쉽게 만들어줘.

## 1. 디자인 (가장 중요한 기준)
- Gertin (https://gertin.webflow.io/)의 첨부 캡처에서 볼 수 있는 전체적인 레이아웃, 넓은 여백, 구름 및 보라·분홍 그라데이션, 서체 대비, 카드 배치, 부드러운 모션을 참고해 독자적인 디자인을 구현해줘. 원본의 독점 코드·이미지를 그대로 복제하지 말 것.
- 평범한 관리자 대시보드나 노션 스타일이 아니라, 감각적이고 정돈된 에디토리얼 개인 웹사이트. 학점 표는 메인에서 요약, 학업 상세 페이지에서 충분히 제공.
- Brand JIYEONG. / A Living Archive. 이름 OH JIYEONG. 제목은 원본에 있는 언어별 문구를 변경하지 말 것.
- #211B2C, #9273C9, #E5DAFA, #F7E5EF, #FAF9FC를 참고하되 첨부 디자인에 자연스럽게 적용. 영어는 산세리프와 세리프 강조, 한국어와 중국어는 가독성 좋은 해당 언어 글꼴 사용. 과한 애니메이션 금지, prefers-reduced-motion 적용.
- 실제 사진이 없는 영역은 CSS 그라데이션과 간단한 기술 아이콘/타이포그래피로 완성된 카드처럼 구성. 이미지가 없는 경우 깨진 이미지나 가짜 프로필 사진을 만들지 말 것.

## 2. 페이지와 홈 섹션
상단 메뉴: Home, About, Academics, Projects, Research, Experiences, Archive, Contact. Academics와 Experiences는 분리. 한국어 기본, 영어/간체 중국어 선택 버튼은 우측 상단에 고정.

홈 스크롤 순서 (Gertin 섹션 매핑):
1. Hero: 확정 제목, 이름, 3개 전공, 연구 키워드, 프로젝트 탐색 CTA.
2. Affiliations: BUFS, MODULABS, SISU, Kaplan 등 실제 교육 경험 기관명 (로고 없으면 텍스트 워드마크). 제휴처럼 표기하지 말 것.
3. About Me: 자기소개 요약과 3개 전공; 상세 페이지로 연결.
4. My Growth in Numbers: GPA 4.42, 백분율 99.20, 확정 학점 103, 전공 3, 프로젝트 8, 언어 3, TOEIC 880, 장학 이력 2. 성적 기준일 2026-10-05.
5. My Growth Journey: 2024 Discover, 2025 Explore, 2026 Build, 2027 Advance (목표), 학년별 타임라인.
6. Academic Progress: 학점 진행률, 전공별 현황 요약, 상세 Academics 버튼.
7. Beyond the Classroom: 비교과/국제교류/어학/경력 요약, Experiences 버튼.
8. Expertise & Research Interests: 기술 카드 그리드, 학습·관심과 프로젝트 경험 구분.
9. Featured Projects: 훈민청음, 전동휠체어, SonGul; 각 상세 및 전체 8개 목록 연결.
10. Honors & Achievements: 실제 장학·수상 카드, 본선 선정과 수상 분리.
11. Research & Learning Notes: 논문 학습 및 MuJoCo 실습 카드, 진행 상태 표기.
12. Beyond Engineering: 국제교류, 예술, 멘토링 아코디언.
13. My Goals & Vision: Gertin 가격표 대신 단기/장기 목표 토글, 미래 계획임을 표시.
14. My Core Values: 求是创新 네 글자를 독립 카드(Inquire, Verify, Create, Evolve)로 표현.
15. Contact & Documents: 이메일, 실제 등록된 링크 및 문서만 제공, 마지막 그라데이션과 푸터.

## 3. 기능 및 상세 페이지
- About: 세 언어 자기소개 전문, 성장 타임라인, 전공, 핵심 가치, 목표.
- Academics: 학기별 성적 그래프, 누적 학점 그래프, 학점 취득 현황 테이블(완료 여부/구분/영역/기준학점/취득학점/잔여학점/달성률), 전체/미충족/전공/교양 필터, 전공별 과목 탭. 수치는 원본 표만 사용. 103학점에 2026-2 미확정 성적 24학점을 더하지 말 것. AI Agent 관련 3학점은 이미 자유선택 13학점에 포함, 중복 합산 금지. AI Agent 전공 인정학점 및 졸업요건은 미확인. 120학점은 이전 사정표의 총학점 기준이며 85.8%를 졸업 가능 여부로 해석하지 말 것.
- Experiences: 비교과/경력/국제교류/수상/장학/어학·자격, 자료에 있는 내용만. TOEIC 880만 공인 어학 점수로 표시. 한국어·영어·중국어만 표시.
- Projects: 정확히 8개 카드와 검색, 카테고리 필터, 각 카드 클릭 시 독립 상세 페이지. 상세에는 개요, 기술 키워드, 제공된 개인 기여와 성과만 표시. 상세 정보 미제공 필드는 숨김. 나중에 사진·GitHub·PPT·Live Demo를 추가할 수 있게 설계.
- Research: 논문 학습 및 실험 기록을 목록과 상세로 탐색. 논문 저자나 연구 완료인 것처럼 표현하지 말 것.
- Archive: 같은 데이터에서 프로젝트·학업·경험·수상·연구 항목을 불러와 검색/카테고리/연도 필터 제공. 날짜 없는 기록은 연도 미확인 상태로 처리.
- Contact: 공개 확인된 주소와 URL만 활성화. CV나 LinkedIn/GitHub/Naver 정보가 없으면 버튼 숨김; 가짜 URL, #, 로컬 file:// 경로 금지.

## 4. 3개 국어 (반드시 실제 작동)
- 기본 한국어, 한국어 / EN / 中文 토글. 선택 값 localStorage에 저장하여 새로고침 및 상세 페이지에서도 유지. document.documentElement.lang 갱신.
- 실시간 번역 API 없이 원본의 KO/EN/ZH 텍스트를 별도 locale 객체 및 데이터 파일로 저장. 추가 UI 문구도 한국어/영어/간체 중국어 정적 번역을 작성하여 저장할 것.
- 제목, 메뉴, 본문, 학업 표 헤더/교과목, 필터, 상태, 오류 문구, 상세 페이지, 목표, 푸터, 버튼까지 모두 전환. 고유 브랜드명·기술명·성적 등은 필요한 경우 동일하게 유지.
- 언어 변경 시 현재 페이지와 검색/필터 상태가 유지되도록 구현. 한국어/중국어에 적합한 줄바꿈과 영어 제목의 반응형 크기 적용.

## 5. 기술 구조 및 배포
- React + TypeScript + Vite 기반의 정적 프런트엔드로 구현. 서버, DB, 인증, 생성형 AI API, Gemini 키를 사용하지 않는다.
- src/components, src/pages, src/data, src/locales로 분리. 이미지 경로는 public/images, 공개 PDF는 public/documents. 준비되지 않은 파일은 null 처리하고 조건부 렌더링. 새 기록은 데이터만 수정해 반영 가능해야 한다.
- React Router를 쓰는 경우 Vercel SPA rewrite를 vercel.json에 포함하거나, 안전한 해시 라우팅을 사용해 직접 URL 접속과 새로고침이 동작하도록 한다.
- 모바일, 태블릿, PC 반응형. 키보드 조작 가능, 적절한 대비, 실제 링크, aria-label/alt, 표 가로 스크롤 처리.
- package.json에 dev, build, preview 스크립트를 포함하고 Vercel에 정적 배포할 수 있도록 설정. npm run build가 성공해야 한다.
- GitHub에 올릴 README에 로컬 실행 방법, 이미지/문서 교체 방법, 콘텐츠 데이터 파일 경로, Vercel 배포 방법을 작성한다.

## 6. 검수 기준
- 원본 자료의 이름·수치·날짜·프로젝트 8개와 확정 슬로건을 변경하지 않는다.
- 미확인 수상, 평가 수치, 사진, 논문, 링크, 기관 인증을 생성하지 않는다. 학생증·성적증명서 원본, 학번·생년월일·원본대조번호·전화번호·팀원 개인정보를 공개 코드/사이트에 포함하지 않는다.
- 실제 작동하는 메뉴, 필터, 언어 토글, 세 프로젝트 상세, 8개 프로젝트 상세, 모바일 화면을 점검한다. 미완성 요소를 대량으로 만들지 않는다.
- 첫 버전은 사이트의 모든 기본 페이지를 생성하고, 사진/증빙/세부 정보는 추후 교체해도 전체 레이아웃과 기능이 깨지지 않도록 한다.

위 요구사항에 따라 계획만 설명하지 말고 실제 웹사이트 앱의 코드와 Preview를 생성해줘. 현재 작업 공간에 이미 포트폴리오 앱이 존재한다면 기존 코드와 디자인을 먼저 확인하고 필요한 부분만 수정해줘. 기존 정상 동작 기능을 삭제하지 말아줘.


---

# 아래는 구현에 사용할 실제 콘텐츠 데이터

# OH JIYEONG — A Living Archive

Version 1.0 | 콘텐츠 원본 | 2026-11-29

이 문서는 웹사이트 생성용 데이터이다. 아래 공개용 콘텐츠만 사용하며, 확인되지 않은 링크·사진·수치·공식 전공 요건은 임의 생성하지 않는다. KO / EN / ZH는 각각 한국어 / 영어 / 간체 중국어이다. 날짜, 수치, 식별자는 언어별로 공유한다.

## 1. Brand & profile

- Brand: JIYEONG.
- Subtitle: A Living Archive
- Name: 오지영 / OH JIYEONG / OH JIYEONG
- Title KO: 지식을 탐구하고, 가능성을 구현하다
- Title EN: Exploring Intelligence, Engineering Possibilities.
- Title ZH: 探索智能，创造可能。
- University: 부산외국어대학교 / Busan University of Foreign Studies / 釜山外国语大学
- Attendance: 2024.03 – 2028.02 (졸업 예정 / expected / 预计毕业)
- Primary major: 전자인공지능융합학과 / Electronic AI Convergence / 电子与人工智能融合
- Double major 1: 중국어학과 / Chinese / 汉语
- Double major 2: AI에이전트개발전공 / AI Agent Development / AI智能体开发
- Chinese and AI Agent Development English titles and all Chinese titles are descriptive translations pending institutional confirmation.
- Identity: 학부생 · Physical AI 및 로보틱스 연구 관심 / Undergraduate · Research interests in Physical AI & Robotics / 本科生 · 关注物理人工智能与机器人研究
- Hero tags: Physical AI, Robotics, Robot Learning, AI Agents, Electronics
- Header (KO | EN | ZH): 홈 | Home | 首页; 소개 | About | 关于我; 학업 | Academics | 学业发展; 프로젝트 | Projects | 项目经历; 연구 | Research | 研究探索; 경험과 성취 | Experiences | 经历与成就; 아카이브 | Archive | 个人档案; 연락처 | Contact | 联系方式.

## 2. About Me

### KO
저는 전자공학과 인공지능을 기반으로 지능형 시스템과 로보틱스를 탐구하고 있는 학부생입니다. 특히 인공지능이 물리적 세계를 이해하고 상호작용하는 과정에 관심을 두고, 로봇 학습과 지능형 제어 시스템에 대한 탐구를 이어가고 있습니다.

새로운 분야에 대한 호기심을 바탕으로 끊임없이 질문하며, 배운 지식을 실제 문제에 적용하고 구체적인 결과물로 발전시키는 과정에서 즐거움을 느낍니다. 다양한 AI 융합 프로젝트와 연구 활동을 통해 기술적 역량과 문제 해결 능력을 쌓고 있으며, 외국어 학습과 국제적 교류를 통해 세상을 바라보는 시야를 넓혀가고 있습니다.

전공의 경계에 머무르지 않고 서로 다른 학문과 기술, 언어와 문화를 연결하며 새로운 가능성을 발견하고자 합니다. 끊임없는 탐구와 도전을 통해 기술적 전문성과 융합적 사고를 겸비하고, 새로운 가치를 창출하는 연구자로 성장하는 것이 저의 목표입니다.

### EN
I am an undergraduate student exploring intelligent systems and robotics through electronics and artificial intelligence. I am particularly interested in how AI understands and interacts with the physical world, and I continue to deepen my understanding of robot learning and intelligent control systems.

Driven by curiosity about unfamiliar fields, I continuously ask questions and find fulfillment in applying what I have learned to real-world problems and transforming knowledge into tangible outcomes. Through interdisciplinary AI projects and research activities, I am developing my technical expertise and problem-solving skills while broadening my perspectives through language learning and international exchange.

Rather than confining myself to the boundaries of a single discipline, I seek to connect diverse academic fields, technologies, languages, and cultures to discover new possibilities. My goal is to grow into a researcher who combines technical expertise with interdisciplinary thinking and creates new value through continuous inquiry and challenges.

### ZH
我是一名以电子工程与人工智能为基础，探索智能系统与机器人技术的本科生。我尤其关注人工智能如何理解物理世界并与之交互，并持续深入学习机器人学习与智能控制系统。

怀着对未知领域的好奇心，我不断提出问题，并享受将所学知识应用于实际问题、转化为具体成果的过程。通过参与跨学科人工智能项目和研究活动，我不断积累技术能力，提升解决问题的能力，同时通过外语学习与国际交流拓宽自己的视野。

我希望突破单一专业的界限，将不同学科、技术、语言与文化相互连接，从中发现新的可能。通过持续探索与不断挑战，我希望成长为一名兼具专业技术能力与跨学科思维、能够创造新价值的研究者。

## 3. My Growth in Numbers / 숫자로 보는 나의 성장 / 数字见证成长

| Value | KO | EN | ZH |
|---|---|---|---|
| 4.42 / 4.50 | 누적 평점 | Cumulative GPA | 累计绩点 |
| 99.20 / 100 | 성적 백분율 | Academic percentage score | 百分制成绩 |
| 103 | 확정 취득학점 | Credits earned | 已获学分 |
| 3 | 전공 | Academic majors | 所学专业 |
| 8 | 프로젝트 기록 | Project records | 项目记录 |
| 3 | 사용·학습 언어 | Languages | 语言 |
| 880 | TOEIC | TOEIC score | TOEIC成绩 |
| 2 | 장학 이력 | Scholarships | 奖学金经历 |

Academic data source: official transcript issued 2026-10-05, through summer 2026. Percentage score is not a class percentile/rank. The 3 majors are user-confirmed; formal third-major graduation credit requirements remain unverified. TOEIC score supplied by owner; test date pending. Do not expose original transcript.

## 4. My Growth Journey / 학생성장스토리 / 成长历程

| Year | Theme | KO | EN | ZH |
|---|---|---|---|---|
| 2024 | Discover | 대학에 입학하여 공학과 AI의 기초를 배우고 언어와 문화에도 관심을 넓혔다. | Began university studies, building foundations in engineering and AI while exploring languages and cultures. | 进入大学，打下工程与人工智能基础，同时拓展对语言与文化的兴趣。 |
| 2025 | Explore | 연구실 활동과 전공 학습을 통해 이론을 실제 문제에 적용했다. 전동휠체어 프로젝트와 학부 TA 활동을 경험했다. | Applied academic knowledge to real problems through lab activities, a wheelchair assistance project and teaching assistant experience. | 通过实验室活动、电动轮椅辅助项目及助教经历，将理论应用于实际问题。 |
| 2026 | Build | AI 융합 프로젝트, 국제교류와 로보틱스 학습을 통해 기술적 관심을 구체화하고 연구 방향을 탐색하고 있다. | Developed interdisciplinary AI projects, engaged in international exchange and explored robotics to shape a research direction. | 通过跨学科AI项目、国际交流和机器人学习，逐步明确研究方向。 |
| 2027 | Advance | 로봇 학습과 지능형 제어에 대한 연구 역량을 강화하고 연구 인턴십 및 대학원 진학을 준비할 계획이다. | Plan to strengthen research skills in robot learning and intelligent control and prepare for research internships and graduate studies. | 计划提升机器人学习与智能控制研究能力，并为科研实习及研究生阶段做准备。 |

2027 is a plan, not completed. The reflections are editorial drafts for the owner to review.

## 5. Academics / 학업 / 学业发展

### Academic records

| Semester | Credits | GPA | Percentage | Rank |
|---|---:|---:|---:|---|
| 2024-1 | 17 | 4.31 | 98.10 | 223/1256 |
| 2024-2 | 13 | 4.50 | 100.00 | 109/1006 |
| 2024 summer | 3 | 4.50 | 100.00 | — |
| 2024 recognized | 1 | — | — | — |
| 2025-1 | 21.5 | 4.36 | 98.60 | 2/14 |
| 2025-2 | 19.5 | 4.40 | 99.00 | 1/10 |
| 2026-1 | 24 | 4.50 | 100.00 | 1/10 |
| 2026 summer | 4 | — (P) | — | — |
| Total | 103 | 4.42 | 99.20 | — |

Draw GPA trend using five regular semesters only; cumulative credits series: 34,55.5,75,99,103. The previous academic audit used 120 total credits as a graduation threshold. 103/120 = 85.8%; label this as total-credit progress under the earlier audit, not overall graduation eligibility. Earlier audit included 24 credits with no grades; do not count them as earned. Do not assume the third major's requirements are reflected in the earlier audit.

### Credit tracker

| Category KO / EN / ZH | Area KO / EN / ZH | Required | Earned |
|---|---|---:|---:|
| 교양 / General education / 通识教育 | 채플 / Chapel / 礼拜课程 | 2 | 2 |
| 교양 / General education / 通识教育 | PSC세미나 / PSC seminar / PSC研讨课 | 2 | 2 |
| 교양 / General education / 通识教育 | 세계시민 / Global citizenship / 全球公民 | 2 | 2 |
| 교양 / General education / 通识教育 | 리더십·기업가정신 / Leadership and entrepreneurship / 领导力与创业精神 | 2 | 2 |
| 교양 / General education / 通识教育 | 사회봉사 / Community service / 社会服务 | 1 | 1 |
| 교양 / General education / 通识教育 | 기초교양 / Foundational education / 基础通识 | 6 | 6 |
| 교양 / General education / 通识教育 | 균형교양 / Balanced general education / 综合通识 | 15 | 15 |
| 교양 / General education / 通识教育 | 글로벌소통역량 / Global communication / 全球沟通 | 6 | 6 |
| 기타 / Other / 其他 | 진로탐색 / Career exploration / 职业探索 | 2 | 2 |
| 기타 / Other / 其他 | 전공탐색 / Major exploration / 专业探索 | null | 6 |
| 제1전공 / Primary major / 第一专业 | 전자인공지능융합 / Electronic AI Convergence / 电子与人工智能融合 | 36 | 30 |
| 복수전공 / Double major / 双专业 | 중국어 / Chinese / 汉语 | 30 | 16 |
| 일반선택 / Free electives / 自由选修 | 자유선택 / Free electives / 自由选修 | null | 13 |

These 13 rows sum to 103 earned credits. Required values come from the prior audit and must be labeled provisional for the current three-major structure. AI Agent Development: 3 confirmed relevant course credits already included in free electives; 18 additional relevant credits listed in prior audit without grades. Show as separate non-additive information card, recognized major credits and required total pending. Do not add 3 to 103. Remaining = max(0, required-earned), progress = min(100, earned/required*100), null means not applicable, not zero. Graduation conditions, third-major requirements and first-major subcategory requirements need updated audit; no blanket graduation-complete statement.

### Coursework (KO | EN | ZH | term | credits | grade)

| KO | EN | ZH | Term | Credits | Grade |
|---|---|---|---|---:|---|
| 기초전자공학 | Fundamentals of Electronic Engineering | 电子工程基础 | 2024-2 | 3 | A+ |
| 반도체소자 | Semiconductor Devices | 半导体器件 | 2025-1 | 3 | A+ |
| 전자정보통신및인공지능개론 | Introduction to Electronics, Information and Communications, and AI | 电子信息通信与人工智能概论 | 2025-1 | 3 | A+ |
| 모바일코딩기초 | Fundamentals of Mobile Coding | 移动编程基础 | 2025-1 | 3 | A+ |
| 전자회로설계 | Electronic Circuit Design | 电子电路设计 | 2025-1 | 3 | A |
| 전자기학 | Electromagnetics | 电磁学 | 2025-2 | 3 | A |
| 광통신 | Optical Communications | 光通信 | 2025-2 | 3 | A+ |
| 인공지능프로그래밍 | AI Programming | 人工智能编程 | 2026-1 | 3 | A+ |
| 인공지능로봇설계 | AI Robot Design | 人工智能机器人设计 | 2026-1 | 3 | A+ |
| 인공지능로봇기술 | AI Robotics Technology | 人工智能机器人技术 | 2026-1 | 3 | A+ |
| 중국어발음과어휘 | Chinese Pronunciation and Vocabulary | 汉语语音与词汇 | 2025-2 | 3 | A+ |
| 영화로배우는중국문화 | Chinese Culture through Film | 影视中的中国文化 | 2026-1 | 3 | A+ |
| 현대중국어의이해 | Understanding Modern Chinese | 现代汉语概论 | 2026-1 | 3 | A+ |
| 중국어회화1 | Chinese Conversation I | 汉语会话Ⅰ | 2026-1 | 3 | A+ |
| International Summer Program in Chinese Studies | International Summer Program in Chinese Studies | 中国语言文化国际暑期项目 | 2026 summer | 4 | P |
| 클릭과대화로만드는다국어AI에이전트입문 | Introduction to Multilingual AI Agents | 多语言AI智能体入门 | 2026-1 | 3 | A+ |
| AI수학첫걸음(딥러닝기초수학) | Mathematics for Deep Learning | 深度学习数学基础 | 2026-2 | 3 | pending |
| 머신러닝과딥러닝기초 | Fundamentals of Machine Learning and Deep Learning | 机器学习与深度学习基础 | 2026-2 | 3 | pending |
| 딥러닝심화(추천시스템) | Advanced Deep Learning: Recommender Systems | 深度学习进阶：推荐系统 | 2026-2 | 3 | pending |
| 자연어처리기초 | Fundamentals of NLP | 自然语言处理基础 | 2026-2 | 3 | pending |
| 자연어처리심화 | Advanced NLP | 自然语言处理进阶 | 2026-2 | 3 | pending |
| AI모델배포및운영을위한MLOps기초 | MLOps Fundamentals for AI Model Deployment and Operations | AI模型部署与运维的MLOps基础 | 2026-2 | 3 | pending |
| 선형대수학 | Linear Algebra | 线性代数 | 2025-1 | 3 | A |

Course translations are descriptive; show original name as supplementary where useful. This is selected coursework, not a complete transcript. Categorize first ten as primary major, following five as Chinese, next seven as AI Agent-related, and linear algebra as free elective. Pending courses are not confirmed earned credits.

## 6. Experiences / 경험과 성취 / 经历与成就

### Selected experiences

| Date | KO | EN | ZH |
|---|---|---|---|
| 2024.04–12 | 미술학원 보조강사: 아동 미술수업 보조 및 작품 지도 | Assistant Art Instructor: supported children's art classes and provided feedback | 美术助教：协助儿童美术课程并指导作品 |
| 2025.03–2026.04 | 인공지능융합연구소: 머신러닝 학습 및 회로 실습 | AI Convergence research institute: machine learning study and circuit practice | 人工智能融合研究所：机器学习与电路实践 |
| 2025.09–12 | 신입생 PSC 세미나 학부 TA: 수업·과제 및 대학생활 적응 지원 | Undergraduate TA, Freshman PSC Seminar: supported classes, assignments and student adjustment | 新生PSC研讨课助教：协助教学、作业及大学生活适应 |
| 2026.03–06 | 청소년 꿈드림 진로 멘토링: 진로 탐색 및 목표 설정 지원 | Youth career mentoring: supported career exploration and goal setting | 青少年职业规划辅导：协助探索职业方向与设定目标 |
| 2026 | 다국어 AI 에이전트 개발 교육: AI 융합 프로젝트 및 실습 | Multilingual AI agent development program: interdisciplinary AI projects and practice | 多语言AI智能体开发课程：跨学科AI项目与实践 |

Label this as selected experiences, not the official university extracurricular completion list. Do not claim program completion unless documented.

### Scholarships

| Date | KO | EN | ZH |
|---|---|---|---|
| 2026.03–2027.12 | 국가우수장학금(이공계) | National Scholarship for Science and Engineering Excellence | 国家理工科优秀人才奖学金 |
| 2025 spring (CV) | 부산지역인재장학금(IT계열) | Busan Regional Talent Scholarship (IT Track) | 釜山地区人才奖学金（IT类别） |

### Honors

| Date | KO | EN | ZH |
|---|---|---|---|
| 2025 | PSC 학습공동체 최우수상(1위) | Grand Prize (1st Place), PSC Learning Community Program | PSC学习共同体项目最高奖（第一名） |
| 2026 | PSC 학생생활백서 공모전 은상 | Silver Award, PSC Student Life White Paper Competition | PSC学生生活白皮书竞赛银奖 |
| 2026 | AI Rookie 본선 100팀 선정 (수상 아님) | AI Rookie Competition — Top 100 finalist teams (selection, not award) | AI Rookie竞赛入围决赛百强团队（入围，非获奖） |
| date pending | 국제 e-Tandem 최우수상 | Top Excellence Award, International e-Tandem Program | 国际e-Tandem项目最高优秀奖 |
| 2026 | 청소년 꿈드림 진로 멘토링 우수멘토상 | Outstanding Mentor Award, Youth Career Mentoring | 青少年职业规划辅导优秀导师奖 |

The e-Tandem year differs across available records. Omit its year until confirmed. Award names in EN/ZH are descriptive unless official names are supplied.

### Languages & qualifications

| KO | EN | ZH |
|---|---|---|
| 한국어 — 모국어 | Korean — Native | 韩语 — 母语 |
| 영어 — TOEIC 880 | English — TOEIC 880 | 英语 — TOEIC 880 |
| 중국어 — 복수전공 | Chinese — Double major | 汉语 — 双专业 |
| Microsoft Certified: Azure AI Fundamentals (AI-900) | Microsoft Certified: Azure AI Fundamentals (AI-900) | Microsoft Azure AI 基础认证（AI-900） |

No other language scores or unsupported proficiency levels. TOEIC test date and certificate links pending.

### Global experiences

| KO | EN | ZH |
|---|---|---|
| 영국 Torquay, Kaplan International Languages 영어 어학연수 (CV: Winter 2025) | English language program at Kaplan International Languages, Torquay, UK (CV: Winter 2025) | 英国托基Kaplan英语语言课程（简历记载：2025年冬季） |
| 상해외국어대학교 여름 중국어 프로그램 (2026.07, 4학점 인정) | International Summer Program in Chinese Studies, Shanghai International Studies University (Jul 2026, 4 credits recognized) | 上海外国语大学汉语国际暑期项目（2026年7月，获认定4学分） |
| 국제 e-Tandem: 언어 및 문화 교류 | International e-Tandem: language and intercultural exchange | 国际e-Tandem：语言与跨文化交流 |

## 7. Expertise & Research Interests / 기술 역량 및 연구 관심 / 技术能力与研究兴趣

| KO | EN | ZH | Type and tags |
|---|---|---|---|
| Physical AI 및 로보틱스 | Physical AI & Robotics | 物理人工智能与机器人 | Research interests: VLA, Imitation Learning, Sim2Real, Robot Control |
| AI 에이전트 및 LLM | AI Agents & LLMs | AI智能体与大语言模型 | Project experience: RAG, Multi-Agent, Voice AI, browser automation |
| 전자공학 및 임베디드 시스템 | Electronics & Embedded Systems | 电子工程与嵌入式系统 | Project/course experience: Arduino, HC-SR04, Raspberry Pi, circuit design |
| 머신러닝 및 딥러닝 | Machine Learning & Deep Learning | 机器学习与深度学习 | Learning/project experience: Python, TensorFlow, scikit-learn, VLM |
| 데이터 과학 및 설명가능 AI | Data Science & Explainable AI | 数据科学与可解释人工智能 | Project experience: pandas, NumPy, EDA, SHAP |

Do not display invented skill percentages or label research interests as mastered technologies.

## 8. Projects / 프로젝트 / 项目经历

Exactly 8 project records in this release, according to owner's latest selection. Featured: hunmin, wheelchair, songul. Do not introduce additional CV projects automatically. The following summaries are based on existing discussion and CV; owner should validate before adding detailed claims. Do not invent results, dates, author roles or URLs.

### hunmin — AI Agent (featured, 2026, in development)
- KO: 훈민청음 — 디지털 취약계층의 복지정보 탐색과 웹 과업 수행을 돕는 음성 기반 AI 에이전트. 멀티 에이전트, RAG, 웹 자동화, 사용자 최종 승인 구조를 결합한다. 개인 기여: 멀티 에이전트 아키텍처 설계, 데이터 파이프라인 구성, 평가 프레임 및 지표 정의.
- EN: Hunmincheongeum — A voice-based AI agent designed to support welfare information discovery and web tasks for users facing digital accessibility barriers. Combines multi-agent orchestration, RAG, web automation and final user approval. My contributions: multi-agent architecture design, data pipeline organization and evaluation framework definition.
- ZH: Hunmincheongeum（训民清音）— 面向数字服务使用困难群体的语音AI智能体，支持福利信息查询及网页任务操作，结合多智能体协作、检索增强生成、网页自动化与用户最终确认。个人贡献：多智能体架构设计、数据流程构建及评估框架与指标定义。
- Tags: Multi-Agent, RAG, Voice AI, HITL, Browser Automation
- Asset key: hunmin; actual UI, poster, architecture, mascot when supplied.

### wheelchair — Embedded Systems (featured, 2025.09–12)
- KO: 전동휠체어 후방 보조 시스템 — Arduino와 초음파 센서를 활용해 후방 장애물을 감지하고 LCD로 거리 정보를 제공하는 보조 시스템. 시각화, 문서화 및 발표에 참여했다. PSC 학습공동체 최우수상.
- EN: Smart Rear-Assist System for Electric Wheelchairs — An Arduino-based rear obstacle detection system using ultrasonic sensing and LCD feedback. Contributed to system visualization, documentation and final presentation. Grand Prize, PSC Learning Community Program.
- ZH: 智能电动轮椅后方辅助系统 — 基于Arduino及超声波传感器检测后方障碍物，通过LCD反馈距离信息。参与系统可视化、文档整理及最终展示。获PSC学习共同体项目最高奖。
- Tags: Arduino, HC-SR04, LCD, Prototyping
- Asset key: wheelchair; original prototype photos when supplied.

### songul — Multimodal AI (featured, 2026.06–08 per CV)
- KO: SonGul — 외국인 한국어 학습자를 위한 손글씨 오류 탐지 및 설명형 피드백 서비스. 시각적 손글씨 특징과 문장 의미를 연결하고 RAG를 활용한다. 기획, 데이터 수집 및 모델 파이프라인 설계에 참여했다.
- EN: SonGul — A multimodal AI feedback system for Korean handwriting learners. Combines visual handwriting features and sentence semantics with RAG for explanatory feedback. Contributed to planning, data collection and model pipeline design.
- ZH: SonGul — 面向韩语学习者的多模态手写反馈系统，结合手写视觉特征、句子语义与检索增强生成，提供解释性反馈。参与项目策划、数据收集及模型流程设计。
- Tags: VLM, Handwriting, RAG, Multimodal AI
- Asset key: songul; actual UI and slides when supplied.

### vacancy — Machine Learning (2026)
- KO: 공공임대주택 장기공실 위험예측 — 공공임대 데이터 기반 장기공실 위험을 분석하고 예측 모델 및 설명가능 AI를 활용하는 프로젝트.
- EN: Long-Term Vacancy Risk Prediction for Public Rental Housing — A project analyzing vacancy risk through public rental housing data, predictive modeling and explainable AI.
- ZH: 公共租赁住房长期空置风险预测 — 利用公共租赁住房数据、预测模型与可解释人工智能分析长期空置风险。
- Tags: Predictive Modeling, SHAP, Public Data

### milking — Robotics & Control
- KO: 착유로봇 제어 설계 — 로봇의 인식과 제어를 연결하는 착유 시스템 설계 프로젝트. PID 제어와 시각 인식 기술을 학습하고 적용 가능성을 탐구했다.
- EN: Robotic Milking System Control Design — A design project exploring robotic perception and control, including PID control and visual perception.
- ZH: 挤奶机器人控制系统设计 — 探索机器人感知与控制的系统设计项目，涉及PID控制与视觉感知技术。
- Tags: PID, Robot Control, Vision

### ecg — Healthcare AI
- KO: ECG 심방세동 탐지 — 심전도 신호를 바탕으로 심방세동 탐지 모델을 탐구한 AI 프로젝트.
- EN: ECG-Based Atrial Fibrillation Detection — An AI project exploring detection of atrial fibrillation from ECG signals.
- ZH: 基于心电图的房颤检测 — 探索利用心电信号检测房颤的人工智能项目。
- Tags: ECG, Machine Learning, Healthcare AI

### contract — Legal AI
- KO: 외국인 근로계약서 분석 — OCR 기반 계약서 정보 추출과 번역·주의 조항 안내를 지원하는 프로토타입. 샘플 계약서 및 정보 추출 결과를 점검했다.
- EN: Employment Contract Analysis for Foreign Workers — A prototype supporting OCR-based contract information extraction, translation and clause review. Reviewed sample contracts and extraction outputs.
- ZH: 外籍劳动者劳动合同分析 — 支持基于OCR的合同信息提取、翻译及条款提示的原型系统。参与样本合同及信息提取结果检查。
- Tags: OCR, LLM, Contract Analysis

### heat — Spatial Data Analysis
- KO: 도시 열섬 대응시설 입지 추천 — 공간 및 공공 통계 데이터를 활용하여 도시 열섬 대응시설의 입지 후보를 탐색하는 프로젝트.
- EN: Site Recommendation for Urban Heat Island Mitigation Facilities — A project exploring potential facility locations using spatial and public statistical data.
- ZH: 城市热岛缓解设施选址推荐 — 利用空间及公共统计数据探索城市热岛缓解设施的候选位置。
- Tags: Spatial Analysis, Public Data, Visualization

## 9. Research & Learning Notes / 연구 및 학습 / 研究与学习笔记

These are study records, not original publications or completed replications.

| KO | EN | ZH | Status |
|---|---|---|---|
| RT-1 논문 스터디: 행동 토큰화와 Transformer 기반 로봇 제어 | RT-1 paper study: action tokenization and Transformer-based robot control | RT-1论文学习：动作标记化与基于Transformer的机器人控制 | Study |
| RT-2 논문 스터디: 비전-언어-행동 모델 | RT-2 paper study: vision-language-action models | RT-2论文学习：视觉-语言-动作模型 | Study |
| RT-X 및 Open X-Embodiment: 다중 로봇 데이터 및 일반화 | RT-X and Open X-Embodiment: multi-robot data and generalization | RT-X与Open X-Embodiment：多机器人数据与泛化 | Study |
| MuJoCo 실습: 시뮬레이션 환경 및 RT-1 데이터셋 분석 | MuJoCo practice: simulation environment and RT-1 dataset analysis | MuJoCo实践：仿真环境与RT-1数据集分析 | In progress |
| Octo 및 3D-VLA 논문 학습 | Octo and 3D-VLA paper studies | Octo与3D-VLA论文学习 | In progress |

## 10. Beyond Engineering / 공학 너머의 나 / 工程之外

| KO | EN | ZH |
|---|---|---|
| 글로벌 경험 — 국제교류와 어학연수를 통해 다양한 문화와 관점을 경험하고 있다. | Global experiences — Exploring diverse cultures and perspectives through exchange and language programs. | 全球经历 — 通过国际交流与语言课程体验多元文化与视角。 |
| 예술과 창의성 — 발레, 미술, 서예를 통해 다양한 표현 방식을 즐긴다. | Arts and creativity — Enjoying different forms of expression through ballet, art and calligraphy. | 艺术与创造力 — 通过芭蕾、美术与书法感受不同的表达方式。 |
| 배움을 나누다 — TA와 멘토링을 통해 다른 사람의 학습과 성장을 지원한다. | Sharing knowledge — Supporting others' learning and growth through teaching assistance and mentoring. | 分享所学 — 通过助教与辅导经历支持他人的学习与成长。 |

## 11. Goals & Vision / 목표와 비전 / 目标与愿景

| Horizon | KO | EN | ZH |
|---|---|---|---|
| Short | 학업: 세 전공의 이수요건을 충족하며 전공 심화 학습 | Academics: fulfill major requirements and deepen disciplinary knowledge | 学业：完成各专业要求并深化专业学习 |
| Short | 연구: 로봇 학습, VLA, 모방학습 및 Sim2Real 실습 | Research: explore robot learning, VLA, imitation learning and Sim2Real through practice | 研究：通过实践探索机器人学习、VLA、模仿学习及Sim2Real |
| Short | 경력: 로보틱스 및 AI 연구 인턴십에 도전 | Career: pursue robotics and AI research internships | 职业：争取机器人与人工智能科研实习机会 |
| Short | 국제: 영어 학술 소통 및 중국어 역량 강화 | Global: strengthen academic English communication and Chinese proficiency | 国际：提升英语学术交流及汉语能力 |
| Long | 대학원에서 Physical AI 및 로보틱스 전문 연구 수행 | Pursue graduate research in Physical AI and robotics | 在研究生阶段开展物理人工智能与机器人研究 |
| Long | 물리적 환경에 적응하는 지능형 시스템 탐구 | Explore intelligent systems that adapt to physical environments | 探索能够适应物理环境的智能系统 |
| Long | 국제 연구 협력과 기술의 실제 문제 적용 | Contribute to international research collaboration and real-world applications | 参与国际科研合作，推动技术解决现实问题 |

Goals are future intentions, not achievements.

## 12. Core Values / 핵심 가치관 / 核心价值观

求是创新 — Seeking Truth, Pursuing Innovation. / 진리를 탐구하고, 혁신을 추구하다.

| Character | KO | EN | ZH |
|---|---|---|---|
| 求 | 끊임없이 탐구하다: 질문을 통해 본질을 탐색한다. | Inquire: explore fundamental principles through questions. | 不断探索：通过提问探寻本质。 |
| 是 | 사실과 근거를 검증하다: 논리와 실험으로 지식을 확인한다. | Verify: test knowledge through evidence, logic and experimentation. | 求真务实：以证据、逻辑与实验检验知识。 |
| 创 | 가능성을 구현하다: 지식을 연결해 새로운 아이디어를 실현한다. | Create: connect knowledge and turn ideas into reality. | 创造可能：连接知识，将想法变为现实。 |
| 新 | 끊임없이 발전하다: 배움과 도전으로 더 나은 가능성을 모색한다. | Evolve: seek better possibilities through learning and challenges. | 持续创新：通过学习与挑战探索更好的可能。 |

The four English verbs are personal interpretations, not literal character translations. The motto is adopted as a personal value; do not imply affiliation with Zhejiang University.

## 13. Contact & Documents / 연락처 및 문서 / 联系方式与资料

- Closing slogan KO: 계속 배우고, 계속 성장하다.
- EN: Always learning. Always evolving.
- ZH: 持续学习，不断成长。
- Gmail: ojiyeong165@gmail.com (from CV; owner to confirm public visibility before deployment)
- Naver email: pending
- LinkedIn: pending
- GitHub: pending
- CV PDF: pending public-safe revised PDF (existing CV has a phone number and excluded language score; do not use it directly)
- Personal statement: use the About Me full text for now, labeled introduction; longer separate statement pending.
- Footer: © 2026 OH JIYEONG. A Living Archive.

## 14. Editorial and privacy rules (not website copy)

- No transcript, student ID, date of birth, verification code, personal phone number, raw certificates or private teammate data in the public website or repository. Never publish raw source documents.
- Unknown images: use original CSS gradient/line-art/icon cards, not stock photos that appear to depict the owner's actual work. Unknown links: hide buttons, no # dummy links. Avoid public placeholder labels such as lorem ipsum.
- Confirm e-Tandem date, third-major official name and degree requirements, current extracurricular completion record, individual project details and public contact links after first build.
- Source hierarchy: owner latest confirmation > official transcript for earned grades > earlier academic audit for provisional requirements > CV and existing discussion for activities. This file is an editorial content seed, not independently verified credentials.
