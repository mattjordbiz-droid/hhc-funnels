import { cn } from "@/lib/utils";

export function VideoPlaceholder({ label }: { label: string }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-media border border-white/10 shadow-[0_28px_70px_-36px_rgba(20,30,43,0.65)] md:aspect-video">
      {/* Poster frame. A still can sit in this layer when Liz's video is ready. */}
      <div className="absolute inset-0 bg-sage-deep" data-video-poster="" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.14),transparent_52%)]"
        aria-hidden="true"
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-5 px-6 text-center text-cream">
        <span className="flex h-20 w-20 items-center justify-center rounded-button bg-white text-sage-deep shadow-[0_12px_30px_-12px_rgba(15,17,19,0.65)] md:h-24 md:w-24">
          <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 md:h-10 md:w-10" aria-hidden="true">
            <path d="M8 5.8v12.4L19 12 8 5.8Z" fill="currentColor" />
          </svg>
        </span>
        <div>
          <p className="font-serif text-3xl leading-tight md:text-4xl">{label}</p>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-cream/80">
            A short note from Liz will play in this frame.
          </p>
        </div>
      </div>
    </div>
  );
}

export function PortraitPlaceholder({ label }: { label: string }) {
  return (
    <div className="relative flex aspect-[3/4] items-end overflow-hidden rounded-media border border-line bg-mist p-5">
      <div>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">Placeholder</p>
        <p className="mt-1 font-serif text-2xl text-sage-deep">{label}</p>
      </div>
    </div>
  );
}

export function ClinicPlaceholder() {
  return (
    <div className="relative flex aspect-[16/10] items-end overflow-hidden rounded-media border border-line bg-sand p-6 sm:p-8">
      <div className="absolute inset-x-0 top-[38%] h-px bg-sage/20" aria-hidden="true" />
      <div
        className="absolute right-[12%] top-[18%] h-16 w-16 rounded-full bg-clay-soft/80"
        aria-hidden="true"
      />
      <div
        className={cn(
          "absolute bottom-0 left-[8%] h-[46%] w-[28%] rounded-t-2xl border border-b-0 border-sage/15 bg-paper/50",
        )}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-[38%] h-[58%] w-[22%] rounded-t-2xl border border-b-0 border-sage/15 bg-paper/70"
        aria-hidden="true"
      />
      <div className="relative">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage-deep">
          Placeholder
        </p>
        <p className="mt-1 font-serif text-3xl text-sage-deep">Clinic photo</p>
      </div>
    </div>
  );
}

export function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex aspect-[4/5] items-end rounded-media border border-line bg-mist p-5">
      <div>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">Placeholder</p>
        <p className="mt-2 font-serif text-2xl leading-tight text-sage-deep">{label}</p>
      </div>
    </div>
  );
}
