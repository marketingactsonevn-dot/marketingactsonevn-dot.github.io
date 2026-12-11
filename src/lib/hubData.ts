import type { StudioLang } from './studio.svelte';

export interface AppModuleCard {
  id: 'kv' | 'bcpp-handbook' | 'bcpp-studio' | 'sop' | '3d';
  keyNum: '1' | '2' | '3' | '4' | '5';
  code: string;
  accentStyle: 'kv' | 'bcpp' | 'studio' | 'sop' | '3d';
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
    code: '~/handbook',
    accentStyle: 'bcpp',
    title: 'Actsone Production Handbook',
    url: 'https://marketingactsonevn-dot.github.io/actsone-production-handbook/',
    status: { vi: 'LIVE · 18 SKILLS', en: 'LIVE · 18 SKILLS', ko: 'LIVE · 18 스킬' },
    tag: 'Production team',
    summary: {
      vi: 'Sổ tay vận hành của Production team: quy trình BCPP của mảng Production (vòng sản xuất 5 giai đoạn, quy tắc Brand Day), luồng thiết kế của mảng Design, tra cứu cột Google Sheet và gói tải 18 agent skill.',
      en: 'The Production team handbook: the Production unit\'s BCPP workflow (5-stage production loop, Brand Day rules), the Design unit\'s workflow, a Google Sheets reference and the downloadable 18 agent skills pack.',
      ko: 'Production 팀 운영 핸드북: Production 파트의 BCPP 흐름(5단계 제작, Brand Day 규칙), Design 파트의 업무 흐름, Google Sheets 참조, 18개 에이전트 스킬 패키지.',
    },
    specs: ['5 Stages', '18 Skills', 'Sheets Ref', 'VI · EN · KR'],
    quickLinks: [
      { label: '/workflow', url: 'https://marketingactsonevn-dot.github.io/actsone-production-handbook/#flow' },
      { label: '/skills', url: 'https://marketingactsonevn-dot.github.io/actsone-production-handbook/#skills' },
      { label: '/ref', url: 'https://marketingactsonevn-dot.github.io/actsone-production-handbook/#ref' },
    ],
    keywords: ['bcpp', 'knowledge', 'handbook', 'production', 'design', 'actsone', 'so tay', 'skill', 'workflow', 'sheet', 'brand day', 'raw', 'tiktok'],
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
    status: { vi: 'ĐÃ CHỐT 06/12 · VI/EN/KR', en: 'APPROVED 06/12 · VI/EN/KR', ko: '06/12 확정 · VI/EN/KR' },
    tag: 'Team Rules',
    summary: {
      vi: 'Sổ tay vận hành của team: 9 chương quy trình, 8 chương vận hành 2027 (tổ chức, gửi việc, KPI, phân quyền, lộ trình, người mới, quy tắc file, ngân sách), trang Đầu việc, vai trò 6 thành viên, chart và checklist.',
      en: 'Team operating handbook: 9 process chapters, 8 operations chapters for 2027 (organisation, sending work, KPIs, decision rights, career path, new hires, file rules, budget), task types, 6 member roles, charts and checklists.',
      ko: '팀 운영 핸드북: 프로세스 9개 챕터, 2027 운영 8개 챕터(조직, 업무 요청, KPI, 권한, 성장 경로, 신규 입사, 파일 규칙, 예산), 업무 유형, 6명 역할, 차트와 체크리스트.',
    },
    specs: ['17 Chapters', '26 Task types', '6 Roles', 'VI · EN · KR'],
    quickLinks: [
      { label: '/team', url: '/sop/team/' },
      { label: '/dau-viec', url: '/sop/dau-viec/' },
      { label: '/gui-viec', url: '/sop/gui-viec/' },
      { label: '/hau-ky', url: '/sop/hau-ky/' },
    ],
    keywords: ['sop', 'quy tac', 'team', 'checklist', 'qc', 'rule', 'van hanh', 'pop-up', 'gwp', 'model', 'planning', 'hau ky', 'dau viec', 'gui viec', 'kpi', 'lead', 'ngan sach'],
  },
  {
    id: '3d',
    keyNum: '5',
    code: '~/3d/library',
    accentStyle: '3d',
    title: '3D.LIBRARY',
    url: 'https://marketingactsonevn-dot.github.io/3d-library/',
    status: { vi: 'CHUẨN v1.0 · 40 DÒNG', en: 'STANDARD v1.0 · 40 LINES', ko: '표준 v1.0 · 40개 라인' },
    tag: '3D Assets',
    summary: {
      vi: 'Thư viện 3D sản phẩm BBIA và hince đúng tỉ lệ thật: xoay thử và mở nắp trên web, ảnh render chất liệu thật cho từng shade, tải .blend theo dòng và GLB theo shade, hướng dẫn Blender và skill cho agent làm ảnh, video 3D high-end.',
      en: 'Real-scale BBIA and hince product 3D library: rotate and open caps in the browser, a studio render of every shade, download .blend per line and GLB per shade, Blender guide and an agent skill for high-end 3D stills and motion.',
      ko: '실제 크기의 BBIA·hince 제품 3D 라이브러리: 웹에서 회전·캡 열기, 셰이드별 실재질 렌더 이미지, 라인별 .blend 및 셰이드별 GLB 다운로드, Blender 가이드와 고급 3D 스틸·모션용 에이전트 스킬.',
    },
    specs: ['40 Lines', '364 Shades', '.blend · GLB', 'Agent skill'],
    quickLinks: [
      { label: '/guide', url: 'https://marketingactsonevn-dot.github.io/3d-library/guide/' },
      { label: '/skill', url: 'https://marketingactsonevn-dot.github.io/3d-library/skill/' },
      { label: '/catalog.json', url: 'https://marketingactsonevn-dot.github.io/3d-library/library/catalog.json' },
    ],
    keywords: ['3d', 'blender', 'glb', 'asset', 'model', 'packshot', 'motion', 'render', 'shade', 'san pham', 'mo hinh', 'thu vien'],
  },
];

