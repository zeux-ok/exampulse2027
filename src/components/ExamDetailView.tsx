import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Calendar,
  Check,
  CheckSquare,
  ChevronDown,
  ExternalLink,
  Image as ImageIcon,
  RotateCcw,
  ShieldCheck,
  Square,
  UserCheck,
} from 'lucide-react';
import { RefObject, useState } from 'react';
import { TOOLKIT_LINKS } from '../data/seoContent';
import { useChecklist } from '../hooks/useChecklist';
import { ExamEntry } from '../types/exam';
import { getExamStatus, getStatusBadgeClasses } from '../utils/examStatus';
import { ExamCard } from './ExamCard';
import { GlobalSearch } from './GlobalSearch';

interface ExamDetailViewProps {
  exam: ExamEntry;
  allExams: ExamEntry[];
  onSelectExam: (slug: string) => void;
  onBackHome: () => void;
  searchInputRef?: RefObject<HTMLInputElement | null>;
}

export function ExamDetailView({
  exam,
  allExams,
  onSelectExam,
  onBackHome,
  searchInputRef,
}: ExamDetailViewProps) {
  const status = getExamStatus(exam);
  const { checkedMap, toggleItem, resetChecklist } = useChecklist(exam.slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const completedCount = exam.checklist.filter((item) => checkedMap[item.id]).length;
  const totalCount = exam.checklist.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const relatedExams = exam.relatedSlugs
    .map((slug) => allExams.find((item) => item.slug === slug))
    .filter((item): item is ExamEntry => Boolean(item));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Compact Global Search + Back Breadcrumb */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-200">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
          <a
            href="./"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-1.5 font-medium text-slate-900 hover:text-emerald-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All 2027 Exams</span>
          </a>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <span className="text-slate-500">{exam.categoryLabel}</span>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <span className="font-semibold text-slate-900 truncate max-w-[260px] sm:max-w-none">
            {exam.shortCode}
          </span>
        </nav>

        <div className="w-full lg:w-[440px] shrink-0">
          <GlobalSearch
            exams={allExams}
            onSelectExam={onSelectExam}
            inputRef={searchInputRef}
            variant="compact"
            placeholder="Switch exam (e.g. WBJEE, CBSE 12, SSC, UPSC)…"
          />
        </div>
      </div>

      {/* Hidden Ad Slot (Top Detail Banner - ready for future AdSense enablement) */}
      <div
        id="ad-slot-detail-top"
        data-ad-slot="detail-top"
        className="hidden my-6 min-h-[90px] w-full bg-slate-100 border border-slate-200 rounded-lg items-center justify-center text-xs text-slate-400"
        aria-hidden="true"
      />

      {/* Hero Editorial Summary */}
      <header className="mt-8 pb-8 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-slate-600">
          <span className="font-medium text-slate-700">{exam.categoryLabel}</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>{exam.regionLabel}</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>{exam.conductingBody}</span>
        </div>

        <div className="mt-4 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 leading-tight">
              {exam.title}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {exam.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
            <span
              className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap ${getStatusBadgeClasses(
                status.tone
              )}`}
            >
              {status.label}
            </span>
            <span className="text-xs font-mono-data text-slate-500">{status.detail}</span>
          </div>
        </div>

        {/* Highlights Strip */}
        <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white rounded-xl overflow-hidden divide-y divide-slate-200 lg:divide-y-0 lg:divide-x">
          {exam.highlights.map((item) => (
            <div key={item.label} className="p-4 sm:p-5">
              <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
              <dd className="mt-1.5 font-mono-data text-sm sm:text-base font-semibold text-slate-900">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Main 2-Column Asymmetric Content Layout */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Main Editorial Column (8 cols) */}
        <div className="lg:col-span-8 space-y-10 min-w-0">
          {/* Overview */}
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="font-display text-2xl font-bold text-slate-900 tracking-tight"
            >
              2027 Examination Overview
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed max-w-prose">
              {exam.overview}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
              <span>
                <strong className="text-slate-900 font-semibold">Mode:</strong> {exam.modeOfExam}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>
                <strong className="text-slate-900 font-semibold">Schedule:</strong>{' '}
                <span className="font-mono-data">{exam.examWindowLabel}</span>
              </span>
            </div>
          </section>

          {/* Key 2027 Dates & Sessions Table */}
          <section aria-labelledby="dates-heading" className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center gap-2.5 bg-slate-50/70">
              <Calendar className="w-5 h-5 text-slate-700 shrink-0" aria-hidden="true" />
              <h2 id="dates-heading" className="font-display text-xl font-bold text-slate-900">
                Key 2027 Dates &amp; Sessions
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 bg-white">
                    <th scope="col" className="py-3 px-5 sm:px-6">
                      Milestone / Session
                    </th>
                    <th scope="col" className="py-3 px-5 sm:px-6 whitespace-nowrap">
                      2027 Date / Window
                    </th>
                    <th scope="col" className="py-3 px-5 sm:px-6 hidden sm:table-cell">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {exam.scheduleRows.map((row) => (
                    <tr key={row.event} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-5 sm:px-6 font-medium text-slate-900">
                        {row.event}
                        {row.notes && (
                          <div className="sm:hidden mt-1 text-xs font-normal text-slate-500">
                            {row.notes}
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-5 sm:px-6 font-mono-data font-semibold text-emerald-800 whitespace-nowrap">
                        {row.dateLabel}
                      </td>
                      <td className="py-3.5 px-5 sm:px-6 text-slate-600 hidden sm:table-cell">
                        {row.notes ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Subject-Wise Board Routine (when provided) */}
          {exam.subjectRoutine && exam.subjectRoutine.length > 0 && (
            <section
              aria-labelledby="routine-heading"
              className="bg-white border border-slate-200 rounded-xl overflow-hidden"
            >
              <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/70">
                <h2 id="routine-heading" className="font-display text-xl font-bold text-slate-900">
                  {exam.subjectRoutineTitle ?? 'Subject-Wise Exam Timetable 2027'}
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 bg-white">
                      <th scope="col" className="py-3 px-5 sm:px-6 whitespace-nowrap">
                        Date &amp; Day
                      </th>
                      <th scope="col" className="py-3 px-5 sm:px-6">
                        Subject
                      </th>
                      <th scope="col" className="py-3 px-5 sm:px-6 whitespace-nowrap hidden sm:table-cell">
                        Shift Timing
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {exam.subjectRoutine.map((row) => (
                      <tr key={`${row.date}-${row.subject}`} className="hover:bg-slate-50/60">
                        <td className="py-3.5 px-5 sm:px-6 whitespace-nowrap">
                          <div className="font-mono-data font-semibold text-slate-900">
                            {row.date}
                          </div>
                          <div className="text-xs text-slate-500">{row.day}</div>
                        </td>
                        <td className="py-3.5 px-5 sm:px-6">
                          <div className="font-medium text-slate-900">{row.subject}</div>
                          {row.code && (
                            <div className="text-xs font-mono-data text-slate-500">
                              Code: {row.code}
                            </div>
                          )}
                          <div className="sm:hidden text-xs text-slate-500 mt-0.5">{row.timing}</div>
                        </td>
                        <td className="py-3.5 px-5 sm:px-6 text-slate-600 font-mono-data text-xs whitespace-nowrap hidden sm:table-cell">
                          {row.timing}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Photo & Signature Requirements + ExamPhotoKit Smart CTA */}
          <section
            aria-labelledby="photo-specs-heading"
            className="bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/70 flex items-center gap-2.5">
              <ImageIcon className="w-5 h-5 text-slate-700 shrink-0" aria-hidden="true" />
              <h2 id="photo-specs-heading" className="font-display text-xl font-bold text-slate-900">
                Photo &amp; Signature Requirements
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th scope="col" className="py-3 px-5 sm:px-6">
                      Document Type
                    </th>
                    <th scope="col" className="py-3 px-5 sm:px-6 whitespace-nowrap">
                      Dimensions
                    </th>
                    <th scope="col" className="py-3 px-5 sm:px-6 whitespace-nowrap">
                      File Size
                    </th>
                    <th scope="col" className="py-3 px-5 sm:px-6 hidden md:table-cell">
                      Format
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {exam.photoSignatureSpecs.map((spec) => (
                    <tr key={spec.item}>
                      <td className="py-3.5 px-5 sm:px-6">
                        <div className="font-semibold text-slate-900">{spec.item}</div>
                        <div className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {spec.notes}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 sm:px-6 font-mono-data text-xs sm:text-sm text-slate-800 whitespace-nowrap">
                        {spec.dimensions}
                      </td>
                      <td className="py-3.5 px-5 sm:px-6 font-mono-data text-xs sm:text-sm font-semibold text-slate-900 whitespace-nowrap">
                        {spec.fileSize}
                      </td>
                      <td className="py-3.5 px-5 sm:px-6 font-mono-data text-xs text-slate-600 whitespace-nowrap hidden md:table-cell">
                        {spec.format}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-5 sm:p-6 bg-emerald-50/70 border-t border-emerald-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="font-display font-bold text-slate-900 text-base">
                  Avoid form rejection due to wrong KB or pixel size
                </p>
                <p className="text-sm text-slate-700 mt-0.5">
                  Auto-resize your photo &amp; signature free in seconds using ExamPhotoKit.
                </p>
              </div>
              <a
                href={TOOLKIT_LINKS.photoKit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Resize Photo &amp; Signature to Exact Portal Specs</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Interactive localStorage Checklist */}
          <section
            aria-labelledby="checklist-heading"
            className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 id="checklist-heading" className="font-display text-xl font-bold text-slate-900">
                  Interactive Document &amp; Exam-Day Checklist
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Your checkmarks are saved automatically in this browser for {exam.shortCode}.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono-data text-sm font-semibold text-slate-900">
                  {completedCount}/{totalCount} Ready ({progressPercent}%)
                </span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-700 transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <ul className="mt-5 divide-y divide-slate-100">
              {exam.checklist.map((item) => {
                const isChecked = Boolean(checkedMap[item.id]);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={isChecked}
                      className="w-full py-3.5 text-left flex items-start gap-3.5 hover:bg-slate-50/70 -mx-2 px-2 rounded-lg transition-colors cursor-pointer"
                    >
                      <span className="mt-0.5 shrink-0 text-emerald-700">
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-300" aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm sm:text-base font-semibold ${
                              isChecked ? 'line-through text-slate-400' : 'text-slate-900'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            {item.required ? '· Required' : '· If Applicable'}
                          </span>
                        </div>
                        <p
                          className={`mt-0.5 text-xs sm:text-sm leading-relaxed ${
                            isChecked ? 'text-slate-400' : 'text-slate-600'
                          }`}
                        >
                          {item.detail}
                        </p>
                      </div>
                      {isChecked && (
                        <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">Done</span>
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* FAQs (synced with JSON-LD FAQPage schema) */}
          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-display text-2xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 divide-y divide-slate-200 border border-slate-200 bg-white rounded-xl overflow-hidden">
              {exam.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="font-display text-base font-semibold text-slate-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-700 leading-relaxed max-w-prose">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Sticky Action Rail (4 cols) */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {/* Official Registration & Admit Card Portal Box */}
          <section
            aria-labelledby="official-portal-heading"
            className="bg-slate-900 text-white rounded-xl p-6"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Verified Official Source</span>
            </div>
            <h2
              id="official-portal-heading"
              className="mt-2 font-display text-xl font-bold tracking-tight"
            >
              Official Registration &amp; Admit Card Portal
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">{exam.portalNote}</p>

            <div className="mt-5 space-y-2.5">
              {exam.officialPortals.map((portal) => (
                <a
                  key={portal.url}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 w-full px-4 py-3 text-sm font-semibold text-slate-900 bg-white hover:bg-amber-300 rounded-lg transition-colors"
                >
                  <span className="truncate">{portal.label}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-400 leading-relaxed">
              Domain{exam.officialPortals.length > 1 ? 's' : ''}:{' '}
              <span className="font-mono-data text-slate-200">
                {exam.officialPortals.map((p) => p.domain).join(' · ')}
              </span>
            </p>
          </section>

          {/* Eligibility & Age Limit Box + ExamAge2027Kit CTA */}
          <section
            aria-labelledby="eligibility-heading"
            className="bg-white border border-slate-200 rounded-xl p-6"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <UserCheck className="w-4 h-4 text-slate-700" aria-hidden="true" />
              <span>Eligibility &amp; Age Criteria</span>
            </div>
            <h2 id="eligibility-heading" className="mt-2 font-display text-lg font-bold text-slate-900">
              2027 Eligibility &amp; Age Limit
            </h2>
            <div className="mt-3 space-y-3 text-sm text-slate-700 leading-relaxed">
              <p>
                <strong className="text-slate-900">Education:</strong> {exam.eligibilitySummary}
              </p>
              <p>
                <strong className="text-slate-900">Age Limit:</strong> {exam.ageLimitSummary}
              </p>
            </div>
            <a
              href={TOOLKIT_LINKS.ageKit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-between gap-2 w-full px-4 py-3 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-900 hover:text-white border border-slate-200 rounded-lg transition-colors"
            >
              <span>Check Exact 2027 Age &amp; Category Relaxation</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </section>

          {/* CampusToolKit CTA for Board / University exams */}
          {exam.showCampusTool && (
            <section className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <Calculator className="w-4 h-4 text-slate-700" aria-hidden="true" />
                <span>Board &amp; College Utility</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold text-slate-900">
                Percentage, SGPA &amp; Attendance Check
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {TOOLKIT_LINKS.campusKit.shortDesc}
              </p>
              <a
                href={TOOLKIT_LINKS.campusKit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-between gap-2 w-full px-4 py-3 text-sm font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-800 hover:text-white border border-emerald-200 rounded-lg transition-colors"
              >
                <span>Calculate Percentage / SGPA / Attendance</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </section>
          )}

          {/* Hidden Ad Slot (Sidebar) */}
          <div
            id="ad-slot-detail-sidebar"
            data-ad-slot="detail-sidebar"
            className="hidden min-h-[250px] w-full bg-slate-100 border border-slate-200 rounded-lg items-center justify-center text-xs text-slate-400"
            aria-hidden="true"
          />
        </aside>
      </div>

      {/* Related 2027 Exams */}
      {relatedExams.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-14 pt-10 border-t border-slate-200">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 id="related-heading" className="font-display text-2xl font-bold text-slate-900">
              Related 2027 Exam Guides
            </h2>
            <a
              href="./"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap"
            >
              Browse All 12 Exams
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedExams.map((rel) => (
              <ExamCard key={rel.slug} exam={rel} onSelectExam={onSelectExam} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
