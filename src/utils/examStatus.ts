import { ComputedExamStatus, ExamEntry } from '../types/exam';

function parseIsoStartOfDay(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0);
}

function getTodayStart(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
}

function diffDays(from: Date, to: Date): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((to.getTime() - from.getTime()) / msPerDay);
}

export function getExamStatus(exam: ExamEntry): ComputedExamStatus {
  const today = getTodayStart();
  const examStart = parseIsoStartOfDay(exam.primaryExamStartISO);
  const examEnd = parseIsoStartOfDay(exam.primaryExamEndISO);
  const daysToExam = diffDays(today, examStart);

  // Ongoing primary exam
  if (today >= examStart && today <= examEnd) {
    return {
      label: 'Exam In Progress',
      tone: 'emerald',
      detail: exam.examWindowLabel,
      daysUntilExam: 0,
    };
  }

  // Registration currently open
  if (exam.registrationOpenISO && exam.registrationCloseISO) {
    const regOpen = parseIsoStartOfDay(exam.registrationOpenISO);
    const regClose = parseIsoStartOfDay(exam.registrationCloseISO);
    if (today >= regOpen && today <= regClose) {
      const daysLeft = diffDays(today, regClose);
      return {
        label: 'Registration Open',
        tone: 'emerald',
        detail: daysLeft > 0 ? `Closes in ${daysLeft} days` : 'Last day to apply',
        daysUntilExam: daysToExam > 0 ? daysToExam : null,
      };
    }
  }

  // Admit card window (within 14 days before admit card ISO or between admit card and exam)
  if (exam.admitCardISO) {
    const admitDate = parseIsoStartOfDay(exam.admitCardISO);
    const daysToAdmit = diffDays(today, admitDate);
    if (daysToAdmit <= 0 && daysToExam > 0) {
      return {
        label: 'Admit Card Live',
        tone: 'emerald',
        detail: `Exam in ${daysToExam} ${daysToExam === 1 ? 'Day' : 'Days'}`,
        daysUntilExam: daysToExam,
      };
    }
    if (daysToAdmit > 0 && daysToAdmit <= 21) {
      return {
        label: 'Admit Card Soon',
        tone: 'amber',
        detail: `Exam in ${daysToExam} Days`,
        daysUntilExam: daysToExam,
      };
    }
  }

  // Countdown for upcoming exams within 90 days
  if (daysToExam > 0 && daysToExam <= 90) {
    return {
      label: `Exam in ${daysToExam} Days`,
      tone: 'navy',
      detail: exam.keyDateShort,
      daysUntilExam: daysToExam,
    };
  }

  // Session 2 upcoming after Session 1 finishes
  if (exam.hasSecondSession && exam.secondSessionStartISO && today > examEnd) {
    const s2Start = parseIsoStartOfDay(exam.secondSessionStartISO);
    const daysToS2 = diffDays(today, s2Start);
    if (daysToS2 > 0) {
      return {
        label: 'Session 2 Upcoming',
        tone: 'navy',
        detail: `In ${daysToS2} Days`,
        daysUntilExam: daysToS2,
      };
    }
  }

  if (daysToExam > 90) {
    return {
      label: 'Upcoming',
      tone: 'slate',
      detail: exam.primaryMonthLabel,
      daysUntilExam: daysToExam,
    };
  }

  return {
    label: '2027 Schedule Active',
    tone: 'slate',
    detail: exam.primaryMonthLabel,
    daysUntilExam: null,
  };
}

export function getStatusBadgeClasses(tone: ComputedExamStatus['tone']): string {
  switch (tone) {
    case 'emerald':
      return 'bg-emerald-50 text-emerald-800 border border-emerald-200';
    case 'amber':
      return 'bg-amber-50 text-amber-800 border border-amber-200';
    case 'navy':
      return 'bg-slate-900 text-white border border-slate-900';
    default:
      return 'bg-slate-100 text-slate-700 border border-slate-200';
  }
}

// Subsequence / edit-distance inspired lightweight fuzzy scorer
function isFuzzySubsequence(needle: string, haystack: string): boolean {
  if (!needle) return true;
  if (haystack.includes(needle)) return true;
  if (needle.length < 3) return false;

  let i = 0;
  let j = 0;
  let skips = 0;
  const maxSkips = Math.max(2, Math.floor(needle.length * 0.6));

  while (i < needle.length && j < haystack.length) {
    if (needle[i] === haystack[j]) {
      i += 1;
      skips = 0;
    } else {
      skips += 1;
      if (skips > maxSkips && i > 0) return false;
    }
    j += 1;
  }
  return i === needle.length;
}

export function searchExams(exams: ExamEntry[], rawQuery: string): ExamEntry[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const tokens = query.split(/\s+/).filter(Boolean);

  const scored = exams
    .map((exam) => {
      const title = exam.title.toLowerCase();
      const shortCode = exam.shortCode.toLowerCase();
      const category = exam.categoryLabel.toLowerCase();
      const region = exam.regionLabel.toLowerCase();
      const monthLabel = exam.primaryMonthLabel.toLowerCase();
      const body = exam.conductingBody.toLowerCase();
      const keywords = exam.searchKeywords.join(' ').toLowerCase();
      const fullBlob = `${title} ${shortCode} ${category} ${region} ${monthLabel} ${body} ${keywords}`;

      let score = 0;

      // Exact full-phrase boosts
      if (shortCode === query) score += 120;
      else if (shortCode.includes(query)) score += 70;
      if (title.includes(query)) score += 90;
      if (keywords.includes(query)) score += 65;
      if (region.includes(query)) score += 45;
      if (monthLabel.includes(query)) score += 40;
      if (category.includes(query)) score += 35;

      // Token matching
      let matchedTokens = 0;
      for (const token of tokens) {
        let tokenHit = false;
        if (shortCode.includes(token)) {
          score += 28;
          tokenHit = true;
        }
        if (title.includes(token)) {
          score += 24;
          tokenHit = true;
        }
        if (keywords.includes(token)) {
          score += 18;
          tokenHit = true;
        }
        if (monthLabel.includes(token) || category.includes(token) || region.includes(token)) {
          score += 14;
          tokenHit = true;
        }
        if (!tokenHit && isFuzzySubsequence(token, fullBlob)) {
          score += 6;
          tokenHit = true;
        }
        if (tokenHit) matchedTokens += 1;
      }

      if (matchedTokens === 0) return null;
      // Strongly prefer items matching every typed token
      if (matchedTokens === tokens.length) score += 30;

      return { exam, score };
    })
    .filter((item): item is { exam: ExamEntry; score: number } => item !== null)
    .sort((a, b) => b.score - a.score);

  return scored.map((entry) => entry.exam);
}
