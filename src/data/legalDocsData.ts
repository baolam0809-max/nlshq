import { LegalDocument, LegalReferenceTag } from '../types';

export const legalDocsData: LegalDocument[] = [
  {
    id: "tt-02-2025",
    code: "Thông tư 02/2025/TT-BGDĐT",
    title: "Khung Năng Lực Số Cho Người Học Trong Hệ Thống Giáo Dục Quốc Dân",
    issueDate: "24/01/2025",
    issuingBody: "Bộ Giáo dục và Đào tạo",
    description: "Quy định 6 miền năng lực và 24 năng lực thành phần từ Bậc 1 đến Bậc 8, làm căn cứ bắt buộc đối chiếu chỉ số cho học sinh và tích hợp vào kế hoạch bài dạy.",
    badge: "6 Miền - 24 Thành phần",
    badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
    icon: "FileContract",
    details: "Thông tư quy định Khung năng lực số dành cho người học gồm 6 miền: (1) Khai thác dữ liệu và thông tin; (2) Giao tiếp và hợp tác trong môi trường số; (3) Sáng tạo nội dung số; (4) An toàn và an sinh số; (5) Giải quyết vấn đề kỹ thuật; (6) Ứng dụng trí tuệ nhân tạo."
  },
  {
    id: "qd-3439-2025",
    code: "Quyết định 3439/QĐ-BGDĐT",
    title: "Khung Thí Điểm Giáo Dục Trí Tuệ Nhân Tạo (AI) Trong Nhà Trường",
    issueDate: "15/12/2025",
    issuingBody: "Bộ Giáo dục và Đào tạo",
    description: "Cấu trúc chuẩn xoay quanh 4 mạch kiến thức & năng lực AI cốt lõi: Tư duy lấy con người làm trung tâm, Đạo đức AI, Kĩ thuật & Ứng dụng AI, Thiết kế hệ thống AI.",
    badge: "4 Mạch Năng Lực AI",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    icon: "Bot",
    details: "Khung giáo dục AI quy định 4 mạch năng lực chính (NLa, NLb, NLc, NLd) áp dụng từ Bậc Tiểu học đến THPT, khuyến khích lồng ghép dạy học Prompt Engineering và kiểm chứng dữ liệu AI."
  },
  {
    id: "cv-5512-2020",
    code: "Công văn 5512/BGDĐT-GDTrH",
    title: "Xây Dựng Và Tổ Chức Thực Hiện Kế Hoạch Giáo Dục Của Nhà Trường",
    issueDate: "18/12/2020",
    issuingBody: "Bộ Giáo dục và Đào tạo",
    description: "Quy định khung Kế hoạch bài dạy chuẩn gồm: I. Mục tiêu (Kiến thức, Năng lực, Phẩm chất); II. Thiết bị dạy học; III. Tiến trình dạy học với 4 Hoạt động chuẩn.",
    badge: "Chuẩn 4 Hoạt Động",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: "PenRuler",
    details: "Quy định rõ 4 hoạt động dạy học cốt lõi: Hoạt động 1: Mở đầu/Khởi động; Hoạt động 2: Hình thành kiến thức mới; Hoạt động 3: Luyện tập; Hoạt động 4: Vận dụng."
  }
];

export const legalReferenceTags: LegalReferenceTag[] = [
  {
    domain: "1. Khai thác dữ liệu và thông tin",
    legalBasis: "TT 02/2025/TT-BGDĐT",
    legalBasisBadgeColor: "bg-indigo-100 text-indigo-800",
    tagCode: "[NLS 1.1-a], [NLS 1.2-b]",
    suggestedPlacement: "Hoạt động 1 (Khởi động) & Hoạt động 2 (Tìm kiếm tư liệu học tập)"
  },
  {
    domain: "2. Giao tiếp và hợp tác số",
    legalBasis: "TT 02/2025/TT-BGDĐT",
    legalBasisBadgeColor: "bg-indigo-100 text-indigo-800",
    tagCode: "[NLS 2.1-b], [NLS 2.4-a]",
    suggestedPlacement: "Hoạt động 2 & 3 (Thảo luận nhóm trên Padlet, Google Docs)"
  },
  {
    domain: "3. Sáng tạo nội dung số",
    legalBasis: "TT 02/2025/TT-BGDĐT",
    legalBasisBadgeColor: "bg-indigo-100 text-indigo-800",
    tagCode: "[NLS 3.1-a], [NLS 3.3-a]",
    suggestedPlacement: "Hoạt động 3 (Luyện tập) & Hoạt động 4 (Tạo Video/Infographic)"
  },
  {
    domain: "4. Đạo đức AI & An toàn số",
    legalBasis: "QĐ 3439/QĐ-BGDĐT",
    legalBasisBadgeColor: "bg-amber-100 text-amber-800",
    tagCode: "[AI-NLb: Đạo đức AI], [NLS 4.2-c]",
    suggestedPlacement: "Mục tiêu Phẩm chất & Hoạt động thực hành với công cụ AI Generative"
  },
  {
    domain: "5. Kĩ thuật & Ứng dụng AI",
    legalBasis: "QĐ 3439/QĐ-BGDĐT",
    legalBasisBadgeColor: "bg-amber-100 text-amber-800",
    tagCode: "[AI-NLc: Prompting], [AI-NLc: Model]",
    suggestedPlacement: "Hoạt động 2 & 3 (Dùng ChatGPT/GeoGebra/Quizizz hỗ trợ giải toán, viết)"
  }
];
