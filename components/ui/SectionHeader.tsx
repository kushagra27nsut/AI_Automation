interface SectionHeaderProps {
  title: string;
  subtitle: string;
  maxWidth?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  maxWidth = "max-w-2xl",
}: SectionHeaderProps) {
  return (
    <div className={`text-center ${maxWidth} mx-auto mb-12 animate-fade-up`}>
      <h2 className="text-3xl md:text-4xl font-semibold">{title}</h2>
      <p className="text-[var(--muted)] mt-3">{subtitle}</p>
    </div>
  );
}
