import editorialAboutStudio from '../assets/images/editorial_about_studio_1796897287029.jpg';
import { CAPABILITIES, PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="bg-muted text-ink border-b-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Editorial About Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-14 border-b border-ink items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs text-ink/75">(About &amp; Services)</p>

            <figure className="border-2 border-ink bg-ink overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden bg-teal-slate/20">
                <img
                  src={editorialAboutStudio}
                  alt="Minimalist developer and UI/UX designer workspace with wireframe sketchbook and mechanical keyboard"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="border-t-2 border-ink bg-paper px-3.5 py-2.5 flex items-center justify-between text-[11px] font-mono text-ink/75">
                <span>Practice · Design &amp; Code</span>
                <span className="tabular-nums text-amber font-semibold">01</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.08]">
              {PROFILE.aboutLead}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 text-[15px] leading-relaxed text-ink/80">
              <p>{PROFILE.aboutParagraphOne}</p>
              <p>{PROFILE.aboutParagraphTwo}</p>
            </div>
          </div>
        </div>

        {/* Three-column Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink border-b border-ink">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-amber tabular-nums">
                  {cap.index}.
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink/80">
                  {cap.summary}
                </p>
              </div>
              <p className="pt-4 border-t border-ink/15 font-mono text-xs text-ink/70">
                {cap.deliverables}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
