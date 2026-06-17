import ScrollReveal from '@/components/animations/ScrollReveal';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  label?: string;
  align?: 'left' | 'center';
  className?: string;
  gradient?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  label,
  align = 'center',
  className = '',
  gradient = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';

  return (
    <ScrollReveal className={`${alignClass} ${className}`}>
      {label && (
        <span className="text-label-caps text-[#0A56FF] mb-4 block">
          {label}
        </span>
      )}
      <h2
        className={`text-headline-lg ${
          gradient ? 'text-gradient-brand' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-body-lg text-[#94A3B8] mt-4 max-w-2xl ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
