import { useRef, useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ArrowRight, ExternalLink, Maximize2, X } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import MediaLightbox, {
  type MediaLightboxItem,
} from '@/components/MediaLightbox';

// All 20 certificate images bundled as optimized WebP
import certPacktLlmApps from '../../images/optimized/certificates/packt-llm-apps.webp';
import certPacktPromptEng from '../../images/optimized/certificates/packt-prompt-eng.webp';
import certPacktAiFoundations from '../../images/optimized/certificates/packt-ai-foundations.webp';
import certDataCampPython from '../../images/optimized/certificates/datacamp-python-dev.webp';
import certAmdAiAgents from '../../images/optimized/certificates/amd-ai-agents.webp';
import certAmdAiOnAmd from '../../images/optimized/certificates/amd-ai-on-amd.webp';
import certPacktLinuxAdmin from '../../images/optimized/certificates/packt-linux-admin.webp';
import certPacktItTools from '../../images/optimized/certificates/packt-it-tools.webp';
import certIbmCloud from '../../images/optimized/certificates/ibm-cloud-computing.webp';
import certGfgJava from '../../images/optimized/certificates/gfg-java-backend.webp';
import certIbmDevops from '../../images/optimized/certificates/ibm-devops.webp';
import certMetaJs from '../../images/optimized/certificates/meta-javascript.webp';
import certSupervised from '../../images/optimized/certificates/coursera-supervised-ml.webp';
import certKali from '../../images/optimized/certificates/kali-linux.webp';
import certUdemyLinux from '../../images/optimized/certificates/udemy-mastering-linux.webp';
import certGenAI from '../../images/optimized/certificates/coursera-genai.webp';
import certFrontend from '../../images/optimized/certificates/coursera-frontend.webp';
import certUdemySubnet from '../../images/optimized/certificates/udemy-ip-subnetting.webp';
import certAppian from '../../images/optimized/certificates/appian-aiml.webp';
import certIlove from '../../images/optimized/certificates/ilovehackathon.webp';

type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  expires?: string;
  credentialId?: string;
  image: string;
  description?: string;
  verifyUrl?: string;
};

