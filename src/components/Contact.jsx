import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import Reveal from './Reveal';

const initialFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const { t, pick } = useLanguage();

  const validate = (values) => {
    const nextErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    if (!name) nextErrors.name = t.contact.errors.nameRequired;
    else if (name.length < 2) nextErrors.name = t.contact.errors.nameShort;

    if (!email) nextErrors.email = t.contact.errors.emailRequired;
    else if (!emailPattern.test(email)) nextErrors.email = t.contact.errors.emailInvalid;

    if (!subject) nextErrors.subject = t.contact.errors.subjectRequired;

    if (!message) nextErrors.message = t.contact.errors.messageRequired;
    else if (message.length < 15) nextErrors.message = t.contact.errors.messageShort;

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (feedback) setFeedback(null);
  };

  /**
   * Aucun service d'envoi (Formspree / EmailJS / API) n'est encore connecté.
   * Remplacez `setFeedback(...)` ci-dessous pour activer l'envoi réel.
   */
  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback(null);
      return;
    }

    setErrors({});
    setFeedback({
      title: t.contact.notConfiguredTitle,
      text: t.contact.notConfiguredText,
    });
  };

  const contactRows = [
    {
      label: t.contact.email,
      value: profile.email,
      href: profile.email ? `mailto:${profile.email}` : null,
      icon: Mail,
    },
    {
      label: t.contact.phone,
      value: profile.phone,
      href: profile.phone ? `tel:${profile.phone.replace(/\s+/g, '')}` : null,
      icon: Phone,
    },
    {
      label: t.contact.location,
      value: pick(profile.location),
      href: null,
      icon: MapPin,
    },
  ];

  const socials = [
    { label: 'GitHub', href: profile.github, icon: Github },
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  ];

  return (
    <section id="contact" className="studio-band border-t border-white/10 py-24 sm:py-28">
      <div className="container-editorial">
        <Reveal variant="up" className="mb-14 grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[#BEB5AB]">
              <span className="font-mono text-[#CC8093]">{t.contact.index}</span>
              <span className="h-px w-8 bg-white/20" aria-hidden="true" />
              <span>{t.contact.eyebrow}</span>
            </div>
            <h2 className="font-serif text-4xl font-medium leading-[1.04] tracking-tight text-[#F7F4EE] sm:text-5xl xl:text-[58px]">
              {t.contact.title}
            </h2>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-[#BEB5AB] lg:col-span-5 lg:justify-self-end lg:text-right">
            {t.contact.description}
          </p>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Coordonnées & réseaux */}
          <Reveal variant="left" className="lg:col-span-5">
            <h3 className="font-serif text-2xl font-medium text-[#F7F4EE]">
              {t.contact.detailsHeading}
            </h3>

            <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {contactRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="flex items-start gap-4 py-5">
                    <Icon
                      className="mt-1 h-4 w-4 shrink-0 text-[#CC8093] stroke-[1.75]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E958A]">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-base text-[#F7F4EE]">
                        {row.value && row.href ? (
                          <a
                            href={row.href}
                            className="break-all transition-colors hover:text-[#CC8093]"
                          >
                            {row.value}
                          </a>
                        ) : (
                          <span>{row.value || t.contact.toFill}</span>
                        )}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            <ul className="mt-8 flex flex-wrap gap-7">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-b border-white/35 pb-1 text-[15px] font-medium text-[#F7F4EE] transition-colors hover:border-[#CC8093] hover:text-[#CC8093]"
                    >
                      <Icon className="h-4 w-4 text-[#CC8093]" aria-hidden="true" />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* Formulaire épuré */}
          <Reveal variant="right" delay={80} className="lg:col-span-7">
            <h3 className="font-serif text-2xl font-medium text-[#F7F4EE]">
              {t.contact.formHeading}
            </h3>
            <p className="mt-1.5 text-sm text-[#BEB5AB]">{t.contact.formNote}</p>

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label={t.a11y.contactForm}
              className="mt-7 space-y-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4CCC2]"
                  >
                    {t.contact.nameLabel} *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.contact.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1 w-full border-0 border-b bg-transparent px-0 py-3 text-base text-[#F7F4EE] placeholder-[#847C73] transition-colors focus:border-[#CC8093] focus:outline-none ${
                      errors.name ? 'border-[#CC8093]' : 'border-white/25'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-sm text-[#DE9EAE]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4CCC2]"
                  >
                    {t.contact.emailLabel} *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.contact.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1 w-full border-0 border-b bg-transparent px-0 py-3 text-base text-[#F7F4EE] placeholder-[#847C73] transition-colors focus:border-[#CC8093] focus:outline-none ${
                      errors.email ? 'border-[#CC8093]' : 'border-white/25'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-sm text-[#DE9EAE]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4CCC2]"
                >
                  {t.contact.subjectLabel} *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={t.contact.subjectPlaceholder}
                  aria-invalid={Boolean(errors.subject)}
                  className={`mt-1 w-full border-0 border-b bg-transparent px-0 py-3 text-base text-[#F7F4EE] placeholder-[#847C73] transition-colors focus:border-[#CC8093] focus:outline-none ${
                    errors.subject ? 'border-[#CC8093]' : 'border-white/25'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-sm text-[#DE9EAE]">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4CCC2]"
                >
                  {t.contact.messageLabel} *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.contact.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-1 w-full resize-y border-0 border-b bg-transparent px-0 py-3 text-base text-[#F7F4EE] placeholder-[#847C73] transition-colors focus:border-[#CC8093] focus:outline-none ${
                    errors.message ? 'border-[#CC8093]' : 'border-white/25'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-sm text-[#DE9EAE]">{errors.message}</p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  className="border-l-2 border-[#CC8093] bg-white/[0.05] px-5 py-4 text-[15px] leading-relaxed text-[#E6DFD6]"
                >
                  <p className="font-semibold text-[#F7F4EE]">{feedback.title}</p>
                  <p className="mt-1">{feedback.text}</p>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#F7F4EE] px-7 py-3.5 text-[15px] font-semibold tracking-wide text-[#1B1716] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white"
                >
                  <span>{t.contact.send}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
