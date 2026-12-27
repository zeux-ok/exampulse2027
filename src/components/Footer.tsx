import { ExternalLink } from 'lucide-react';
import { CONTACT_EMAIL, SITE_NAME, SITE_TAGLINE, TOOLKIT_LINKS } from '../data/seoContent';
import { ExamEntry, LegalModalKey } from '../types/exam';

interface FooterProps {
  exams: ExamEntry[];
  onSelectExam: (slug: string) => void;
  onOpenLegal: (key: Exclude<LegalModalKey, null>) => void;
}

export function Footer({ exams, onSelectExam, onOpenLegal }: FooterProps) {
  const entranceExams = exams.filter((e) => e.category === 'entrance');
  const boardExams = exams.filter((e) => e.category === 'boards');
  const govtExams = exams.filter((e) => e.category === 'govt');

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      {/* Cross-Link Student Toolkit Bar */}
      <section
        id="student-toolkit"
        aria-labelledby="toolkit-bar-heading"
        className="border-b border-slate-200 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <h2
                id="toolkit-bar-heading"
                className="font-display text-xl sm:text-2xl font-bold text-slate-900"
              >
                Our Free Student &amp; Exam Toolkit
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Fast, browser-based companions built for Indian board, entrance, and government exam applicants.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.values(TOOLKIT_LINKS).map((tool) => (
              <a
                key={tool.name}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-4 sm:p-5 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-base text-slate-900 group-hover:text-emerald-800 transition-colors">
                      {tool.name}
                    </span>
                    <ExternalLink
                      className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {tool.shortDesc}
                  </p>
                </div>
                <span className="mt-3 text-xs font-semibold text-emerald-800">
                  Open Free Tool →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Hidden Footer Ad Slot (Ready for future AdSense enablement) */}
      <div
        id="ad-slot-footer"
        data-ad-slot="footer-banner"
        className="hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6"
        aria-hidden="true"
      />

      {/* Crawler-Friendly All 12 Exam Links Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="font-display text-xl font-bold text-slate-900 tracking-tight">
              {SITE_NAME}
            </span>
            <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-sm">
              {SITE_TAGLINE}. Always confirm final schedules, admit cards, and notifications directly on official .gov.in and .nic.in portals.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Editorial Desk:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono-data text-slate-700 hover:text-emerald-800 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="font-display font-bold text-slate-900 mb-3">
                Entrance Exams 2027
              </h3>
              <ul className="space-y-2.5">
                {entranceExams.map((exam) => (
                  <li key={exam.slug}>
                    <a
                      href={`?exam=${encodeURIComponent(exam.slug)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectExam(exam.slug);
                      }}
                      className="text-slate-600 hover:text-emerald-800 hover:underline underline-offset-4 transition-colors"
                    >
                      {exam.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-slate-900 mb-3">
                Central &amp; WB Boards
              </h3>
              <ul className="space-y-2.5">
                {boardExams.map((exam) => (
                  <li key={exam.slug}>
                    <a
                      href={`?exam=${encodeURIComponent(exam.slug)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectExam(exam.slug);
                      }}
                      className="text-slate-600 hover:text-emerald-800 hover:underline underline-offset-4 transition-colors"
                    >
                      {exam.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-slate-900 mb-3">
                Govt Jobs &amp; Careers
              </h3>
              <ul className="space-y-2.5">
                {govtExams.map((exam) => (
                  <li key={exam.slug}>
                    <a
                      href={`?exam=${encodeURIComponent(exam.slug)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectExam(exam.slug);
                      }}
                      className="text-slate-600 hover:text-emerald-800 hover:underline underline-offset-4 transition-colors"
                    >
                      {exam.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Links Bar */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <p>© 2027 {SITE_NAME}. Independent student reference hub.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('about')}
              className="hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer"
            >
              Disclaimer
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('contact')}
              className="hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
