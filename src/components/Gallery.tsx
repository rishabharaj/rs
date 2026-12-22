import { useMemo, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import MediaLightbox, {
  type MediaLightboxItem,
} from '@/components/MediaLightbox';

// Optimized WebP gallery images (originals preserved in images/gallary/)
import sihPhoto from '../../images/optimized/gallery/sih-winners.webp';
import devcraftIIT from '../../images/optimized/gallery/devcraft-winners.webp';
import chennaiPhoto from '../../images/optimized/gallery/chennai-iit-madras.webp';
import iloveHackathon from '../../images/optimized/gallery/ilovehackathon-winners.webp';
import ihubG from '../../images/optimized/gallery/ihub-gujarat.webp';
import duaaPhoto from '../../images/optimized/gallery/duaa-youth-fest.webp';
import youthFest from '../../images/optimized/gallery/yuvaan-youth-fest.webp';
import treasureInShell from '../../images/optimized/gallery/treasure-in-shell.webp';
import kriyeta from '../../images/optimized/gallery/kriyeta4.webp';
import diabloClub from '../../images/optimized/gallery/diablo-club-indore.webp';

type GalleryCategory = 'hackathons' | 'events';
type FilterValue = 'all' | GalleryCategory;

type GalleryItem = {
  id: number;
  src: string;
  alt: string;
  title: string;
  event: string;
  date: string;
  description: string;
  category: GalleryCategory;
  objectPosition?: string;
};

const galleryImages: GalleryItem[] = [
  {
    id: 5,
    src: sihPhoto,
    alt: 'Smart India Hackathon 2025 winners holding trophy',
    title: 'SIH 2025 Winners',
    event: 'Smart India Hackathon · Faridabad',
    date: 'Dec 2025',
    description: 'Grand Finale winner at MRIIS, Faridabad.',
    category: 'hackathons',
    objectPosition: 'object-center',
  },
  {
    id: 6,
    src: devcraftIIT,
    alt: 'Devcraft Hackathon winners at IIT Indore',
    title: 'IIT Indore Hackathon Winner',
    event: 'Devcraft · IIT Indore',
    date: 'Aug 2025',
    description: 'First place winner at Devcraft hackathon, IIT Indore.',
    category: 'hackathons',
    objectPosition: 'object-center',
  },
  {
    id: 101,
    src: chennaiPhoto,
    alt: 'Finalist at Appian AI Challenge, IIT Madras',
    title: 'IIT Madras Hackathon Finalist',
    event: 'Appian AI Challenge · Shaastra',
    date: 'Jan 2025',
    description: 'National finalist at IIT Madras, Chennai.',
    category: 'hackathons',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 102,
    src: iloveHackathon,
    alt: 'Winning ilovehackathon with Stock Saarthi project',
    title: 'I Love Hackathon Winner',
    event: 'Web3 & Blockchain · Stock Saarthi',
    date: 'Dec 2024',
    description: 'Winning the Web3 & Blockchain hackathon with Stock Saarthi.',
    category: 'hackathons',
    objectPosition: 'object-center',
  },
  {
    id: 108,
    src: ihubG,
    alt: 'IDE Bootcamp visit at iHub Gujarat',
    title: 'iHub Gujarat',
    event: 'IDE Bootcamp',
    date: 'Apr 2026',
    description: 'Attended the IDE Bootcamp immersion visit at iHub Gujarat.',
    category: 'events',
    objectPosition: 'object-center',
  },
  {
    id: 105,
    src: treasureInShell,
    alt: 'Coordinating and volunteering at GDG Treasure in the Shell event',
    title: 'Treasure in the Shell',
    event: 'GDG On Campus Event',
    date: 'Aug 2025',
    description: 'Coordinating and volunteering at a Linux terminal game event.',
    category: 'events',
    objectPosition: 'object-center',
  },
  {
    id: 106,
    src: kriyeta,
    alt: 'Kriyeta 4.0 48-hour hackathon at Acropolis, Indore',
    title: 'Kriyeta 4.0 Hackathon',
    event: 'Acropolis, Indore',
    date: 'Apr 2025',
    description: 'Built a multi-agent system during a 48-hour offline hackathon.',
    category: 'hackathons',
    objectPosition: 'object-center',
  },
  {
    id: 103,
    src: duaaPhoto,
    alt: 'Organizing the DAVV State-Level Youth Fest',
    title: 'DAVV State-Level Youth Fest',
    event: 'DUAA Organizing Team',
    date: 'Feb 2025',
    description: 'Helping organize the DUAA state-level youth festival.',
    category: 'events',
    objectPosition: 'object-center',
  },
  {
    id: 104,
    src: youthFest,
    alt: 'Volunteering at Yuvaan MP Youth Festival, DAVV',
    title: 'Yuvaan at DAVV',
    event: 'MP Youth Festival · Volunteer',
    date: 'Feb 2025',
    description: 'Event volunteering during the MP Youth Festival at DAVV.',
    category: 'events',
    objectPosition: 'object-center',
  },
  {
    id: 107,
    src: diabloClub,
    alt: 'Freshers get-together at Diablo Club, Indore',
    title: 'Diablo Club Indore',
    event: 'Freshers Get-Together',
    date: 'Nov 2023',
    description: 'Freshers community meetup in Indore.',
    category: 'events',
    objectPosition: 'object-[50%_20%]',
  },
];

const Gallery = () => {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const railRef = useRef<HTMLDivElement | null>(null);

  const filters: { value: FilterValue; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: galleryImages.length },
    {
      value: 'hackathons',
      label: 'Hackathons',
      count: galleryImages.filter((item) => item.category === 'hackathons')
        .length,
    },
    {
      value: 'events',
      label: 'Events',
      count: galleryImages.filter((item) => item.category === 'events').length,
    },
  ];

  const visibleItems = useMemo(() => {
    if (filter === 'all') return galleryImages;
    return galleryImages.filter((item) => item.category === filter);
  }, [filter]);

  const lightboxItems: MediaLightboxItem[] = useMemo(
    () =>
      visibleItems.map((item) => ({
        src: item.src,
        alt: item.alt,
        title: item.title,
        meta: `${item.event} · ${item.date}`,
        description: item.description,
      })),
    [visibleItems]
  );

  const handleFilterChange = (next: FilterValue) => {
    setSelectedIndex(null);
    setFilter(next);
    setActiveSlide(0);
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 14;
    const next = Math.round(rail.scrollLeft / step);
    const clamped = Math.max(0, Math.min(visibleItems.length - 1, next));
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

  const renderMobileCard = (item: GalleryItem, index: number) => (
    <button
      type="button"
      onClick={() => setSelectedIndex(index)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141a25] text-left transition-all duration-300 hover:border-coral/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e131b]">
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${item.objectPosition ?? 'object-center'}`}
        />
      </div>
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-white/[0.06] px-4 py-3">
        <div className="min-w-0">
          <h3 className="truncate font-display text-sm font-semibold text-foreground">
            {item.title}
          </h3>
          <p className="mt-0.5 truncate text-xs text-muted-foreground/80">
            {item.event} · {item.date}
          </p>
        </div>
        <Maximize2
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-coral/80"
        />
      </div>
    </button>
  );

  // Desktop 5-photo Bento mosaic slice + remaining count
  const bentoItems = visibleItems.slice(0, 5);
  const remainingCount = Math.max(0, visibleItems.length - 5);

  return (
    <section
      id="gallery"
      className="overflow-x-clip border-t border-white/[0.06] bg-background py-16 sm:py-16 lg:py-[72px]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Header: centered on mobile, compact single-row with filter pills on desktop */}
        <div className="mb-8 text-center sm:mb-7 sm:flex sm:items-end sm:justify-between sm:gap-6 sm:text-left">
          <div>
            <p className="mb-2 font-mono text-xs tracking-[0.08em] text-coral sm:text-[12.5px]">
              // 04. EVENTS &amp; MOMENTS
            </p>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-[38px]">
              Event Gallery
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground/85 sm:mx-0">
              {visibleItems.length} moments · click any tile to browse in the
              lightbox.
            </p>
          </div>

          {/* Segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter gallery"
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/[0.09] bg-[#141a25] p-1 sm:mt-0 sm:shrink-0"
          >
            {filters.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(option.value)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 sm:px-4 sm:text-[13px] ${
                    active
                      ? 'bg-coral text-white shadow-[0_6px_18px_-6px_hsl(var(--coral)/0.65)]'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span>{option.label}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      active ? 'text-white/85' : 'text-muted-foreground/65'
                    }`}
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile: Horizontal Snap Carousel (unchanged) */}
        <Reveal direction="up" y={16} className="sm:hidden">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted-foreground/80">
            <span className="tabular-nums">
              {activeSlide + 1} / {visibleItems.length}
            </span>
            <span>Swipe →</span>
          </div>

          <div
            ref={railRef}
            onScroll={handleRailScroll}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-pl-5 px-5 pb-1"
          >
            {visibleItems.map((item, idx) => (
              <div
                key={`${filter}-${item.id}`}
                className="w-[82vw] max-w-[300px] shrink-0 snap-start"
              >
                {renderMobileCard(item, idx)}
              </div>
            ))}
          </div>

          <div
            className="mt-4 flex items-center justify-center gap-1.5"
            aria-label="Gallery slides"
          >
            {visibleItems.map((item, idx) => (
              <button
                key={`${filter}-dot-${item.id}`}
                type="button"
                aria-label={`Show moment ${idx + 1}: ${item.title}`}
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

        {/* Tablet & Desktop: PC Option 4 — 5-Photo Editorial Bento Mosaic */}
        <Reveal direction="up" y={16} className="hidden sm:block">
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-[2fr_1fr_1fr] lg:grid-rows-[190px_190px]">
            {bentoItems.map((item, idx) => {
              const isHero = idx === 0;
              const isMoreTile = idx === 4 && remainingCount > 0;

              return (
                <button
                  key={`${filter}-bento-${item.id}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={
                    isMoreTile
                      ? `Browse remaining ${remainingCount + 1} gallery photos`
                      : `View ${item.title}`
                  }
                  className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141a25] text-left transition-all duration-300 hover:border-coral/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
                    isHero
                      ? 'col-span-2 aspect-[16/9] lg:col-span-1 lg:row-span-2 lg:aspect-auto lg:h-full'
                      : 'aspect-[4/3] lg:aspect-auto lg:h-full'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                      item.objectPosition ?? 'object-center'
                    } ${isMoreTile ? 'brightness-[0.36] group-hover:brightness-[0.44]' : ''}`}
                  />

                  {isMoreTile ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                      <span className="font-display text-3xl font-extrabold tracking-tight text-white">
                        +{remainingCount} more
                      </span>
                      <span className="mt-1 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-mono text-[11px] text-white/90 backdrop-blur-sm transition-colors group-hover:border-coral/50 group-hover:text-coral">
                        Browse all {visibleItems.length}
                      </span>
                    </div>
                  ) : (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 lg:p-4">
                        <div className="min-w-0">
                          <h3
                            className={`truncate font-display font-bold text-white ${
                              isHero ? 'text-base lg:text-lg' : 'text-[13px]'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`mt-0.5 truncate text-white/75 ${
                              isHero ? 'text-xs' : 'text-[11px]'
                            }`}
                          >
                            {item.event} · {item.date}
                          </p>
                        </div>
                        <Maximize2
                          aria-hidden="true"
                          className="mb-0.5 h-3.5 w-3.5 shrink-0 text-white/75 transition-all group-hover:scale-110 group-hover:text-coral"
                        />
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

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

export default Gallery;
