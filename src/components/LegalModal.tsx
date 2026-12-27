import { X } from 'lucide-react';
import { useEffect } from 'react';
import { CONTACT_EMAIL, SITE_NAME } from '../data/seoContent';
import { LegalModalKey } from '../types/exam';

interface LegalModalProps {
  modalKey: LegalModalKey;
  onClose: () => void;
}

export function LegalModal({ modalKey, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!modalKey) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [modalKey, onClose]);

  if (!modalKey) return null;

  const contentMap: Record<Exclude<LegalModalKey, null>, { title: string; body: string[] }> = {
    about: {
      title: `About ${SITE_NAME}`,
      body: [
        `${SITE_NAME} is an independent Indian education reference portal focused on 2027 national entrance exams, Central and West Bengal board examinations (CBSE, WBBSE Madhyamik, WBCHSE HS), and major recruitment cycles (WBPSC, SSC, UPSC, ICAI CA Foundation, and CRPF).`,
        'Our mission is to organize scattered official exam dates, photo/signature pixel and KB specifications, interactive document checklists, and verified .gov.in / .nic.in portal links into one fast, distraction-free student hub.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      body: [
        `${SITE_NAME} operates as a client-side static web application and does not require account registration, passwords, or personal identity uploads.`,
        'Your interactive document checklist selections are stored strictly inside your own browser using localStorage and are never transmitted to any external server. Standard third-party analytics or advertising services, if enabled in the future, will follow applicable consent guidelines.',
      ],
    },
    disclaimer: {
      title: 'Official Verification Disclaimer',
      body: [
        `${SITE_NAME} is not affiliated with NTA, CBSE, WBBSE, WBCHSE, WBJEEB, WBPSC, SSC, UPSC, ICAI, CRPF, or any government ministry or examination authority.`,
        'Examination dates, revised routines, shift timings, eligibility cutoffs, and photo/signature specifications are compiled for student convenience. Because authorities may revise schedules or issue corrigenda at any time, candidates must always verify final notices directly on the respective official .gov.in, .nic.in, or official board portal before submitting applications or travelling to an exam centre.',
      ],
    },
    contact: {
      title: 'Contact Us',
      body: [
        `For schedule corrections, broken official link reports, or general portal inquiries regarding ${SITE_NAME}, reach out to our editorial desk at ${CONTACT_EMAIL}.`,
        'When reporting a revised board routine or recruitment notice update, please include a link to the official notification PDF so our team can verify and update the guide promptly.',
      ],
    },
  };

  const active = contentMap[modalKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 id="legal-modal-title" className="font-display text-xl font-bold text-slate-900">
            {active.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
          {active.body.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}
          {modalKey === 'contact' && (
            <p className="pt-2">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono-data font-semibold text-emerald-800 hover:underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          )}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
