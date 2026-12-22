import { useEffect } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';

export type MediaLightboxItem = {
  src: string;
  alt: string;
  title: string;
  meta: string;
  description?: string;
  verifyUrl?: string;
};

type MediaLightboxProps = {
  items: MediaLightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (nextIndex: number) => void;
};

const MediaLightbox = ({
  items,
  index,
  onClose,
  onIndexChange,
}: MediaLightboxProps) => {
  const isOpen = index !== null && index >= 0 && index < items.length;
  const activeItem = isOpen ? items[index] : null;
  const canNavigate = items.length > 1;

  const goPrev = () => {
    if (!canNavigate || index === null) return;
    onIndexChange((index - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (!canNavigate || index === null) return;
    onIndexChange((index + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen || !canNavigate || index === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onIndexChange((index - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onIndexChange((index + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, canNavigate, index, items.length, onIndexChange]);

  return (
    <DialogPrimitive.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="fixed left-1/2 top-1/2 z-[101] flex w-[94vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#11151e] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200"
        >
          {activeItem && index !== null && (
            <>
              {/* Close button */}
              <DialogPrimitive.Close
                aria-label="Close lightbox"
                className="absolute right-3.5 top-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-[#0c1017]/80 text-white/90 backdrop-blur-sm transition-colors hover:border-coral/50 hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                <X className="h-4 w-4" />
              </DialogPrimitive.Close>

              {/* Image stage (uncropped natural aspect ratio) */}
              <div className="relative flex h-[54vh] min-h-[260px] max-h-[600px] w-full items-center justify-center bg-[#0a0d14] p-3 sm:h-[62vh] sm:px-14 sm:py-5">
                {canNavigate && (
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous item"
                    className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.16] bg-[#0c1017]/85 text-white/95 shadow-lg backdrop-blur-sm transition-all hover:border-coral/50 hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:left-3.5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}

                <img
                  key={activeItem.src}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  draggable={false}
                  className="max-h-full max-w-full select-none rounded-lg object-contain animate-in fade-in duration-150"
                />

                {canNavigate && (
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next item"
                    className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.16] bg-[#0c1017]/85 text-white/95 shadow-lg backdrop-blur-sm transition-all hover:border-coral/50 hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:right-3.5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* Metadata & navigation footer */}
              <div className="flex flex-col gap-3 border-t border-white/[0.08] bg-[#11151e] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="min-w-0">
                  <DialogPrimitive.Title className="font-display text-base font-bold text-white sm:text-lg">
                    {activeItem.title}
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Description className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                    {activeItem.meta}
                    {activeItem.description ? ` — ${activeItem.description}` : ''}
                  </DialogPrimitive.Description>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {activeItem.verifyUrl && (
                    <a
                      href={activeItem.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-coral/35 bg-coral/10 px-3 py-1.5 font-mono text-xs font-medium text-coral transition-colors hover:bg-coral hover:text-white"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}

                  {canNavigate && (
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {index + 1} / {items.length}
                    </span>
                  )}

                  <div
                    aria-hidden="true"
                    className="hidden items-center gap-1 sm:flex"
                  >
                    {canNavigate && (
                      <>
                        <kbd className="rounded border border-white/[0.14] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10.5px] text-foreground/75">
                          ←
                        </kbd>
                        <kbd className="rounded border border-white/[0.14] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10.5px] text-foreground/75">
                          →
                        </kbd>
                      </>
                    )}
                    <kbd className="rounded border border-white/[0.14] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10.5px] text-foreground/75">
                      Esc
                    </kbd>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export default MediaLightbox;
