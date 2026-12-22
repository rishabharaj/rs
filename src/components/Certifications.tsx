import { useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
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

const certifications: Certification[] = [
  {
    id: 6,
    title: 'Supervised Machine Learning',
    issuer: 'DeepLearning.AI (Coursera)',
    date: 'Jun 2025',
    image: certSupervised,
    description: 'Regression & classification specialization with Stanford Online',
  },
  {
    id: 4,
    title: 'Kali Linux Tools',
    issuer: 'Udemy',
    date: 'May 2025',
    image: certKali,
    description: 'Cybersecurity and penetration testing fundamentals with Kali Linux',
  },
  {
    id: 3,
    title: 'Generative AI for Everyone',
    issuer: 'DeepLearning.AI (Coursera)',
    date: 'Feb 2025',
    image: certGenAI,
    description: 'Comprehensive course on generative AI workflows and applications',
  },
  {
    id: 1,
    title: 'Introduction to Front-End Development',
    issuer: 'Meta (Coursera)',
    date: 'Jan 2025',
    image: certFrontend,
    description: 'Meta Front-End Development Professional Certificate program',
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
  const railRef = useRef<HTMLDivElement | null>(null);

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 14; // card width + gap-3.5 (14px)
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

  const renderCard = (cert: Certification, index: number, extraClass = '') => (
    <button
      type="button"
      onClick={() => setSelectedIndex(index)}
      className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141a25] text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-coral/45 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral ${extraClass}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0e131b]">
        <img
          src={cert.image}
          alt={cert.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Always-visible caption bar (mobile & desktop) */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3.5">
        <div className="min-w-0">
          <h3 className="truncate font-display text-sm font-semibold text-foreground transition-colors group-hover:text-white">
            {cert.title}
          </h3>
          <p className="mt-0.5 truncate text-xs text-muted-foreground/80">
            {cert.issuer} · {cert.date}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center gap-1 font-mono text-[11.5px] font-medium text-coral/90 transition-colors group-hover:text-coral"
        >
          <Maximize2 className="h-3 w-3" />
          <span>View</span>
        </span>
      </div>
    </button>
  );

  return (
    <section
      id="certifications"
      className="overflow-x-clip border-t border-white/[0.06] bg-[#111620] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-8 text-center sm:mb-14">
          <p className="mb-3 font-mono text-xs tracking-[0.08em] text-coral sm:text-[13px]">
            // 04. CREDENTIALS
          </p>
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
            Certifications
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground/85">
            Verified coursework and hackathon recognitions across full-stack
            engineering, AI/ML, and security.
          </p>
        </div>

        {/* Mobile: Horizontal Snap Carousel */}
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

          {/* Interactive dot indicator */}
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

        {/* Tablet & Desktop: Balanced Grid */}
        <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <Reveal key={cert.id} direction="up" y={16} delay={index * 40}>
              {renderCard(cert, index)}
            </Reveal>
          ))}
        </div>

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
