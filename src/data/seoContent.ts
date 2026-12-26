import { ExamEntry, TrendingSearchItem } from '../types/exam';

export const BASE_SITE_URL = 'https://exampulse2027.examphotokit.workers.dev/';
export const SITE_NAME = 'ExamPulse2027';
export const SITE_TAGLINE =
  '2027 Indian & West Bengal Exam Dates, Syllabus, Requirements & Official Portals';
export const CONTACT_EMAIL = 'support@exampulse2027.in';

export const DEFAULT_SEO = {
  title: 'ExamPulse2027 – 2027 Indian & West Bengal Exam Dates & Portals',
  description:
    'Track verified 2027 Indian national, CBSE, WBBSE Madhyamik, WBCHSE HS, WBJEE, WBPSC, SSC, and UPSC exam dates, document checklists, photo specs, and official portals.',
};

export const TOOLKIT_LINKS = {
  photoKit: {
    name: 'ExamPhotoKit',
    url: 'https://studentexamkit.examphotokit.workers.dev/',
    cta: 'Resize Photo & Signature to Exact Portal Specs',
    shortDesc: 'Compress and resize passport photos, signatures, and thumbprints to NTA, WBJEE, SSC & UPSC KB limits.',
  },
  ageKit: {
    name: 'ExamAge2027Kit',
    url: 'https://examage2027kit.examphotokit.workers.dev/',
    cta: 'Check Exact 2027 Age & Category Relaxation',
    shortDesc: 'Verify cutoff-date age eligibility and OBC/SC/ST/PwBD relaxation for 2027 recruitment and entrance exams.',
  },
  campusKit: {
    name: 'CampusToolKit',
    url: 'https://campustoolkit.examphotokit.workers.dev/',
    cta: 'Calculate Percentage / SGPA / Attendance',
    shortDesc: 'Convert CBSE, WBBSE, WBCHSE grades, college SGPA/CGPA, and track 75% attendance eligibility.',
  },
  docDraftKit: {
    name: 'DocDraftKit',
    url: 'https://docdraftkit.examphotokit.workers.dev/',
    cta: 'Draft Application Letters & Declarations',
    shortDesc: 'Generate clean self-declarations, leave notes, and formal academic letters in seconds.',
  },
} as const;

export const TRENDING_SEARCHES: TrendingSearchItem[] = [
  { label: 'JEE Main Jan 2027', query: 'JEE Main 2027', slug: 'jee-main-2027' },
  { label: 'WBBSE Madhyamik 2027', query: 'WBBSE Madhyamik', slug: 'wbbse-madhyamik-2027' },
  { label: 'CBSE Class 12', query: 'CBSE Class 12', slug: 'cbse-class-12-2027' },
  { label: 'WBJEE 2027', query: 'WBJEE 2027', slug: 'wbjee-2027' },
  { label: 'CA Foundation May 2027', query: 'CA Foundation May 2027', slug: 'ca-foundation-crpf-2027' },
  { label: 'WBPSC 2027', query: 'WBPSC 2027', slug: 'wbpsc-2027' },
];

export function getExamCanonicalUrl(slug: string | null): string {
  if (!slug) {
    return BASE_SITE_URL;
  }
  return `${BASE_SITE_URL}?exam=${encodeURIComponent(slug)}`;
}

function upsertMetaTag(
  selector: string,
  attributes: Record<string, string>,
  content: string
): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => {
      el?.setAttribute(key, value);
    });
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function replaceJsonLdScripts(schemas: object[]): void {
  const existing = document.head.querySelectorAll('script[data-seo-jsonld="true"]');
  existing.forEach((node) => node.remove());

  schemas.forEach((schema) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-jsonld', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
}

export function applyHomeSeo(exams: ExamEntry[]): void {
  const canonicalUrl = BASE_SITE_URL;
  document.title = DEFAULT_SEO.title;

  upsertMetaTag('meta[name="description"]', { name: 'description' }, DEFAULT_SEO.description);
  upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, DEFAULT_SEO.title);
  upsertMetaTag(
    'meta[property="og:description"]',
    { property: 'og:description' },
    DEFAULT_SEO.description
  );
  upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, DEFAULT_SEO.title);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    { name: 'twitter:description' },
    DEFAULT_SEO.description
  );
  upsertCanonicalLink(canonicalUrl);

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: BASE_SITE_URL,
    description: DEFAULT_SEO.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${BASE_SITE_URL}?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '2027 Indian National, Board & West Bengal Exam Directory',
    itemListElement: exams.map((exam, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: exam.title,
      url: getExamCanonicalUrl(exam.slug),
    })),
  };

  replaceJsonLdScripts([webSiteSchema, itemListSchema]);
}

export function applyExamSeo(exam: ExamEntry): void {
  const canonicalUrl = getExamCanonicalUrl(exam.slug);
  document.title = exam.seoTitle;

  upsertMetaTag('meta[name="description"]', { name: 'description' }, exam.seoDescription);
  upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, exam.seoTitle);
  upsertMetaTag(
    'meta[property="og:description"]',
    { property: 'og:description' },
    exam.seoDescription
  );
  upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, exam.seoTitle);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    { name: 'twitter:description' },
    exam.seoDescription
  );
  upsertCanonicalLink(canonicalUrl);

  const eventSchema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: exam.title,
    startDate: exam.primaryExamStartISO,
    endDate: exam.primaryExamEndISO,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    description: exam.seoDescription,
    url: canonicalUrl,
    location: {
      '@type': 'Country',
      name: exam.regionLabel.includes('West Bengal') ? 'West Bengal, India' : 'India',
    },
    organizer: {
      '@type': 'Organization',
      name: exam.conductingBody,
      url: exam.officialPortals[0]?.url ?? BASE_SITE_URL,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: exam.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_NAME,
        item: BASE_SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: exam.title,
        item: canonicalUrl,
      },
    ],
  };

  replaceJsonLdScripts([eventSchema, faqSchema, breadcrumbSchema]);
}