// Light index of the standalone Team SOP app (apps/team-sop) — feeds the ⌘K palette only.
export interface SopSection {
  id: string;
  num: string;
  title: Record<StudioLang, string>;
  owner: string;
  summary: Record<StudioLang, string>;
}

const sop = (id: string, num: string, owner: string, vi: string, en: string, ko: string, sVi: string, sEn: string, sKo: string): SopSection =>
  ({ id, num, owner, title: { vi, en, ko }, summary: { vi: sVi, en: sEn, ko: sKo } });

export const SOP_SECTIONS: SopSection[] = [
  sop('team', 'TM', 'MANAGER', 'Team & vai trò', 'Team & roles', '팀 & 역할',
    'Sơ đồ tổ chức, nhiệm vụ và phạm vi việc của 6 thành viên.', 'Org chart, mission and scope of the 6 members.', '6명 팀원의 조직도, 역할, 업무 범위.'),
  sop('nguyen-tac', '00', 'MANAGER', 'Nguyên tắc chung & nhận việc', 'Core rules & task intake', '공통 원칙 & 업무 접수',
    'Một việc đi qua team thế nào: nhận brief, đặt tên, nguồn sự thật, cổng duyệt.', 'How a task moves through the team: brief, naming, source of truth, approval gates.', '브리프 접수, 네이밍, 단일 소스, 승인 게이트.'),
  sop('thiet-ke', '01', 'VISUAL DESIGNER', 'Task thiết kế', 'Design tasks', '디자인 업무',
    'KV, SNS, banner, detail page, thumbnail — brief, draft, feedback, bàn giao.', 'KV, SNS, banners, detail pages, thumbnails — brief to handoff.', 'KV, SNS, 배너, 상세페이지, 썸네일 — 브리프부터 전달까지.'),
  sop('su-kien-offline', '02', 'MARKETING EXEC', 'Tổ chức sự kiện Offline', 'Offline events', '오프라인 이벤트',
    'Pop-up store, flea market, event nhỏ — quy mô, timeline, phân vai, edit trong ngày.', 'Pop-up stores, flea markets, small events — scale, timeline, roles, same-day edit.', '팝업스토어, 플리마켓, 소규모 이벤트 — 규모, 일정, 역할.'),
  sop('gwp', '03', 'MARKETING EXEC', 'Sản xuất GWP', 'GWP production', 'GWP 제작',
    'Quà tặng kèm: phương án, sample, vendor, hàng loạt, nghiệm thu.', 'Gift with purchase: concept, sample, vendor, mass run, acceptance.', '사은품: 기획, 샘플, 업체, 양산, 검수.'),
  sop('an-pham', '04', 'GRAPHIC DESIGNER', 'Sản xuất marketing material', 'Marketing material', '마케팅 인쇄물',
    'Hộp quà, card, wobbler, banner, standee — file in, proof, thi công.', 'Gift boxes, cards, wobblers, banners, standees — print files, proof, install.', '기프트박스, 카드, 워블러, 배너 — 인쇄 파일, 교정, 설치.'),
  sop('tuyen-model-mua', '05', 'MANAGER', 'Tuyển Model & Makeup Artist', 'Model & MUA casting', '모델 & 메이크업 아티스트 섭외',
    'Casting, tiêu chí chọn, booking, hợp đồng, nghiệm thu.', 'Casting, selection criteria, booking, contract, sign-off.', '캐스팅, 선정 기준, 예약, 계약, 검수.'),
  sop('planning-thang', '06', 'MANAGER', 'Planning shooting hằng tháng', 'Monthly shoot planning', '월간 촬영 기획',
    'Product target → plan trên Brand Image Studio → duyệt → lịch quay.', 'Product target → plan in Brand Image Studio → approval → shoot calendar.', '제품 타깃 → 기획 → 승인 → 촬영 일정.'),
  sop('san-xuat', '07', 'MANAGER', 'Quy tắc trong sản xuất', 'On-set rules', '촬영 현장 규칙',
    'Ngày quay: set, shoot list, kiểm 3 lớp, backup.', 'Shoot day: set, shoot list, 3-step checks, backup.', '촬영일: 세트, 샷 리스트, 3단계 체크, 백업.'),
  sop('hau-ky', '08', 'EDITOR', 'Post-production', 'Post-production', '후반 작업',
    'RAW → cut → edit → QC → FINAL DELIVERY → đăng.', 'RAW → cut → edit → QC → FINAL DELIVERY → publish.', 'RAW → 컷 → 편집 → QC → 최종 전달 → 게시.'),
  sop('to-chuc', '09', 'MANAGER', 'Công ty & Production Team', 'Company & Production Team', '회사 & Production Team',
    'Production Team là in-house creative agency, phục vụ mọi team của công ty.', 'Production Team is the in-house creative agency serving every team in the company.', 'Production Team은 회사 모든 팀을 지원하는 인하우스 크리에이티브 에이전시다.'),
  sop('gui-viec', '10', 'MANAGER', 'Gửi việc cho Production Team', 'Sending Work to the Production Team', 'Production Team 업무 요청',
    'Một dòng REQUIREMENT + báo Teams; team phản hồi trong 2 ngày, giao bằng link Drive.', 'One REQUIREMENT row + a Teams ping; the team replies within 2 days and delivers via Drive link.', 'REQUIREMENT 한 행 + Teams 알림; 팀은 2일 내 회신하고 Drive 링크로 전달한다.'),
  sop('muc-tieu-2027', '11', 'MANAGER', 'Mục tiêu & KPI 2027', '2027 Goals & KPIs', '2027 목표 & KPI',
    'Từ khoảng 140 lên 200+ video / tháng; đúng hạn ≥ 90%, NEED FIX ≤ 15%.', 'From about 140 to 200+ videos / month; on time ≥ 90%, NEED FIX ≤ 15%.', '월 약 140편에서 200편+로; 기한 준수 ≥ 90%, NEED FIX ≤ 15%.'),
  sop('quyen-han', '12', 'MANAGER', 'Lead & phân quyền', 'Leads & Decision Rights', '리드 & 권한',
    'Từ 01/2027 Lead duyệt vòng 1, Manager duyệt cuối. Ai đề xuất, ai quyết.', 'From 01/2027 Leads give round-1 approval, Manager gives final approval. Who proposes, who decides.', '01/2027부터 Lead가 1차 승인, Manager가 최종 승인한다. 누가 제안하고 누가 결정하는지 정리.'),
  sop('lo-trinh', '13', 'MANAGER', 'Lộ trình phát triển & đánh giá', 'Career Path & Reviews', '성장 경로 & 평가',
    'Đánh giá 6 tháng một lần; hai bậc Junior → Lead, tiêu chí lên Lead rõ theo từng vai trò.', 'Reviews every 6 months; two levels, Junior → Lead, with clear per-role criteria for moving up to Lead.', '6개월마다 평가; Junior → Lead 두 단계이며, Lead 승급 기준은 역할별로 명확하다.'),
  sop('nhan-su', '14', 'MANAGER', 'Người mới & bàn giao', 'New Hires & Handover', '신규 입사 & 인수인계',
    'Người mới: thử việc 2 tháng, có người kèm. Người nghỉ: bàn giao đủ, đổi mật khẩu ngày cuối.', 'New hires: 2-month probation with a mentor. Leavers: full handover, passwords changed on the last day.', '신규 입사자: 2개월 수습, 전담 코칭. 퇴사자: 인수인계 완비, 마지막 날 비밀번호 변경.'),
  sop('quy-tac-file', '15', 'MANAGER', 'Quy tắc file & lưu trữ', 'File & Storage Rules', '파일 & 보관 규칙',
    'Hai cây Drive (production, design), tên file theo ID trên Sheet, chỉ giữ bản cuối.', 'Two Drive trees (production, design), files named by their Sheet ID, final version only.', 'Drive 트리 두 개(제작, 디자인), Sheet ID 기준 파일명, 최종본만 보관.'),
  sop('ngan-sach', '16', 'MANAGER', 'Ngân sách & kế hoạch B', 'Budget & Plan B', '예산 & 플랜 B',
    'Mọi khoản qua Manager và GM; CEO duyệt thêm sự kiện lớn và GWP.', 'Every spend goes through Manager and GM; CEO also approves large events and GWP.', '모든 지출은 Manager와 GM을 거치며, 대형 행사와 GWP는 CEO가 추가 승인한다.'),
  sop('dau-viec', 'DV', 'MANAGER', 'Đầu việc', 'Task types', '업무 유형',
    'Đầu việc Design + Production: ai gửi, ai làm, bàn giao gì, quy trình, hạn.', 'Design + Production task types: who sends, who does it, what is delivered, flow, deadline.', '디자인 + 프로덕션 업무 유형: 요청자, 담당자, 전달물, 프로세스, 기한.'),
];
