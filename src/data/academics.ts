import { LocalizedText } from '../locales/types';

export interface SemesterRecord {
  id: string;
  semester: LocalizedText;
  isRegular: boolean;
  credits: number;
  gpa: number | null;
  gpaDisplay: string;
  percentage: number | null;
  rank: string | null;
  year: string;
}

export interface CumulativeCreditPoint {
  id: string;
  label: LocalizedText;
  credits: number;
}

export type CreditCategoryGroup = 'general' | 'major' | 'other' | 'elective';

export interface CreditTrackerRow {
  id: string;
  group: CreditCategoryGroup;
  category: LocalizedText;
  area: LocalizedText;
  required: number | null;
  earned: number;
}

export type CourseTrack = 'primary' | 'chinese' | 'aiAgent' | 'freeElective';

export interface CourseItem {
  id: string;
  track: CourseTrack;
  name: LocalizedText;
  originalName: string;
  term: string;
  credits: number;
  grade: string;
  pending: boolean;
}

export const ACADEMIC_META = {
  transcriptDate: '2026-10-05',
  confirmedEarnedCredits: 103,
  cumulativeGpa: 4.42,
  maxGpa: 4.5,
  percentageScore: 99.2,
  priorAuditTotalThreshold: 120,
  ungraded2026FallCredits: 24,
  aiAgentConfirmedInElectives: 3,
  aiAgentPendingUngraded: 18,
};

export const SEMESTER_RECORDS: SemesterRecord[] = [
  {
    id: '2024-1',
    semester: { ko: '2024-1', en: '2024-1', zh: '2024-1' },
    isRegular: true,
    credits: 17,
    gpa: 4.31,
    gpaDisplay: '4.31',
    percentage: 98.1,
    rank: '223/1256',
    year: '2024',
  },
  {
    id: '2024-2',
    semester: { ko: '2024-2', en: '2024-2', zh: '2024-2' },
    isRegular: true,
    credits: 13,
    gpa: 4.5,
    gpaDisplay: '4.50',
    percentage: 100.0,
    rank: '109/1006',
    year: '2024',
  },
  {
    id: '2024-summer',
    semester: { ko: '2024 여름', en: '2024 Summer', zh: '2024 暑期' },
    isRegular: false,
    credits: 3,
    gpa: 4.5,
    gpaDisplay: '4.50',
    percentage: 100.0,
    rank: null,
    year: '2024',
  },
  {
    id: '2024-recognized',
    semester: { ko: '2024 학점인정', en: '2024 Recognized', zh: '2024 认定学分' },
    isRegular: false,
    credits: 1,
    gpa: null,
    gpaDisplay: '—',
    percentage: null,
    rank: null,
    year: '2024',
  },
  {
    id: '2025-1',
    semester: { ko: '2025-1', en: '2025-1', zh: '2025-1' },
    isRegular: true,
    credits: 21.5,
    gpa: 4.36,
    gpaDisplay: '4.36',
    percentage: 98.6,
    rank: '2/14',
    year: '2025',
  },
  {
    id: '2025-2',
    semester: { ko: '2025-2', en: '2025-2', zh: '2025-2' },
    isRegular: true,
    credits: 19.5,
    gpa: 4.4,
    gpaDisplay: '4.40',
    percentage: 99.0,
    rank: '1/10',
    year: '2025',
  },
  {
    id: '2026-1',
    semester: { ko: '2026-1', en: '2026-1', zh: '2026-1' },
    isRegular: true,
    credits: 24,
    gpa: 4.5,
    gpaDisplay: '4.50',
    percentage: 100.0,
    rank: '1/10',
    year: '2026',
  },
  {
    id: '2026-summer',
    semester: { ko: '2026 여름', en: '2026 Summer', zh: '2026 暑期' },
    isRegular: false,
    credits: 4,
    gpa: null,
    gpaDisplay: '— (P)',
    percentage: null,
    rank: null,
    year: '2026',
  },
];

// Exact cumulative credits series per spec: 34, 55.5, 75, 99, 103
export const CUMULATIVE_CREDITS_SERIES: CumulativeCreditPoint[] = [
  { id: 'c-2024', label: { ko: '2024 누적', en: '2024 Cumul.', zh: '2024 累计' }, credits: 34 },
  { id: 'c-2025-1', label: { ko: '2025-1', en: '2025-1', zh: '2025-1' }, credits: 55.5 },
  { id: 'c-2025-2', label: { ko: '2025-2', en: '2025-2', zh: '2025-2' }, credits: 75 },
  { id: 'c-2026-1', label: { ko: '2026-1', en: '2026-1', zh: '2026-1' }, credits: 99 },
  { id: 'c-2026-sum', label: { ko: '2026 여름', en: '2026 Sum.', zh: '2026 暑期' }, credits: 103 },
];

