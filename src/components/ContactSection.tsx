import { FormEvent, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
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
  const ss = String(target.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss} UTC+7`;
}

function UtcClock() {
  const [clock, setClock] = useState(() => formatUtcPlus7Clock(new Date()));

  useEffect(() => {
    const tick = () => {
      if (!document.hidden) {
        setClock(formatUtcPlus7Clock(new Date()));
      }
    };
    const id = window.setInterval(tick, 1000);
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
    <p className="font-mono text-xs tabular-nums text-ink/75 dark:text-paper/75">
      {clock}
    </p>
  );
}

export function ContactSection() {
  const [topic, setTopic] = useState<InquiryTopic>('project');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const activeTopic = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];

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

  const handleFocusForm = () => {
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 280);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${activeTopic.subjectPrefix} from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `[${activeTopic.label}]\n\n${message.trim()}\n\nReply to: ${name.trim()} (${email.trim()})`
  )}`;

  return (
    <section
      id="contact"
      className="bg-teal-slate dark:bg-[#112226] text-ink dark:text-paper border-b-2 border-ink dark:border-paper/20 transition-colors duration-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-12 lg:pb-16">
        {/* Top Interactive Split: Minimalist Inquiry Form + Draggable 3D Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Copy & Minimal Underline Form */}
          <div className="lg:col-span-7 bg-paper dark:bg-[#0D1114] border-2 border-ink dark:border-paper/25 p-5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-ink/15 dark:border-paper/15">
              <p className="font-mono text-xs text-ink/75 dark:text-cerulean">
                (Contact · Remote Worldwide)
              </p>
              <UtcClock />
            </div>

            <div className="mt-6">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.04]">
                Let&apos;s build something meaningful.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/75 dark:text-paper/70 max-w-[56ch]">
                Available for front-end, full-stack Laravel &amp; React builds,
                UI/UX collaborations, and product engineering roles.
              </p>
            </div>

            {submitted ? (
              <div className="mt-8 pt-6 border-t border-ink/15 dark:border-paper/15 space-y-5">
                <p className="font-mono text-xs text-amber dark:text-cerulean font-semibold">
                  {activeTopic.label} Prepared
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  Thanks, {name.trim()}. Your note is ready to send.
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-ink/80 dark:text-paper/75 max-w-[54ch]">
                  Click below to open your email app pre-filled with your{' '}
                  {activeTopic.label.toLowerCase()} to{' '}
                  <span className="font-mono text-sm font-semibold dark:text-paper">
                    {PROFILE.email}
                  </span>
                  .
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 min-h-[44px] bg-ink dark:bg-paper text-paper dark:text-ink px-5 py-3 text-sm font-semibold border-2 border-ink dark:border-paper hover:bg-paper hover:text-ink dark:hover:bg-paper/85 transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 min-h-[44px] bg-paper dark:bg-[#151B20] text-ink dark:text-paper px-5 py-3 text-sm font-semibold border-2 border-ink dark:border-paper/30 hover:bg-muted dark:hover:border-paper transition-colors"
                  >
                    <span>Write Another Note</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                {/* Interactive Inquiry Topic Selector */}
                <div>
                  <p className="font-mono text-xs font-semibold text-ink/80 dark:text-paper/80 mb-2.5">
                    Inquiry type
                  </p>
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
                          className={`px-3.5 min-h-[44px] py-2 text-xs font-mono font-semibold border transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-ink text-paper border-ink dark:bg-paper dark:text-ink dark:border-paper'
                              : 'bg-paper text-ink border-ink/40 hover:border-ink dark:bg-[#141A1F] dark:text-paper/85 dark:border-paper/25 dark:hover:border-paper'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clean Editorial Underline Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-semibold text-ink dark:text-paper/90 mb-1.5"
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
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Alex Morgan"
                      className="w-full py-2.5 text-sm bg-transparent text-ink dark:text-paper border-0 border-b-2 border-ink/35 dark:border-paper/30 placeholder:text-ink/55 dark:placeholder:text-paper/55 focus:border-ink dark:focus:border-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber dark:focus-visible:outline-paper transition-colors"
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-semibold text-ink dark:text-paper/90 mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@company.com"
                      className="w-full py-2.5 text-sm bg-transparent text-ink dark:text-paper border-0 border-b-2 border-ink/35 dark:border-paper/30 placeholder:text-ink/55 dark:placeholder:text-paper/55 focus:border-ink dark:focus:border-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber dark:focus-visible:outline-paper transition-colors"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-semibold text-ink dark:text-paper/90 mb-1.5"
                  >
                    How can we work together?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={activeTopic.placeholder}
                    className="w-full py-2.5 text-sm bg-transparent text-ink dark:text-paper border-0 border-b-2 border-ink/35 dark:border-paper/30 placeholder:text-ink/55 dark:placeholder:text-paper/55 focus:border-ink dark:focus:border-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber dark:focus-visible:outline-paper resize-y transition-colors"
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 min-h-[44px] bg-ink dark:bg-paper text-paper dark:text-ink px-6 py-3.5 text-sm font-semibold border-2 border-ink dark:border-paper hover:bg-paper hover:text-ink dark:hover:bg-paper/85 transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>Prepare Message</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <p className="text-xs font-mono text-ink/75 dark:text-paper/75">
                    Opens your email client pre-addressed to {PROFILE.email}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Interactive Draggable 3D Dotted Globe + Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Suspense
              fallback={
                <div
                  className="border-2 border-ink dark:border-paper/20 bg-paper dark:bg-[#0D1114] h-[396px] sm:h-[436px] flex items-center justify-center"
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

            <div className="border-2 border-ink dark:border-paper/20 bg-paper/95 dark:bg-[#0D1114] divide-y divide-ink/15 dark:divide-paper/15">
              <div className="px-4 sm:px-5 py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] text-ink/75 dark:text-paper/75">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block font-display text-sm sm:text-base font-bold text-ink dark:text-paper hover:text-amber dark:hover:text-paper/75 truncate transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 border border-ink dark:border-paper/30 bg-paper dark:bg-[#141A1F] text-ink dark:text-paper text-xs font-semibold hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="px-4 sm:px-5 py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] text-ink/75 dark:text-paper/75">
                    GitHub Repositories
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-ink dark:text-paper truncate">
                    github.com/{PROFILE.handle}
                  </p>
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 bg-ink dark:bg-paper text-paper dark:text-ink text-xs font-semibold border border-ink dark:border-paper hover:bg-paper hover:text-ink dark:hover:bg-paper/85 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Editorial Statement Strip (inspired by bold typographic closing banner) */}
        <div className="mt-10 border-2 border-ink dark:border-paper/25 bg-ink text-paper px-5 sm:px-10 py-9 sm:py-12">
          <div className="flex flex-col items-center text-center">
            <h3 className="font-display text-3xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.95] text-paper uppercase">
              Let&apos;s Work Together.
            </h3>

            <button
              type="button"
              onClick={handleFocusForm}
              className="mt-7 sm:mt-8 w-full max-w-2xl min-h-[44px] group flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-between gap-x-4 gap-y-2 text-xs sm:text-sm font-mono text-paper/80 hover:text-cerulean transition-colors"
            >
              <span className="whitespace-nowrap shrink-0">
                Have a project in mind?
              </span>
              <span className="hidden sm:block flex-1 h-[1.5px] bg-paper/35 group-hover:bg-cerulean transition-colors relative overflow-hidden">
                <span className="absolute inset-y-0 left-0 w-1/3 bg-cerulean -translate-x-full group-hover:translate-x-[300%] transition-transform duration-700 ease-out" />
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-paper group-hover:text-cerulean whitespace-nowrap shrink-0">
                <span>Say hello</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
