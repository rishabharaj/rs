import { useState } from 'react';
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

  return (
    <section
      id="certifications"
      className="border-t border-white/[0.06] bg-[#111620] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center sm:mb-14">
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <Reveal key={cert.id} direction="up" y={16} delay={index * 40}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141a25] text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-coral/45 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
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