// Exact 13 rows summing to 103 confirmed earned credits
export const CREDIT_TRACKER_ROWS: CreditTrackerRow[] = [
  {
    id: 'chapel',
    group: 'general',
    category: { ko: '교양', en: 'General education', zh: '通识教育' },
    area: { ko: '채플', en: 'Chapel', zh: '礼拜课程' },
    required: 2,
    earned: 2,
  },
  {
    id: 'psc-seminar',
    group: 'general',
    category: { ko: '교양', en: 'General education', zh: '通识教育' },
    area: { ko: 'PSC세미나', en: 'PSC seminar', zh: 'PSC研讨课' },
    required: 2,
    earned: 2,
  },
  {
    id: 'global-citizenship',
    group: 'general',
    category: { ko: '교양', en: 'General education', zh: '通识教育' },
    area: { ko: '세계시민', en: 'Global citizenship', zh: '全球公民' },
    required: 2,
    earned: 2,
  },
  {
    id: 'leadership',
    group: 'general',
    category: { ko: '교양', en: 'General education', zh: '通识教育' },
    area: { ko: '리더십·기업가정신', en: 'Leadership and entrepreneurship', zh: '领导力与创业精神' },
    required: 2,
    earned: 2,
  },
  {
    id: 'community-service',
    group: 'general',
    category: { ko: '교양', en: 'General education', zh: '通识教育' },
    area: { ko: '사회봉사', en: 'Community service', zh: '社会服务' },
    required: 1,
    earned: 1,
  },
  {
    id: 'foundational',
    group: 'general',
    category: { ko: '교양', en: 'General education', zh: '通识教育' },
    area: { ko: '기초교양', en: 'Foundational education', zh: '基础通识' },
    required: 6,
    earned: 6,
  },
  {
    id: 'balanced',
    group: 'general',
    category: { ko: '교양', en: 'General education', zh: '通识教育' },
    area: { ko: '균형교양', en: 'Balanced general education', zh: '综合通识' },
    required: 15,
    earned: 15,
  },
  {
    id: 'global-comm',
    group: 'general',
    category: { ko: '교양', en: 'General education', zh: '通识教育' },
    area: { ko: '글로벌소통역량', en: 'Global communication', zh: '全球沟通' },
    required: 6,
    earned: 6,
  },
  {
    id: 'career-exp',
    group: 'other',
    category: { ko: '기타', en: 'Other', zh: '其他' },
    area: { ko: '진로탐색', en: 'Career exploration', zh: '职业探索' },
    required: 2,
    earned: 2,
  },
  {
    id: 'major-exp',
    group: 'other',
    category: { ko: '기타', en: 'Other', zh: '其他' },
    area: { ko: '전공탐색', en: 'Major exploration', zh: '专业探索' },
    required: null,
    earned: 6,
  },
  {
    id: 'primary-major',
    group: 'major',
    category: { ko: '제1전공', en: 'Primary major', zh: '第一专业' },
    area: { ko: '전자인공지능융합', en: 'Electronic AI Convergence', zh: '电子与人工智能融合' },
    required: 36,
    earned: 30,
  },
  {
    id: 'double-major',
    group: 'major',
    category: { ko: '복수전공', en: 'Double major', zh: '双专业' },
    area: { ko: '중국어', en: 'Chinese', zh: '汉语' },
    required: 30,
    earned: 16,
  },
  {
    id: 'free-electives',
    group: 'elective',
    category: { ko: '일반선택', en: 'Free electives', zh: '自由选修' },
    area: { ko: '자유선택', en: 'Free electives', zh: '自由选修' },
    required: null,
    earned: 13,
  },
];