// Single unified list of all 20 certificates (newest first)
const certifications: Certification[] = [
  {
    id: 'A9AGO13MEUCS',
    title: 'Building and Fine-Tuning LLM Applications',
    issuer: 'Packt (Coursera)',
    date: 'Dec 2026',
    credentialId: 'A9AGO13MEUCS',
    image: certPacktLlmApps,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/A9AGO13MEUCS',
  },
  {
    id: '0EDZ123IA4OZ',
    title: 'Advanced Prompt Engineering and Memory Management',
    issuer: 'Packt (Coursera)',
    date: 'Dec 2026',
    credentialId: '0EDZ123IA4OZ',
    image: certPacktPromptEng,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/0EDZ123IA4OZ',
  },
  {
    id: 'OT8KG9YS7O6E',
    title: 'Foundations of AI, LLMs, and Development Environments',
    issuer: 'Packt (Coursera)',
    date: 'Dec 2026',
    credentialId: 'OT8KG9YS7O6E',
    image: certPacktAiFoundations,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/OT8KG9YS7O6E',
  },
  {
    id: 'PDEVA0015908528518',
    title: 'Python Developer Associate',
    issuer: 'DataCamp',
    date: 'Dec 2026',
    expires: 'Dec 2028',
    credentialId: 'PDEVA0015908528518',
    image: certDataCampPython,
    verifyUrl: 'https://www.datacamp.com/certificate/PDEVA0015908528518',
  },
  {
    id: 'amd-ai-agents',
    title: 'Introduction to AI Agents',
    issuer: 'AMD AI Academy',
    date: 'Jun 2026',
    image: certAmdAiAgents,
    verifyUrl: 'https://academy.amd.com/certs/31042/310CE0F156084AFFBFAD7EC4A111C30A166324.pdf',
  },
  {
    id: 'amd-ai-on-amd',
    title: 'AI on AMD',
    issuer: 'AMD AI Academy',
    date: 'Jun 2026',
    image: certAmdAiOnAmd,
    verifyUrl: 'https://academy.amd.com/certs/31042/310CE0F156084AFFBFAD7EC4A111C30A166320.pdf',
  },
  {
    id: 'AK5LAAJN9DA8',
    title: 'Advanced Linux Administration and Shell Scripting',
    issuer: 'Packt (Coursera)',
    date: 'Apr 2026',
    credentialId: 'AK5LAAJN9DA8',
    image: certPacktLinuxAdmin,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/AK5LAAJN9DA8',
  },
  {
    id: 'YJ0EQOBXWSX9',
    title: 'Advanced IT Tools, Career Prep, and System Management',
    issuer: 'Packt (Coursera)',
    date: 'Mar 2026',
    credentialId: 'YJ0EQOBXWSX9',
    image: certPacktItTools,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/YJ0EQOBXWSX9',
  },
  {
    id: 'BZPCO6P0PHYH',
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM (Coursera)',
    date: 'Jan 2026',
    credentialId: 'BZPCO6P0PHYH',
    image: certIbmCloud,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/BZPCO6P0PHYH',
  },
  {
    id: 'gfg-java-backend',
    title: 'Java Backend Development Bootcamp',
    issuer: 'GeeksforGeeks',
    date: 'Dec 2025',
    image: certGfgJava,
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/6fa2e2bb6e4bdfaef853ec66d0f77322.pdf',
  },
  {
    id: 'QOKF2DX60OXI',
    title: 'Introduction to DevOps',
    issuer: 'IBM (Coursera)',
    date: 'Oct 2025',
    credentialId: 'QOKF2DX60OXI',
    image: certIbmDevops,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/QOKF2DX60OXI',
  },
  {
    id: 'ZVZC6UIUK26D',
    title: 'Programming with JavaScript',
    issuer: 'Meta (Coursera)',
    date: 'Jul 2025',
    credentialId: 'ZVZC6UIUK26D',
    image: certMetaJs,
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/ZVZC6UIUK26D',
  },
  {
    id: '0TJJCYCMJH7S',
    title: 'Supervised Machine Learning',
    issuer: 'DeepLearning.AI (Coursera)',
    date: 'Jun 2025',
    credentialId: '0TJJCYCMJH7S',
    image: certSupervised,
    description: 'Regression & classification specialization with Stanford Online',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/0TJJCYCMJH7S',
  },
  {
    id: 'UC-9ed7f1c3',
    title: 'Kali Linux for Ethical Hackers',
    issuer: 'Udemy',
    date: 'May 2025',
    credentialId: 'UC-9ed7f1c3-9e1a-47ad-9473-f19a676232f7',
    image: certKali,
    description: 'Cybersecurity and penetration testing fundamentals with Kali Linux',
    verifyUrl: 'https://ude.my/UC-9ed7f1c3-9e1a-47ad-9473-f19a676232f7',
  },
  {
    id: 'UC-655dd4a9',
    title: 'Mastering Linux: The Complete Guide to Becoming a Linux Pro',
    issuer: 'Udemy',
    date: 'May 2025',
    credentialId: 'UC-655dd4a9-6cce-4d03-ac08-5c3e3d31c809',
    image: certUdemyLinux,
    verifyUrl: 'https://www.udemy.com/certificate/UC-655dd4a9-6cce-4d03-ac08-5c3e3d31c809/',
  },
  {
    id: '0Z17GJZHYDG5',
    title: 'Generative AI for Software Development',
    issuer: 'DeepLearning.AI (Coursera)',
    date: 'Feb 2025',
    credentialId: '0Z17GJZHYDG5',
    image: certGenAI,
    description: 'Comprehensive course on generative AI workflows and applications',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/0Z17GJZHYDG5',
  },
  {
    id: 'U64HS3DZP1UC',
    title: 'Introduction to Front-End Development',
    issuer: 'Meta (Coursera)',
    date: 'Jan 2025',
    credentialId: 'U64HS3DZP1UC',
    image: certFrontend,
    description: 'Meta Front-End Development Professional Certificate program',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/U64HS3DZP1UC',
  },
  {
    id: 'UC-95328567',
    title: 'IP Addressing and Subnetting - Zero to Hero',
    issuer: 'Udemy',
    date: 'Jan 2025',
    credentialId: 'UC-95328567-6e3f-4880-b63f-a48b510e0496',
    image: certUdemySubnet,
    verifyUrl: 'https://www.udemy.com/certificate/UC-95328567-6e3f-4880-b63f-a48b510e0496/',
  },
  {
    id: 'appian-shaastra-2025',
    title: 'Appian AI Application Challenge',
    issuer: 'IIT Madras · Shaastra',
    date: 'Jan 2025',
    image: certAppian,
    description: 'Finalist certification from the Shaastra 2025 hackathon',
  },
  {
    id: 'ilovehackathon-web3-2024',
    title: 'ilovehackathon Web3 & Blockchain',
    issuer: 'ilovehackathon',
    date: 'Dec 2024',
    image: certIlove,
    description: 'Winner certification in the Web3 & Blockchain hackathon',
  },
];

