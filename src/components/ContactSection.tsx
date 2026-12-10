import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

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
    `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${message.trim()}\n\nReply to: ${name.trim()} (${email.trim()})`
  )}`;

  return (
    <section id="contact" className="bg-teal-slate text-ink border-b-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs text-ink/80">(Contact)</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.05]">
                Let&apos;s build something sharp together.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink/85 max-w-[46ch]">
                Open to front-end, full-stack, and UI/UX engineering
                collaborations, freelance product builds, and full-time roles.
              </p>
            </div>

            <dl className="divide-y divide-ink border-t border-b border-ink">
              <div className="py-5 flex items-center justify-between gap-4">
                <div>
                  <dt className="font-mono text-xs text-ink/70">Email</dt>
                  <dd className="mt-1 font-display text-base sm:text-lg font-semibold break-all">
                    {PROFILE.email}
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-paper text-ink text-xs font-semibold border border-ink hover:bg-ink hover:text-cerulean transition-colors whitespace-nowrap shrink-0"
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

              <div className="py-5 flex items-center justify-between gap-4">
                <div>
                  <dt className="font-mono text-xs text-ink/70">GitHub</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold">
                    github.com/{PROFILE.handle}
                  </dd>
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-ink text-paper text-xs font-semibold border border-ink hover:bg-paper hover:text-ink transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </dl>
          </div>

          {/* Right Column: Editorial Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-paper border-2 border-ink p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="space-y-6 py-4">
                  <p className="font-mono text-xs text-amber font-semibold">
                    Message Prepared
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    Thanks, {name.trim()}. Your note is ready to send.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-ink/80 max-w-[54ch]">
                    Because this portfolio runs directly in your browser without a
                    third-party form tracker, click below to launch your mail
                    client pre-filled with your message to{' '}
                    <span className="font-mono text-sm font-semibold">
                      {PROFILE.email}
                    </span>
                    .
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 text-sm font-semibold border-2 border-ink hover:bg-cerulean hover:text-ink transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 bg-paper text-ink px-5 py-3 text-sm font-semibold border-2 border-ink hover:bg-muted transition-colors"
                    >
                      <span>Write Another Message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="pb-4 border-b border-ink/20">
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      Send a direct message
                    </h3>
                    <p className="mt-1 text-sm text-ink/70">
                      Share project details, collaboration ideas, or role
                      opportunities.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs font-semibold text-ink mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm bg-paper text-ink border border-ink placeholder:text-ink/40 focus:border-amber focus:outline-none"
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs font-semibold text-ink mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 text-sm bg-paper text-ink border border-ink placeholder:text-ink/40 focus:border-amber focus:outline-none"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs font-semibold text-ink mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me about the project, timeline, or role..."
                      className="w-full px-4 py-3 text-sm bg-paper text-ink border border-ink placeholder:text-ink/40 focus:border-amber focus:outline-none resize-y"
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 text-sm font-semibold border-2 border-ink hover:bg-cerulean hover:text-ink transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>Prepare Message</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="editorial-link text-xs font-mono text-ink/75"
                    >
                      Or email {PROFILE.email} directly
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
