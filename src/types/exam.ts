export type ExamCategoryKey = 'entrance' | 'boards' | 'govt';

export type ExamMonthKey = 'all' | 'jan' | 'feb' | 'mar' | 'apr-may' | 'jun-plus';

export type ExamStatusTone = 'emerald' | 'amber' | 'navy' | 'slate';

export type LegalModalKey = 'about' | 'privacy' | 'disclaimer' | 'contact' | null;

export interface ScheduleRow {
  event: string;
  dateLabel: string;
  notes?: string;
}

export interface SubjectRoutineRow {
  date: string;
  day: string;
  subject: string;
  timing: string;
  code?: string;
}

export interface PhotoSignatureSpec {
  item: string;
  dimensions: string;
  fileSize: string;
  format: string;
  notes: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
  required: boolean;
}

export interface OfficialPortal {
  label: string;
  url: string;
  domain: string;
}

export interface ExamFaq {
  question: string;
  answer: string;
}

export interface ExamEntry {
  slug: string;
  shortCode: string;
  title: string;
  subtitle: string;
  category: ExamCategoryKey;
  categoryLabel: string;
  regionLabel: string;
  conductingBody: string;
  months: ExamMonthKey[];
  primaryMonthLabel: string;
  examWindowLabel: string;
  keyDateShort: string;
  // ISO dates (YYYY-MM-DD) for real-time dynamic status calculation
  primaryExamStartISO: string;
  primaryExamEndISO: string;
  registrationOpenISO?: string;
  registrationCloseISO?: string;
  admitCardISO?: string;
  hasSecondSession?: boolean;
  secondSessionLabel?: string;
  secondSessionStartISO?: string;
  modeOfExam: string;
  eligibilitySummary: string;
  ageLimitSummary: string;
  showCampusTool: boolean;
  searchKeywords: string[];
  seoTitle: string;
  seoDescription: string;
  overview: string;
  highlights: { label: string; value: string }[];
  scheduleRows: ScheduleRow[];
  subjectRoutine?: SubjectRoutineRow[];
  subjectRoutineTitle?: string;
  photoSignatureSpecs: PhotoSignatureSpec[];
  checklist: ChecklistItem[];
  officialPortals: OfficialPortal[];
  portalNote: string;
  faqs: ExamFaq[];
  relatedSlugs: string[];
}

export interface ComputedExamStatus {
  label: string;
  tone: ExamStatusTone;
  detail: string;
  daysUntilExam: number | null;
}

export interface TrendingSearchItem {
  label: string;
  query: string;
  slug: string;
}
