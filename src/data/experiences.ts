import { LocalizedText } from '../locales/types';

export interface ExperienceVideoConfig {
  /**
   * Controls whether the presentation video is publicly rendered.
   * Set to `false` (and remove static video files under public/assets/experiences/mentoring/)
   * before public deployment if mentee/guardian publication consent is not confirmed.
   */
  isPublic: boolean;
  src: string;
  poster: string;
  title: LocalizedText;
  koreanOriginalOnly?: boolean;
}

export interface ExperienceAwardItem {
  id: string;
  title: LocalizedText;
  issuer: LocalizedText;
  date: string;
  previewImage: string;
  koreanOriginalOnly?: boolean;
}

export interface ExperiencePublicPdf {
  url: string;
  downloadName: string;
  title: LocalizedText;
  pages: number;
  koreanOriginalOnly?: boolean;
}

export interface ExperienceReflection {
  heading: LocalizedText;
  paragraphs: Record<'ko' | 'en' | 'zh', string[]>;
  quote: LocalizedText;
}

export type ExperienceDateValue = string | LocalizedText;

export function toLocalizedExperienceDate(date: ExperienceDateValue): LocalizedText {
  if (typeof date === 'string') {
    return { ko: date, en: date, zh: date };
  }
  return date;
}

export interface ExperienceItem {
  id: string;
  date: ExperienceDateValue;
  isOngoing?: boolean;
  year: string | null;
  title: LocalizedText;
  detail: LocalizedText;
  /** Order inside the Homepage "Beyond Engineering > Sharing Knowledge" accordion */
  sharingKnowledgeOrder?: number;
  organizationLabelType?: 'affiliation' | 'host';
  organization?: LocalizedText;
  program?: LocalizedText;
  role?: LocalizedText;
  keyActivities?: LocalizedText;
  achievements?: LocalizedText[];
  fullDescription?: LocalizedText;
  reflection?: ExperienceReflection;
  video?: ExperienceVideoConfig;
  awards?: ExperienceAwardItem[];
  publicPdf?: ExperiencePublicPdf;
}

export interface ScholarshipItem {
  id: string;
  date: LocalizedText;
  year: string | null;
  title: LocalizedText;
}

export interface HonorItem {
  id: string;
  date: string | null;
  year: string | null;
  isSelectionOnly: boolean;
  projectId?: string;
  title: LocalizedText;
}

export interface LanguageQualificationItem {
  id: string;
  kind: 'language' | 'certification';
  text: LocalizedText;
}

export interface GlobalExperienceItem {
  id: string;
  date: string | null;
  year: string | null;
  text: LocalizedText;
}

