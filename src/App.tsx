import { ArrowRight, Calendar, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ExamCard } from './components/ExamCard';
import { ExamDetailView } from './components/ExamDetailView';
import { Footer } from './components/Footer';
import { GlobalSearch } from './components/GlobalSearch';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { EXAMS_2027, EXAM_BY_SLUG } from './data/exams2027';
import { applyExamSeo, applyHomeSeo, SITE_TAGLINE, TRENDING_SEARCHES } from './data/seoContent';
import { ExamCategoryKey, ExamMonthKey, LegalModalKey } from './types/exam';
import { getExamStatus, getStatusBadgeClasses } from './utils/examStatus';

const CATEGORY_OPTIONS: { key: ExamCategoryKey | 'all'; label: string }[] = [
  { key: 'all', label: 'All Exams' },
  { key: 'entrance', label: 'National Entrance (JEE/NEET/CUET)' },
  { key: 'boards', label: 'Central & WB Boards (CBSE/WBBSE/WBCHSE)' },
  { key: 'govt', label: 'Govt Jobs (SSC/UPSC/WBPSC/CRPF)' },
];

const MONTH_OPTIONS: { key: ExamMonthKey; label: string }[] = [
  { key: 'all', label: 'All 2027' },
  { key: 'jan', label: 'Jan 2027' },
  { key: 'feb', label: 'Feb 2027' },
  { key: 'mar', label: 'Mar 2027' },
  { key: 'apr-may', label: 'Apr–May 2027' },
];

