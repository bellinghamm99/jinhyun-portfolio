/*
  EDITING GUIDE
  - 프로필 사진: assets/profile.jpg
  - LinkedIn / Instagram URL: contact 영역 수정
  - 실제 원본 작업물 목록은 work-catalog.json에서 정리하며 work-manifest.js에서 로드됩니다.
  - assets/work에 파일을 추가한 후 python tools/build_gallery.py를 실행하면 반영됩니다.
*/
window.PORTFOLIO_DATA = {
  timeline: [
    { year: "2025 — NOW", company: "MADNGINE", role: "Global Business PM · NIGHT CROWS Global" },
    { year: "2024 — 2025", company: "BLACKSTORM", role: "Game Business PM · Rememento / New Business" },
    { year: "2023 — 2024", company: "WEMADE", role: "Onboarding Game Business PM · WEMIX PLAY" },
    { year: "2022 — 2023", company: "XLGAMES", role: "Global Business · ArcheWorld / ArcheAge" },
    { year: "2021 — 2022", company: "BLIZZARD ENTERTAINMENT KOREA", role: "Publishing Intern · Diablo / Hearthstone / eSports" }
  ],

 career: [
  {
    period: "2025.07 — PRESENT",
    company: "MADNGINE",
    relatedProject: "night-crows",
    role: "Global Business PM",
    summary: "NIGHT CROWS Global의 시즌 콘텐츠와 Web3 신규 프로덕트를 기획하고, 개발팀·WEMADE와 출시 및 운영을 연결하고 있습니다.",
    bullets: [
      "6개 시즌 중 5개 시즌 장비의 기획·개발 협업·QA·출시 관리",
      "NFT Staking Web Game 콘셉트·기능·밸런스 기획 및 글로벌 퍼블리셔 협업",
      "시즌 장비 신규 BM의 기획과 운영 지표 분석을 통해 콘텐츠·경제 구조 개선에 기여"
    ]
  },

  {
    period: "2024.09 — 2025.06",
    company: "BLACKSTORM",
    relatedProject: "rememento",
    role: "Game Business PM",
    summary: "Rememento – White Shadow의 국내 출시를 중심으로 글로벌 플랫폼 출시, 해외 서비스 준비와 투자·행사 등 대외 사업을 담당했습니다.",
    bullets: [
      "국내 출시 전략·마스터 일정 관리 및 개발·QA·운영·로컬라이징 조직 조율",
      "Epic Games 북미 담당자와 협의하며 SDK 연동·심사·빌드 제출·콘솔 관리 전 과정 담당",
      "시리즈 B·브릿지 투자 유치 관련 IR 준비·투자사 커뮤니케이션 및 AGF 2024 운영"
    ]
  },

  {
    period: "2023.09 — 2024.09",
    company: "WEMADE",
    relatedProject: "wemix",
    role: "Onboarding Game Business PM",
    summary: "영어권 글로벌 게임 19개의 WEMIX PLAY 온보딩을 병행 관리하며 일정·진행 현황·요구사항·이슈를 통합 조율하고 운영 프로세스를 개선했습니다.",
    bullets: [
      "영어권 글로벌 게임 19개의 온보딩 일정 및 진행 현황 병행 관리",
      "개발사·내부 기술팀·HQ·사업 조직 간 요구사항 및 이슈를 조율하는 중앙 커뮤니케이션 창구 수행",
      "프로젝트별 업무 프로세스와 체크리스트를 관리하고 정기 리뷰를 통해 온보딩 Workflow 개선",
      "글로벌 NFT 세일즈 마케팅 전략 개선을 통해 판매 성공률 20% → 80% 향상에 기여"
    ]
  },

  {
    period: "2022.04 — 2023.09",
    company: "XLGAMES",
    relatedProject: "archeworld",
    role: "Global Business",
    summary: "ArcheWorld·ArcheAge의 글로벌 출시와 라이브 서비스를 운영하며 신규 시장 확장, 파트너십 및 글로벌 사업을 담당했습니다.",
    bullets: [
      "ArcheWorld 글로벌 출시 및 국가별 퍼블리싱·현지화·마케팅·커뮤니티 운영 조율",
      "SEA 성과·IP 인지도·규제 환경을 분석해 LATAM 우선 진출 전략을 제안하고 현지 출시 추진",
      "글로벌 커뮤니티 약 13만 명 규모 운영, 국가별 Discord 운영 개선 후 이용자 리텐션 약 15% 향상",
      "글로벌 NFT 프로모션의 인플루언서 발굴·계약·정산·콘텐츠 및 파트너 협업 관리"
    ]
  },

  {
    period: "2021.10 — 2022.02",
    company: "BLIZZARD ENTERTAINMENT KOREA",
    relatedProject: "blizzard",
    role: "Publishing Intern",
    summary: "Diablo·Hearthstone의 국내 퍼블리싱과 마케팅을 지원하고, eSports 및 외부 파트너 협업 프로젝트를 수행했습니다.",
    bullets: [
      "Diablo II: Resurrected·Diablo Immortal 국내 런칭 및 프로모션 지원",
      "게임·시장 데이터를 기반으로 YouTube·eSports 중심의 미디어 마케팅 방향 제안",
      "Blizzard Triathlon 운영 PM으로 ASUS 등 후원사·외부 벤더 협업 및 프로젝트 실행 지원"
    ]
  }
],


  projects: [
    {
      id:"wemix",index:"01",title:"WEMIX PLAY",company:"WEMADE",period:"2023 — 2024",
      category:"PLATFORM · PARTNERSHIP",image:"assets/projects/wemix.jpg",fallback:"assets/projects/wemix.jpg",
      highlight:"19개 글로벌 게임 온보딩과 운영 프로세스 표준화",summary:"영어권 글로벌 게임 19개의 온보딩을 병행 관리하며 개발사와 내부 조직 간 일정·요구사항·이슈를 조율하고 운영 프로세스를 개선했습니다.",
      result:"19개 게임 온보딩 · 프로젝트별 프로세스 및 체크리스트 관리 · NFT 판매 성공률 20% → 80%",tags:["Partnership","Product Proposal","Game Evaluation"],
      contributions:["영어권 글로벌 개발사의 19개 게임 온보딩 프로젝트를 병행 관리하며 프로젝트별 일정과 진행 현황 추적","개발사·플랫폼 기술팀·HQ·사업 조직 사이의 중앙 커뮤니케이션 창구로서 요구사항, 기술·사업 이슈 및 의존성 조율","프로젝트별 업무 절차와 확인 항목을 체크리스트로 관리하고 정기 리뷰를 통해 온보딩 Workflow 개선","글로벌 NFT 세일즈 마케팅 전략 개선에 참여해 담당 프로젝트의 판매 성공률 20%에서 80%로 향상하는 데 기여","플랫폼 KPI 모니터링 및 주간 사업 리포트 작성, 시장·서비스 분석을 바탕으로 사업 개선 과제 검토"],
      note:"온보딩 19건의 개별 증빙은 없으므로, 경력상의 관리 규모와 실제 검토 사례를 구분해 제시합니다."
    },
    {
      id:"archeworld",index:"02",title:"ARCHEWORLD",company:"XLGAMES",period:"2022 — 2023",
      category:"GLOBAL EXPANSION · MARKETING",image:"assets/projects/archeworld.jpg",fallback:"assets/projects/archeworld.jpg",
      highlight:"LATAM 신규 권역 진출과 글로벌 이용자 리텐션 개선",summary:"SEA 서비스 성과를 기반으로 LATAM 신규 권역 진출을 제안하고, 현지화·마케팅·커뮤니티 운영을 조율했습니다. 국가별 Discord 운영 개선을 통해 이용자 리텐션 향상에 기여했습니다.",
      result:"LATAM 서비스 확장 · 글로벌 커뮤니티 약 13만 명 · 리텐션 약 15% 개선",tags:["Market Research","Performance Marketing","Community"],
      contributions:["SEA 서비스 성과·IP 인지도·규제 환경을 분석해 LATAM 신규 시장 진출 전략을 제안하고 현지 출시 추진","국가별 퍼블리싱·현지화·마케팅·커뮤니티 업무를 조율하고 사전예약부터 정식 출시까지 일정 관리","글로벌 커뮤니티 약 13만 명 규모 운영, 국가별 Discord 운영 방식 개선 후 이용자 리텐션 약 15% 향상","NFT 프로모션의 글로벌 인플루언서 발굴·계약·정산·콘텐츠 제작 및 외부 파트너 협업 관리","Reddit·Discord·Fandom 등 글로벌 커뮤니티 운영 정책과 국가별 이용자 커뮤니케이션 방향 수립","국가·매체별 마케팅 성과와 이용자 반응을 분석해 서비스 확장 및 커뮤니티 활성화 개선 방향 도출"],
      note:"2022년 런칭 마케팅 보고서와 LATAM 진출을 위한 시장조사는 서로 다른 시기의 자료입니다."
    },
    {
      id:"night-crows",index:"03",title:"NIGHT CROWS GLOBAL",company:"MADNGINE",period:"2025 — PRESENT",
      category:"PRODUCT · LIVE SERVICE · WEB3",image:"assets/projects/night-crows.jpg",fallback:"assets/projects/night-crows.jpg",
      highlight:"글로벌 라이브 서비스 지표 분석과 시즌 콘텐츠 운영",summary:"DAU·MAU·PU 및 이용자 행동 데이터를 분석하고, 시즌 장비 BM 기획부터 개발 협업·QA·출시까지 글로벌 라이브 서비스 운영을 관리했습니다.",
      result:"5개 시즌 출시 관리 · 신규 BM 및 토큰 경제 구조 검토",tags:["Product Planning","System Design","Data Analysis"],
      contributions:["시즌 2~6 장비의 효과·능력치·성장 구조를 검토하고, 기획부터 개발 협업·QA·출시까지 총 5개 시즌의 전 과정 관리","개발팀과 글로벌 퍼블리셔 WEMADE 사이에서 시즌별 요구사항·밸런스 조정안·출시 일정 및 주요 이슈 조율","NFT Staking Web Game의 콘셉트·기능 구조·보상 계산식을 기획하고, 퍼블리셔 개발 조직과 협업해 서비스 출시 추진","DAU·MAU·PU와 토큰 소비·현금화 이용자 데이터를 분석하여 신규 토큰 경제 구조 및 디지털자산 정책 방향 제안","신규 BM 운영 지표와 토큰 경제 변화를 검토하고, 후속 시즌의 콘텐츠·밸런스 개선 방향 도출"],
      note:"다양한 운영·경제 분석 자료를 대표 사례와 추가 연구로 구분해 배치했습니다."
    },
    {
      id:"rememento",index:"04",title:"REMEMENTO – WHITE SHADOW",company:"BLACKSTORM",period:"2024 — 2025",
      category:"LAUNCH · BUSINESS · OPERATIONS",image:"assets/projects/rememento.webp",fallback:"assets/projects/rememento.webp",
      highlight:"글로벌 출시 준비와 Workflow·운영툴 개선",summary:"신작 RPG의 출시 준비와 사업 자료, 오프라인 행사, CBT 피드백 및 주요 서비스 지표 검토를 지원했습니다.",
      result:"국내 출시·AGF 2024 · CBT 이슈 대응",tags:["Launch Management","Event Planning","KPI"],
      contributions:["국내 출시 전략과 마스터 일정을 수립하고, 개발·QA·운영·현지화 조직 간 업무 의존성과 출시 준비 일정 관리","Epic Games 북미 담당자와 협업하며 SDK 연동, 빌드 제출, 플랫폼 심사 및 개발자 콘솔 운영 등 출시 실무 담당","운영 효율화를 위한 Workflow 개선 및 운영툴 기능·요구사항 기획, 유관 부서 간 업무 프로세스와 서비스 대응 체계 정비","AGF 2024 전시 부스·굿즈·프로모션을 기획하고 외부 제작사 및 내부 조직의 제작·현장 운영 일정 조율","BLACKSTORM 시리즈 B·브릿지 투자 유치 과정에서 IR 자료 준비, 투자사 커뮤니케이션 및 후속 요청 대응을 수행하며 실제 투자 유치에 기여","CBT 이용자 문의·커뮤니티 반응·사업 지표를 검토하여 개선 과제를 정리하고 북미·유럽 출시 전략 수립 지원"],
      note:"사업 자료·행사 시안·운영 리포트에서 직접 수행한 기획·조율 역할을 중심으로 정리했습니다."
    },
    {
      id:"archeage",index:"05",title:"ARCHEAGE",company:"XLGAMES",period:"2022 — 2023",
      category:"LIVE SERVICE · BM",image:"assets/projects/archeage.jpg",fallback:"assets/projects/archeage.jpg",
      highlight:"Twitch Drops 운영·BM 벤치마킹·라이브 사업 전략",summary:"라이브 서비스의 이용자 유지와 사업 목표를 위한 캠페인 운영, 경쟁작 BM 분석, 사업계획 업무를 수행했습니다.",
      result:"Twitch Drops 운영·VIP 개선 제안·연간 사업계획 수립",tags:["Campaign Operations","BM Research","Planning"],
      contributions:["라이브 서비스 업데이트 일정과 사업 목표에 맞춰 신규 BM·이벤트 및 이용자 활성화 캠페인 기획·운영","이용자 니즈와 기존 상품 구조를 분석하여 신규 BM 상품을 기획하고 출시 및 판매 목표 달성에 기여","Twitch Drops 캠페인의 보상 정책·운영 일정을 관리하고 시청 보상 지급과 쿠폰 사용 현황 검토","신규 서버 이용자 유치 캠페인의 매체별 성과를 관리하고 유입 목표를 고려한 마케팅 운영 지원","연간 사업계획 및 마케팅 예산을 검토·수립하고 매출·이용자 지표 기반 사업 리포트 작성"],
      note:"VIP 시스템은 실제 적용 사례가 아니라 벤치마킹 및 개선 제안입니다."
    },
    {
      id:"business-development",index:"06",title:"NEW BUSINESS & STRATEGY",company:"BLACKSTORM / MADNGINE",period:"2024 — 2026",
      category:"NEW BUSINESS · RESEARCH",image:"assets/projects/business-development.jpg",fallback:"assets/projects/business-development.jpg",
      highlight:"신규 게임 사업화·Web3 경쟁 전략·블록체인 인프라 검토",summary:"신규 프로젝트의 사업화와 글로벌 출시 준비, Web3 MMORPG 경쟁력 및 새로운 블록체인 기술 도입 가능성을 검토했습니다.",
      result:"신사업 피칭·4개 게임 벤치마크·SUI 등 체인 기술 검토",tags:["New Business","Market Intelligence","Blockchain"],
      contributions:["[BLACKSTORM] 신규 MMORPG의 시장 경쟁력과 사업화 가능성을 검토하고, BM·개발 마일스톤·글로벌 출시 방향을 반영한 투자 및 파트너십 피칭 지원","[MADNGINE] 주요 Web3 MMORPG의 콘텐츠·토크노믹스·이용자 경제 구조를 비교하여 사업적 시사점과 개선 방향 도출","[MADNGINE] SUI 등 주요 블록체인의 기술 구조·생태계·가스비·사용자 온보딩 환경을 검토하여 게임 서비스 적용 가능성 평가","[MADNGINE] USDT·USDC 스테이블코인의 게임 내 활용과 브리지·지갑·트랜잭션 UX 관련 도입 리스크 검토","[MADNGINE] WEMIX$ 서비스 종료 등 외부 정책 변경을 선제적으로 파악하고, 퍼블리셔와 서비스 영향 최소화 대응 방향 조율"],
      note:"다른 회사·시기의 문서를 하나의 역량 갤러리로 묶었으며, 회사별 작성 시점은 작업물에 별도로 표기했습니다."
    }
  ],

  contact: {
    linkedin: "https://www.linkedin.com/in/jinhyun-hwang-bb3b94250",
    resume: "assets/resume-en.pdf",
    resumeKo: "assets/resume.pdf",
    email: "mailto:jinhyun_99@naver.com",
    instagram: "https://www.instagram.com/bellingham_is_mine/"
  }
};