export const SELECTED_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-art',
    date: '2024.04–12',
    year: '2024',
    title: {
      ko: '미술학원 보조강사',
      en: 'Assistant Art Instructor',
      zh: '美术助教',
    },
    detail: {
      ko: '아동 미술수업 보조 및 작품 지도',
      en: "Supported children's art classes and provided feedback",
      zh: '协助儿童美术课程并指导作品',
    },
  },
  {
    id: 'exp-lab',
    date: {
      ko: '2025.03–현재',
      en: '2025.03–Present',
      zh: '2025.03–至今',
    },
    isOngoing: true,
    year: '2025',
    title: {
      ko: '인공지능융합연구소(G101) 학부연구생',
      en: 'Undergraduate Researcher, AI Convergence Research Institute (G101)',
      zh: '人工智能融合研究所（G101）本科生研究员',
    },
    detail: {
      ko: '머신러닝 학습 및 회로 실습',
      en: 'Machine learning study and circuit practice',
      zh: '机器学习与电路实践',
    },
  },
  {
    id: 'exp-ta',
    date: '2025.09–2025.12',
    year: '2025',
    sharingKnowledgeOrder: 1,
    organizationLabelType: 'affiliation',
    title: {
      ko: '학부 TA 활동',
      en: 'Undergraduate Teaching Assistant',
      zh: '本科生教学助理',
    },
    detail: {
      ko: '신입생 대상 PSC 세미나 수업 보조, 학습공동체 활동 및 대학생활 적응 지원',
      en: 'Assisted Freshman PSC Seminar classes, learning community activities, and university adjustment',
      zh: '协助新生PSC研讨课教学、学习共同体活动及大学生活适应',
    },
    organization: {
      ko: '부산외국어대학교',
      en: 'Busan University of Foreign Studies',
      zh: '釜山外国语大学',
    },
    program: {
      ko: '신입생 대상 PSC 세미나',
      en: 'Freshman PSC Seminar',
      zh: '新生PSC研讨课',
    },
    role: {
      ko: '학부 TA',
      en: 'Undergraduate Teaching Assistant',
      zh: '本科生教学助理',
    },
    fullDescription: {
      ko: '신입생 대상 PSC 세미나의 수업을 보조하며 학습공동체 활동과 대학생활 적응을 지원했습니다. 신입생들이 새로운 학업 환경을 이해하고 주체적으로 대학생활을 설계할 수 있도록 돕는 과정에서 소통과 책임, 배움을 나누는 것의 가치를 경험했습니다.',
      en: 'Assisted with the Freshman PSC Seminar, supporting learning community activities and helping first-year students adjust to university life. Guiding freshmen to understand their new academic environment and design their own university paths taught me the value of communication, responsibility, and sharing what I have learned.',
      zh: '协助新生PSC研讨课的教学工作，支持学习共同体活动及新生的大学生活适应。在帮助新生了解全新学业环境、自主规划大学生活的过程中，我深刻体会到了沟通、责任以及分享所学知识的价值。',
    },
  },
  {
    id: 'exp-mentor',
    date: '2026.03–2026.06',
    year: '2026',
    sharingKnowledgeOrder: 2,
    organizationLabelType: 'host',
    title: {
      ko: '2026-1 청소년 꿈드림 진로 멘토링',
      en: '2026 Spring Youth Career Mentoring Program',
      zh: '2026年春季青少年职业规划指导项目',
    },
    detail: {
      ko: '진로 탐색, 직업 가치관 형성, 맞춤형 멘토링 자료 제작 및 AI 시대 진로 설계 지원',
      en: 'Career exploration, career values formation, tailored mentoring materials, and AI-era career planning',
      zh: '职业探索、职业价值观培养、定制辅导资料制作及AI时代职业规划支持',
    },
    organization: {
      ko: '부산외국어대학교 진로개발센터',
      en: 'Career Development Center, Busan University of Foreign Studies',
      zh: '釜山外国语大学职业发展中心',
    },
    role: {
      ko: '청소년 진로 멘토',
      en: 'Youth Career Mentor',
      zh: '青少年职业规划导师',
    },
    keyActivities: {
      ko: '진로 탐색, 직업 가치관 형성, 맞춤형 멘토링 자료 제작, AI 시대의 진로 설계 지원',
      en: 'Career exploration, shaping career values, creating tailored mentoring materials, and guiding career design in the AI era',
      zh: '职业探索、职业价值观塑造、定制化辅导资料编写、AI时代的职业规划支持',
    },
    achievements: [
      {
        ko: '동래장학회 우수상',
        en: 'Excellence Award, Dongnae Scholarship Foundation',
        zh: '东莱奖学会优秀奖',
      },
      {
        ko: '부산외국어대학교 우수 멘토상',
        en: 'Outstanding Mentor Award, Busan University of Foreign Studies',
        zh: '釜山外国语大学优秀导师奖',
      },
    ],
    reflection: {
      heading: {
        ko: '함께 고민하며, 함께 성장하다.',
        en: 'Thinking together, growing together.',
        zh: '共同思考，共同成长。',
      },
      paragraphs: {
        ko: [
          '부산외국어대학교 진로개발센터가 주관한 청소년 꿈드림 진로 멘토링에서 멘토로 활동하며 청소년의 진로 탐색을 지원했습니다. 인공지능으로 인한 미래 직업의 변화에 불안을 느끼던 멘티와 함께 AI로 대체될 직업을 피하는 것이 아니라, AI를 활용해 자신만의 진로를 설계하는 방향을 고민했습니다.',
          '매 활동에 필요한 자료와 질문을 직접 준비하고, 멘티가 자신의 흥미와 강점을 발견하여 주체적인 직업 가치관을 형성할 수 있도록 지원했습니다. 그 결과 멘티는 공학과 금융 분야에 관심을 갖고 사회에 기여할 수 있는 진로를 구체적으로 설계해 나갔습니다.',
          '멘토링 과정에서 마주한 어려움은 상대방의 관점에서 생각하고 진솔한 소통을 통해 문제를 해결하는 자세를 배우는 계기가 되었습니다. 저 역시 자신의 전공과 진로를 깊이 성찰하며, 기술은 사람을 대체하는 것이 아니라 사람의 가능성을 넓히는 방향으로 발전해야 한다는 책임감을 갖게 되었습니다. 기술적 역량만큼 사람을 이해하는 자세가 중요하다는 사실을 깨달은 뜻깊은 경험이었습니다.',
        ],
        en: [
          'As a mentor in the Youth Career Mentoring Program hosted by the BUFS Career Development Center, I supported a youth mentee in exploring future career paths. Working with a mentee who felt anxious about how artificial intelligence is reshaping future jobs, we focused not on avoiding roles that AI might replace, but on designing a career path that leverages AI as a creative tool.',
          'For every session, I prepared custom materials and guiding questions so my mentee could discover their own interests and strengths and build independent career values. Through this process, the mentee developed concrete goals spanning engineering and finance aimed at contributing to society.',
          'Navigating challenges during mentoring taught me to see from another person’s perspective and solve problems through honest communication. Reflecting on my own major and path, I gained a deeper sense of responsibility that technology should evolve not to replace people, but to expand human possibility. It was a meaningful experience that reminded me that understanding people matters just as much as technical capability.',
        ],
        zh: [
          '我在釜山外国语大学职业发展中心主办的“青少年梦想起航职业规划指导项目”中担任导师，协助青少年开展职业探索。面对因人工智能带来未来职业变化而感到不安的学员，我们没有一味回避可能被AI替代的职业，而是一起探讨如何运用AI去规划属于自己的发展方向。',
          '每次活动前，我都亲自准备所需资料和引导问题，帮助学员发掘自身兴趣与优势，逐步形成独立自主的职业价值观。最终，学员对工程与金融领域产生了浓厚兴趣，并具体规划出了能够回馈社会的职业路径。',
          '在指导过程中遇到的困难，促使我学会站在对方的立场思考，并通过真诚沟通解决问题。我也借此深入反思了自己的专业与未来方向，更加坚定了一份责任感：技术的发展不是为了取代人，而是为了拓展人的可能性。这段宝贵的经历让我深刻体会到，理解他人的态度与专业技术能力同样重要。',
        ],
      },
      quote: {
        ko: '기술은 사람을 대체하는 것이 아니라, 사람의 가능성을 넓히는 방향으로 발전해야 한다.',
        en: 'Technology should evolve not to replace people, but to expand human possibility.',
        zh: '技术的发展不是为了取代人，而是为了拓展人的可能性。',
      },
    },
    video: {
      isPublic: true,
      src: '/assets/experiences/mentoring/demo.mp4',
      poster: '/assets/experiences/mentoring/video-thumbnail.webp',
      title: {
        ko: '청소년 꿈드림 진로 멘토링 최종 활동 발표',
        en: 'Youth Career Mentoring — Final Presentation',
        zh: '青少年职业规划指导项目成果汇报',
      },
      koreanOriginalOnly: true,
    },
    awards: [
      {
        id: 'mentoring-award-dongnae',
        title: {
          ko: '우수상',
          en: 'Excellence Award',
          zh: '优秀奖',
        },
        issuer: {
          ko: '(재)동래장학회',
          en: 'Dongnae Scholarship Foundation',
          zh: '财团法人东莱奖学会',
        },
        date: '2026.06.13',
        previewImage: '/assets/experiences/mentoring/award-01.webp',
        koreanOriginalOnly: true,
      },
      {
        id: 'mentoring-award-bufs',
        title: {
          ko: '우수 멘토상',
          en: 'Outstanding Mentor Award',
          zh: '优秀导师奖',
        },
        issuer: {
          ko: '부산외국어대학교 진로개발센터',
          en: 'BUFS Career Development Center',
          zh: '釜山外国语大学职业发展中心',
        },
        date: '2026.06.13',
        previewImage: '/assets/experiences/mentoring/award-02.webp',
        koreanOriginalOnly: true,
      },
    ],
    publicPdf: {
      url: '/assets/experiences/mentoring/awards-public.pdf',
      downloadName: 'OH_JIYEONG_Youth_Career_Mentoring_Awards_Public.pdf',
      title: {
        ko: '2026-1 청소년 꿈드림 진로 멘토링 공개용 상장 (2건)',
        en: '2026 Spring Youth Career Mentoring — Public Award Certificates (2)',
        zh: '2026年春季青少年职业规划指导项目公开版奖状（2份）',
      },
      pages: 2,
      koreanOriginalOnly: true,
    },
  },
  {
    id: 'exp-agent',
    date: '2026.09~2026.12',
    year: '2026',
    organizationLabelType: 'host',
    title: {
      ko: '다국어 AI 에이전트 개발 고급과정 이수',
      en: 'Advanced Multilingual AI Agent Development Program — Completed',
      zh: '多语言AI智能体开发高级课程结业',
    },
    organization: {
      ko: '부산외국어대학교 AI부트캠프사업단-모두의 연구소',
      en: 'BUFS AI Bootcamp × MODULABS',
      zh: '釜山外国语大学AI训练营项目组 × MODULABS',
    },
    detail: {
      ko: 'AI 융합 프로젝트 및 실습',
      en: 'Interdisciplinary AI projects and practice',
      zh: '跨学科AI项目与实践',
    },
  },
];

