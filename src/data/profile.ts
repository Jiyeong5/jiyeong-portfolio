import { LocalizedText } from '../locales/types';

export interface MajorTrack {
  id: string;
  role: LocalizedText;
  name: LocalizedText;
  note?: LocalizedText;
}

export interface GrowthMetric {
  id: string;
  value: string;
  numericTarget: number;
  startValue?: number;
  decimals: number;
  durationMs: number;
  suffix?: string;
  label: LocalizedText;
  description?: LocalizedText;
  featured?: boolean;
}

export interface JourneyStep {
  year: string;
  theme: string;
  isPlan: boolean;
  description: LocalizedText;
}

export interface ExpertiseArea {
  id: string;
  title: LocalizedText;
  experienceType:
    | 'researchInterest'
    | 'projectExperience'
    | 'projectCourseExperience'
    | 'learningProjectExperience';
  tags: string[];
  featuredVisual?: 'robotics' | 'agents';
}

export interface BeyondEngineeringItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GoalItem {
  id: string;
  horizon: 'short' | 'long';
  category?: LocalizedText;
  text: LocalizedText;
}

export interface CoreValueItem {
  character: string;
  englishVerb: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface LearningInstitution {
  id: string;
  wordmark: LocalizedText;
  fullName: LocalizedText;
  context: LocalizedText;
}

export const PROFILE = {
  brand: 'JIYEONG.',
  subtitle: 'A Living Archive',
  name: {
    ko: '오지영',
    en: 'OH JIYEONG',
    zh: 'OH JIYEONG',
  } as LocalizedText,
  displayName: 'OH JIYEONG',
  heroTitle: {
    ko: '지식을 탐구하고, 가능성을 구현하다',
    en: 'Exploring Intelligence, Engineering Possibilities.',
    zh: '探索智能，创造可能。',
  } as LocalizedText,
  university: {
    ko: '부산외국어대학교',
    en: 'Busan University of Foreign Studies',
    zh: '釜山外国语大学',
  } as LocalizedText,
  attendance: {
    ko: '2024.03 – 2028.02 (졸업 예정)',
    en: '2024.03 – 2028.02 (expected)',
    zh: '2024.03 – 2028.02 (预计毕业)',
  } as LocalizedText,
  identity: {
    ko: '학부생 · Physical AI 및 로보틱스 연구 관심',
    en: 'Undergraduate · Research interests in Physical AI & Robotics',
    zh: '本科生 · 关注物理人工智能与机器人研究',
  } as LocalizedText,
  heroTags: ['Physical AI', 'Robotics', 'Robot Learning', 'AI Agents', 'Electronics'],
  closingSlogan: {
    ko: '계속 배우고, 계속 성장하다.',
    en: 'Always learning. Always evolving.',
    zh: '持续学习，不断成长。',
  } as LocalizedText,
};

export const MAJORS: MajorTrack[] = [
  {
    id: 'primary',
    role: { ko: '제1전공', en: 'Primary Major', zh: '第一专业' },
    name: {
      ko: '전자인공지능융합학과',
      en: 'Electronic AI Convergence',
      zh: '电子与人工智能融合',
    },
  },
  {
    id: 'double-1',
    role: { ko: '복수전공 1', en: 'Double Major 1', zh: '双专业 1' },
    name: {
      ko: '중국어학과',
      en: 'Chinese',
      zh: '汉语',
    },
  },
  {
    id: 'double-2',
    role: { ko: '복수전공 2', en: 'Double Major 2', zh: '双专业 2' },
    name: {
      ko: 'AI에이전트개발전공',
      en: 'AI Agent Development',
      zh: 'AI智能体开发',
    },
  },
];

export const ABOUT_PARAGRAPHS: Record<'ko' | 'en' | 'zh', string[]> = {
  ko: [
    '저는 전자공학과 인공지능을 기반으로 지능형 시스템과 로보틱스를 탐구하고 있는 학부생입니다. 특히 인공지능이 물리적 세계를 이해하고 상호작용하는 과정에 관심을 두고, 로봇 학습과 지능형 제어 시스템에 대한 탐구를 이어가고 있습니다.',
    '새로운 분야에 대한 호기심을 바탕으로 끊임없이 질문하며, 배운 지식을 실제 문제에 적용하고 구체적인 결과물로 발전시키는 과정에서 즐거움을 느낍니다. 다양한 AI 융합 프로젝트와 연구 활동을 통해 기술적 역량과 문제 해결 능력을 쌓고 있으며, 외국어 학습과 국제적 교류를 통해 세상을 바라보는 시야를 넓혀가고 있습니다.',
    '전공의 경계에 머무르지 않고 서로 다른 학문과 기술, 언어와 문화를 연결하며 새로운 가능성을 발견하고자 합니다. 끊임없는 탐구와 도전을 통해 기술적 전문성과 융합적 사고를 겸비하고, 새로운 가치를 창출하는 연구자로 성장하는 것이 저의 목표입니다.',
  ],
  en: [
    'I am an undergraduate student exploring intelligent systems and robotics through electronics and artificial intelligence. I am particularly interested in how AI understands and interacts with the physical world, and I continue to deepen my understanding of robot learning and intelligent control systems.',
    'Driven by curiosity about unfamiliar fields, I continuously ask questions and find fulfillment in applying what I have learned to real-world problems and transforming knowledge into tangible outcomes. Through interdisciplinary AI projects and research activities, I am developing my technical expertise and problem-solving skills while broadening my perspectives through language learning and international exchange.',
    'Rather than confining myself to the boundaries of a single discipline, I seek to connect diverse academic fields, technologies, languages, and cultures to discover new possibilities. My goal is to grow into a researcher who combines technical expertise with interdisciplinary thinking and creates new value through continuous inquiry and challenges.',
  ],
  zh: [
    '我是一名以电子工程与人工智能为基础，探索智能系统与机器人技术的本科生。我尤其关注人工智能如何理解物理世界并与之交互，并持续深入学习机器人学习与智能控制系统。',
    '怀着对未知领域的好奇心，我不断提出问题，并享受将所学知识应用于实际问题、转化为具体成果的过程。通过参与跨学科人工智能项目和研究活动，我不断积累技术能力，提升解决问题的能力，同时通过外语学习与国际交流拓宽自己的视野。',
    '我希望突破单一专业的界限，将不同学科、技术、语言与文化相互连接，从中发现新的可能。通过持续探索与不断挑战，我希望成长为一名兼具专业技术能力与跨学科思维、能够创造新价值的研究者。',
  ],
};

export const LEARNING_INSTITUTIONS: LearningInstitution[] = [
  {
    id: 'bufs',
    wordmark: {
      ko: 'BUFS',
      en: 'BUFS',
      zh: 'BUFS',
    },
    fullName: {
      ko: '부산외국어대학교',
      en: 'Busan University of Foreign Studies',
      zh: '釜山外国语大学',
    },
    context: {
      ko: '학부 재학 (2024.03–)',
      en: 'Undergraduate Studies (2024.03–)',
      zh: '本科在读 (2024.03–)',
    },
  },
  {
    id: 'ai-bootcamp',
    wordmark: {
      ko: 'AI부트캠프',
      en: 'AI Bootcamp',
      zh: 'AI训练营',
    },
    fullName: {
      ko: 'AI부트캠프사업단 × 모두의연구소',
      en: 'BUFS AI Bootcamp × MODULABS',
      zh: '釜山外国语大学AI训练营项目组 × MODULABS',
    },
    context: {
      ko: '다국어 AI 에이전트 개발 교육',
      en: 'Multilingual AI Agent Development Program',
      zh: '多语言AI智能体开发培训项目',
    },
  },
  {
    id: 'sisu',
    wordmark: {
      ko: 'SISU',
      en: 'SISU',
      zh: 'SISU',
    },
    fullName: {
      ko: '상해외국어대학교',
      en: 'Shanghai International Studies University',
      zh: '上海外国语大学',
    },
    context: {
      ko: '여름 중국어 프로그램 (2026.07)',
      en: 'Summer Chinese Program (Jul 2026)',
      zh: '汉语国际暑期项目 (2026.07)',
    },
  },
  {
    id: 'kaplan',
    wordmark: {
      ko: 'Kaplan',
      en: 'Kaplan',
      zh: 'Kaplan',
    },
    fullName: {
      ko: 'Kaplan International Languages',
      en: 'Kaplan International Languages, Torquay',
      zh: '英国托基 Kaplan 英语语言课程',
    },
    context: {
      ko: '영국 영어 어학연수 (2025 겨울)',
      en: 'English Study in UK (Winter 2025)',
      zh: '英国英语语言课程 (2025年冬季)',
    },
  },
];

export const GROWTH_METRICS: GrowthMetric[] = [
  {
    id: 'gpa',
    value: '4.42',
    numericTarget: 4.42,
    startValue: 0,
    decimals: 2,
    durationMs: 1300,
    suffix: '/ 4.50',
    label: { ko: '평점평균', en: 'GPA', zh: '平均绩点' },
    description: {
      ko: '부산외국어대학교 · 2024.03–2028.02 졸업 예정',
      en: 'Busan University of Foreign Studies · 2024.03–2028.02 (Expected)',
      zh: '釜山外国语大学 · 2024.03–2028.02 预计毕业',
    },
    featured: true,
  },
  {
    id: 'percentage',
    value: '99.20',
    numericTarget: 99.2,
    startValue: 0,
    decimals: 2,
    durationMs: 1350,
    suffix: '/ 100',
    label: { ko: '성적 백분율', en: 'Academic Percentage', zh: '百分制成绩' },
  },
  {
    id: 'credits',
    value: '103',
    numericTarget: 103,
    startValue: 0,
    decimals: 0,
    durationMs: 1300,
    label: { ko: '취득학점', en: 'Credits Earned', zh: '已获学分' },
  },
  {
    id: 'majors',
    value: '3',
    numericTarget: 3,
    startValue: 0,
    decimals: 0,
    durationMs: 1050,
    label: { ko: '전공', en: 'Academic Majors', zh: '所学专业' },
    description: {
      ko: '제1전공 전자인공지능융합학과 외 2개 복수전공',
      en: 'Electronic AI Convergence + 2 Double Majors',
      zh: '第一专业电子与AI融合及2个双专业',
    },
  },
  {
    id: 'projects',
    value: '8',
    numericTarget: 8,
    startValue: 0,
    decimals: 0,
    durationMs: 1100,
    label: { ko: '개 프로젝트 참여', en: 'Projects Participated', zh: '项参与项目' },
  },
  {
    id: 'languages',
    value: '3',
    numericTarget: 3,
    startValue: 0,
    decimals: 0,
    durationMs: 1050,
    label: { ko: '사용·학습 언어', en: 'Languages', zh: '使用与学习语言' },
  },
  {
    id: 'toeic',
    value: '880',
    numericTarget: 880,
    startValue: 0,
    decimals: 0,
    durationMs: 1400,
    label: { ko: 'TOEIC', en: 'TOEIC Score', zh: 'TOEIC成绩' },
  },
  {
    id: 'scholarships',
    value: '2',
    numericTarget: 2,
    startValue: 0,
    decimals: 0,
    durationMs: 1050,
    label: { ko: '장학 이력', en: 'Scholarships', zh: '奖学金经历' },
    description: {
      ko: '이공계열 학비감면 및 생활비성 IT인재 장학금 수혜',
      en: 'STEM Tuition & Living-Expense IT Talent Scholarships',
      zh: '获理工科学费减免及生活费类IT人才奖学金',
    },
  },
];

export const GROWTH_JOURNEY: JourneyStep[] = [
  {
    year: '2024',
    theme: 'Discover',
    isPlan: false,
    description: {
      ko: '대학에 입학하여 공학과 AI의 기초를 배우고 언어와 문화에도 관심을 넓혔다.',
      en: 'Began university studies, building foundations in engineering and AI while exploring languages and cultures.',
      zh: '进入大学，打下工程与人工智能基础，同时拓展对语言与文化的兴趣。',
    },
  },
  {
    year: '2025',
    theme: 'Explore',
    isPlan: false,
    description: {
      ko: '연구실 활동과 전공 학습을 통해 이론을 실제 문제에 적용했다. 전동휠체어 프로젝트와 학부 TA 활동을 경험했다.',
      en: 'Applied academic knowledge to real problems through lab activities, a wheelchair assistance project and teaching assistant experience.',
      zh: '通过实验室活动、电动轮椅辅助项目及助教经历，将理论应用于实际问题。',
    },
  },
  {
    year: '2026',
    theme: 'Build',
    isPlan: false,
    description: {
      ko: 'AI 융합 프로젝트, 국제교류와 로보틱스 학습을 통해 기술적 관심을 구체화하고 연구 방향을 탐색하고 있다.',
      en: 'Developed interdisciplinary AI projects, engaged in international exchange and explored robotics to shape a research direction.',
      zh: '通过跨学科AI项目、国际交流和机器人学习，逐步明确研究方向。',
    },
  },
  {
    year: '2027',
    theme: 'Advance',
    isPlan: true,
    description: {
      ko: '로봇 학습과 지능형 제어에 대한 연구 역량을 강화하고 연구 인턴십 및 대학원 진학을 준비할 계획이다.',
      en: 'Plan to strengthen research skills in robot learning and intelligent control and prepare for research internships and graduate studies.',
      zh: '计划提升机器人学习与智能控制研究能力，并为科研实习及研究生阶段做准备。',
    },
  },
];

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'physical-ai',
    title: {
      ko: 'Physical AI 및 로보틱스',
      en: 'Physical AI & Robotics',
      zh: '物理人工智能与机器人',
    },
    experienceType: 'researchInterest',
    tags: ['VLA', 'Imitation Learning', 'Sim2Real', 'Robot Control'],
    featuredVisual: 'robotics',
  },
  {
    id: 'ai-agents',
    title: {
      ko: 'AI 에이전트 및 LLM',
      en: 'AI Agents & LLMs',
      zh: 'AI智能体与大语言模型',
    },
    experienceType: 'projectExperience',
    tags: ['RAG', 'Multi-Agent', 'Voice AI', 'Browser Automation'],
    featuredVisual: 'agents',
  },
  {
    id: 'electronics',
    title: {
      ko: '전자공학 및 임베디드 시스템',
      en: 'Electronics & Embedded Systems',
      zh: '电子工程与嵌入式系统',
    },
    experienceType: 'projectCourseExperience',
    tags: ['Arduino', 'HC-SR04', 'Raspberry Pi', 'Circuit Design'],
  },
  {
    id: 'ml-dl',
    title: {
      ko: '머신러닝 및 딥러닝',
      en: 'Machine Learning & Deep Learning',
      zh: '机器学习与深度学习',
    },
    experienceType: 'learningProjectExperience',
    tags: ['Python', 'TensorFlow', 'scikit-learn', 'VLM'],
  },
  {
    id: 'data-xai',
    title: {
      ko: '데이터 과학 및 설명가능 AI',
      en: 'Data Science & Explainable AI',
      zh: '数据科学与可解释人工智能',
    },
    experienceType: 'projectExperience',
    tags: ['pandas', 'NumPy', 'EDA', 'SHAP'],
  },
];

