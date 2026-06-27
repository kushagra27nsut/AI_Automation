import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        Page Not Found
      </h2>
      <p className="max-w-md text-[var(--muted)]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-4 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--ocean)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(255,201,1,0.24)]"
      >
        Return Home
      </Link>
    </div>
  );
}