export const SCHOLARSHIPS: ScholarshipItem[] = [
  {
    id: 'sch-national',
    date: { ko: '2026.03–2027.12', en: '2026.03–2027.12', zh: '2026.03–2027.12' },
    year: '2026',
    title: {
      ko: '국가우수장학금(이공계)',
      en: 'National Scholarship for Science and Engineering Excellence',
      zh: '国家理工科优秀人才奖学金',
    },
  },
  {
    id: 'sch-busan',
    date: { ko: '2025 봄 (CV 기준)', en: '2025 spring (CV)', zh: '2025年春季（简历记载）' },
    year: '2025',
    title: {
      ko: '부산지역인재장학금(IT계열)',
      en: 'Busan Regional Talent Scholarship (IT Track)',
      zh: '釜山地区人才奖学金（IT类别）',
    },
  },
];

export const HONORS: HonorItem[] = [
  {
    id: 'hon-psc-lc',
    date: '2025',
    year: '2025',
    isSelectionOnly: false,
    title: {
      ko: 'PSC 학습공동체 최우수상(1위)',
      en: 'Grand Prize (1st Place), PSC Learning Community Program',
      zh: 'PSC学习共同体项目最高奖（第一名）',
    },
  },
  {
    id: 'hon-psc-wp',
    date: '2026',
    year: '2026',
    isSelectionOnly: false,
    projectId: 'songul',
    title: {
      ko: '지역문제해결 PSC학생생활백서 공모전 은상 (SonGul)',
      en: 'Silver Award — PSC Student Life White Paper Competition for Local Problem Solving (SonGul)',
      zh: '地区问题解决PSC学生生活白皮书竞赛银奖（SonGul）',
    },
  },
  {
    id: 'hon-ai-rookie',
    date: '2026',
    year: '2026',
    isSelectionOnly: true,
    projectId: 'songul',
    title: {
      ko: '전국민 AI 경진대회 AI Rookie 본선 진출',
      en: 'Finalist — AI Rookie National AI Competition',
      zh: '全国AI竞赛 AI Rookie 决赛入围',
    },
  },
  {
    id: 'hon-mentor-dongnae',
    date: '2026.06.13',
    year: '2026',
    isSelectionOnly: false,
    title: {
      ko: '(재)동래장학회 우수상 (청소년 꿈드림 진로 멘토링)',
      en: 'Excellence Award, Dongnae Scholarship Foundation (Youth Career Mentoring)',
      zh: '财团法人东莱奖学会优秀奖（青少年职业规划指导项目）',
    },
  },
  {
    id: 'hon-mentor-bufs',
    date: '2026.06.13',
    year: '2026',
    isSelectionOnly: false,
    title: {
      ko: '부산외국어대학교 우수 멘토상 (청소년 꿈드림 진로 멘토링)',
      en: 'Outstanding Mentor Award, BUFS Career Development Center (Youth Career Mentoring)',
      zh: '釜山外国语大学优秀导师奖（青少年职业规划指导项目）',
    },
  },
];

