import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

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

    if (!name) {
      nextErrors.name = t.contact.errors.nameRequired;
    } else if (name.length < 2) {
      nextErrors.name = t.contact.errors.nameShort;
    }

    if (!email) {
      nextErrors.email = t.contact.errors.emailRequired;
    } else if (!emailPattern.test(email)) {
      nextErrors.email = t.contact.errors.emailInvalid;
    }

    if (!subject) {
      nextErrors.subject = t.contact.errors.subjectRequired;
    }

    if (!message) {
      nextErrors.message = t.contact.errors.messageRequired;
    } else if (message.length < 15) {
      nextErrors.message = t.contact.errors.messageShort;
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (feedback) {
      setFeedback(null);
    }
  };

  /**
   * Soumission du formulaire de contact.
   *
   * Aucun service d'envoi (Formspree, EmailJS ou API personnelle) n'est encore configuré.
   * Pour éviter de simuler un faux envoi réussi, un message clair informe l'utilisateur.
   * Remplacez la section `setFeedback(...)` ci-dessous par votre appel réseau réel.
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
      type: 'info',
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
    <section id="contact" className="py-24 sm:py-28">
      <div className="container-editorial">
        <SectionHeader
          index={t.contact.index}
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Coordonnées & réseaux */}
          <Reveal className="lg:col-span-5">
            <h3 className="font-serif text-2xl font-medium text-ink">
              {t.contact.detailsHeading}
            </h3>

            <dl className="mt-6 divide-y divide-rule border-y border-rule">
              {contactRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="flex items-start gap-4 py-5">
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-burgundy stroke-[1.75]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-base text-ink">
                        {row.value && row.href ? (
                          <a
                            href={row.href}
                            className="break-all transition-colors hover:text-burgundy"
                          >
                            {row.value}
                          </a>
                        ) : row.value ? (
                          <span>{row.value}</span>
                        ) : (
                          <span className="italic text-ink-faint">
                            {t.contact.toFill}
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
                {t.contact.socialHeading}
              </p>
              <ul className="mt-4 flex flex-wrap gap-6">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <li key={social.label}>
                      {social.href ? (
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline"
                        >
                          <Icon className="h-4 w-4 text-burgundy" aria-hidden="true" />
                          <span>{social.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-[15px] italic text-ink-faint">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {social.label} ({t.contact.toFill.toLowerCase()})
                          </span>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Formulaire éditorial souligné */}
          <Reveal delay={80} className="lg:col-span-7">
            <h3 className="font-serif text-2xl font-medium text-ink">
              {t.contact.formHeading}
            </h3>
            <p className="mt-2 text-[15px] text-ink-muted">{t.contact.formNote}</p>

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label={t.a11y.contactForm}
              className="mt-8 space-y-7"
            >
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-secondary"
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
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`field-underline mt-1 ${
                      errors.name ? 'border-burgundy' : ''
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-sm text-burgundy">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-secondary"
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
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`field-underline mt-1 ${
                      errors.email ? 'border-burgundy' : ''
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-sm text-burgundy">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-secondary"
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
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`field-underline mt-1 ${
                    errors.subject ? 'border-burgundy' : ''
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-sm text-burgundy">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-secondary"
                >
                  {t.contact.messageLabel} *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.contact.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`field-underline mt-1 resize-y ${
                    errors.message ? 'border-burgundy' : ''
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-sm text-burgundy">
                    {errors.message}
                  </p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  className="border-l-2 border-burgundy bg-paper-subtle px-5 py-4 text-[15px] leading-relaxed text-ink-secondary"
                >
                  <p className="font-semibold text-ink">{feedback.title}</p>
                  <p className="mt-1">{feedback.text}</p>
                </div>
              )}

              <div className="pt-2">
                <button type="submit" className="btn-editorial-primary">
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
