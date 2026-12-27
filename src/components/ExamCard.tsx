import { ArrowRight, Calendar } from 'lucide-react';
import { ExamEntry } from '../types/exam';
import { getExamStatus, getStatusBadgeClasses } from '../utils/examStatus';

interface ExamCardProps {
  exam: ExamEntry;
  onSelectExam: (slug: string) => void;
}

export function ExamCard({ exam, onSelectExam }: ExamCardProps) {
  const status = getExamStatus(exam);

  return (
    <article className="group flex flex-col justify-between bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-5 sm:p-6 transition-all duration-150">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span>{exam.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{exam.regionLabel}</span>
          </div>
          <span
            className={`shrink-0 inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ${getStatusBadgeClasses(
              status.tone
            )}`}
          >
            {status.label}
          </span>
        </div>

        <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug group-hover:text-emerald-800 transition-colors">
          <a
            href={`?exam=${encodeURIComponent(exam.slug)}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectExam(exam.slug);
            }}
            className="focus-visible:outline-none focus-visible:underline"
          >
            {exam.title}
          </a>
        </h3>

        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
          {exam.subtitle}
        </p>

        <dl className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-sm">
          <div className="flex items-start justify-between gap-3">
            <dt className="text-slate-500 inline-flex items-center gap-1.5 shrink-0">
              <Calendar className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span>Exam Window</span>
            </dt>
            <dd className="font-mono-data font-medium text-slate-900 text-right">
              {exam.keyDateShort}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="text-slate-500 shrink-0">Body</dt>
            <dd className="text-slate-700 text-right truncate max-w-[210px]">{exam.shortCode}</dd>
          </div>
          {exam.secondSessionLabel && (
            <div className="flex items-start justify-between gap-3">
              <dt className="text-slate-500 shrink-0">Next Milestone</dt>
              <dd className="font-mono-data text-emerald-800 font-medium text-right">
                {exam.secondSessionLabel}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100">
        <a
          href={`?exam=${encodeURIComponent(exam.slug)}`}
          onClick={(e) => {
            e.preventDefault();
            onSelectExam(exam.slug);
          }}
          className="inline-flex items-center justify-between w-full text-sm font-semibold text-slate-900 hover:text-emerald-800 transition-colors"
        >
          <span>View Full 2027 Guide &amp; Requirements</span>
          <ArrowRight
            className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
