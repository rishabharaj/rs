import { useRef, useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import MediaLightbox, {
  type MediaLightboxItem,
} from '@/components/MediaLightbox';

// Optimized WebP certificates (originals preserved in images/certificates/)
import certSupervised from '../../images/optimized/certificates/coursera-supervised-ml.webp';
import certKali from '../../images/optimized/certificates/kali-linux.webp';
import certGenAI from '../../images/optimized/certificates/coursera-genai.webp';
import certFrontend from '../../images/optimized/certificates/coursera-frontend.webp';
import certAppian from '../../images/optimized/certificates/appian-aiml.webp';
import certIlove from '../../images/optimized/certificates/ilovehackathon.webp';

type Certification = {
  id: number;
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: string;
  verifyUrl?: string;
};

type CredentialItem = {
  id: string;
  title: string;
  issuer: string;
  badge: string;
  date: string;
  expires?: string;
  credentialId?: string;
  verifyUrl: string;
};

type ModalTab = 'all' | 'featured' | 'linkedin';

const certifications: Certification[] = [
  {
    id: 6,
    title: 'Supervised Machine Learning',
    issuer: 'DeepLearning.AI (Coursera)',
    date: 'Jun 2025',
    image: certSupervised,
    description: 'Regression & classification specialization with Stanford Online',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/0TJJCYCMJH7S',
  },
  {
    id: 4,
    title: 'Kali Linux for Ethical Hackers',
    issuer: 'Udemy',
    date: 'May 2025',
    image: certKali,
    description: 'Cybersecurity and penetration testing fundamentals with Kali Linux',
    verifyUrl: 'https://ude.my/UC-9ed7f1c3-9e1a-47ad-9473-f19a676232f7',
  },
  {
    id: 3,
    title: 'Generative AI for Software Development',
    issuer: 'DeepLearning.AI (Coursera)',
    date: 'Feb 2025',
    image: certGenAI,
    description: 'Comprehensive course on generative AI workflows and applications',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/0Z17GJZHYDG5',
  },
  {
    id: 1,
    title: 'Introduction to Front-End Development',
    issuer: 'Meta (Coursera)',
    date: 'Jan 2025',
    image: certFrontend,
    description: 'Meta Front-End Development Professional Certificate program',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/U64HS3DZP1UC',
  },
  {
    id: 2,
    title: 'Appian AI Application Challenge',
    issuer: 'IIT Madras · Shaastra',
    date: 'Jan 2025',
    image: certAppian,
    description: 'Finalist certification from the Shaastra 2025 hackathon',
  },
  {
    id: 5,
    title: 'ilovehackathon Web3 & Blockchain',
    issuer: 'ilovehackathon',
    date: 'Dec 2024',
    image: certIlove,
    description: 'Winner certification in the Web3 & Blockchain hackathon',
  },
];

// Additional verified certifications synced from LinkedIn (newest first)
const moreCredentials: CredentialItem[] = [
  {
    id: 'A9AGO13MEUCS',
    title: 'Building and Fine-Tuning LLM Applications',
    issuer: 'Packt (Coursera)',
    badge: 'PK',
    date: 'Dec 2026',
    credentialId: 'A9AGO13MEUCS',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/A9AGO13MEUCS',
  },
  {
    id: '0EDZ123IA4OZ',
    title: 'Advanced Prompt Engineering and Memory Management',
    issuer: 'Packt (Coursera)',
    badge: 'PK',
    date: 'Dec 2026',
    credentialId: '0EDZ123IA4OZ',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/0EDZ123IA4OZ',
  },
  {
    id: 'OT8KG9YS7O6E',
    title: 'Foundations of AI, LLMs, and Development Environments',
    issuer: 'Packt (Coursera)',
    badge: 'PK',
    date: 'Dec 2026',
    credentialId: 'OT8KG9YS7O6E',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/OT8KG9YS7O6E',
  },
  {
    id: 'PDEVA0015908528518',
    title: 'Python Developer Associate',
    issuer: 'DataCamp',
    badge: 'DC',
    date: 'Dec 2026',
    expires: 'Dec 2028',
    credentialId: 'PDEVA0015908528518',
    verifyUrl: 'https://www.datacamp.com/certificate/PDEVA0015908528518',
  },
  {
    id: 'amd-ai-agents',
    title: 'AI Agents',
    issuer: 'AMD',
    badge: 'AMD',
    date: 'Jun 2026',
    verifyUrl: 'https://academy.amd.com/certs/31042/310CE0F156084AFFBFAD7EC4A111C30A166324.pdf',
  },
  {
    id: 'amd-ai-on-amd',
    title: 'AI on AMD',
    issuer: 'AMD',
    badge: 'AMD',
    date: 'Jun 2026',
    verifyUrl: 'https://academy.amd.com/certs/31042/310CE0F156084AFFBFAD7EC4A111C30A166320.pdf',
  },
  {
    id: 'AK5LAAJN9DA8',
    title: 'Advanced Linux Administration and Shell Scripting',
    issuer: 'Packt (Coursera)',
    badge: 'PK',
    date: 'Apr 2026',
    credentialId: 'AK5LAAJN9DA8',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/AK5LAAJN9DA8',
  },
  {
    id: 'YJ0EQOBXWSX9',
    title: 'Advanced IT Tools, Career Prep, and System Management',
    issuer: 'Packt (Coursera)',
    badge: 'PK',
    date: 'Mar 2026',
    credentialId: 'YJ0EQOBXWSX9',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/YJ0EQOBXWSX9',
  },
  {
    id: 'BZPCO6P0PHYH',
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM (Coursera)',
    badge: 'IBM',
    date: 'Jan 2026',
    credentialId: 'BZPCO6P0PHYH',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/BZPCO6P0PHYH',
  },
  {
    id: 'gfg-java-backend',
    title: 'Java Backend Development Bootcamp',
    issuer: 'GeeksforGeeks',
    badge: 'GFG',
    date: 'Dec 2025',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/6fa2e2bb6e4bdfaef853ec66d0f77322.pdf',
  },
  {
    id: 'QOKF2DX60OXI',
    title: 'Introduction to DevOps',
    issuer: 'IBM (Coursera)',
    badge: 'IBM',
    date: 'Oct 2025',
    credentialId: 'QOKF2DX60OXI',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/QOKF2DX60OXI',
  },
  {
    id: 'ZVZC6UIUK26D',
    title: 'Programming with JavaScript',
    issuer: 'Meta (Coursera)',
    badge: 'M',
    date: 'Jul 2025',
    credentialId: 'ZVZC6UIUK26D',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/ZVZC6UIUK26D',
  },
  {
    id: 'UC-655dd4a9',
    title: 'Mastering Linux: The Complete Guide to Becoming a Linux Pro',
    issuer: 'Udemy',
    badge: 'U',
    date: 'May 2025',
    credentialId: 'UC-655dd4a9-6cce-4d03-ac08-5c3e3d31c809',
    verifyUrl: 'https://www.udemy.com/certificate/UC-655dd4a9-6cce-4d03-ac08-5c3e3d31c809/',
  },
  {
    id: 'UC-95328567',
    title: 'IP Addressing and Subnetting',
    issuer: 'Udemy',
    badge: 'U',
    date: 'Jan 2025',
    credentialId: 'UC-95328567-6e3f-4880-b63f-a48b510e0496',
    verifyUrl: 'https://ude.my/UC-95328567-6e3f-4880-b63f-a48b510e0496',
  },
];

const INITIAL_VISIBLE_MOBILE_CREDENTIALS = 4;

const lightboxItems: MediaLightboxItem[] = certifications.map((cert) => ({
  src: cert.image,
  alt: `${cert.title} certificate from ${cert.issuer}`,
  title: cert.title,
  meta: `${cert.issuer} · ${cert.date}`,
  description: cert.description,
  verifyUrl: cert.verifyUrl,
}));

const Certifications = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [showAllMobileCreds, setShowAllMobileCreds] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<ModalTab>('all');
  const railRef = useRef<HTMLDivElement | null>(null);

  const totalCount = certifications.length + moreCredentials.length;
  const desktopRowCerts = certifications.slice(0, 4);
  const visibleMobileCredentials = showAllMobileCreds
    ? moreCredentials
    : moreCredentials.slice(0, INITIAL_VISIBLE_MOBILE_CREDENTIALS);

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 14;
    const next = Math.round(rail.scrollLeft / step);
    const clamped = Math.max(0, Math.min(certifications.length - 1, next));
    if (clamped !== activeSlide) setActiveSlide(clamped);
  };

  const scrollToSlide = (idx: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.children[idx] as HTMLElement | undefined;
    if (!card) return;
    rail.scrollTo({
      left: card.offsetLeft - rail.offsetLeft - 20,
      behavior: 'smooth',
    });
    setActiveSlide(idx);
  };

  const openCertFromModal = (idx: number) => {
    setIsModalOpen(false);
    setSelectedIndex(idx);
  };

  const renderCard = (
    cert: Certification,
    index: number,
    compact = false
  ) => (
    <button
      type="button"
      onClick={() => setSelectedIndex(index)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141a25] text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-coral/45 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
    >
      <div
        className={`relative w-full overflow-hidden bg-[#0e131b] ${
          compact ? 'aspect-[16/10]' : 'aspect-[4/3]'
        }`}
      >
        <img
          src={cert.image}
          alt={cert.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div
        className={`flex shrink-0 items-center justify-between gap-2.5 border-t border-white/[0.06] ${
          compact ? 'px-3.5 py-2.5' : 'px-4 py-3.5'
        }`}
      >
        <div className="min-w-0">
          <h3
            className={`truncate font-display font-semibold text-foreground transition-colors group-hover:text-white ${
              compact ? 'text-[13px]' : 'text-sm'
            }`}
          >
            {cert.title}
          </h3>
          <p className="mt-0.5 truncate text-[11.5px] text-muted-foreground/80">
            {cert.issuer} · {cert.date}
          </p>
        </div>
        <Maximize2
          aria-hidden="true"
          className={`shrink-0 text-coral/90 transition-colors group-hover:text-coral ${
            compact ? 'h-3 w-3' : 'h-3.5 w-3.5'
          }`}
        />
      </div>
    </button>
  );

  const renderCredentialRow = (cred: CredentialItem) => (
    <a
      key={cred.id}
      href={cred.verifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-w-0 flex-col gap-2.5 rounded-xl border border-white/[0.07] bg-[#0e131b]/90 px-3.5 py-3 transition-all duration-200 hover:border-coral/40 hover:bg-[#161e2b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:flex-row sm:items-center sm:justify-between sm:gap-3"
    >
      <div className="flex min-w-0 items-start gap-3 sm:items-center">
        <div
          aria-hidden="true"
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-coral/25 bg-coral/10 font-mono text-[10.5px] font-semibold tracking-tight text-coral sm:mt-0"
        >
          {cred.badge}
        </div>
        <div className="min-w-0">
          <p className="line-clamp-2 font-display text-[13px] font-semibold leading-snug text-foreground transition-colors group-hover:text-white sm:text-sm">
            {cred.title}
          </p>
          <p className="mt-0.5 text-[11.5px] text-muted-foreground/80">
            {cred.issuer} · {cred.date}
            {cred.expires ? ` · Exp. ${cred.expires}` : ''}
          </p>
          {cred.credentialId && (
            <p className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground/55">
              ID: {cred.credentialId}
            </p>
          )}
        </div>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1 self-end font-mono text-[11px] font-medium text-coral/90 transition-colors group-hover:text-coral sm:self-center">
        <span>Verify</span>
        <ExternalLink className="h-3 w-3" />
      </span>
    </a>
  );

  return (
    <section
      id="certifications"
      className="overflow-x-clip border-t border-white/[0.06] bg-[#111620] py-16 sm:py-16 lg:py-[72px]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Header: centered on mobile, compact single-row with CTA on desktop */}
        <div className="mb-8 text-center sm:mb-7 sm:flex sm:items-end sm:justify-between sm:gap-6 sm:text-left">
          <div>
            <p className="mb-2 font-mono text-xs tracking-[0.08em] text-coral sm:text-[12.5px]">
              // 04. CREDENTIALS
            </p>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-[38px]">
              Certifications
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground/85 sm:mx-0">
              {totalCount} verified certifications across AI/ML, LLMs, Cloud,
              DevOps, Linux, and full-stack engineering.
            </p>
          </div>

          {/* Desktop "View all 20 credentials" modal trigger */}
          <button
            type="button"
            onClick={() => {
              setModalTab('all');
              setIsModalOpen(true);
            }}
            className="hidden shrink-0 items-center gap-1.5 rounded-full border border-coral/35 bg-coral/10 px-4 py-2 font-mono text-xs font-medium text-coral transition-all duration-200 hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:inline-flex"
          >
            <span>View all {totalCount} credentials</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile: Horizontal Snap Carousel (6 featured certs) */}
        <Reveal direction="up" y={16} className="sm:hidden">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted-foreground/80">
            <span className="tabular-nums">
              {activeSlide + 1} / {certifications.length}
            </span>
            <span>Swipe →</span>
          </div>

          <div
            ref={railRef}
            onScroll={handleRailScroll}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-pl-5 px-5 pb-1"
          >
            {certifications.map((cert, index) => (
              <div
                key={cert.id}
                className="w-[82vw] max-w-[300px] shrink-0 snap-start"
              >
                {renderCard(cert, index)}
              </div>
            ))}
          </div>

          <div
            className="mt-4 flex items-center justify-center gap-1.5"
            aria-label="Certificate slides"
          >
            {certifications.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                aria-label={`Show certificate ${idx + 1}: ${cert.title}`}
                aria-current={idx === activeSlide ? 'true' : undefined}
                onClick={() => scrollToSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeSlide
                    ? 'w-5 bg-coral'
                    : 'w-1.5 bg-white/20 hover:bg-white/35'
                }`}
              />
            ))}
          </div>
        </Reveal>

        {/* Mobile: Collapsible More Credentials list */}
        <Reveal direction="up" y={16} className="mt-8 sm:hidden">
          <div className="rounded-2xl border border-white/[0.08] bg-[#141a25]/80 p-4">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  More Licenses &amp; Certifications
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground/75">
                  Synced from LinkedIn · direct issuer verification links
                </p>
              </div>
              <span className="rounded-full border border-white/[0.10] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10.5px] text-foreground/80">
                {moreCredentials.length} credentials
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {visibleMobileCredentials.map(renderCredentialRow)}
            </div>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                aria-expanded={showAllMobileCreds}
                onClick={() => setShowAllMobileCreds((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-coral/35 bg-coral/10 px-4 py-2 font-mono text-xs font-medium text-coral transition-colors hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                {showAllMobileCreds ? (
                  <>
                    <span>Show fewer</span>
                    <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    <span>Show all {moreCredentials.length} credentials</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Tablet & Desktop: PC Option 4 Single-Row 4-Column Cert Strip */}
        <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {desktopRowCerts.map((cert, index) => (
            <Reveal
              key={cert.id}
              direction="up"
              y={14}
              delay={index * 45}
              className="h-full min-w-0"
            >
              {renderCard(cert, index, true)}
            </Reveal>
          ))}
        </div>

        {/* All 20 Credentials Modal (Desktop CTA) */}
        <DialogPrimitive.Root open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
            <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[101] flex max-h-[86vh] w-[94vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#11151e] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200">
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
                <div>
                  <DialogPrimitive.Title className="font-display text-lg font-bold text-white sm:text-xl">
                    All Certifications &amp; Licenses ({totalCount})
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Description className="mt-0.5 text-xs text-muted-foreground">
                    Featured certificate previews and verified LinkedIn
                    credentials.
                  </DialogPrimitive.Description>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    role="tablist"
                    aria-label="Filter credentials"
                    className="inline-flex gap-1 rounded-full border border-white/[0.09] bg-[#161c28] p-1"
                  >
                    {(
                      [
                        { value: 'all', label: `All ${totalCount}` },
                        {
                          value: 'featured',
                          label: `Previews ${certifications.length}`,
                        },
                        {
                          value: 'linkedin',
                          label: `LinkedIn ${moreCredentials.length}`,
                        },
                      ] as const
                    ).map((tab) => {
                      const active = modalTab === tab.value;
                      return (
                        <button
                          key={tab.value}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setModalTab(tab.value)}
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                            active
                              ? 'bg-coral text-white'
                              : 'text-muted-foreground hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <DialogPrimitive.Close
                    aria-label="Close credentials modal"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-foreground/80 transition-colors hover:border-coral/50 hover:bg-coral hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </DialogPrimitive.Close>
                </div>
              </div>

              <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-6">
                {(modalTab === 'all' || modalTab === 'featured') && (
                  <div>
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-coral">
                      Featured Previews ({certifications.length})
                    </p>
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                      {certifications.map((cert, idx) => (
                        <button
                          key={cert.id}
                          type="button"
                          onClick={() => openCertFromModal(idx)}
                          className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#141a25] text-left transition-all hover:border-coral/45"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#0e131b]">
                            <img
                              src={cert.image}
                              alt={cert.title}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="border-t border-white/[0.06] px-3 py-2.5">
                            <p className="truncate font-display text-xs font-semibold text-foreground">
                              {cert.title}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                              {cert.issuer} · {cert.date}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(modalTab === 'all' || modalTab === 'linkedin') && (
                  <div>
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-coral">
                      More Verified Credentials ({moreCredentials.length})
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                      {moreCredentials.map(renderCredentialRow)}
                    </div>
                  </div>
                )}
              </div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>

        <MediaLightbox
          items={lightboxItems}
          index={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onIndexChange={setSelectedIndex}
        />
      </div>
    </section>
  );
};

export default Certifications;