function getSlugFromLocation(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('exam');
    if (slug && EXAM_BY_SLUG[slug]) {
      return slug;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => getSlugFromLocation());
  const [selectedCategory, setSelectedCategory] = useState<ExamCategoryKey | 'all'>('all');
  const [selectedMonth, setSelectedMonth] = useState<ExamMonthKey>('all');
  const [legalModal, setLegalModal] = useState<LegalModalKey>(null);

  const heroSearchRef = useRef<HTMLInputElement>(null);
  const detailSearchRef = useRef<HTMLInputElement>(null);

  const activeExam = activeSlug ? EXAM_BY_SLUG[activeSlug] ?? null : null;

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveSlug(getSlugFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamically update document title, meta tags, canonical URL, and JSON-LD
  useEffect(() => {
    if (activeExam) {
      applyExamSeo(activeExam);
    } else {
      applyHomeSeo(EXAMS_2027);
    }
  }, [activeExam]);

  const navigateToExam = useCallback((slug: string) => {
    if (!EXAM_BY_SLUG[slug]) return;
    const nextUrl = `?exam=${encodeURIComponent(slug)}`;
    window.history.pushState({ exam: slug }, '', nextUrl);
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHome = useCallback((category?: ExamCategoryKey | 'all') => {
    const cleanUrl = window.location.pathname || '/';
    window.history.pushState({}, '', cleanUrl);
    setActiveSlug(null);
    if (category) {
      setSelectedCategory(category);
      setSelectedMonth('all');
      window.setTimeout(() => {
        document.getElementById('exam-explorer')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const focusSearch = useCallback(() => {
    if (activeExam) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => detailSearchRef.current?.focus(), 180);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => heroSearchRef.current?.focus(), 180);
    }
  }, [activeExam]);

  const jumpToToolkit = useCallback(() => {
    document.getElementById('student-toolkit')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const filteredExams = useMemo(() => {
    return EXAMS_2027.filter((exam) => {
      const catMatch = selectedCategory === 'all' || exam.category === selectedCategory;
      const monthMatch = selectedMonth === 'all' || exam.months.includes(selectedMonth);
      return catMatch && monthMatch;
    });
  }, [selectedCategory, selectedMonth]);

  const chronologicallySortedExams = useMemo(() => {
    return [...EXAMS_2027].sort((a, b) =>
      a.primaryExamStartISO.localeCompare(b.primaryExamStartISO)
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        onNavigateHome={navigateHome}
        onFocusSearch={focusSearch}
        onJumpToToolkit={jumpToToolkit}
      />

      <main className="flex-1">
        {activeExam ? (
          <ExamDetailView
            exam={activeExam}
            allExams={EXAMS_2027}
            onSelectExam={navigateToExam}
            onBackHome={() => navigateHome()}
            searchInputRef={detailSearchRef}
          />
        ) : (
          <>
            {/* Editorial Hero with Prominent Instant Global Search */}
            <section className="bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
                <div className="max-w-3xl">
                  <p className="text-xs sm:text-sm font-semibold text-emerald-800">
                    2027 Indian National, Board &amp; West Bengal Exam Hub
                  </p>
                  <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                    Every 2027 exam date, checklist &amp; official portal in one place
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                    {SITE_TAGLINE}. Compare live schedules for JEE Main, NEET UG, CBSE, WBBSE
                    Madhyamik, WBCHSE HS, WBJEE, WBPSC, SSC, UPSC, CA Foundation, and CRPF.
                  </p>
                </div>

                {/* Prominent Global Search Bar */}
                <div className="mt-8 max-w-3xl">
                  <GlobalSearch
                    exams={EXAMS_2027}
                    onSelectExam={navigateToExam}
                    inputRef={heroSearchRef}
                    variant="hero"
                  />
                  <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500">
                    <span className="font-medium text-slate-600">Quick jump:</span>
                    {TRENDING_SEARCHES.slice(0, 5).map((item) => (
                      <a
                        key={item.slug}
                        href={`?exam=${encodeURIComponent(item.slug)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToExam(item.slug);
                        }}
                        className="text-slate-700 hover:text-emerald-800 hover:underline underline-offset-4 transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Clean 4-Column Operational Summary Strip */}
                <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl overflow-hidden bg-slate-50/70 divide-y divide-slate-200 lg:divide-y-0 lg:divide-x">
                  <div className="p-4 sm:p-5">
                    <dt className="text-xs font-medium text-slate-500">Tracked 2027 Exams</dt>
                    <dd className="mt-1 font-mono-data text-lg sm:text-xl font-semibold text-slate-900">
                      12 Major Guides
                    </dd>
                  </div>
                  <div className="p-4 sm:p-5">
                    <dt className="text-xs font-medium text-slate-500">Next Major Milestone</dt>
                    <dd className="mt-1 font-mono-data text-lg sm:text-xl font-semibold text-emerald-800">
                      JEE Jan 20, 2027
                    </dd>
                  </div>
                  <div className="p-4 sm:p-5">
                    <dt className="text-xs font-medium text-slate-500">West Bengal Coverage</dt>
                    <dd className="mt-1 font-mono-data text-base sm:text-lg font-semibold text-slate-900">
                      WBBSE · HS · WBJEE · WBPSC
                    </dd>
                  </div>
                  <div className="p-4 sm:p-5">
                    <dt className="text-xs font-medium text-slate-500">Official Verification</dt>
                    <dd className="mt-1 font-mono-data text-base sm:text-lg font-semibold text-slate-900">
                      Direct .gov.in / .nic.in
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Hidden Home Ad Slot (Ready for future AdSense enablement) */}
            <div
              id="ad-slot-home-top"
              data-ad-slot="home-top"
              className="hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6"
              aria-hidden="true"
            />

            {/* Interactive 2027 Exam Explorer & Live Timeline */}
            <section
              id="exam-explorer"
              aria-labelledby="explorer-heading"
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
            >
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <h2
                    id="explorer-heading"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
                  >
                    2027 Exam Explorer &amp; Live Timeline
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                    Filter by exam category or 2027 schedule month to check live countdowns and open complete checklists.
                  </p>
                </div>
                <p className="text-sm font-mono-data text-slate-600 shrink-0">
                  Showing {filteredExams.length} of {EXAMS_2027.length} exams
                </p>
              </div>

              {/* Smart Filter Controls */}
              <div className="mt-6 space-y-4">
                <div
                  role="tablist"
                  aria-label="Filter exams by category"
                  className="flex flex-wrap gap-2"
                >
                  {CATEGORY_OPTIONS.map((option) => {
                    const active = selectedCategory === option.key;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(option.key)}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-slate-900 text-white'
                            : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400 hover:text-slate-900'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Month:</span>
                  </span>
                  <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                    {MONTH_OPTIONS.map((option) => {
                      const active = selectedMonth === option.key;
                      return (
                        <button
                          key={option.key}
                          type="button"
                          onClick={() => setSelectedMonth(option.key)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                  {(selectedCategory !== 'all' || selectedMonth !== 'all') && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('all');
                        setSelectedMonth('all');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      <span>Reset Filters</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Cards Grid */}
              {filteredExams.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredExams.map((exam) => (
                    <ExamCard key={exam.slug} exam={exam} onSelectExam={navigateToExam} />
                  ))}
                </div>
              ) : (
                <div className="mt-8 bg-white border border-slate-200 rounded-xl p-10 text-center">
                  <p className="font-display text-lg font-bold text-slate-900">
                    No exams match this category and month combination
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Reset filters to browse all 12 national, board, and West Bengal 2027 exams.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedMonth('all');
                    }}
                    className="mt-5 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
                  >
                    Show All 12 Exams
                  </button>
                </div>
              )}
            </section>

            {/* Quick Chronological Master Calendar Table */}
            <section
              aria-labelledby="master-calendar-heading"
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6"
            >
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 sm:px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-slate-50/70">
                  <div>
                    <h2
                      id="master-calendar-heading"
                      className="font-display text-xl sm:text-2xl font-bold text-slate-900"
                    >
                      2027 Chronological Master Calendar
                    </h2>
                    <p className="text-sm text-slate-600 mt-0.5">
                      At-a-glance comparison of key dates and live countdown status across India &amp; West Bengal.
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                        <th scope="col" className="py-3 px-5 sm:px-6">
                          Exam
                        </th>
                        <th scope="col" className="py-3 px-5 sm:px-6 hidden md:table-cell">
                          Category · Region
                        </th>
                        <th scope="col" className="py-3 px-5 sm:px-6 whitespace-nowrap">
                          Key 2027 Date
                        </th>
                        <th scope="col" className="py-3 px-5 sm:px-6 whitespace-nowrap">
                          Status
                        </th>
                        <th scope="col" className="py-3 px-5 sm:px-6 text-right whitespace-nowrap">
                          Guide
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {chronologicallySortedExams.map((exam) => {
                        const status = getExamStatus(exam);
                        return (
                          <tr key={exam.slug} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-3.5 px-5 sm:px-6 font-semibold text-slate-900">
                              <a
                                href={`?exam=${encodeURIComponent(exam.slug)}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigateToExam(exam.slug);
                                }}
                                className="hover:text-emerald-800 hover:underline underline-offset-4"
                              >
                                {exam.title}
                              </a>
                            </td>
                            <td className="py-3.5 px-5 sm:px-6 text-slate-600 hidden md:table-cell whitespace-nowrap">
                              {exam.categoryLabel} · {exam.regionLabel}
                            </td>
                            <td className="py-3.5 px-5 sm:px-6 font-mono-data text-slate-800 whitespace-nowrap">
                              {exam.keyDateShort}
                            </td>
                            <td className="py-3.5 px-5 sm:px-6 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold ${getStatusBadgeClasses(
                                  status.tone
                                )}`}
                              >
                                {status.label}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 sm:px-6 text-right whitespace-nowrap">
                              <a
                                href={`?exam=${encodeURIComponent(exam.slug)}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigateToExam(exam.slug);
                                }}
                                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-800 hover:text-emerald-950"
                              >
                                <span>Open</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer
        exams={EXAMS_2027}
        onSelectExam={navigateToExam}
        onOpenLegal={(key) => setLegalModal(key)}
      />

      <LegalModal modalKey={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
