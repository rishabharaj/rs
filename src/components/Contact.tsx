import { useState, useRef, useEffect } from 'react';
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { FaDiscord } from 'react-icons/fa';
import { toast } from '@/hooks/use-toast';
import Reveal from '@/components/ui/Reveal';

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_ADDRESS = 'rishabharaj4you@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateForm = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Enter your name (min. 2 chars).';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Add a bit more detail (min. 10 chars).';
  }
  return errors;
};

const Contact = () => {
  const [formData, setFormData] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      ok = true;
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = EMAIL_ADDRESS;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
      toast({
        title: 'Email copied',
        description: `${EMAIL_ADDRESS} copied to your clipboard.`,
      });
    } else {
      toast({
        title: 'Could not copy email',
        description: `Please copy it manually: ${EMAIL_ADDRESS}`,
        variant: 'destructive',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateForm(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const formDataToSend = new FormData();
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
        'f8647026-96bb-4618-90c7-58c169e53560';
      formDataToSend.append('access_key', accessKey);
      formDataToSend.append('name', formData.name.trim());
      formDataToSend.append('email', formData.email.trim());
      formDataToSend.append('message', formData.message.trim());
      formDataToSend.append(
        'subject',
        `New Contact Form Message from ${formData.name.trim()}`
      );
      formDataToSend.append('from_name', 'Portfolio Contact Form');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        const sender = formData.name.trim();
        setSubmittedName(sender);
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
        toast({
          title: 'Message sent!',
          description: "Thank you for your message. I'll get back to you soon!",
        });
      } else {
        toast({
          title: 'Error',
          description:
            result.message || 'Failed to send message. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: 'Error',
        description:
          'Failed to send message. Please check your connection and try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const field = e.target.name as keyof FormValues;
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const socialLinks = [
    {
      href: 'https://github.com/rishabharaj',
      label: 'GitHub Profile',
      external: true,
      icon: <Github className="w-[18px] h-[18px]" />,
    },
    {
      href: 'https://www.linkedin.com/in/rishabharaj-sharma-57a7a8256',
      label: 'LinkedIn Profile',
      external: true,
      icon: <Linkedin className="w-[18px] h-[18px]" />,
    },
    {
      href: `mailto:${EMAIL_ADDRESS}`,
      label: 'Send Email',
      external: false,
      icon: <Mail className="w-[18px] h-[18px]" />,
    },
    {
      href: 'https://discord.com/users/rishabharaj',
      label: 'Discord Profile',
      external: true,
      icon: <FaDiscord className="w-[18px] h-[18px]" />,
    },
  ];

  const inputBase =
    'w-full rounded-[10px] border bg-[#0e131b] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none transition-all duration-200';
  const inputNormal =
    'border-white/[0.10] hover:border-white/[0.18] focus:border-coral focus:ring-[3px] focus:ring-coral/15';
  const inputError =
    'border-destructive/70 focus:border-destructive focus:ring-[3px] focus:ring-destructive/15';

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#111620] py-20 sm:py-24"
    >
      {/* Subtle ambient glow behind form */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--coral)/0.08)_0%,transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] lg:gap-20">
          {/* Left Content */}
          <Reveal direction="left" x={24} className="w-full min-w-0">
            <div className="w-full min-w-0 space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs tracking-[0.08em] text-coral sm:text-[13px]">
                  // 05. CONTACT
                </p>
                <h2 className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl">
                  Have a project?
                  <span className="block text-coral">Let&apos;s talk.</span>
                </h2>
                <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground/85 sm:text-base">
                  Always open to internships, interesting builds, and
                  collaborations. Reach out directly or drop a note using the
                  form.
                </p>
              </div>

              {/* Contact Info Cards */}
              <div className="w-full space-y-3.5 lg:max-w-md">
                <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-white/[0.07] bg-[#151c28] px-3.5 py-3 transition-colors hover:border-white/[0.14] sm:gap-3 sm:px-4 sm:py-3.5">
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-coral/25 bg-coral/10 text-coral sm:h-10 sm:w-10">
                      <Mail className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground/70">
                        Email
                      </p>
                      <a
                        href={`mailto:${EMAIL_ADDRESS}`}
                        className="block truncate text-[12.5px] font-medium text-foreground transition-colors hover:text-coral sm:text-[14.5px]"
                      >
                        {EMAIL_ADDRESS}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      copied ? 'Email copied to clipboard' : 'Copy email address'
                    }
                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1.5 font-mono text-[11px] font-medium transition-all duration-200 sm:gap-1.5 sm:px-2.5 sm:text-[11.5px] ${
                      copied
                        ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                        : 'border-white/[0.12] bg-white/[0.04] text-foreground/75 hover:border-coral/40 hover:bg-coral/10 hover:text-coral'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-white/[0.07] bg-[#151c28] px-3.5 py-3 transition-colors hover:border-white/[0.14] sm:gap-3 sm:px-4 sm:py-3.5">
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-coral/25 bg-coral/10 text-coral sm:h-10 sm:w-10">
                      <MapPin className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground/70">
                        Location
                      </p>
                      <p className="truncate text-[12.5px] font-medium text-foreground sm:text-[14.5px]">
                        Indore, India · IST
                        <span className="hidden sm:inline"> (UTC+5:30)</span>
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg border border-white/[0.12] bg-white/[0.04] px-2 py-1.5 font-mono text-[11px] text-foreground/75 sm:px-2.5 sm:text-[11.5px]">
                    Remote OK
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#171e2b] text-foreground/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-coral/60 hover:bg-coral hover:text-white"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Content - Contact Form Card */}
          <Reveal direction="right" x={24} className="w-full min-w-0">
            <div className="w-full min-w-0 rounded-[20px] border border-white/[0.08] bg-[#141a25] p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] sm:p-9">
              {submittedName ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Message sent!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Thanks for reaching out, {submittedName}. I&apos;ve received
                    your note and usually reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedName(null)}
                    className="mt-7 inline-flex items-center gap-2 rounded-[10px] border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 font-display text-sm font-semibold text-foreground transition-colors hover:border-coral/50 hover:text-coral"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-[13px] font-medium text-foreground/85"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          role="alert"
                          className="mt-1.5 flex items-start gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="mt-[1px] h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-[13px] font-medium text-foreground/85"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                        placeholder="you@company.com"
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          role="alert"
                          className="mt-1.5 flex items-start gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="mt-[1px] h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-[13px] font-medium text-foreground/85"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`${inputBase} resize-none ${errors.message ? inputError : inputNormal}`}
                      placeholder="Tell me about your project, role, or timeline..."
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        role="alert"
                        className="mt-1.5 flex items-start gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="mt-[1px] h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-coral to-coral-hover px-6 py-3.5 font-display text-[15px] font-bold text-white shadow-[0_10px_26px_-8px_hsl(var(--coral)/0.5)] transition-all duration-300 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-muted-foreground/65">
                    Usually replies within 24 hours
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
