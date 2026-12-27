import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { ExamCategoryKey } from '../types/exam';

interface HeaderProps {
  onNavigateHome: (category?: ExamCategoryKey | 'all') => void;
  onFocusSearch: () => void;
  onJumpToToolkit: () => void;
}

export function Header({ onNavigateHome, onFocusSearch, onJumpToToolkit }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (category?: ExamCategoryKey | 'all') => {
    setMobileOpen(false);
    onNavigateHome(category);
  };

  const handleToolkit = () => {
    setMobileOpen(false);
    onJumpToToolkit();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="./"
          onClick={(e) => {
            e.preventDefault();
            handleNav('all');
          }}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 rounded"
        >
          ExamPulse2027
        </a>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="./"
            onClick={(e) => {
              e.preventDefault();
              handleNav('all');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            All Exams
          </a>
          <a
            href="#exam-explorer"
            onClick={(e) => {
              e.preventDefault();
              handleNav('entrance');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Entrance
          </a>
          <a
            href="#exam-explorer"
            onClick={(e) => {
              e.preventDefault();
              handleNav('boards');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Boards
          </a>
          <a
            href="#exam-explorer"
            onClick={(e) => {
              e.preventDefault();
              handleNav('govt');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Govt Jobs
          </a>
          <a
            href="#student-toolkit"
            onClick={(e) => {
              e.preventDefault();
              handleToolkit();
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Toolkit
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onFocusSearch();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Find Exam</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleNav('all')}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            All 2027 Exams
          </button>
          <button
            type="button"
            onClick={() => handleNav('entrance')}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            National &amp; State Entrance
          </button>
          <button
            type="button"
            onClick={() => handleNav('boards')}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            Central &amp; West Bengal Boards
          </button>
          <button
            type="button"
            onClick={() => handleNav('govt')}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            Govt Jobs &amp; Recruitment
          </button>
          <button
            type="button"
            onClick={handleToolkit}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-emerald-800 hover:bg-emerald-50 cursor-pointer"
          >
            Free Student Toolkit
          </button>
        </nav>
      )}
    </header>
  );
}
