import type { StudioLang } from './studio.svelte';

export interface AppModuleCard {
  id: 'kv' | 'bcpp-handbook' | 'bcpp-studio' | 'sop';
  keyNum: '1' | '2' | '3' | '4';
  code: string;
  accentStyle: 'kv' | 'bcpp' | 'studio' | 'sop';
  title: string;
  url: string;
  status: Record<StudioLang, string>;
  tag: string;
  summary: Record<StudioLang, string>;
  specs: string[];
  quickLinks: { label: string; url: string }[];
  keywords: string[];
}

export const STUDIO_MODULES: AppModuleCard[] = [
  {
    id: 'kv',
    keyNum: '1',
    code: '~/kv',
    accentStyle: 'kv',
    title: 'KV.ARCHIVE',
    url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/',
    status: { vi: 'LIVE · 103 HỒ SƠ', en: 'LIVE · 103 DOSSIERS', ko: 'LIVE · 103 도시에' },
    tag: 'hince + BBIA',
    summary: {
      vi: 'Sổ tay KV & Design Guideline đa thương hiệu: hệ lưới 8px, 4 dạng cover IG/TikTok, Giveaway SNS, SVG lettering chuẩn và API cô lập cho AI Agent.',
      en: 'Multi-brand KV & Design Guideline console: 8px grids, 4 IG/TikTok cover formats, visual-first SNS giveaways, vector letterings and isolated AI endpoints.',
      ko: '멀티 브랜드 KV & 디자인 가이드 콘솔: 8px 그리드, 4종 커버, SNS 기브어웨이, 벡터 레터링 및 브랜드별 AI 엔드포인트.',
    },
    specs: ['hince [43]', 'BBIA [60]', '8px Grid', 'VI · EN · KR'],
    quickLinks: [
      { label: '/hince', url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/hince/' },
      { label: '/bbia', url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/bbia/' },
      { label: '/formats', url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/hince/formats/' },
      { label: '/brands.json', url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/brands.json' },
    ],
    keywords: ['kv', 'guideline', 'hince', 'bbia', 'logo', 'font', 'color', 'palette', 'thumbnail', 'cover', 'giveaway', 'design'],
  },
  {
    id: 'bcpp-handbook',
    keyNum: '2',
    code: '~/bcpp/handbook',
    accentStyle: 'bcpp',
    title: 'BCPP Knowledge',
    url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/',
    status: { vi: 'LIVE · 18 SKILLS', en: 'LIVE · 18 SKILLS', ko: 'LIVE · 18 스킬' },
    tag: 'BCPP Official',
    summary: {
      vi: 'Sổ tay vận hành Beauty Content Partnership Program: vòng sản xuất 5 giai đoạn, quy tắc Brand Day, cấu trúc cột Google Sheet và gói tải 18 Agent Skills.',
      en: 'Official BCPP operational handbook: 5-stage production lifecycle, Brand Day rules, Google Sheets column reference and downloadable 18 Agent Skills pack.',
      ko: 'BCPP 운영 매뉴얼: 5단계 제작 워크플로우, Brand Day 규칙, Google Sheets 참조 및 18개 에이전트 스킬 패키지.',
    },
    specs: ['5 Stages', '18 Skills', 'Sheets Ref', 'VI · EN · KR'],
    quickLinks: [
      { label: '/workflow', url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/#flow' },
      { label: '/skills', url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/#skills' },
      { label: '/ref', url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/#ref' },
    ],
    keywords: ['bcpp', 'knowledge', 'handbook', 'so tay', 'skill', 'workflow', 'sheet', 'brand day', 'raw', 'tiktok'],
  },
  {
    id: 'bcpp-studio',
    keyNum: '3',
    code: '~/bcpp/ban-soi',
    accentStyle: 'studio',
    title: 'BCPP Brand Image Studio',
    url: 'https://marketingactsonevn-dot.github.io/bcpp-brand-day/',
    status: { vi: 'LIVE · LIGHT TABLE', en: 'LIVE · LIGHT TABLE', ko: 'LIVE · 라이트 테이블' },
    tag: 'Creative App',
    summary: {
      vi: 'Bàn soi ảnh chất lượng cao, Phòng thử đồ styling, Lập kế hoạch shooting theo Session/Look UUID, xuất PDF Call Sheet và đồng bộ trực tiếp Google Sheets.',
      en: 'High-res Light Table image loupe, Fitting Room styling board, Session/Look UUID shoot planner, PDF Call Sheets and Google Sheets sync.',
      ko: '고해상도 라이트 테이블, 피팅룸 스타일링 보드, Session/Look UUID 촬영 플래너, PDF 콜시트 및 시트 연동.',
    },
    specs: ['Bàn soi', 'Fitting Room', 'Shoot Plan', 'PDF · VI/EN'],
    quickLinks: [
      { label: '/ban-soi', url: 'https://marketingactsonevn-dot.github.io/bcpp-brand-day/' },
      { label: '/developer', url: 'https://marketingactsonevn-dot.github.io/bcpp-brand-day/developer/' },
    ],
    keywords: ['studio', 'brand day', 'image', 'ban soi', 'fitting', 'plan', 'shooting', 'pdf', 'look', 'kit', 'model'],
  },
  {
    id: 'sop',
    keyNum: '4',
    code: '~/sop/rules',
    accentStyle: 'sop',
    title: 'Team SOP',
    url: '/sop/',
    status: { vi: 'KHUNG SOP · SẴN SÀNG', en: 'FRAMEWORK · READY', ko: '프레임워크 · 준비됨' },
    tag: 'Team Rules',
    summary: {
      vi: 'Quy tắc vận hành chuẩn theo từng đầu việc của team (Plan, Shooting, Design/Retouch, Content, Đăng bài, QC) — khung chuẩn actsone.production v1.0 sẵn sàng điền nội dung nội bộ.',
      en: 'Standard operating procedures & per-task checklists across Planning, Shooting, Design/Retouch, Content, Publishing and QC — actsone.production v1.0 framework ready for team rules.',
      ko: '팀 업무별 표준 운영 절차(기획, 촬영, 디자인/리터칭, 콘텐츠, 발행, QC) — 팀 규칙을 바로 채울 수 있는 actsone.production v1.0 프레임워크.',
    },
    specs: ['6 Chapters', 'Task Checklists', 'Cross-App Links', 'VI · EN · KR'],
    quickLinks: [
      { label: '#general', url: '/sop/#general' },
      { label: '#planning', url: '/sop/#planning' },
      { label: '#design', url: '/sop/#design' },
      { label: '#qc', url: '/sop/#qc' },
    ],
    keywords: ['sop', 'quy tac', 'team', 'checklist', 'qc', 'rule', 'van hanh', 'retouch', 'publish', 'handover'],
  },
];

export interface SopSection {
  id: string;
  num: string;
  title: Record<StudioLang, string>;
  owner: string;
  summary: Record<StudioLang, string>;
  linkedApps: { label: string; url: string }[];
  checklist: Record<StudioLang, string[]>;
  slotNote: Record<StudioLang, string>;
}

export const SOP_SECTIONS: SopSection[] = [
  {
    id: 'general',
    num: '00',
    title: {
      vi: 'Nguyên tắc chung, Đặt tên & Phân quyền',
      en: 'Core Principles, Naming & Ownership',
      ko: '공통 원칙, 네이밍 및 권한',
    },
    owner: 'ALL TEAM',
    summary: {
      vi: 'Khung quy ước chung cho toàn team: nguồn sự thật duy nhất (Single Source of Truth), quy tắc đặt tên file/folder, quy ước giao tiếp và ranh giới duyệt trước khi publish.',
      en: 'Shared studio baseline: single source of truth, file & folder naming convention, handoff communication rules and approval gates before publishing.',
      ko: '팀 전체 공통 기준: 단일 진실 공급원, 파일/폴더 네이밍 규칙, 핸드오프 및 발행 전 승인 게이트.',
    },
    linkedApps: [
      { label: 'BCPP Knowledge', url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/' },
      { label: 'KV.ARCHIVE', url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/' },
    ],
    checklist: {
      vi: [
        'Mọi claim sản phẩm, tên màu/shade và tên dòng đều đối chiếu từ catalog gốc trước khi đưa vào thiết kế hoặc caption.',
        'Đọc dữ liệu live trước khi ghi lên Google Sheets / Drive; không suy đoán theo số thứ tự hàng.',
        'Không tự ý publish/gửi ra kênh chính thức khi chưa qua bước duyệt cuối của người phụ trách.',
      ],
      en: [
        'Verify every product claim, shade code and line name against the official catalog before designing or writing copy.',
        'Read live data before updating Google Sheets / Drive; key by UUID / Request ID rather than row number.',
        'Never publish or send to official channels without explicit final approval from the task owner.',
      ],
      ko: [
        '디자인·카피 작성 전 모든 제품 클레임, 컬러 코드, 라인명을 공식 카탈로그와 대조합니다.',
        'Google Sheets/Drive 업데이트 전 라이브 데이터를 먼저 읽고 행 번호 대신 UUID/Request ID로 매칭합니다.',
        '담당자의 최종 승인 없이 공식 채널에 자동 발행하지 않습니다.',
      ],
    },
    slotNote: {
      vi: 'Gợi ý bổ sung của team: SLA phản hồi theo từng role, lịch họp tuần, ma trận RACI & kênh báo lỗi khẩn.',
      en: 'Ready to add: per-role response SLA, weekly standup cadence, RACI matrix & escalation channel.',
      ko: '추가 예정 슬롯: 역할별 응답 SLA, 주간 미팅 일정, RACI 매트릭스 및 긴급 에스컬레이션 채널.',
    },
  },
  {
    id: 'planning',
    num: '01',
    title: {
      vi: 'Lập Kế hoạch Shooting & Brief Yêu cầu',
      en: 'Shooting Planning & Requirement Briefs',
      ko: '촬영 기획 & 요구사항 브리프',
    },
    owner: 'PLANNER / CREATIVE',
    summary: {
      vi: 'Chốt concept, Session/Look UUID, kit sản phẩm và mood reference trên Brand Image Studio trước ngày bấm máy; ưu tiên reference châu Á phù hợp thị trường Việt Nam.',
      en: 'Lock concept, Session/Look UUID, product kits and mood references inside Brand Image Studio before shoot day; prioritize Asian beauty references aligned with Vietnam.',
      ko: '촬영일 전 Brand Image Studio에서 콘셉트, Session/Look UUID, 제품 키트 및 무드 레퍼런스를 확정합니다.',
    },
    linkedApps: [
      { label: 'Brand Image Studio', url: 'https://marketingactsonevn-dot.github.io/bcpp-brand-day/' },
      { label: 'BCPP · Workflow', url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/#flow' },
    ],
    checklist: {
      vi: [
        'Tạo & duyệt Look UUID, product kit và moodboard trực tiếp trên BCPP Brand Image Studio.',
        'Xuất PDF Call Sheet rõ ràng cho ekip set/model/MUA trước buổi chụp.',
        'Cập nhật trạng thái và liên kết Sheet sau khi plan được duyệt.',
      ],
      en: [
        'Create and approve Look UUIDs, product kits and moodboards inside BCPP Brand Image Studio.',
        'Export PDF Call Sheet for crew, model and MUA ahead of shoot day.',
        'Sync approved plan metadata and links back to the tracking Sheet.',
      ],
      ko: [
        'BCPP Brand Image Studio에서 Look UUID, 제품 키트, 무드보드를 생성·승인합니다.',
        '촬영 전 스태프·모델·MUA용 PDF 콜시트를 내보냅니다.',
        '승인된 플랜 메타데이터와 링크를 추적 시트에 동기화합니다.',
      ],
    },
    slotNote: {
      vi: 'Gợi ý bổ sung của team: deadline chốt plan trước ngày shoot (T-3 / T-5) và quy tắc đổi mẫu / đổi sản phẩm gấp.',
      en: 'Ready to add: pre-shoot lock deadlines (T-3 / T-5) and last-minute sample/model change protocol.',
      ko: '추가 예정 슬롯: 촬영 전 플랜 마감 기한(T-3 / T-5) 및 긴급 샘플/모델 변경 절차.',
    },
  },
  {
    id: 'shooting',
    num: '02',
    title: {
      vi: 'Shooting, Quản lý RAW SOURCE & Cắt Clip',
      en: 'Shooting, RAW SOURCE & Clip Cutting',
      ko: '촬영, RAW SOURCE 관리 & 컷 편집',
    },
    owner: 'PRODUCTION / VIDEO',
    summary: {
      vi: 'Chuẩn hóa quy trình gom source sau buổi chụp: mỗi Look tương ứng một RAW SOURCE gốc, sau đó tách RAW SOURCE CUT sạch theo từng sản phẩm / mã shade tại `2.EDIT RESULT`.',
      en: 'Standardize post-shoot ingestion: one canonical RAW SOURCE per Look, then split clean RAW SOURCE CUT clips per product / shade into `2.EDIT RESULT`.',
      ko: '촬영 후 소스 정리 표준: 룩당 1개의 RAW SOURCE로 통합 후 제품·컬러별 RAW SOURCE CUT으로 분리해 `2.EDIT RESULT`에 기록합니다.',
    },
    linkedApps: [
      { label: 'BCPP · 18 Skills', url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/#skills' },
      { label: 'BCPP · Sheet Ref', url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/#ref' },
    ],
    checklist: {
      vi: [
        'Kiểm đủ footage/ảnh của từng Look theo Shoot List trước khi đóng set.',
        'Gom mỗi Look thành 1 RAW SOURCE chuẩn; tách RAW SOURCE CUT đúng sản phẩm & mã màu.',
        'Cập nhật đường dẫn Drive và trạng thái đúng cột trên `2.EDIT RESULT`.',
      ],
      en: [
        'Verify all required footage and stills per Look against the Shoot List before wrap.',
        'Consolidate each Look into one canonical RAW SOURCE, then cut per product & shade.',
        'Record Drive links and statuses in the matching columns of `2.EDIT RESULT`.',
      ],
      ko: [
        '철수 전 슛 리스트 기준으로 각 룩의 영상·사진 누락 여부를 확인합니다.',
        '룩당 1개의 RAW SOURCE로 통합 후 제품·컬러별 RAW SOURCE CUT을 생성합니다.',
        '`2.EDIT RESULT`의 정확한 컬럼에 Drive 링크와 상태를 기록합니다.',
      ],
    },
    slotNote: {
      vi: 'Gợi ý bổ sung của team: chuẩn bitrate/fps xuất clip, quy ước đặt tên file raw và thời hạn upload Drive sau buổi chụp.',
      en: 'Ready to add: export bitrate/fps standard, raw file naming template and post-shoot upload deadline.',
      ko: '추가 예정 슬롯: 내보내기 비트레이트/fps 기준, 원본 파일명 규칙 및 촬영 후 업로드 기한.',
    },
  },
  {
    id: 'design',
    num: '03',
    title: {
      vi: 'Thiết kế KV, Retouch & Thumbnail',
      en: 'KV Design, Retouch & Thumbnails',
      ko: 'KV 디자인, 리터칭 & 썸네일',
    },
    owner: 'DESIGN / RETOUCH',
    summary: {
      vi: 'Mọi ấn phẩm hince & BBIA phải tuân thủ đúng hệ nhận diện riêng từng thương hiệu trên KV.ARCHIVE: đúng font, đúng mã HEX, đúng hệ lưới 8px và vùng an toàn IG/TikTok.',
      en: 'Every hince & BBIA asset must strictly follow its isolated brand world in KV.ARCHIVE: approved typography, exact HEX palette, 8px grid and IG/TikTok safe zones.',
      ko: '모든 hince·BBIA 제작물은 KV.ARCHIVE의 브랜드별 격리 가이드(공식 폰트, HEX 팔레트, 8px 그리드, 세이프존)를 엄격히 준수합니다.',
    },
    linkedApps: [
      { label: 'KV · hince', url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/hince/' },
      { label: 'KV · BBIA', url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/bbia/' },
      { label: 'KV · 8px & Covers', url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/hince/formats/' },
    ],
    checklist: {
      vi: [
        'Mở đúng dossier dòng SP / BST trên KV.ARCHIVE trước khi dựng layout hoặc retouch.',
        'Kiểm tra Safe Zone 9:16 / 4:5 / 1:1 và độ tương phản chữ trên cả nền sáng lẫn nền tối.',
        'Không trộn chéo font, màu hoặc đồ họa giữa hince và BBIA.',
      ],
      en: [
        'Open the exact product line / collection dossier in KV.ARCHIVE before laying out or retouching.',
        'Verify 9:16 / 4:5 / 1:1 safe zones and text legibility on both light and dark backgrounds.',
        'Never mix typography, color tokens or graphic motifs across hince and BBIA.',
      ],
      ko: [
        '레이아웃·리터칭 전 KV.ARCHIVE에서 해당 라인/컬렉션 도시에를 반드시 확인합니다.',
        '9:16 / 4:5 / 1:1 세이프존과 밝은/어두운 배경 대비를 점검합니다.',
        'hince와 BBIA 간 폰트·컬러·그래픽 요소를 절대 혼용하지 않습니다.',
      ],
    },
    slotNote: {
      vi: 'Gợi ý bổ sung của team: quy chuẩn retouch da/màu son, kích thước export chuẩn theo sàn (Shopee/TikTok/IG) và vòng feedback.',
      en: 'Ready to add: skin/shade retouching tolerances, marketplace export specs (Shopee/TikTok/IG) & review rounds.',
      ko: '추가 예정 슬롯: 피부/발색 보정 기준, 플랫폼별 내보내기 규격 및 피드백 라운드 규칙.',
    },
  },
  {
    id: 'content',
    num: '04',
    title: {
      vi: 'Content, Caption & Lên lịch Đăng bài',
      en: 'Content, Captions & Publishing',
      ko: '콘텐츠, 캡션 & 발행 스케줄',
    },
    owner: 'CONTENT / SOCIAL',
    summary: {
      vi: 'Viết tagline, tiêu đề thumbnail, hook và caption tại các cột R/S/T/U của `2.EDIT RESULT`, bám sát tone thương hiệu và đối soát link sau khi đăng.',
      en: 'Author tagline, thumbnail title, hook and caption in columns R/S/T/U of `2.EDIT RESULT`, aligned to brand voice, then reconcile live post links after publishing.',
      ko: '`2.EDIT RESULT`의 R/S/T/U 컬럼에 태그라인·썸네일 타이틀·훅·캡션을 브랜드 톤에 맞춰 작성하고 발행 후 링크를 대조합니다.',
    },
    linkedApps: [
      { label: 'BCPP · Sheet Columns', url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/#ref' },
      { label: 'KV · Brand Voice', url: 'https://marketingactsonevn-dot.github.io/KV-Guideline-Hub/' },
    ],
    checklist: {
      vi: [
        'Điền đủ R (Tagline), S (Title Thumbnail), T (Hook), U (Caption) đúng tone sản phẩm.',
        'Đối chiếu mã màu, tên sản phẩm, hashtag bắt buộc và chính tả tiếng Việt/Hàn/Anh.',
        'Sau khi đăng hoặc lên lịch, ghi đủ ngày (O) và link bài đăng (X) để đối soát.',
      ],
      en: [
        'Complete R (Tagline), S (Thumbnail Title), T (Hook) and U (Caption) matching brand tone.',
        'Verify shade codes, product names, required hashtags and spelling across VI/EN/KR.',
        'After posting or scheduling, record publish date (O) and live URL (X) for reconciliation.',
      ],
      ko: [
        'R(태그라인), S(썸네일 타이틀), T(훅), U(캡션)을 브랜드 톤에 맞게 작성합니다.',
        '컬러 코드, 제품명, 필수 해시태그 및 다국어 표기를 검수합니다.',
        '발행/예약 후 게시일(O)과 라이브 링크(X)를 시트에 기록해 대조합니다.',
      ],
    },
    slotNote: {
      vi: 'Gợi ý bổ sung của team: khung giờ vàng đăng bài, danh sách từ cấm quảng cáo mỹ phẩm & quy trình duyệt nhãn hàng.',
      en: 'Ready to add: golden posting windows, prohibited cosmetic ad terms & brand approval workflow.',
      ko: '추가 예정 슬롯: 최적 발행 시간대, 화장품 광고 금지어 리스트 및 브랜드 검수 절차.',
    },
  },
  {
    id: 'qc',
    num: '05',
    title: {
      vi: 'Cổng QC, Bàn giao & Lưu trữ',
      en: 'QC Gate, Handover & Archiving',
      ko: 'QC 게이트, 핸드오프 & 아카이빙',
    },
    owner: 'LEAD / QA',
    summary: {
      vi: 'Bước khóa chất lượng trước khi giao/publish: kiểm trực quan file cuối trên desktop + mobile, giữ file trung gian ở Execution và chỉ đưa thành phẩm phẳng vào Result.',
      en: 'Final quality gate before delivery or publication: visual check of final assets on desktop + mobile, keep working files in Execution and place only clean deliverables in Result.',
      ko: '납품·발행 전 최종 품질 게이트: 데스크톱/모바일 실물 검수 후 중간 파일은 Execution에, 최종본만 Result에 정리합니다.',
    },
    linkedApps: [
      { label: 'Studio Hub', url: '/' },
      { label: 'BCPP Knowledge', url: 'https://marketingactsonevn-dot.github.io/BCPP-Knowledge/' },
    ],
    checklist: {
      vi: [
        'Soi trực quan file đầu ra cuối cùng (ảnh/video/PDF/HTML), không chỉ dựa vào báo cáo kỹ thuật.',
        'File trung gian nằm trong `Execution/`; chỉ bản cuối, phẳng đưa vào `Result/`.',
        'Đọc lại dữ liệu công khai / Google Sheet sau khi bàn giao để xác nhận khớp 100%.',
      ],
      en: [
        'Visually inspect every final deliverable (image/video/PDF/HTML); never rely on logs alone.',
        'Keep working artifacts inside `Execution/`; put only clean, flat finals inside `Result/`.',
        'Read back public links and Google Sheet cells after handover to confirm 100% parity.',
      ],
      ko: [
        '로그만 믿지 않고 최종 결과물(이미지/영상/PDF/HTML)을 직접 시각 검수합니다.',
        '중간 산출물은 `Execution/`에 두고 최종본만 `Result/`에 정리합니다.',
        '핸드오프 후 공개 링크 및 Google Sheet 반영 상태를 다시 읽어 100% 일치 여부를 확인합니다.',
      ],
    },
    slotNote: {
      vi: 'Gợi ý bổ sung của team: quy tắc lưu trữ dài hạn theo tháng/chiến dịch và tiêu chí chấm lỗi QC nội bộ.',
      en: 'Ready to add: monthly/campaign archive retention rules and internal QC defect severity rubric.',
      ko: '추가 예정 슬롯: 월별/캠페인별 장기 보관 기준 및 내부 QC 오류 등급표.',
    },
  },
];
