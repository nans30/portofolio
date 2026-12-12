import { FormEvent, lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const LazyInteractiveGlobeCanvas = lazy(() =>
  import('./InteractiveGlobeCanvas').then((mod) => ({
    default: mod.InteractiveGlobeCanvas,
  }))
);

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type InquiryTopic = 'project' | 'collaboration' | 'role';

const TOPICS: {
  id: InquiryTopic;
  label: string;
  subjectPrefix: string;
  placeholder: string;
}[] = [
  {
    id: 'project',
    label: 'Project Inquiry',
    subjectPrefix: 'Project Inquiry',
    placeholder: 'Tell me about the product scope, goals, and target timeline...',
  },
  {
    id: 'collaboration',
    label: 'Collaboration',
    subjectPrefix: 'Collaboration Proposal',
    placeholder: 'Share what you are building and how we can collaborate...',
  },
  {
    id: 'role',
    label: 'Full-Time Role',
    subjectPrefix: 'Engineering Role Opportunity',
    placeholder: 'Share the team, role focus, and tech stack details...',
  },
];

function formatUtcPlus7Clock(date: Date): string {
  const utcMs = date.getTime() + date.getTimezoneOffset() * 60_000;
  const target = new Date(utcMs + 7 * 3600_000);
  const hh = String(target.getHours()).padStart(2, '0');
  const mm = String(target.getMinutes()).padStart(2, '0');
  return `${hh}:${mm} UTC+7`;
}

function UtcClock() {
  const [clock, setClock] = useState(() => formatUtcPlus7Clock(new Date()));

  useEffect(() => {
    const tick = () => {
      if (!document.hidden) {
        setClock(formatUtcPlus7Clock(new Date()));
      }
    };
    const id = window.setInterval(tick, 10_000);
    const onVisibility = () => {
      if (!document.hidden) tick();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <span className="font-mono text-xs tabular-nums text-ink/80 dark:text-paper/80">
      {clock}
    </span>
  );
}

export function ContactSection() {
  const [composerOpen, setComposerOpen] = useState(false);
  const [globeOpen, setGlobeOpen] = useState(true);
  const [nearViewport, setNearViewport] = useState(false);
  const [topic, setTopic] = useState<InquiryTopic>('project');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || nearViewport) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [nearViewport]);

  useEffect(() => {
    if (!composerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setComposerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [composerOpen]);

  const activeTopic = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];

  const handleToggleComposer = () => {
    setComposerOpen((prev) => {
      const next = !prev;
      if (next) {
        setGlobeOpen(false);
        window.setTimeout(() => {
          nameInputRef.current?.focus();
        }, 120);
      }
      return next;
    });
  };

  const handleToggleGlobe = () => {
    setGlobeOpen((prev) => {
      const next = !prev;
      if (next) setComposerOpen(false);
      return next;
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please include a short note (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${activeTopic.subjectPrefix} from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `[${activeTopic.label}]\n\n${message.trim()}\n\nReply to: ${name.trim()} (${email.trim()})`
  )}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-teal-slate dark:bg-[#101C20] text-ink dark:text-paper transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-24 pb-8 sm:pb-12">
        {/* Sculptural Centered Neo-Swiss Contact Stage */}
        <div className="relative rounded-[28px] sm:rounded-[32px] border-2 border-ink dark:border-paper/20 bg-paper dark:bg-[#0D1114] overflow-hidden">
          {/* Editorial Top Rail */}
          <div className="px-5 sm:px-8 lg:px-10 py-4 border-b border-ink/15 dark:border-paper/15 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs font-mono">
            <span className="text-ink/75 dark:text-cerulean font-semibold">
              (04 · Contact)
            </span>
            <div className="flex items-center gap-2.5 text-ink/75 dark:text-paper/75">
              <span>Remote Worldwide</span>
              <span aria-hidden="true">·</span>
              <UtcClock />
            </div>
          </div>

          {/* Centered Statement & Direct Actions */}
          <div className="px-5 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20 flex flex-col items-center text-center">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.02] text-ink dark:text-paper max-w-3xl">
              Let&apos;s Build Something Meaningful.
            </h2>

            <p className="mt-5 text-sm sm:text-base lg:text-[17px] leading-relaxed text-ink/75 dark:text-paper/70 max-w-[54ch]">
              Interested in front-end &amp; full-stack engineering roles, UI/UX
              product systems, and thoughtful collaborations that ship crisp,
              reliable software.
            </p>

            {/* Primary Action Pair */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 w-full">
              <button
                type="button"
                onClick={handleToggleComposer}
                aria-expanded={composerOpen}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 sm:px-7 py-3 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink text-sm font-semibold border-2 border-ink dark:border-paper hover:bg-paper hover:text-ink dark:hover:bg-paper/85 transition-colors duration-150 whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{composerOpen ? 'Close Message Form' : 'Get in Touch'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 sm:px-6 py-3 rounded-full bg-muted/70 dark:bg-[#151B21] text-ink dark:text-paper text-xs sm:text-sm font-mono font-medium border border-ink/25 dark:border-paper/20 hover:border-ink dark:hover:border-paper/55 transition-colors duration-150 max-w-full"
              >
                {copiedEmail ? (
                  <>
                    <Check
                      className="w-4 h-4 text-amber dark:text-cerulean shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-semibold">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="w-4 h-4 text-ink/70 dark:text-paper/70 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Honest Utility & Profile Row */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-ink/20 dark:border-paper/15 bg-paper dark:bg-[#12171C] text-xs font-mono font-medium text-ink/85 dark:text-paper/85 hover:bg-ink hover:text-paper hover:border-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors duration-150 whitespace-nowrap"
              >
                <span>GitHub (@{PROFILE.handle})</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-ink/20 dark:border-paper/15 bg-paper dark:bg-[#12171C] text-xs font-mono font-medium text-ink/85 dark:text-paper/85 hover:bg-ink hover:text-paper hover:border-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper transition-colors duration-150 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Direct Mail</span>
              </a>

              <button
                type="button"
                onClick={handleToggleGlobe}
                aria-expanded={globeOpen}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border text-xs font-mono font-medium transition-colors duration-150 whitespace-nowrap ${
                  globeOpen
                    ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                    : 'border-ink/20 dark:border-paper/15 bg-paper dark:bg-[#12171C] text-ink/85 dark:text-paper/85 hover:bg-ink hover:text-paper hover:border-ink dark:hover:bg-paper dark:hover:text-ink dark:hover:border-paper'
                }`}
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{globeOpen ? 'Hide Timezone Globe' : 'Timezone Globe'}</span>
              </button>
            </div>

            {/* Expandable Minimal Inline Message Composer */}
            {composerOpen && (
              <div className="mt-10 w-full max-w-2xl text-left rounded-2xl border border-ink/20 dark:border-paper/20 bg-muted/45 dark:bg-[#11161B] p-5 sm:p-7">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-ink/15 dark:border-paper/15">
                  <p className="font-mono text-xs font-semibold text-ink/80 dark:text-paper/85">
                    Compose Quick Note
                  </p>
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    aria-label="Close message composer"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-ink/20 dark:border-paper/20 text-ink dark:text-paper hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {submitted ? (
                  <div className="pt-5 space-y-4">
                    <p className="font-mono text-xs font-semibold text-amber dark:text-cerulean">
                      {activeTopic.label} Prepared
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                      Thanks, {name.trim()}. Your note is ready to send.
                    </h3>
                    <p className="text-sm leading-relaxed text-ink/80 dark:text-paper/75">
                      Open your mail client pre-filled to{' '}
                      <span className="font-mono font-semibold text-ink dark:text-paper">
                        {PROFILE.email}
                      </span>
                      .
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-ink dark:bg-paper text-paper dark:text-ink px-5 py-2.5 text-sm font-semibold border border-ink dark:border-paper hover:bg-paper hover:text-ink dark:hover:bg-paper/85 transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open Mail App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-paper dark:bg-[#171D23] text-ink dark:text-paper px-5 py-2.5 text-sm font-semibold border border-ink/25 dark:border-paper/25 hover:border-ink dark:hover:border-paper transition-colors"
                      >
                        <span>Write Another</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="pt-5 space-y-5">
                    <div
                      role="radiogroup"
                      aria-label="Inquiry type"
                      className="flex flex-wrap gap-2"
                    >
                      {TOPICS.map((item) => {
                        const active = topic === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setTopic(item.id)}
                            className={`px-3.5 min-h-[40px] py-1.5 rounded-full text-xs font-mono font-semibold border transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                                : 'bg-paper text-ink border-ink/25 hover:border-ink dark:bg-[#141A1F] dark:text-paper/85 dark:border-paper/20 dark:hover:border-paper'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-xs font-semibold text-ink dark:text-paper/90 mb-1"
                        >
                          Your name
                        </label>
                        <input
                          ref={nameInputRef}
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name)
                              setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Alex Morgan"
                          className="w-full py-2 text-sm bg-transparent text-ink dark:text-paper border-0 border-b-2 border-ink/30 dark:border-paper/25 placeholder:text-ink/50 dark:placeholder:text-paper/50 focus:border-ink dark:focus:border-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber dark:focus-visible:outline-paper transition-colors"
                          aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-red-700 dark:text-rose-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-xs font-semibold text-ink dark:text-paper/90 mb-1"
                        >
                          Email address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email)
                              setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@company.com"
                          className="w-full py-2 text-sm bg-transparent text-ink dark:text-paper border-0 border-b-2 border-ink/30 dark:border-paper/25 placeholder:text-ink/50 dark:placeholder:text-paper/50 focus:border-ink dark:focus:border-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber dark:focus-visible:outline-paper transition-colors"
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs font-medium text-red-700 dark:text-rose-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs font-semibold text-ink dark:text-paper/90 mb-1"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message)
                            setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder={activeTopic.placeholder}
                        className="w-full py-2 text-sm bg-transparent text-ink dark:text-paper border-0 border-b-2 border-ink/30 dark:border-paper/25 placeholder:text-ink/50 dark:placeholder:text-paper/50 focus:border-ink dark:focus:border-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber dark:focus-visible:outline-paper resize-y transition-colors"
                        aria-invalid={Boolean(errors.message)}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-medium text-red-700 dark:text-rose-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-ink dark:bg-paper text-paper dark:text-ink px-6 py-2.5 text-sm font-semibold border-2 border-ink dark:border-paper hover:bg-paper hover:text-ink dark:hover:bg-paper/85 transition-colors whitespace-nowrap"
                      >
                        <span>Prepare Message</span>
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <p className="text-xs font-mono text-ink/65 dark:text-paper/65">
                        Opens pre-filled in your mail app
                      </p>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* Interactive 3D Timezone Globe (open by default, lazy-loaded when approaching Contact) */}
            {globeOpen && (
              <div className="mt-10 w-full max-w-xl text-left">
                {nearViewport ? (
                  <Suspense
                    fallback={
                      <div
                        className="rounded-2xl border border-ink/20 dark:border-paper/20 bg-paper dark:bg-[#0D1114] h-[396px] sm:h-[436px] flex items-center justify-center"
                        aria-label="Loading interactive world globe"
                      >
                        <span className="font-mono text-xs text-ink/60 dark:text-paper/60">
                          Loading globe...
                        </span>
                      </div>
                    }
                  >
                    <LazyInteractiveGlobeCanvas />
                  </Suspense>
                ) : (
                  <div
                    className="rounded-2xl border border-ink/20 dark:border-paper/20 bg-paper dark:bg-[#0D1114] h-[396px] sm:h-[436px]"
                    aria-hidden="true"
                  />
                )}
              </div>
            )}

            {/* Quiet Editorial Colophon Line */}
            <p className="mt-10 text-[11px] font-mono text-ink/55 dark:text-paper/50">
              // Front-End &amp; Full-Stack · UI/UX Systems · Async-friendly UTC+7
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
