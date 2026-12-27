import { useReveal } from '../lib/useReveal';

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  const { setRef, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={setRef}
      className={`mx-auto mb-14 max-w-2xl text-center transition-all duration-700 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <p className="section-label mb-4">{label}</p>
      <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <div className="gold-line mx-auto mt-6" />
      {subtitle && (
        <p className="mt-6 text-base leading-relaxed text-stone-400">{subtitle}</p>
      )}
    </div>
  );
}