export const COURSEWORK: CourseItem[] = [
  // Primary major (first 10)
  {
    id: 'c-1',
    track: 'primary',
    originalName: '기초전자공학',
    name: { ko: '기초전자공학', en: 'Fundamentals of Electronic Engineering', zh: '电子工程基础' },
    term: '2024-2',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-2',
    track: 'primary',
    originalName: '반도체소자',
    name: { ko: '반도체소자', en: 'Semiconductor Devices', zh: '半导体器件' },
    term: '2025-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-3',
    track: 'primary',
    originalName: '전자정보통신및인공지능개론',
    name: {
      ko: '전자정보통신및인공지능개론',
      en: 'Introduction to Electronics, Information and Communications, and AI',
      zh: '电子信息通信与人工智能概论',
    },
    term: '2025-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-4',
    track: 'primary',
    originalName: '모바일코딩기초',
    name: { ko: '모바일코딩기초', en: 'Fundamentals of Mobile Coding', zh: '移动编程基础' },
    term: '2025-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-5',
    track: 'primary',
    originalName: '전자회로설계',
    name: { ko: '전자회로설계', en: 'Electronic Circuit Design', zh: '电子电路设计' },
    term: '2025-1',
    credits: 3,
    grade: 'A',
    pending: false,
  },
  {
    id: 'c-6',
    track: 'primary',
    originalName: '전자기학',
    name: { ko: '전자기학', en: 'Electromagnetics', zh: '电磁学' },
    term: '2025-2',
    credits: 3,
    grade: 'A',
    pending: false,
  },
  {
    id: 'c-7',
    track: 'primary',
    originalName: '광통신',
    name: { ko: '광통신', en: 'Optical Communications', zh: '光通信' },
    term: '2025-2',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-8',
    track: 'primary',
    originalName: '인공지능프로그래밍',
    name: { ko: '인공지능프로그래밍', en: 'AI Programming', zh: '人工智能编程' },
    term: '2026-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-9',
    track: 'primary',
    originalName: '인공지능로봇설계',
    name: { ko: '인공지능로봇설계', en: 'AI Robot Design', zh: '人工智能机器人设计' },
    term: '2026-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-10',
    track: 'primary',
    originalName: '인공지능로봇기술',
    name: { ko: '인공지능로봇기술', en: 'AI Robotics Technology', zh: '人工智能机器人技术' },
    term: '2026-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },

  // Chinese double major (next 5)
  {
    id: 'c-11',
    track: 'chinese',
    originalName: '중국어발음과어휘',
    name: { ko: '중국어발음과어휘', en: 'Chinese Pronunciation and Vocabulary', zh: '汉语语音与词汇' },
    term: '2025-2',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-12',
    track: 'chinese',
    originalName: '영화로배우는중국문화',
    name: { ko: '영화로배우는중국문화', en: 'Chinese Culture through Film', zh: '影视中的中国文化' },
    term: '2026-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-13',
    track: 'chinese',
    originalName: '현대중국어의이해',
    name: { ko: '현대중국어의이해', en: 'Understanding Modern Chinese', zh: '现代汉语概论' },
    term: '2026-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-14',
    track: 'chinese',
    originalName: '중국어회화1',
    name: { ko: '중국어회화1', en: 'Chinese Conversation I', zh: '汉语会话Ⅰ' },
    term: '2026-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-15',
    track: 'chinese',
    originalName: 'International Summer Program in Chinese Studies',
    name: {
      ko: 'International Summer Program in Chinese Studies',
      en: 'International Summer Program in Chinese Studies',
      zh: '中国语言文化国际暑期项目',
    },
    term: '2026 summer',
    credits: 4,
    grade: 'P',
    pending: false,
  },

  // AI Agent-related (next 7)
  {
    id: 'c-16',
    track: 'aiAgent',
    originalName: '클릭과대화로만드는다국어AI에이전트입문',
    name: {
      ko: '클릭과대화로만드는다국어AI에이전트입문',
      en: 'Introduction to Multilingual AI Agents',
      zh: '多语言AI智能体入门',
    },
    term: '2026-1',
    credits: 3,
    grade: 'A+',
    pending: false,
  },
  {
    id: 'c-17',
    track: 'aiAgent',
    originalName: 'AI수학첫걸음(딥러닝기초수학)',
    name: { ko: 'AI수학첫걸음(딥러닝기초수학)', en: 'Mathematics for Deep Learning', zh: '深度学习数学基础' },
    term: '2026-2',
    credits: 3,
    grade: 'pending',
    pending: true,
  },
  {
    id: 'c-18',
    track: 'aiAgent',
    originalName: '머신러닝과딥러닝기초',
    name: {
      ko: '머신러닝과딥러닝기초',
      en: 'Fundamentals of Machine Learning and Deep Learning',
      zh: '机器学习与深度学习基础',
    },
    term: '2026-2',
    credits: 3,
    grade: 'pending',
    pending: true,
  },
  {
    id: 'c-19',
    track: 'aiAgent',
    originalName: '딥러닝심화(추천시스템)',
    name: {
      ko: '딥러닝심화(추천시스템)',
      en: 'Advanced Deep Learning: Recommender Systems',
      zh: '深度学习进阶：推荐系统',
    },
    term: '2026-2',
    credits: 3,
    grade: 'pending',
    pending: true,
  },
  {
    id: 'c-20',
    track: 'aiAgent',
    originalName: '자연어처리기초',
    name: { ko: '자연어처리기초', en: 'Fundamentals of NLP', zh: '自然语言处理基础' },
    term: '2026-2',
    credits: 3,
    grade: 'pending',
    pending: true,
  },
  {
    id: 'c-21',
    track: 'aiAgent',
    originalName: '자연어처리심화',
    name: { ko: '자연어처리심화', en: 'Advanced NLP', zh: '自然语言处理进阶' },
    term: '2026-2',
    credits: 3,
    grade: 'pending',
    pending: true,
  },
  {
    id: 'c-22',
    track: 'aiAgent',
    originalName: 'AI모델배포및운영을위한MLOps기초',
    name: {
      ko: 'AI모델배포및운영을위한MLOps기초',
      en: 'MLOps Fundamentals for AI Model Deployment and Operations',
      zh: 'AI模型部署与运维的MLOps基础',
    },
    term: '2026-2',
    credits: 3,
    grade: 'pending',
    pending: true,
  },

  // Free elective (1)
  {
    id: 'c-23',
    track: 'freeElective',
    originalName: '선형대수학',
    name: { ko: '선형대수학', en: 'Linear Algebra', zh: '线性代数' },
    term: '2025-1',
    credits: 3,
    grade: 'A',
    pending: false,
  },
];