export const BEYOND_ENGINEERING: BeyondEngineeringItem[] = [
  {
    id: 'global',
    title: { ko: '글로벌 경험', en: 'Global experiences', zh: '全球经历' },
    description: {
      ko: '국제교류와 어학연수를 통해 다양한 문화와 관점을 경험하고 있다.',
      en: 'Exploring diverse cultures and perspectives through exchange and language programs.',
      zh: '通过国际交流与语言课程体验多元文化与视角。',
    },
  },
  {
    id: 'arts',
    title: { ko: '예술과 창의성', en: 'Arts and creativity', zh: '艺术与创造力' },
    description: {
      ko: '발레, 미술, 서예를 통해 다양한 표현 방식을 즐긴다.',
      en: 'Enjoying different forms of expression through ballet, art and calligraphy.',
      zh: '通过芭蕾、美术与书法感受不同的表达方式。',
    },
  },
  {
    id: 'sharing',
    title: { ko: '배움을 나누다', en: 'Sharing knowledge', zh: '分享所学' },
    description: {
      ko: 'TA와 멘토링을 통해 다른 사람의 학습과 성장을 지원한다.',
      en: "Supporting others' learning and growth through teaching assistance and mentoring.",
      zh: '通过助教与辅导经历支持他人的学习与成长。',
    },
  },
];

