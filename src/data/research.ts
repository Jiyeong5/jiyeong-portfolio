import { LocalizedText } from '../locales/types';

export type ResearchStatus = 'study' | 'inProgress';

export interface ResearchNote {
  id: string;
  code: string;
  status: ResearchStatus;
  year: string | null;
  title: LocalizedText;
  summary: LocalizedText;
  focusTopics: string[];
}

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    id: 'rt-1',
    code: 'NOTE 01',
    status: 'study',
    year: '2026',
    title: {
      ko: 'RT-1 논문 스터디: 행동 토큰화와 Transformer 기반 로봇 제어',
      en: 'RT-1 paper study: action tokenization and Transformer-based robot control',
      zh: 'RT-1论文学习：动作标记化与基于Transformer的机器人控制',
    },
    summary: {
      ko: 'Robotics Transformer(RT-1)의 아키텍처와 로봇 행동의 이산 토큰화(Action Tokenization) 방식을 중심으로 Transformer 기반 대규모 로봇 제어 학습 구조를 스터디했다.',
      en: 'Studied the Robotics Transformer (RT-1) architecture, focusing on discretizing robot actions into tokens and scaling Transformer-based robotic control.',
      zh: '围绕Robotics Transformer（RT-1）架构与机器人动作离散标记化（Action Tokenization）方法，学习了基于Transformer的大规模机器人控制结构。',
    },
    focusTopics: ['Action Tokenization', 'Robotics Transformer', 'Imitation Learning'],
  },
  {
    id: 'rt-2',
    code: 'NOTE 02',
    status: 'study',
    year: '2026',
    title: {
      ko: 'RT-2 논문 스터디: 비전-언어-행동 모델',
      en: 'RT-2 paper study: vision-language-action models',
      zh: 'RT-2论文学习：视觉-语言-动作模型',
    },
    summary: {
      ko: '웹 규모 비전-언어 모델(VLM)의 의미론적 지식을 로봇 행동 출력으로 전이하는 Vision-Language-Action(VLA) 패러다임의 개념과 구조를 학습했다.',
      en: 'Examined the Vision-Language-Action (VLA) paradigm in RT-2 and how web-scale vision-language representations transfer semantic reasoning to robot actions.',
      zh: '学习了RT-2提出的视觉-语言-动作（VLA）范式，梳理大规模视觉语言模型的语义知识如何迁移至机器人控制动作。',
    },
    focusTopics: ['VLA', 'Vision-Language Models', 'Semantic Transfer'],
  },
  {
    id: 'rt-x',
    code: 'NOTE 03',
    status: 'study',
    year: '2026',
    title: {
      ko: 'RT-X 및 Open X-Embodiment: 다중 로봇 데이터 및 일반화',
      en: 'RT-X and Open X-Embodiment: multi-robot data and generalization',
      zh: 'RT-X与Open X-Embodiment：多机器人数据与泛化',
    },
    summary: {
      ko: '서로 다른 형태(Embodiment)의 로봇 데이터셋을 통합하여 교차-로봇 일반화(Cross-Embodiment Generalization)를 탐구하는 Open X-Embodiment 및 RT-X 접근법을 정리했다.',
      en: 'Reviewed Open X-Embodiment and RT-X approaches to unifying multi-robot datasets and studying cross-embodiment generalization.',
      zh: '整理了Open X-Embodiment与RT-X如何整合多形态机器人数据集，并探索跨具身（Cross-Embodiment）泛化能力。',
    },
    focusTopics: ['Open X-Embodiment', 'Multi-Robot Datasets', 'Generalization'],
  },
  {
    id: 'mujoco',
    code: 'NOTE 04',
    status: 'inProgress',
    year: '2026',
    title: {
      ko: 'MuJoCo 실습: 시뮬레이션 환경 및 RT-1 데이터셋 분석',
      en: 'MuJoCo practice: simulation environment and RT-1 dataset analysis',
      zh: 'MuJoCo实践：仿真环境与RT-1数据集分析',
    },
    summary: {
      ko: '물리 시뮬레이션 엔진 MuJoCo 환경을 직접 구성하고 제어 루프를 실습하는 한편, RT-1 데이터셋의 관측·행동 구조를 분석하는 실습을 진행하고 있다.',
      en: 'Hands-on practice configuring MuJoCo physics simulation environments while examining observation and action structures within the RT-1 dataset.',
      zh: '正在开展MuJoCo物理仿真环境搭建与控制循环实践，同时分析RT-1数据集中的观测与动作数据结构。',
    },
    focusTopics: ['MuJoCo', 'Physics Simulation', 'RT-1 Dataset Analysis'],
  },
  {
    id: 'octo-3dvla',
    code: 'NOTE 05',
    status: 'inProgress',
    year: '2026',
    title: {
      ko: 'Octo 및 3D-VLA 논문 학습',
      en: 'Octo and 3D-VLA paper studies',
      zh: 'Octo与3D-VLA论文学习',
    },
    summary: {
      ko: '오픈소스 범용 로봇 정책 모델 Octo와 3차원 공간 이해를 결합한 3D-VLA의 아키텍처 및 공간 표현 방식을 비교·학습하고 있다.',
      en: 'Ongoing study comparing the open-source generalist robot policy Octo and 3D-VLA’s 3D spatial grounding for embodied control.',
      zh: '持续学习开源通用机器人策略模型Octo以及融合三维空间理解的3D-VLA架构与空间表征方法。',
    },
    focusTopics: ['Octo', '3D-VLA', 'Spatial Grounding', 'Generalist Policy'],
  },
];
