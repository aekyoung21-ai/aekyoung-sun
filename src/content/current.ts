// 진행 중인 연구·프로젝트 (/projects 페이지) — 2026-07-15 교수님 확정 4건
// ⚠️ 절대규칙: 미출판 연구의 결과·수치·데이터 세부 게재 금지. 개요·역할·협력 구조까지만.
// (Classduo·협력교수 실명 공개 OK — 2026-07-15 교수님 확정 / GLP 제외 확정)

export interface CurrentProject {
  title: string;
  summary: string;
  role: string;
  since?: string;
  status: string;
}

export const currentProjects: CurrentProject[] = [
  {
    title: "AI 조교 활용 학습행동 프로파일 연구",
    summary:
      "고려대학교 컴퓨터학과(유혁 교수 연구팀)·Classduo와 협력하여, 대형 교양강의에서 AI 조교 사용 로그를 기반으로 학습자의 행동 패턴을 잠재프로파일분석(LPA)으로 유형화하는 연구. 자기보고식 측정의 한계를 행동 데이터로 보완하고, 프로파일별 학습 성과 차이를 검증한다.",
    role: "공동연구",
    since: "2026.04",
    status: "진행 중 · SSCI 투고 준비",
  },
  {
    title: "공학교육혁신센터(KUICEE) AI 교육 프로그램",
    summary:
      "업스테이지 AI 에너지 워크플로우 해커톤(2026 하계), 2026 Energy ICDF(국제 창의적 종합설계 경진대회, 2026.11) 등 공과대학 AI 비교과 프로그램을 기획·운영하고, 에너지 컨소시엄 신산업 세미나에서 AI 교육 강연을 담당하는 등 공학교육 현장의 AI 접목을 실행한다.",
    role: "기획·운영",
    since: "2025.04",
    status: "진행 중 · 연중 운영",
  },
  {
    title: "연구 자동화 AI 에이전트 시스템",
    summary:
      "문헌 모니터링부터 분석·집필 지원까지 연구 워크플로우를 지원하는 멀티에이전트 시스템을 Claude Code 기반으로 직접 구축·운영. 연구·강의·학회 운영을 아우르는 개인 AI 에이전트 체계를 실험하며, 그 경험을 특강과 연구로 환류한다.",
    role: "개인 연구·개발",
    since: "2025",
    status: "진행 중 · 상시 운영",
  },
  {
    title: "AI 공학교육지원센터 설립·운영 기획",
    summary:
      "고려대학교 공과대학 전공교육 혁신 TF에서 AI 공학교육지원센터 설립을 기획. 교수 코호트, AI 교수법·도구 개발, AI 조교 인프라 등 6대 기능 모듈을 설계했다.",
    role: "설립·운영 기획",
    status: "예정",
  },
];