const lightboxItems: MediaLightboxItem[] = certifications.map((cert) => {
  const parts = [`${cert.issuer} · ${cert.date}`];
  if (cert.expires) parts.push(`Exp. ${cert.expires}`);
  if (cert.credentialId) parts.push(`ID: ${cert.credentialId}`);
  return {
    src: cert.image,
    alt: `${cert.title} certificate from ${cert.issuer}`,
    title: cert.title,
    meta: parts.join(' · '),
    description: cert.description,
    verifyUrl: cert.verifyUrl,
  };
});

const Certifications = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const railRef = useRef<HTMLDivElement | null>(null);

  const desktopRowCerts = certifications.slice(0, 4);
  const progressPct = ((activeSlide + 1) / certifications.length) * 100;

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

  const openCertFromModal = (idx: number) => {
    setIsModalOpen(false);
    setSelectedIndex(idx);
  };

  const renderCard = (cert: Certification, index: number, compact = false) => (
    <div className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141a25] text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-coral/45 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.75)]">
      <button
        type="button"
        onClick={() => setSelectedIndex(index)}
        aria-label={`View ${cert.title} certificate`}
        className="relative w-full overflow-hidden bg-[#0e131b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-coral"
      >
        <div className={compact ? 'aspect-[16/10]' : 'aspect-[4/3]'}>
          <img
            src={cert.image}
            alt={cert.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </button>

      <div
        className={`flex shrink-0 items-center justify-between gap-2 border-t border-white/[0.06] ${
          compact ? 'px-3.5 py-2.5' : 'px-4 py-3'
        }`}
      >
        <button
          type="button"
          onClick={() => setSelectedIndex(index)}
          className="min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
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
        </button>

        {cert.verifyUrl ? (
          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Verify ${cert.title}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-coral/30 bg-coral/10 px-2 py-1 font-mono text-[10.5px] font-medium text-coral transition-colors hover:bg-coral hover:text-white"
          >
            <span>Verify</span>
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setSelectedIndex(index)}
            aria-label={`Open ${cert.title}`}
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] font-medium text-coral/90 transition-colors hover:text-coral"
          >
            <Maximize2 className="h-3 w-3" />
            <span>View</span>
          </button>
        )}
      </div>
    </div>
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
              {certifications.length} certificates across AI/ML, LLMs, Cloud,
              DevOps, Linux, and full-stack engineering.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="mt-5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-coral/35 bg-coral/10 px-4 py-2 font-mono text-xs font-medium text-coral transition-all duration-200 hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:mt-0"
          >
            <span>View all {certifications.length} certificates</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile: Single unified horizontal snap carousel for all 20 certificates */}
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

          {/* Clean horizontal progress bar for 20 slides */}
          <div className="mx-auto mt-4 h-1 w-32 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-coral transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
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

        {/* Unified All-20 Certificates Modal (single list, no separate categories) */}
        <DialogPrimitive.Root open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
            <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[101] flex max-h-[86vh] w-[94vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#11151e] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200">
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
                <div>
                  <DialogPrimitive.Title className="font-display text-lg font-bold text-white sm:text-xl">
                    All Certificates ({certifications.length})
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Description className="mt-0.5 text-xs text-muted-foreground">
                    Click any image to open full view, or click Verify to open
                    the issuer record.
                  </DialogPrimitive.Description>
                </div>

                <DialogPrimitive.Close
                  aria-label="Close certificates modal"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-foreground/80 transition-colors hover:border-coral/50 hover:bg-coral hover:text-white"
                >
                  <X className="h-4 w-4" />
                </DialogPrimitive.Close>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {certifications.map((cert, idx) => (
                    <div
                      key={cert.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#141a25] transition-all hover:border-coral/45"
                    >
                      <button
                        type="button"
                        onClick={() => openCertFromModal(idx)}
                        aria-label={`View ${cert.title} certificate`}
                        className="aspect-[16/10] w-full overflow-hidden bg-[#0e131b]"
                      >
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => openCertFromModal(idx)}
                          className="min-w-0 flex-1 text-left"
                        >
                          <p className="truncate font-display text-xs font-semibold text-foreground group-hover:text-white">
                            {cert.title}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                            {cert.issuer} · {cert.date}
                          </p>
                        </button>

                        {cert.verifyUrl ? (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Verify ${cert.title}`}
                            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-coral/30 bg-coral/10 px-2 py-1 font-mono text-[10.5px] font-medium text-coral transition-colors hover:bg-coral hover:text-white"
                          >
                            <span>Verify</span>
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openCertFromModal(idx)}
                            className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] font-medium text-coral/90 hover:text-coral"
                          >
                            <Maximize2 className="h-3 w-3" />
                            <span>View</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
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
