import { LEARNING_TIMELINE, STACK_DOMAINS } from '../data/portfolio';
import { BrandIcon } from './BrandIcons';

const editorialStackLayers = '/images/editorial-stack-layers.jpg';
const editorialTimelineCraft = '/images/editorial-timeline-craft.jpg';

export function StackSection() {
  return (
    <section
      id="skills"
      className="bg-paper dark:bg-[#0B0D0F] text-ink dark:text-paper border-b-2 border-ink dark:border-paper/20 transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-ink dark:border-paper/20 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs text-ink/75 dark:text-cerulean">
              (Core Skills)
            </p>

            <figure className="rounded-2xl border-2 border-ink dark:border-paper/25 bg-muted dark:bg-ink-subtle overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden bg-ink">
                <img
                  src={editorialStackLayers}
                  alt="Modular architectural geometric blocks representing layered frontend and backend engineering systems"
                  width={800}
                  height={600}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="border-t-2 border-ink dark:border-paper/20 px-3.5 py-2.5 flex items-center justify-between text-[11px] font-mono text-ink/80 dark:text-paper/75">
                <span>Architecture · Modular Systems</span>
                <span className="tabular-nums font-semibold text-amber dark:text-cerulean">
                  02
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.06] text-ink dark:text-paper">
              Core tools, languages, and learning path.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/75 dark:text-paper/75 max-w-[62ch] tracking-[0.005em]">
              A practical skill set shaped by shipping real applications, balancing
              typed React &amp; Next.js frontends, Laravel backends, UI/UX
              design in Figma, and cross-platform Flutter builds.
            </p>
          </div>
        </div>

        {/* 3-Column Stack Domains with Real Brand Icons */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-ink/20 dark:divide-paper/20 border-b border-ink dark:border-paper/20">
          {STACK_DOMAINS.map((domain, idx) => (
            <div
              key={domain.title}
              className="py-10 lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col gap-6"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-amber dark:text-teal-slate tabular-nums">
                  {String(idx + 1).padStart(2, '0')} / DOMAIN
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink dark:text-paper">
                  {domain.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink/70 dark:text-paper/65">
                  {domain.subtitle}
                </p>
              </div>

              <dl className="divide-y divide-ink/15 dark:divide-paper/15 border-t border-ink/15 dark:border-paper/15">
                {domain.items.map((item) => (
                  <div
                    key={item.name}
                    className="py-4 flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-xl border border-ink/20 dark:border-paper/20 bg-muted dark:bg-ink-subtle flex items-center justify-center group-hover:border-ink dark:group-hover:border-cerulean transition-colors duration-150">
                      <BrandIcon name={item.icon} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <dt className="font-display text-base font-semibold text-ink dark:text-paper tracking-[0.005em]">
                        {item.name}
                      </dt>
                      <dd className="mt-0.5 text-xs sm:text-sm text-ink/70 dark:text-paper/65 leading-snug">
                        {item.focus}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* Engineering Learning Path Timeline */}
        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="font-mono text-xs text-ink/75 dark:text-cerulean">
                (Progression)
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink dark:text-paper">
                Shipping Timeline
              </h3>
            </div>

            <figure className="rounded-2xl border-2 border-ink dark:border-paper/25 bg-muted dark:bg-ink-subtle overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden bg-ink">
                <img
                  src={editorialTimelineCraft}
                  alt="Three ascending obsidian and brass architectural plinths symbolizing engineering progression from 2023 to 2026"
                  width={800}
                  height={600}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="border-t-2 border-ink dark:border-paper/20 px-3.5 py-2.5 flex items-center justify-between text-[11px] font-mono text-ink/80 dark:text-paper/75">
                <span>Progression · 2023 - 2026</span>
                <span className="tabular-nums font-semibold text-amber dark:text-paper/90">
                  03
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-8 divide-y divide-ink/20 dark:divide-paper/20 border-t border-b border-ink dark:border-paper/20">
            {LEARNING_TIMELINE.map((entry) => (
              <div
                key={entry.period}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-3 font-mono text-sm font-semibold text-amber dark:text-cerulean tabular-nums">
                  {entry.period}
                </div>
                <div className="sm:col-span-9">
                  <h4 className="font-display text-lg font-semibold text-ink dark:text-paper">
                    {entry.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/75 dark:text-paper/75">
                    {entry.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
