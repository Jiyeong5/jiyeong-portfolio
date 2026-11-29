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
  tagline?: LocalizedText;
  logo?: {
    dark: string;
    white: string;
  };
  summary: LocalizedText;
  contribution?: LocalizedText;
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
        en: 'Collaborated as a 3-member team (Jeon Mungi, Maxwell Dave, Oh Jiyeong) to design and implement a profile-aware LLM Multi-Agent system (Supervisor + Welfare, Administration, and Lifestyle & Culture agents)',
        zh: '与3人团队（Jeon Mungi、Maxwell Dave、吴志荣）协作，设计并实现了基于无障碍档案的 LLM 多智能体系统（总控 + 福利/政务/生活文化专业智能体）',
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
    id: 'songul',
    assetKey: 'songul',
    featured: true,
    categoryKey: 'multimodal',
    category: { ko: '멀티모달 AI', en: 'Multimodal AI', zh: '多模态AI' },
    period: '2026.06–08',
    year: '2026',
    title: {
      ko: 'SonGul',
      en: 'SonGul',
      zh: 'SonGul',
    },
    summary: {
      ko: '외국인 한국어 학습자를 위한 손글씨 오류 탐지 및 설명형 피드백 서비스. 시각적 손글씨 특징과 문장 의미를 연결하고 RAG를 활용한다.',
      en: 'A multimodal AI feedback system for Korean handwriting learners. Combines visual handwriting features and sentence semantics with RAG for explanatory feedback.',
      zh: '面向韩语学习者的多模态手写反馈系统，结合手写视觉特征、句子语义与检索增强生成，提供解释性反馈。',
    },
    contribution: {
      ko: '기획, 데이터 수집 및 모델 파이프라인 설계 참여',
      en: 'Planning, data collection and model pipeline design',
      zh: '参与项目策划、数据收集及模型流程设计',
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
    tags: ['VLM', 'Handwriting', 'RAG', 'Multimodal AI'],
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