export const LANGUAGES_AND_QUALIFICATIONS: LanguageQualificationItem[] = [
  {
    id: 'lang-ko',
    kind: 'language',
    text: { ko: '한국어 — 모국어', en: 'Korean — Native', zh: '韩语 — 母语' },
  },
  {
    id: 'lang-en',
    kind: 'language',
    text: { ko: '영어 — TOEIC 880', en: 'English — TOEIC 880', zh: '英语 — TOEIC 880' },
  },
  {
    id: 'lang-zh',
    kind: 'language',
    text: { ko: '중국어 — 복수전공', en: 'Chinese — Double major', zh: '汉语 — 双专业' },
  },
  {
    id: 'cert-ai900',
    kind: 'certification',
    text: {
      ko: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
      en: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
      zh: 'Microsoft Azure AI 基础认证（AI-900）',
    },
  },
];

export const GLOBAL_EXPERIENCES: GlobalExperienceItem[] = [
  {
    id: 'glob-kaplan',
    date: '2025 Winter',
    year: '2025',
    text: {
      ko: '영국 Torquay, Kaplan International Languages 영어 어학연수 (CV: Winter 2025)',
      en: 'English language program at Kaplan International Languages, Torquay, UK (CV: Winter 2025)',
      zh: '英国托基Kaplan英语语言课程（简历记载：2025年冬季）',
    },
  },
  {
    id: 'glob-sisu',
    date: '2026.07',
    year: '2026',
    text: {
      ko: '상해외국어대학교 여름 중국어 프로그램 (2026.07, 4학점 인정)',
      en: 'International Summer Program in Chinese Studies, Shanghai International Studies University (Jul 2026, 4 credits recognized)',
      zh: '上海外国语大学汉语国际暑期项目（2026年7月，获认定4学分）',
    },
  },
  {
    id: 'glob-etandem',
    date: null,
    year: null,
    text: {
      ko: '국제 e-Tandem: 언어 및 문화 교류',
      en: 'International e-Tandem: language and intercultural exchange',
      zh: '国际e-Tandem：语言与跨文化交流',
    },
  },
];
