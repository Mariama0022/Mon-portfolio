import Reveal from './Reveal';

export default function SectionHeader({ index, eyebrow, title, description }) {
  return (
    <Reveal className="mb-12 grid gap-5 border-t border-rule pt-10 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <div className="mb-3 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-ink-muted">
          <span className="font-mono text-burgundy">{index}</span>
          <span className="h-px w-8 bg-rule-strong" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-serif text-4xl font-medium leading-[1.06] tracking-tight text-ink sm:text-5xl xl:text-[54px]">
          {title}
        </h2>
      </div>

      {description && (
        <p className="max-w-xl text-base leading-relaxed text-ink-muted lg:col-span-5 lg:justify-self-end lg:text-right">
          {description}
        </p>
      )}
    </Reveal>
  );
}
