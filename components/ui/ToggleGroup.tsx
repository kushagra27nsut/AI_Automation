"use client";

interface ToggleGroupProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  labelFn?: (option: T) => string;
  activeClass?: string;
}

const defaultActiveClass =
  "bg-[var(--accent)] text-[var(--ocean)] shadow-[0_10px_24px_rgba(255,201,1,0.24)]";

export default function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
  labelFn,
  activeClass = defaultActiveClass,
}: ToggleGroupProps<T>) {
  return (
    <div className="flex gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] p-1 shadow-sm">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 ${
            value === option
              ? activeClass
              : "text-[var(--muted)] hover:bg-[var(--surface-strong)]"
          }`}
        >
          {labelFn ? labelFn(option) : option}
        </button>
      ))}
    </div>
  );
}
