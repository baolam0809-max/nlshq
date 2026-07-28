export type UserRole = 'teacher' | 'admin';

export interface User {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  school?: string;
  createdAt: number;
}

export interface LessonPlanSection {
  title: string;
  content: string;
}

export interface LessonPlan {
  id: string;
  userId: string;
  userName?: string;
  title: string;
  subject: string;
  grade: string;
  framework: string;
  template: string;
  status: 'Đã tích hợp NLS' | 'Chưa tích hợp NLS' | 'Đang xử lý';
  originalContent: string;
  integratedContent: string;
  createdAt: number;
  dateString: string;
  tagsCount?: number;
}

export interface CompetencyComponent {
  code: string;
  title: string;
  tag: string;
  description?: string;
}

export interface CompetencyDomain {
  id: string;
  code: string;
  title: string;
  icon: string;
  description: string;
  fullDescription: string;
  components: CompetencyComponent[];
  lessonGuide: string;
  tools: string[];
}

export interface LegalDocument {
  id: string;
  code: string;
  title: string;
  issueDate: string;
  issuingBody: string;
  description: string;
  badge: string;
  badgeColor: string;
  icon: string;
  details: string;
}

export interface LegalReferenceTag {
  domain: string;
  legalBasis: string;
  legalBasisBadgeColor: string;
  tagCode: string;
  suggestedPlacement: string;
}

export interface SystemAuditLog {
  id: string;
  timestamp: string;
  userEmail: string;
  action: string;
  details: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface AdminStats {
  totalLessons: number;
  totalTeachers: number;
  integratedRate: number;
  aiAccuracy: number;
  topSubject: string;
  geminiStatus: 'Hoạt động tốt' | 'Đang tạm dừng' | 'Chưa cấu hình';
}
