import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Resume() {
  const [pdfStatus, setPdfStatus] = useState('checking'); // 'checking' | 'available' | 'missing'
  const { t, pick } = useLanguage();

  useEffect(() => {
    let isMounted = true;

    async function checkPdf() {
      try {
        const response = await fetch(profile.cv.url, { method: 'HEAD' });
        const contentType = response.headers.get('content-type') || '';
        const isPdf = response.ok && contentType.toLowerCase().includes('pdf');
        if (isMounted) setPdfStatus(isPdf ? 'available' : 'missing');
      } catch {
        if (isMounted) setPdfStatus('missing');
      }
    }

    checkPdf();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="cv" className="py-24 sm:py-28">
      <div className="container-editorial">
        <SectionHeader
          index={t.resume.index}
          eyebrow={t.resume.eyebrow}
          title={t.resume.title}
          description={t.resume.description}
        />

        <Reveal>
          {pdfStatus === 'available' ? (
            /* Affichage complet lorsque public/documents/cv.pdf est présent */
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  <FileText className="h-4 w-4 text-burgundy" aria-hidden="true" />
                  <span>{t.resume.fileLabel}</span>
                </div>
                <h3 className="mt-3 font-serif text-3xl font-medium text-ink">
                  {profile.cv.fileName}
                </h3>
                <p className="mt-4 text-base leading-[1.75] text-ink-secondary">
                  {pick(profile.cv.summary)}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-olive">
                  <span className="h-1.5 w-1.5 rounded-full bg-olive" aria-hidden="true" />
                  <span>{t.resume.available}</span>
                </p>

                <div className="mt-8 flex flex-col items-start gap-4">
                  <a
                    href={profile.cv.url}
                    download={profile.cv.fileName}
                    className="btn-editorial-primary w-full sm:w-auto"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.resume.download}</span>
                  </a>

                  <a
                    href={profile.cv.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    <span>{t.resume.openTab}</span>
                    <ArrowUpRight className="h-4 w-4 text-burgundy" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="border border-rule bg-paper-elevated p-2">
                  <iframe
                    src={`${profile.cv.url}#toolbar=0&navpanes=0`}
                    title={`${t.a11y.cvPreviewTitle} ${profile.fullName}`}
                    className="h-[520px] w-full bg-white sm:h-[600px]"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* Message discret lorsque le PDF définitif n'est pas encore déposé */
            <div className="grid gap-8 border-y border-rule py-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  <FileText className="h-4 w-4 text-burgundy" aria-hidden="true" />
                  <span>{t.resume.fileLabel} · public/documents/cv.pdf</span>
                </div>
                <h3 className="mt-3 font-serif text-3xl font-medium text-ink">
                  {t.resume.previewUnavailableTitle}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-[1.75] text-ink-secondary">
                  {t.resume.missingNotice}
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
                <a
                  href={profile.cv.url}
                  download={profile.cv.fileName}
                  className="btn-editorial-primary w-full sm:w-auto"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.resume.download}</span>
                </a>
                <a
                  href={profile.cv.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  <span>{t.resume.openTab}</span>
                  <ArrowUpRight className="h-4 w-4 text-burgundy" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
