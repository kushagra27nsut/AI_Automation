import type { ReactNode } from "react";

interface SectionWrapperProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export default function SectionWrapper({
  id,
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`w-full py-20 px-6 bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200 ${className}`}
    >
      {children}
    </section>
  );
}
