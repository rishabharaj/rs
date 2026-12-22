import { ChevronUp } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Gallery', href: '#gallery' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.querySelector(href) as HTMLElement | null;
    if (!element) return;

    const headerEl = document.querySelector('header') as HTMLElement | null;
    const headerH = headerEl?.offsetHeight || 64;
    const target = window.scrollY + element.getBoundingClientRect().top - headerH;
    window.scrollTo({ top: target < 0 ? 0 : target, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.07] bg-[#0c1017]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-7 px-6 py-10 md:flex-row">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-coral/35 bg-[#141a24] font-display text-[13px] font-extrabold text-coral">
            RS
          </div>
          <div className="text-left">
            <p className="text-[13.5px] font-medium text-foreground/85">
              Built by Rishabharaj Sharma
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground/65">
              © {currentYear} · rishabharaj.is-a.dev
            </p>
          </div>
        </div>

        {/* Section Links */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-[13.5px] text-muted-foreground/80 transition-colors duration-200 hover:text-coral"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Back to top */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 rounded-[10px] border border-white/[0.10] bg-[#151c28] px-4 py-2.5 font-mono text-xs text-foreground/90 transition-all duration-200 hover:border-coral/50 hover:text-coral"
        >
          <ChevronUp className="h-3.5 w-3.5" />
          <span>Back to top</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
