import type { L, LList } from "@/lib/i18n";

export const contact = {
  email: "gykwak03@khu.ac.kr",
  github: "https://github.com/gykwak03",
  githubHandle: "gykwak03",
  linkedin: "https://www.linkedin.com/in/gayoungkwak",
  linkedinHandle: "in/gayoungkwak",
  blog: "https://ganuyaa.tistory.com",
  blogHandle: "ganuyaa.tistory.com",
  cvEn: "/resume-gayoung-kwak-en.pdf",
  cvKo: "/resume-gayoung-kwak-ko.pdf",
} as const;

export type EducationItem = {
  degree: L;
  school: L;
  period: L;
  note?: L;
};

export const education: EducationItem[] = [
  {
    degree: { en: "B.S. candidate in Food and Nutrition", ko: "식품영양학 학사과정" },
    school: { en: "Kyung Hee University, Seoul Campus", ko: "경희대학교 서울캠퍼스" },
    period: { en: "Mar 2022 – Present", ko: "2022.03 – 현재" },
    note: {
      en: "Cumulative GPA: 3.553/4.3; official conversion 3.810/4.5. Expected graduation: August 2027.",
      ko: "전체 GPA: 3.553/4.3, 학교 공식 환산 3.810/4.5. 졸업 예정: 2027년 8월.",
    },
  },
  {
    degree: { en: "B.S. candidate in Software Convergence (Data Science Track)", ko: "소프트웨어융합학 학사과정 (데이터사이언스 트랙)" },
    school: { en: "Kyung Hee University, Global Campus", ko: "경희대학교 국제캠퍼스" },
    period: { en: "Mar 2024 – Present", ko: "2024.03 – 현재" },
  },
  {
    degree: {
      en: "Exchange Student — Data Science & Engineering",
      ko: "교환학생 — Data Science & Engineering 과정",
    },
    school: { en: "Instituto Superior Técnico, University of Lisbon", ko: "리스본대학교 Instituto Superior Técnico (IST)" },
    period: { en: "Sep 2025 – Jan 2026", ko: "2025.09 – 2026.01" },
    note: {
      en: "Coursework: Parallel & Heterogeneous Computing Systems · Natural Language · Deep Learning · Information Systems and Databases",
      ko: "수강: Parallel & Heterogeneous Computing Systems · Natural Language · Deep Learning · Information Systems and Databases",
    },
  },
];

export type ExperienceItem = {
  role: L;
  org: L;
  period: L;
  location: L;
  bullets: LList;
};

export const experience: ExperienceItem[] = [
  {
    role: { en: "Research Intern", ko: "연구인턴" },
    org: {
      en: "Integrative Research Center for Cerebrovascular and Cardiovascular Diseases, Yonsei University College of Medicine",
      ko: "연세대학교 의과대학 뇌심혈관질환연구센터",
    },
    period: { en: "Jul 2024 – Jul 2025", ko: "2024.07 – 2025.07" },
    location: { en: "Seoul", ko: "서울" },
    bullets: {
      en: [
        "Led “LLM-Based Feature Prioritisation for ICU Delirium Prediction: Reproducibility and Predictive Utility” as first author. The manuscript is under review at Smart Health. Evaluated whether LLMs can prioritize clinical variables without patient outcome labels.",
        "Consolidated 107 clinical features from 11 delirium-prediction studies and operationalized them as 151 analysis columns in MIMIC-IV.",
        "Evaluated Scoring, Ranking, and Sequencing with GPT-4.1, Claude Sonnet 4.5, and Gemini 2.5 Pro, with five runs per setting; tested Log-prior scoring with GPT-4.1.",
        "Analyzed 32,574 first ICU stays and quantified stability with Kendall’s τ-b, top-k overlap, and downstream predictive performance.",
        "Benchmarked GPT-4.1 Ranking at 30 features (AUROC 0.796) against the full 107-feature XGBoost model (0.841) and 30-feature label-based selectors: mutual information (0.805) and XGBoost gain importance (0.830).",
      ],
      ko: [
        "제1저자로 「LLM-Based Feature Prioritisation for ICU Delirium Prediction: Reproducibility and Predictive Utility」 연구를 주도했습니다. Smart Health에서 심사 중입니다. 환자 결과값 없이 LLM이 임상 변수의 우선순위를 제안할 수 있는지 평가했습니다.",
        "섬망 예측 연구 11편에서 임상 특성 107개를 정리하고, MIMIC-IV에서 분석 가능한 변수 151개로 변환했습니다.",
        "GPT-4.1·Claude Sonnet 4.5·Gemini 2.5 Pro에서 Scoring·Ranking·Sequencing을 조건별 5회씩 평가하고, GPT-4.1에 Log-prior scoring을 추가했습니다.",
        "첫 중환자실 입원 환자 32,574명을 분석하고 Kendall’s τ-b, 상위 변수의 일치도, 예측 성능을 기준으로 결과의 안정성을 측정했습니다.",
        "GPT-4.1 Ranking으로 선택한 변수 30개의 AUROC 0.796을 전체 107개 변수 모델 0.841, 라벨 기반 변수 30개 선택 방법인 mutual information 0.805 및 XGBoost gain importance 0.830과 비교했습니다.",
      ],
    },
  },
];