export const GOALS: GoalItem[] = [
  {
    id: 'short-academics',
    horizon: 'short',
    category: { ko: '학업', en: 'Academics', zh: '学业' },
    text: {
      ko: '세 전공의 이수요건을 충족하며 전공 심화 학습',
      en: 'Fulfill major requirements and deepen disciplinary knowledge',
      zh: '完成各专业要求并深化专业学习',
    },
  },
  {
    id: 'short-research',
    horizon: 'short',
    category: { ko: '연구', en: 'Research', zh: '研究' },
    text: {
      ko: '로봇 학습, VLA, 모방학습 및 Sim2Real 실습',
      en: 'Explore robot learning, VLA, imitation learning and Sim2Real through practice',
      zh: '通过实践探索机器人学习、VLA、模仿学习及Sim2Real',
    },
  },
  {
    id: 'short-career',
    horizon: 'short',
    category: { ko: '경력', en: 'Career', zh: '职业' },
    text: {
      ko: '로보틱스 및 AI 연구 인턴십에 도전',
      en: 'Pursue robotics and AI research internships',
      zh: '争取机器人与人工智能科研实习机会',
    },
  },
  {
    id: 'short-global',
    horizon: 'short',
    category: { ko: '국제', en: 'Global', zh: '国际' },
    text: {
      ko: '영어 학술 소통 및 중국어 역량 강화',
      en: 'Strengthen academic English communication and Chinese proficiency',
      zh: '提升英语学术交流及汉语能力',
    },
  },
  {
    id: 'long-grad',
    horizon: 'long',
    text: {
      ko: '대학원에서 Physical AI 및 로보틱스 전문 연구 수행',
      en: 'Pursue graduate research in Physical AI and robotics',
      zh: '在研究生阶段开展物理人工智能与机器人研究',
    },
  },
  {
    id: 'long-adaptive',
    horizon: 'long',
    text: {
      ko: '물리적 환경에 적응하는 지능형 시스템 탐구',
      en: 'Explore intelligent systems that adapt to physical environments',
      zh: '探索能够适应物理环境的智能系统',
    },
  },
  {
    id: 'long-collab',
    horizon: 'long',
    text: {
      ko: '국제 연구 협력과 기술의 실제 문제 적용',
      en: 'Contribute to international research collaboration and real-world applications',
      zh: '参与国际科研合作，推动技术解决现实问题',
    },
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    character: '求',
    englishVerb: 'Inquire',
    title: { ko: '끊임없이 탐구하다', en: 'Inquire', zh: '不断探索' },
    description: {
      ko: '질문을 통해 본질을 탐색한다.',
      en: 'Explore fundamental principles through questions.',
      zh: '通过提问探寻本质。',
    },
  },
  {
    character: '是',
    englishVerb: 'Verify',
    title: { ko: '사실과 근거를 검증하다', en: 'Verify', zh: '求真务实' },
    description: {
      ko: '논리와 실험으로 지식을 확인한다.',
      en: 'Test knowledge through evidence, logic and experimentation.',
      zh: '以证据、逻辑与实验检验知识。',
    },
  },
  {
    character: '创',
    englishVerb: 'Create',
    title: { ko: '가능성을 구현하다', en: 'Create', zh: '创造可能' },
    description: {
      ko: '지식을 연결해 새로운 아이디어를 실현한다.',
      en: 'Connect knowledge and turn ideas into reality.',
      zh: '连接知识，将想法变为现实。',
    },
  },
  {
    character: '新',
    englishVerb: 'Evolve',
    title: { ko: '끊임없이 발전하다', en: 'Evolve', zh: '持续创新' },
    description: {
      ko: '배움과 도전으로 더 나은 가능성을 모색한다.',
      en: 'Seek better possibilities through learning and challenges.',
      zh: '通过学习与挑战探索更好的可能。',
    },
  },
];
