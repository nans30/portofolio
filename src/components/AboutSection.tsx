import { CAPABILITIES, PROFILE } from '../data/portfolio';
import { PixelPortraitCanvas, type PortraitCrop } from './PixelPortraitCanvas';

const DEFAULT_PORTRAIT_CROP: PortraitCrop = {
  cx: 0.455,
  top: 0.398,
  sizeRatio: 0.54,
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-paper dark:bg-[#0B0D0F] text-ink dark:text-paper border-b-2 border-ink dark:border-paper/20 transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Editorial About Me Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-14 border-b border-ink dark:border-paper/20 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-xs text-ink/75 dark:text-cerulean">
                (About Me)
              </p>
              <p className="font-mono text-xs tabular-nums text-ink/65 dark:text-paper/65">
                @{PROFILE.handle} · 35MM
              </p>
            </div>

            <PixelPortraitCanvas
              defaultSrc={PROFILE.portraitUrl}
              alt={`${PROFILE.fullName} slow-shutter motion blur editorial portrait`}
              defaultCrop={DEFAULT_PORTRAIT_CROP}
            />
          </div>

          <div className="lg:col-span-8 space-y-8">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.06]">
              {PROFILE.aboutLead}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 text-[15px] leading-relaxed text-ink/80 dark:text-paper/75">
              <p>{PROFILE.aboutParagraphOne}</p>
              <p>{PROFILE.aboutParagraphTwo}</p>
            </div>
          </div>
        </div>

        {/* Three-column Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink dark:divide-paper/20 border-b border-ink dark:border-paper/20">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-amber dark:text-cerulean tabular-nums">
                  {cap.index}.
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink/80 dark:text-paper/75">
                  {cap.summary}
                </p>
              </div>
              <p className="pt-4 border-t border-ink/15 dark:border-paper/15 font-mono text-xs text-ink/70 dark:text-paper/65">
                {cap.deliverables}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