export const honors = [
  {
    award: {
      en: "Grand Prize · Mayor of Seoul Award",
      ko: "대상 · 서울특별시장상",
    },
    competition: {
      en: "2026 Seoul Metropolitan Government Big Data Competition · Startup Division, Product & Service Development",
      ko: "2026 서울시 빅데이터 활용 경진대회 · 창업부문 제품·서비스 개발 분야",
    },
    description: {
      en: "Awarded for Seoul Foodservice Site Intelligence, a PropTech restaurant-site service. As Data & ML Lead, developed the pipeline from an initial five-year survival prototype (AUROC 0.55) to a three-year model (AUROC 0.69), with different prediction targets and evaluation settings.",
      ko: "요식업 입지 추천 PropTech 서비스 ‘상권을 부탁해’로 수상했습니다. 데이터·ML 개발을 총괄했으며, 초기 5년 생존 예측 프로토타입(AUROC 0.55)에서 3년 모델(AUROC 0.69)로 발전시켰습니다. 개발 단계에 따라 예측 대상과 평가 조건이 다릅니다.",
    },
    href: "https://data.seoul.go.kr/together/cpthb/cpthbHistView.do?bbsCd=10020&seq=01bcebc28beb6b7259036aec2872ad44&usrId=undefined&ditcCd=2026&ver=1&page=gallery",
  },
];

export type SkillGroup = {
  name: L;
  detail: L;
};

export const skills: SkillGroup[] = [
  {
    name: {"en":"Programming languages","ko":"프로그래밍 언어"},
    detail: {"en":"Python, SQL, R, C++, JavaScript","ko":"Python, SQL, R, C++, JavaScript"},
  },
  {
    name: {"en":"ML / DL","ko":"머신러닝 / 딥러닝"},
    detail: {"en":"PyTorch, scikit-learn","ko":"PyTorch, scikit-learn"},
  },
  {
    name: {"en":"LLM tools","ko":"LLM 도구"},
    detail: {"en":"Hugging Face, LangChain","ko":"Hugging Face, LangChain"},
  },
  {
    name: {"en":"Data analysis","ko":"데이터 분석"},
    detail: {"en":"NumPy, pandas","ko":"NumPy, pandas"},
  },
  {
    name: {"en":"Web","ko":"웹"},
    detail: {"en":"React","ko":"React"},
  },
  {
    name: {"en":"Cloud","ko":"클라우드"},
    detail: {"en":"AWS, GCP","ko":"AWS, GCP"},
  },
  {
    name: {"en":"Version control","ko":"버전 관리"},
    detail: {"en":"Git","ko":"Git"},
  },
];

export const languages: { name: L; level: L }[] = [
  {
    name: { en: "Korean", ko: "한국어" },
    level: { en: "Native", ko: "원어민" },
  },
  {
    name: { en: "English", ko: "영어" },
    level: {
      en: "IELTS Academic 7.0 (C1) · Oct 31, 2026",
      ko: "IELTS Academic 7.0 (C1) · 2026.10.31",
    },
  },
];
