import { LocalizedText } from '../locales/types';

export type ProjectCategoryKey =
  | 'ai-agent'
  | 'embedded'
  | 'multimodal'
  | 'ml'
  | 'robotics'
  | 'healthcare'
  | 'legal'
  | 'spatial';

export interface ProjectMediaItem {
  src: string;
  caption: LocalizedText;
  fit?: 'cover' | 'contain';
  surface?: 'dark' | 'light' | 'lavender';
}

export interface ProjectArchitectureStage {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface ProjectArchitecture {
  image: string;
  caption: LocalizedText;
  summary: LocalizedText;
  stages: ProjectArchitectureStage[];
}

export interface ProjectMetricItem {
  label: LocalizedText;
  value: string;
  description: LocalizedText;
}

export interface ProjectMetrics {
  note: LocalizedText;
  items: ProjectMetricItem[];
}

export interface ProjectPdfResource {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  format: 'PDF';
  pages: number;
  orientation: 'landscape' | 'portrait';
  fileUrl: string;
  downloadName: string;
  previewImage: string;
  zoomableImage?: boolean;
  koreanOnly: boolean;
}

export interface ProjectDemoVideo {
  src: string;
  poster: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProjectFeaturedAchievement {
  id: string;
  kind: 'award' | 'finalist';
  title: LocalizedText;
}

export interface ProjectProblemMotivation {
  intro: LocalizedText;
  points: {
    title: LocalizedText;
    detail: LocalizedText;
  }[];
}

export interface ProjectContributionPillar {
  number: string;
  enTitle: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface ProjectUserResearchMetric {
  id: string;
  value: string;
  unit: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ProjectUserResearch {
  metrics: ProjectUserResearchMetric[];
  teamScope: LocalizedText[];
  personalScope: LocalizedText[];
}

export interface ProjectTechnicalApproach {
  overview: LocalizedText;
  pipelineSteps: LocalizedText[];
  differentiators: {
    title: LocalizedText;
    detail: LocalizedText;
  }[];
}

export interface ProjectExpectedEvaluation {
  disclaimer: LocalizedText;
  summary: LocalizedText;
  models: string[];
  quantitativeRows: {
    criterion: LocalizedText;
    scores: number[];
  }[];
  qualitativeRows: {
    criterion: LocalizedText;
    notes: LocalizedText[];
  }[];
}

export interface ProjectHonorCard {
  id: string;
  number: string;
  kind: 'award' | 'finalist';
  title: LocalizedText;
  host?: LocalizedText;
  highlight?: LocalizedText;
  recognitionType?: LocalizedText;
}

export interface ProjectInstagramReel {
  id: string;
  number: string;
  url: string;
  label: LocalizedText;
}

export interface ProjectPublication {
  title: LocalizedText;
  projectTitle: LocalizedText;
  awardCategory: LocalizedText;
  locationLabel: LocalizedText;
  description: LocalizedText;
  pdfUrl: string;
  previewImageUrl: string;
  downloadName: string;
  totalPages: number;
  originalStartPdfPage: number;
  koreanOnly: boolean;
}

export interface ProjectItem {
  id: string;
  assetKey: string;
  featured: boolean;
  categoryKey: ProjectCategoryKey;
  category: LocalizedText;
  period: string | null;
  year: string | null;
  inDevelopment?: boolean;
  title: LocalizedText;
  officialTitle?: LocalizedText;
  tagline?: LocalizedText;
  logo?: {
    dark: string;
    white: string;
  };
  summary: LocalizedText;
  overviewDetail?: LocalizedText;
  contribution?: LocalizedText;
  featuredAchievements?: ProjectFeaturedAchievement[];
  problemMotivation?: ProjectProblemMotivation;
  contributionNarrative?: LocalizedText[];
  contributionPillars?: ProjectContributionPillar[];
  userResearch?: ProjectUserResearch;
  technicalApproach?: ProjectTechnicalApproach;
  expectedEvaluation?: ProjectExpectedEvaluation;
  honors?: ProjectHonorCard[];
  instagramReels?: ProjectInstagramReel[];
  publication?: ProjectPublication;
  reflection?: LocalizedText;
  teamOutcomes?: LocalizedText[];
  personalContributions?: LocalizedText[];
  architecture?: ProjectArchitecture;
  metrics?: ProjectMetrics;
  resources?: ProjectPdfResource[];
  demoVideo?: ProjectDemoVideo;
  recognition?: LocalizedText;
  tags: string[];
  /** Replace null/empty with actual files in public/assets/projects/ or public/images/ when available */
  media: ProjectMediaItem[] | null;
  links: {
    github: string | null;
    demo: string | null;
    slides: string | null;
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hunmin',
    assetKey: 'hunmin',
    featured: true,
    categoryKey: 'ai-agent',
    category: { ko: 'AI 에이전트', en: 'AI Agent', zh: 'AI智能体' },
    period: '2026',
    year: '2026',
    inDevelopment: true,
    title: {
      ko: '훈민청음',
      en: 'Hunmincheongeum',
      zh: 'Hunmincheongeum（训民清音）',
    },
    tagline: {
      ko: '디지털 취약계층을 위한 맞춤형 음성 AI 에이전트',
      en: 'Personalized Voice AI Agent for Digital Inclusion',
      zh: '面向数字弱势群体的个性化语音AI智能体',
    },
    logo: {
      dark: '/assets/projects/hunmincheongeum/logo-dark.png',
      white: '/assets/projects/hunmincheongeum/logo-white.png',
    },
    summary: {
      ko: '고령자·장애인·다문화가정 등 디지털 취약계층의 독립적인 공공서비스 이용을 지원하는 맞춤형 음성 AI 에이전트입니다. 공식 사회보장 데이터를 기반으로 복지·행정·생활문화 정보를 안내하고, 멀티 AI 에이전트와 웹 자동화, 명시적 사용자 승인(HITL)을 결합해 음성 대화만으로 웹 탐색부터 정보 입력과 오류 수정까지 안전하게 돕습니다.',
      en: 'A personalized voice-based AI agent supporting independent access to public services for seniors, people with disabilities, and multicultural families. Grounded in official social security data, it guides welfare, administrative, and lifestyle services by combining multi-agent orchestration, browser automation, and explicit Human-in-the-Loop (HITL) approval.',
      zh: '面向老年人、残障人士及多文化家庭等数字弱势群体的个性化语音AI智能体。系统基于官方社会保障数据提供福利、政务与生活文化指引，结合多智能体协作、网页自动化与明确的用户人工确认（HITL），让用户仅通过语音对话即可安全完成网页浏览、信息填写与纠错。',
    },
    contribution: {
      ko: '에이전트 평가 데이터셋 구축, 자동 테스트 및 성능 지표 측정, 사용자 테스트·결과 분석, 서비스 시나리오 설계 및 제안서·발표자료·포스터 제작',
      en: 'Evaluation dataset construction, automated agent testing and metric measurement, user testing analysis, service scenario design, and documentation (proposal, presentation, poster)',
      zh: '构建智能体评估数据集、开展自动化测试与指标测量、用户测试与结果分析、服务场景设计及提案/汇报材料/海报制作',
    },
    architecture: {
      image: '/assets/projects/hunmincheongeum/architecture.png',
      caption: {
        ko: '훈민청음 사용자 맞춤형 멀티 AI 에이전트 아키텍처',
        en: 'Hunmincheongeum Personalized Multi-AI Agent Architecture',
        zh: 'Hunmincheongeum 个性化多AI智能体系统架构',
      },
      summary: {
        ko: '초기 접근성 프로필 설정(고령자·장애인·다문화가정)을 바탕으로 음성·텍스트 요청을 실시간 STT/TTS(gpt live-1.1)로 처리하며, 총괄 에이전트(Supervisor, gpt-6.2-sol)가 요청을 분석해 복지·행정·생활문화 전문 에이전트에 작업을 배분합니다. 각 전문 에이전트는 6종 공공데이터 API/RAG, DOM 분석 및 Playwright 브라우저 자동화, 접근성 지원 도구를 활용해 과업을 수행하고, PolicyGuard 실행 전 검사·AES-GCM 암호화·화면 정보 가림과 함께 로그인·본인인증·최종 제출은 반드시 사용자가 직접 승인하도록 설계했습니다.',
        en: 'Starting from an initial accessibility profile (seniors, people with disabilities, multicultural families), the system processes voice and text inputs via real-time STT/TTS (gpt live-1.1). A Supervisor Agent (gpt-6.2-sol) analyzes intent and routes tasks across specialized Welfare, Administration, and Lifestyle & Culture agents. Tool execution integrates 6 public datasets via Public Data APIs and RAG, DOM structure analysis, Playwright browser automation, and accessibility helpers, protected by PolicyGuard pre-execution checks, AES-GCM encryption, screen masking, and mandatory direct user approval (HITL) for login, identity verification, and final submission.',
        zh: '系统首先根据老年人、残障人士及多文化家庭的需求建立无障碍档案，通过实时语音识别与合成（STT/TTS, gpt live-1.1）处理语音及文本输入；随后由总控智能体（Supervisor, gpt-6.2-sol）分析意图并调度福利、政务与生活文化专业智能体。工具执行层集成6类公共数据 API/RAG、DOM 页面结构分析、Playwright 浏览器自动化与无障碍辅助工具，并通过 PolicyGuard 执行前校验、AES-GCM 加密、隐私画面遮蔽及针对登录/身份认证/最终提交的用户直接确认机制保障执行安全。',
      },
      stages: [
        {
          title: {
            ko: '01 · 접근성 프로필 & 음성·텍스트 입력',
            en: '01 · Accessibility Profile & Multimodal Input',
            zh: '01 · 无障碍档案与语音/文本输入',
          },
          detail: {
            ko: '고령자·장애인·다문화가정별 초기 접근성 프로필을 반영하고, 실시간 대화·STT(gpt live-1.1) 및 텍스트 입력과 일상 대화 즉시 응답을 분기합니다.',
            en: 'Applies initial accessibility profiles for seniors, people with disabilities, and multicultural families, routing real-time voice STT (gpt live-1.1), text input, and quick conversational responses.',
            zh: '根据老年人、残障人士与多文化家庭配置初始无障碍档案，分流处理实时语音 STT（gpt live-1.1）、文本请求与日常对话即时响应。',
          },
        },
        {
          title: {
            ko: '02 · 총괄 및 분야별 멀티 AI 에이전트',
            en: '02 · Supervisor & Specialized Multi-Agent Layer',
            zh: '02 · 总控与领域专业多智能体层',
          },
          detail: {
            ko: '총괄 에이전트(gpt-6.2-sol)가 사용자 프로필과 요청 의도를 분석하여 복지·행정·생활문화 전문 에이전트를 동적으로 선택하고 실행 흐름을 관리합니다.',
            en: 'The Supervisor Agent (gpt-6.2-sol) analyzes intent against the user profile and dynamically dispatches specialized Welfare, Administration, and Lifestyle & Culture agents.',
            zh: '总控智能体（gpt-6.2-sol）结合用户档案解析意图，动态选择福利、政务与生活文化专业智能体并管理执行流程。',
          },
        },
        {
          title: {
            ko: '03 · 공공데이터 API/RAG & 웹 자동화 도구',
            en: '03 · Public Data API/RAG & Browser Automation',
            zh: '03 · 公共数据 API/RAG 与网页自动化工具',
          },
          detail: {
            ko: '6종 공공데이터 API/RAG로 근거를 탐색하고 DOM 분석·Playwright 브라우저 제어, AI 번역·TTS·큰 글씨/고대비 화면 보조·대체 조작 도구를 연계합니다.',
            en: 'Retrieves verified information via 6 public datasets (API/RAG) and combines DOM analysis, Playwright browser control, AI translation, TTS, high-contrast display aids, and alternative input controls.',
            zh: '通过6类公共数据 API/RAG 检索权威依据，联动 DOM 分析、Playwright 浏览器控制，以及 AI 翻译、语音播报、大字高对比辅助与替代操作工具。',
          },
        },
        {
          title: {
            ko: '04 · 안전한 실행 & HITL 사용자 직접 승인',
            en: '04 · Safe Execution & HITL User Control',
            zh: '04 · 安全执行与 HITL 用户直接确认',
          },
          detail: {
            ko: '화면 캡처 시 개인정보 가림, AES-GCM 저장 암호화, PolicyGuard 실행 전 검사를 적용하고, 로그인·본인인증·최종 제출은 사용자가 직접 승인·처리합니다.',
            en: 'Applies screen PII masking, AES-GCM encrypted storage, and PolicyGuard pre-execution checks, while reserving login, identity verification, and final submission strictly for direct user approval.',
            zh: '采用截屏隐私遮蔽、AES-GCM 加密存储及 PolicyGuard 执行前检查，并确保登录、身份认证与最终提交必须由用户亲自确认处理。',
          },
        },
        {
          title: {
            ko: '05 · 맞춤형 출력 & 공공서비스 포털 연계',
            en: '05 · Personalized Output & Public Portals',
            zh: '05 · 个性化输出与公共服务网站联动',
          },
          detail: {
            ko: 'TTS(gpt live-1.1) 기반 맞춤형 음성·화면 안내를 제공하며 복지로·고용24·문화포털 등 실제 공공서비스 사이트 탐색 및 신청 절차를 지원합니다.',
            en: 'Delivers tailored voice and visual guidance via TTS (gpt live-1.1) while supporting workflows across public portals including Bokjiro, Work24, and Culture Portal.',
            zh: '通过 TTS（gpt live-1.1）输出定制化语音与画面指引，衔接 Bokjiro、Work24 与文化门户等公共服务网站流程。',
          },
        },
      ],
    },
    metrics: {
      note: {
        ko: '아래 정량 지표는 실제 공공서비스 시나리오를 모사한 Sandbox 평가 환경에서 측정한 검증 결과입니다.',
        en: 'Quantitative metrics below reflect evaluation results measured in a controlled Sandbox environment simulating public service workflows.',
        zh: '以下定量指标为在模拟公共服务场景的 Sandbox 沙盒测试环境中测得的验证结果。',
      },
      items: [
        {
          label: {
            ko: '과업 성공률',
            en: 'Task Success Rate',
            zh: '任务成功率',
          },
          value: '88%',
          description: {
            ko: 'Sandbox 모의 공공서비스 과업 수행 완료 비율',
            en: 'End-to-end completion rate across simulated public service tasks in Sandbox',
            zh: 'Sandbox 模拟公共服务任务的端到端完成比例',
          },
        },
        {
          label: {
            ko: '음성 의도 이해율',
            en: 'Intent Accuracy',
            zh: '语音意图理解率',
          },
          value: '93%',
          description: {
            ko: '자연어 음성 발화에서 사용자 요청 의도를 정확히 분류한 비율',
            en: 'Accuracy of classifying user intent from natural spoken requests',
            zh: '从自然语音表达中准确识别用户意图的比例',
          },
        },
        {
          label: {
            ko: '복지·행정 정보 정확도',
            en: 'Grounded Answer Accuracy',
            zh: '福利与政务信息准确率',
          },
          value: '92%',
          description: {
            ko: '공공데이터 API·RAG 근거 기반 응답의 사실 정확도',
            en: 'Factual accuracy of responses grounded in public data APIs and RAG',
            zh: '基于公共数据 API 与 RAG 依据生成回答的事实准确率',
          },
        },
      ],
    },
    teamOutcomes: [
      {
        ko: '3인 팀(전문기·맥슈웰 데이브·오지영) 협업으로 접근성 프로필 기반 LLM 멀티 AI 에이전트(Supervisor + 복지·행정·생활문화 전문 에이전트) 설계 및 구현',
        en: 'Collaborated as a 3-member team (Jeon Mungi, Maxwell Dave, OH JIYEONG) to design and implement a profile-aware LLM Multi-Agent system (Supervisor + Welfare, Administration, and Lifestyle & Culture agents)',
        zh: '与3人团队（Jeon Mungi、Maxwell Dave、吴智泳）协作，设计并实现了基于无障碍档案的 LLM 多智能体系统（总控 + 福利/政务/生活文化专业智能体）',
      },
      {
        ko: '실시간 STT/TTS 음성 상호작용(gpt live-1.1)과 6종 공공데이터 API/RAG 연계를 결합해 맞춤형 복지·행정·생활문화 안내 파이프라인 구축',
        en: 'Combined real-time STT/TTS voice interaction (gpt live-1.1) with 6 public datasets via APIs and RAG for grounded public service guidance',
        zh: '将实时 STT/TTS 语音交互（gpt live-1.1）与6类公共数据 API/RAG 结合，构建精准的公共服务问答流程',
      },
      {
        ko: 'DOM 구조 분석·Playwright 기반 브라우저 자동화, PolicyGuard 실행 전 검사, AES-GCM 암호화 및 단계별 검증·명시적 사용자 승인(HITL) 안전 실행 구조 구현',
        en: 'Implemented DOM analysis and Playwright browser automation guarded by PolicyGuard pre-execution checks, AES-GCM encryption, step-by-step verification, and explicit HITL user approval',
        zh: '实现了 DOM 分析与 Playwright 网页自动化，并结合 PolicyGuard 执行前校验、AES-GCM 加密与分步验证及用户明确确认（HITL）安全机制',
      },
    ],
    personalContributions: [
      {
        ko: '고령자·장애인·다문화가정 대상 복지·행정·생활문화 과업을 반영한 에이전트 평가 데이터셋 구축',
        en: 'Constructed the agent evaluation dataset covering welfare, administration, and lifestyle-culture tasks for seniors, people with disabilities, and multicultural users',
        zh: '构建涵盖老年人、残障人士与多文化家庭福利/政务/生活文化任务的智能体评估数据集',
      },
      {
        ko: 'Sandbox 환경 기반 에이전트 자동 테스트 구성 및 과업 성공률·음성 의도 이해율·정보 정확도 정량 성능 지표 측정',
        en: 'Set up automated agent testing in the Sandbox environment and measured quantitative evaluation metrics (Task Success Rate, Intent Accuracy, Grounded Answer Accuracy)',
        zh: '搭建 Sandbox 环境下的智能体自动化测试流程，并测量任务成功率、意图理解率与信息准确率等定量指标',
      },
      {
        ko: '실제 사용자 대상 테스트 진행 및 정성·정량 결과 분석을 통한 사용성 개선 포인트 도출',
        en: 'Conducted user testing sessions and analyzed qualitative and quantitative findings to identify usability improvements',
        zh: '开展真实用户测试并进行定性与定量结果分析，提炼交互与可用性优化方向',
      },
      {
        ko: '음성 발화부터 웹 탐색·오류 수정·본인인증·최종 제출까지 이어지는 핵심 서비스 시나리오 설계',
        en: 'Designed end-to-end service scenarios spanning voice request, web navigation, error correction, identity verification, and final user-approved submission',
        zh: '设计从语音发起、网页浏览、信息纠错到身份认证与用户确认提交的端到端服务场景',
      },
      {
        ko: '아이디어 제안서, 프로젝트 발표자료 및 프로젝트 포스터 구성·작성 참여',
        en: 'Prepared and authored the official project proposal, presentation deck, and exhibition poster',
        zh: '参与撰写与制作正式项目创意提案、汇报演示文稿及展示海报',
      },
    ],
    resources: [
      {
        id: 'presentation',
        number: '01',
        title: {
          ko: '프로젝트 발표자료',
          en: 'Project Presentation',
          zh: '项目汇报材料',
        },
        description: {
          ko: '문제 배경, 멀티 에이전트 아키텍처, 공공데이터 연계, 시연 흐름 및 Sandbox 검증 결과를 담은 전체 발표 슬라이드입니다.',
          en: 'Full slide deck covering problem background, multi-agent architecture, public data integration, demonstration flow, and Sandbox evaluation.',
          zh: '完整汇报演示文稿，涵盖问题背景、多智能体架构、公共数据联动、演示流程与沙盒评估结果。',
        },
        format: 'PDF',
        pages: 19,
        orientation: 'landscape',
        fileUrl: '/assets/projects/hunmincheongeum/presentation.pdf',
        downloadName: 'Hunmincheongeum_Presentation.pdf',
        previewImage: '/assets/projects/hunmincheongeum/presentation-preview.png',
        koreanOnly: true,
      },
      {
        id: 'proposal',
        number: '02',
        title: {
          ko: '아이디어 제안서',
          en: 'Project Proposal',
          zh: '项目创意提案',
        },
        description: {
          ko: '사회보장 데이터 활용 계획, AI 활용 방법 및 차별성, 현장 적용 가능성과 기대효과를 정리한 공식 제안서입니다.',
          en: 'Official competition proposal detailing social security data usage, AI architecture innovation, deployment feasibility, and expected social impact.',
          zh: '正式竞赛提案书，系统阐述社会保障数据应用方案、AI 架构创新点、落地可行性与社会价值。',
        },
        format: 'PDF',
        pages: 5,
        orientation: 'portrait',
        fileUrl: '/assets/projects/hunmincheongeum/proposal.pdf',
        downloadName: 'Hunmincheongeum_Proposal.pdf',
        previewImage: '/assets/projects/hunmincheongeum/proposal-preview.png',
        koreanOnly: true,
      },
      {
        id: 'poster',
        number: '03',
        title: {
          ko: '프로젝트 포스터',
          en: 'Project Poster',
          zh: '项目展示海报',
        },
        description: {
          ko: '7단계 서비스 시나리오, 멀티 AI 에이전트 구조, 맞춤형 접근성 및 Sandbox 평가 요약을 한눈에 담은 공식 포스터입니다.',
          en: 'Single-sheet exhibition poster summarizing the 7-step user workflow, multi-AI agent architecture, accessibility design, and Sandbox evaluation.',
          zh: '单页正式展示海报，一图呈现七步交互流程、多AI智能体架构、无障碍适配与沙盒评估摘要。',
        },
        format: 'PDF',
        pages: 1,
        orientation: 'portrait',
        fileUrl: '/assets/projects/hunmincheongeum/poster.pdf',
        downloadName: 'Hunmincheongeum_Poster.pdf',
        previewImage: '/assets/projects/hunmincheongeum/poster-preview.jpg',
        zoomableImage: true,
        koreanOnly: true,
      },
    ],
    tags: ['Multi-Agent', 'RAG', 'Voice AI', 'HITL', 'Browser Automation'],
    media: [
      {
        src: '/assets/projects/hunmincheongeum/architecture.png',
        caption: {
          ko: '훈민청음 사용자 맞춤형 멀티 AI 에이전트 아키텍처',
          en: 'Hunmincheongeum Personalized Multi-AI Agent Architecture',
          zh: 'Hunmincheongeum 个性化多AI智能体系统架构',
        },
        fit: 'contain',
        surface: 'lavender',
      },
    ],
    links: { github: null, demo: null, slides: null },
  },
  {
    id: 'songul',
    assetKey: 'songul',
    featured: true,
    categoryKey: 'multimodal',
    category: { ko: '멀티모달 AI', en: 'Multimodal AI', zh: '多模态AI' },
    period: '2026.03–2026.08',
    year: '2026',
    title: {
      ko: 'SonGul',
      en: 'SonGul',
      zh: 'SonGul',
    },
    officialTitle: {
      ko: '한국어 쓰기 학습 도구 개발: SonGul (손글씨 인식·오류 교정 피드백 생성 앱)',
      en: 'SonGul — AI-Powered Korean Handwriting Feedback System',
      zh: 'SonGul — 基于人工智能的韩语手写识别与纠错反馈系统',
    },
    summary: {
      ko: '외국인 한국어 학습자를 위한 AI 기반 손글씨 오류 탐지 및 설명형 피드백 서비스. 손글씨의 시각적 특징과 문장의 의미를 함께 분석하고 개인 맞춤형 학습을 지원합니다.',
      en: 'An AI-powered handwriting error detection and explanatory feedback service for international Korean learners. It jointly analyzes visual handwriting features and sentence semantics to support personalized learning.',
      zh: '面向外国韩语学习者的AI手写错误检测与解释性反馈服务。系统结合手写视觉特征与句子语义进行分析，支持个性化学习。',
    },
    overviewDetail: {
      ko: 'SonGul은 외국인 한국어 학습자를 위한 멀티모달 AI 기반 손글씨 학습 서비스입니다. 손글씨의 시각적 특징과 문장의 의미를 함께 분석하여 오류를 탐지하고, 단순한 문장 교정을 넘어 오류의 원인과 수정 이유를 설명하는 개인 맞춤형 학습 피드백을 제공하는 것을 목표로 합니다.',
      en: 'SonGul is a multimodal AI-powered handwriting learning service designed for international learners of Korean. By jointly analyzing the visual characteristics of handwritten Korean and the underlying sentence semantics, it detects errors and goes beyond simple text correction to provide personalized explanatory feedback detailing why an error occurred and how to improve.',
      zh: 'SonGul 是一款面向外国韩语学习者的多模态人工智能手写学习服务。系统同时分析韩语手写的视觉特征与句子语义以检测错误，不仅限于简单的文本改错，更旨在提供能够解释错误原因与修改理由的个性化学习反馈。',
    },
    contribution: {
      ko: '시장조사 및 사용자 요구 분석, 전문가 자문, 외국인 학습자 설문·인터뷰, 멀티모달 모델 파이프라인 설계 참여 및 정량·정성 평가 수행.',
      en: 'Market research and user needs analysis, expert consultations, learner surveys and interviews, participation in multimodal model pipeline design, and quantitative & qualitative evaluation.',
      zh: '负责市场调研与用户需求分析、专家咨询、外国学习者问卷与访谈、参与多模态模型流程设计，并开展定量与定性评估。',
    },
    featuredAchievements: [
      {
        id: 'songul-ach-psc',
        kind: 'award',
        title: {
          ko: '지역문제해결 PSC학생생활백서 공모전 은상',
          en: 'Silver Award — PSC Student Life White Paper Competition for Local Problem Solving',
          zh: '地区问题解决PSC学生生活白皮书竞赛银奖',
        },
      },
      {
        id: 'songul-ach-airookie',
        kind: 'finalist',
        title: {
          ko: '전국민 AI 경진대회 AI Rookie 본선 진출',
          en: 'Finalist — AI Rookie National AI Competition',
          zh: '全国AI竞赛 AI Rookie 决赛入围',
        },
      },
    ],
    problemMotivation: {
      intro: {
        ko: '부산 지역 외국인 주민 수는 2024년 기준 88,542명으로 꾸준히 증가하고 있지만, 유학생과 외국인 근로자가 학업·취업·행정 서류 작성에 필요한 한국어 쓰기 피드백을 실시간으로 받을 수 있는 환경은 부족합니다. 기존 한국어 학습 앱은 회화·듣기·단어 암기 중심으로 구성되어 손글씨 기반의 복합 오류를 분석하고 설명하는 데 한계가 있습니다.',
        en: 'While the international resident population in Busan reached 88,542 in 2024, international students and workers still lack accessible, real-time writing feedback for coursework, job applications, and administrative documents. Existing Korean learning apps focus primarily on speaking, listening, and vocabulary drills rather than handwriting-based error analysis and explanatory feedback.',
        zh: '截至2024年，釜山地区外籍居民人数已增至88,542人，但留学生和外籍劳动者在学业、求职与日常行政文书写作中仍缺乏即时的韩语写作批改环境。现有韩语学习应用多集中于口语、听力与词汇记忆，难以针对手写过程中的复合错误提供系统分析与解释性反馈。',
      },
      points: [
        {
          title: {
            ko: '실시간 첨삭 및 설명형 피드백 공백',
            en: 'Gap in Real-Time Explanatory Feedback',
            zh: '缺乏即时批改与解释性反馈',
          },
          detail: {
            ko: '외국인 학습자는 수업 외 시간에 문장이 맞는지 즉시 확인하기 어렵고, 단순 교정보다 “왜 틀렸는지” 이해할 수 있는 설명이 필요합니다.',
            en: 'Outside the classroom, learners struggle to verify whether their sentences are natural and need explanations of why an error occurred rather than bare corrections.',
            zh: '课堂之外，学习者难以随时确认句子是否正确，相比单纯改错，更需要能够说明“为何出错”的清晰解释。',
          },
        },
        {
          title: {
            ko: 'TOPIK 쓰기 부담과 실생활 쓰기 장벽',
            en: 'TOPIK Writing Burden & Daily Barriers',
            zh: 'TOPIK写作压力与实际生活障碍',
          },
          detail: {
            ko: '서면 인터뷰 참여 유학생 12명 중 7명이 TOPIK II에서 쓰기 영역 점수가 가장 낮았으며, 행정 서류·과제·지원서 작성에 큰 부담을 느꼈습니다.',
            en: 'Seven of twelve interviewed international students scored lowest in the TOPIK II writing section and reported high anxiety when writing assignments or official forms.',
            zh: '在12名受访留学生中，有7人在TOPIK II考试中写作单项得分最低，并在撰写课题、求职或行政文书时感到明显压力。',
          },
        },
        {
          title: {
            ko: '텍스트 입력 중심 기존 도구의 한계',
            en: 'Limitations of Text-Only Correction Tools',
            zh: '纯文本纠错工具的局限性',
          },
          detail: {
            ko: '실제 손글씨 학습에서는 자모 형태, 받침, 띄어쓰기, 조사, 문장 자연성이 복합적으로 나타나 텍스트 기반 교정만으로는 충분히 포착하기 어렵습니다.',
            en: 'Handwritten Korean combines stroke/jamo shape, final consonant (batchim), spacing, particle usage, and naturalness issues that text-only tools cannot capture together.',
            zh: '韩语手写学习常同时涉及字母形态、收音、分词、助词与表达自然度等复合问题，仅靠纯文本纠错工具难以全面识别。',
          },
        },
      ],
    },
    contributionNarrative: [
      {
        ko: '프로젝트 초기 시장조사와 기존 한국어 학습 서비스의 경쟁력 분석을 담당했습니다. 실제 외국인 한국어 학습자를 대상으로 설문조사와 인터뷰를 진행하여 사용자 요구와 주요 쓰기 오류 유형을 분석했으며, 한국어 교육 및 AI 분야 전문가 자문을 통해 서비스의 교육적 타당성과 기술적 실현 가능성을 검토했습니다.',
        en: 'I led early-stage market research and competitive analysis of existing Korean learning services. Through surveys and written interviews with international Korean learners, I identified user needs and recurring writing error patterns, and consulted Korean language education and AI experts to validate educational soundness and technical feasibility.',
        zh: '项目初期我负责市场调研与现有韩语学习服务的竞争力分析。通过对真实外国韩语学习者开展问卷调查与书面访谈，我梳理了用户需求与高频写作错误类型，并向韩语教育与人工智能领域专家请教，验证了服务的教育合理性与技术可行性。',
      },
      {
        ko: '이러한 조사 결과를 바탕으로 서비스 기획, 오류 유형 데이터 정리, UI/UX 및 멀티모달 모델 파이프라인 설계에 참여했습니다. 또한 사용자 시연과 기존 생성형 AI 서비스와의 비교 평가를 진행하고, 정량적·정성적 평가를 담당하여 서비스의 차별성과 개선 방향을 분석했습니다.',
        en: 'Building on these field findings, I contributed to service planning, error-taxonomy data organization, UI/UX design, and multimodal model pipeline architecture. I also conducted user demonstrations and comparative evaluations against general-purpose generative AI services, leading quantitative and qualitative analysis to clarify SonGul’s differentiation and next improvements.',
        zh: '基于上述调研结果，我参与了服务策划、错误类型数据整理、UI/UX 设计以及多模态模型流程架构设计。此外，我还组织了用户演示及与现有通用生成式AI服务的对比评估，负责定量与定性分析，总结服务的差异化优势与改进方向。',
      },
    ],
    contributionPillars: [
      {
        number: '01',
        enTitle: 'Market & User Research',
        title: {
          ko: '시장조사 및 사용자 요구 분석',
          en: 'Market & User Research',
          zh: '市场调研与用户需求分析',
        },
        detail: {
          ko: '기존 한국어 학습 앱 경쟁력 분석과 외국인 유학생 설문조사·서면 인터뷰 수행 및 핵심 오류 패턴 도출',
          en: 'Competitive benchmarking of Korean learning apps alongside learner surveys, written interviews, and error-pattern synthesis',
          zh: '分析现有韩语学习产品竞争力，开展外国学习者问卷与访谈并提炼核心错误模式',
        },
      },
      {
        number: '02',
        enTitle: 'Expert Consultation',
        title: {
          ko: '한국어 교육 및 AI 전문가 자문',
          en: 'Expert Consultation',
          zh: '韩语教育与AI专家咨询',
        },
        detail: {
          ko: '한국어교육학과 교수진 및 AI·컴퓨터 비전 전문가 자문을 통해 교육적 실효성과 프로토타입 검증 방향 정립',
          en: 'Consulted Korean language education faculty and AI/CV specialists to refine pedagogical feedback and prototype validation strategy',
          zh: '对接韩语教育系教授及AI与计算机视觉专家，完善教学反馈体系与原型验证方向',
        },
      },
      {
        number: '03',
        enTitle: 'System & UX Design',
        title: {
          ko: '데이터, 시스템 및 UI/UX 설계 참여',
          en: 'System & UX Design',
          zh: '数据、系统与UI/UX设计参与',
        },
        detail: {
          ko: '맞춤법·받침·조사·문장 자연성 등 오류 유형 분류 데이터 정리, 학습자 중심 UI/UX 및 멀티모달 파이프라인 설계 참여',
          en: 'Structured error-type taxonomies (spelling, batchim, particles, naturalness) and contributed to learner-centered UI/UX and multimodal pipeline design',
          zh: '整理拼写、收音、助词与自然度等错误分类数据，参与以学习者为中心的UI/UX及多模态流程设计',
        },
      },
      {
        number: '04',
        enTitle: 'Evaluation & Validation',
        title: {
          ko: '정량적·정성적 평가 및 검증',
          en: 'Evaluation & Validation',
          zh: '定量与定性评估及验证',
        },
        detail: {
          ko: '외국인 학습자 시연, 범용 생성형 AI(ChatGPT·Claude)와의 기대효과 비교 및 정량·정성 평가 분석 수행',
          en: 'Conducted learner demonstrations and comparative expected-effect evaluations against ChatGPT and Claude across quantitative and qualitative criteria',
          zh: '开展学习者演示及与 ChatGPT、Claude 的预期效果对比，完成定量与定性评估分析',
        },
      },
    ],
    userResearch: {
      metrics: [
        {
          id: 'res-solve',
          value: '76',
          unit: { ko: '명', en: 'learners', zh: '人' },
          label: {
            ko: '한국어 쓰기 어려움 해결 방식 설문조사',
            en: 'Survey on Resolving Korean Writing Difficulties',
            zh: '韩语写作困难解决方式问卷调查',
          },
          detail: {
            ko: '검색 확인 44.7% · 선생님 질문 21.1% · 친구/지인 질문 21.1% — 단순 교정보다 설명형 피드백 수요 확인',
            en: 'Web search 44.7% · Ask teacher 21.1% · Ask friend 21.1% — confirmed strong need for explanatory feedback',
            zh: '搜索查询 44.7% · 询问老师 21.1% · 询问朋友 21.1% — 印证学习者对解释性反馈的迫切需求',
          },
        },
        {
          id: 'res-handwriting',
          value: '72',
          unit: { ko: '명', en: 'learners', zh: '人' },
          label: {
            ko: '한국어 손글씨 작성 시 어려움 조사',
            en: 'Survey on Korean Handwriting Difficulties',
            zh: '韩语手写难点专项调查',
          },
          detail: {
            ko: '어휘 선택 30.6% · 문장 구성 25.0% · 맞춤법 22.2% 순으로 주요 쓰기 장벽 확인',
            en: 'Vocabulary choice 30.6% · Sentence structure 25.0% · Spelling 22.2% identified as top challenges',
            zh: '词汇选择 30.6% · 句子结构 25.0% · 拼写 22.2%，明确核心手写障碍分布',
          },
        },
        {
          id: 'res-interview',
          value: '12',
          unit: { ko: '명', en: 'learners', zh: '人' },
          label: {
            ko: '외국인 학습자 서면 인터뷰',
            en: 'Written Interviews with International Learners',
            zh: '外国学习者书面深度访谈',
          },
          detail: {
            ko: '부산 거주 다양한 국적 유학생·직장인 참여 — 12명 중 7명이 TOPIK II 쓰기 영역 최저점 응답',
            en: 'International students and workers in Busan — 7 of 12 reported lowest TOPIK II scores in writing',
            zh: '覆盖釜山多国籍留学生与职场人士 — 12人中有7人表示TOPIK II写作单项分数最低',
          },
        },
        {
          id: 'res-experts',
          value: '2',
          unit: { ko: '개 분야', en: 'domains', zh: '个领域' },
          label: {
            ko: '한국어 교육 및 AI 전문가 자문',
            en: 'Korean Education & AI Expert Consultations',
            zh: '韩语教育与AI领域专家咨询',
          },
          detail: {
            ko: '한국어교육학과 교수진 현장 자문(피드백 상세화·조사 오류 패턴) 및 AI/CV 전문가 기술 검증 방향 자문',
            en: 'Pedagogical review with Korean Education faculty and prototype-driven validation guidance from AI/CV specialist',
            zh: '韩语教育系教授提供教学反馈建议，AI与视觉专家提出以原型验证为核心的技术优化方向',
          },
        },
        {
          id: 'res-eval',
          value: '10',
          unit: { ko: '명', en: 'learners', zh: '人' },
          label: {
            ko: '서비스 기대효과 평가 참여자',
            en: 'Expected-Effect Evaluation Participants',
            zh: '服务预期效果评估参与者',
          },
          detail: {
            ko: '실제 구현 이전 설계 단계에서 5점 척도 정량·정성 기대효과 설문 참여 (최종 모델 성능 수치 아님)',
            en: 'Participated in pre-implementation 5-point expected-effect comparison (not deployed model accuracy)',
            zh: '在正式开发前的设计阶段参与5分制预期效果评估（非最终部署模型性能指标）',
          },
        },
      ],
      teamScope: [
        {
          ko: '부산외국어대학교 외국인 유학생 및 TOPIK 응시자 대상 현장 스티커 투표·설문조사(76명·72명) 및 12명 서면 인터뷰 공동 기획·수행',
          en: 'Jointly planned and executed on-site sticker voting, learner surveys (76 & 72 respondents), and 12 written interviews with BUFS international students and TOPIK test-takers',
          zh: '团队共同策划并开展釜山外国语大学留学生及TOPIK考生现场贴纸投票、问卷调查（76人、72人）及12人书面访谈',
        },
        {
          ko: '합성 손글씨 데이터(300K) 구조 분석, VLM + EXAONE + LoRA 기반 멀티모달 피드백 시스템 아키텍처 설계 및 프로토타입 시연 구성',
          en: 'Designed the VLM + EXAONE + LoRA multimodal feedback architecture, analyzed synthetic data structures (300K), and assembled the service demonstration prototype',
          zh: '分析300K合成手写数据结构，设计基于 VLM + EXAONE + LoRA 的多模态反馈系统架构并构建服务演示原型',
        },
      ],
      personalScope: [
        {
          ko: '외국인 학습자 심층 인터뷰 진행·응답 정리 및 오류 유형(어휘·문장 구성·맞춤법·조사·받침 등) 데이터 분류 체계화 담당',
          en: 'Led international learner interviews, synthesized qualitative insights, and structured the Korean writing error taxonomy (vocabulary, structure, spelling, particles, batchim)',
          zh: '负责外国学习者访谈执行与内容整理，并系统梳理词汇、句式、拼写、助词及收音等错误类型数据',
        },
        {
          ko: '학습자 중심 UI/UX 설계 참여, 한국어 교육·AI 전문가 자문 조율 및 10명 대상 범용 AI 비교 정량·정성 기대효과 평가 수행',
          en: 'Contributed to learner-centered UI/UX design, coordinated Korean education & AI expert consultations, and conducted the 10-learner comparative evaluation against general AI tools',
          zh: '参与学习者导向的 UI/UX 设计，统筹韩语教育与AI专家咨询，并主导10人规模的通用AI对比定量与定性预期效果评估',
        },
      ],
    },
    technicalApproach: {
      overview: {
        ko: '기존 텍스트 기반 문법 교정기의 한계를 보완하기 위해 OCR과 VLM(Vision-Language Model)을 결합한 멀티모달 아키텍처를 설계했습니다. 비전 인코더가 자모 형태·획·받침·글자 배열 등 시각적 특징을 추출하고, 한국어 특화 언어 모델(EXAONE)과 LoRA 미세조정·RAG 기반 오류 규칙을 연계하여 문맥 판단과 설명형 피드백을 생성합니다.',
        en: 'To overcome text-only grammar checkers, SonGul combines OCR and a Vision-Language Model (VLM) architecture. A vision encoder extracts visual handwriting traits (jamo shape, strokes, batchim, layout) while a Korean-specialized LLM (EXAONE) with LoRA fine-tuning and RAG-grounded pedagogical rules evaluates context and generates step-by-step explanatory feedback.',
        zh: '为弥补纯文本语法纠错工具的局限，SonGul 设计了结合 OCR 与视觉-语言模型（VLM）的多模态架构。视觉编码器提取字母形态、笔画、收音与字形排列等视觉特征，再结合韩语专用大语言模型（EXAONE）、LoRA 微调与基于 RAG 的教学规则，实现上下文判断与解释性反馈生成。',
      },
      pipelineSteps: [
        { ko: '01 · 손글씨 입력', en: '01 · Handwriting Input', zh: '01 · 手写输入' },
        { ko: '02 · AI 기반 문자 인식 (OCR/VLM)', en: '02 · AI Character Recognition', zh: '02 · AI字符识别 (OCR/VLM)' },
        { ko: '03 · 오류 유형 분석', en: '03 · Error Type Analysis', zh: '03 · 错误类型分析' },
        { ko: '04 · 설명형 피드백 생성', en: '04 · Explanatory Feedback', zh: '04 · 解释性反馈生成' },
        { ko: '05 · 수정 문장 및 활용 예시', en: '05 · Corrected Sentence & Examples', zh: '05 · 修正例句与应用示例' },
        { ko: '06 · 오류 기록 및 맞춤형 연습 추천', en: '06 · Error Log & Personalized Practice', zh: '06 · 错误记录与个性化练习推荐' },
      ],
      differentiators: [
        {
          title: { ko: '멀티모달 구조', en: 'Multimodal Architecture', zh: '多模态结构' },
          detail: {
            ko: '손글씨 이미지의 시각적 특징과 문장의 의미를 동시에 분석',
            en: 'Simultaneously analyzes visual handwriting features and sentence semantics',
            zh: '同步分析手写图像的视觉特征与句子语义',
          },
        },
        {
          title: { ko: '통합 피드백', en: 'Integrated Feedback', zh: '综合反馈' },
          detail: {
            ko: '맞춤법·띄어쓰기·문법·조사·문장 자연성까지 통합 진단',
            en: 'Covers spelling, spacing, grammar, particles, and expression naturalness together',
            zh: '一站式覆盖拼写、分词、语法、助词与表达自然度',
          },
        },
        {
          title: { ko: '설명형 오류 안내', en: 'Explanatory Error Guidance', zh: '解释型错误引导' },
          detail: {
            ko: '단순 교정을 넘어 오류 원인과 수정 이유, 유사 활용 예시 제시',
            en: 'Explains why an error occurred, why the revision works, and provides usage examples',
            zh: '超越简单改错，清晰说明错误原因、修改逻辑与相似例句',
          },
        },
        {
          title: { ko: '개인화 반복 연습', en: 'Personalized Practice', zh: '个性化巩固练习' },
          detail: {
            ko: '사용자별 반복 오류 패턴을 누적 기록하여 취약 영역 중심 학습 지원',
            en: 'Tracks recurring error patterns per learner to recommend targeted practice',
            zh: '记录个人高频错误模式，推荐针对性薄弱项练习',
          },
        },
      ],
    },
    demoVideo: {
      src: '/assets/projects/songul/demo.mp4',
      poster: '/assets/projects/songul/poster.jpg',
      title: {
        ko: '서비스 시연 영상',
        en: 'Service Demonstration',
        zh: '服务演示视频',
      },
      description: {
        ko: '외국인 한국어 학습자의 손글씨 입력을 인식하고 문장 교정 및 문법·표현 설명형 피드백을 제공하는 SonGul 실제 서비스 시연 영상입니다.',
        en: 'Actual service demonstration showing how SonGul analyzes Korean handwriting input and delivers natural sentence corrections alongside grammar and usage explanations.',
        zh: 'SonGul 实际服务演示视频，展示系统识别韩语手写内容并结合语法与表达说明提供纠错反馈的完整过程。',
      },
    },
    expectedEvaluation: {
      disclaimer: {
        ko: '아래 10명 대상 5점 척도 평가는 실제 서비스 전면 구현 이전 설계 단계에서 외국인 유학생에게 SonGul의 설계 개념을 설명하고 “이러한 기능이 제공된다면 얼마나 유용할 것 같은가”를 조사한 사전 기대효과 평가입니다. 실제 배포된 모델의 인식 정확도나 최종 제품의 벤치마크 성능 수치로 해석하지 마세요.',
        en: 'Notice: The 10-participant 5-point scale evaluation below was conducted at the pre-implementation design stage by presenting SonGul’s planned workflow to international students and measuring perceived usefulness (“how useful would this feature be if provided?”). These figures represent expected-effect perceptions—not deployed model accuracy or final product benchmarks.',
        zh: '说明：以下10人规模的5分制评估系在实际全面开发之前的设计阶段，向外国留学生讲解 SonGul 设计方案后以“若提供此功能将有多大帮助”为标准开展的预期效果调查。这些分值仅代表事前预期反馈，不应解读为实际部署模型的识别准确率或最终产品性能指标。',
      },
      summary: {
        ko: '외국인 유학생 10명을 대상으로 범용 생성형 AI(ChatGPT, Claude)와 SonGul의 설계안을 비교 평가한 결과, 손글씨 기반 입력 활용성, 오류 원인 설명 구조, 재사용 의향 측면에서 학습자 맞춤형 서비스로서의 높은 기대효과를 확인했습니다.',
        en: 'Comparing SonGul’s design against general-purpose generative AI tools (ChatGPT, Claude) with 10 international learners confirmed strong expected utility in handwriting-oriented input, step-by-step error explanations, and intended reuse.',
        zh: '面向10名外国留学生将 SonGul 设计方案与通用生成式AI（ChatGPT、Claude）进行对比评估后，结果验证了其在手写输入适配、错误原因分步解释与复用意愿方面的显著预期价值。',
      },
      models: ['ChatGPT', 'Claude', 'SonGul'],
      quantitativeRows: [
        {
          criterion: {
            ko: '손글씨 인식 기대 유용성 (5점 척도)',
            en: 'Expected Handwriting Recognition Utility (5-pt)',
            zh: '手写识别预期实用度（5分制）',
          },
          scores: [2, 2, 4],
        },
        {
          criterion: {
            ko: '오류 탐지 기대 유용성 (5점 척도)',
            en: 'Expected Error Detection Utility (5-pt)',
            zh: '错误检测预期实用度（5分制）',
          },
          scores: [2, 4, 4],
        },
        {
          criterion: {
            ko: '사용자 재사용 의향 (5점 척도)',
            en: 'Expected User Reuse Intention (5-pt)',
            zh: '用户预期复用意愿（5分制）',
          },
          scores: [3, 3, 5],
        },
      ],
      qualitativeRows: [
        {
          criterion: {
            ko: '피드백 이해 용이성',
            en: 'Feedback Understandability',
            zh: '反馈易理解性',
          },
          notes: [
            {
              ko: '오류 설명을 제공하지만 한국어 학습 특화 피드백은 제한적',
              en: 'Provides explanations, though Korean-learner-specific guidance is limited',
              zh: '提供错误说明，但针对韩语学习的专项教学反馈有限',
            },
            {
              ko: '수정 이유를 제시하지만 학습자 맞춤형 피드백 기능은 제한적',
              en: 'Explains revisions, though personalized learner feedback is limited',
              zh: '给出修改理由，但缺乏面向学习者的个性化反馈机制',
            },
            {
              ko: '오류 원인·수정 이유·표현 예시를 단계적으로 제공하도록 설계',
              en: 'Designed to deliver error cause, correction rationale, and usage examples step by step',
              zh: '设计为分步呈现错误原因、修改理由与表达示例',
            },
          ],
        },
        {
          criterion: {
            ko: '실시간 학습 활용성',
            en: 'Real-Time Learning Usability',
            zh: '实时学习实用性',
          },
          notes: [
            {
              ko: '텍스트 입력 중심으로 손글씨 학습 활용에 한계',
              en: 'Text-input centered; limited support for handwriting study',
              zh: '以文本输入为主，对手写学习场景支持有限',
            },
            {
              ko: '텍스트 입력 중심으로 손글씨 학습 활용에 한계',
              en: 'Text-input centered; limited support for handwriting study',
              zh: '以文本输入为主，对手写学习场景支持有限',
            },
            {
              ko: '손글씨 입력 후 실시간 피드백을 제공하는 구조로 설계',
              en: 'Designed for direct handwriting input with immediate feedback loop',
              zh: '设计为手写输入后即时生成纠错反馈的学习闭环',
            },
          ],
        },
      ],
    },
    honors: [
      {
        id: 'songul-honor-psc',
        number: '01',
        kind: 'award',
        title: {
          ko: '지역문제해결 PSC학생생활백서 공모전 은상',
          en: 'Silver Award — PSC Student Life White Paper Competition for Local Problem Solving',
          zh: '地区问题解决PSC学生生活白皮书竞赛银奖',
        },
        host: {
          ko: '부산외국어대학교',
          en: 'Busan University of Foreign Studies',
          zh: '釜山外国语大学',
        },
        highlight: {
          ko: '2026 지역문제해결 PSC학생생활백서 은상 수상작 수록',
          en: 'Published as a Silver Award work in the 2026 PSC Student Life White Paper for Local Problem Solving',
          zh: '作为银奖获奖作品收录于《2026 地区问题解决PSC学生生活白皮书》',
        },
      },
      {
        id: 'songul-honor-airookie',
        number: '02',
        kind: 'finalist',
        title: {
          ko: '전국민 AI 경진대회 AI Rookie 본선 진출',
          en: 'Finalist — AI Rookie National AI Competition',
          zh: '全国AI竞赛 AI Rookie 决赛入围',
        },
        recognitionType: {
          ko: 'National Competition Finalist (본선 진출 · 수상 아님)',
          en: 'National Competition Finalist (Selection, not award)',
          zh: 'National Competition Finalist（全国竞赛决赛入围，非获奖）',
        },
      },
    ],
    instagramReels: [
      {
        id: 'ai-rookie-reel-01',
        number: '01',
        url: 'https://www.instagram.com/reel/DahkBftT9We/',
        label: {
          ko: 'AI Rookie 공식 SNS 영상 01',
          en: 'AI Rookie Official SNS Video 01',
          zh: 'AI Rookie 官方社交媒体视频 01',
        },
      },
      {
        id: 'ai-rookie-reel-02',
        number: '02',
        url: 'https://www.instagram.com/reel/DZM1-R-qtbR/',
        label: {
          ko: 'AI Rookie 공식 SNS 영상 02',
          en: 'AI Rookie Official SNS Video 02',
          zh: 'AI Rookie 官方社交媒体视频 02',
        },
      },
    ],
    publication: {
      title: {
        ko: '2026 지역문제해결 PSC학생생활백서',
        en: '2026 PSC Student Life White Paper for Local Problem Solving',
        zh: '2026 地区问题解决PSC学生生活白皮书',
      },
      projectTitle: {
        ko: '한국어 쓰기 학습 도구 개발: SonGul (손글씨 인식·오류 교정 피드백 생성 앱)',
        en: 'Korean Writing Learning Tool Development: SonGul (Handwriting Recognition & Error Correction Feedback App)',
        zh: '韩语写作学习工具开发：SonGul（手写识别与纠错反馈生成应用）',
      },
      awardCategory: {
        ko: '은상 수상작 05',
        en: 'Silver Award Entry 05',
        zh: '银奖获奖作品 05',
      },
      locationLabel: {
        ko: 'PDF 33쪽부터 · 인쇄 기준 64~78쪽',
        en: 'From PDF p. 33 · Printed pp. 64–78',
        zh: '原 PDF 第33页起 · 印刷页码 64~78页',
      },
      description: {
        ko: '2026 지역문제해결 PSC학생생활백서에 은상 수상작으로 수록된 SonGul 프로젝트의 공식 활동 보고서입니다. 문제 발견, 사용자 조사, 기술적 접근, 전문가 자문, 서비스 설계 및 평가 과정을 담고 있습니다.',
        en: 'Official activity report for the SonGul project published as a Silver Award entry in the 2026 PSC Student Life White Paper for Local Problem Solving. It documents problem discovery, user research, technical approach, expert consultations, service design, and evaluation. (Original Korean publication)',
        zh: '作为银奖获奖作品收录于《2026 地区问题解决PSC学生生活白皮书》的 SonGul 项目官方活动报告，完整记录了问题发现、用户调研、技术路径、专家咨询、服务设计与评估过程。（韩文原版资料）',
      },
      pdfUrl: '/assets/projects/songul/psc-whitepaper-excerpt.pdf',
      previewImageUrl: '/assets/projects/songul/psc-whitepaper-preview.png',
      downloadName: 'SonGul_PSC_Whitepaper_Excerpt.pdf',
      totalPages: 8,
      originalStartPdfPage: 33,
      koreanOnly: true,
    },
    reflection: {
      ko: '실제 외국인 학습자와 교육 전문가의 의견을 수집하고 분석하는 과정에서, 기술 중심의 개발보다 사용자 요구에 기반한 문제 정의와 검증이 중요하다는 점을 경험했습니다. 시장조사, 서비스 설계, 전문가 자문 및 정량적·정성적 평가를 통해 AI 기술의 교육적 활용 가능성과 사용자 중심의 서비스 개발 방법을 탐구했습니다.',
      en: 'Collecting and analyzing feedback from real international learners and education experts taught me that user-centered problem definition and validation matter more than technology-first development. Through market research, service design, expert consultations, and quantitative and qualitative evaluation, I explored both the educational potential of AI and user-centered methods for building meaningful services.',
      zh: '在收集与分析真实外国学习者及教育专家意见的过程中，我深刻体会到相比以技术为中心的开发，立足用户需求的问题定义与验证更为关键。通过市场调研、服务设计、专家咨询以及定量与定性评估，我深入探索了人工智能的教育应用潜力与以用户为中心的服务开发方法。',
    },
    tags: ['VLM', 'Handwriting', 'RAG', 'Multimodal AI'],
    media: null,
    links: { github: null, demo: null, slides: null },
  },
  {
    id: 'wheelchair',
    assetKey: 'wheelchair',
    featured: true,
    categoryKey: 'embedded',
    category: { ko: '임베디드 시스템', en: 'Embedded Systems', zh: '嵌入式系统' },
    period: '2025.09–12',
    year: '2025',
    title: {
      ko: '전동휠체어 후방 보조 시스템',
      en: 'Smart Rear-Assist System for Electric Wheelchairs',
      zh: '智能电动轮椅后方辅助系统',
    },
    summary: {
      ko: 'Arduino와 초음파 센서를 활용해 후방 장애물을 감지하고 LCD로 거리 정보를 제공하는 보조 시스템.',
      en: 'An Arduino-based rear obstacle detection system using ultrasonic sensing and LCD feedback.',
      zh: '基于Arduino及超声波传感器检测后方障碍物，通过LCD反馈距离信息。',
    },
    contribution: {
      ko: '시각화, 문서화 및 최종 발표 참여',
      en: 'System visualization, documentation and final presentation',
      zh: '参与系统可视化、文档整理及最终展示',
    },
    recognition: {
      ko: 'PSC 학습공동체 최우수상 (1위)',
      en: 'Grand Prize (1st Place), PSC Learning Community Program',
      zh: '获PSC学习共同体项目最高奖（第一名）',
    },
    tags: ['Arduino', 'HC-SR04', 'LCD', 'Prototyping'],
    media: null,
    links: { github: null, demo: null, slides: null },
  },
  {
    id: 'vacancy',
    assetKey: 'vacancy',
    featured: false,
    categoryKey: 'ml',
    category: { ko: '머신러닝', en: 'Machine Learning', zh: '机器学习' },
    period: '2026',
    year: '2026',
    title: {
      ko: '공공임대주택 장기공실 위험예측',
      en: 'Long-Term Vacancy Risk Prediction for Public Rental Housing',
      zh: '公共租赁住房长期空置风险预测',
    },
    summary: {
      ko: '공공임대 데이터 기반 장기공실 위험을 분석하고 예측 모델 및 설명가능 AI를 활용하는 프로젝트.',
      en: 'A project analyzing vacancy risk through public rental housing data, predictive modeling and explainable AI.',
      zh: '利用公共租赁住房数据、预测模型与可解释人工智能分析长期空置风险。',
    },
    demoVideo: {
      src: '/assets/projects/public-housing/demo.mp4',
      poster: '/assets/projects/public-housing/poster.jpg',
      title: {
        ko: '서비스 시연 영상',
        en: 'Service Demonstration',
        zh: '服务演示视频',
      },
      description: {
        ko: '공공임대주택 계약 공백 및 장기공실 위험 점수를 예측하고 SHAP 기반 주요 예측 기여 요인과 지역 공간분석 결과를 탐색하는 실제 웹 서비스 시연 영상입니다.',
        en: 'Actual web service demonstration presenting public rental housing vacancy risk prediction, SHAP-based feature contribution explanations, and regional spatial analysis.',
        zh: '公共租赁住房长期空置风险预测网页服务演示视频，展示风险评分预测、基于 SHAP 的关键特征归因解释与区域空间分析。',
      },
    },
    tags: ['Predictive Modeling', 'SHAP', 'Public Data'],
    media: null,
    links: { github: null, demo: null, slides: null },
  },
  {
    id: 'milking',
    assetKey: 'milking',
    featured: false,
    categoryKey: 'robotics',
    category: { ko: '로보틱스 및 제어', en: 'Robotics & Control', zh: '机器人与控制' },
    period: null,
    year: null,
    title: {
      ko: '착유로봇 제어 설계',
      en: 'Robotic Milking System Control Design',
      zh: '挤奶机器人控制系统设计',
    },
    summary: {
      ko: '로봇의 인식과 제어를 연결하는 착유 시스템 설계 프로젝트. PID 제어와 시각 인식 기술을 학습하고 적용 가능성을 탐구했다.',
      en: 'A design project exploring robotic perception and control, including PID control and visual perception.',
      zh: '探索机器人感知与控制的系统设计项目，涉及PID控制与视觉感知技术。',
    },
    tags: ['PID', 'Robot Control', 'Vision'],
    media: null,
    links: { github: null, demo: null, slides: null },
  },
  {
    id: 'ecg',
    assetKey: 'ecg',
    featured: false,
    categoryKey: 'healthcare',
    category: { ko: '헬스케어 AI', en: 'Healthcare AI', zh: '医疗AI' },
    period: null,
    year: null,
    title: {
      ko: 'ECG 심방세동 탐지',
      en: 'ECG-Based Atrial Fibrillation Detection',
      zh: '基于心电图的房颤检测',
    },
    summary: {
      ko: '심전도 신호를 바탕으로 심방세동 탐지 모델을 탐구한 AI 프로젝트.',
      en: 'An AI project exploring detection of atrial fibrillation from ECG signals.',
      zh: '探索利用心电信号检测房颤的人工智能项目。',
    },
    tags: ['ECG', 'Machine Learning', 'Healthcare AI'],
    media: null,
    links: { github: null, demo: null, slides: null },
  },
  {
    id: 'contract',
    assetKey: 'contract',
    featured: false,
    categoryKey: 'legal',
    category: { ko: '리걸 AI', en: 'Legal AI', zh: '法律AI' },
    period: null,
    year: null,
    title: {
      ko: '외국인 근로계약서 분석',
      en: 'Employment Contract Analysis for Foreign Workers',
      zh: '外籍劳动者劳动合同分析',
    },
    summary: {
      ko: 'OCR 기반 계약서 정보 추출과 번역·주의 조항 안내를 지원하는 프로토타입.',
      en: 'A prototype supporting OCR-based contract information extraction, translation and clause review.',
      zh: '支持基于OCR的合同信息提取、翻译及条款提示的原型系统。',
    },
    contribution: {
      ko: '샘플 계약서 및 정보 추출 결과 점검',
      en: 'Reviewed sample contracts and extraction outputs',
      zh: '参与样本合同及信息提取结果检查',
    },
    tags: ['OCR', 'LLM', 'Contract Analysis'],
    media: null,
    links: { github: null, demo: null, slides: null },
  },
  {
    id: 'heat',
    assetKey: 'heat',
    featured: false,
    categoryKey: 'spatial',
    category: { ko: '공간 데이터 분석', en: 'Spatial Data Analysis', zh: '空间数据分析' },
    period: null,
    year: null,
    title: {
      ko: '도시 열섬 대응시설 입지 추천',
      en: 'Site Recommendation for Urban Heat Island Mitigation Facilities',
      zh: '城市热岛缓解设施选址推荐',
    },
    summary: {
      ko: '공간 및 공공 통계 데이터를 활용하여 도시 열섬 대응시설의 입지 후보를 탐색하는 프로젝트.',
      en: 'A project exploring potential facility locations using spatial and public statistical data.',
      zh: '利用空间及公共统计数据探索城市热岛缓解设施的候选位置。',
    },
    tags: ['Spatial Analysis', 'Public Data', 'Visualization'],
    media: null,
    links: { github: null, demo: null, slides: null },
  },
];
