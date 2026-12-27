import { ArrowUpRight, Calendar, CornerDownLeft, Search, TrendingUp, X } from 'lucide-react';
import { KeyboardEvent, RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { TRENDING_SEARCHES } from '../data/seoContent';
import { ExamEntry } from '../types/exam';
import { getExamStatus, getStatusBadgeClasses, searchExams } from '../utils/examStatus';

interface GlobalSearchProps {
  exams: ExamEntry[];
  onSelectExam: (slug: string) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  variant?: 'hero' | 'compact';
  placeholder?: string;
}

export function GlobalSearch({
  exams,
  onSelectExam,
  inputRef: externalRef,
  variant = 'hero',
  placeholder = 'Search JEE, NEET, Madhyamik, WBCHSE, WBJEE, CBSE Class 10/12, Kolkata, SSC, UPSC…',
}: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const internalRef = useRef<HTMLInputElement>(null);
  const resolvedInputRef = externalRef ?? internalRef;

  const results = useMemo(() => searchExams(exams, query), [exams, query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setActiveIndex(results.length > 0 ? 0 : -1);
  }, [query, results.length]);

  const handleSelect = (slug: string) => {
    setIsOpen(false);
    setActiveIndex(-1);
    setQuery('');
    onSelectExam(slug);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      resolvedInputRef.current?.blur();
      return;
    }

    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }

    if (query.trim().length > 0 && results.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % results.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (event.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
        event.preventDefault();
        handleSelect(results[activeIndex].slug);
      }
    } else if (query.trim().length === 0 && event.key === 'Enter' && TRENDING_SEARCHES.length > 0) {
      // Allow Enter on highlighted trending chip if navigated
      if (activeIndex >= 0 && TRENDING_SEARCHES[activeIndex]) {
        event.preventDefault();
        handleSelect(TRENDING_SEARCHES[activeIndex].slug);
      }
    }
  };

  const isCompact = variant === 'compact';

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className={`relative flex items-center bg-white border transition-all rounded-xl ${
          isOpen
            ? 'border-slate-900 ring-4 ring-slate-900/5 shadow-lg'
            : 'border-slate-300 shadow-sm hover:border-slate-400'
        }`}
      >
        <Search
          className={`shrink-0 text-slate-400 ${isCompact ? 'w-4 h-4 ml-3.5' : 'w-5 h-5 ml-4'}`}
          aria-hidden="true"
        />
        <input
          ref={resolvedInputRef}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          aria-controls="exam-search-dropdown"
          aria-label="Search 2027 exams by name, code, month, board, or keyword"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          className={`w-full bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none ${
            isCompact ? 'py-2.5 px-3 text-sm' : 'py-4 px-3.5 text-sm sm:text-base font-medium'
          }`}
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIndex(-1);
              resolvedInputRef.current?.focus();
            }}
            aria-label="Clear search query"
            className="mr-2.5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <kbd
            aria-hidden="true"
            className={`hidden sm:inline-flex items-center px-2 py-1 mr-3 text-xs font-mono-data text-slate-400 bg-slate-100 border border-slate-200 rounded-md shrink-0 ${
              isCompact ? 'text-[11px]' : ''
            }`}
          >
            ↑↓ Enter
          </kbd>
        )}
      </div>

      {isOpen && (
        <div
          id="exam-search-dropdown"
          role="listbox"
          className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 overflow-hidden max-h-[72vh] overflow-y-auto"
        >
          {query.trim().length === 0 ? (
            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
                <TrendingUp className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                <span>Trending 2027 Searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {TRENDING_SEARCHES.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => handleSelect(item.slug)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 hover:bg-slate-900 hover:text-white border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                Try searching by code (<span className="font-mono-data text-slate-700">WBBSE</span>,{' '}
                <span className="font-mono-data text-slate-700">HS</span>,{' '}
                <span className="font-mono-data text-slate-700">CA</span>), region (
                <span className="text-slate-700 font-medium">West Bengal</span>,{' '}
                <span className="text-slate-700 font-medium">Kolkata</span>), class (
                <span className="text-slate-700 font-medium">class 10</span>), or month (
                <span className="text-slate-700 font-medium">March</span>,{' '}
                <span className="text-slate-700 font-medium">May</span>).
              </p>
            </div>
          ) : results.length > 0 ? (
            <div>
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <span>
                  {results.length} matching {results.length === 1 ? 'exam' : 'exams'} for “{query.trim()}”
                </span>
                <span className="hidden sm:inline">Use ↑ ↓ to navigate · Esc to close</span>
              </div>
              <ul className="divide-y divide-slate-100">
                {results.map((exam, idx) => {
                  const status = getExamStatus(exam);
                  const isActive = idx === activeIndex;
                  return (
                    <li key={exam.slug} role="option" aria-selected={isActive}>
                      <a
                        href={`?exam=${encodeURIComponent(exam.slug)}`}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelect(exam.slug);
                        }}
                        className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 py-3.5 transition-colors ${
                          isActive ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="font-display font-semibold text-sm sm:text-base text-slate-900">
                              {exam.title}
                            </span>
                            <span className="text-xs font-medium text-slate-500">
                              · {exam.categoryLabel}
                            </span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                            <span className="inline-flex items-center gap-1 font-mono-data">
                              <Calendar className="w-3 h-3 text-slate-400" aria-hidden="true" />
                              {exam.keyDateShort}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span>{exam.regionLabel}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ${getStatusBadgeClasses(
                              status.tone
                            )}`}
                          >
                            {status.label}
                          </span>
                          <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-slate-400 whitespace-nowrap">
                            <span>Open Guide</span>
                            <CornerDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="font-display text-base font-semibold text-slate-900">
                No matching 2027 exam found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                We couldn&apos;t find any exam matching “{query.trim()}”. Try one of these quick searches:
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {['JEE', 'WBBSE', 'CBSE Class 12', 'WBJEE', 'SSC', 'UPSC'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setQuery(chip);
                      resolvedInputRef.current?.focus();
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    resolvedInputRef.current?.focus();
                  }}
                  className="px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
