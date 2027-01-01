import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Resume() {
  const [pdfStatus, setPdfStatus] = useState('checking');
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
    <section id="cv" className="py-20 sm:py-24">
      <div className="container-editorial">
        <SectionHeader
          index={t.resume.index}
          eyebrow={t.resume.eyebrow}
          title={t.resume.title}
          description={t.resume.description}
        />

        <Reveal variant="scale">
          {pdfStatus === 'available' ? (
            <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
              {/* Panneau cover bordeaux sobre */}
              <div className="cover-grid flex flex-col justify-between bg-[rgb(var(--cover-burgundy))] p-8 text-[#F7F4EE] sm:p-10 lg:col-span-4">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-white/80">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{t.resume.fileLabel}</span>
                  </div>
                  <h3 className="mt-5 font-serif text-4xl font-medium leading-tight">
                    {profile.cv.fileName}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-white/85">
                    {pick(profile.cv.summary)}
                  </p>
                </div>

                <div className="mt-10 flex flex-col items-start gap-4">
                  <a
                    href={profile.cv.url}
                    download={profile.cv.fileName}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#F7F4EE] px-6 py-3.5 text-[15px] font-semibold tracking-wide text-[#24211F] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:w-auto"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.resume.download}</span>
                  </a>

                  <a
                    href={profile.cv.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-b border-white/50 pb-1 text-[15px] font-medium text-[#F7F4EE] transition-colors hover:border-white"
                  >
                    <span>{t.resume.openTab}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Aperçu PDF pleine hauteur */}
              <div className="border border-rule bg-paper-elevated p-2 lg:col-span-8">
                <iframe
                  src={`${profile.cv.url}#toolbar=0&navpanes=0`}
                  title={`${t.a11y.cvPreviewTitle} ${profile.fullName}`}
                  className="h-[520px] w-full bg-white sm:h-[620px]"
                />
              </div>
            </div>
          ) : (
            <div className="grid gap-6 border-y border-rule py-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h3 className="font-serif text-3xl font-medium text-ink">
                  {t.resume.previewUnavailableTitle}
                </h3>
                <p className="mt-2 text-base text-ink-muted">
                  {t.resume.missingNotice}
                </p>
              </div>
              <div className="flex flex-wrap gap-5 lg:col-span-5 lg:justify-end">
                <a
                  href={profile.cv.url}
                  download={profile.cv.fileName}
                  className="btn-editorial-primary"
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
